# Auditoría SEO técnica y de seguridad

Fecha: 2 de diciembre de 2026. Herramientas: Claude SEO 2.7.1 (`/seo technical` y `/seo agentic`), Lighthouse 13.5.0, PageSpeed Insights, Playwright.

La web es una **propuesta conceptual con `noindex, nofollow`**. No se busca posicionarla: las correcciones mejoran la calidad técnica real (respuestas HTTP, seguridad, URL únicas) sin cambiar el diseño, la arquitectura ni la política de indexación.

## Problemas encontrados

| Problema | Evidencia (producción, antes) | Gravedad |
|---|---|---|
| `robots.txt` devolvía la página HTML | `200 text/html`, sin grupos válidos | Media |
| Soft 404: cualquier URL respondía 200 | `/esto-no-existe`, `/tiendas/no-existe`, `/llms.txt`, `/sitemap.xml`, `/.well-known/*` → 200 con `index.html` | Media |
| Falta de protección contra iframes | Sin `X-Frame-Options` ni `frame-ancestors` | Baja |
| Sin `Content-Security-Policy` ni `Permissions-Policy` | Cabeceras ausentes | Baja |
| Dos URL por página | `/historia/` respondía 200 igual que `/historia` | Baja |
| Contenido solo tras ejecutar JavaScript | HTML del servidor: 1 palabra y 0 enlaces; renderizado: 691 palabras y 58 enlaces | Intencionado por ahora (ver SSG) |

## Correcciones realizadas

### robots.txt

`public/robots.txt`:

```text
User-agent: *
Allow: /
```

Sin `Disallow: /`: los buscadores deben poder pedir las páginas para leer su `noindex`. Todavía no hay reglas para agentes de IA ni Content-Signal: falta decidir la política de entrenamiento.

### Soft 404

Se han eliminado las reescrituras de `vercel.json`. En su lugar:

1. `src/data/sitePaths.ts` lista las URL válidas: las 6 páginas fijas y una por cada tienda de `stores.ts`. No hay una segunda lista que mantener: una tienda nueva genera su página.
2. `vite/sitePages.ts` (plugin de Vite) copia, al terminar la build, `index.html` en `historia.html`, `tiendas/beds.html`… y en `404.html`.
3. `vercel.json` activa `cleanUrls`: Vercel sirve `/tiendas/beds` desde `tiendas/beds.html`, y cualquier otra dirección con `404.html` y **estado 404**. Es la misma app: Vue Router pinta la ficha o la página 404 habitual, con su navegación.

Una prueba unitaria comprueba que las páginas fijas coinciden con las del router y que están las 37 fichas. `/tiendas/no-existe` responde 404 aunque `/tiendas/:slug` exista en el router, porque no hay `tiendas/no-existe.html`.

### Normalización de URL

`"trailingSlash": false` y `"cleanUrls": true` (opciones compatibles; no se usa `routes`). Cada página tiene una sola URL:

- `/historia/` → 308 → `/historia`
- `/tiendas/beds.html` → 308 → `/tiendas/beds`
- `/index.html` → 308 → `/`
- La consulta se conserva: `/tiendas/?q=a&categoria=fashion` → `/tiendas?q=a&categoria=fashion`

### Cabeceras de seguridad

Se conservan `X-Robots-Tag: noindex, nofollow`, `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, el `Cache-Control` inmutable de `/assets/` y la HSTS que añade Vercel. Se añaden:

| Cabecera | Valor |
|---|---|
| `X-Frame-Options` | `DENY` |
| `Permissions-Policy` | `camera=(), microphone=(), geolocation=(), payment=(), usb=()`. No se restringe el portapapeles: lo usa «Copiar dirección». |
| `Content-Security-Policy` | Ver abajo |

```text
default-src 'self';
script-src 'self' 'sha256-…';            ← script en línea del loader (index.html)
style-src 'self' 'sha256-…' 'sha256-…';  ← <style> del loader y el de <noscript>
img-src 'self'; font-src 'self'; connect-src 'self';
frame-src https://www.openstreetmap.org;  ← mapa bajo petición
object-src 'none'; base-uri 'self'; form-action 'none';
frame-ancestors 'none'; upgrade-insecure-requests
```

- Sin `unsafe-inline` ni `unsafe-eval`. Los estilos dinámicos de Vue (`:style`, p. ej. el encuadre de las fotos) se aplican por CSSOM, que la CSP no bloquea; no hay atributos `style="…"` en las plantillas.
- Las fuentes, imágenes, SVG e iconos son locales o van dentro del bundle; no hay URI `data:`.
- Si cambia el loader de `index.html`, la build falla y muestra el hash nuevo que hay que poner en `vercel.json`.
- Proceso: primero `Content-Security-Policy-Report-Only` sobre la build de producción, recorrido completo con Playwright sin ninguna violación, y después la cabecera efectiva.

### Indexación

Sin cambios: `<meta name="robots" content="noindex, nofollow">` en todas las páginas (también en los HTML generados y en `404.html`) y `X-Robots-Tag: noindex, nofollow` en todas las respuestas, incluidas las 404. No hay sitemap, ni envíos a Search Console o IndexNow.

### Navegación agéntica

No se han creado `llms.txt`, WebMCP, ARD, `ai-catalog.json`, Markdown ni Content-Signal. Esas URL ahora responden 404, que es su respuesta correcta.

### Datos estructurados

No se añaden `ShoppingCenter` ni `LocalBusiness`: en una web no oficial transmitirían que es la del centro.

## Resultados antes y después

**Antes** = producción (`carrefour-alfafar.vercel.app`). **Después** = build local con `vite preview`, que emula `vercel.json` (ver limitaciones). Lighthouse 13.5.0 en ambos.

| | Antes | Después |
|---|---|---|
| Lighthouse SEO | 58 | 66 |
| ↳ `robots-txt` | Falla | Pasa |
| ↳ `is-crawlable` | Falla | Falla (es el `noindex`, intencionado) |
| Lighthouse Agentic Browsing | 2/4 | 2/2 |
| ↳ Superadas | accesibilidad del árbol, CLS | las mismas dos |
| ↳ Falladas | `llms-txt`, `ard-schema` | ninguna |
| ↳ No aplican | WebMCP (3) | WebMCP (3), `llms-txt`, `ard-schema` |
| Accesibilidad / Buenas prácticas | 100 / 100 | 100 / 100 |
| Claude SEO agentic: fallos P1 | 2 (`llms-txt`, `ard-catalog`) | 0 |
| Claude SEO agentic: `http-404` | Aviso (200 para todo) | Pasa |
| Claude SEO agentic: `robots.txt` | HTML, 0 grupos | Texto, 1 grupo |

El 2/2 **no significa que se superen más comprobaciones**: siguen superándose las mismas dos; las dos que fallaban por los soft 404 ahora no aplican porque esos archivos no existen.

**Rendimiento.** Producción, Lighthouse móvil: 97, escritorio 100 (PageSpeed: 99 y 100). En local el móvil da 90 porque `vite preview` sirve sin compresión ni CDN; no es comparable con producción. Para aislar el efecto de los cambios se midió en local con y sin las cabeceras nuevas (3 pasadas cada una): 90/90/90 frente a 91/90/91, LCP idéntico (3,38 s) y CLS idéntico (0,025). El HTML servido es el mismo `index.html`; los cambios no afectan al rendimiento.

## Pruebas

- Typecheck, ESLint, Prettier y build: sin errores.
- Vitest: 9 archivos, 47 pruebas (nuevo `sitePaths.test.ts`).
- Playwright: todas en verde, incluido `tests/e2e/infrastructure.spec.ts`:
  - páginas y 37 fichas: 200 con `noindex` en meta y cabecera;
  - inexistentes (`/pagina-inexistente`, `/tiendas/no-existe`, `/llms.txt`, `/index.md`, `/.well-known/ai-catalog.json`, `/assets/no-existe.js`, `/404`): 404 con `noindex`;
  - la página 404 conserva diseño y navegación;
  - `robots.txt`: 200, `text/plain`, sin HTML ni `Disallow`;
  - redirecciones 308 sin barra final ni `.html`, con la consulta;
  - cabeceras de seguridad en páginas, fichas y 404;
  - CSP sin violaciones en Inicio, Historia, una ficha y Cómo llegar con el mapa.
- Recorrido con Playwright MCP con la CSP efectiva: loader, fuentes, hero, selector de idioma (escritorio y móvil), banderas, menú móvil, comparador, miniaturas de vuelos, filtros de tiendas (`?q=a&categoria=fashion` → 4 tiendas; 37 sin filtro), fotos y logotipos, mapa de OpenStreetMap cargado y página 404: **0 violaciones**.

## Validación en producción

El 3 de diciembre de 2026 se validó la versión desplegada en `https://carrefour-alfafar.vercel.app`. Herramientas:

- `curl`;
- Playwright MCP (Chromium);
- Claude SEO 2.7.1: `agentic_check`, `transport_check`, `render_page`, `agent_ux_check` y `sitemap_discovery`;
- Lighthouse 13.5.0 en local contra producción. La API de PageSpeed Insights devolvió el error 429 de cuota agotada.

### Respuestas HTTP

| Comprobación | Resultado |
|---|---|
| 43 URL válidas (6 páginas y 37 fichas) | **43/43 con 200**, con la etiqueta `noindex, nofollow` y la cabecera `X-Robots-Tag: noindex, nofollow` |
| `/pagina-inexistente`, `/tiendas/no-existe`, `/llms.txt`, `/index.md`, `/.well-known/ai-catalog.json`, `/assets/no-existe.js`, `/sitemap.xml` | **404** real, con la página 404 de la app y `noindex` |
| Sonda aleatoria de Claude SEO (`http-404`) | 404 (pasa) |
| `/robots.txt` | 200, `text/plain; charset=utf-8`, `User-agent: *` / `Allow: /` |
| `/historia/`, `/tiendas/beds/` | 308 → sin barra final |
| `/historia.html`, `/tiendas/beds.html`, `/index.html` | 308 → URL limpia |
| `/tiendas/?q=a&categoria=fashion` | 308 → `/tiendas?q=a&categoria=fashion`: 1 salto, conserva la consulta, termina en 200 |
| `/tiendas.html?q=a` | 308 → `/tiendas?q=a` |
| `/assets/*.js` | 200, `Cache-Control: public, max-age=31536000, immutable` |

**Diferencia con la emulación local:** `/404` responde **200** en Vercel (en local, 404). Vercel sirve `404.html` como archivo estático en esa URL. Impacto mínimo:

- muestra la página 404 de la app;
- lleva `noindex`;
- ningún enlace apunta a ella.

No se corrige: obligaría a añadir reglas a `vercel.json` para una URL que nadie visita. La prueba e2e local sigue esperando 404 en `/404` porque comprueba la emulación, no Vercel.

### Cabeceras de seguridad

En `/`, en las fichas y en las respuestas 404 están todas:

- `Content-Security-Policy`, idéntica a la de `vercel.json`;
- `X-Frame-Options: DENY`;
- `Permissions-Policy`;
- `Referrer-Policy: strict-origin-when-cross-origin`;
- `X-Content-Type-Options: nosniff`;
- `X-Robots-Tag: noindex, nofollow`;
- `Strict-Transport-Security: max-age=63072000; includeSubDomains; preload`, que añade Vercel.

`transport_check` señala dos avisos sobre `www.carrefour-alfafar.vercel.app` («Medium» y «Info»). No aplican: es un subdominio de `vercel.app`, no un dominio propio, y no existe versión `www`.

### Funcionamiento con la CSP (Playwright MCP, producción)

**0 violaciones de CSP** y ningún error de consola, salvo el registro esperado del documento 404 en `/tiendas/no-existe`.

| Función | Resultado |
|---|---|
| Loader | Presente al cargar y retirado al montar la app |
| Fuentes | Red Hat Display Variable y Red Hat Text Variable cargadas |
| Selector de idioma | Escritorio: `es` → `ca-valencia` → `es`; móvil: `ca-valencia`; banderas cargadas |
| Menú móvil (375 px) | Se abre |
| Navegación del router | Inicio → Historia → Tiendas (37 tiendas) |
| Comparador histórico | Deslizador 50 → 51 con el teclado |
| Miniaturas de vuelos | 5, con `aria-pressed` |
| Imágenes | Ninguna rota en Inicio, Historia ni la ficha |
| Filtros | `?q=a&categoria=fashion` → 4 tiendas; URL conservada |
| Fichas dinámicas | Apertura desde el listado (pestaña nueva), acceso directo a `/tiendas/beds` y recarga: correctos |
| Mapa de OpenStreetMap | Carga dentro del iframe con teselas, marcador y controles (captura revisada) |
| Página 404 | Estado 404 y título «Esta página no está en el directorio» |

### Auditorías

| | Antes (producción) | Ahora (producción) |
|---|---|---|
| Lighthouse SEO (móvil / escritorio) | 58 / 58 | **66 / 66** (solo falla `is-crawlable`, por el `noindex`) |
| PageSpeed Insights SEO (medido por el usuario) | 58 | **66** |
| Lighthouse Agentic Browsing | 2/4 | **2/2** (ver abajo) |
| Rendimiento móvil (Lighthouse) | 97 | 96: LCP 2,21 s, CLS 0, TBT 172 ms (variación normal entre pasadas) |
| Rendimiento escritorio | 100 | 100: LCP 0,47 s, CLS 0 |
| Accesibilidad / Buenas prácticas | 100 / 100 | 100 / 100 |
| Claude SEO agentic | P0: 1 fallo · P1: 2 fallos, 1 aviso · P2: 3 avisos · P3: 2 avisos | P0: 1 fallo · P1: 0 fallos · P2/P3: sin avisos (no aplican) |
| Claude SEO Agent-UX (heurística local) | — | 100/100: 51 elementos interactivos, ninguno sin nombre |

Agentic Browsing 2/2:

- **Superadas (2):** `agent-accessibility-tree` y `cumulative-layout-shift`, las mismas que antes.
- **No aplican (5):** `llms-txt` y `ard-schema`, que ahora responden 404, y las tres auditorías de WebMCP.
- **Fallos:** ninguno.

No son cuatro comprobaciones superadas.

El fallo P0 que queda en Claude SEO es `server-rendered`: el HTML del servidor tiene 1 palabra y la página renderizada, 696. Es la limitación conocida de una SPA sin SSG; se descartó a propósito en esta fase.

Todas las comprobaciones que antes quedaban pendientes para después del despliegue están hechas.

## Limitaciones intencionadas por el `noindex`

- Lighthouse SEO no pasará de 66: `is-crawlable` falla mientras exista el `noindex`, como debe ser.
- Sin sitemap, `canonical`, `hreflang` por URL ni datos estructurados: solo tienen sentido si la web se indexa.
- Sin datos reales de Core Web Vitals (CrUX): la web no recibe tráfico de búsqueda.

## Potencial SEO sin `noindex` (prueba controlada)

PageSpeed Insights sobre producción, ya desplegada: **SEO 66** (antes 58).

Para medir cuánto cuesta la política de indexación, el 3 de diciembre de 2026 se generó una copia **temporal y solo local** de la build:

- se quitó la etiqueta `<meta name="robots">` de los 44 HTML;
- se sirvió con las cabeceras de `vercel.json` salvo `X-Robots-Tag`, con el mismo comportamiento de 404 y redirecciones.

Se midió con Lighthouse 13.5.0 en móvil y escritorio sobre `/`, `/historia` y `/tiendas/beds`. La copia no se desplegó y se borró después.

| | Con `noindex` (actual) | Sin `noindex` (prueba) |
|---|---|---|
| Lighthouse SEO, móvil | 66 | **100** (las tres páginas) |
| Lighthouse SEO, escritorio | 66 | **100** (las tres páginas) |
| Auditorías que fallan | `is-crawlable` | ninguna |

- **Puntos perdidos solo por impedir la indexación: 34.** `is-crawlable` pesa 4,04 de los 12,04 puntos de la categoría; las otras ocho auditorías puntuables ya pasan: título, meta descripción, código HTTP, texto de enlaces, enlaces rastreables, `robots.txt`, `alt` de imágenes y `hreflang`.
- **Puntuación alcanzable con publicación oficial:** 100/100 en Lighthouse con el código actual, sin más cambios.
- **No puntúan:**
  - `canonical`: no aplica porque no hay etiqueta.
  - `structured-data`: es una comprobación manual.

**100/100 en Lighthouse no equivale a estar listo para buscadores.** Lighthouse ejecuta JavaScript, y el título y la descripción de cada página los pone la app al cargar (`usePageMetadata.ts`); el HTML del servidor es igual en todas. Antes de una publicación oficial convendría:

1. **SSG** (ver abajo): título, descripción y contenido de cada página en el HTML inicial.
2. **`canonical`** propio en cada página (en el HTML generado, no por JavaScript).
3. **Sitemap XML** con las 43 URL, enlazado desde `robots.txt`.
4. **Idiomas:** URL por idioma con `hreflang`, si el valenciano debe indexarse.
5. **Datos estructurados** (`ShoppingCenter`/`Store`) con datos facilitados y validados por el propio centro.
6. **Política de rastreo para agentes de IA** en `robots.txt`, cuando se decida.
7. Quitar el `noindex` de la etiqueta y de la cabecera, y dar de alta la web en Search Console.

**Mejoras sencillas independientes de la indexación:** ninguna pendiente. Todas las auditorías que no dependen del `noindex` ya pasan. El `canonical` y el sitemap solo tienen sentido con la indexación activada, así que no se han añadido.

**Comprobación tras la prueba:** sin cambios en el repositorio. `index.html` conserva la etiqueta `noindex, nofollow`, `vercel.json` la cabecera `X-Robots-Tag`, y los 44 HTML de `dist/` la llevan.

## SSG en el futuro

Hoy el servidor entrega el mismo HTML para todas las páginas y el contenido aparece al ejecutar JavaScript. Generar el HTML de cada página durante la build (SSG) aportaría:

- contenido, título, descripción y `canonical` de cada página en el HTML inicial, legibles por buscadores y agentes que no ejecutan JavaScript;
- vistas previas al compartir específicas por página;
- un primer pintado con contenido real en lugar del loader.

Cambios que necesitaría el proyecto:

1. Un generador como `vite-ssg` (o el renderizado de Vue en servidor durante la build) sobre la lista de `src/data/sitePaths.ts`, que ya existe.
2. Revisar el código que usa `window`, `document` o `localStorage` al cargar (idioma, loader) para que se ejecute solo en el navegador.
3. Decidir el idioma del HTML generado (hoy se elige en el navegador): una versión por idioma con su URL o solo castellano.
4. Hidratación: comprobar que el HTML generado y el de la app coinciden (horarios «abierto ahora», que dependen de la hora).
5. Recalcular los hashes de la CSP si cambian los scripts en línea.

Solo compensa si la web va a indexarse.

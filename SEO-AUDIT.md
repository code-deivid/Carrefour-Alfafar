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

## Limitaciones de las pruebas locales

`vite preview` **emula** lo que usamos de Vercel (cabeceras de `vercel.json`, `cleanUrls`, `trailingSlash` y `404.html`); no es la infraestructura de Vercel. La configuración de producción **no está verificada** hasta desplegar.

## Comprobaciones pendientes tras desplegar

```bash
B=https://carrefour-alfafar.vercel.app
curl -sI $B/robots.txt                     # 200, text/plain
curl -s  $B/robots.txt                     # User-agent: * / Allow: /
curl -sI $B/tiendas/beds                   # 200, X-Robots-Tag, CSP, X-Frame-Options, Permissions-Policy
curl -sI $B/tiendas/no-existe              # 404
curl -sI $B/pagina-inexistente             # 404
curl -sI $B/llms.txt                       # 404
curl -sI $B/.well-known/ai-catalog.json    # 404
curl -sI "$B/historia/"                    # 308 → /historia
curl -sI "$B/tiendas/?q=a&categoria=fashion"  # 308 → /tiendas?q=a&categoria=fashion
```

Además:

1. Abrir `/tiendas/no-existe` en el navegador: debe verse la página 404 de la app.
2. En la consola, recorrer Inicio, Historia, una ficha y Cómo llegar con el mapa: ninguna violación de CSP.
3. Repetir PageSpeed Insights (rendimiento, SEO y Navegación agéntica) y `/seo technical` y `/seo agentic`.
4. Si Vercel no sirviera `404.html` con estado 404 o las URL limpias no funcionaran, revisar el preset del proyecto (Framework: Vite, Output: `dist`).

## Limitaciones intencionadas por el `noindex`

- Lighthouse SEO no pasará de 66: `is-crawlable` falla mientras exista el `noindex`, como debe ser.
- Sin sitemap, `canonical`, `hreflang` por URL ni datos estructurados: solo tienen sentido si la web se indexa.
- Sin datos reales de Core Web Vitals (CrUX): la web no recibe tráfico de búsqueda.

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

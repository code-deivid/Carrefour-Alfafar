<div align="center">

# Carrefour Alfafar · 50 años

**1976 — 2026**

*Una propuesta independiente de modernización digital del centro comercial.*

[![Vue 3](https://img.shields.io/badge/Vue_3-35495E?style=flat-square&logo=vuedotjs&logoColor=4FC08D)](https://vuejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![SCSS](https://img.shields.io/badge/SCSS-CC6699?style=flat-square&logo=sass&logoColor=white)](https://sass-lang.com/)
[![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/)

[![Versión del proyecto](https://img.shields.io/badge/version-1.0.0-005AA9?style=flat-square)](package.json)
[![Pruebas](https://img.shields.io/badge/pruebas-156_superadas-238636?style=flat-square)](SEO-AUDIT.md)
[![Idiomas](https://img.shields.io/badge/idiomas-ES_%7C_VAL-005AA9?style=flat-square)](#internacionalización)

<br />

<img src="public/og-image.jpg" alt="Fachada de Carrefour Alfafar en duotono azul, con su símbolo corporativo" width="900" />

<sub>Fotografía original: <a href="https://commons.wikimedia.org/wiki/File:Supermarket_lines_in_Alfafar,_Spain.jpg">Ron Oliver (2020)</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a> · Adaptada a duotono azul.</sub>

<br />

[**Ver demostración ↗**](https://carrefour-alfafar.vercel.app/) · [Características](#características) · [Instalación](#instalación) · [Auditoría técnica](SEO-AUDIT.md)

</div>

> [!IMPORTANT]
> **Proyecto de portfolio no oficial.** Esta propuesta no está afiliada, patrocinada ni aprobada por Carrefour o Carmila. No sustituye a la [web oficial del centro comercial](https://www.cc-carrefour-alfafar.com/). La autorización de publicación de determinados recursos gráficos está pendiente; consulta [SOURCES.md](SOURCES.md).

---

## Sobre el proyecto

El 30 de marzo de 1976 abrió en Alfafar el primer hipermercado de la compañía en la Comunitat Valenciana. Cincuenta años después, este proyecto propone una forma de contar su historia y facilitar la visita al centro comercial a través de una experiencia digital actual, accesible y rápida.

La aplicación combina el homenaje al 50.º aniversario con un directorio comercial, información práctica y una identidad visual inspirada en el centro. Ha sido concebida como un proyecto de portfolio de desarrollo frontend, con especial atención a la arquitectura del código, la experiencia de usuario, el rendimiento y la calidad técnica.

**Una SPA desarrollada con Vue 3 y TypeScript, sin backend ni base de datos.**

<div align="center">

| 50 años de historia | 37 establecimientos | 43 rutas válidas | 2 idiomas |
| :---: | :---: | :---: | :---: |
| 1976–2026 | Directorio comercial | 6 páginas + 37 fichas | Castellano y valencià |

</div>

## Características

| | Funcionalidad | Descripción |
| :---: | --- | --- |
| 🏛️ | **Historia interactiva** | Cronología desde 1976 hasta 2026, comparador de fotografías aéreas, miniaturas de vuelos históricos y esquema de la instalación energética. |
| 🛍️ | **Directorio comercial** | 37 establecimientos con búsqueda, filtros por categoría, fotografías y logotipos. |
| 📄 | **Fichas dinámicas** | Una vista reutilizable para todas las tiendas, con horarios, descripción y datos de contacto disponibles en las fuentes. |
| 🕒 | **Horarios y servicios** | Información por zonas, fechas especiales y 15 servicios del centro; los horarios no confirmados se identifican como tales. |
| 📍 | **Cómo llegar** | Plano de situación, copia de la dirección, enlaces de navegación y mapa de OpenStreetMap activado bajo petición. |
| 🌐 | **Internacionalización** | Castellano y valenciano, con preferencia persistente y metadatos traducidos. |
| 📱 | **Responsive y accesibilidad** | Diseño adaptable, navegación por teclado, controles semánticos y respeto por `prefers-reduced-motion`. |
| ⚡ | **Carga optimizada** | Imágenes WebP, fuentes locales, rutas con carga diferida y loader corporativo disponible desde el HTML inicial. |

### Explorar la aplicación

| Página | Ruta |
| --- | --- |
| Inicio | [`/`](https://carrefour-alfafar.vercel.app/) |
| Nuestra historia | [`/historia`](https://carrefour-alfafar.vercel.app/historia) |
| Tiendas | [`/tiendas`](https://carrefour-alfafar.vercel.app/tiendas) |
| Ficha de establecimiento (ejemplo) | [`/tiendas/beds`](https://carrefour-alfafar.vercel.app/tiendas/beds) |
| Servicios | [`/servicios`](https://carrefour-alfafar.vercel.app/servicios) |
| Horarios | [`/horarios`](https://carrefour-alfafar.vercel.app/horarios) |
| Cómo llegar | [`/como-llegar`](https://carrefour-alfafar.vercel.app/como-llegar) |

## Rendimiento y calidad

<div align="center">

[![Rendimiento móvil](https://img.shields.io/badge/Rendimiento_móvil-96%2F100-0C9B55?style=for-the-badge)](SEO-AUDIT.md)
[![Rendimiento escritorio](https://img.shields.io/badge/Rendimiento_escritorio-100%2F100-0C9B55?style=for-the-badge)](SEO-AUDIT.md)

[![Accesibilidad](https://img.shields.io/badge/Accesibilidad-100%2F100-0C9B55?style=for-the-badge)](SEO-AUDIT.md)
[![Buenas prácticas](https://img.shields.io/badge/Buenas_prácticas-100%2F100-0C9B55?style=for-the-badge)](SEO-AUDIT.md)

[![SEO producción](https://img.shields.io/badge/SEO_producción-66%2F100-E59A19?style=for-the-badge)](SEO-AUDIT.md)
[![SEO potencial](https://img.shields.io/badge/SEO_potencial_local-100%2F100-0C9B55?style=for-the-badge)](SEO-AUDIT.md)

</div>

### Resultados de Lighthouse

Auditoría del 3 de diciembre de 2026 (Lighthouse 13.5.0 contra el despliegue de producción):

| Categoría | Móvil | Escritorio |
| --- | :---: | :---: |
| Rendimiento | **96** | **100** |
| Accesibilidad | **100** | **100** |
| Buenas prácticas | **100** | **100** |
| SEO | **66** | **66** |
| LCP | 2,21 s | 0,47 s |
| CLS | 0 | 0 |

En una medición anterior de PageSpeed Insights, el proyecto alcanzó **99 en móvil y 100 en escritorio**.

> [!NOTE]
> El SEO público está limitado deliberadamente mediante `noindex, nofollow`. Una prueba local controlada, sin esas restricciones, obtuvo **100/100 en SEO** en móvil y escritorio para Inicio, Historia y la ficha de Bed's. Esa versión nunca se desplegó. Las puntuaciones son mediciones de laboratorio, no garantías de posicionamiento ni resultados de usuarios reales. Un 100 en accesibilidad tampoco sustituye a una auditoría manual.

Consulta la metodología, las limitaciones y la validación del despliegue en [**SEO-AUDIT.md**](SEO-AUDIT.md).

## Stack tecnológico

| Área | Tecnología | Uso en el proyecto |
| --- | --- | --- |
| Frontend | Vue 3 · Composition API | Componentes y lógica reactiva |
| Lenguaje | TypeScript | Tipado de datos, componentes y utilidades |
| Build | Vite | Desarrollo y compilación de producción |
| Navegación | Vue Router | Rutas estáticas, fichas dinámicas y página 404 |
| Idiomas | Vue I18n | Traducciones y formatos locales |
| Estilos | SCSS | Tokens de diseño, mixins y estilos responsive |
| Imágenes | WebP · Sharp | Generación y optimización de recursos |
| Tipografía | Red Hat Display · Red Hat Text | Fuentes variables alojadas localmente |
| Testing | Vitest · Playwright · axe-core | Pruebas unitarias, E2E y accesibilidad automatizada |
| Calidad | ESLint · Prettier · vue-tsc | Análisis estático, formato y comprobación de tipos |
| Despliegue | Vercel | Hosting estático, URLs limpias y cabeceras HTTP |

El diseño y la implementación se han refinado con asistencia de Claude Code e Impeccable, comprobaciones visuales mediante Playwright MCP y auditorías con Claude SEO, Lighthouse y PageSpeed Insights.

## Arquitectura

La aplicación separa la interfaz, los datos, las traducciones y la lógica reutilizable. Las fichas de los establecimientos se generan a partir de una única fuente de datos, sin duplicar componentes ni mantener manualmente 37 páginas.

```text
.
├── public/                 # Recursos públicos, favicon, robots.txt e imagen social
├── media/originals/        # Imágenes originales para su procesamiento
├── scripts/                # Optimización y generación de imágenes
├── src/
│   ├── assets/             # Fotografías, logotipos y recursos gráficos
│   ├── components/         # Componentes reutilizables
│   │   ├── home/           # Secciones de Inicio
│   │   └── history/        # Componentes de la cronología
│   ├── composables/        # Lógica reactiva compartida
│   ├── data/               # Datos del centro y de los establecimientos
│   ├── layouts/            # Estructura común de las páginas
│   ├── locales/            # Castellano (es) y valenciano (ca)
│   ├── router/             # Configuración de rutas
│   ├── styles/             # SCSS, tokens y mixins
│   ├── types/              # Tipos TypeScript
│   ├── utils/              # Funciones puras y sus pruebas
│   ├── views/              # Vistas de cada página
│   ├── App.vue             # Componente raíz
│   └── main.ts             # Entrada de la aplicación
├── tests/e2e/              # Pruebas de Playwright
├── vite/                   # Generación de archivos HTML y validación de CSP
├── index.html              # HTML inicial y loader
└── vercel.json             # Configuración de producción
```

### Decisiones técnicas

- **Datos centralizados:** los establecimientos, horarios, servicios e hitos históricos se mantienen en módulos TypeScript.
- **Rutas dinámicas:** `StoreDetailView.vue` construye cada ficha a partir del identificador del establecimiento.
- **Despliegue estático:** el plugin `vite/sitePages.ts` genera archivos HTML para las rutas válidas desde `sitePaths.ts`, incluyendo `404.html`. Sigue siendo una SPA con renderizado en cliente, no una aplicación SSG.
- **Loader sin dependencias:** comienza en `index.html` antes de descargar Vue y se retira desde `App.vue` cuando la aplicación está preparada.
- **Fuentes e imágenes locales:** reduce peticiones externas y permite mantener una CSP restrictiva.

## Instalación

### Requisitos

- Git y npm.
- Node.js compatible con `^22.22.0 || >=24.11.0`, según `package.json`.

Desde una copia local del repositorio:

```bash
npm ci
npm run dev
```

Abre la URL que muestra Vite en la terminal, normalmente `http://localhost:5173`.

### Scripts disponibles

| Comando | Descripción |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Comprobación de tipos y build de producción |
| `npm run preview` | Vista previa local de la build |
| `npm run typecheck` | Comprobación de TypeScript |
| `npm run lint` | Análisis del código con ESLint |
| `npm run format:check` | Verificación del formato |
| `npm run format` | Formateo del código |
| `npm test` | Pruebas unitarias de Vitest |
| `npm run test:e2e` | Pruebas de navegador con Playwright |
| `npm run images` | Regeneración de recursos gráficos optimizados |
| `npm run images:stores` | Conversión de originales de fotografías comerciales |

## Testing

<div align="center">

[![Vitest](https://img.shields.io/badge/Vitest-47%2F47-238636?style=flat-square&logo=vitest&logoColor=white)](package.json)
[![Playwright](https://img.shields.io/badge/Playwright-109%2F109-238636?style=flat-square&logo=playwright&logoColor=white)](tests/e2e/)

**156 pruebas superadas en la última ejecución documentada.**

</div>

Las pruebas cubren rutas, datos comerciales, horarios, filtros, contactos, navegación, internacionalización, accesibilidad automatizada y configuración de infraestructura.

```bash
npm run typecheck
npm run lint
npm run format:check
npm test
npx playwright install chromium
npm run test:e2e
```

La suite E2E levanta una build de producción con `vite preview`. Sus comprobaciones de infraestructura reproducen localmente la configuración de Vercel; no sustituyen a las pruebas HTTP en producción. La validación del despliegue real está documentada en [SEO-AUDIT.md](SEO-AUDIT.md).

## Internacionalización

La aplicación permite alternar entre **Castellano** y **Valencià** mediante Vue I18n.

Los textos se mantienen en [`src/locales/es.ts`](src/locales/es.ts) y [`src/locales/ca.ts`](src/locales/ca.ts). La preferencia se conserva entre visitas y el atributo `lang` se actualiza al cambiar de idioma. Las dos versiones comparten rutas; no hay URLs independientes por idioma en esta fase.

## Seguridad, SEO y despliegue

- Content Security Policy (CSP) sin `unsafe-inline` ni `unsafe-eval`, con hashes para el loader inicial.
- Protección contra clickjacking, `Permissions-Policy`, `nosniff` y `Referrer-Policy`.
- `robots.txt` válido y URLs limpias, con normalización de barra final y extensión HTML.
- Respuestas HTTP 404 reales para las rutas inexistentes comprobadas.
- Restricción `noindex, nofollow` mediante metaetiqueta y cabecera HTTP.

La versión de producción se sirve desde Vercel. El preset es **Vite**, el comando de compilación `npm run build` y el directorio de salida `dist/`. La configuración de cabeceras se encuentra en [`vercel.json`](vercel.json).

<details>
<summary><strong>Limitaciones y decisiones de despliegue</strong></summary>

<br />

- La aplicación es una SPA de renderizado en cliente (CSR). No utiliza SSR ni SSG.
- La URL explícita `/404` devuelve 200 en Vercel al servir directamente `404.html`; las rutas inexistentes comprobadas devuelven 404. La excepción está documentada.
- No se ha habilitado la indexación ni publicado un sitemap orientado a buscadores. `noindex` no es una medida de control de acceso.
- Antes de una eventual adopción oficial habría que revisar el prerenderizado, canonical, sitemap, URLs por idioma, datos estructurados y permisos de los recursos.
- El mapa externo solo se solicita cuando el visitante pulsa el botón correspondiente.
- Si se modifica el loader en `index.html`, el plugin de Vite comprueba los hashes de CSP durante la build e indica cuáles deben actualizarse.
- En otro hosting, sirve `dist/` con URLs sin extensión, `404.html` con estado HTTP 404 para rutas desconocidas y las cabeceras correspondientes.

</details>

## Mantenimiento

<details>
<summary><strong>Establecimientos: añadir, editar y actualizar fotografías</strong></summary>

<br />

- Añade un objeto en [`src/data/stores.ts`](src/data/stores.ts). El `id` coincide con el identificador de la ficha oficial y determina la ruta `/tiendas/<id>`. La portada utiliza `FEATURED_STORE_IDS`.
- Las descripciones se mantienen en `src/data/storeDescriptions.ts`, en ambos idiomas. Un texto se representa como párrafo y un array como lista.
- Los campos de contacto ausentes no se muestran; cuando no existe `hours`, se indica que el horario no está publicado.
- Guarda el logotipo en `src/assets/stores/<id>.svg`, `.webp` o `.png`. Sin recurso se muestra un rótulo con el nombre.
- Guarda la fotografía en `src/assets/store-photos/<id>.webp` (preferiblemente alrededor de 1000 px de ancho y menos de 150 KB). Ajusta el recorte mediante `photoPositions` en `src/data/storePhotos.ts` si es necesario.
- Si requiere atribución, actualiza `photoAttributions` con los créditos y los primeros 12 caracteres del SHA-256 del archivo. Los originales comerciales se pueden convertir con `npm run images:stores`.
- Actualiza `SOURCES.md` cuando cambies datos o recursos.

</details>

<details>
<summary><strong>Horarios, traducciones y fuentes</strong></summary>

<br />

- Horarios: `src/data/schedules.ts` (`areaSchedules`, `specialDays`, `SCHEDULES_VERIFIED_ON`, `SCHEDULE_COVERAGE`). Los días especiales van por orden de fecha. Fuera de la cobertura no se afirma que el centro esté abierto.
- Traducciones: añade las claves tanto a `es.ts` como a `ca.ts`; el tipado permite detectar claves ausentes.
- Documenta las fuentes, fechas de consulta y posibles discrepancias en `SOURCES.md`.

</details>

<details>
<summary><strong>Identidad visual, imágenes y loader</strong></summary>

<br />

- Tokens y mixins: `src/styles/_tokens.scss` y `src/styles/_mixins.scss`.
- Imágenes generales: sustituye los originales en `media/originals/`, revisa `scripts/build-images.mjs`, ejecuta `npm run images` y actualiza textos alternativos y créditos.
- Portada: la silueta se define en `scripts/hero-mask.mjs`; los recursos generados y sus dimensiones se referencian en `src/data/images.ts`. Conserva los textos de `home.hero` coherentes con la imagen.
- Logotipo: `public/images/logo.png`; `npm run images` regenera el símbolo recortado, los iconos y la imagen Open Graph. Si cambia la proporción, revisa `BrandLogo.vue`.
- Loader: HTML y CSS en `index.html`, retirada desde `App.vue`. Previsualización en desarrollo mediante `/?loader`. Aparece una barra indeterminada si la carga supera los 400 ms. Se respeta el movimiento reducido y no se muestra en navegaciones internas.

</details>

## Documentación

| Documento | Contenido |
| --- | --- |
| [DESIGN.md](DESIGN.md) | Identidad visual, composición y decisiones de diseño |
| [SOURCES.md](SOURCES.md) | Fuentes históricas, información comercial, créditos y licencias |
| [SEO-AUDIT.md](SEO-AUDIT.md) | Auditorías, seguridad, SEO, resultados y validación en producción |

## Autoría y derechos

**code-deivid** · Desarrollo frontend y proyecto de portfolio.

[Portfolio](https://www.code-deivid.com/) · [Demostración](https://carrefour-alfafar.vercel.app/)

Carrefour y las marcas de los establecimientos pertenecen a sus respectivos titulares. Las fotografías y recursos gráficos conservan sus licencias originales; algunos tienen su procedencia o permiso de uso pendiente de confirmar. El proyecto no declara una licencia general sobre el código o los recursos de terceros. Consulta [SOURCES.md](SOURCES.md) y revisa las autorizaciones antes de redistribuir o publicar los materiales.

---

<div align="center">

**50 años formando parte de tu historia.**

*1976 — 2026 · Alfafar, València*

<sub>Propuesta conceptual independiente · code-deivid</sub>

</div>

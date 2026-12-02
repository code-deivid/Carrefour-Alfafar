# Carrefour Alfafar · propuesta conceptual

Proyecto conceptual independiente desarrollado por code-deivid. No es una página oficial de Carrefour ni de Carmila.

Vue 3, TypeScript, Vite, Vue Router, Vue I18n y SCSS. Sin backend.

## Uso

Requiere Node 22.22 o posterior de la rama 22, o Node 24.11 en adelante (incluido Node 26). Es el mínimo que piden las dependencias del `package-lock.json`: `chokidar` 6 exige Node ≥ 22.22 y `ast-walker-scope` (de Vue Router), `^22.18 || >=24.11`.

```bash
npm install
npm run dev          # desarrollo
npm run build        # comprobación de tipos y producción
npm run preview      # ver la versión de producción
npm run typecheck
npm run lint
npm run format
npm test             # Vitest
npx playwright install chromium   # solo la primera vez
npm run test:e2e     # Playwright
```

## Estructura

| Carpeta | Contenido |
| --- | --- |
| `src/views` | Una página por ruta |
| `src/components` | Piezas reutilizables; `home/` son las secciones de la portada y `history/`, los capítulos de la historia |
| `src/layouts` | Cabecera, contenido y pie |
| `src/data` | Datos del centro en TypeScript |
| `src/locales` | Textos en castellano (`es`) y valenciano (`ca`) |
| `src/composables` | Lógica reactiva compartida |
| `src/utils` | Funciones puras con sus pruebas |
| `src/styles` | Tokens, mixins y estilos globales |
| `src/router`, `src/types` | Rutas y tipos |
| `media/originals` | Fotografías originales; `npm run images` genera los WebP, el logotipo recortado, los iconos y la imagen para redes |
| `tests/e2e` | Pruebas de Playwright |

## Cambios habituales

**Datos.** Los hechos viven en `src/data` y los textos en `src/locales`. Al cambiar un dato, actualiza `SOURCES.md`.

**Añadir una tienda.** Añade un objeto a `stores` en `src/data/stores.ts`. El `id` es el final de la URL de su ficha oficial y también el de su ficha en esta web (`/tiendas/<id>`, una sola vista: `StoreDetailView.vue`). Horario, teléfono, WhatsApp, correo, web y redes van en el mismo objeto; lo que falte simplemente no se muestra. Sin `hours` se indica que el horario no está publicado. Las tiendas de la portada se eligen en `FEATURED_STORE_IDS`.

**Descripción de una tienda.** En `src/data/storeDescriptions.ts`, en castellano y valenciano, con la misma estructura en los dos idiomas (un texto es un párrafo; un array, una lista).

**Fotografía de un local.** Guarda `src/assets/store-photos/<id>.webp` (apaisada o casi cuadrada, unos 1000 px de ancho y menos de 150 KB) y aparece en su ficha, recortada en 3:2 (4:3 en móvil); sin archivo se muestra un hueco con el logotipo. Si el rótulo queda fuera del recorte, ajusta su encuadre en `photoPositions` de `src/data/storePhotos.ts`. Si la licencia exige atribución, añade pie y crédito en `photoAttributions` junto con el SHA-256 del archivo (`sha256sum archivo.webp`, los 12 primeros caracteres). `npm run images:stores` sigue disponible para convertir originales de `media/originals/store-photos`.

**Cambiar horarios.** En `src/data/schedules.ts`: `areaSchedules`, `specialDays` (por orden de fecha) y `SCHEDULES_VERIFIED_ON`. Amplía `SCHEDULE_COVERAGE` al añadir días; fuera de ese tramo no se afirma que esté abierto.

**Traducciones.** Añade la clave en `es.ts` y en `ca.ts`: TypeScript avisa si falta en uno.

**Fotografías.** Sustituye el archivo en `media/originals`, revisa su entrada en `scripts/build-images.mjs`, ejecuta `npm run images` y actualiza los textos alternativos, pies y créditos (`src/data/sources.ts`).

**Foto de portada.** Es un recorte con transparencia de `exterior-2020.jpg`: la silueta está en `scripts/hero-mask.mjs`. Para usar otra foto, genera `hero-2020-ANCHO.webp` desde `build-images.mjs` (PNG con fondo transparente, o una foto horizontal opaca), ajusta las medidas en `src/data/images.ts` y los textos de `home.hero`. El diseño de `HomeHero.vue` no cambia.

**Logotipos de tiendas.** Guarda el archivo en `src/assets/stores` con el id de la tienda (`misako.svg`, `.webp` o `.png`) y aparece en `/tiendas` y en la portada. Sin archivo, `StoreSign.vue` muestra un rótulo con el nombre. Los PNG con márgenes se dejan en `media/originals/stores` y se convierten con `npm run images`.

**Logotipo.** Sustituye `public/images/logo.png` (se conserva intacto) y ejecuta `npm run images`: se regeneran `logo-mark.png` sin márgenes, `favicon.png`, `apple-touch-icon.png` y `og-image.jpg`. Todas las apariciones usan `BrandLogo.vue`. Si cambia la proporción, actualiza sus medidas ahí.

## Loader

El loader está en `index.html` (marcado y CSS en línea), así se ve con el primer HTML, antes de que llegue el JavaScript. `App.vue` lo retira en cuanto la primera ruta y la tipografía están listas, sin esperar a las imágenes; las navegaciones internas no lo muestran. El logotipo completo aparece con un fundido y una escala mínima; si la carga pasa de 0,4 s, asoma debajo una barra indeterminada (un segmento azul y otro rojo que la recorren). Al terminar, el blanco se funde y descubre la página. Sin JavaScript, o si el script de la app no carga, el loader se oculta. Para revisarlo en desarrollo: `npm run dev` y abre `/?loader`.

## Despliegue

Importa el repositorio en Vercel: detecta Vite y usa `vercel.json` (URL limpias, sin barra final, `noindex` y cabeceras de seguridad).

La build genera un HTML por cada URL válida (las páginas y las 37 fichas, a partir de `src/data/sitePaths.ts`) y un `404.html`, así que cualquier otra dirección responde 404 real sin reescrituras. Lo hace `vite/sitePages.ts`, que también comprueba que los hashes de la CSP coinciden con el script y los estilos en línea de `index.html`: si cambias el loader, la build te dice qué hash poner. `npm run preview` reproduce estas respuestas y cabeceras en local. Detalle y comprobaciones tras desplegar: [SEO-AUDIT.md](SEO-AUDIT.md).

En otro hosting, publica `dist` con las URL sin extensión (`/historia` → `historia.html`), `404.html` para el resto y las cabeceras de `vercel.json`.

## Documentación

`SOURCES.md` (fuentes y licencias) y `DESIGN.md` (decisiones visuales).

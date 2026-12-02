import { stores } from '@/data/stores'

/** Páginas fijas: las rutas de `src/router/routes.ts` sin la ficha dinámica ni el 404. */
export const staticPagePaths = [
  '/',
  '/historia',
  '/tiendas',
  '/servicios',
  '/horarios',
  '/como-llegar',
]

/**
 * Todas las URL válidas de la web. La build genera un HTML por cada una
 * (`vite/sitePages.ts`), así que cualquier otra dirección responde 404 de verdad.
 * Las fichas salen de `stores.ts`: añadir una tienda añade su página.
 */
export const getSitePaths = (): string[] => [
  ...staticPagePaths,
  ...stores.map((store) => `/tiendas/${store.id}`),
]

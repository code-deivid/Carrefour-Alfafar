const files = import.meta.glob<string>('../assets/stores/*.{svg,webp,png}', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
})

/**
 * Logotipos por tienda. Para añadir uno basta con guardarlo en `src/assets/stores`
 * con el id de la tienda como nombre. Procedencia y licencias, en SOURCES.md.
 */
const storeLogos: Record<string, string> = {
  'hipermercado-carrefour': '/images/logo-mark.png',
}

for (const [path, url] of Object.entries(files)) {
  const id = /([^/]+)\.\w+$/.exec(path)?.[1]
  if (id) storeLogos[id] = url
}

export const getStoreLogo = (storeId: string): string | undefined => storeLogos[storeId]

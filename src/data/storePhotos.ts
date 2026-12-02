import type { LocalizedText } from '@/types'

// Solo se guardan las URL: cada foto se descarga cuando su ficha la muestra.
const files = import.meta.glob<string>('../assets/store-photos/*.webp', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
})

export interface StorePhoto {
  src: string
  /** Texto alternativo, cuando la foto no muestra exactamente el local. */
  alt?: LocalizedText
  /** Qué muestra la foto, cuando no es el propio local tal como es hoy. */
  caption?: LocalizedText
  credit?: { label: string; url: string }
}

/**
 * Datos de las fotos que necesitan pie o atribución (licencias CC BY y similares).
 * Una foto propia o con autorización no necesita entrada.
 */
const photoDetails: Partial<Record<string, Omit<StorePhoto, 'src'>>> = {
  'hipermercado-carrefour': {
    alt: {
      es: 'Fachada del centro comercial con los rótulos azules de sus servicios',
      ca: 'Façana del centre comercial amb els rètols blaus dels seus serveis',
    },
    caption: {
      es: 'Exterior del centro, 20 de marzo de 2020, antes de la DANA.',
      ca: 'Exterior del centre, 20 de març de 2020, abans de la DANA.',
    },
    credit: {
      label: 'Ron Oliver, CC BY-SA 4.0 (recortada)',
      url: 'https://commons.wikimedia.org/wiki/File:Supermarket_lines_in_Alfafar,_Spain.jpg',
    },
  },
}

/**
 * Fotos de los locales. Para añadir una basta con guardarla en `src/assets/store-photos`
 * como `<id-de-la-tienda>.webp` (3:2, 1600 × 1067 px) o pasarla por `npm run images:stores`.
 */
const storePhotos: Record<string, StorePhoto> = {}

for (const [path, src] of Object.entries(files)) {
  const id = /([^/]+)\.webp$/.exec(path)?.[1]
  if (id) storePhotos[id] = { src, ...photoDetails[id] }
}

export const getStorePhoto = (storeId: string): StorePhoto | undefined => storePhotos[storeId]

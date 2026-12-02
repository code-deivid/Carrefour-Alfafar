import type { LocalizedText } from '@/types'

// Solo se guardan las URL: cada foto se descarga cuando su ficha la muestra.
const files = import.meta.glob<string>('../assets/store-photos/*.webp', {
  eager: true,
  query: '?url&no-inline',
  import: 'default',
})

export interface PhotoAttribution {
  /**
   * Primeros 12 caracteres del SHA-256 del archivo al que se refiere la atribución.
   * Si se sustituye la foto, el hash deja de coincidir y las pruebas fallan: así una
   * imagen nueva no hereda el autor, la licencia o la fecha de la anterior.
   */
  sha256: string
  /** Texto alternativo, cuando la foto no muestra exactamente el local. */
  alt?: LocalizedText
  /** Qué muestra la foto y cuándo se tomó, si no es el local tal como es hoy. */
  caption?: LocalizedText
  credit?: { label: string; url: string }
}

export interface StorePhoto extends Omit<PhotoAttribution, 'sha256'> {
  src: string
  /** `object-position` del recorte, cuando el centro de la foto no es lo importante. */
  position?: string
}

/**
 * Encuadre de las fotos que se recortan mal centradas (la ficha las muestra en 3:2 y,
 * en móvil, en 4:3). Depende de la composición de cada foto: revísalo si se cambia.
 */
const photoPositions: Partial<Record<string, string>> = {
  // Rótulo a la derecha del encuadre.
  conforama: 'right center',
  'hipermercado-carrefour': 'right center',
  // Fotos casi cuadradas: el rótulo está arriba…
  'mister-minit': 'center top',
  panito: 'center 8%',
  // …o en el mostrador, abajo.
  'manneken-pis': 'center 85%',
}

/**
 * Pie y atribución de las fotos con licencia que lo exige (CC BY y similares). Las fotos
 * aportadas por el desarrollador no tienen entrada: no se conoce autor ni licencia que
 * citar, y no se inventan.
 */
export const photoAttributions: Partial<Record<string, PhotoAttribution>> = {}

/**
 * Fotos de los locales. Para añadir una basta con guardarla en `src/assets/store-photos`
 * como `<id-de-la-tienda>.webp`; la ficha la recorta en 3:2 con `object-fit: cover`.
 */
const storePhotos: Record<string, StorePhoto> = {}

for (const [path, src] of Object.entries(files)) {
  const id = /([^/]+)\.webp$/.exec(path)?.[1]
  if (!id) continue
  const attribution = photoAttributions[id]
  storePhotos[id] = {
    src,
    position: photoPositions[id],
    alt: attribution?.alt,
    caption: attribution?.caption,
    credit: attribution?.credit,
  }
}

export const getStorePhoto = (storeId: string): StorePhoto | undefined => storePhotos[storeId]

/** Identificadores de todas las fotos encontradas, tengan o no tienda (para las pruebas). */
export const storePhotoIds = (): string[] => Object.keys(storePhotos)

/** Identificadores con encuadre propio (para las pruebas). */
export const framedPhotoIds = (): string[] => Object.keys(photoPositions)

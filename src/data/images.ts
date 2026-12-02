import type { ImageAsset } from '@/types'

const imageUrls = import.meta.glob<string>('../assets/images/*.webp', {
  eager: true,
  query: '?url',
  import: 'default',
})

/**
 * Reúne las variantes `nombre-ANCHO.webp` generadas por `npm run images`.
 * `width` y `height` fijan la proporción para reservar espacio antes de cargar.
 */
function createImageAsset(name: string, width: number, height: number): ImageAsset {
  const variantPattern = new RegExp(`/${name}-(\\d+)\\.webp$`)
  const variants = Object.entries(imageUrls)
    .flatMap(([path, url]) => {
      const match = variantPattern.exec(path)
      return match ? [{ url, width: Number(match[1]) }] : []
    })
    .sort((a, b) => a.width - b.width)

  const largest = variants.at(-1)
  if (!largest) throw new Error(`No hay variantes WebP para "${name}". Ejecuta npm run images.`)

  return {
    src: largest.url,
    srcset: variants.map((variant) => `${variant.url} ${variant.width}w`).join(', '),
    width,
    height,
  }
}

const createAerialImage = (year: number) => createImageAsset(`aerial-${year}`, 2000, 1125)

export const images = {
  /** Edificio recortado sobre fondo transparente. Ver README para sustituirlo. */
  hero: createImageAsset('hero-2020', 2400, 1018),
  /** Imagen ilustrativa aportada por el desarrollador: no es una foto documental de 1976. */
  continente: createImageAsset('continente', 1119, 687),
  aerialSite: createImageAsset('aerial-site', 1500, 1000),
  aerialBefore: createAerialImage(1956),
  aerialCenter: createAerialImage(1998),
  aerialAfter: createAerialImage(2024),
}

/**
 * Vuelos del IGN sobre el mismo encuadre (EPSG:25830 · 725162,4366335,725962,4366785).
 * `id` es la clave de `aerial.captions` en los archivos de traducción.
 */
export const aerialViews = [
  { id: 'y1956', label: '1956–57', image: images.aerialBefore },
  { id: 'y1998', label: '1997–98', image: images.aerialCenter },
  { id: 'y2003', label: '1997–2003', image: createAerialImage(2003) },
  { id: 'y2008', label: '2008', image: createAerialImage(2008) },
  { id: 'y2024', label: '2024', image: images.aerialAfter },
]

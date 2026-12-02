// Genera las imágenes derivadas a partir de media/originals y del logotipo.
// Uso: npm run images
import { mkdir, readdir, rm } from 'node:fs/promises'
import sharp from 'sharp'
import { HERO_CROP, heroMask } from './hero-mask.mjs'

const SOURCE_DIR = 'media/originals'
const OUTPUT_DIR = 'src/assets/images'
const LOGO = 'public/images/logo.png'
const IGN_CREDIT = 'Ortofoto: CC BY 4.0 scne.es (IGN)'
const EXTERIOR_CREDIT = 'Ron Oliver, CC BY-SA 4.0 (modificada)'
const BRAND_BLUE = '#005aa9'
// Sombras marino, medios tonos azules y luces blancas.
const DUOTONE_STOPS = [
  [0, 36, 78],
  [62, 128, 198],
  [255, 255, 255],
]

// La ortofoto de 2024 es muy plana: se ajusta contraste y saturación, no el contenido.
const gradeAerial2024 = (image) => image.modulate({ saturation: 1.3 }).linear(1.14, -22)

const aerial = (year, options = {}) => ({
  file: `aerial-${year}.jpg`,
  name: `aerial-${year}`,
  widths: [640, 1200, 2000],
  quality: 62,
  credit: IGN_CREDIT,
  ...options,
})

const images = [
  aerial(1956),
  aerial(1998),
  aerial(2003),
  aerial(2008),
  aerial(2024, { grade: gradeAerial2024 }),
  // Encuadre 3:2 del centro, usado como plano de situación.
  aerial(2024, {
    name: 'aerial-site',
    widths: [640, 1000, 1500],
    extract: { left: 800, top: 200, width: 1500, height: 1000 },
    grade: gradeAerial2024,
  }),
  {
    file: 'exterior-2020.jpg',
    name: 'exterior-2020',
    widths: [640, 1200, 1800],
    // Encuadre sin personas ni matrículas reconocibles.
    extract: { left: 1300, top: 60, width: 2100, height: 1050 },
    credit: EXTERIOR_CREDIT,
  },
  {
    file: 'albufera.jpg',
    name: 'albufera',
    widths: [640, 1200, 2000],
    extract: { left: 0, top: 880, width: 3840, height: 1600 },
    credit: 'lach_n, CC BY 2.0 (recortada)',
  },
]

/** Foto de portada: edificio en duotono azul, con el cielo retirado mediante una máscara. */
async function createHeroCutout() {
  const { data, info } = await sharp(`${SOURCE_DIR}/exterior-2020.jpg`)
    .extract(HERO_CROP)
    .grayscale()
    .normalise({ lower: 1, upper: 97 })
    .linear(1.1, -8)
    .toColourspace('b-w')
    .raw()
    .toBuffer({ resolveWithObject: true })

  const pixelCount = info.width * info.height
  const duotone = Buffer.alloc(pixelCount * 3)
  for (let pixel = 0; pixel < pixelCount; pixel += 1) {
    const position = (data[pixel * info.channels] / 255) * (DUOTONE_STOPS.length - 1)
    const stop = Math.min(Math.floor(position), DUOTONE_STOPS.length - 2)
    const from = DUOTONE_STOPS[stop]
    const to = DUOTONE_STOPS[stop + 1]
    from.forEach((value, channel) => {
      duotone[pixel * 3 + channel] = value + (to[channel] - value) * (position - stop)
    })
  }

  return sharp(duotone, { raw: { width: info.width, height: info.height, channels: 3 } })
    .ensureAlpha()
    .composite([{ input: heroMask, blend: 'dest-in' }])
    .png()
    .toBuffer()
}

await rm(OUTPUT_DIR, { recursive: true, force: true })
await mkdir(OUTPUT_DIR, { recursive: true })

async function saveVariants(source, { name, widths, quality = 74, grade, credit }) {
  for (const width of widths) {
    let image = sharp(source).resize({ width, withoutEnlargement: true })
    if (grade) image = grade(image)

    const { height } = await image
      .withExif({ IFD0: { Copyright: credit } })
      .webp({ quality, alphaQuality: 90 })
      .toFile(`${OUTPUT_DIR}/${name}-${width}.webp`)
    console.log(`${name}-${width}.webp  ${width}x${height}`)
  }
}

for (const { file, extract, ...options } of images) {
  const original = sharp(`${SOURCE_DIR}/${file}`)
  const source = await (extract ? original.extract(extract) : original).toBuffer()
  await saveVariants(source, options)
}

const heroCutout = await createHeroCutout()
await saveVariants(heroCutout, {
  name: 'hero-2020',
  widths: [640, 1200, 1800, 2400],
  quality: 76,
  credit: EXTERIOR_CREDIT,
})

// El logotipo original lleva mucho margen transparente: se recorta sin tocar forma ni color.
const logoMark = await sharp(LOGO).trim().png({ compressionLevel: 9 }).toBuffer()
await sharp(logoMark).toFile('public/images/logo-mark.png')

const createIcon = (size, padding, background) =>
  sharp(logoMark)
    .resize(size - padding * 2, size - padding * 2, { fit: 'contain', background })
    .extend({ top: padding, bottom: padding, left: padding, right: padding, background })
    .png({ compressionLevel: 9 })

await createIcon(64, 0, '#ffffff00').toFile('public/favicon.png')
await createIcon(180, 22, '#ffffff').toFile('public/apple-touch-icon.png')

// Imagen para compartir en redes (Open Graph).
const OG_SIZE = { width: 1200, height: 630 }
const OG_BAND = 150
await sharp({ create: { ...OG_SIZE, channels: 3, background: BRAND_BLUE } })
  .composite([
    {
      input: { create: { width: OG_SIZE.width, height: OG_BAND, channels: 3, background: '#fff' } },
      top: 0,
      left: 0,
    },
    { input: await sharp(logoMark).resize({ height: 90 }).toBuffer(), top: 30, left: 60 },
    { input: await sharp(heroCutout).resize({ width: 1110 }).toBuffer(), top: 159, left: 0 },
  ])
  .withExif({ IFD0: { Copyright: EXTERIOR_CREDIT } })
  .jpeg({ quality: 82 })
  .toFile('public/og-image.jpg')

// Logotipos de tiendas en PNG: sin márgenes y en WebP. Los SVG se usan tal cual.
const STORE_SOURCE_DIR = `${SOURCE_DIR}/stores`
for (const file of await readdir(STORE_SOURCE_DIR)) {
  await sharp(`${STORE_SOURCE_DIR}/${file}`)
    .trim()
    .resize({ width: 480, withoutEnlargement: true })
    .webp({ quality: 88 })
    .toFile(`src/assets/stores/${file.replace(/\.\w+$/, '.webp')}`)
}

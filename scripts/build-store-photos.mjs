// Prepara las fotos de los locales para sus fichas: WebP 3:2 de 1600 × 1067 px.
// Uso: guarda el original en media/originals/store-photos/<id>.(jpg|jpeg|png|webp)
// y ejecuta `npm run images:stores`. El resultado va a src/assets/store-photos/<id>.webp.
import { mkdir, readdir } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SOURCE_DIR = 'media/originals/store-photos'
const OUTPUT_DIR = 'src/assets/store-photos'
const WIDTH = 1600
const HEIGHT = 1067

/** Fotos que salen de otro original del proyecto, con su propio encuadre. */
const extraSources = [
  {
    id: 'hipermercado-carrefour',
    file: 'media/originals/exterior-2020.jpg',
    // Fachada, rótulos y acceso, sin personas ni matrículas reconocibles.
    extract: { left: 950, top: 170, width: 1560, height: 1040 },
  },
]

await mkdir(SOURCE_DIR, { recursive: true })
await mkdir(OUTPUT_DIR, { recursive: true })

const ownSources = (await readdir(SOURCE_DIR))
  .filter((file) => /\.(jpe?g|png|webp)$/i.test(file))
  .map((file) => ({ id: path.parse(file).name, file: path.join(SOURCE_DIR, file) }))

for (const { id, file, extract } of [...extraSources, ...ownSources]) {
  let image = sharp(file).rotate()
  if (extract) image = image.extract(extract)
  await image
    .resize(WIDTH, HEIGHT, { fit: 'cover', position: 'attention' })
    .webp({ quality: 74, effort: 6 })
    .toFile(path.join(OUTPUT_DIR, `${id}.webp`))
  console.log(`${OUTPUT_DIR}/${id}.webp`)
}

import { createHash } from 'node:crypto'
import { readFileSync, statSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { describe, expect, it } from 'vitest'
import { framedPhotoIds, getStorePhoto, photoAttributions } from './storePhotos'
import { getStoreById, stores } from './stores'

const photoFile = (id: string) =>
  fileURLToPath(new URL(`../assets/store-photos/${id}.webp`, import.meta.url))

describe('fotos de las tiendas', () => {
  it('cada una de las 37 tiendas tiene su foto, con el nombre de archivo de su id', () => {
    for (const { id } of stores) {
      expect(getStorePhoto(id)?.src, id).toContain(`/store-photos/${id}.webp`)
    }
  })

  it('ninguna foto de tienda está repetida', () => {
    const hashes = stores.map(({ id }) =>
      createHash('sha256')
        .update(readFileSync(photoFile(id)))
        .digest('hex'),
    )
    expect(new Set(hashes).size).toBe(stores.length)
  })

  it('las fotos se pueden leer, son apaisadas o casi cuadradas y pesan poco', async () => {
    for (const { id } of stores) {
      const { width = 0, height = 0, format } = await sharp(photoFile(id)).metadata()
      expect(format, id).toBe('webp')
      expect(width, id).toBeGreaterThanOrEqual(800)
      // La ficha recorta en 3:2 (4:3 en móvil): más estrecha que 1:1 perdería demasiado.
      expect(width / height, id).toBeGreaterThanOrEqual(1)
      expect(statSync(photoFile(id)).size, id).toBeLessThan(150 * 1024)
    }
  })

  it('los encuadres propios son de tiendas existentes', () => {
    for (const id of framedPhotoIds()) expect(getStoreById(id), id).toBeDefined()
  })

  it('cada atribución corresponde al archivo exacto que se publica', () => {
    // Si una foto se sustituye, su crédito anterior deja de valer hasta que se revise.
    for (const [id, attribution] of Object.entries(photoAttributions)) {
      const hash = createHash('sha256')
        .update(readFileSync(photoFile(id)))
        .digest('hex')
      expect(hash.slice(0, 12), id).toBe(attribution?.sha256)
    }
  })

  it('ninguna foto lleva crédito, pie o fecha sin una atribución explícita', () => {
    for (const { id } of stores) {
      if (photoAttributions[id]) continue
      const photo = getStorePhoto(id)
      expect(photo?.credit ?? photo?.caption ?? photo?.alt, id).toBeUndefined()
    }
  })
})

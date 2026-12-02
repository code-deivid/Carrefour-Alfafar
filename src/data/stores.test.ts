import { describe, expect, it } from 'vitest'
import { storeDescriptions } from './storeDescriptions'
import { getStoreLogo } from './storeLogos'
import { getStorePhoto } from './storePhotos'
import { getRelatedStores, getStoreById, storeCategories, stores } from './stores'

const ids = stores.map(({ id }) => id)

describe('datos de las tiendas', () => {
  it('hay 37 tiendas con identificador único y apto para la URL', () => {
    expect(stores).toHaveLength(37)
    expect(new Set(ids).size).toBe(ids.length)
    for (const id of ids) expect(id).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/)
  })

  it('cada tienda se encuentra por su identificador', () => {
    for (const store of stores) expect(getStoreById(store.id)).toBe(store)
    expect(getStoreById('no-existe')).toBeUndefined()
  })

  it('cada tienda tiene su logotipo y ningún archivo se repite', () => {
    const logos = ids.map(getStoreLogo)
    expect(logos.filter((logo) => !logo)).toEqual([])
    expect(new Set(logos).size).toBe(logos.length)
  })

  it('las categorías son las del directorio', () => {
    for (const { category } of stores) expect(storeCategories).toContain(category)
  })

  it('los contactos tienen un formato utilizable', () => {
    for (const store of stores) {
      if (store.phone) expect(store.phone, store.id).toMatch(/^[6-9]\d{8}$/)
      if (store.whatsapp) expect(store.whatsapp, store.id).toMatch(/^[67]\d{8}$/)
      if (store.email) expect(store.email, store.id).toMatch(/^[^\s@]+@[^\s@]+\.[a-z]+$/)
      for (const url of [store.website, ...(store.social ?? []).map(({ url }) => url)]) {
        if (url) expect(url, store.id).toMatch(/^https?:\/\/[^\s]+$/)
      }
      const networks = (store.social ?? []).map(({ network }) => network)
      expect(new Set(networks).size, store.id).toBe(networks.length)
    }
  })

  it('los horarios son franjas HH:mm válidas', () => {
    for (const { id, hours = [] } of stores) {
      for (const { ranges } of hours) {
        for (const { opens, closes } of ranges) {
          expect(opens, id).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/)
          expect(closes, id).toMatch(/^([01]\d|2[0-3]):[0-5]\d$/)
          expect(opens < closes, id).toBe(true)
        }
      }
    }
  })

  it('las descripciones son de tiendas existentes y tienen la misma estructura en los dos idiomas', () => {
    for (const [id, description] of Object.entries(storeDescriptions)) {
      expect(getStoreById(id), id).toBeDefined()
      if (!description) continue
      const shape = (blocks: typeof description.es) =>
        blocks.map((block) => (Array.isArray(block) ? block.length : 'p'))
      expect(shape(description.ca), id).toEqual(shape(description.es))
    }
  })

  it('las fotos solo se asocian a tiendas existentes', () => {
    expect(getStorePhoto('hipermercado-carrefour')?.credit).toBeDefined()
    expect(getStorePhoto('belros')).toBeUndefined()
  })
})

describe('tiendas relacionadas', () => {
  it('propone cuatro tiendas distintas de la actual, primero las de su categoría', () => {
    for (const store of stores) {
      const related = getRelatedStores(store)
      expect(related).toHaveLength(4)
      expect(related.map(({ id }) => id)).not.toContain(store.id)
      expect(new Set(related).size).toBe(4)

      const sameCategory = stores.filter(
        ({ id, category }) => id !== store.id && category === store.category,
      ).length
      const expectedFirst = Math.min(sameCategory, 4)
      expect(
        related.slice(0, expectedFirst).every(({ category }) => category === store.category),
        store.id,
      ).toBe(true)
    }
  })
})

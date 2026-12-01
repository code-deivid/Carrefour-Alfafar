import { describe, expect, it } from 'vitest'
import { stores } from '@/data/stores'
import type { StoreCategory } from '@/types'
import { filterStores, normalizeText } from './filterStores'

const findNames = (query: string, category: StoreCategory | null = null) =>
  filterStores(stores, { query, category }).map((store) => store.name)

describe('normalizeText', () => {
  it('elimina acentos, apóstrofos y espacios sobrantes', () => {
    expect(normalizeText('  Foster’s   HOLLYWOOD ')).toBe('fosters hollywood')
    expect(normalizeText('Loterías')).toBe('loterias')
  })
})

describe('filterStores', () => {
  it('devuelve todo el directorio sin filtros', () => {
    expect(findNames('')).toHaveLength(stores.length)
  })

  it('busca sin distinguir acentos ni mayúsculas', () => {
    expect(findNames('FOSTERS')).toEqual(['Foster’s Hollywood'])
    expect(findNames('loterias')).toEqual(['Loterías y Apuestas del Estado'])
  })

  it('combina texto y categoría', () => {
    expect(findNames('carrefour', 'food')).toEqual(['Hipermercado Carrefour'])
    expect(findNames('carrefour', 'fashion')).toEqual([])
  })
})

describe('datos del directorio', () => {
  it('no repite identificadores', () => {
    expect(new Set(stores.map(({ id }) => id)).size).toBe(stores.length)
  })
})

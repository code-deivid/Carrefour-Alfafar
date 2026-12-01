import type { Store, StoreCategory } from '@/types'

export interface StoreFilters {
  query: string
  category: StoreCategory | null
}

/** Minúsculas, sin acentos y sin signos, para que «fosters» encuentre «Foster’s». */
export function normalizeText(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

export function filterStores(stores: Store[], { query, category }: StoreFilters): Store[] {
  const normalizedQuery = normalizeText(query)

  return stores.filter(
    (store) =>
      (category === null || store.category === category) &&
      normalizeText(store.name).includes(normalizedQuery),
  )
}

export function sortStoresByName(stores: Store[]): Store[] {
  return [...stores].sort((a, b) => a.name.localeCompare(b.name, 'es'))
}

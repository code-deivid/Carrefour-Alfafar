import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { storeCategories, stores } from '@/data/stores'
import type { StoreCategory } from '@/types'
import { filterStores, sortStoresByName } from '@/utils/filterStores'

const sortedStores = sortStoresByName(stores)

const isStoreCategory = (value: unknown): value is StoreCategory =>
  storeCategories.some((category) => category === value)

/** Filtros del directorio guardados en la URL (?q=…&categoria=…) para poder compartirlos. */
export function useStoreFilters() {
  const route = useRoute()
  const router = useRouter()

  function updateQuery(values: { q?: string; categoria?: string }) {
    const query = { ...route.query, ...values }
    // Los filtros vacíos no se escriben en la URL.
    const activeFilters = Object.entries(query).filter(([, value]) => Boolean(value))
    void router.replace({ query: Object.fromEntries(activeFilters) })
  }

  const query = computed({
    get: () => (typeof route.query.q === 'string' ? route.query.q : ''),
    set: (value) => updateQuery({ q: value }),
  })

  const category = computed({
    get: () => (isStoreCategory(route.query.categoria) ? route.query.categoria : null),
    set: (value: StoreCategory | null) => updateQuery({ categoria: value ?? '' }),
  })

  const filteredStores = computed(() =>
    filterStores(sortedStores, { query: query.value, category: category.value }),
  )

  const hasFilters = computed(() => query.value !== '' || category.value !== null)

  const resetFilters = () => updateQuery({ q: '', categoria: '' })

  return { query, category, filteredStores, hasFilters, resetFilters }
}

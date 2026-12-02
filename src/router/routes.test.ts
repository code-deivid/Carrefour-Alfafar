import { describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import { stores } from '@/data/stores'
import { routes } from './routes'

// La portada carga recursos de public/ que Node no resuelve; aquí no hace falta.
vi.mock('@/views/HomeView.vue', () => ({ default: {} }))

const createTestRouter = () => createRouter({ history: createMemoryHistory(), routes })

describe('rutas de las fichas de tienda', () => {
  it('cada una de las 37 tiendas tiene una ruta /tiendas/:id válida', async () => {
    const router = createTestRouter()
    for (const { id } of stores) {
      await router.push(`/tiendas/${id}`)
      expect(router.currentRoute.value.name, id).toBe('storeDetail')
      expect(router.currentRoute.value.params.slug).toBe(id)
    }
  })

  it('un identificador inexistente muestra la 404 sin cambiar la dirección', async () => {
    const router = createTestRouter()
    await router.push('/tiendas/no-existe?q=x')
    expect(router.currentRoute.value.name).toBe('notFound')
    expect(router.currentRoute.value.fullPath).toBe('/tiendas/no-existe?q=x')
  })

  it('el directorio sigue en /tiendas', async () => {
    const router = createTestRouter()
    await router.push('/tiendas?categoria=food')
    expect(router.currentRoute.value.name).toBe('stores')
  })
})

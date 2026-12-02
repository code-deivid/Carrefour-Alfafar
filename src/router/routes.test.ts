import { describe, expect, it, vi } from 'vitest'
import { createMemoryHistory, createRouter } from 'vue-router'
import { stores } from '@/data/stores'
import { installRouteGuards, routes } from './routes'

// La portada carga recursos de public/ que Node no resuelve; aquí no hace falta.
vi.mock('@/views/HomeView.vue', () => ({ default: {} }))

function createTestRouter() {
  const router = createRouter({ history: createMemoryHistory(), routes })
  installRouteGuards(router)
  return router
}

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

  it('pasar de una ficha válida a otra inexistente también muestra la 404', async () => {
    // Solo cambia el parámetro: un `beforeEnter` no volvería a ejecutarse aquí.
    const router = createTestRouter()
    await router.push('/tiendas/belros')
    await router.push('/tiendas/no-existe')
    expect(router.currentRoute.value.name).toBe('notFound')
    expect(router.currentRoute.value.fullPath).toBe('/tiendas/no-existe')

    await router.push('/tiendas/game')
    expect(router.currentRoute.value.name).toBe('storeDetail')
    expect(router.currentRoute.value.params.slug).toBe('game')
  })

  it('el directorio sigue en /tiendas', async () => {
    const router = createTestRouter()
    await router.push('/tiendas?categoria=food')
    expect(router.currentRoute.value.name).toBe('stores')
  })
})

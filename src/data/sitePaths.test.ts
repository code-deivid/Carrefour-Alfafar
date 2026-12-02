import { describe, expect, it, vi } from 'vitest'
import { getSitePaths, staticPagePaths } from '@/data/sitePaths'
import { stores } from '@/data/stores'
import { routes } from '@/router/routes'

// La portada carga recursos de public/ que Node no resuelve; aquí no hace falta.
vi.mock('@/views/HomeView.vue', () => ({ default: {} }))

describe('sitePaths', () => {
  it('cubre las mismas páginas fijas que el router', () => {
    const routerPaths = routes.map(({ path }) => path).filter((path) => !path.includes(':'))
    expect(staticPagePaths).toEqual(routerPaths)
  })

  it('incluye una URL por cada una de las 37 fichas, sin duplicados', () => {
    const paths = getSitePaths()
    expect(stores).toHaveLength(37)
    expect(paths).toHaveLength(staticPagePaths.length + 37)
    expect(new Set(paths).size).toBe(paths.length)
    for (const { id } of stores) expect(paths).toContain(`/tiendas/${id}`)
  })

  it('genera URL en minúsculas, sin barra final ni extensión', () => {
    for (const path of getSitePaths()) {
      expect(path).toMatch(/^\/([a-z0-9-]+(\/[a-z0-9-]+)?)?$/)
    }
  })
})

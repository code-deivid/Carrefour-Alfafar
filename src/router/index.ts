import { createRouter, createWebHistory } from 'vue-router'
import { installRouteGuards, routes } from './routes'

export type { PageKey } from './routes'

export const navigationItems = [
  { name: 'home', path: '/' },
  { name: 'history', path: '/historia' },
  { name: 'stores', path: '/tiendas' },
  { name: 'services', path: '/servicios' },
  { name: 'schedule', path: '/horarios' },
  { name: 'directions', path: '/como-llegar' },
] as const

/** El router no tiene en cuenta los márgenes de scroll del CSS: se suman aquí. */
function getAnchorOffset(hash: string): number {
  const target = document.getElementById(hash.slice(1))
  const padding = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0
  const margin = target ? parseFloat(getComputedStyle(target).scrollMarginTop) || 0 : 0
  return padding + margin
}

export const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: getAnchorOffset(to.hash) }
    // Cambiar un filtro modifica la query, pero no debe mover la página.
    if (to.path === from.path) return false
    return { top: 0, behavior: 'instant' }
  },
})

installRouteGuards(router)

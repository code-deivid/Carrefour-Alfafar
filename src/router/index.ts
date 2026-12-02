import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

/** Coincide con las claves de `meta` en los archivos de traducción. */
export type PageKey =
  'home' | 'history' | 'stores' | 'services' | 'schedule' | 'directions' | 'notFound'

declare module 'vue-router' {
  interface RouteMeta {
    page: PageKey
  }
}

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
  routes: [
    { path: '/', name: 'home', component: HomeView, meta: { page: 'home' } },
    {
      path: '/historia',
      name: 'history',
      component: () => import('@/views/HistoryView.vue'),
      meta: { page: 'history' },
    },
    {
      path: '/tiendas',
      name: 'stores',
      component: () => import('@/views/StoresView.vue'),
      meta: { page: 'stores' },
    },
    {
      path: '/servicios',
      name: 'services',
      component: () => import('@/views/ServicesView.vue'),
      meta: { page: 'services' },
    },
    {
      path: '/horarios',
      name: 'schedule',
      component: () => import('@/views/ScheduleView.vue'),
      meta: { page: 'schedule' },
    },
    {
      path: '/como-llegar',
      name: 'directions',
      component: () => import('@/views/DirectionsView.vue'),
      meta: { page: 'directions' },
    },
    {
      path: '/:pathMatch(.*)*',
      name: 'notFound',
      component: () => import('@/views/NotFoundView.vue'),
      meta: { page: 'notFound' },
    },
  ],
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: getAnchorOffset(to.hash) }
    // Cambiar un filtro modifica la query, pero no debe mover la página.
    if (to.path === from.path) return false
    return { top: 0, behavior: 'instant' }
  },
})

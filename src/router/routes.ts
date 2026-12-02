import type { RouteRecordRaw } from 'vue-router'
import { getStoreById } from '@/data/stores'
import HomeView from '@/views/HomeView.vue'

/** Coincide con las claves de `meta` en los archivos de traducción. */
export type PageKey =
  | 'home'
  | 'history'
  | 'stores'
  | 'storeDetail'
  | 'services'
  | 'schedule'
  | 'directions'
  | 'notFound'

declare module 'vue-router' {
  interface RouteMeta {
    page: PageKey
  }
}

/** Rutas de la web, separadas del router para poder probarlas sin navegador. */
export const routes: RouteRecordRaw[] = [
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
    // Una sola vista para todas las fichas: el slug es el id de la tienda en `stores.ts`.
    path: '/tiendas/:slug',
    name: 'storeDetail',
    component: () => import('@/views/StoreDetailView.vue'),
    meta: { page: 'storeDetail' },
    // Un slug que no existe muestra la página 404 sin cambiar la dirección.
    beforeEnter: (to) =>
      getStoreById(String(to.params.slug))
        ? true
        : {
            name: 'notFound',
            params: { pathMatch: to.path.slice(1).split('/') },
            query: to.query,
            hash: to.hash,
          },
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
]

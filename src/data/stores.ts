import type { Store, StoreCategory, StoreHours } from '@/types'

export const OFFICIAL_DIRECTORY_URL = 'https://www.cc-carrefour-alfafar.com/tiendas/'

const mondayToSaturday = (opens: string, closes: string): StoreHours[] => [
  { days: 'mondayToSaturday', ranges: [{ opens, closes }] },
]

const galleryHours = mondayToSaturday('10:00', '22:00')
const extendedHours = mondayToSaturday('09:00', '22:00')

/**
 * Directorio del centro. Para añadir una tienda basta con incluir un objeto en la lista;
 * los filtros, el buscador y los recuentos se calculan a partir de ella.
 */
export const stores: Store[] = [
  {
    id: 'administracion-de-loterias',
    name: 'Loterías y Apuestas del Estado',
    category: 'services',
    website: 'https://loteriaschequesort.com',
  },
  {
    id: 'beds',
    name: 'Bed’s',
    category: 'home',
    hours: [
      { days: 'mondayToFriday', ranges: [{ opens: '09:30', closes: '21:30' }] },
      {
        days: 'saturday',
        ranges: [
          { opens: '11:00', closes: '15:00' },
          { opens: '16:00', closes: '21:00' },
        ],
      },
    ],
    website: 'https://www.beds.es/',
  },
  { id: 'belros', name: 'Belros', category: 'food', hours: galleryHours },
  { id: 'condiodo', name: 'Condiodo', category: 'health', hours: galleryHours },
  {
    id: 'conforama',
    name: 'Conforama',
    category: 'home',
    hours: galleryHours,
    website: 'https://www.conforama.es/',
  },
  { id: 'el-marabino', name: 'El Marabino', category: 'restaurants', hours: galleryHours },
  { id: 'endesa', name: 'Endesa', category: 'services', website: 'https://www.endesa.com/es' },
  {
    id: 'joyeria-feli-fashion',
    name: 'Feli Fashion',
    category: 'fashion',
    hours: galleryHours,
    website: 'https://www.joyeriafelifashion.com',
  },
  { id: 'feu-vert', name: 'Feu Vert', category: 'services', website: 'https://www.feuvert.es' },
  {
    id: 'fosters-hollywood',
    name: 'Foster’s Hollywood',
    category: 'restaurants',
    website: 'https://www.fostershollywood.es/',
  },
  {
    id: 'game',
    name: 'Game',
    category: 'technology',
    hours: galleryHours,
    website: 'https://www.game.es/',
  },
  {
    id: 'garma-milenium',
    name: 'Garma Milenium',
    category: 'home',
    hours: galleryHours,
    website: 'https://www.garmamilenium.com/',
  },
  {
    id: 'herbolario-navarro',
    name: 'Herbolario Navarro',
    category: 'food',
    website: 'https://www.herbolarionavarro.es/',
  },
  {
    id: 'hipermercado-carrefour',
    name: 'Hipermercado Carrefour',
    category: 'food',
    hours: extendedHours,
    website:
      'https://www.carrefour.es/tiendas-carrefour/hipermercados/carrefour/alfafar_valencia.aspx',
  },
  {
    id: 'inside',
    name: 'Inside',
    category: 'fashion',
    hours: galleryHours,
    website: 'https://inside-shops.com/es/',
  },
  {
    id: 'liaopastel',
    name: 'Liaopastel',
    category: 'restaurants',
    hours: extendedHours,
    website: 'https://liaopastel.com',
  },
  { id: 'manana', name: 'Manana', category: 'fashion', hours: galleryHours },
  { id: 'manneken-pis', name: 'Manneken Pis', category: 'restaurants', hours: galleryHours },
  { id: 'mioptico', name: 'MiOptico', category: 'health', hours: galleryHours },
  {
    id: 'misako',
    name: 'Misako',
    category: 'fashion',
    hours: galleryHours,
    website: 'https://www.misako.com/',
  },
  { id: 'miss-beauty', name: 'Miss Beauty', category: 'health', hours: galleryHours },
  {
    id: 'mister-minit',
    name: 'Mister Minit',
    category: 'services',
    hours: galleryHours,
    website: 'https://www.misterminit.eu/es_es/',
  },
  { id: 'momo-max', name: 'Momo Max', category: 'fashion', hours: galleryHours },
  { id: 'nm-complementos', name: 'NM Complementos', category: 'fashion', hours: galleryHours },
  { id: 'once', name: 'Once', category: 'services', website: 'https://www.juegosonce.es/' },
  {
    id: 'orange',
    name: 'Orange',
    category: 'technology',
    hours: galleryHours,
    website: 'https://www.orange.es/',
  },
  { id: 'panito', name: 'Panito', category: 'restaurants', hours: galleryHours },
  {
    id: 'perfumarte',
    name: 'Perfumarte',
    category: 'health',
    hours: galleryHours,
    website: 'https://www.perfumarte.com',
  },
  { id: 'smachna-xata', name: 'Smachna Xata', category: 'food', hours: galleryHours },
  {
    id: 'sould-park-parques-infantiles',
    name: 'Sould Park',
    category: 'leisure',
    website: 'https://www.souldpark.com/',
  },
  {
    id: 'tecnotron-fotomaton',
    name: 'Tecnotron – Fotomatón',
    category: 'services',
    website: 'https://www.tecnotron.es/',
  },
  { id: 'tiendanimal', name: 'Tiendanimal', category: 'home', hours: galleryHours },
  { id: 'tool-perruquers', name: 'Tool Perruquers', category: 'health', hours: galleryHours },
  {
    id: 'urban-clean',
    name: 'Urban Clean',
    category: 'services',
    hours: galleryHours,
    website: 'https://www.urbanclean.es/',
  },
  {
    id: 'usa-fitness',
    name: 'USA Fitness',
    category: 'food',
    hours: galleryHours,
    website: 'https://usafitness.es/',
  },
  {
    id: 'viajes-carrefour',
    name: 'Viajes Carrefour',
    category: 'services',
    hours: galleryHours,
    website: 'https://www.viajes.carrefour.es/',
  },
  {
    id: 'you-mobile',
    name: 'You Mobile',
    category: 'technology',
    hours: galleryHours,
    website: 'https://www.youmobile.es/',
  },
]

/** Tienda que encabeza el directorio. */
export const ANCHOR_STORE_ID = 'hipermercado-carrefour'

/** Orden en el que se muestran los filtros. */
export const storeCategories: StoreCategory[] = [
  'food',
  'fashion',
  'restaurants',
  'technology',
  'home',
  'health',
  'leisure',
  'services',
]

const FEATURED_STORE_IDS = [
  'hipermercado-carrefour',
  'conforama',
  'fosters-hollywood',
  'game',
  'tiendanimal',
  'feu-vert',
  'misako',
  'orange',
  'herbolario-navarro',
  'administracion-de-loterias',
  'liaopastel',
  'mioptico',
]

export const featuredStores = FEATURED_STORE_IDS.flatMap(
  (id) => stores.find((store) => store.id === id) ?? [],
)

export const getOfficialStoreUrl = (storeId: string) => `${OFFICIAL_DIRECTORY_URL}${storeId}/`

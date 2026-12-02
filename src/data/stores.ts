import type { Store, StoreCategory, StoreHours } from '@/types'
import { sortStoresByName } from '@/utils/filterStores'

export const OFFICIAL_DIRECTORY_URL = 'https://www.cc-carrefour-alfafar.com/tiendas/'

/** Fecha en la que se copiaron horarios y contactos de las fichas oficiales. */
export const STORES_VERIFIED_ON = '2026-12-02'

const mondayToSaturday = (opens: string, closes: string): StoreHours[] => [
  { days: 'mondayToSaturday', ranges: [{ opens, closes }] },
]

const galleryHours = mondayToSaturday('10:00', '22:00')
const extendedHours = mondayToSaturday('09:00', '22:00')

/**
 * Directorio del centro. Para añadir una tienda basta con incluir un objeto en la lista;
 * los filtros, el buscador, los recuentos y su ficha en /tiendas/:id salen de ella.
 * Las descripciones están en `storeDescriptions.ts`; las fotos, en `src/assets/store-photos`.
 * Los datos de contacto se copian tal cual de la ficha oficial (ver SOURCES.md).
 */
export const stores: Store[] = [
  {
    id: 'administracion-de-loterias',
    name: 'Loterías y Apuestas del Estado',
    category: 'services',
    phone: '961706886',
    email: 'loteriaschequesort@gmail.com',
    website: 'https://loteriaschequesort.com',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/loteriasyapuestas.es' },
      { network: 'x', url: 'https://x.com/loterias_es' },
    ],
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
    phone: '960397506',
    email: 'alfafar@tiendasbeds.es',
    website: 'https://www.beds.es/',
    social: [
      { network: 'instagram', url: 'https://www.instagram.com/oficialbeds/' },
      { network: 'facebook', url: 'https://www.facebook.com/oficialbeds' },
    ],
  },
  {
    id: 'belros',
    name: 'Belros',
    category: 'food',
    hours: [
      ...galleryHours,
      { days: 'openingHolidays', ranges: [{ opens: '10:00', closes: '22:00' }] },
    ],
    phone: '963761386',
    email: 'info@belros.com',
    website: 'http://www.belros.com',
    social: [
      { network: 'facebook', url: 'https://es-es.facebook.com/Belrosfan' },
      { network: 'x', url: 'https://twitter.com/Belros' },
    ],
  },
  {
    id: 'condiodo',
    name: 'Condiodo',
    category: 'health',
    hours: galleryHours,
    phone: '960115200',
    email: 'valencia.alfafar@condiodo.com',
    website: 'http://www.condiodo.com',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/condiodo' },
      { network: 'x', url: 'https://www.twitter.com/condiodo' },
    ],
  },
  {
    id: 'conforama',
    name: 'Conforama',
    category: 'home',
    hours: galleryHours,
    email: 'jcliment@conforama.es',
    website: 'https://www.conforama.es/',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/ConforamaEspana/' },
      { network: 'instagram', url: 'https://www.instagram.com/conforama_es/' },
    ],
  },
  {
    id: 'el-marabino',
    name: 'El Marabino',
    category: 'restaurants',
    hours: galleryHours,
    social: [{ network: 'instagram', url: 'https://www.instagram.com/elmarabinoes/' }],
  },
  {
    id: 'endesa',
    name: 'Endesa',
    category: 'services',
    website: 'https://www.endesa.com/es',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/endesaclientes' },
      { network: 'instagram', url: 'https://www.instagram.com/endesa/' },
      { network: 'x', url: 'https://x.com/endesa' },
      { network: 'linkedin', url: 'https://es.linkedin.com/company/endesa' },
    ],
  },
  {
    id: 'joyeria-feli-fashion',
    name: 'Feli Fashion',
    category: 'fashion',
    hours: galleryHours,
    phone: '963822658',
    email: 'lisamediterranea@felifashion.com',
    website: 'https://www.joyeriafelifashion.com',
  },
  {
    id: 'feu-vert',
    name: 'Feu Vert',
    category: 'services',
    phone: '963756263',
    email: 'autocentro004@feuvert.es',
    website: 'https://www.feuvert.es',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/feuvert.es/' },
      { network: 'instagram', url: 'https://instagram.com/feuvert.es' },
      { network: 'youtube', url: 'https://www.youtube.com/canalfeuvertespana' },
    ],
  },
  {
    id: 'fosters-hollywood',
    name: 'Foster’s Hollywood',
    category: 'restaurants',
    website: 'https://www.fostershollywood.es/',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/fostershollywood' },
      { network: 'instagram', url: 'https://www.instagram.com/fostershollywood' },
      { network: 'tiktok', url: 'https://www.tiktok.com/@fosters_hollywood' },
      { network: 'youtube', url: 'https://www.youtube.com/user/CanalFosterHollywood' },
    ],
  },
  {
    id: 'game',
    name: 'Game',
    category: 'technology',
    hours: galleryHours,
    phone: '961249609',
    email: 'carlos.ruiz@game.es',
    website: 'https://www.game.es/',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/VideojuegosGAME' },
      { network: 'instagram', url: 'https://www.instagram.com/videojuegosgame/' },
      { network: 'x', url: 'https://twitter.com/videojuegosgame' },
    ],
  },
  {
    id: 'garma-milenium',
    name: 'Garma Milenium',
    category: 'home',
    hours: galleryHours,
    website: 'https://www.garmamilenium.com/',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/Garmalez/' },
      { network: 'instagram', url: 'https://www.instagram.com/garma_milenium/' },
      { network: 'youtube', url: 'https://www.youtube.com/channel/UCID_jpX2EA5OkJl1SL_oAvg' },
    ],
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
    phone: '914908900',
    website:
      'https://www.carrefour.es/tiendas-carrefour/hipermercados/carrefour/alfafar_valencia.aspx',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/carrefoures' },
      { network: 'instagram', url: 'https://www.instagram.com/carrefoures/' },
    ],
    contactNote: {
      es: 'Es el teléfono que publica la ficha del centro. La ficha del hipermercado en carrefour.es da el 963 886 641, el que usa el resto de esta web.',
      ca: 'És el telèfon que publica la fitxa del centre. La fitxa de l’hipermercat a carrefour.es dona el 963 886 641, el que fa servir la resta d’esta web.',
    },
  },
  {
    id: 'inside',
    name: 'Inside',
    category: 'fashion',
    hours: galleryHours,
    phone: '963185177',
    email: 'esp355@inside-shops.com',
    website: 'https://inside-shops.com/es/',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/InsideShops' },
      { network: 'instagram', url: 'https://instagram.com/insideshops' },
      { network: 'x', url: 'https://twitter.com/INSIDEShops' },
      { network: 'youtube', url: 'http://www.youtube.com/insideshopstv' },
    ],
  },
  {
    id: 'liaopastel',
    name: 'Liaopastel',
    category: 'restaurants',
    hours: extendedHours,
    phone: '613610038',
    email: 'info@liaopastel.com',
    website: 'https://liaopastel.com',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/liaopasteloficial' },
      { network: 'instagram', url: 'https://www.instagram.com/liaopasteloficial' },
      { network: 'tiktok', url: 'https://www.tiktok.com/@liaopastel' },
    ],
  },
  {
    id: 'manana',
    name: 'Manana',
    category: 'fashion',
    hours: galleryHours,
    social: [{ network: 'instagram', url: 'https://www.instagram.com/mananaboho/' }],
  },
  {
    id: 'manneken-pis',
    name: 'Manneken Pis',
    category: 'restaurants',
    hours: galleryHours,
    email: 'consuelop25@hotmail.com',
    website: 'http://www.gofresmannekenpis.com',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/gofresmannekenpis' },
      { network: 'instagram', url: 'https://www.instagram.com/gofresmannekenpis' },
      { network: 'x', url: 'https://x.com/gofresmanneken' },
    ],
  },
  {
    id: 'mioptico',
    name: 'MiOptico',
    category: 'health',
    hours: galleryHours,
    phone: '963961531',
    whatsapp: '648681655',
    email: 'alfafar@mi-optico.com',
    website: 'http://www.mi-optico.com/',
    social: [{ network: 'facebook', url: 'https://www.facebook.com/mioptico' }],
  },
  {
    id: 'misako',
    name: 'Misako',
    category: 'fashion',
    hours: galleryHours,
    website: 'https://www.misako.com/',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/Misakoshop/' },
      { network: 'instagram', url: 'https://www.instagram.com/misakoshop/' },
      { network: 'tiktok', url: 'https://www.tiktok.com/@misakoshop' },
    ],
  },
  { id: 'miss-beauty', name: 'Miss Beauty', category: 'health', hours: galleryHours },
  {
    id: 'mister-minit',
    name: 'Mister Minit',
    category: 'services',
    hours: galleryHours,
    website: 'https://www.misterminit.eu/es_es/',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/MisterMinitEspana' },
      { network: 'instagram', url: 'https://www.instagram.com/mister_minit_eu/' },
    ],
  },
  {
    id: 'momo-max',
    name: 'Momo Max',
    category: 'fashion',
    hours: galleryHours,
    social: [{ network: 'instagram', url: 'https://www.instagram.com/momomax_vlc/' }],
  },
  { id: 'nm-complementos', name: 'NM Complementos', category: 'fashion', hours: galleryHours },
  {
    id: 'once',
    name: 'Once',
    category: 'services',
    phone: '911253412',
    email: 'sacliente@juegosonce.es',
    website: 'https://www.juegosonce.es/',
    social: [
      { network: 'x', url: 'https://twitter.com/juegosonce' },
      { network: 'facebook', url: 'https://www.facebook.com/juegosonce' },
    ],
  },
  {
    id: 'orange',
    name: 'Orange',
    category: 'technology',
    hours: galleryHours,
    phone: '615415927',
    whatsapp: '615415927',
    email: 'cc.alfafar@onestore.es',
    website: 'https://www.orange.es/',
    social: [{ network: 'facebook', url: 'https://www.facebook.com/tiendasconexionorange' }],
  },
  {
    id: 'panito',
    name: 'Panito',
    category: 'restaurants',
    hours: galleryHours,
    phone: '961324216',
    email: 'panito@panito.com.es',
  },
  {
    id: 'perfumarte',
    name: 'Perfumarte',
    category: 'health',
    hours: galleryHours,
    website: 'https://www.perfumarte.com',
  },
  {
    id: 'smachna-xata',
    name: 'Smachna Xata',
    category: 'food',
    hours: galleryHours,
    social: [{ network: 'instagram', url: 'https://www.instagram.com/smachnaxata/' }],
  },
  {
    id: 'sould-park-parques-infantiles',
    name: 'Sould Park',
    category: 'leisure',
    phone: '622608991',
    email: 'atencionalcliente@souldpark.com',
    website: 'https://www.souldpark.com/',
    social: [
      { network: 'instagram', url: 'https://www.instagram.com/souldparkocio/' },
      { network: 'facebook', url: 'https://www.facebook.com/souldpark/' },
      { network: 'tiktok', url: 'https://www.tiktok.com/@souldpark' },
    ],
  },
  {
    id: 'tecnotron-fotomaton',
    name: 'Tecnotron – Fotomatón',
    category: 'services',
    phone: '914750972',
    email: 'info@tecnotron.es',
    website: 'https://www.tecnotron.es/',
    social: [
      { network: 'instagram', url: 'https://www.instagram.com/tecnotron.es/' },
      { network: 'facebook', url: 'https://www.facebook.com/tecnotron.es/' },
    ],
  },
  {
    id: 'tiendanimal',
    name: 'Tiendanimal',
    category: 'home',
    hours: galleryHours,
    phone: '960075914',
    email: 'ta018alfafar@tiendanimal.es',
    website: 'http://www.tiendanimal.es/',
    // El enlace de Instagram de la ficha está roto («instagram.comtiendanimal»): no se publica.
    social: [{ network: 'facebook', url: 'https://m.facebook.com/tiendanimal' }],
  },
  {
    id: 'tool-perruquers',
    name: 'Tool Perruquers',
    category: 'health',
    hours: galleryHours,
    phone: '960068536',
    email: 'salontoolox@hotmail.com',
  },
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
    phone: '963836599',
    email: 'alfafar@tiendausa.es',
    website: 'https://usafitness.es/',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/usafitness.es/' },
      { network: 'instagram', url: 'https://www.instagram.com/usafitnessoficial/' },
    ],
  },
  {
    id: 'viajes-carrefour',
    name: 'Viajes Carrefour',
    category: 'services',
    hours: galleryHours,
    phone: '961133744',
    whatsapp: '722276015',
    email: 'es_viajes1733@carrefour.com',
    website: 'https://www.viajes.carrefour.es/',
    social: [
      { network: 'facebook', url: 'https://www.facebook.com/ViajesCarrefourES/' },
      { network: 'instagram', url: 'https://instagram.com/viajescarrefour' },
    ],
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

const storesById = new Map(stores.map((store) => [store.id, store]))

export const getStoreById = (id: string): Store | undefined => storesById.get(id)

export const featuredStores = FEATURED_STORE_IDS.flatMap((id) => getStoreById(id) ?? [])

export const getOfficialStoreUrl = (storeId: string) => `${OFFICIAL_DIRECTORY_URL}${storeId}/`

/**
 * Tiendas para «También te puede interesar»: primero las de la misma categoría, empezando
 * por la siguiente en orden alfabético para que cada ficha proponga otras distintas;
 * si no llegan, se completa con el resto del directorio.
 */
export function getRelatedStores(store: Store, limit = 4): Store[] {
  const sorted = sortStoresByName(stores)
  const position = sorted.findIndex(({ id }) => id === store.id)
  const rotated = [...sorted.slice(position + 1), ...sorted.slice(0, position)]
  const sameCategory = rotated.filter(({ category }) => category === store.category)
  const others = rotated.filter(({ category }) => category !== store.category)
  return [...sameCategory, ...others].slice(0, limit)
}

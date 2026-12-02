import type { Source } from '@/types'

/** Fuentes consultadas. El detalle de cada dato está en SOURCES.md. */
export const sources: Source[] = [
  {
    id: 'center',
    label: 'C.C. Carrefour Alfafar',
    url: 'https://www.cc-carrefour-alfafar.com/',
  },
  {
    id: 'hypermarket',
    label: 'Carrefour.es · Hipermercado Alfafar',
    url: 'https://www.carrefour.es/tiendas-carrefour/hipermercados/carrefour/alfafar_valencia.aspx',
  },
  {
    id: 'pressRelease2016',
    label: 'Carrefour · Nota de prensa, 30/03/2016 (PDF)',
    url: 'https://www.carrefour.es/_includes/multimedia/es/npCRFvalencia_tcm5-38408.pdf',
  },
  {
    id: 'valenciaBonita',
    label: 'Valencia Bonita · Los orígenes de los supermercados',
    url: 'https://www.valenciabonita.es/2017/10/27/los-origenes-de-los-supermercados-en-valencia/',
  },
  {
    id: 'ara',
    label: 'Ara · Qué se hizo del Pryca',
    url: 'https://es.ara.cat/economia/empresas/hizo-pryca-nacio-carrefour-gigante-supermercados_1_5900467.html',
  },
  {
    id: 'ser',
    label: 'Cadena SER · Reapertura (25/02/2025)',
    url: 'https://cadenaser.com/comunitat-valenciana/2025/02/25/carrefour-alfafar-reabre-sus-puertas-tras-la-dana-con-una-emotiva-ceremonia-radio-valencia/',
  },
  {
    id: 'energyPress',
    label: 'Carrefour · Sala de prensa',
    url: 'https://www.carrefour.es/grupo-carrefour/sala-de-prensa/noticias.aspx?tcm=tcm:5-59315',
  },
  {
    id: 'interempresas',
    label: 'Interempresas · Sistema de baterías',
    url: 'https://www.interempresas.net/Energia/617245-Carrefour-Alfafar-estrena-el-primer-sistema-de-baterias-en-un-hipermercado-espanol.html',
  },
]

/** Calendario laboral de 2027. */
export const scheduleSources: Source[] = [
  {
    id: 'boe2027',
    label: 'BOE · Fiestas laborales de 2027',
    url: 'https://www.boe.es/buscar/doc.php?id=BOE-A-2026-21254',
  },
  {
    id: 'localHolidays2027',
    label: 'elperiodic.com · Festivos locales de 2027',
    url: 'https://www.elperiodic.com/calendario-laboral-2027-comunitat-valenciana-consulta-festivos-locales-municipio_1103642',
  },
]

/** Autoría y licencia de las imágenes: la atribución es obligatoria. */
export const imageCredits: Source[] = [
  {
    id: 'ign',
    label: 'Ortofotos 1956–2024 · CC BY 4.0 scne.es (IGN)',
    url: 'https://pnoa.ign.es/',
  },
  {
    id: 'exterior',
    label: 'Exterior, 2020 · Ron Oliver, CC BY-SA 4.0, modificada',
    url: 'https://commons.wikimedia.org/wiki/File:Supermarket_lines_in_Alfafar,_Spain.jpg',
  },
  {
    id: 'feuVert',
    label: 'Logotipo de Feu Vert · Carron-Fourt, CC BY-SA 4.0',
    url: 'https://commons.wikimedia.org/wiki/File:2021_FV_LOGOTYPE_EXE_1000x1000px-02.png',
  },
  {
    id: 'albufera',
    label: 'L’Albufera, 2015 · lach_n, CC BY 2.0',
    url: 'https://commons.wikimedia.org/wiki/File:Albufera_Rice_Paddy_2.jpg',
  },
]

export function getSource(id: string): Source {
  const source = sources.find((candidate) => candidate.id === id)
  if (!source) throw new Error(`No existe la fuente "${id}".`)
  return source
}

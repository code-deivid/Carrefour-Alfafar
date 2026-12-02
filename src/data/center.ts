const MAP_QUERY = encodeURIComponent('Carrefour Alfafar, Avenida de la Albufera, 46910 Alfafar')

export const center = {
  streetAddress: 'Avenida de la Albufera, s/n',
  postalAddress: '46910 Alfafar, Valencia',
  phone: { display: '963 886 641', href: 'tel:+34963886641' },
  officialUrl: 'https://www.cc-carrefour-alfafar.com/',
  officialScheduleUrl: 'https://www.cc-carrefour-alfafar.com/horario-y-festivos-de-apertura/',
  officialServicesUrl: 'https://www.cc-carrefour-alfafar.com/servicios/',
  hypermarketUrl:
    'https://www.carrefour.es/tiendas-carrefour/hipermercados/carrefour/alfafar_valencia.aspx',
  transportUrl: 'https://atmv.gva.es/',
  googleMapsUrl: `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`,
  appleMapsUrl: 'https://maps.apple.com/?ll=39.41895,-0.37914&q=Carrefour%20Alfafar',
  // Política de privacidad y atribución del mapa incrustado.
  mapPrivacyUrl: 'https://osmfoundation.org/wiki/Privacy_Policy',
  mapCopyrightUrl: 'https://www.openstreetmap.org/copyright',
  /** Ortofoto del plano de situación: fuente de la atribución CC BY 4.0. */
  orthophotoUrl: 'https://pnoa.ign.es/',
  mapEmbedUrl:
    'https://www.openstreetmap.org/export/embed.html?bbox=-0.38714%2C39.41395%2C-0.37114%2C39.42395&layer=mapnik&marker=39.41895%2C-0.37914',
} as const

export const fullAddress = `${center.streetAddress}, ${center.postalAddress}`

export const author = { name: 'code-deivid', url: 'https://code-deivid.com' } as const

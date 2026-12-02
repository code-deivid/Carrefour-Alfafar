import type { MessageSchema } from './es'

const ca: MessageSchema = {
  site: {
    name: 'Carrefour Alfafar',
    town: 'Alfafar',
    tagline: 'Proposta conceptual',
    skipToContent: 'Salta al contingut principal',
    disclaimer:
      'Projecte conceptual independent desenvolupat per code-deivid. No és una pàgina oficial de Carrefour ni de Carmila.',
    newTab: '(s’obri en una pestanya nova)',
  },

  nav: {
    label: 'Navegació principal',
    home: 'Inici',
    history: 'La nostra història',
    stores: 'Tendes',
    services: 'Serveis',
    schedule: 'Horaris',
    directions: 'Com arribar',
    openMenu: 'Obri el menú',
    closeMenu: 'Tanca el menú',
    language: 'Idioma',
    call: 'Telefona al {phone}',
  },

  meta: {
    home: {
      title: 'Carrefour Alfafar · Proposta conceptual',
      description:
        'Horaris, tendes, serveis i 50 anys d’història del Centre Comercial Carrefour Alfafar. Proposta independent, no oficial.',
    },
    history: {
      title: 'La nostra història',
      description:
        'De l’horta de 1956 al centre comercial de hui: mig segle de Carrefour Alfafar contat amb fotografies aèries.',
    },
    stores: {
      title: 'Tendes',
      description: 'Directori d’establiments del Centre Comercial Carrefour Alfafar.',
    },
    services: {
      title: 'Serveis',
      description: 'Serveis disponibles al Centre Comercial Carrefour Alfafar.',
    },
    schedule: {
      title: 'Horaris',
      description: 'Horari de l’hipermercat, la galeria comercial i la restauració.',
    },
    directions: {
      title: 'Com arribar',
      description: 'Adreça, mapes i accessos en cotxe, transport públic i bicicleta.',
    },
    storeDetail: {
      title: '{name} · Tendes',
      description:
        '{name} al Centre Comercial Carrefour Alfafar: horari, contacte i descripció de l’establiment.',
    },
    notFound: {
      title: 'Pàgina no trobada',
      description: 'La pàgina que busques no existix.',
    },
  },

  aerial: {
    compare: 'Compara les fotografies aèries de 1956–57 i 2024',
    compareValue: 'El {percent} % de la imatge mostra 1956–57',
    before: 'Horta, 1956–57',
    beforeAlt:
      'Fotografia aèria en blanc i negre de 1956–57: camps d’horta en el lloc que hui ocupa el centre.',
    afterAlt:
      'Ortofoto en color de 2024: coberta del centre comercial i aparcament, al costat de la V-31.',
    credit: 'Ortofotos: CC BY 4.0 scne.es (IGN)',
    chooseYear: 'Tria un any',
    viewAlt: 'Vista aèria de l’emplaçament del centre en {year}.',
    captions: {
      y1956:
        'Vol americà, 1956–1957. Parcel·les d’horta i alguna casa dispersa. A la dreta, el camí recte per on hui passa la V-31.',
      y1998:
        'Vol de 1997–1998. L’hipermercat i l’aparcament ja fa més de vint anys que estan en peu.',
      y2003:
        'Ortofoto del programa SIGPAC, 1997–2003. Els voltants continuen sent en bona part solars i camps.',
      y2008: 'Ortofoto PNOA de 2008. Al sud ha crescut un nou conjunt comercial.',
      y2024: 'Ortofoto PNOA de 2024. El centre, envoltat pel parc comercial d’Alfafar.',
    },
  },

  home: {
    hero: {
      titleLead: '50 anys',
      titleRest: 'formant part de la teua història.',
      discover: 'Descobrix la nostra història',
      plan: 'Planifica la visita',
      photoAlt:
        'Façana del centre en 2020, en tons blaus: ràfec, rètol de servicis i coberta en forma de piràmide.',
      photoCredit: 'El centre al març de 2020. Foto: Ron Oliver, CC BY-SA 4.0, modificada.',
    },
    today: {
      title: 'Hui al centre',
      scheduleLink: 'Horaris i dies especials',
    },
    history: {
      title: 'On hui aparques, abans es regava',
      text: 'El 30 de març de 1976 va obrir a Alfafar el primer hipermercat de la companyia a la Comunitat Valenciana. Vint anys abans, el mateix terreny era horta.',
      link: 'Recorre els 50 anys',
      yearsLabel: 'Ves a un any de la història',
    },
    stores: {
      title: 'Ací trobes',
      link: 'Mira les {count} tendes',
    },
    services: {
      title: 'I de pas, resols',
      link: 'Tots els serveis',
    },
    community: {
      title: 'Alfafar va tornar a alçar la persiana',
      steps: {
        flood: {
          date: '29 d’octubre de 2024',
          text: 'La DANA deixa el centre greument danyat, com tantes cases i comerços de l’Horta Sud.',
        },
        works: {
          date: 'Des del primer moment',
          text: 'La companyia garantix l’ocupació de les 300 persones que treballen a Alfafar.',
        },
        reopening: {
          date: '25 de febrer de 2025',
          text: 'L’hipermercat reobri. A l’entrada, un mural fotogràfic recorda la plantilla, els proveïdors i la clientela.',
        },
      },
      source: 'Font: Cadena SER, 25 de febrer de 2025',
    },
    plan: {
      title: 'Planifica la visita',
      directionsLink: 'Cotxe, autobús i bicicleta',
    },
  },

  history: {
    title: 'Mig segle en el mateix lloc',
    intro:
      'Abans de ser un hipermercat va ser horta. Esta és la història del lloc, des de l’aire i any rere any.',
    yearsLabel: 'Anys',
    sourcesLabel: 'Fonts',
    openingPhoto:
      'Imatge il·lustrativa de l’hipermercat amb el rètol de Continente. No és una fotografia documental de 1976.',
    openingAlt:
      'Façana d’un hipermercat amb el rètol roig «Continente» damunt de l’entrada envidrada i un aparcament amb cotxes i clients.',
    openingFacts: {
      opened: 'Obertura',
      openedValue: '30 de març de 1976',
      sign: 'Rètol',
      signValue: 'Continente',
      today: 'Des de 2000',
      todayValue: 'Carrefour',
    },
    reopeningPhoto: {
      alt: 'Interior de l’hipermercat: passadís amb clients i una paret amb les paraules «Gràcies» i «¡Gracias!» damunt d’una franja de fotografies en blanc i negre.',
      caption: 'El mural d’agraïment, al costat de l’entrada de l’hipermercat.',
    },
    prologue: {
      title: 'Abans, l’horta',
      text: 'Arrossega la línia: a un costat, els camps del vol de 1956–57; a l’altre, el centre en 2024.',
    },
    flights: {
      title: 'El mateix enquadrament, cinc vols',
    },
    milestones: {
      opening: {
        title: 'El començament',
        text: 'El 30 de març obri les portes l’hipermercat d’Alfafar, aleshores amb el rètol de Continente. És el primer de la companyia a la Comunitat Valenciana.',
      },
      carrefour: {
        title: 'Una nova etapa',
        text: 'La integració de Pryca i Continente a Espanya dona pas a una etapa comuna davall la marca Carrefour.',
      },
      fortyYears: {
        title: 'Quaranta anys',
        text: 'Carrefour celebra les quatre dècades d’Alfafar i trau la festa al centre de València.',
      },
      dana: {
        title: 'La DANA',
        text: 'El 29 d’octubre, la riuada causa greus danys al centre i als municipis que l’envolten. La tenda tanca.',
      },
      reopening: {
        title: 'Tornar a començar',
        text: 'El 25 de febrer reobri l’hipermercat després de les obres de reconstrucció. A l’entrada s’instal·la un mural fotogràfic dedicat a la plantilla, els proveïdors i la clientela.',
      },
      energy: {
        title: 'L’energia de la coberta',
        text: 'També en 2025, Carrefour anuncia a Alfafar un sistema de bateries de {battery}\u00a0kWh connectat a la planta fotovoltaica de la coberta.',
      },
      fiftyYears: {
        title: 'Cinquanta anys',
        text: 'El 30 de març es complixen 50 anys de l’obertura.',
      },
    },
    figures: {
      title: 'Així era en 2016',
      stats: {
        staff: 'persones treballaven a Carrefour Alfafar',
        area: 'de superfície de venda',
        regional: 'empleats a la Comunitat Valenciana',
        suppliers: 'empreses valencianes amb què va mantindre relacions comercials en 2015',
      },
      moreThan: 'Més de',
      founding:
        'D’eixos empleats, {count} continuaven en la companyia des de la seua arribada a València.',
      note: 'Xifres històriques de la nota de premsa de Carrefour del 30 de març de 2016. No descriuen la situació actual.',
    },
    popUp: {
      title: 'Una tenda efímera al Mercat de Tapineria',
      text: 'Del 30 de març al 10 d’abril de 2016, Carrefour obri una tenda temporal al centre de València per a celebrar l’aniversari.',
      activities: {
        decoration: 'Tallers de decoració',
        fashion: 'Sessions de moda',
        tastings: 'Degustacions de productes',
      },
    },
    energy: {
      title: 'Com funciona',
      panels: 'panells fotovoltaics a la coberta',
      battery: 'de bateries connectades a la planta',
      caption:
        'Els panells de la coberta generen electricitat i les bateries permeten emmagatzemar-la. Dades anunciades per Carrefour en 2025.',
    },
  },

  stores: {
    title: 'Tendes',
    intro: '{count} establiments, de l’hipermercat a l’òptica, en un mateix directori.',
    searchLabel: 'Busca per nom',
    searchPlaceholder: 'Busca una tenda',
    filterLabel: 'Filtra per categoria',
    all: 'Totes',
    results: 'Cap establiment | 1 establiment | {count} establiments',
    emptyTitle: 'Cap tenda coincidix amb la teua busca.',
    emptyText: 'Prova amb un altre nom o lleva els filtres.',
    reset: 'Neteja els filtres',
    showAll: 'Mira totes les tendes',
    searchEverywhere: 'Busca en totes les categories',
    logoNote:
      'Els logotips pertanyen als seus titulars; si no n’hi ha un d’ús lliure, es mostra el nom.',
    viewDetails: 'Mira la fitxa',
    note: 'Horaris copiats de la fitxa oficial de cada establiment el {date}; si no apareixen, és que la fitxa no els publica. Els diumenges i festius poden variar.',
    categories: {
      food: 'Alimentació',
      fashion: 'Moda i complements',
      restaurants: 'Restauració',
      technology: 'Tecnologia',
      home: 'Llar i mascotes',
      health: 'Salut i bellesa',
      leisure: 'Oci',
      services: 'Serveis',
    },
    days: {
      mondayToSaturday: 'Dl. a ds.',
      mondayToFriday: 'Dl. a dv.',
      saturday: 'Dissabte',
      openingHolidays: 'Festius',
    },
  },

  storeDetail: {
    breadcrumb: 'Estàs en',
    back: 'Torna al directori',
    about: 'Sobre {name}',
    descriptionSource: 'Text basat en la fitxa oficial del centre.',
    photoAlt: 'Local de {name} al Centre Comercial Carrefour Alfafar',
    photoPending: 'Encara no hi ha cap fotografia d’este local.',
    hours: 'Horari',
    holidayHours: 'Festius d’obertura',
    specialHours: 'Horaris especials',
    notPublished: 'No publicat',
    noHours: 'La fitxa oficial no publica l’horari d’este establiment.',
    centerSchedule: 'Horari i festius del centre',
    hoursSource: 'Segons la fitxa oficial, consultada el {date}.',
    contact: 'Contacte',
    phone: 'Telèfon',
    whatsapp: 'WhatsApp',
    email: 'Correu electrònic',
    visitWebsite: 'Visita la web',
    social: 'Xarxes socials',
    noContact: 'La fitxa oficial no publica dades de contacte d’este establiment.',
    officialPage: 'Fitxa oficial del centre',
    related: 'També et pot interessar',
    allStores: 'Mira les {count} tendes',
    days: {
      mondayToSaturday: 'Dilluns a dissabte',
      mondayToFriday: 'Dilluns a divendres',
      saturday: 'Dissabtes',
      openingHolidays: 'Festius d’obertura',
    },
  },

  services: {
    title: 'Serveis',
    intro: 'El que pots resoldre al centre sense tornar a agafar el cotxe.',
    officialLink: 'Serveis en la web oficial',
    moreInfo: 'Més informació oficial',
    note: 'Preus, condicions d’ús i accessibilitat de cada servei: consulta-ho al centre o en la seua web oficial.',
    groups: {
      mobility: 'Per a moure’t',
      errands: 'Gestions i encàrrecs',
      family: 'Durant la visita',
      care: 'Cura personal i roba',
    },
    items: {
      petrolStation: { name: 'Gasolinera' },
      taxi: { name: 'Taxi' },
      bikeParking: { name: 'Aparcament per a bicicletes', text: 'En l’accés principal.' },
      bikeAssembly: { name: 'Muntatge de bicicletes' },
      cashMachine: { name: 'Caixer automàtic', text: 'Dins del centre.' },
      homeDelivery: { name: 'Servei a domicili', text: 'Consulta zones i condicions.' },
      lottery: { name: 'Administració de loteries' },
      photoBooth: { name: 'Fotomaton' },
      keyCutting: { name: 'Reproducció de claus' },
      wifi: { name: 'Wi-Fi gratuït' },
      playArea: { name: 'Zona infantil', text: 'Espai de joc per als més menuts.' },
      petFriendly: {
        name: 'Centre pet friendly',
        text: 'Admet mascotes segons el seu protocol. Llig-lo abans de vindre.',
      },
      hairdresser: { name: 'Perruqueria' },
      dryCleaning: { name: 'Tintoreria' },
      washing: { name: 'Servei de llavat', text: 'Consulta el tipus de servei al centre.' },
    },
  },

  schedule: {
    title: 'Horaris',
    intro: 'De dilluns a dissabte, cada zona del centre té el seu.',
    areas: {
      hypermarket: 'Hipermercat Carrefour',
      gallery: 'Galeria comercial',
      restaurants: 'Restauració',
    },
    weekdays: 'De dilluns a dissabte',
    range: '{opens}–{closes}',
    status: {
      open: 'Obert fins a les {time}',
      closedOpensToday: 'Tancat. Obri hui a les {time}',
      closed: 'Tancat per hui',
      special: 'Consulta l’horari especial',
    },
    specialReasons: {
      sunday: 'És diumenge',
      holiday: 'És festiu laboral',
      reducedHours: 'Vespra amb possible horari reduït',
      outOfCoverage: 'Calendari pendent de revisar',
    },
    sundaysTitle: 'Diumenges i festius',
    sundaysText:
      'L’hipermercat obri alguns diumenges i festius, no tots. Que un dia siga festiu laboral no vol dir que el centre tanque: l’obertura comercial s’autoritza a banda. Confirma-la en el calendari oficial.',
    officialCalendar: 'Calendari oficial del centre',
    hypermarketPage: 'Fitxa de l’hipermercat',
    upcomingTitle: 'Pròxims dies especials',
    showAll: 'Mira tot el calendari fins a desembre de 2027',
    calendarSources: 'Calendari laboral',
    reasons: {
      national: 'Festiu nacional',
      regional: 'Festiu autonòmic',
      local: 'Festiu local',
      reducedHours: 'Possible horari reduït',
    },
    storesNote:
      'Les tendes i els restaurants poden tindre horari propi. El trobaràs en el directori.',
    storesLink: 'Horari de cada tenda',
    verifiedOn: 'Dades verificades el {date}',
    specialDays: {
      immaculate: 'Immaculada Concepció',
      christmasEve: 'Nit de Nadal',
      christmas: 'Nadal',
      newYearsEve: 'Nit de Cap d’Any',
      newYear: 'Any Nou',
      epiphanyEve: 'Vespra de Reis',
      epiphany: 'Reis',
      saintJoseph: 'Sant Josep',
      goodFriday: 'Divendres Sant',
      easterMonday: 'Dilluns de Pasqua',
      labourDay: 'Dia del Treball',
      saintVincent: 'Sant Vicent Ferrer',
      ourLadyOfTheGift: 'Mare de Déu del Do',
      regionalDay: 'Dia de la Comunitat Valenciana',
      nationalDay: 'Festa Nacional',
      allSaints: 'Tots Sants',
      constitutionDay: 'Dia de la Constitució',
    },
  },

  directions: {
    title: 'Com arribar',
    intro: 'En l’avinguda de l’Albufera, al costat de la V-31, en el parc comercial d’Alfafar.',
    addressTitle: 'Adreça',
    copy: 'Copia l’adreça',
    copied: 'Adreça copiada',
    copyFailed: 'No s’ha pogut copiar. Selecciona el text de l’adreça.',
    googleMaps: 'Obri en Google Maps',
    appleMaps: 'Obri en Apple Maps',
    phoneTitle: 'Atenció al client de l’hipermercat',
    mapTitle: 'Mapa',
    siteAlt:
      'Ortofoto de 2024 del centre i l’aparcament, al costat de la V-31, amb un marcador sobre l’edifici.',
    siteCredit: 'Ortofoto 2024 · scne.es (IGN), CC BY 4.0, ajustada',
    mapExternal: 'Carrega contingut extern d’OpenStreetMap.',
    mapPrivacy: 'Privacitat',
    mapAttribution: '© Col·laboradors d’OpenStreetMap',
    mapLoad: 'Mostra el mapa interactiu',
    mapFrameTitle: 'Mapa d’OpenStreetMap amb la ubicació del centre',
    modesTitle: 'Tria com vindre',
    car: {
      title: 'En cotxe',
      text: 'Al costat de la V-31, amb entrada per l’avinguda de l’Albufera. El centre disposa d’aparcament propi; el nombre de places i les condicions d’ús no estan publicats en les fonts consultades.',
    },
    bus: {
      title: 'En transport públic',
      text: 'La web del centre situa dos parades d’autobús pròximes: Trafalgar i Centre de Salut. No hem pogut confirmar que les línies que indica continuen vigents, així que no les reproduïm. Comprova línia i horari abans d’eixir.',
      link: 'Autobusos metropolitans (ATMV)',
    },
    bike: {
      title: 'En bicicleta',
      text: 'Hi ha aparcament per a bicicletes en l’accés principal.',
    },
    visit: {
      title: 'T’esperem a Alfafar',
      text: 'Hipermercat, galeria comercial i restauració en el mateix edifici, de dilluns a dissabte.',
      stores: 'Veure les tendes',
      schedule: 'Consultar horaris',
      photoAlt:
        'Una dependenta amb polo roig i davantal de Carrefour assenyala el camí a una clienta a la secció de fruites i verdures.',
      photoCaption:
        'Imatge il·lustrativa. No és una fotografia documental del centre ni del seu personal.',
    },
  },

  footer: {
    navigation: 'Seccions',
    schedule: 'Horari habitual',
    officialSite: 'Web oficial del centre',
    sources: 'Fonts d’informació',
    imageCredits: 'Crèdits de les imatges',
    officialNote: 'Consulta sempre la web oficial abans de vindre.',
    credits: 'Disseny i desenvolupament: {author}',
    updated: 'Informació consultada el {date}',
  },

  notFound: {
    title: 'Esta pàgina no està en el directori',
    text: 'Pot ser que l’enllaç haja canviat o que l’adreça tinga una errada.',
    link: 'Torna a l’inici',
    storesLink: 'Busca una tenda',
  },
}

export default ca

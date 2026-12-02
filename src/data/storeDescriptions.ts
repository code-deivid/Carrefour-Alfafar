import type { StoreDescription } from '@/types'

/**
 * «Sobre el establecimiento», redactado a partir de la ficha oficial de cada tienda
 * (no hay autorización para reproducir los textos literalmente). Conserva los datos y
 * afirmaciones de la ficha, sin añadir nada; las afirmaciones comerciales se atribuyen
 * a la marca. Las tiendas cuya ficha no tiene descripción no aparecen aquí.
 *
 * Cada bloque es un párrafo; si es un array, una lista.
 */
export const storeDescriptions: Partial<Record<string, StoreDescription>> = {
  'administracion-de-loterias': {
    es: [
      'Punto de venta autorizado de Loterías y Apuestas del Estado. Aquí se compran décimos y boletos de los sorteos de los jueves y los sábados, de los sorteos especiales y de los de Navidad y El Niño, además de La Primitiva, Euromillones, La Quiniela y el resto de juegos del Estado.',
    ],
    ca: [
      'Punt de venda autoritzat de Loterías y Apuestas del Estado. Ací es compren dècims i butlletes dels sortejos de dijous i dissabte, dels sortejos especials i dels de Nadal i el Xiquet, a més de La Primitiva, Euromillones, La Quiniela i la resta de jocs de l’Estat.',
    ],
  },
  beds: {
    es: [
      'Bed’s llega al Centro Comercial Alfafar para ayudarte a descansar de verdad.',
      'Su equipo te asesora de forma personalizada para que elijas el colchón que mejor encaja con tu manera de dormir. La cadena suma más de 40 años de experiencia y una amplia red de tiendas especializadas en descanso por toda España.',
      'Encontrarás colchones, bases, canapés, almohadas y complementos para la cama de primeras marcas como Pikolin, Bultex o Lattoflex, con descuentos exclusivos.',
      'Ventajas que ofrece la tienda:',
      [
        '30 noches de prueba.',
        'Envío y montaje gratuitos.',
        'Financiación a medida.',
        'Retirada del colchón antiguo.',
      ],
      'El personal te acompaña mientras pruebas los colchones con calma, para comprobar cuál se adapta mejor a tu espalda, a tu postura y a la firmeza que prefieres.',
      'Bed’s se presenta como la cadena líder en descanso y afirma que sus tiendas son las mejor valoradas de Europa en asesoramiento y en producto, según miles de opiniones de clientes.',
    ],
    ca: [
      'Bed’s arriba al Centre Comercial Alfafar per a ajudar-te a descansar de veritat.',
      'El seu equip t’assessora de manera personalitzada perquè tries el matalaf que millor encaixa amb la teua manera de dormir. La cadena suma més de 40 anys d’experiència i una àmplia xarxa de tendes especialitzades en descans per tota Espanya.',
      'Hi trobaràs matalafs, bases, canapés, coixins i complements per al llit de primeres marques com Pikolin, Bultex o Lattoflex, amb descomptes exclusius.',
      'Avantatges que oferix la tenda:',
      [
        '30 nits de prova.',
        'Enviament i muntatge gratuïts.',
        'Finançament a mida.',
        'Retirada del matalaf antic.',
      ],
      'El personal t’acompanya mentre proves els matalafs amb calma, per a comprovar quin s’adapta millor a la teua esquena, a la teua postura i a la fermesa que preferixes.',
      'Bed’s es presenta com la cadena líder en descans i afirma que les seues tendes són les més ben valorades d’Europa en assessorament i en producte, segons milers d’opinions de clients.',
    ],
  },
  belros: {
    es: [
      'Belros es una tienda de golosinas: gominolas tiernas, larguísimas tiras de pica-pica, bolas de chocolate, palomitas crujientes y un sinfín de productos dulces y salados para compartir, regalar en ocasiones especiales y repartir sonrisas con sabor.',
    ],
    ca: [
      'Belros és una tenda de llepolies: gominoles tendres, llarguíssimes tires de pica-pica, boles de xocolate, rosetes cruixents i un munt de productes dolços i salats per a compartir, regalar en ocasions especials i repartir somriures amb sabor.',
    ],
  },
  condiodo: {
    es: [
      'Condiodo tiene centros de depilación con láser de diodo de alta potencia en Valencia, Alicante, Elche y Alcoy.',
      'Según la marca, el láser de diodo es el más indicado para depilar porque:',
      [
        'ofrece la máxima eficacia en los resultados;',
        'no es invasivo;',
        'no tiene efectos secundarios, gracias a su sistema de enfriamiento patentado;',
        'logra resultados permanentes en pocas sesiones;',
        'basta con una sesión cada tres meses;',
        'sirve para todo tipo de pieles;',
        'puede aplicarse en cualquier época del año.',
      ],
      'Esa tecnología y la contratación de las sesiones mediante bonos resumen su lema: «¡Menos sesiones, mejores resultados, sin competencia!».',
    ],
    ca: [
      'Condiodo té centres de depilació amb làser de díode d’alta potència a València, Alacant, Elx i Alcoi.',
      'Segons la marca, el làser de díode és el més indicat per a depilar perquè:',
      [
        'oferix la màxima eficàcia en els resultats;',
        'no és invasiu;',
        'no té efectes secundaris, gràcies al seu sistema de refredament patentat;',
        'aconseguix resultats permanents en poques sessions;',
        'n’hi ha prou amb una sessió cada tres mesos;',
        'servix per a tota mena de pells;',
        'es pot aplicar en qualsevol època de l’any.',
      ],
      'Eixa tecnologia i la contractació de les sessions per mitjà de bons resumixen el seu lema: «¡Menos sesiones, mejores resultados, sin competencia!».',
    ],
  },
  conforama: {
    es: [
      'Conforama quiere ayudarte a que tu casa sea el lugar único que imaginas. Ofrece muebles de todos los estilos, una colección completa de sofás y productos de descanso para todos los gustos, lo último en electrodomésticos y una gran variedad de artículos de decoración: todo lo necesario para tener la casa que mereces.',
    ],
    ca: [
      'Conforama vol ajudar-te a fer de ta casa el lloc únic que imagines. Oferix mobles de tots els estils, una col·lecció completa de sofàs i productes de descans per a tots els gustos, l’últim en electrodomèstics i una gran varietat d’articles de decoració: tot el que cal per a tindre la casa que mereixes.',
    ],
  },
  endesa: {
    es: [
      'Endesa trabaja por un nuevo modelo energético basado en las energías limpias, para ofrecer un servicio mejor y cuidar del planeta.',
    ],
    ca: [
      'Endesa treballa per un nou model energètic basat en les energies netes, per a oferir un servei millor i tindre cura del planeta.',
    ],
  },
  'feu-vert': {
    es: [
      'Desde su nacimiento en 1972, Feu Vert ayuda a sus clientes a revisar, mantener y mejorar su coche en las condiciones más ventajosas de calidad, servicio y precio. Está presente en Europa con más de 400 autocentros repartidos entre Francia, España, Polonia y Portugal.',
      'La marca se define como líder del mercado español de talleres: lleva 25 años en España, donde suma 86 autocentros —la mayoría en centros comerciales— y más de 1.500 empleados. Sus talleres hacen todo tipo de operaciones de mantenimiento rápido, con o sin cita previa: neumáticos, frenos, amortiguadores, cambio de aceite, escapes, climatización… En la tienda se venden productos para el vehículo, como lámparas, baterías, aditivos, equipamiento interior, llantas, cofres, remolques o equipos de sonido.',
    ],
    ca: [
      'Des del seu naixement el 1972, Feu Vert ajuda els seus clients a revisar, mantindre i millorar el cotxe en les condicions més avantatjoses de qualitat, servei i preu. És present a Europa amb més de 400 autocentres repartits entre França, Espanya, Polònia i Portugal.',
      'La marca es definix com a líder del mercat espanyol de tallers: fa 25 anys que és a Espanya, on suma 86 autocentres —la majoria en centres comercials— i més de 1.500 empleats. Els seus tallers fan tota mena d’operacions de manteniment ràpid, amb cita prèvia o sense: pneumàtics, frens, amortidors, canvi d’oli, escapaments, climatització… A la tenda es venen productes per al vehicle, com ara làmpades, bateries, additius, equipament interior, llantes, cofres, remolcs o equips de so.',
    ],
  },
  'fosters-hollywood': {
    es: [
      '«Auténticos desde 1971». Foster’s Hollywood te invita a disfrutar de tus platos favoritos con todo el sabor de su parrilla y a compartir sus Bacon & Cheese Fries solo con quien tú quieras.',
    ],
    ca: [
      '«Auténticos desde 1971». Foster’s Hollywood et convida a gaudir dels teus plats preferits amb tot el sabor de la seua graella i a compartir les seues Bacon & Cheese Fries només amb qui tu vulgues.',
    ],
  },
  game: {
    es: [
      'GAME se presenta como la cadena líder en la venta de videojuegos. En sus tiendas y en su venta por catálogo ofrece los mejores productos a precios muy competitivos, siempre con el asesoramiento de personal especializado.',
      'Tiene las novedades de cada temporada: juegos de música, acción, terror o entrenamiento personal, y consolas para jugar, estar conectado a todas horas o inmortalizar tus mejores momentos. Hay sitio para todos los gustos, y al mejor precio.',
    ],
    ca: [
      'GAME es presenta com la cadena líder en la venda de videojocs. En les seues tendes i en la venda per catàleg oferix els millors productes a preus molt competitius, sempre amb l’assessorament de personal especialitzat.',
      'Té les novetats de cada temporada: jocs de música, acció, terror o entrenament personal, i consoles per a jugar, estar connectat a totes hores o immortalitzar els teus millors moments. Hi ha lloc per a tots els gustos, i al millor preu.',
    ],
  },
  'garma-milenium': {
    es: [
      'Garmalez S.L. tiene su fábrica y su sede principal en El Boalo, en la sierra de Madrid (calle Cañada, 4).',
      'Se dedica a reformas de todo tipo y a fabricar, distribuir y vender carpintería metálica y de madera, además de fabricar e instalar ventanas y cerramientos de PVC y aluminio. También presta otros servicios auxiliares de construcción, tanto a particulares como a constructoras.',
    ],
    ca: [
      'Garmalez S.L. té la fàbrica i la seu principal a El Boalo, a la serra de Madrid (carrer Cañada, 4).',
      'Es dedica a reformes de tota mena i a fabricar, distribuir i vendre fusteria metàl·lica i de fusta, a més de fabricar i instal·lar finestres i tancaments de PVC i alumini. També presta altres serveis auxiliars de construcció, tant a particulars com a constructores.',
    ],
  },
  'hipermercado-carrefour': {
    es: [
      'El hipermercado Carrefour, con la calidad y el compromiso de siempre.',
      'Para que la visita sea más cómoda, ofrece además una amplia gama de servicios, como gasolinera, servicios financieros y agencia de viajes, entre otros.',
    ],
    ca: [
      'L’hipermercat Carrefour, amb la qualitat i el compromís de sempre.',
      'Perquè la visita siga més còmoda, oferix a més una àmplia gamma de serveis, com ara gasolinera, serveis financers i agència de viatges, entre altres.',
    ],
  },
  inside: {
    es: [
      '¿Te gusta el street style? Entonces eres un insider. Inside se dirige a jóvenes de entre 15 y 35 años a quienes les gusta el estilo urbano y comprar en un ambiente moderno y diferente.',
      'Es una tienda urbana cuyos diseñadores adaptan cada día los productos y las tiendas a las últimas tendencias, lo que le permite ofrecer novedades constantes a los mejores precios.',
    ],
    ca: [
      'T’agrada l’street style? Doncs eres un insider. Inside s’adreça a joves d’entre 15 i 35 anys a qui agrada l’estil urbà i comprar en un ambient modern i diferent.',
      'És una tenda urbana amb dissenyadors que adapten cada dia els productes i les tendes a les últimes tendències, cosa que li permet oferir novetats constants als millors preus.',
    ],
  },
  'joyeria-feli-fashion': {
    es: [
      'Joyería y relojería de venta al detalle: marcas de joyería en oro y de playa, relojes actuales y de moda y un amplio surtido en oro y plata. Trabaja con Pandora, Swarovski, UNOde50, Thomas Sabo, Tommy Hilfiger, Boss, Ferrari, Lacoste, Guess, Casio, Swiss Military, Viceroy, Mark Maddox, Bering, Daniel Wellington, Polo, Nautica, Lola & Grace y Pertegaz.',
    ],
    ca: [
      'Joieria i rellotgeria de venda al detall: marques de joieria en or i de platja, rellotges actuals i de moda i un ampli assortiment en or i plata. Treballa amb Pandora, Swarovski, UNOde50, Thomas Sabo, Tommy Hilfiger, Boss, Ferrari, Lacoste, Guess, Casio, Swiss Military, Viceroy, Mark Maddox, Bering, Daniel Wellington, Polo, Nautica, Lola & Grace i Pertegaz.',
    ],
  },
  liaopastel: {
    es: [
      'Café arábica natural de la mejor calidad, de grano intenso y aroma tostado, que se combina sin coste añadido con cualquier variedad de leche cremosa.',
      'Tartas y pasteles elaborados a diario en su propio obrador, decorados a mano y con un trato personalizado en cada producto que sale a la tienda.',
    ],
    ca: [
      'Café aràbic natural de la millor qualitat, de gra intens i aroma torrat, que es combina sense cost afegit amb qualsevol varietat de llet cremosa.',
      'Pastissos i dolços elaborats cada dia en el seu propi obrador, decorats a mà i amb un tracte personalitzat en cada producte que ix a la tenda.',
    ],
  },
  manana: {
    es: ['Moda y complementos.'],
    ca: ['Moda i complements.'],
  },
  'manneken-pis': {
    es: ['Gofres deliciosos elaborados con ingredientes naturales.'],
    ca: ['Gofres deliciosos elaborats amb ingredients naturals.'],
  },
  mioptico: {
    es: [
      'En MiOptico, un equipo de ópticos-optometristas excelente y muy profesional cuida de tu salud visual.',
      'Gradúan la vista y adaptan todo tipo de lentes de contacto de forma gratuita. Tienen un amplio surtido de monturas y gafas de sol de primeras marcas a los mejores precios, y trabajan con los mejores fabricantes de lentes para ofrecer productos de máxima calidad.',
      'Además, puedes pagar tus gafas en 12 meses, sin intereses ni comisiones.',
    ],
    ca: [
      'A MiOptico, un equip d’òptics optometristes excel·lent i molt professional té cura de la teua salut visual.',
      'Graduen la vista i adapten tota mena de lents de contacte de manera gratuïta. Tenen un ampli assortiment de muntures i ulleres de sol de primeres marques als millors preus, i treballen amb els millors fabricants de lents per a oferir productes de màxima qualitat.',
      'A més, pots pagar les teues ulleres en 12 mesos, sense interessos ni comissions.',
    ],
  },
  'miss-beauty': {
    es: ['Salón de uñas con servicios de manicura, pedicura, depilación y masaje de pies.'],
    ca: ['Saló d’ungles amb serveis de manicura, pedicura, depilació i massatge de peus.'],
  },
  'momo-max': {
    es: [
      'Tienda especializada en bisutería de calidad y accesorios de moda. Momo Max tiene piezas únicas en estilos y diseños muy variados, para todos los gustos y ocasiones: collares, pulseras, pendientes y anillos. Cada mes llegan novedades.',
      'Se define como «una bisutería chic».',
    ],
    ca: [
      'Tenda especialitzada en bijuteria de qualitat i accessoris de moda. Momo Max té peces úniques d’estils i dissenys molt variats, per a tots els gustos i ocasions: collarets, polseres, arracades i anells. Cada mes arriben novetats.',
      'Es definix com «una bijuteria chic».',
    ],
  },
  once: {
    es: ['Punto de venta de los productos de juego de la ONCE.'],
    ca: ['Punt de venda dels productes de joc de l’ONCE.'],
  },
  orange: {
    es: ['Punto de venta de Orange: telefonía móvil.'],
    ca: ['Punt de venda d’Orange: telefonia mòbil.'],
  },
  panito: {
    es: ['Cafetería y heladería.'],
    ca: ['Cafeteria i gelateria.'],
  },
  'smachna-xata': {
    es: [
      'Tienda ucraniana con productos de Ucrania, Polonia y la República Checa: platos preparados y congelados, postres, dulces, helados, alimentación y productos salados.',
    ],
    ca: [
      'Tenda ucraïnesa amb productes d’Ucraïna, Polònia i la República Txeca: plats preparats i congelats, postres, dolços, gelats, alimentació i productes salats.',
    ],
  },
  'sould-park-parques-infantiles': {
    es: ['Parque infantil con atracciones de distintos tipos.'],
    ca: ['Parc infantil amb atraccions de diversos tipus.'],
  },
  'tecnotron-fotomaton': {
    es: ['Fotomatón: máquina para hacerse fotos de carné y de otros tamaños.'],
    ca: ['Fotomaton: màquina per a fer-se fotos de carnet i d’altres mides.'],
  },
  tiendanimal: {
    es: [
      'Tiendanimal reúne productos de cuidado y servicios de atención para perros, gatos, roedores, reptiles, peces y aves. Cuenta con una zona de clínica con asesoramiento veterinario y nutricional y con un área de peluquería y spa para el aspecto y el confort de cada animal.',
      'La tienda, de más de 1.000 m² y más de 5.000 productos, es un punto de referencia para consultas, opiniones y experiencias entre los apasionados de los animales y los especialistas.',
    ],
    ca: [
      'Tiendanimal reunix productes de cura i serveis d’atenció per a gossos, gats, rosegadors, rèptils, peixos i ocells. Té una zona de clínica amb assessorament veterinari i nutricional i una àrea de perruqueria i spa per a l’aspecte i el confort de cada animal.',
      'La tenda, de més de 1.000 m² i més de 5.000 productes, és un punt de referència per a consultes, opinions i experiències entre els apassionats dels animals i els especialistes.',
    ],
  },
  'tool-perruquers': {
    es: ['Peluquería y salón de belleza.'],
    ca: ['Perruqueria i saló de bellesa.'],
  },
  'usa-fitness': {
    es: ['Nutrición deportiva y alimentación saludable, con asesoramiento personalizado.'],
    ca: ['Nutrició esportiva i alimentació saludable, amb assessorament personalitzat.'],
  },
  'viajes-carrefour': {
    es: [
      'Viajes Carrefour reúne todo lo necesario para viajar: el mejor asesoramiento, la mejor financiación, un producto ajustado a lo que necesitas y la mejor relación calidad-precio, con la garantía de una marca líder de la distribución en todo el mundo.',
    ],
    ca: [
      'Viajes Carrefour reunix tot el que cal per a viatjar: el millor assessorament, el millor finançament, un producte ajustat al que necessites i la millor relació qualitat-preu, amb la garantia d’una marca líder de la distribució a tot el món.',
    ],
  },
}

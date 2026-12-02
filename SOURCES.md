# Fuentes

Consulta: **1 de diciembre de 2026**; fichas de tienda, **2 de diciembre de 2026**. Los enlaces están en `src/data/sources.ts` y `src/data/center.ts`.

## Datos y procedencia

| Dato | Fuente |
| --- | --- |
| Dirección, horario por zona, 37 tiendas con sus fichas, 15 servicios, aparcamiento de bicicletas | [cc-carrefour-alfafar.com](https://www.cc-carrefour-alfafar.com/) |
| Ficha del hipermercado (aparcamiento, «de lunes a sábado») | carrefour.es, copia de Wayback Machine del 16/06/2024 (la web devuelve 403 a consultas automáticas) |
| Apertura el 30/03/1976, primer hipermercado de la compañía en la Comunitat | [Nota de prensa de Carrefour, 30/03/2016 (PDF)](https://www.carrefour.es/_includes/multimedia/es/npCRFvalencia_tcm5-38408.pdf), leída completa |
| 2016: 12.200 m² de sala de ventas, 235 colaboradores en Alfafar, más de 5.400 en la Comunitat, 24 desde la llegada a València; 2015: 959 empresas valencianas; tienda temporal en el Mercado de Tapinería (30/03–10/04/2016) con talleres, moda y degustaciones | La misma nota. Son datos **históricos**: en la web llevan siempre su año |
| Festivos nacionales y autonómicos de 2027 | [BOE-A-2026-21254](https://www.boe.es/buscar/doc.php?id=BOE-A-2026-21254) |
| Festivos locales de 2027 en Alfafar: 5 de abril y 8 de septiembre | [elperiodic.com](https://www.elperiodic.com/calendario-laboral-2027-comunitat-valenciana-consulta-festivos-locales-municipio_1103642) y calendariohabil.com, coincidentes con el brief |
| Rótulo Continente | [Valencia Bonita](https://www.valenciabonita.es/2017/10/27/los-origenes-de-los-supermercados-en-valencia/) |
| Paso a la marca Carrefour en 2000 | [Ara](https://es.ara.cat/economia/empresas/hizo-pryca-nacio-carrefour-gigante-supermercados_1_5900467.html) |
| Reapertura del 25/02/2025, empleo garantizado a los 300 colaboradores de Alfafar, mural y graves daños de la DANA | [Cadena SER](https://cadenaser.com/comunitat-valenciana/2025/02/25/carrefour-alfafar-reabre-sus-puertas-tras-la-dana-con-una-emotiva-ceremonia-radio-valencia/) |
| Baterías de 430 kWh y 2.296 paneles (2025) | Sala de prensa de Carrefour e [Interempresas](https://www.interempresas.net/Energia/617245-Carrefour-Alfafar-estrena-el-primer-sistema-de-baterias-en-un-hipermercado-espanol.html) |
| Posición para el mapa (39.41895, −0.37914) | OpenStreetMap (Nominatim) |

Las categorías de las tiendas son una reagrupación propia de las oficiales.

## Contradicciones y decisiones

- **Domingos y festivos.** El centro dice «todos los días»; la ficha del hipermercado y las de las tiendas, «de lunes a sábado» y algunos festivos; Conforama publica domingos en su web. Se muestran como «Consultar horario especial».
- **Teléfono.** Se mantiene 963 886 641, que figura en la ficha oficial de Carrefour según el brief. El directorio del centro y la ficha archivada en 2024 muestran 914 908 900.
- **Autobuses 106, 150, 161 y 260B.** El centro los cita, pero los recorridos actuales de 106, 150 y 161 no pasan por Alfafar según las fuentes consultadas y la 260B figura suprimida. No se publican líneas: se enlaza a la ATMV.
- **Primer hipermercado.** La SER lo llama el cuarto de España; la nota de Carrefour, el primero de la compañía en la Comunitat. Son compatibles; se usa la segunda.
- **Fecha en Interempresas.** Cita «25 de febrero de 2024» para la reapertura: errata por 2025.
- **50.º aniversario.** No se han encontrado actos documentados; solo se indica la fecha.
- **Servicios de la ficha archivada.** Anteriores a la DANA: excluidos.
- **Días especiales.** Cobertura hasta el 31/12/2027 (`SCHEDULE_COVERAGE`). Un festivo laboral no equivale a cierre: la apertura comercial se autoriza aparte, por eso se muestra «Consultar horario especial». Las vísperas con posible horario reducido son una precaución propia, no un dato publicado.
- **24 de junio, 15 de agosto y 11 de octubre de 2027.** No son festivos en Alfafar según las fuentes consultadas. La fila del BOE sobre la sustitución del 15 de agosto no se pudo alinear con seguridad al leerla; las otras dos fuentes la excluyen.
- **No consultado.** El artículo de ABC sobre los 40 años no fue accesible: solo se usa la nota de prensa. No se localizó el BOP con los festivos locales.

## Fichas de tienda

Fuente: la ficha individual de cada establecimiento en `https://www.cc-carrefour-alfafar.com/tiendas/<id>/`, las 37 leídas completas el **2 de diciembre de 2026**. Horarios, teléfonos, correos, webs y redes se copian tal cual (`src/data/stores.ts`, `STORES_VERIFIED_ON`).

- **Descripciones.** No consta autorización para reproducir los textos: se redactan con palabras propias, conservando datos, cifras, marcas y afirmaciones (las comerciales se atribuyen a la marca: «se presenta como», «según la marca»). Cada ficha enlaza a la original. Sin descripción en la ficha oficial: El Marabino, Herbolario Navarro, Misako, Mister Minit, NM Complementos, Perfumarte, Urban Clean y You Mobile.
- **Horarios.** Solo los publicados en cada ficha; no se aplica el horario general del centro. Belros es la única que publica «festivos de apertura» (10:00–22:00). Sin horario publicado: Loterías, Endesa, Feu Vert, Foster’s Hollywood, Herbolario Navarro, ONCE, Sould Park y Tecnotron. Ninguna ficha publica horarios especiales.
- **Teléfono del hipermercado.** Su ficha en el directorio del centro da el 914 908 900; la de carrefour.es, el 963 886 641 (el que usa el resto de la web). La ficha muestra el primero, como su fuente, con una nota que explica la diferencia.
- **Enlaces no publicados.** Google+ de Condiodo e Inside (servicio cerrado en 2019) y el Instagram de Tiendanimal, roto en la ficha («instagram.comtiendanimal»).
- **Ajustes de forma.** Se quitan de las URL los parámetros de seguimiento o idioma (`?hl=es`, `?lang=es`, `?igsh=…`); el destino es el mismo. En la descripción de Feli Fashion se escriben las marcas con su nombre oficial (Thomas Sabo y Nautica; la ficha dice «Tomás Sabo» y «Náutica»).
- **Categorías.** Se mantiene la reagrupación propia del directorio. La oficial difiere en algunos casos (Conforama figura en «servicios»; GAME, Orange, Bed’s y Tiendanimal, en «otros»).
- **Fotografías.** Las 37 fotos de `src/assets/store-photos` las ha **proporcionado manualmente el desarrollador del proyecto** (2 de diciembre de 2026). No consta su autor, su licencia ni un permiso de publicación, y aquí no se inventan: la web no muestra crédito ni fecha para ellas. Antes de publicar hay que confirmar que se pueden usar. La foto anterior del hipermercado (recorte de la de Ron Oliver, 2020) sigue en la carpeta como `hipermercado-carrefour2.webp`, pero no corresponde a ninguna tienda y no se muestra.
- **Atribuciones.** Si una foto necesita crédito, su entrada en `photoAttributions` (`src/data/storePhotos.ts`) guarda el SHA-256 del archivo exacto; si la foto se cambia, las pruebas fallan hasta revisar el crédito. Así una foto nueva no hereda el autor ni la fecha de la anterior.
- **Joyería Feli Fashion.** La ficha oficial habla de «joyería en oro y de playa», probablemente una errata; la descripción se limita a lo confirmado (joyas en oro y plata, relojes y marcas). La foto aportada muestra el rótulo «Karena», no «Feli Fashion»: conviene confirmar que es el local correcto.

## Recursos gráficos

| Recurso | Autoría y licencia | Cambios |
| --- | --- | --- |
| Ortofotos 1956–57, 1998, 2003, 2008 y 2024 | [IGN/SCNE](https://pnoa.ign.es/), CC BY 4.0 «scne.es» (WMS `pnoa-historico`) | Recorte; ajuste tonal en 2024. Atribución sobre cada imagen (Historia y plano de situación) y en los créditos del pie |
| [Exterior, 20/03/2020](https://commons.wikimedia.org/wiki/File:Supermarket_lines_in_Alfafar,_Spain.jpg) | Ron Oliver, CC BY-SA 4.0 | Solo en portada, cierre de Historia e imagen para redes: cielo retirado y duotono azul (las versiones conservan la licencia). Ya no se usa en el hito de 2016 |
| Banderas del selector de idioma: [España](https://commons.wikimedia.org/wiki/File:Flag_of_Spain.svg) y [Comunitat Valenciana](https://commons.wikimedia.org/wiki/File:Flag_of_the_Valencian_Community_(2x3).svg) | Wikimedia Commons, dominio público | Optimizadas con SVGO, sin cambiar el dibujo |
| Rótulo de Continente (`media/originals/continente.webp`), hito de 1976 | Proporcionada por el desarrollador; autor, fecha y licencia sin documentar | Ninguna. Los coches son de finales de los ochenta y las matrículas no son legibles: se presenta como **imagen ilustrativa**, no como fotografía documental de 1976 |
| Mural «Gràcies / ¡Gracias!» (hito de 2025) | Las fotos de las fichas de tienda, aportadas por el desarrollador | Recorte con `object-fit`; que el mural sea el de la reapertura se deduce de lo que muestra y de la fuente de la SER |
| Dependienta y clienta en frutería (`src/assets/store-photos/como-llegar.webp`), final de Cómo llegar | Proporcionada por el desarrollador; autor, origen y licencia sin documentar. El archivo no lleva metadatos (EXIF, XMP ni C2PA) que indiquen cómo se creó | Ninguna. Se presenta como **imagen ilustrativa**, no como fotografía documental del centro ni de su personal |
| Red Hat Display y Red Hat Text | Red Hat, SIL OFL 1.1 | — |
| Lucide | ISC | — |
| Logotipo (`public/images/logo.png`) | Marca de Carrefour. Archivo aportado por el promotor del proyecto | Versión sin márgenes transparentes, iconos y loader; forma, color y proporción intactos |
| Logotipos de [Conforama](https://commons.wikimedia.org/wiki/File:Conforama_logo.svg), [Endesa](https://commons.wikimedia.org/wiki/File:Endesa.svg), [Orange](https://commons.wikimedia.org/wiki/File:Orange_logo.svg), [ONCE](https://commons.wikimedia.org/wiki/File:Logo_ONCE.svg), [Loterías](https://commons.wikimedia.org/wiki/File:Logotipo_de_Loter%C3%ADas_y_Apuestas_del_Estado.svg) y [GAME](https://commons.wikimedia.org/wiki/File:Logo_GAME_Store_Iberia.png) | Wikimedia Commons, dominio público (PD-textlogo). Siguen siendo marcas de sus titulares | GAME: WebP sin márgenes |
| [Logotipo de Feu Vert](https://commons.wikimedia.org/wiki/File:2021_FV_LOGOTYPE_EXE_1000x1000px-02.png) | Carron-Fourt / Feu Vert, CC BY-SA 4.0 | WebP sin márgenes |
| Fotos de los 37 locales | Proporcionadas por el desarrollador; autor y licencia sin documentar | Ninguna (WebP tal como se entregaron); el encuadre se ajusta con `object-position` |
| Logotipos de las tiendas (29 añadidos en la tercera iteración) | Proporcionados por el desarrollador; procedencia y permiso sin documentar | NM Complementos y Joyería Feli Fashion: recortado el fondo sobrante, sin tocar color ni dibujo (originales en `media/originals/stores`) |
| Iconos de redes sociales (`SocialIcon.vue`) | Trazados del estilo de Lucide (ISC); las marcas pertenecen a sus titulares | — |
| Gráfico de paneles | Original de este proyecto | — |

## Logotipo: autorización pendiente

Disponer del archivo **no implica autorización**. El uso del logotipo está pendiente de permiso de Carrefour; si no se concede, hay que retirarlo antes de publicar. No se usan logotipos de Carmila. Los de las tiendas identifican a cada establecimiento; los ha aportado el desarrollador y su procedencia está sin documentar, igual que la de las fotos de los locales. Que un archivo sea libre de derechos de autor no elimina la protección de la marca: conviene revisarlo antes de publicar.

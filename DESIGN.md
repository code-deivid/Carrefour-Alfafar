---
name: Carrefour Alfafar, propuesta conceptual
colors:
  blue: '#005aa9'
  navy: '#003b70'
  red: '#e30613'
  sky: '#e6f0f9'
  white: '#ffffff'
  surface: '#f5f7fa'
  text: '#18232e'
  text-muted: '#51606f'
  border: '#d3dde7'
typography:
  display:
    fontFamily: Red Hat Display Variable
  body:
    fontFamily: Red Hat Text Variable
rounded:
  base: 6px
---

# Diseño

**Idea.** El libro del 50 aniversario: la cifra enorme como cubierta, el edificio real recortado sobre azul y capítulos a gran escala. Se exploraron tres primeras pantallas (plano celeste, azul pleno con duotono y corte diagonal); se eligió la portada de libro con el azul pleno, que es la más reconocible.

**Color.** El azul lleno se reserva para la portada, 2026 y los filtros activos; el azul marino, para la DANA y el aviso legal; el celeste, para servicios, accesos y pie. Rojo solo para llegar al centro («Cómo llegar» y Google Maps), el estado activo y algún hover. El resto es blanco.

**Tipografía.** Red Hat Display 650–800 en títulos, años y horas (tracking mínimo −0,04em); Red Hat Text para leer. Solo «50 años» funciona como imagen y supera el tope de 6rem; en la historia manda el título y el año es una etiqueta (máximo 2,125rem). Cifras tabulares en horarios.

**Forma.** Radio de 6px, sin sombras ni degradados. Tarjetas solo en el directorio de tiendas. Líneas finas y una línea marina de 2px al inicio de cada lista.

**Composición.** Cada sección tiene la suya: portada a sangre, horas en filas, foto y regla de años, rótulos de tiendas en rejilla, servicios en texto corrido, tres fechas sobre marino, plano con marcador. En la historia, 1976 da el protagonismo a la imagen de Continente con una ficha de datos al lado, 2000 se recorre con miniaturas de los vuelos, 2016 es una banda de cuatro cifras, 2024 calla, la reapertura es un titular con la foto del mural, la energía es un esquema y 2026 recupera el edificio de la portada.

**Directorio.** Rejilla de 1, 2, 3 o 4 columnas con el hipermercado destacado. Los logotipos caben en una caja del 60 × 48 % sobre blanco, con `object-fit: contain`; el rótulo tipográfico va sobre gris muy claro. En móvil la tarjeta es horizontal y usa iniciales. Toda la tarjeta es un único enlace a la ficha («Ver ficha» con flecha); en el directorio y la portada se abre en otra pestaña.

**Ficha de tienda.** Migas de pan, logotipo en caja apaisada y nombre a tamaño contenido (máximo 3rem). Debajo, foto 3:2 (4:3 a sangre en móvil) o un hueco blanco 2:1 con el logotipo; a la derecha en escritorio, el horario como tabla con línea marina de 2px y el contacto sobre celeste con «Visitar web» como único botón. La descripción, a 66ch. Cierra con cuatro tarjetas del directorio («También te puede interesar»). En móvil: foto, horario, contacto y descripción; en tablet, horario y contacto en dos columnas.

**Historia.** Carril de 8,5rem con el año fijo y contenido a la derecha; composiciones `split`, `opening`, `headline`, `quiet` y `closing`. Las fuentes se pliegan. La cronología fija marca un solo año con una etiqueta roja que rodea la cifra y muestra el título del hito (`useActiveMilestone`). En el carril, el año activo solo cambia de color, sin marcadores. La energía de la cubierta es un SVG (`EnergyDiagram.vue`) en dos proporciones, apaisada desde md y más alta en móvil, con las dos cifras en HTML debajo.

**Idioma.** En escritorio, un desplegable con bandera y nombre completo (`Castellano`, `Valencià`) que ocupa poco en la cabecera; en el menú móvil, un control segmentado con las dos opciones a la vista. Banderas en SVG simplificado (`LanguageFlag.vue`), siempre junto al nombre.

**Movimiento.** Loader, subida de la fachada, apertura del comparador, menú y filtros. Las fotos no se animan al desplazarse: aparecen quietas. Solo CSS y transiciones de Vue; todo respeta `prefers-reduced-motion`.

**Imagen.** Fotografías reales con su procedencia a la vista; una imagen ilustrativa se rotula como tal. La DANA se cuenta sin imágenes.

**Móvil.** Márgenes de 20px o más, menú a pantalla completa con teléfono e idioma, encuadre propio de la portada.

**Código.** Tokens en `src/styles/_tokens.scss`; mixins en `src/styles/_mixins.scss`.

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

**Color.** El azul lleno se reserva para la portada, 1976 y 2026; el azul marino, para la DANA y el aviso legal; el celeste, para servicios, accesos y pie. Rojo solo para llegar al centro («Cómo llegar» y Google Maps), el estado activo y algún hover. El resto es blanco.

**Tipografía.** Red Hat Display 650–800 en títulos, años y horas (tracking mínimo −0,04em); Red Hat Text para leer. Las cifras «50 años» y los años de los capítulos funcionan como imagen y superan el tope de 6rem del resto de títulos. Cifras tabulares en horarios.

**Forma.** Radio de 6px, sin sombras, degradados ni tarjetas. Líneas finas y una línea marina de 2px al inicio de cada lista.

**Composición.** Cada sección tiene la suya: portada a sangre, horas en filas, foto y regla de años, directorio en dos columnas, servicios en texto corrido, tres fechas sobre marino, plano con marcador. En la historia, 1976 llena el ancho, 2016 se lee en frases, 2024 calla, 2025 es un titular y 2026 recupera el edificio de la portada.

**Movimiento.** Loader, subida de la fachada, descubrimiento de fotos al desplazarse, apertura del comparador, menú y filtros. Solo CSS y transiciones de Vue; todo respeta `prefers-reduced-motion`.

**Imagen.** Solo fotografías reales con licencia y fecha a la vista. La DANA se cuenta sin imágenes.

**Móvil.** Márgenes de 20px o más, menú a pantalla completa con teléfono e idioma, encuadre propio de la portada.

**Código.** Tokens en `src/styles/_tokens.scss`; mixins en `src/styles/_mixins.scss`.

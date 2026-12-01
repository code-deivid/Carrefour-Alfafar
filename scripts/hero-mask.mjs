// Silueta del edificio en exterior-2020.jpg, para retirar el cielo en la portada.
// Si se sustituye la foto por una panorámica, este archivo deja de ser necesario (ver README).
import { Buffer } from 'node:buffer'

// Las coordenadas se dibujaron sobre una reducción de la foto de 3000 a 1800 píxeles.
const SCALE = 3000 / 1800
const MASK = { width: 1556, height: 660 }

export const HERO_CROP = {
  left: 0,
  top: 100,
  width: Math.round(MASK.width * SCALE),
  height: Math.round(MASK.height * SCALE),
}

const SHAPES = [
  // Edificio y cubierta
  'M0,35 160,96 318,160 336,172 606,289 606,272 615,258 1118,231 1126,227 1418,514 1552,607 1553,613 1415,621 1415,660 0,660Z',
  // Estructura del rótulo
  'M765,40 772,40 972,201 972,211 765,51Z',
  'M798,62 808,70 808,290 798,290Z',
  'M872,125 882,133 882,300 872,300Z',
  'M935,175 943,181 943,300 935,300Z',
  // Paneles
  'M802,97 848,128 852,222 804,198Z',
  'M854,138 893,166 894,256 855,232Z',
  'M898,172 934,197 936,283 900,264Z',
  'M940,204 971,224 972,305 941,288Z',
  // Lamas
  'M767,79 803,100 803,107 767,89Z',
  'M768,117 803,137 803,145 768,127Z',
  'M769,156 803,176 803,184 769,166Z',
  'M770,194 803,212 803,222 770,204Z',
  'M771,231 805,243 805,252 771,241Z',
  'M848,130 856,134 856,143 848,139Z',
  'M892,168 900,173 900,186 892,181Z',
  'M850,232 900,262 972,308 972,322 900,280 850,246Z',
  // Letras de la cubierta
  'M1162,250 1166,243 1174,243 1179,250 1179,278 1172,274 1168,268Z',
  'M1218,307 1226,305 1231,313 1230,328 1222,322Z',
  'M1266,352 1270,349 1278,354 1283,365 1283,384 1270,372Z',
]

export const heroMask = Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${HERO_CROP.width}" height="${HERO_CROP.height}" viewBox="0 0 ${MASK.width} ${MASK.height}" fill="#fff">${SHAPES.map((shape) => `<path d="${shape}"/>`).join('')}</svg>`,
)

// Datos generales de la web. Cambia aquí tu nombre, descripción y enlaces.

export const SITE = {
  nombre: 'Luis Pérez Ibarrondo',
  titulo: 'Luis Pérez Ibarrondo',
  descripcion:
    'Estudiante de Derecho y Administración de Empresas en la Universidad Pablo de Olavide. Escribo sobre economía, finanzas, política y sociedad.',
  descripcionEn:
    'Law and Business Administration student at Pablo de Olavide University (Seville). I write about economics, finance, politics and society.',
  ciudad: 'Sevilla',
  // Deja un enlace vacío ('') para ocultarlo
  enlaces: {
    email: 'lpibarrondo@gmail.com',
    linkedin: 'https://www.linkedin.com/in/luis-p%C3%A9rez-ibarrondo-817647236/',
    github: '',
  },
};

// Lo que aparece en "Ahora mismo" en la página de inicio
export const AHORA = [
  'Cursando 5.º del doble grado en Derecho y ADE en la UPO',
  'Cofundador de Kontao, software de facturación para autónomos',
  'Escribiendo sobre inflación y política monetaria',
];
export const AHORA_EN = [
  'In the 5th year of a double degree in Law and Business Administration at UPO',
  'Co-founder of Kontao, invoicing software for the self-employed',
  'Writing about inflation and monetary policy',
];

// Categorías de los artículos. La clave es la que se usa en cada artículo (campo `categoria`).
export const CATEGORIAS = {
  economia: 'Economía',
  finanzas: 'Finanzas',
  empresa: 'Empresa',
  politica: 'Política',
  sociedad: 'Sociedad',
  derecho: 'Derecho',
} as const;

export type Categoria = keyof typeof CATEGORIAS;

// Indicadores de la cinta superior. Son valores fijos: revísalos y actualízalos a mano
// cuando quieras (y cambia la fecha), porque la web no los descarga de ninguna fuente.
// `tendencia`: 'sube', 'baja' o 'igual' (solo cambia la flecha y el color).
export const INDICADORES_FECHA = 'dic 2026';
export const INDICADORES_FECHA_EN = 'Dec 2026';
// Último dato de cada fuente (diciembre de 2026): IPC de noviembre (INE, 15-12-2026); facilidad de depósito del BCE
// desde el 23-12-2026; Euríbor a 12 meses, media de noviembre (Banco de España); paro EPA del 3.er trimestre (INE);
// PIB del 3.er trimestre, tasa interanual (INE, 23-12-2026); prima de riesgo a principios de diciembre.
export const INDICADORES = [
  { nombre: 'IPC España', nombreEn: 'Spain CPI', valor: '4,0 %', valorEn: '4.0%', tendencia: 'baja' },
  { nombre: 'Tipo BCE (depósito)', nombreEn: 'ECB deposit rate', valor: '2,75 %', valorEn: '2.75%', tendencia: 'sube' },
  { nombre: 'Euríbor 12m', nombreEn: '12M Euribor', valor: '3,31 %', valorEn: '3.31%', tendencia: 'sube' },
  { nombre: 'Paro (EPA)', nombreEn: 'Unemployment (LFS)', valor: '10,2 %', valorEn: '10.2%', tendencia: 'sube' },
  { nombre: 'PIB interanual', nombreEn: 'GDP, year on year', valor: '2,7 %', valorEn: '2.7%', tendencia: 'sube' },
  { nombre: 'Prima de riesgo', nombreEn: 'Risk premium', valor: '55 pb', valorEn: '55 bp', tendencia: 'baja' },
  { nombre: 'IVA general', nombreEn: 'Standard VAT', valor: '21 %', valorEn: '21%', tendencia: 'igual' },
] as const;

// Calculadora de inflación personal de la portada.
// `peso` es el porcentaje de gasto del hogar medio (suman 100) y `subida` la variación anual
// de precios de ese grupo. Son cifras orientativas: ajústalas con los datos del INE si quieres.
export const CESTA = [
  { grupo: 'Vivienda y suministros', grupoEn: 'Housing and utilities', peso: 13, subida: 4.5 },
  { grupo: 'Alimentación', grupoEn: 'Food', peso: 23, subida: 2.8 },
  { grupo: 'Transporte', grupoEn: 'Transport', peso: 13, subida: 1.5 },
  { grupo: 'Restaurantes y hoteles', grupoEn: 'Restaurants and hotels', peso: 14, subida: 4.2 },
  { grupo: 'Ocio y cultura', grupoEn: 'Leisure and culture', peso: 8, subida: 1.2 },
  { grupo: 'Ropa y calzado', grupoEn: 'Clothing and footwear', peso: 6, subida: 0.8 },
  { grupo: 'Otros', grupoEn: 'Other', peso: 23, subida: 2.6 },
];

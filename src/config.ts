// Datos generales de la web. Cambia aquí tu nombre, descripción y enlaces.

export const SITE = {
  nombre: 'Luis Pérez Ibarrondo',
  titulo: 'Luis Pérez Ibarrondo',
  descripcion:
    'Estudiante de Derecho y Administración de Empresas en la Universidad Pablo de Olavide. Escribo sobre economía, finanzas, política y sociedad.',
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
export const INDICADORES_FECHA = 'oct 2026';
export const INDICADORES = [
  { nombre: 'IPC España', valor: '3,0 %', tendencia: 'sube' },
  { nombre: 'Tipo BCE (depósito)', valor: '2,00 %', tendencia: 'igual' },
  { nombre: 'Euríbor 12m', valor: '2,2 %', tendencia: 'sube' },
  { nombre: 'Paro (EPA)', valor: '10,5 %', tendencia: 'baja' },
  { nombre: 'PIB interanual', valor: '2,6 %', tendencia: 'baja' },
  { nombre: 'Prima de riesgo', valor: '60 pb', tendencia: 'baja' },
  { nombre: 'IVA general', valor: '21 %', tendencia: 'igual' },
] as const;

// Calculadora de inflación personal de la portada.
// `peso` es el porcentaje de gasto del hogar medio (suman 100) y `subida` la variación anual
// de precios de ese grupo. Son cifras orientativas: ajústalas con los datos del INE si quieres.
export const CESTA = [
  { grupo: 'Vivienda y suministros', peso: 13, subida: 4.5 },
  { grupo: 'Alimentación', peso: 23, subida: 2.8 },
  { grupo: 'Transporte', peso: 13, subida: 1.5 },
  { grupo: 'Restaurantes y hoteles', peso: 14, subida: 4.2 },
  { grupo: 'Ocio y cultura', peso: 8, subida: 1.2 },
  { grupo: 'Ropa y calzado', peso: 6, subida: 0.8 },
  { grupo: 'Otros', peso: 23, subida: 2.6 },
];

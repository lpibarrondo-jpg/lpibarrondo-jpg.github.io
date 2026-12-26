// Tu trayectoria. Añade, quita o reordena entradas libremente.
// Cada bloque se muestra como una sección en la página "Trayectoria".
// `periodo` es texto libre: '2021 – actualidad', 'Verano 2025', etc.

export interface Entrada {
  periodo: string;
  titulo: string;
  lugar: string;
  descripcion?: string;
  enlace?: string;
}

export interface Bloque {
  nombre: string;
  entradas: Entrada[];
}

export const TRAYECTORIA: Bloque[] = [
  {
    nombre: 'Formación',
    entradas: [
      {
        periodo: '2022 – actualidad',
        titulo: 'Doble grado en Derecho y Administración y Dirección de Empresas',
        lugar: 'Universidad Pablo de Olavide, Sevilla',
        descripcion:
          'Programa de cinco años y medio. Materias de especial interés: derecho tributario (IRPF, IVA, Impuesto sobre Sociedades), análisis de estados financieros, derecho mercantil y sistemas de información.',
      },
    ],
  },
  {
    nombre: 'Proyectos',
    entradas: [
      {
        periodo: '2025 – actualidad',
        titulo: 'Cofundador de Kontao',
        lugar: 'Sevilla',
        descripcion:
          'Software para que los autónomos gestionen sus facturas y obligaciones fiscales. Equipo de cuatro socios; trabajo en el producto fiscal, la documentación legal y la presentación a aceleradoras.',
        enlace: 'https://kontao.app',
      },
      {
        periodo: '2026 – actualidad',
        titulo: 'Finanzas personales y herramientas cuantitativas',
        lugar: 'Proyecto personal',
        descripcion:
          'Gestiono mis propias finanzas personales y, para ello, desarrollo herramientas tecnológicas aplicadas a ese ámbito: análisis de estrategias con métodos cuantitativos, backtesting y medición de riesgos.',
      },
    ],
  },
  {
    nombre: 'Experiencia laboral',
    entradas: [
      {
        periodo: '2022 – actualidad',
        titulo: 'Camarero en bodas y eventos corporativos',
        lugar: 'Empresa de catering, Sevilla',
        descripcion:
          'Montaje, servicio de sala y barra en bodas y eventos de empresa. Trabajo compaginado con el doble grado desde el primer curso.',
      },
      {
        periodo: '2022 – actualidad',
        titulo: 'Profesor particular de matemáticas',
        lugar: 'Clases particulares',
        descripcion:
          'Acompaño a un mismo alumno desde 6.º de Primaria hasta 1.º de Bachillerato: refuerzo continuo, preparación de exámenes y seguimiento de su progreso.',
      },
    ],
  },
];

export const TRAYECTORIA_EN: Bloque[] = [
  {
    nombre: 'Education',
    entradas: [
      {
        periodo: '2022 – present',
        titulo: 'Double degree in Law and Business Administration',
        lugar: 'Pablo de Olavide University, Seville',
        descripcion:
          'Five-and-a-half-year programme. Subjects of particular interest: tax law (personal income tax, VAT, corporate income tax), financial statement analysis, commercial law and information systems.',
      },
    ],
  },
  {
    nombre: 'Projects',
    entradas: [
      {
        periodo: '2025 – present',
        titulo: 'Co-founder of Kontao',
        lugar: 'Seville',
        descripcion:
          'Software that helps the self-employed manage their invoices and tax obligations. Team of four partners; I work on the tax side of the product, the legal documentation and pitches to accelerators.',
        enlace: 'https://kontao.app',
      },
      {
        periodo: '2026 – present',
        titulo: 'Personal finance and quantitative tools',
        lugar: 'Personal project',
        descripcion:
          'I manage my own personal finances and, to do so, build my own technology tools for the field: analysis of strategies with quantitative methods, backtesting and risk measurement.',
      },
    ],
  },
  {
    nombre: 'Work experience',
    entradas: [
      {
        periodo: '2022 – present',
        titulo: 'Waiter at weddings and corporate events',
        lugar: 'Catering company, Seville',
        descripcion:
          'Setup, table service and bar at weddings and company events. Combined with the double degree since the first year.',
      },
      {
        periodo: '2022 – present',
        titulo: 'Private maths tutor',
        lugar: 'Private lessons',
        descripcion:
          'I have tutored the same student from the last year of primary school to the first year of upper secondary (Bachillerato): ongoing support, exam preparation and progress tracking.',
      },
    ],
  },
];

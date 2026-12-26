// Idiomas de la web: español (por defecto, en la raíz) e inglés (bajo /en/).
import type { Categoria } from './config';

export type Lang = 'es' | 'en';

/** Devuelve una función que elige el texto según el idioma: tx('Inicio', 'Home'). */
export const textos = (lang: Lang) => (es: string, en: string) => (lang === 'en' ? en : es);

export const RUTAS = {
  inicio: { es: '/', en: '/en/' },
  trayectoria: { es: '/trayectoria', en: '/en/experience' },
  articulos: { es: '/articulos', en: '/en/articles' },
  cv: { es: '/cv', en: '/en/cv' },
  plusvalias: { es: '/calculadora-plusvalias/', en: '/en/capital-gains-calculator/' },
} as const;

export type ClaveRuta = keyof typeof RUTAS;
export const ruta = (clave: ClaveRuta, lang: Lang) => RUTAS[clave][lang];
export const otro = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');

export const CATEGORIAS_EN: Record<Categoria, string> = {
  economia: 'Economics',
  finanzas: 'Finance',
  empresa: 'Business',
  politica: 'Politics',
  sociedad: 'Society',
  derecho: 'Law',
};

/** En inglés, las categorías usan su nombre inglés en la dirección (/en/articles/category/law). */
export const SLUG_CATEGORIA_EN: Record<Categoria, string> = {
  economia: 'economics',
  finanzas: 'finance',
  empresa: 'business',
  politica: 'politics',
  sociedad: 'society',
  derecho: 'law',
};

export const urlCategoria = (c: Categoria, lang: Lang) =>
  lang === 'en' ? `/en/articles/category/${SLUG_CATEGORIA_EN[c]}` : `/articulos/categoria/${c}`;

/** Los artículos en inglés viven en src/content/articulos/en/; su id empieza por «en/». */
export const slugArticulo = (id: string) => id.replace(/^en\//, '');
export const urlArticulo = (id: string, lang: Lang) =>
  lang === 'en' ? `/en/articles/${slugArticulo(id)}` : `/articulos/${id}`;

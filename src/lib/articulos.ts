import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

export type Articulo = CollectionEntry<'articulos'>;

/** Artículos ordenados del más reciente al más antiguo. Los borradores solo aparecen en local. */
export async function getArticulos(lang: Lang = 'es'): Promise<Articulo[]> {
  const todos = await getCollection(
    'articulos',
    ({ data }) => (import.meta.env.DEV || !data.borrador) && data.idioma === lang,
  );
  return todos.sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}

const formatos = {
  es: new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric' }),
  en: new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
};
export const formatFecha = (d: Date, lang: Lang = 'es') => formatos[lang].format(d).replace('.', '');

/** La traducción de un artículo (mismo `par`, otro idioma), si existe. */
export async function traduccion(a: Articulo): Promise<Articulo | undefined> {
  if (!a.data.par) return undefined;
  const todos = await getCollection('articulos', ({ data }) => data.par === a.data.par && data.idioma !== a.data.idioma);
  return todos[0];
}

export function minutosLectura(texto = ''): number {
  const palabras = texto.trim().split(/\s+/).length;
  return Math.max(1, Math.round(palabras / 220));
}

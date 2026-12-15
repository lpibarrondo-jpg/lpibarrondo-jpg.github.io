import { getCollection, type CollectionEntry } from 'astro:content';

export type Articulo = CollectionEntry<'articulos'>;

/** Artículos ordenados del más reciente al más antiguo. Los borradores solo aparecen en local. */
export async function getArticulos(): Promise<Articulo[]> {
  const todos = await getCollection('articulos', ({ data }) => import.meta.env.DEV || !data.borrador);
  return todos.sort((a, b) => b.data.fecha.valueOf() - a.data.fecha.valueOf());
}

const formato = new Intl.DateTimeFormat('es-ES', { day: 'numeric', month: 'short', year: 'numeric' });
export const formatFecha = (d: Date) => formato.format(d).replace('.', '');

export function minutosLectura(texto = ''): number {
  const palabras = texto.trim().split(/\s+/).length;
  return Math.max(1, Math.round(palabras / 220));
}

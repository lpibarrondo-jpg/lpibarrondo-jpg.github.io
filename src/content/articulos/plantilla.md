---
titulo: Plantilla para un artículo nuevo
resumen: Copia este archivo, cámbiale el nombre y empieza a escribir. Este resumen aparece en la lista de artículos y debajo del título.
fecha: 2026-10-23
categoria: sociedad
borrador: true
---

Este artículo es un **borrador**: solo lo ves tú cuando ejecutas la web en local. Cuando quieras que aparezca publicado, cambia `borrador: true` por `borrador: false` (o borra esa línea).

## Cómo se escribe

Los artículos se escriben en Markdown, que es texto normal con algunas marcas:

- Dos almohadillas al principio de una línea crean un subtítulo, como el de arriba.
- Dos asteriscos alrededor de una palabra la ponen en **negrita**; uno solo, en *cursiva*.
- Un guion al principio de la línea crea una lista como esta.
- Un enlace se escribe así: [texto del enlace](https://www.ine.es).

> Una línea que empieza con el signo «mayor que» se muestra como cita destacada.

## Tablas

| País     | Inflación | Paro  |
| -------- | --------: | ----: |
| Ejemplo A |    2,1 %  | 11,4 % |
| Ejemplo B |    2,8 %  |  6,0 % |

## Campos de la cabecera

- `titulo`: el título del artículo.
- `resumen`: una o dos frases.
- `fecha`: en formato año-mes-día.
- `categoria`: una de `economia`, `finanzas`, `empresa`, `politica`, `sociedad` o `derecho`.
- `borrador`: `true` para ocultarlo al publicar.

El nombre del archivo es la dirección del artículo: `mi-articulo.md` se verá en `/articulos/mi-articulo`.

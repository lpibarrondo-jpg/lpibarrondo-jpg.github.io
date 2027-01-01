"""Copia las calculadoras de plusvalías del repositorio del estudio a la web.

Uso: python herramientas/copiar_calculadoras.py RUTA/plusvalias-inflacion-datos
Añade a cada versión el favicon, el enlace de vuelta al artículo y el modo incrustado (?embebida=1),
que oculta la cabecera cuando la calculadora se muestra dentro de la portada.
"""
import pathlib, sys

repo = pathlib.Path(sys.argv[1]) / "calculadora"
web = pathlib.Path(__file__).resolve().parents[1] / "src" / "calculadora"

VERSIONES = [
    ("index.html", "plusvalias.html", "/articulos/el-impuesto-invisible/", "← Volver al artículo", "/en/capital-gains-calculator/", "en", "English",
     "Esta página cuenta las visitas y el uso de la calculadora sin cookies ni identificar a nadie, con GoatCounter. Las cifras que escribes no salen de tu navegador."),
    ("index_en.html", "plusvalias-en.html", "/en/articles/the-invisible-tax/", "← Back to the article", "/calculadora-plusvalias/", "es", "Español",
     "This page counts visits and calculator use without cookies and without identifying anyone, using GoatCounter. The figures you type never leave your browser."),
]

CABEZA = """<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script>
  // Dentro de la portada (iframe): sin cabecera y con los enlaces abriéndose en la página principal.
  if (new URLSearchParams(location.search).has('embebida')) {
    document.documentElement.classList.add('embebida');
    addEventListener('DOMContentLoaded', () => document.querySelectorAll('a[href]').forEach((a) => { if (!a.target) a.target = '_top'; }));
  }
</script>
<script defer src="/medicion.js"></script>"""

CSS = """.volver { font: 500 12px/1 var(--mono); letter-spacing: .08em; text-transform: uppercase; color: var(--muted); text-decoration: none; }
.volver:hover { color: var(--infl); }
.arriba { display: flex; justify-content: space-between; gap: 16px; }
.embebida .wrap > header, .embebida .wrap::before { display: none; }
.embebida .wrap { padding-top: 20px; }
.embebida body { background: transparent; }
@media (prefers-reduced-motion: reduce)"""


def una(s, a, b):
    assert s.count(a) == 1, a[:60]
    return s.replace(a, b)


for origen, destino, articulo, volver, otra, otra_lang, otra_txt, privacidad in VERSIONES:
    s = (repo / origen).read_text(encoding="utf-8")
    s = una(s, "</title>", "</title>\n" + CABEZA)
    s = una(s, "@media (prefers-reduced-motion: reduce)", CSS)
    s = una(s, "  <header>\n", f'  <header>\n    <nav class="arriba"><a class="volver" href="{articulo}">{volver}</a>'
              f'<a class="volver" href="{otra}" hreflang="{otra_lang}" lang="{otra_lang}">{otra_txt}</a></nav>\n')
    s = una(s, '    <p class="firma">', f'    <p>{privacidad}</p>\n    <p class="firma">')
    (web / destino).write_text(s, encoding="utf-8")
    print("src/calculadora/" + destino)

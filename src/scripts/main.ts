// Interacciones comunes a todas las páginas.
import Lenis from 'lenis';

const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------- Scroll suave con Lenis ----------
let lenis: Lenis | null = null;
if (!sinMovimiento) {
  lenis = new Lenis({
    duration: 1.05,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
  });

  const raf = (tiempo: number) => {
    lenis?.raf(tiempo);
    requestAnimationFrame(raf);
  };
  requestAnimationFrame(raf);

  // Enlaces ancla internos suaves con compensación de cabecera
  document.addEventListener('click', (ev) => {
    const enlace = (ev.target as Element | null)?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!enlace) return;
    const id = enlace.getAttribute('href');
    if (!id || id === '#') return;
    const destino = document.querySelector<HTMLElement>(id);
    if (!destino) return;
    ev.preventDefault();
    lenis?.scrollTo(destino, { offset: -72 });
    history.pushState(null, '', id);
  });
}

// ---------- Aparición fluida al hacer scroll ----------
const observador = new IntersectionObserver(
  (entradas) => {
    for (const e of entradas) {
      if (!e.isIntersecting) continue;
      e.target.classList.add('visible');
      observador.unobserve(e.target);
    }
  },
  { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
);
document.querySelectorAll('.revela').forEach((el) => observador.observe(el));

// ---------- Iluminación sutil al pasar el ratón ----------
if (window.matchMedia('(hover: hover)').matches) {
  document.addEventListener('pointermove', (ev) => {
    const el = (ev.target as Element | null)?.closest<HTMLElement>('.foco');
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${ev.clientX - r.left}px`);
    el.style.setProperty('--my', `${ev.clientY - r.top}px`);
  });
}

// ---------- Contadores animados ----------
const contador = new IntersectionObserver((entradas) => {
  for (const e of entradas) {
    if (!e.isIntersecting) continue;
    const el = e.target as HTMLElement;
    contador.unobserve(el);
    const fin = Number(el.dataset.cuenta);
    if (Number.isNaN(fin) || sinMovimiento) {
      el.textContent = String(fin);
      continue;
    }
    const inicio = performance.now();
    const paso = (t: number) => {
      const p = Math.min(1, (t - inicio) / 900);
      el.textContent = String(Math.round(fin * (1 - Math.pow(1 - p, 3))));
      if (p < 1) requestAnimationFrame(paso);
    };
    requestAnimationFrame(paso);
  }
});
document.querySelectorAll('[data-cuenta]').forEach((el) => contador.observe(el));

// ---------- Tema claro / oscuro ----------
const actualizarThemeColor = (tema: 'light' | 'dark') => {
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', tema === 'dark' ? '#0f0f0e' : '#f2f1eb');
};

document.querySelector('[data-tema]')?.addEventListener('click', () => {
  const raiz = document.documentElement;
  const actual =
    raiz.dataset.theme ??
    (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const nuevo = actual === 'dark' ? 'light' : 'dark';
  raiz.dataset.theme = nuevo;
  actualizarThemeColor(nuevo);
  try {
    localStorage.setItem('tema', nuevo);
  } catch {}
  document.dispatchEvent(new CustomEvent('tema-cambiado'));
});

// ---------- Buscador rápido (Ctrl/⌘ + K) ----------
const dialogo = document.querySelector<HTMLDialogElement>('#buscador');
if (dialogo) {
  const entrada = dialogo.querySelector<HTMLInputElement>('input')!;
  const items = [...dialogo.querySelectorAll<HTMLAnchorElement>('[data-busca]')];
  let elegido = 0;

  const pintar = () => {
    const q = entrada.value
      .normalize('NFD')
      .replace(/\p{Diacritic}/gu, '')
      .toLowerCase()
      .trim();
    const visibles = items.filter((a) => {
      const ok = !q || (a.dataset.busca ?? '').includes(q);
      a.hidden = !ok;
      return ok;
    });
    elegido = Math.min(elegido, Math.max(0, visibles.length - 1));
    items.forEach((a) => a.removeAttribute('aria-selected'));
    visibles[elegido]?.setAttribute('aria-selected', 'true');
    dialogo.querySelector<HTMLElement>('.buscador__vacio')!.hidden = visibles.length > 0;
    return visibles;
  };

  const abrir = () => {
    entrada.value = '';
    elegido = 0;
    pintar();
    lenis?.stop();
    dialogo.showModal();
    entrada.focus();
  };

  const cerrar = () => {
    dialogo.close();
  };

  dialogo.addEventListener('close', () => {
    lenis?.start();
  });

  document.querySelectorAll('[data-abre-buscador]').forEach((b) => b.addEventListener('click', abrir));
  document.addEventListener('keydown', (ev) => {
    if ((ev.metaKey || ev.ctrlKey) && ev.key.toLowerCase() === 'k') {
      ev.preventDefault();
      dialogo.open ? cerrar() : abrir();
    }
  });
  entrada.addEventListener('input', () => {
    elegido = 0;
    pintar();
  });
  entrada.addEventListener('keydown', (ev) => {
    const visibles = pintar();
    if (ev.key === 'ArrowDown' || ev.key === 'ArrowUp') {
      ev.preventDefault();
      const n = visibles.length;
      if (!n) return;
      elegido = (elegido + (ev.key === 'ArrowDown' ? 1 : n - 1)) % n;
      pintar();
      dialogo.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'nearest' });
    } else if (ev.key === 'Enter') {
      visibles[elegido]?.click();
    }
  });
  dialogo.addEventListener('click', (ev) => {
    if (ev.target === dialogo) cerrar();
  });
}

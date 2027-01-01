// Medición de visitas con GoatCounter: sin cookies y sin identificar a nadie.
// Eventos: uso de cada calculadora y lectura del artículo (mitad y final).
// Nunca se envían las cifras que se escriben en las calculadoras.
(() => {
  const en = document.documentElement.lang === 'en' ? 'en' : 'es';
  const enviados = new Set();

  // El evento se envía cuando count.js ha cargado; si un bloqueador lo impide, se desiste.
  const evento = (nombre, titulo, destino = window) => {
    if (enviados.has(nombre)) return;
    enviados.add(nombre);
    let intentos = 0;
    const t = setInterval(() => {
      const gc = destino.goatcounter;
      if (gc && gc.count) {
        clearInterval(t);
        gc.count({ path: nombre, title: titulo, event: true });
      } else if (++intentos > 100) clearInterval(t);
    }, 100);
  };

  // Calculadora de plusvalías. En la portada va en un iframe: la visita la cuenta la portada.
  const incrustada = window.top !== window.self;
  const formulario = document.querySelector('form#f');
  if (formulario) {
    const nombre = `calculadora-plusvalias-usada-${en}`;
    formulario.addEventListener('input', (e) => {
      if (e.isTrusted) evento(nombre, 'Calculadora de plusvalías: uso', incrustada ? window.parent : window);
    });
  }
  if (incrustada) return;

  window.goatcounter = { path: location.pathname };
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = 'https://luisperez.goatcounter.com/count';
  document.head.append(s);

  // Calculadora de inflación personal (portada)
  const inflacion = document.querySelector('[data-calculadora]');
  if (inflacion) {
    const usar = (e) => {
      if (e.isTrusted) evento(`calculadora-inflacion-usada-${en}`, 'Calculadora de inflación: uso');
    };
    inflacion.addEventListener('input', usar);
    inflacion.addEventListener('click', (e) => e.target.closest('[data-perfil]') && usar(e));
  }

  // Lectura: llegar a la mitad o al final del texto con un tiempo mínimo con la página a la vista.
  const texto = document.querySelector('article .prosa');
  if (texto) {
    const id = location.pathname.replace(/\/$/, '').split('/').pop();
    let segundos = 0;
    const t = setInterval(() => {
      if (document.visibilityState !== 'visible') return;
      segundos++;
      const r = texto.getBoundingClientRect();
      const visto = (innerHeight - r.top) / r.height;
      if (visto >= 0.5 && segundos >= 30) evento(`leido-mitad-${id}`, 'Artículo: llega a la mitad');
      if (visto >= 0.98 && segundos >= 60) {
        evento(`leido-final-${id}`, 'Artículo: llega al final');
        clearInterval(t);
      }
    }, 1000);
  }
})();

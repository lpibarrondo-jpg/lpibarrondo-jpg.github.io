// Fondo minimalista y dinámico de la portada:
// dos series macroeconómicas continuas sobre ejes muy tenues, con un marcador sutil que sigue al cursor.

export function iniciarHero(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let ancho = 0;
  let alto = 0;
  let acento = '#e7461f';
  let linea = '#e2e4de';
  let tenue = '#6e7571';

  const puntero = { x: -1, objetivoX: -1, dentro: false };

  const leerColores = () => {
    const css = getComputedStyle(document.documentElement);
    acento = css.getPropertyValue('--accent').trim() || acento;
    linea = css.getPropertyValue('--rule').trim() || linea;
    tenue = css.getPropertyValue('--subtle').trim() || tenue;
  };

  // Curvas armónicas suaves (aspecto limpio de serie económica real, sin ruido errático)
  const valorCurva = (xNorm: number, fase: number, secundario = false) => {
    if (secundario) {
      return (
        0.64 +
        Math.sin(xNorm * 5.2 + fase * 0.7) * 0.065 +
        Math.cos(xNorm * 11.4 - fase * 0.45) * 0.028 -
        xNorm * 0.08
      );
    }
    return (
      0.58 +
      Math.sin(xNorm * 4.4 + fase) * 0.085 +
      Math.sin(xNorm * 9.8 + fase * 1.4) * 0.032 +
      Math.cos(xNorm * 2.1 - fase * 0.5) * 0.045 -
      xNorm * 0.14
    );
  };

  const medir = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ancho = canvas.clientWidth;
    alto = canvas.clientHeight;
    canvas.width = ancho * dpr;
    canvas.height = alto * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  let fase = 0.6;

  const dibujar = () => {
    ctx.clearRect(0, 0, ancho, alto);
    if (!ancho || !alto) return;

    // 1. Líneas de referencia horizontales ultraligeras (4 niveles)
    ctx.save();
    ctx.strokeStyle = linea;
    ctx.lineWidth = 1;
    ctx.globalAlpha = 0.55;
    for (let i = 1; i <= 3; i++) {
      const y = Math.round((alto / 4) * i) + 0.5;
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(ancho, y);
      ctx.stroke();
    }
    ctx.restore();

    const pasos = Math.max(60, Math.floor(ancho / 10));

    // 2. Serie secundaria (referencia en trazo discontinuo sutil)
    ctx.save();
    ctx.strokeStyle = tenue;
    ctx.globalAlpha = 0.24;
    ctx.lineWidth = 1.25;
    ctx.setLineDash([4, 6]);
    ctx.beginPath();
    for (let i = 0; i <= pasos; i++) {
      const t = i / pasos;
      const x = t * ancho;
      const y = valorCurva(t, fase, true) * alto;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // 3. Relleno degradado suave bajo la serie principal
    ctx.save();
    const grad = ctx.createLinearGradient(0, alto * 0.25, 0, alto);
    grad.addColorStop(0, acento);
    grad.addColorStop(1, 'transparent');
    ctx.globalAlpha = 0.075;
    ctx.fillStyle = grad;
    ctx.beginPath();
    for (let i = 0; i <= pasos; i++) {
      const t = i / pasos;
      const x = t * ancho;
      const y = valorCurva(t, fase, false) * alto;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.lineTo(ancho, alto);
    ctx.lineTo(0, alto);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 4. Trazo principal nítido
    ctx.save();
    ctx.strokeStyle = acento;
    ctx.globalAlpha = 0.55;
    ctx.lineWidth = 1.75;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    for (let i = 0; i <= pasos; i++) {
      const t = i / pasos;
      const x = t * ancho;
      const y = valorCurva(t, fase, false) * alto;
      i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
    ctx.restore();

    // 5. Indicador interactivo sutil que desliza sobre la curva al mover el ratón
    if (puntero.dentro && puntero.x >= 0 && puntero.x <= ancho) {
      const t = puntero.x / ancho;
      const y = valorCurva(t, fase, false) * alto;

      ctx.save();
      ctx.strokeStyle = acento;
      ctx.globalAlpha = 0.22;
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(puntero.x, 0);
      ctx.lineTo(puntero.x, alto);
      ctx.stroke();
      ctx.setLineDash([]);

      // Halo exterior
      ctx.fillStyle = acento;
      ctx.globalAlpha = 0.16;
      ctx.beginPath();
      ctx.arc(puntero.x, y, 10, 0, Math.PI * 2);
      ctx.fill();

      // Punto central
      ctx.globalAlpha = 0.9;
      ctx.beginPath();
      ctx.arc(puntero.x, y, 3.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  };

  let activo = true;
  const bucle = () => {
    if (!activo) return;
    fase += 0.0045;
    if (puntero.dentro && puntero.objetivoX >= 0) {
      puntero.x = puntero.x < 0 ? puntero.objetivoX : puntero.x + (puntero.objetivoX - puntero.x) * 0.14;
    }
    dibujar();
    requestAnimationFrame(bucle);
  };

  leerColores();
  medir();

  new ResizeObserver(() => {
    medir();
    if (sinMovimiento) dibujar();
  }).observe(canvas);

  document.addEventListener('tema-cambiado', () => {
    leerColores();
    if (sinMovimiento) dibujar();
  });

  const contenedor = canvas.parentElement;
  if (contenedor) {
    contenedor.addEventListener('pointermove', (ev) => {
      const r = canvas.getBoundingClientRect();
      puntero.objetivoX = ev.clientX - r.left;
      puntero.dentro = true;
      if (sinMovimiento) {
        puntero.x = puntero.objetivoX;
        dibujar();
      }
    });
    contenedor.addEventListener('pointerleave', () => {
      puntero.dentro = false;
      puntero.x = -1;
      puntero.objetivoX = -1;
      if (sinMovimiento) dibujar();
    });
  }

  if (sinMovimiento) {
    dibujar();
    return;
  }

  new IntersectionObserver(([e]) => {
    const antes = activo;
    activo = e.isIntersecting && !document.hidden;
    if (activo && !antes) requestAnimationFrame(bucle);
  }).observe(canvas);

  document.addEventListener('visibilitychange', () => {
    const antes = activo;
    activo = !document.hidden;
    if (activo && !antes) requestAnimationFrame(bucle);
  });

  requestAnimationFrame(bucle);
}

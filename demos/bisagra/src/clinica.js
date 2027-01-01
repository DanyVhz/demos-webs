import { zonas } from './zonas.js';
import { calma, listo } from './nucleo/movimiento.js';
import { hayGPU } from './nucleo/gpu.js';
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const ficha = $('.ficha'), select = $('#pedir').elements.zona, figura = $('.figura');
let m = null, zona = null, enPaso = null;

function elige(id, junta) {
  zona = zonas.find((z) => z.id === id);
  for (const b of $$('[data-zona]')) b.setAttribute('aria-pressed', String(b.dataset.zona === id));
  ficha.innerHTML = `<h2>${zona.nombre}</h2><dl><div><dt>Te preguntaremos</dt><dd>${zona.pregunta}</dd></div><div><dt>Trae</dt><dd>${zona.trae}</dd></div></dl><a class="boton" href="#cita">Pedir cita por ${zona.por}</a>`;
  select.value = zona.nombre;
  m?.pose('recto'); m?.marca(junta || zona.junta); m?.gira(junta?.endsWith('I') ? -.35 : .35);
}
$('.chips').addEventListener('click', (e) => { const b = e.target.closest('[data-zona]'); if (b) elige(b.dataset.zona); });

// El 3D llega después de pintar la página. Mientras tanto, o si falla, se ve la imagen.
async function enciende() {
  if (!hayGPU()) return;
  try {
    const { creaManiqui } = await import('./maniqui.js');
    m = creaManiqui(figura.querySelector('canvas'), { calma }); m.inicia(); if (zona) { m.pose('recto', true); m.marca(zona.junta); }
    m.alTocar((j) => { const z = zonas.find((q) => q.junta.replace(/D$/, '') === j.replace(/[DI]$/, '')); if (z) elige(z.id, j); });
    if (import.meta.env.DEV || location.hash === '#foto') window.maniqui = m;
    let visto = true, ult = performance.now();
    new IntersectionObserver(([e]) => { visto = e.isIntersecting; if (visto) m.despierta(); }).observe(figura);
    const cuadro = (t) => { const dt = (t - ult) / 1000; ult = t; if (visto && !document.hidden) m.paso(dt); };
    cuadro(performance.now()); m.paso(.016); figura.classList.add('viva');
    const mov = await listo;
    if (mov) mov.gsap.ticker.add(() => cuadro(performance.now())); else (function b(t) { cuadro(t); requestAnimationFrame(b); })(performance.now());
    // Cada paso de la visita, una postura
    const io = new IntersectionObserver((es) => {
      for (const e of es) if (e.isIntersecting) { const p = e.target.dataset.pose; if (p !== enPaso) { enPaso = p; if (p) { m.marca(null); m.pose(p); m.gira({ habla: -.35, sube: .3, sentadilla: -1.05, zancada: -1.15 }[p]); } else if (zona) { m.pose('recto'); m.marca(zona.junta); m.gira(.35); } else { m.pose('molesta'); m.gira(.5); } } }
    }, { rootMargin: '-48% 0px -48% 0px' });
    $$('.pasos li').forEach((l) => io.observe(l)); io.observe($('.zonas')); io.observe($('.titulo'));
  } catch (e) { console.warn('Sin 3D:', e.message); }
}
'requestIdleCallback' in window ? requestIdleCallback(enciende, { timeout: 1200 }) : setTimeout(enciende, 200);

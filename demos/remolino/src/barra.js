import { cafeDe, precioDe, recogida, suma, linea, limpia, euros, bolsa } from './cafes.js';
import { memoria, barraPedido } from './nucleo/cesta.js';
import { calma, listo } from './nucleo/movimiento.js';
import { hayGPU } from './nucleo/gpu.js';
import { creaRemolino } from './remolino.js';
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const leche = $('#leche'), tipo = $('[data-tipo]'), taza = $('.taza'), velo = $('.velo'); let r = null;
const elegida = () => $('[name=tipo]:checked').value;
function pinta() {
  const l = +leche.value, c = cafeDe(l); $('[data-nombre]').textContent = c.nombre; $('[data-texto]').textContent = c.texto; $('[data-precio]').textContent = euros(precioDe(l, elegida())); tipo.disabled = !c.leche;
  leche.setAttribute('aria-valuetext', `${c.nombre}, ${l} por ciento de leche`); velo.style.opacity = l / 84 * .9; r?.leche(l / 100);
}
leche.addEventListener('input', pinta); tipo.addEventListener('change', pinta); pinta();
for (const b of $$('[data-ver]')) b.addEventListener('click', () => { leche.value = b.dataset.ver; pinta(); taza.scrollIntoView({ behavior: calma ? 'auto' : 'smooth', block: 'center' }); leche.focus({ preventScroll: true }); setTimeout(() => r?.gira(.5), 700); });

/* ---------- Pedido ---------- */
const mem = memoria('remolino', limpia), barra = barraPedido($('#pide')), f = $('#pedir'), horario = JSON.parse($('[data-horario]').dataset.horario);
let pedido = mem.lee() || {};
const mueve = (k, d) => { const n = Math.min(20, (pedido[k] || 0) + d); if (n > 0) pedido[k] = n; else delete pedido[k]; lista(); };
function lista() {
  const l = Object.entries(pedido).map(([k, n]) => ({ k, n, ...linea(k) })), t = euros(suma(pedido));
  $('.lista').innerHTML = l.length ? l.map((p) => `<li><span>${p.nombre}</span><span class="n"><button type="button" data-k="${p.k}" data-d="-1" aria-label="Quitar ${p.nombre}">−</button><b>${p.n}</b><button type="button" data-k="${p.k}" data-d="1" aria-label="Otra de ${p.nombre}"${p.n > 19 ? ' disabled' : ''}>+</button></span><span>${euros(p.precio * p.n)}</span></li>`).join('') + `<li class="t"><span>Total</span><span>${t}</span></li>` : '<li class="nada">Todavía está vacío.</li>';
  $('[data-extra]').value = l.length ? l.map((p) => `${p.n} × ${p.nombre}`).join('\n') + `\nTotal: ${t}` : '';
  barra(l.reduce((s, p) => s + p.n, 0), t); mem.pon(pedido);
}
$('.lista').addEventListener('click', (e) => { const b = e.target.closest('[data-k]'); if (!b) return; const { k, d } = b.dataset; mueve(k, Number(d)); ($$('.lista button').find((x) => x.dataset.k === k && x.dataset.d === d && !x.disabled) || $('.lista button') || f.elements.hora).focus({ preventScroll: true }); });
$('[data-anade]').addEventListener('click', () => { const c = cafeDe(+leche.value); mueve(c.leche ? `cafe|${c.id}|${elegida()}` : `cafe|${c.id}`, 1); $('[data-hecho]').textContent = `Apuntado: ${c.un}.`; r?.gira(.7); });
$('[data-bolsa]').addEventListener('click', (e) => { mueve('bolsa|' + $('[name=molienda]:checked').value, 1); e.target.textContent = 'Añadida. Poner otra'; });
// Las horas se recalculan: la página puede llevar abierta un buen rato.
let libres = [];
function horas() {
  const R = recogida(horario), antes = f.elements.hora.value, sel = f.elements.hora; libres = R.horas.map((h) => `${R.cuando[0].toUpperCase() + R.cuando.slice(1)} a ${/^1:/.test(h) ? 'la' : 'las'} ${h}`);
  if (sel.options.length === libres.length + 1 && sel.options[1]?.value === libres[0]) return; sel.replaceChildren(new Option('Elige una hora', ''), ...libres.map((h) => new Option(h))); if (libres.includes(antes)) sel.value = antes;
}
horas(); setInterval(horas, 60000); document.addEventListener('visibilitychange', () => { if (!document.hidden) horas(); });
f.comprueba = (v) => { const antes = v.hora; horas(); if (!Object.keys(pedido).length) return { general: { texto: 'Tu pedido está vacío.', enlace: '#carta', rotulo: 'Elegir un café' } }; return antes && !libres.includes(antes) ? { hora: 'Esa hora ya ha pasado. Elige otra.' } : {}; };
f.addEventListener('enviado', () => { pedido = {}; lista(); $('[data-hecho]').textContent = ''; $('[data-bolsa]').textContent = 'Añadir por ' + euros(bolsa.precio); });
lista();

/* ---------- La taza ---------- */
if (!calma && hayGPU()) try {
  const cv = $('.taza canvas'); r = creaRemolino(cv, taza.dataset.foto);
  const mide = () => { cv.width = cv.height = Math.min(900, Math.round(cv.clientWidth * Math.min(devicePixelRatio, 2))); r.empuja(.5, .5, 0, 0); }; mide(); new ResizeObserver(mide).observe(cv);
  let ver = true, ult = 0, ant = null, toca = false; new IntersectionObserver(([e]) => { ver = e.isIntersecting; }).observe(taza);
  const donde = (e) => { const c = cv.getBoundingClientRect(); return [(e.clientX - c.left) / c.width, 1 - (e.clientY - c.top) / c.height, e.timeStamp]; };
  taza.addEventListener('pointerdown', (e) => { ant = donde(e); toca = true; taza.setPointerCapture(e.pointerId); });
  taza.addEventListener('pointermove', (e) => { if (!toca && e.pointerType === 'touch') return; const p = donde(e); if (ant) { const dt = Math.max(8, p[2] - ant[2]) / 1000, lim = (v) => Math.max(-2.4, Math.min(2.4, v)), k = toca ? .62 : .3; if (Math.hypot(p[0] - .5, p[1] - .5) < .52) r.empuja(p[0], p[1], lim((p[0] - ant[0]) / dt) * k, lim((p[1] - ant[1]) / dt) * k); } ant = p; });
  const fin = () => { toca = false; ant = null; }; for (const n of ['pointerup', 'pointercancel', 'pointerleave']) taza.addEventListener(n, fin);
  const paso = (t) => { const dt = (t - ult) / 1000; ult = t; if (ver && !document.hidden && r.paso(dt) && !taza.classList.contains('viva')) taza.classList.add('viva'); };
  listo.then((m) => { ult = performance.now(); if (m) m.gsap.ticker.add(() => paso(performance.now())); else (function b(t) { paso(t); requestAnimationFrame(b); })(ult); setTimeout(() => r.gira(.55), 500); }); pinta();
} catch (e) { console.warn('Café quieto:', e.message); r = null; }

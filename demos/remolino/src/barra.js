import { cafeDe, precioDe, recogida, suma, euros, bolsa } from './cafes.js';
import { calma, listo } from './nucleo/movimiento.js';
import { creaRemolino } from './remolino.js';
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const leche = $('#leche'), tipo = $('[data-tipo]'), taza = $('.taza'), velo = $('.velo'); let r = null, pedido = [];
const elegida = () => $('[name=tipo]:checked').value;
function pinta() {
  const l = +leche.value, c = cafeDe(l); $('[data-nombre]').textContent = c.nombre; $('[data-texto]').textContent = c.texto; $('[data-precio]').textContent = euros(precioDe(l, elegida())); tipo.disabled = !c.leche;
  leche.setAttribute('aria-valuetext', `${c.nombre}, ${l} por ciento de leche`); velo.style.opacity = l / 84 * .9; r?.leche(l / 100);
}
leche.addEventListener('input', pinta); tipo.addEventListener('change', pinta); pinta();
for (const b of $$('[data-ver]')) b.addEventListener('click', () => { leche.value = b.dataset.ver; pinta(); taza.scrollIntoView({ behavior: calma ? 'auto' : 'smooth', block: 'center' }); leche.focus({ preventScroll: true }); setTimeout(() => r?.gira(.5), 700); });

/* ---------- Pedido ---------- */
function anade(nombre, precio) { const x = pedido.find((p) => p.nombre === nombre); if (x) x.n = Math.min(20, x.n + 1); else pedido.push({ nombre, precio, n: 1 }); lista(); }
function lista() {
  $('.lista').innerHTML = pedido.length ? pedido.map((p, i) => `<li><span>${p.n} × ${p.nombre}</span><span>${euros(p.precio * p.n)}</span><button type="button" data-quita="${i}" aria-label="Quitar ${p.nombre}">−</button></li>`).join('') + `<li class="t"><span>Total</span><span>${euros(suma(pedido))}</span></li>` : '<li>Todavía está vacío.</li>';
  $('[data-extra]').value = pedido.length ? pedido.map((p) => `${p.n} ${p.nombre}`).join('; ') + `. ${euros(suma(pedido))}` : '';
}
$('.lista').addEventListener('click', (e) => { const b = e.target.closest('[data-quita]'); if (!b) return; const p = pedido[b.dataset.quita]; if (--p.n < 1) pedido.splice(b.dataset.quita, 1); lista(); ($('.lista button') || $('#pedir').elements.hora).focus(); });
$('[data-anade]').addEventListener('click', () => { const l = +leche.value, c = cafeDe(l); anade(c.leche ? `${c.nombre}, leche ${elegida().toLowerCase()}` : c.nombre, precioDe(l, elegida())); $('[data-hecho]').innerHTML = `Apuntado: ${c.un}. <a href="#pide">Ver el pedido</a>`; r?.gira(.7); });
$('[data-bolsa]').addEventListener('click', (e) => { const m = $('[name=molienda]:checked').value; anade(`${bolsa.nombre}, ${m.toLowerCase()}`, bolsa.precio); e.target.textContent = 'Añadida. Poner otra'; });
const f = $('#pedir'), R = recogida(JSON.parse($('[data-horario]').dataset.horario)); f.elements.hora.replaceChildren(new Option('Elige una hora', ''), ...R.horas.map((h) => new Option(`${R.cuando[0].toUpperCase() + R.cuando.slice(1)} a ${/^1:/.test(h) ? 'la' : 'las'} ${h}`)));
f.comprueba = () => pedido.length ? {} : { hora: 'Antes, añade algo a tu pedido.' };

/* ---------- La taza ---------- */
if (!calma) try {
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

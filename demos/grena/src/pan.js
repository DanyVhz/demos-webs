import { panes, hornadas, proxima, diasDeEncargo, horasDeRecogida, textoDia, euros, total, limpia } from './hornadas.js';
import { memoria, barraPedido } from './nucleo/cesta.js';
import { enZona } from './nucleo/horario.js';
import { listo } from './nucleo/movimiento.js';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const h = JSON.parse($('[data-horario]').dataset.horario), mayus = (t) => t[0].toUpperCase() + t.slice(1), junta = (l0, l = l0.map((x, i) => i ? x.toLowerCase() : x)) => l.length > 1 ? l.slice(0, -1).join(', ') + ' y ' + l.at(-1) : l[0];

/* ---------- Horno: hoy, o el próximo día que abren ---------- */
function horno() {
  const p = proxima(h), a = enZona(new Date(), h.zona), hoy = hornadas(h, a.iso).length && p?.iso === a.iso ? a.iso : p.iso, es = hoy === a.iso;
  $('[data-prox]').textContent = `${junta(p.panes.map((x) => x.nombre))}: ${p.cuando} a las ${p.hora}`;
  $('[data-dia]').textContent = es ? 'Hoy, ' + textoDia(hoy) : mayus(p.cuando.replace(/^el /, '')) + (p.cuando === 'mañana' ? ', ' + textoDia(hoy) : '');
  $('[data-hornadas]').innerHTML = hornadas(h, hoy).map((x) => `<li class="${es && x.m <= a.minutos ? 'ya' : x.m === p.m ? 'sig' : ''}"><b>${x.hora}</b><span>${junta(x.panes.map((q) => q.nombre))}</span><span>${es && x.m <= a.minutos ? 'Ya ha salido' : x.m === p.m ? 'La siguiente' : ''}</span></li>`).join('');
}
horno(); setInterval(horno, 60000);

/* ---------- Encargo ---------- */
const mem = memoria('grena', limpia), f = $('#encargar'), dia = f.elements.dia, hora = f.elements.hora, barra = barraPedido($('.cierra'), { uno: 'pieza', varios: 'piezas', rotulo: 'Ver encargo' });
let cesta = mem.lee() || {};
const opciones = (sel, l, vacio) => { const a = sel.value; if (sel.options.length === l.length + 1 && sel.options[0].text === vacio && l.every((v, i) => sel.options[i + 1].value === v)) return; sel.replaceChildren(new Option(vacio, ''), ...l.map((t) => new Option(t))); if (l.includes(a)) sel.value = a; };
const nombres = () => diasDeEncargo(h).map((d) => [d, mayus(textoDia(d))]), iso = () => nombres().find(([, t]) => t === dia.value)?.[0];
const horas = () => { opciones(dia, nombres().map(([, t]) => t), 'Elige un día'); const d = iso(), l = d ? horasDeRecogida(h, d, cesta) : []; opciones(hora, l, !d ? 'Antes, elige el día' : l.length ? 'Elige una hora' : 'Ese día no sale todo lo que pides'); };
function pinta() {
  const l = Object.entries(cesta).map(([k, v]) => [panes.find((p) => p.id === k), v]), t = euros(total(cesta));
  for (const c of $$('[data-pan]')) { const n = cesta[c.dataset.pan] || 0; $('output', c).textContent = n; $('[data-d="-1"]', c).disabled = !n; $('[data-d="1"]', c).disabled = n > 19; }
  $('.lista').innerHTML = l.length ? l.map(([p, v]) => `<li><span>${v} × ${p.nombre}</span><span>${euros(p.precio * v)}</span></li>`).join('') + `<li class="t"><span>Total</span><span>${t}</span></li>` : '<li>Todavía no has elegido pan.</li>';
  $('[data-extra]').value = l.length ? l.map(([p, v]) => `${v} × ${p.nombre}`).join('\n') + `\nTotal: ${t}` : '';
  barra(l.reduce((s, [, v]) => s + v, 0), t); mem.pon(cesta); horas();
}
dia.addEventListener('change', horas);
$('.panes').addEventListener('click', (e) => {
  const b = e.target.closest('[data-d]'); if (!b) return; const c = b.closest('[data-pan]'), id = c.dataset.pan, n = Math.max(0, Math.min(20, (cesta[id] || 0) + Number(b.dataset.d)));
  if (n) cesta[id] = n; else delete cesta[id]; pinta(); if (b.disabled) $('button:not(:disabled)', c).focus({ preventScroll: true });
});
pinta(); setInterval(horas, 60000); document.addEventListener('visibilitychange', () => { if (!document.hidden) { horno(); horas(); } });
f.comprueba = (v) => {
  horas(); if (!Object.keys(cesta).length) return { general: { texto: 'Todavía no has elegido pan.', enlace: '#encargo', rotulo: 'Ver los panes' } };
  if (v.dia && !iso()) return { dia: 'El encargo para ese día ya está cerrado. Elige otro.' };
  return v.hora && !horasDeRecogida(h, iso(), cesta).includes(v.hora) ? { hora: 'A esa hora no estará todo. Elige otra.' } : {};
};
f.addEventListener('enviado', () => { cesta = {}; pinta(); });

/* ---------- La greña: un tajo que se abre hasta enseñar la miga ---------- */
const tajo = $('.corte'), escena = $('.escena', tajo), dentro = $('.dentro', tajo), linea = $('.filo path', tajo);
function forma(largo, ancho) { // huso inclinado, centrado en el pan
  const W = escena.clientWidth, H = escena.clientHeight, cx = W * (W > 800 ? .56 : .52), cy = H * .45, a = -.62, d = Math.hypot(W, H), L = d * largo, A = d * ancho, p = [];
  for (let i = 0; i <= 48; i++) { const t = i / 24, s = t <= 1 ? t : 2 - t, x = (s - .5) * L, y = (t <= 1 ? -1 : 1) * Math.sin(Math.PI * s) ** .8 * A * (1 + .05 * Math.sin(s * 19)); p.push(`${(cx + x * Math.cos(a) - y * Math.sin(a)).toFixed(1)}px ${(cy + x * Math.sin(a) + y * Math.cos(a)).toFixed(1)}px`); }
  const m = (s) => { const x = (s - .5) * L; return `${cx + x * Math.cos(a)} ${cy + x * Math.sin(a)}`; };
  return { clip: `polygon(${p.join(',')})`, d: `M${m(0)}L${m(1)}` };
}
listo.then((m) => {
  if (!m) return; const { gsap } = m; tajo.classList.remove('quieto'); const v = { l: 0, a: 0 };
  const pinta = () => { const q = forma(v.l, v.a); dentro.style.setProperty('--tajo', v.l ? q.clip : 'polygon(0 0,0 0,0 0)'); dentro.style.setProperty('--z', 1.18 - Math.min(.18, v.a * .3)); linea.setAttribute('d', q.d); linea.style.opacity = v.a > .012 ? 0 : v.l ? 1 : 0; };
  pinta();
  gsap.timeline({ onUpdate: pinta, scrollTrigger: { trigger: escena, start: 'top top', end: '+=170%', pin: true, scrub: .5, onRefresh: pinta } }).to(v, { l: .34, duration: .22, ease: 'power2.out' }).to(v, { a: .13, l: .4, duration: .4, ease: 'power1.inOut' }, '+=.04').to(v, { a: .95, l: 2.6, duration: .7, ease: 'power2.in' }).to({}, { duration: .25 });
});

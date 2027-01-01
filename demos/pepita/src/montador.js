import { sabores, tamanos, euros, mete, saca, faltan, cambia, sorpresa, resumen, dias } from './caja.js';
import { calma, listo } from './nucleo/movimiento.js';
const $ = (s) => document.querySelector(s), $$ = (s) => [...document.querySelectorAll(s)];
const caja = $('.caja'), huecos = $$('.hueco'), tapa = $('.tapa'), urls = JSON.parse(caja.dataset.cookies), nombre = (id) => sabores.find((s) => s.id === id).nombre;
let c = Array(6).fill(null), pedido = [], gsap = null, cierre = 0, cerrada = false;
const falta = $('[data-falta]'), para = $('#para'), hecho = $('[data-hecho]');

function pinta(vacia = false) {
  const n = c.length, f = faltan(c); caja.classList.toggle('de4', n === 4);
  huecos.forEach((h, i) => { h.hidden = i >= n; const id = c[i] || ''; if (h.dataset.id !== id) { h.dataset.id = id; h.replaceChildren(); if (id) { const im = new Image(); im.src = urls[id]; im.alt = ''; h.style.setProperty('--g', (i * 77) % 360 + 'deg'); h.append(im); } } h.disabled = !id || cerrada; h.setAttribute('aria-label', id ? `Quitar ${nombre(id)} del hueco ${i + 1}` : `Hueco ${i + 1}, vacío`); });
  falta.textContent = f === n ? (vacia ? 'Caja nueva, lista para llenar.' : 'Toca una cookie y cae en la caja.') : f ? `${f === 1 ? 'Te falta' : 'Te faltan'} ${f} para cerrarla.` : 'Caja completa. Toca la tapa para abrirla.';
  for (const b of $$('[data-sabor]')) b.setAttribute('aria-disabled', String(!f)); $('[name=tam][value="' + n + '"]').checked = true; rotula();
}
function rotula() { const t = para.value.trim(); tapa.children[0].textContent = t ? '' : 'Hecha por ti en'; tapa.children[1].textContent = t || 'Pepita'; }
function cierra(si) {
  clearTimeout(cierre); if (si === cerrada) return; cerrada = si; tapa.tabIndex = si ? 0 : -1; tapa.style.pointerEvents = si ? 'auto' : 'none';
  if (gsap) { gsap.killTweensOf([tapa, caja]); if (si) { tapa.style.visibility = 'visible'; gsap.to(tapa, { rotationX: 0, duration: .75, ease: 'bounce.out', startAt: { rotationX: 96 }, onComplete: () => tapa.classList.add('cerrada') }); gsap.fromTo(caja, { y: 0 }, { y: 8, duration: .1, delay: .27, yoyo: true, repeat: 1 }); } else { tapa.classList.remove('cerrada'); gsap.to(tapa, { rotationX: 96, duration: .45, ease: 'power2.in', onComplete: () => { tapa.style.visibility = 'hidden'; } }); } }
  else tapa.classList.toggle('cerrada', si);
  pinta();
}
const quizaCierra = (ms) => { hecho.textContent = ''; clearTimeout(cierre); if (!faltan(c)) cierre = setTimeout(() => cierra(true), calma ? 0 : ms); };
// La cookie sale de la bandeja, hace un arco y cae en su hueco.
function vuela(id, i, espera = 0) {
  const o = $(`[data-sabor="${id}"] img`).getBoundingClientRect(), h = huecos[i], im = h.firstChild; if (!gsap || !im) return; const d = h.getBoundingClientRect(), lado = d.width * 1.16;
  const v = new Image(); v.src = urls[id]; v.alt = ''; v.className = 'vuela'; v.style.width = o.width + 'px'; document.body.append(v); im.style.opacity = 0;
  const giro = parseFloat(h.style.getPropertyValue('--g')), fx = d.left + d.width / 2 - o.width / 2, fy = d.top + d.height / 2 - o.width / 2;
  gsap.set(v, { x: o.left, y: o.top }); const t = gsap.timeline({ delay: espera, onComplete: () => { v.remove(); im.style.opacity = ''; } });
  t.to(v, { x: fx, duration: .62, ease: 'power1.inOut' }, 0).to(v, { y: Math.min(o.top, fy) - 90, duration: .3, ease: 'power2.out' }, 0).to(v, { y: fy, duration: .32, ease: 'power2.in' }, .3).to(v, { rotation: giro - 360 * (giro > 180 ? 0 : 1), duration: .62, ease: 'none' }, 0).to(v, { scale: lado / o.width * 1.18, duration: .3 }, 0).to(v, { scale: lado / o.width, duration: .32 }, .3).fromTo(caja, { y: 0 }, { y: 5, duration: .07, yoyo: true, repeat: 1 }, .61);
}
for (const b of $$('[data-sabor]')) b.addEventListener('click', () => { if (!faltan(c)) { falta.textContent = 'La caja ya está llena. Quita una o añádela al pedido.'; return; } const i = c.indexOf(null); c = mete(c, b.dataset.sabor); hecho.textContent = ''; pinta(); vuela(b.dataset.sabor, i); quizaCierra(850); });
huecos.forEach((h, i) => h.addEventListener('click', () => { if (!c[i]) return; clearTimeout(cierre); c = saca(c, i); pinta(); $('[data-sabor]').focus({ preventScroll: true }); }));
tapa.addEventListener('click', () => { cierra(false); huecos[0].focus({ preventScroll: true }); });
for (const r of $$('[name=tam]')) r.addEventListener('change', () => { cierra(false); c = cambia(c, +r.value); pinta(); quizaCierra(700); });
$('[data-sorpresa]').addEventListener('click', () => { if (cerrada) cierra(false); const antes = faltan(c) ? c : c.map(() => null); c = sorpresa(antes); pinta(); let k = 0; c.forEach((id, i) => { if (!antes[i]) vuela(id, i, k++ * .09); }); quizaCierra(900 + k * 90); });
para.addEventListener('input', rotula);

/* ---------- Pedido ---------- */
$('[data-anade]').addEventListener('click', () => {
  const f = faltan(c); if (f) { hecho.textContent = `Antes, llena la caja: ${f === 1 ? 'falta 1 cookie' : `faltan ${f} cookies`}.`; return; }
  pedido.push({ n: c.length, que: resumen(c), para: para.value.trim(), precio: tamanos[c.length] }); lista(); hecho.innerHTML = 'Añadida. Monta otra o <a href="#pide">termina el encargo</a>.'; para.value = ''; cierra(false); c = Array(c.length).fill(null); pinta(true);
});
function lista() {
  const u = $('.pedido'); u.replaceChildren(...pedido.map((p, i) => { const li = document.createElement('li'); for (const [t, x] of [['b', `Caja de ${p.n}`], ['span', euros(p.precio)], ['span', p.que + (p.para ? `. En la tapa: ${p.para}` : '')]]) { const e = document.createElement(t); e.textContent = x; li.append(e); } li.lastChild.style.gridColumn = '1 / -1'; const b = document.createElement('button'); b.type = 'button'; b.textContent = 'Quitar esta caja'; b.addEventListener('click', () => { pedido.splice(i, 1); lista(); ($('.pedido button') || $('#pedir').elements.dia).focus(); }); li.append(b); return li; }));
  const t = pedido.reduce((s, p) => s + p.precio, 0), li = document.createElement('li'); if (pedido.length) { li.className = 't'; li.innerHTML = `<span>Total</span><span>${euros(t)}</span>`; } else { li.className = 'nada'; li.innerHTML = 'Todavía no hay ninguna caja. <a href="#caja">Monta la primera</a>.'; } u.append(li);
  $('[data-extra]').value = pedido.length ? pedido.map((p) => `Caja de ${p.n} (${p.que})${p.para ? `, tapa: ${p.para}` : ''}`).join('; ') + `. ${euros(t)}` : '';
}
const f = $('#pedir'); f.elements.dia.replaceChildren(new Option('Elige un día', ''), ...dias(JSON.parse($('[data-horario]').dataset.horario)).map((d) => new Option(d.nombre)));
f.comprueba = () => pedido.length ? {} : { dia: 'Antes, monta una caja y añádela al pedido.' };
pinta();

/* ---------- Cookies que ruedan con el scroll ---------- */
listo.then((m) => {
  if (!m || calma) return; gsap = m.gsap; if (!cerrada) gsap.set(tapa, { rotationX: 96 });
  $$('.fila').forEach((fila) => { const r = fila.querySelector('.rod'), im = r.firstElementChild, lejos = () => innerWidth - r.offsetLeft + 20;
    gsap.timeline({ scrollTrigger: { trigger: fila, start: 'top bottom', end: 'center 58%', scrub: .6, invalidateOnRefresh: true } }).fromTo(r, { x: lejos }, { x: 0, ease: 'power1.out' }, 0).fromTo(im, { rotation: () => lejos() / (r.offsetWidth * .405) * 57.3 }, { rotation: 0, ease: 'power1.out' }, 0); });
});

import { platos, menu } from './carta.js';
import { cambia, euros, palotes, resumen, total, unidades } from './comanda.js';
import { tramosDe, enZona } from './nucleo/horario.js';
import { calma } from './nucleo/movimiento.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const guarda = { lee() { try { return JSON.parse(localStorage.getItem('quisquilla')) || {}; } catch { return {}; } }, pon(c) { try { localStorage.setItem('quisquilla', JSON.stringify(c)); } catch { /* sin memoria, sigue funcionando */ } } };
let comanda = Object.fromEntries(Object.entries(guarda.lee()).filter(([id, n]) => platos.some((p) => p.id === id) && n > 0 && n <= 20));

/* ---------- Comanda ---------- */
const lista = $('.comanda ol'), suma = $('.comanda .suma'), vacia = $('.comanda .vacia'), borra = $('.comanda .borra'), estado = $('.comanda [role=status]'), barra = $('.barra');
const trazo = (n) => { const p = palotes(n); return `<svg viewBox="0 0 ${p.ancho} 33" width="${p.ancho}" height="33" aria-hidden="true"><path class="palo" d="${p.d}"/></svg>`; };
function pinta(nueva) {
  lista.innerHTML = Object.entries(comanda).map(([id, n]) => { const p = platos.find((q) => q.id === id); return `<li class="${id === nueva ? 'nueva' : ''}"><span>${p.corto}</span><span><span class="oculto">${n}</span>${trazo(n)}</span><b>${euros(p.precio * n)}</b></li>`; }).join('');
  const n = unidades(comanda);
  vacia.hidden = n > 0; suma.hidden = borra.hidden = barra.hidden = n === 0; $('b', suma).textContent = euros(total(comanda, platos));
  $('span', barra).textContent = `${n} ${n === 1 ? 'plato' : 'platos'}, ${euros(total(comanda, platos))}`;
  for (const caja of $$('[data-pon]')) {
    const id = caja.dataset.pon, k = comanda[id] || 0, p = platos.find((q) => q.id === id);
    const foco = caja.contains(document.activeElement) ? document.activeElement.className : '';
    caja.innerHTML = `<button type="button" class="mas" data-suma="${id}" aria-label="Apuntar ${k ? 'otra de ' : ''}${p.nombre}">${k ? 'Otra' : 'Apuntar'}</button>${k ? `<button type="button" class="menos" data-resta="${id}" aria-label="Quitar ${p.nombre}">−</button>${trazo(k)}` : ''}`;
    if (foco) ($('.' + foco, caja) || $('.mas', caja)).focus();
  }
  const r = resumen(comanda, platos);
  $('.lleva').textContent = r ? `Apuntado: ${r}.` : 'Si ya has pedido arriba, la comanda va con la reserva.';
  $('[data-extra]').value = r;
  guarda.pon(comanda);
}
function mueve(id, d) {
  const antes = comanda[id] || 0; comanda = cambia(comanda, id, d); pinta(d > 0 && !antes ? id : null);
  estado.textContent = `${platos.find((p) => p.id === id).nombre}: ${comanda[id] || 0}. Total ${euros(total(comanda, platos))}.`;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-suma],[data-resta]'); if (!b || b.dataset.arrastrado) return;
  mueve(b.dataset.suma || b.dataset.resta, b.dataset.suma ? 1 : -1);
  if (b.classList.contains('plato')) { b.classList.remove('cae'); void b.offsetWidth; b.classList.add('cae'); }
});
borra.addEventListener('click', () => { comanda = {}; pinta(); estado.textContent = 'Comanda vacía.'; $('#t-comanda').tabIndex = -1; $('#t-comanda').focus(); });
pinta();

/* ---------- Platos que se mueven por la mesa ---------- */
const mesa = $('.mesa');
for (const p of $$('.plato', mesa)) {
  let x = 0, y = 0, s = null, giro = 0;
  const pon = () => { p.style.setProperty('--dx', x + 'px'); p.style.setProperty('--dy', y + 'px'); p.style.setProperty('--giro', giro + 'deg'); };
  p.addEventListener('pointerdown', (e) => { if (e.button) return; s = { px: e.clientX, py: e.clientY, x, y, ult: e.clientX }; delete p.dataset.arrastrado; p.setPointerCapture(e.pointerId); });
  p.addEventListener('pointermove', (e) => {
    if (!s) return; const dx = e.clientX - s.px, dy = e.clientY - s.py;
    if (!p.dataset.arrastrado && Math.hypot(dx, dy) < 7) return;
    p.dataset.arrastrado = '1'; p.style.zIndex = 5; x = s.x + dx; y = s.y + dy; giro += (e.clientX - s.ult) * .12; s.ult = e.clientX; pon();
  });
  const suelta = () => { if (!s) return; s = null; p.style.zIndex = ''; if (p.dataset.arrastrado && /cana|vermu/.test(p.dataset.suma)) cerco(p); setTimeout(() => delete p.dataset.arrastrado, 0); };
  p.addEventListener('pointerup', suelta); p.addEventListener('pointercancel', suelta);
}
function cerco(p) { // los vasos dejan marca donde estuvieron
  const r = p.getBoundingClientRect(), m = mesa.getBoundingClientRect(), c = document.createElement('div');
  c.className = 'cerco'; c.style.left = r.left - m.left + r.width * .47 + 'px'; c.style.top = r.top - m.top + r.height * .55 + 'px'; c.style.rotate = Math.random() * 360 + 'deg'; c.style.width = r.width * .62 + 'px';
  mesa.prepend(c); const t = $$('.cerco', mesa); if (t.length > 6) t.at(-1).remove();
}

/* ---------- El boli escribe el titular ---------- */
const boli = $('.boli'), letras = $$('.mesa h1 i');
const sitio = (el, f = 1) => { const r = el.getBoundingClientRect(), m = mesa.getBoundingClientRect(); return [r.left - m.left + r.width * f, r.top - m.top + r.height * .5]; };
const punta = ([x, y]) => `translate(${x - boli.offsetWidth * .8}px, ${y - boli.offsetHeight * .32}px)`;
const reposo = () => { const [x, y] = sitio(letras.at(-1), 1.25); return punta([x, y + boli.offsetHeight * .12]) + ' rotate(18deg)'; };
document.fonts.ready.then(() => {
  if (calma) { boli.style.transform = reposo(); return; }
  const inicio = 350, paso = 130, ya = document.timeline.currentTime, cuadros = [];
  letras.forEach((l, i) => { const [x, y] = sitio(l, .15), [x2] = sitio(l, .9), h = l.getBoundingClientRect().height; cuadros.push({ transform: punta([x, y + h * .14]) + ' rotate(8deg)', offset: i / letras.length }, { transform: punta([x2, y - h * .1]) + ' rotate(-2deg)', offset: (i + .6) / letras.length }); });
  cuadros.push({ transform: reposo(), offset: 1 });
  const a = boli.animate(cuadros, { duration: letras.length * paso + 300, delay: inicio, fill: 'both', easing: 'linear' });
  a.startTime = Math.min(ya, a.startTime ?? ya); a.finished.then(() => { a.cancel(); boli.style.transform = reposo(); });
});
addEventListener('resize', () => { boli.style.transform = reposo(); });

/* ---------- Menú del día ---------- */
const hoy = ((new Date(enZona(new Date(), 'Europe/Madrid').iso + 'T12:00Z').getUTCDay() + 6) % 7) + 1;
const ver = (d) => { for (const b of $$('[data-dia]')) b.setAttribute('aria-pressed', String(b.dataset.dia === String(d))); for (const p of $$('[data-panel]')) p.hidden = p.dataset.panel !== String(d); };
ver(menu.dias[hoy] ? hoy : Object.keys(menu.dias)[0]);
$('.dias').addEventListener('click', (e) => { const b = e.target.closest('[data-dia]'); if (b) ver(b.dataset.dia); });

/* ---------- Reserva: solo días y horas en los que abren ---------- */
const f = $('#reservar'), horario = JSON.parse($('[data-horario]').dataset.horario), dia = f.elements.fecha, hora = f.elements.hora, todas = [...hora.options].slice(1).map((o) => o.value);
const aMin = (h) => { const [a, b] = h.split(':'); return a * 60 + +b; };
dia.min = enZona(new Date(), horario.zona).iso;
const libres = (iso) => { const a = enZona(new Date(), horario.zona); return todas.filter((h) => tramosDe(horario, iso).some((t) => aMin(h) >= t.abre && aMin(h) <= t.cierra - 60) && !(iso === a.iso && aMin(h) < a.minutos + 30)); };
dia.addEventListener('change', () => { const antes = hora.value, l = dia.value ? libres(dia.value) : todas; hora.replaceChildren(new Option(l.length ? 'Elige una opción' : 'Ese día no hay hueco', ''), ...l.map((h) => new Option(h))); if (l.includes(antes)) hora.value = antes; });
f.comprueba = (v) => {
  if (!v.fecha) return {};
  if (v.fecha < dia.min) return { fecha: 'Ese día ya ha pasado.' };
  if (!tramosDe(horario, v.fecha).length) return { fecha: 'Ese día cerramos. Prueba con otro.' };
  return libres(v.fecha).length ? {} : { fecha: 'Ya no quedan horas para hoy. Prueba con otro día.' };
};

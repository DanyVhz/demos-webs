import { servicios } from './servicios.js';
import { puas, cabe, proximosDias, aHora } from './agenda.js';
import { calma, listo } from './nucleo/movimiento.js';

const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const raiz = $('.cita'), horario = JSON.parse(raiz.dataset.agenda), svg = $('.peine svg'), horas = $('.horas'), aviso = $('.listo p'), boton = $('.listo .boton'), peine = $('.peine');
const estrecho = matchMedia('(max-width: 760px)'), NS = 'http://www.w3.org/2000/svg';
const dias = proximosDias(horario); let dia = dias.find((d) => puas(horario, d.iso).filter((p) => p.libre).length > 4) || dias[0], serv = servicios[0], sel = null, mias = new Set(), v = [], P = [], g = {};

/* ---------- Opciones ---------- */
$('#op-dia div').innerHTML = dias.map((d) => `<label class="op"><input type="radio" name="dia" value="${d.iso}"${d === dia ? ' checked' : ''}><span>${d.dia.slice(0, 3)} ${d.num}</span></label>`).join('');
for (const l of $$('#op-dia .op')) l.firstChild.setAttribute('aria-label', dias.find((d) => d.iso === l.firstChild.value).texto);
raiz.addEventListener('change', (e) => {
  if (e.target.name === 'dia') { dia = dias.find((d) => d.iso === e.target.value); sel = null; monta(true); }
  if (e.target.name === 'servicio') { serv = servicios.find((s) => s.id === e.target.value); if (sel !== null && !cabe(v, sel, serv.tramos)) sel = null; marca(); }
  if (e.target.name === 'hora') { sel = Number(e.target.value); marca(); pulsa(sel, 2.2); }
});

/* ---------- Dibujo: en pantalla ancha las púas cuelgan; en móvil salen hacia la derecha ---------- */
const pua = (p) => { // base fija, punta desplazada por el muelle
  const { a, w, L, d } = p, r = w * .5, m = L * .55;
  const pt = (x, y) => estrecho.matches ? `${g.lomo + y} ${x}` : `${x} ${g.lomo + y}`;
  if (p.rota) { const k = L * p.k; return `M${pt(a, -6)}L${pt(a + w, -6)}L${pt(a + w, k * .8)}L${pt(a + w * .72, k * 1.06)}L${pt(a + w * .5, k * .82)}L${pt(a + w * .24, k)}L${pt(a, k * .72)}Z`; }
  return `M${pt(a, -6)}L${pt(a + w, -6)}Q${pt(a + w, m)} ${pt(a + w - r * .22 + d, L - r)}C${pt(a + w - r * .26 + d * 1.04, L)} ${pt(a + r * .26 + d * 1.04, L)} ${pt(a + r * .22 + d, L - r)}Q${pt(a, m)} ${pt(a, -6)}Z`;
};
function monta(cambio) {
  v = puas(horario, dia.iso).map((p) => mias.has(dia.iso + p.m) ? { ...p, libre: false } : p); const n = v.length; peine.style.setProperty('--n', n);
  const r = svg.getBoundingClientRect(), W = r.width, H = r.height, largo = estrecho.matches ? H : W;
  g = { lomo: estrecho.matches ? Math.min(64, W * .17) : H * .3, L: estrecho.matches ? W * .8 : H * .68 };
  const borde = estrecho.matches ? 20 : 26, paso = (largo - borde * 2) / n, w = Math.min(paso * (estrecho.matches ? .74 : .6), 52);
  peine.classList.toggle('apretado', !estrecho.matches && paso < 54); // jornadas largas: solo se rotulan las horas en punto
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.replaceChildren();
  const crea = (t, at) => { const e = document.createElementNS(NS, t); for (const k in at) e.setAttribute(k, at[k]); svg.append(e); return e; };
  P = v.map((x, i) => { const p = { a: borde + paso * i + (paso - w) / 2, w, L: g.L, d: 0, vel: 0, rota: !x.libre, k: .16 + ((i * 7) % 5) * .035 }; p.el = crea('path', { class: 'pua' + (p.rota ? ' rota' : '') }); return p; });
  if (estrecho.matches) crea('rect', { class: 'lomo', x: -20, y: 0, width: g.lomo + 20, height: H, rx: 14 }); else { crea('rect', { class: 'lomo', x: 0, y: 0, width: W, height: g.lomo, rx: 16 }); const t = crea('text', { class: 'grab', x: 30, y: g.lomo * .5 + 11 }); t.textContent = raiz.dataset.marca.toUpperCase(); }
  horas.innerHTML = v.map((x, i) => { const c = estrecho.matches ? `left:${g.lomo}px;top:${borde + paso * i}px;width:${g.L}px;height:${paso}px` : `left:${borde + paso * i}px;top:${g.lomo}px;width:${paso}px;height:${g.L}px`; return `<label style="${c}" data-i="${i}"${x.m % 60 ? ' data-media' : ''}><input type="radio" name="hora" value="${i}"><span>${x.hora}</span></label>`; }).join('');
  marca(); P.forEach((p) => p.el.setAttribute('d', pua(p)));
  if (cambio && !calma) P.forEach((p, i) => { p.vel = (i % 2 ? 1 : -1) * 5 - i * .1; }), despierta();
}
function marca() {
  $$('label', horas).forEach((l, i) => {
    const libre = v[i].libre, ok = libre && cabe(v, i, serv.tramos), mio = sel !== null && i >= sel && i < sel + serv.tramos, e = l.firstChild;
    e.disabled = !ok; e.checked = i === sel; l.className = !libre ? 'no' : mio ? 'sel' : ''; l.style.opacity = libre && !ok && !mio ? .6 : '';
    e.setAttribute('aria-label', `${v[i].hora}${!libre ? ', cogida' : !ok ? ', no cabe el servicio entero' : ''}`);
    P[i].el.classList.toggle('sel', mio); P[i].el.classList.toggle('otra', libre && !ok && !mio);
  });
  const t = sel === null ? '' : `${serv.nombre}, ${dia.texto} de ${v[sel].hora} a ${aHora(v[sel].m + serv.tramos * 30)}. ${serv.precio} €`;
  aviso.textContent = t || (serv.tramos > 1 ? 'Este servicio ocupa dos púas seguidas.' : 'Cada púa es media hora. Las rotas ya están cogidas.');
  boton.setAttribute('aria-disabled', String(!t));
  $('[data-tu]').textContent = t || 'Aún no has elegido hora.'; $('[data-cambia]').textContent = t ? 'Cambiar en el peine' : 'Elegir en el peine';
  $('[data-extra]').value = t;
}
boton.addEventListener('click', (e) => { if (sel === null) { e.preventDefault(); e.stopPropagation(); aviso.textContent = 'Elige primero una púa entera.'; if (!calma) P.forEach((p, i) => { p.vel += Math.sin(i) * 6; }), despierta(); } });
$('#pedir').comprueba = () => { if (sel !== null) return {}; $('[data-tu]').textContent = 'Te falta elegir hora en el peine.'; return { nombre: 'Antes de enviar, elige una hora en el peine.' }; };

// Cita pedida: sus púas se rompen y dejan de estar libres.
$('#pedir').addEventListener('enviado', () => { for (let k = 0; k < serv.tramos; k++) mias.add(dia.iso + v[sel + k].m); sel = null; monta(true); });

/* ---------- Muelles ---------- */
let vivo = false, gsap;
function paso() {
  let mueve = false;
  for (const p of P) { if (p.rota) continue; p.vel += -p.d * .11; p.vel *= .9; p.d += p.vel; if (Math.abs(p.d) + Math.abs(p.vel) > .05) { mueve = true; p.el.setAttribute('d', pua(p)); } else if (p.d) { p.d = p.vel = 0; p.el.setAttribute('d', pua(p)); } }
  if (!mueve) { vivo = false; gsap.ticker.remove(paso); }
}
const despierta = () => { if (!vivo && gsap) { vivo = true; gsap.ticker.add(paso); } };
const pulsa = (i, f) => { const p = P[i]; if (!p || p.rota) return; suena(i); if (calma) return; p.vel += f * (estrecho.matches ? 2 : 4); despierta(); };
let ant = null;
peine.addEventListener('pointermove', (e) => {
  const r = svg.getBoundingClientRect(), q = estrecho.matches ? e.clientY - r.top : e.clientX - r.left, otro = estrecho.matches ? e.clientX - r.left : e.clientY - r.top;
  if (otro < g.lomo || e.pointerType === 'touch') { ant = null; return; }
  if (ant !== null) P.forEach((p, i) => { const c = p.a + p.w / 2; if ((ant - c) * (q - c) < 0) pulsa(i, Math.max(-2.6, Math.min(2.6, (q - ant) * .12))); });
  ant = q;
});
peine.addEventListener('pointerleave', () => { ant = null; });

/* ---------- Un peine suena: cada púa, una nota ---------- */
let audio = null; const son = $('.son');
son.addEventListener('click', () => { const on = son.getAttribute('aria-pressed') !== 'true'; son.setAttribute('aria-pressed', String(on)); son.textContent = on ? 'Quitar el sonido' : 'Activar el sonido'; if (on) { audio ||= new AudioContext(); audio.resume(); [0, 4, 9].forEach((i, k) => setTimeout(() => suena(i), k * 110)); } });
function suena(i) {
  if (!audio || son.getAttribute('aria-pressed') !== 'true') return;
  const t = audio.currentTime, o = audio.createOscillator(), a = audio.createGain(), f = audio.createBiquadFilter(), esc = [0, 2, 4, 7, 9];
  o.type = 'triangle'; o.frequency.value = 330 * 2 ** ((esc[i % 5] + 12 * Math.floor(i / 5)) / 12 / 1.6); f.type = 'bandpass'; f.frequency.value = o.frequency.value * 2; f.Q.value = 1.2;
  a.gain.setValueAtTime(.0001, t); a.gain.exponentialRampToValueAtTime(.35, t + .004); a.gain.exponentialRampToValueAtTime(.0001, t + .22); o.connect(f).connect(a).connect(audio.destination); o.start(t); o.stop(t + .25);
}

monta(); let ancho = innerWidth; addEventListener('resize', () => { if (innerWidth !== ancho) { ancho = innerWidth; monta(); } });
listo.then((m) => {
  if (!m) return; gsap = m.gsap;
  P.forEach((p, i) => gsap.delayedCall(.1 + i * .028, () => { p.vel = 7; despierta(); })); // alguien pasa el dedo por el peine
  gsap.fromTo('.poste', { '--giro': '0px' }, { '--giro': '-737px', ease: 'none', scrollTrigger: { trigger: '.poste', scrub: .4, start: 'top bottom', end: 'bottom top' } });
});

// Agenda sin DOM. Aquí se decide qué púas están libres.
// Con estado 'real' no se inventa nada: solo salen rotas las horas apuntadas en `cogidas` (servicios.js).
import negocio from './negocio.js';
import { cogidas } from './servicios.js';
import { tramosDe, enZona, DIAS } from './nucleo/horario.js';
export const aHora = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const sumaDias = (iso, n) => new Date(Date.parse(iso + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);

// Huecos de ejemplo, siempre iguales para la misma fecha.
export function ocupadas(iso, real = negocio.estado === 'real') {
  if (real) return new Set((cogidas[iso] || []).map((h) => { const [a, b] = h.split(':'); return a * 60 + Number(b); }));
  let s = [...iso].reduce((a, c) => (a * 31 + c.charCodeAt(0)) >>> 0, 7);
  const r = () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296), v = new Set();
  for (let m = 600; m < 1200; m += 30) if (r() < 0.36) v.add(m);
  return v;
}
export function puas(horario, iso, ahora = new Date()) {
  const a = enZona(ahora, horario.zona), oc = ocupadas(iso), v = [];
  for (const t of tramosDe(horario, iso)) for (let m = t.abre; m < t.cierra; m += 30) if (iso > a.iso || (iso === a.iso && m >= a.minutos + 15)) v.push({ m, hora: aHora(m), libre: !oc.has(m) });
  return v;
}
// ¿Cabe un servicio de `n` tramos empezando en la púa i?
export const cabe = (v, i, n) => Array.from({ length: n }, (_, k) => v[i + k]).every((p, k) => p?.libre && p.m === v[i].m + 30 * k);
export function proximosDias(horario, cuantos = 6, ahora = new Date()) {
  const d = []; let iso = enZona(ahora, horario.zona).iso;
  for (let n = 0; n < 40 && d.length < cuantos; n++, iso = sumaDias(iso, 1)) {
    if (!puas(horario, iso, ahora).some((p) => p.libre)) continue;
    const dia = DIAS[(new Date(iso + 'T12:00Z').getUTCDay() + 6) % 7];
    d.push({ iso, dia, num: Number(iso.slice(8)), texto: `${dia} ${Number(iso.slice(8))}` });
  }
  return d;
}

// Panes, precios y horas a las que salen del horno. `id` es el nombre de la foto en src/img/ y `foto`, su descripción. Sin DOM, para poder probarlo.
import { tramosDe, enZona, DIAS } from './nucleo/horario.js';
export const panes = [
  { id: 'hogaza', foto: 'Hogaza con la corteza abierta y enharinada', nombre: 'Hogaza', texto: 'Trigo y masa madre. Corteza gruesa y miga abierta.', peso: '900 g', precio: 5.2, sale: ['8:00'], alergenos: 'gluten' },
  { id: 'barra', foto: 'Barra de pan rústica con espigas de trigo', nombre: 'Barra rústica', texto: 'Para hoy. Cruje al partirla y no llega a la noche.', peso: '350 g', precio: 1.6, sale: ['12:30', '18:00'], alergenos: 'gluten' },
  { id: 'avena', foto: 'Pan redondo cubierto de copos de avena', nombre: 'Pan de avena', texto: 'Integral, tierno y con copos tostados por fuera.', peso: '600 g', precio: 4.4, sale: ['11:00'], alergenos: 'gluten' },
  { id: 'cruasan', foto: 'Cruasán dorado con las capas de hojaldre marcadas', nombre: 'Cruasán', texto: 'De mantequilla, hojaldrado dos días antes.', peso: 'la unidad', precio: 2.1, sale: ['8:00', '10:00'], alergenos: 'gluten, lácteos y huevo' },
];
export const LIMITE = '19:00'; // hasta esta hora se encarga para mañana
const min = (h) => { const [a, b] = h.split(':'); return a * 60 + +b; };
const hora = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const sumaDias = (iso, n) => new Date(Date.parse(iso + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const abiertoA = (h, iso, m) => tramosDe(h, iso).some((t) => m >= t.abre && m < t.cierra);
export const textoDia = (iso) => `${DIAS[(new Date(iso + 'T12:00Z').getUTCDay() + 6) % 7]} ${Number(iso.slice(8))}`;

// Hornadas reales de un día: las de antes de abrir se venden al abrir; las de fuera de horario no existen.
export function hornadas(h, iso) {
  const t = tramosDe(h, iso); if (!t.length) return [];
  const g = new Map();
  for (const p of panes) for (const s of p.sale) { const m = Math.max(min(s), t[0].abre); if (abiertoA(h, iso, m)) { if (!g.has(m)) g.set(m, []); if (!g.get(m).includes(p)) g.get(m).push(p); } }
  return [...g].sort((a, b) => a[0] - b[0]).map(([m, l]) => ({ m, hora: hora(m), panes: l }));
}
export function proxima(h, ahora = new Date()) {
  const a = enZona(ahora, h.zona);
  for (let n = 0; n < 12; n++) { const d = sumaDias(a.iso, n), x = hornadas(h, d).find((q) => n > 0 || q.m > a.minutos); if (x) return { ...x, iso: d, cuando: n === 0 ? 'hoy' : n === 1 ? 'mañana' : 'el ' + textoDia(d) }; }
  return null;
}
export function diasDeEncargo(h, ahora = new Date(), cuantos = 5) {
  const a = enZona(ahora, h.zona), d = []; for (let n = a.minutos < min(LIMITE) ? 1 : 2; n < 30 && d.length < cuantos; n++) { const i = sumaDias(a.iso, n); if (tramosDe(h, i).length) d.push(i); } return d;
}
// Se recoge cuando ya ha salido todo lo encargado.
export function horasDeRecogida(h, iso, cesta) {
  const salidas = hornadas(h, iso); let desde = 0;
  for (const id of Object.keys(cesta)) { const s = salidas.find((x) => x.panes.some((p) => p.id === id)); if (!s) return []; desde = Math.max(desde, s.m); }
  return tramosDe(h, iso).flatMap((t) => { const v = []; for (let m = Math.ceil(Math.max(t.abre, desde) / 30) * 30; m <= t.cierra - 30; m += 30) v.push(hora(m)); return v; });
}
export const euros = (n) => n.toFixed(2).replace('.', ',') + ' €';
export const limpia = (c) => Object.fromEntries(Object.entries(c || {}).filter(([id, n]) => panes.some((p) => p.id === id) && Number.isInteger(n) && n > 0 && n <= 20));
export const total = (c) => Object.entries(c).reduce((s, [id, n]) => s + Math.round(panes.find((p) => p.id === id).precio * 100) * n, 0) / 100;

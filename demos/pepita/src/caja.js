// Sabores, tamaños y cuentas de la caja. Sin DOM, para poder probarlo.
import { tramosDe, enZona, DIAS } from './nucleo/horario.js';
export const sabores = [
  { id: 'clasica', nombre: 'Clásica', texto: 'Masa de mantequilla tostada y chocolate negro en trozos grandes.', tiene: 'Gluten, leche, huevo y soja', fondo: '#ffd98a' },
  { id: 'doble', nombre: 'Doble choco', texto: 'Cacao en la masa y chocolate con leche por encima.', tiene: 'Gluten, leche, huevo y soja', fondo: '#f2a7c3' },
  { id: 'pistacho', nombre: 'Pistacho', texto: 'Pasta de pistacho, pistacho entero y chocolate blanco.', tiene: 'Gluten, leche, huevo, soja y frutos de cáscara', fondo: '#f6e5ff' },
  { id: 'velvet', nombre: 'Red velvet', texto: 'Cacao suave, un punto ácido y chocolate blanco.', tiene: 'Gluten, leche, huevo y soja', fondo: '#bfe3d0' },
  { id: 'limon', nombre: 'Limón', texto: 'Ralladura en la masa y glaseado que cruje al morder.', tiene: 'Gluten, leche y huevo', fondo: '#9cc7f5' },
  { id: 'caramelo', nombre: 'Caramelo', texto: 'Caramelo hecho en casa, con sal, y daditos de toffee.', tiene: 'Gluten, leche y huevo', fondo: '#ffc2a1' },
];
export const tamanos = { 4: 13, 6: 18 };
export const euros = (n) => n.toFixed(2).replace('.', ',') + ' €';
const nom = (id) => sabores.find((s) => s.id === id).nombre;
export const mete = (caja, id) => { const i = caja.indexOf(null); return i < 0 ? caja : caja.with(i, id); };
export const saca = (caja, i) => caja.with(i, null);
export const faltan = (caja) => caja.filter((x) => !x).length;
export const cambia = (caja, n) => { const d = caja.filter(Boolean).slice(0, n); return [...d, ...Array(n - d.length).fill(null)]; };
export const sorpresa = (caja, azar = Math.random) => { const r = [...caja]; for (let i = 0; i < r.length; i++) if (!r[i]) { const libres = sabores.filter((s) => !r.includes(s.id)), de = libres.length ? libres : sabores; r[i] = de[Math.floor(azar() * de.length)].id; } return r; };
export function resumen(caja) { const n = {}; for (const id of caja) if (id) n[id] = (n[id] || 0) + 1; return Object.entries(n).map(([id, c]) => `${c} ${nom(id)}`).join(', '); }
// Lo guardado en el navegador se revisa: tamaños, sabores y largo de la dedicatoria.
const vale = (c, hueco) => Array.isArray(c) && c.length in tamanos && c.every((id) => (hueco && id === null) || sabores.some((s) => s.id === id));
export const limpia = (d) => d && ({ caja: vale(d.caja, true) ? d.caja : Array(6).fill(null), para: String(d.para || '').slice(0, 28), pedido: (Array.isArray(d.pedido) ? d.pedido : []).filter((p) => vale(p?.caja)).slice(0, 20).map((p) => ({ caja: p.caja, para: String(p.para || '').slice(0, 28) })) });
export const total = (pedido) => pedido.reduce((s, p) => s + tamanos[p.caja.length], 0);
// Se hornea para el día siguiente. Después de las 18:00, para el otro.
export function dias(h, ahora = new Date(), cuantos = 8) {
  const a = enZona(ahora, h.zona), r = [];
  for (let n = a.minutos < 18 * 60 ? 1 : 2; r.length < cuantos && n < 40; n++) {
    const d = new Date(Date.parse(a.iso + 'T12:00:00Z') + n * 864e5), iso = d.toISOString().slice(0, 10), t = tramosDe(h, iso); if (!t.length) continue;
    const p = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`, dia = DIAS[(d.getUTCDay() + 6) % 7];
    r.push({ iso, nombre: `${dia[0].toUpperCase() + dia.slice(1)} ${d.getUTCDate()}, de ${p(t[0].abre)} a ${p(t.at(-1).cierra)}` });
  }
  return r;
}

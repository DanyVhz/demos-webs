// Cafés según la leche que lleven. Sin DOM, para poder probarlo.
import { tramosDe, enZona, DIAS } from './nucleo/horario.js';
export const cafes = [
  { id: 'solo', nombre: 'Solo', un: 'un café solo', leche: 0, precio: 1.5, texto: 'Corto y con toda la crema.' },
  { id: 'cortado', nombre: 'Cortado', un: 'un cortado', leche: 26, precio: 1.6, texto: 'Un chorrito que lo suaviza.' },
  { id: 'con-leche', nombre: 'Con leche', un: 'un café con leche', leche: 56, precio: 1.9, texto: 'Mitad y mitad, el de por la mañana.' },
  { id: 'manchado', nombre: 'Manchado', un: 'un manchado', leche: 84, precio: 1.9, texto: 'Leche con una sombra de café.' },
];
export const leches = [{ nombre: 'Entera', mas: 0 }, { nombre: 'Sin lactosa', mas: 0 }, { nombre: 'De avena', mas: 0.4 }];
export const moliendas = ['En grano', 'Para italiana', 'Para filtro', 'Para espresso'];
export const bolsa = { nombre: 'Bolsa de 250 g', precio: 11.5 };
export const cafeDe = (l) => cafes.reduce((a, b) => (Math.abs(b.leche - l) < Math.abs(a.leche - l) ? b : a));
export const precioDe = (l, tipo) => { const c = cafeDe(l); return Math.round((c.precio + (c.leche ? leches.find((x) => x.nombre === tipo).mas : 0)) * 100) / 100; };
// Cada línea del pedido es una clave: 'cafe|cortado|De avena' o 'bolsa|En grano'. El precio se calcula siempre aquí.
export function linea(k) {
  const [tipo, a, b] = k.split('|');
  if (tipo === 'bolsa') return moliendas.includes(a) ? { nombre: `${bolsa.nombre}, ${a.toLowerCase()}`, precio: bolsa.precio } : null;
  const c = tipo === 'cafe' && cafes.find((x) => x.id === a); if (!c || (c.leche ? !leches.some((l) => l.nombre === b) : b)) return null;
  return { nombre: c.leche ? `${c.nombre}, leche ${b.toLowerCase()}` : c.nombre, precio: precioDe(c.leche, c.leche ? b : 'Entera') };
}
export const limpia = (p) => Object.fromEntries(Object.entries(p || {}).filter(([k, n]) => linea(k) && Number.isInteger(n) && n > 0 && n <= 20));
export const euros = (n) => n.toFixed(2).replace('.', ',') + ' €';
export const suma = (p) => Object.entries(p).reduce((s, [k, n]) => s + Math.round(linea(k).precio * 100) * n, 0) / 100;
const hora = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
const sumaDias = (iso, n) => new Date(Date.parse(iso + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
// Cada diez minutos desde dentro de diez, hasta un cuarto de hora antes de cerrar. Si hoy no queda hueco, el siguiente día abierto.
export function recogida(h, ahora = new Date()) {
  const a = enZona(ahora, h.zona);
  for (let n = 0; n < 10; n++) {
    const iso = sumaDias(a.iso, n), v = tramosDe(h, iso).flatMap((t) => { const r = []; for (let m = Math.ceil(Math.max(t.abre, n ? 0 : a.minutos + 10) / 10) * 10; m <= t.cierra - 15; m += 10) r.push(hora(m)); return r; });
    if (v.length) return { cuando: n === 0 ? 'hoy' : n === 1 ? 'mañana' : 'el ' + DIAS[(new Date(iso + 'T12:00Z').getUTCDay() + 6) % 7], horas: v };
  }
  return { cuando: '', horas: [] };
}

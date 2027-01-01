// Cuentas de la tienda, en céntimos para que no bailen los decimales. Sin DOM, para poder probarlo.
export const TOPE = 20;
export const clave = (id, opcion = '') => id + '|' + opcion;
export const euros = (n) => n.toFixed(2).replace('.', ',').replace(/\B(?=(\d{3})+(?!\d))/g, '.') + ' €';
const parte = (k) => { const i = k.indexOf('|'); return [k.slice(0, i), k.slice(i + 1)]; };
export function producto(tienda, k) {
  const [id, op] = parte(k), p = tienda.productos.find((x) => x.id === id);
  return p && (p.opciones ? p.opciones.valores.includes(op) : !op) ? { ...p, opcion: op, nombre: op ? `${p.nombre}, ${op.toLowerCase()}` : p.nombre } : null;
}
// Unidades que aún caben de un producto, sumando todas sus opciones.
export function caben(tienda, cesta, id) {
  const p = tienda.productos.find((x) => x.id === id), hay = Object.entries(cesta).reduce((s, [k, n]) => s + (parte(k)[0] === id ? n : 0), 0);
  return Math.max(0, Math.min(TOPE, p?.quedan ?? TOPE) - hay);
}
export function cambia(tienda, cesta, k, d) {
  if (!producto(tienda, k)) return cesta;
  const n = Math.max(0, (cesta[k] || 0) + Math.min(d, caben(tienda, cesta, parte(k)[0]))), r = { ...cesta, [k]: n }; if (!n) delete r[k]; return r;
}
// Lo guardado en el navegador puede traer productos que ya no existen o más unidades de las que quedan.
export const limpia = (tienda, c) => Object.entries(c || {}).reduce((r, [k, n]) => (Number.isInteger(n) && n > 0 ? cambia(tienda, r, k, n) : r), {});
// Formas de pago que valen para esa entrega. { texto, solo: 'recogida' | 'envio' } limita una forma a esa entrega.
export const pagos = (tienda, conEnvio) => (tienda.pago || []).map((p) => (typeof p === 'string' ? { texto: p } : p)).filter((p) => !p.solo || p.solo === (conEnvio ? 'envio' : 'recogida')).map((p) => p.texto);
export const unidades = (c) => Object.values(c).reduce((a, b) => a + b, 0);
export function calcula(tienda, cesta, conEnvio = false) {
  const lineas = Object.entries(cesta).map(([k, n]) => { const p = producto(tienda, k); return { k, n, nombre: p.nombre, importe: Math.round(p.precio * 100) * n }; });
  const sub = lineas.reduce((s, l) => s + l.importe, 0), e = tienda.entrega?.envio, gratis = e?.gratisDesde && sub >= e.gratisDesde * 100;
  const envio = conEnvio && e && sub && !gratis ? Math.round(e.precio * 100) : 0;
  return { lineas: lineas.map((l) => ({ ...l, importe: l.importe / 100 })), subtotal: sub / 100, envio: envio / 100, total: (sub + envio) / 100, faltaMinimo: Math.max(0, Math.round((tienda.minimo || 0) * 100) - sub) / 100 };
}
export const resumen = (r, conEnvio) => [...r.lineas.map((l) => `${l.n} × ${l.nombre}: ${euros(l.importe)}`), ...(conEnvio ? [`Envío: ${r.envio ? euros(r.envio) : 'gratis'}`] : []), `Total: ${euros(r.total)}`].join('\n');

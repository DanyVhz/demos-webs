// Estado de la comanda. Sin DOM, para poder probarlo.
export const euros = (n) => n.toLocaleString('es-ES', { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }) + ' €';
export const total = (c, platos) => Object.entries(c).reduce((s, [id, n]) => s + Math.round((platos.find((p) => p.id === id)?.precio || 0) * 100) * n, 0) / 100;
export const unidades = (c) => Object.values(c).reduce((a, b) => a + b, 0);
export const cambia = (c, id, d) => { const n = Math.max(0, Math.min(20, (c[id] || 0) + d)), r = { ...c, [id]: n }; if (!n) delete r[id]; return r; };
export const resumen = (c, platos) => Object.entries(c).map(([id, n]) => `${n} ${platos.find((p) => p.id === id)?.nombre}`).join(', ');
// Palotes: |||| y el quinto cruza a los otros cuatro.
export function palotes(n) {
  let d = '', x = 4;
  for (let i = 1; i <= n; i++) {
    const j = ((i * 37) % 5) - 2;
    if (i % 5 === 0) { d += `M${x - 34} ${25 + j}L${x - 2} ${7 - j}`; x += 8; } else { d += `M${x + j * .5} ${4 + j}L${x - 1} ${29 + j}`; x += 8; }
  }
  return { d, ancho: x + 2 };
}

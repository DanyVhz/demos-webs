// Lógica del formulario sin DOM: se puede probar sola.
export const telefonoValido = (v) => { const n = v.replace(/[\s().-]/g, ''); return /^(\+|00)?\d{9,15}$/.test(n); };
export const correoValido = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim());

export function error(campo, valor) {
  const v = String(valor ?? '').trim();
  if (!v) return campo.obligatorio ? (campo.falta || (campo.tipo === 'select' ? 'Elige una opción.' : 'Rellena este dato.')) : '';
  if (campo.tipo === 'tel' && !telefonoValido(v)) return 'Revisa el teléfono: faltan o sobran cifras.';
  if (campo.tipo === 'email' && !correoValido(v)) return 'Revisa el correo: debe parecerse a nombre@dominio.com.';
  return '';
}

export function redacta(asunto, pares) {
  return [asunto, ...pares.filter(([, v]) => String(v ?? '').trim()).map(([k, v]) => { const t = String(v).trim(); return t.includes('\n') ? `${k}:\n${t}` : `${k}: ${t}`; })].join('\n');
}
export const enlaceWhatsapp = (numero, texto) => `https://wa.me/${String(numero).replace(/\D/g, '')}?text=${encodeURIComponent(texto)}`;

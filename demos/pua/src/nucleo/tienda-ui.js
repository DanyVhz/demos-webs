import { memoria, barraPedido } from './cesta.js';
import { clave, cambia, caben, calcula, euros, limpia, pagos, resumen, unidades } from './tienda.js';
for (const s of document.querySelectorAll('[data-tienda]')) {
  const t = JSON.parse(s.dataset.tienda), $ = (q) => s.querySelector(q), f = $('form'), lista = $('.cesta'), mem = memoria('cesta:' + location.pathname, (c) => limpia(t, c)), barra = barraPedido($('#pedido'));
  let cesta = mem.lee() || {};
  const entrega = f.elements.entrega, conEnvio = () => !!t.entrega?.envio && (!entrega || entrega.value === t.entrega.envio.texto);
  const boton = (texto, rotulo, d, k) => { const b = document.createElement('button'); Object.assign(b, { type: 'button', textContent: texto }); b.setAttribute('aria-label', rotulo); b.dataset.d = d; b.dataset.k = k; return b; };
  const fila = (clase, ...x) => { const li = document.createElement('li'); li.className = clase; li.append(...x.map((y) => typeof y === 'string' ? Object.assign(document.createElement('span'), { textContent: y }) : y)); return li; };
  function pinta() {
    const env = conEnvio(), r = calcula(t, cesta, env), hay = r.lineas.length > 0;
    lista.replaceChildren(...(hay ? [...r.lineas.map((l) => { const c = document.createElement('div'); const mas = boton('+', `Otra unidad de ${l.nombre}`, 1, l.k); mas.disabled = !caben(t, cesta, l.k.split('|')[0]); c.append(boton('−', `Quitar una unidad de ${l.nombre}`, -1, l.k), Object.assign(document.createElement('span'), { textContent: l.n }), mas); return fila('linea', l.nombre, c, euros(l.importe)); }),
      ...(env ? [fila('envio', 'Envío', r.envio ? euros(r.envio) : 'Gratis')] : []), fila('total', 'Total', euros(r.total))] : [fila('', 'Todavía está vacío.')]));
    for (const c of s.querySelectorAll('.envio:not(li)')) { c.hidden = !env; if (!env) c.querySelector('input').value = ''; }
    const pago = f.elements.pago, pg = pagos(t, env), antes = pago?.value; if (pago && pago.options.length !== pg.length + 1 || pago && pg.some((x, i) => pago.options[i + 1].value !== x)) { pago.replaceChildren(new Option('Elige una opción', ''), ...pg.map((x) => new Option(x))); if (pg.includes(antes)) pago.value = antes; }
    for (const p of s.querySelectorAll('[data-producto]')) { const q = t.productos.find((x) => x.id === p.dataset.producto), b = p.querySelector('[data-mete]'); if (q.quedan !== 0) { b.disabled = !caben(t, cesta, q.id); b.textContent = b.disabled ? 'No quedan más' : 'Añadir'; } }
    f.querySelector('[data-extra]').value = hay ? resumen(r, env) : ''; barra(unidades(cesta), euros(r.subtotal)); mem.pon(cesta);
  }
  s.addEventListener('click', (e) => {
    const b = e.target.closest('[data-mete],[data-k]'); if (!b) return;
    if (b.dataset.k) { const { k, d } = b.dataset; cesta = cambia(t, cesta, k, Number(d)); pinta(); ([...lista.querySelectorAll('button')].find((x) => x.dataset.k === k && x.dataset.d === d && !x.disabled) || lista.querySelector('button') || $('[data-mete]')).focus({ preventScroll: true }); return; }
    const p = b.closest('[data-producto]'), k = clave(p.dataset.producto, p.querySelector('[data-opcion]')?.value); cesta = cambia(t, cesta, k, 1); pinta(); p.querySelector('[data-estado]').textContent = `En tu pedido: ${cesta[k]}`;
  });
  entrega?.addEventListener('change', pinta);
  f.comprueba = (v) => {
    const r = calcula(t, cesta); if (!r.lineas.length) return { general: { texto: 'Tu pedido está vacío.', enlace: '#tienda', rotulo: 'Ver productos' } };
    if (r.faltaMinimo) return { general: { texto: `El pedido mínimo es de ${euros(t.minimo)}. Te faltan ${euros(r.faltaMinimo)}.`, enlace: '#tienda', rotulo: 'Añadir algo más' } };
    return conEnvio() ? { ...(!v.direccion?.trim() && { direccion: 'Escribe la dirección de entrega.' }), ...(!v.cp?.trim() && { cp: 'Escribe el código postal y la ciudad.' }) } : {};
  };
  f.addEventListener('enviado', () => { cesta = {}; for (const e of s.querySelectorAll('[data-estado]')) e.textContent = ''; pinta(); });
  pinta();
}

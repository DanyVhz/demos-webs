// Lo que el visitante va eligiendo: se recuerda un día y se ve siempre, sin cookies ni servidores.
const caja = () => { try { return globalThis.localStorage || null; } catch { return null; } };

// valida(v) devuelve el dato limpio. Lo guardado puede ser de una versión anterior de la web.
export function memoria(clave, valida, { horas = 24, donde = caja(), ahora = Date.now } = {}) {
  return {
    lee() { try { const d = JSON.parse(donde.getItem(clave)); return d && ahora() - d.t < horas * 36e5 ? valida(d.v) ?? null : null; } catch { return null; } },
    pon(v) { try { donde.setItem(clave, JSON.stringify({ t: ahora(), v })); } catch { /* sin memoria, todo sigue funcionando */ } },
    borra() { try { donde.removeItem(clave); } catch { /* igual */ } },
  };
}

// Barra fija con lo que llevas. Se esconde al llegar al pedido. Actualiza también los [data-cuenta] del menú.
export function barraPedido(destino, { uno = 'producto', varios = 'productos', rotulo = 'Ver pedido' } = {}) {
  const a = document.createElement('a'), t = document.createElement('span'), b = document.createElement('b');
  a.className = 'barra-pedido'; a.href = '#' + destino.id; a.hidden = true; b.textContent = rotulo; a.append(t, b); document.body.append(a);
  let hay = 0, llega = false; const ver = () => { a.hidden = !hay || llega; document.body.classList.toggle('con-barra', !a.hidden); };
  new IntersectionObserver(([e]) => { llega = e.isIntersecting || e.boundingClientRect.top < 0; ver(); }).observe(destino);
  return (n, total) => {
    hay = n; t.textContent = `${n} ${n === 1 ? uno : varios}, ${total}`; ver();
    for (const c of document.querySelectorAll('[data-cuenta]')) c.textContent = n ? ` (${n})` : '';
  };
}

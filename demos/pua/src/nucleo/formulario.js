import { error, redacta, enlaceWhatsapp } from './mensaje.js';

for (const f of document.querySelectorAll('form[data-formulario]')) {
  const { destino, url, whatsapp, asunto, campos } = JSON.parse(f.dataset.formulario);
  const aviso = f.querySelector('[data-aviso]'), boton = f.querySelector('[type=submit]'), texto = boton.textContent;
  const inicio = Date.now();
  f.noValidate = true;

  const marca = (c, msg) => {
    const el = f.elements[c.id], p = document.getElementById(`${f.id}-${c.id}-error`);
    if (!el) return;
    p.textContent = msg; p.hidden = !msg;
    if (el.setAttribute) msg ? el.setAttribute('aria-invalid', 'true') : el.removeAttribute('aria-invalid');
  };
  const valor = (c) => c.tipo === 'casilla' ? (f.elements[c.id].checked ? 'sí' : '') : f.elements[c.id]?.value;
  // Se limpia al escribir, no al salir del campo: si no, el aviso desaparece justo al pulsar lo siguiente y mueve la página.
  for (const c of campos) f.elements[c.id]?.addEventListener?.('input', () => {
    if (f.elements[c.id].getAttribute('aria-invalid') && !error(c, valor(c))) marca(c, '');
  });

  const di = (msg, tipo) => { aviso.textContent = msg; aviso.dataset.tipo = tipo; aviso.hidden = false; };

  const enlazado = (msg, { href, rotulo, ...mas }) => { di(msg + ' ', 'mal'); const a = Object.assign(document.createElement('a'), { href, textContent: rotulo, ...mas }); aviso.append(a); return a; };
  // Al terminar, el formulario deja paso a un resumen de lo enviado.
  const recibo = (demo, pares) => {
    const caja = document.createElement('div'), n = (t, x, c) => Object.assign(document.createElement(t), { textContent: x, className: c || '' }), dl = document.createElement('dl');
    caja.className = 'recibo'; caja.tabIndex = -1; caja.setAttribute('role', 'status');
    for (const [k, v] of pares) if (String(v ?? '').trim()) { const d = document.createElement('div'); d.append(n('dt', k), n('dd', String(v).trim())); dl.append(d); }
    const b = n('button', 'Empezar otra vez', 'boton'); b.type = 'button';
    b.addEventListener('click', () => { caja.remove(); f.hidden = false; f.querySelector('input:not([type=hidden]),select,textarea').focus(); });
    caja.append(n('h3', demo ? 'Esto es lo que recibiría el negocio' : 'Recibido'), n('p', demo ? 'Es una demostración: no se ha enviado ni guardado nada.' : 'Te respondemos en cuanto podamos.'), dl, b);
    aviso.hidden = true; f.hidden = true; f.after(caja); caja.focus({ preventScroll: true }); caja.scrollIntoView({ block: 'nearest' });
  };

  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    let primero;
    // f.comprueba puede devolver { idCampo: 'mensaje' } para reglas propias (día cerrado, aforo…)
    // o { general: { texto, enlace, rotulo } } si falta algo que no está en el formulario.
    const propios = f.comprueba?.(Object.fromEntries(campos.map((c) => [c.id, valor(c)]))) || {};
    for (const c of campos) { const m = error(c, valor(c)) || propios[c.id] || ''; marca(c, m); if (m && !primero) primero = f.elements[c.id]; }
    if (propios.general) { const g = propios.general; enlazado(g.texto, { href: g.enlace, rotulo: g.rotulo }).focus(); return; }
    if (primero) { di('Falta algún dato. Lo tienes marcado en el formulario.', 'mal'); primero.focus(); return; }
    // Trampa para robots: un campo que nadie ve y un envío demasiado rápido.
    if (f.elements.web2?.value || Date.now() - inicio < 1500) { di('No se ha podido enviar. Espera un momento y prueba otra vez.', 'mal'); return; }

    const visibles = campos.filter((c) => c.tipo !== 'casilla');
    const extra = [...f.querySelectorAll('[data-extra]')].map((x) => [x.dataset.extra, x.value]);
    const fecha = (v) => new Date(v + 'T12:00').toLocaleDateString('es-ES', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
    const pares = [...visibles.map((c) => [c.etiqueta, c.tipo === 'date' && valor(c) ? fecha(valor(c)) : valor(c)]), ...extra];
    const cuerpo = redacta(asunto, pares);

    if (destino === 'demo') {
      f.reset(); recibo(true, pares);
      f.dispatchEvent(new CustomEvent('enviado', { bubbles: true, detail: { cuerpo, demo: true } })); return;
    }
    if (destino === 'whatsapp') {
      const enlace = enlaceWhatsapp(whatsapp, cuerpo);
      const v = window.open(enlace, '_blank', 'noopener');
      aviso.replaceChildren('Se abre WhatsApp con el mensaje escrito. Nos llega cuando pulses Enviar. ');
      const a = Object.assign(document.createElement('a'), { href: enlace, target: '_blank', rel: 'noopener', textContent: 'Abrir WhatsApp' });
      aviso.append(a); aviso.dataset.tipo = 'bien'; aviso.hidden = false;
      return;
    }
    boton.disabled = true; boton.textContent = 'Enviando…';
    try {
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ asunto, ...Object.fromEntries(pares) }) });
      if (!r.ok) throw new Error(r.status);
      f.reset(); recibo(false, pares);
      f.dispatchEvent(new CustomEvent('enviado', { bubbles: true, detail: { cuerpo } }));
    } catch {
      di('No se ha enviado. Comprueba tu conexión y vuelve a intentarlo, o llámanos.', 'mal');
    } finally { boton.disabled = false; boton.textContent = texto; }
  });
}

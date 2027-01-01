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

  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    let primero;
    // f.comprueba puede devolver { idCampo: 'mensaje' } para reglas propias (día cerrado, aforo…).
    const propios = f.comprueba?.(Object.fromEntries(campos.map((c) => [c.id, valor(c)]))) || {};
    for (const c of campos) { const m = error(c, valor(c)) || propios[c.id] || ''; marca(c, m); if (m && !primero) primero = f.elements[c.id]; }
    if (primero) { di('Falta algún dato. Lo tienes marcado en el formulario.', 'mal'); primero.focus(); return; }
    // Trampa para robots: un campo que nadie ve y un envío demasiado rápido.
    if (f.elements.web2?.value || Date.now() - inicio < 1500) { di('No se ha podido enviar. Espera un momento y prueba otra vez.', 'mal'); return; }

    const visibles = campos.filter((c) => c.tipo !== 'casilla');
    const extra = [...f.querySelectorAll('[data-extra]')].map((x) => [x.dataset.extra, x.value]);
    const pares = [...visibles.map((c) => [c.etiqueta, valor(c)]), ...extra];
    const cuerpo = redacta(asunto, pares);

    if (destino === 'demo') {
      di('Así quedaría tu mensaje. Esto es una demostración y no se ha enviado nada.', 'bien');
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
      f.reset(); di('Recibido. Te respondemos en cuanto podamos.', 'bien');
      f.dispatchEvent(new CustomEvent('enviado', { bubbles: true, detail: { cuerpo } }));
    } catch {
      di('No se ha enviado. Comprueba tu conexión y vuelve a intentarlo, o llámanos.', 'mal');
    } finally { boton.disabled = false; boton.textContent = texto; }
  });
}

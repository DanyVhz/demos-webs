// Repasa dist/ antes de publicar. Termina con error si algo impide entregar la web.
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import negocio from '../src/negocio.js';

const fallos = [], avisos = [];
if (!fs.existsSync('dist')) { console.error('No hay dist/. Ejecuta antes: npm run build'); process.exit(1); }
const todo = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? todo(path.join(d, e.name)) : path.join(d, e.name));
const archivos = todo('dist'), html = archivos.filter((f) => f.endsWith('.html'));
const real = negocio.estado === 'real', anota = (m) => (real ? fallos : avisos).push(m);

if (!html.length) fallos.push('La compilación no ha generado ninguna página.');

// 1. Datos del negocio
if (negocio.estado === 'ejemplo') fallos.push("negocio.js sigue en estado 'ejemplo'. Pon los datos del cliente y cambia a 'real'.");
if (/ejemplo\.com/.test(JSON.stringify(negocio))) anota('Queda alguna dirección de ejemplo.com en negocio.js.');
if (/600 ?000 ?000/.test(negocio.telefono)) anota('El teléfono es el de ejemplo.');
for (const k of ['titular', 'nif', 'domicilio', 'alojamiento']) if (!negocio.legal[k]) anota(`Falta legal.${k}, obligatorio para el aviso legal.`);
if (negocio.formulario.destino === 'demo') anota('El formulario está en modo demo: no envía nada.');
if (negocio.formulario.destino === 'servicio' && !/^https:\/\//.test(negocio.formulario.url)) fallos.push('El formulario necesita una url https en formulario.url.');
if (negocio.formulario.destino === 'whatsapp' && !/^\d{10,15}$/.test(negocio.whatsapp)) fallos.push('whatsapp debe llevar solo cifras, con prefijo de país.');

// Restos de la plantilla de la que salió la web. base.json lo crea `npm run nuevo`.
if (fs.existsSync('base.json')) {
  const { huellas = {}, permitidas = [], horario } = JSON.parse(fs.readFileSync('base.json', 'utf8'));
  const huella = (f) => createHash('sha1').update(fs.readFileSync(f)).digest('hex');
  for (const [f, h] of Object.entries(huellas)) if (!permitidas.includes(f) && fs.existsSync(f) && huella(f) === h) anota(/img|public/.test(f) ? `${f} es la imagen de la plantilla. Pon la del cliente o, si vale tal cual, añádela a "permitidas" en base.json.` : `${f} está sin tocar: textos o precios de ejemplo.`);
  if (horario && JSON.stringify(negocio.horario.semana) === horario) avisos.push('El horario es el de ejemplo. Confírmalo con el cliente.');
}

// Tienda: los errores de precio se pagan caros.
const { default: contenido } = await import('../src/contenido.js').catch(() => ({ default: null })), tienda = contenido?.tienda;
if (tienda?.productos?.length) {
  const vistos = new Set();
  for (const p of tienda.productos) {
    if (!p.id || vistos.has(p.id) || /\|/.test(p.id)) fallos.push(`Tienda: el id "${p.id}" falta, se repite o lleva |.`); vistos.add(p.id);
    if (!(typeof p.precio === 'number' && p.precio > 0)) fallos.push(`Tienda: el precio de "${p.nombre}" debe ser un número mayor que 0, con punto: 12.5`);
  }
  if (!tienda.entrega?.recogida && !tienda.entrega?.envio) fallos.push('Tienda: indica entrega.recogida, entrega.envio o las dos.');
}

// 2. Páginas
const base = (process.env.BASE || new URL(negocio.url).pathname).replace(/\/$/, '');
const ids = new Map(html.map((f) => [f, new Set([...fs.readFileSync(f, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))]));
for (const f of html) {
  const t = fs.readFileSync(f, 'utf8'), n = path.relative('dist', f);
  const titulo = t.match(/<title>([^<]*)/)?.[1] || '', desc = t.match(/name="description" content="([^"]*)/)?.[1] || '';
  if (!titulo) fallos.push(`${n}: sin título.`); else if (titulo.length > 65) avisos.push(`${n}: título de ${titulo.length} caracteres; Google corta hacia 60.`);
  if (!desc) fallos.push(`${n}: sin descripción.`); else if (desc.length > 165) avisos.push(`${n}: descripción de ${desc.length} caracteres; mejor menos de 160.`);
  const h1 = (t.match(/<h1[\s>]/g) || []).length; if (h1 !== 1) fallos.push(`${n}: tiene ${h1} h1 y debe tener uno.`);
  for (const m of t.matchAll(/<img\b[^>]*>/g)) if (!/\salt(=|\s|>)/.test(m[0])) fallos.push(`${n}: imagen sin alt: ${m[0].slice(0, 90)}`);
  if (/PENDIENTE/.test(t)) anota(`${n}: quedan textos marcados como PENDIENTE.`);
  for (const [, u] of t.matchAll(/(?:href|src)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|tel:|data:)/.test(u)) continue;
    let [ruta, ancla] = u.split('#'); ruta = ruta.split('?')[0];
    let destino = f;
    if (ruta) {
      const r = ruta.startsWith('/') ? ruta.slice(base.length) : path.posix.join('/', path.posix.dirname(n), ruta);
      const c = [r, r + 'index.html', r + '.html', r + '/index.html'].map((x) => path.join('dist', x)).find((x) => fs.existsSync(x) && fs.statSync(x).isFile());
      if (!c) { fallos.push(`${n}: enlace roto a ${u}`); continue; } destino = c;
    }
    if (ancla && destino.endsWith('.html') && !ids.get(destino)?.has(ancla)) fallos.push(`${n}: el ancla #${ancla} no existe.`);
  }
}
if (!fs.existsSync('dist/og.jpg')) fallos.push('Falta la imagen para compartir. Ejecuta: npm run og');

// 3. Peso
for (const f of archivos) { const kb = fs.statSync(f).size / 1024; if (/\.(jpe?g|png|webp|avif)$/.test(f) && kb > 350) avisos.push(`${path.relative('dist', f)} pesa ${Math.round(kb)} KB.`); }

const lista = (t, l) => l.length && console.log(`\n${t}\n` + [...new Set(l)].map((x) => '  - ' + x).join('\n'));
console.log(`${negocio.nombre} (${negocio.estado}): ${html.length} páginas revisadas.`);
lista('Impide publicar:', fallos); lista('Conviene mirar:', avisos);
if (!fallos.length) console.log('\nSin errores que impidan publicar.');
process.exit(fallos.length ? 1 : 0);

// Crea la web de un cliente a partir de la plantilla base o de una de las demos.
//   npm run nuevo                                       → enseña las plantillas
//   npm run nuevo -- "Bar Manolo" --base quisquilla     → crea clientes/bar-manolo
import fs from 'node:fs';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { execSync } from 'node:child_process';
import { pathToFileURL } from 'node:url';

const bases = { base: 'plantilla', ...Object.fromEntries(fs.readdirSync('demos').map((d) => [d, path.join('demos', d)])) };
const ficha = (r) => JSON.parse(fs.readFileSync(path.join(r, 'plantilla.json'), 'utf8'));
const args = process.argv.slice(2), i = args.indexOf('--base'), elegida = i < 0 ? 'base' : args.splice(i, 2)[1], nombre = args.join(' ').trim();
const lista = () => console.log('\nPlantillas:\n' + Object.entries(bases).map(([k, r]) => { const f = ficha(r); return `  ${k.padEnd(11)} ${f.para}\n${' '.repeat(14)}${f.sectores.join(', ')}`; }).join('\n') + '\n\nUso: npm run nuevo -- "Nombre del negocio" --base quisquilla\n');
if (!nombre) { lista(); process.exit(0); }
if (!bases[elegida]) { console.error(`No existe la plantilla "${elegida}".`); lista(); process.exit(1); }
const slug = nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
if (!slug) { console.error('Ese nombre no deja ninguna letra para la carpeta.'); process.exit(1); }
const destino = path.join('clientes', slug), origen = bases[elegida], f = ficha(origen), en = (...x) => path.join(destino, ...x);
if (fs.existsSync(destino)) { console.error(`Ya existe ${destino}. No se ha tocado nada.`); process.exit(1); }

fs.cpSync(origen, destino, { recursive: true, filter: (x) => !/[\\/](node_modules|dist|\.astro|ejemplo\.test\.mjs|plantilla\.json)$/.test(x) });
const lee = (x) => fs.readFileSync(x, 'utf8');
let negocio = lee('plantilla/src/negocio.js').replace("nombre: 'Taller Ejemplo'", () => `nombre: ${JSON.stringify(nombre)}`);
if (elegida !== 'base') { // de la demo se conserva el diseño; los datos del negocio empiezan de cero
  const demo = (await import(pathToFileURL(path.resolve(origen, 'src/negocio.js')))).default;
  negocio = negocio.replace(/(nombre: .*,\n)/, (x) => `${x}  corto: ${JSON.stringify(nombre)}, // el de la cabecera. Mejor una o dos palabras\n`).replace(/tipo: '[^']*'/, `tipo: '${demo.tipo}'`)
    .replace(/lema: '[^']*'/, "lema: 'PENDIENTE: qué hacéis, en una frase'").replace(/descripcion: '[^']*'/, "descripcion: 'PENDIENTE: dos frases para Google con qué vendéis, dónde y cómo pedir.'").replace(/llegar: '[^']*'/, "llegar: ''").replace(/salud: false/, `salud: ${!!demo.formulario.salud}`);
  for (const x of ['pruebas/nucleo.test.mjs', 'pruebas/tienda.test.mjs', 'scripts/og.mjs', 'scripts/revisar.mjs', '.github/workflows/pages.yml']) { fs.mkdirSync(path.dirname(en(x)), { recursive: true }); fs.copyFileSync(path.join('plantilla', x), en(x)); }
  fs.rmSync(en('public/og.jpg'), { force: true });
}
fs.writeFileSync(en('src/negocio.js'), negocio);
const base = JSON.parse(lee('plantilla/package.json')), pkg = JSON.parse(lee(path.join(origen, 'package.json')));
fs.writeFileSync(en('package.json'), JSON.stringify({ ...pkg, name: slug, scripts: base.scripts, devDependencies: base.devDependencies }, null, 2) + '\n');
fs.writeFileSync(en('.gitignore'), 'node_modules/\ndist/\n.astro/\n.env\n.env.*\n.DS_Store\n*.log\n');

// Huella de lo que es de la plantilla: `revisar` no deja publicar una web real si sigue igual.
const huella = (x) => createHash('sha1').update(fs.readFileSync(x)).digest('hex');
const limpio = (await import(pathToFileURL(path.resolve('plantilla/src/negocio.js')))).default;
fs.writeFileSync(en('base.json'), JSON.stringify({ base: elegida, permitidas: [], horario: JSON.stringify(limpio.horario.semana), huellas: Object.fromEntries([...f.datos, ...f.fotos, 'public/icono.svg'].map((x) => [x, huella(en(x))])) }, null, 2) + '\n');
fs.copyFileSync('documentos/1-cuestionario-cliente.md', en('CUESTIONARIO.md'));
fs.copyFileSync('documentos/3-lista-de-entrega.md', en('ENTREGA.md'));
fs.writeFileSync(en('QUE-CAMBIAR.md'), `# ${nombre}\n\nHecha con la plantilla ${f.titulo}.\n\n- [ ] \`src/negocio.js\`: nombre, contacto, dirección, horario, formulario y datos legales\n${f.cambia.map((x) => `- [ ] ${x}`).join('\n')}\n- [ ] \`public/icono.svg\`: el icono de la pestaña\n- [ ] \`npm run og\`: la imagen que sale al compartir el enlace\n- [ ] \`estado: 'real'\` en \`src/negocio.js\`, \`npm run build\` y \`npm run revisar\`\n`);
console.log('Instalando…'); execSync('npm install --no-audit --no-fund', { stdio: 'ignore', cwd: destino });
try { execSync('git init -q -b main', { stdio: 'ignore', cwd: destino }); } catch { /* sin git también vale */ }
console.log(`\nLista: ${destino}\n\n1. cd ${destino}\n2. npm run dev\n3. Sigue QUE-CAMBIAR.md. Los datos que faltan están en CUESTIONARIO.md.\n\nEs una web independiente. Súbela a su propio repositorio privado.`);

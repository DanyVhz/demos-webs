// Crea la web de un cliente a partir de la plantilla.
// Uso: npm run nuevo -- "Bar Manolo"
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const nombre = process.argv.slice(2).join(' ').trim();
if (!nombre) { console.error('Falta el nombre. Ejemplo: npm run nuevo -- "Bar Manolo"'); process.exit(1); }
const slug = nombre.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const destino = path.join('clientes', slug);
if (!slug) { console.error('Ese nombre no deja ninguna letra para la carpeta.'); process.exit(1); }
if (fs.existsSync(destino)) { console.error(`Ya existe ${destino}. No se ha tocado nada.`); process.exit(1); }

fs.cpSync('plantilla', destino, { recursive: true, filter: (f) => !/[\\/](node_modules|dist|\.astro)$/.test(f) });
const edita = (f, cambios) => { const r = path.join(destino, f); let t = fs.readFileSync(r, 'utf8'); for (const [a, b] of cambios) t = t.replace(a, b); fs.writeFileSync(r, t); };
edita('package.json', [[/"name": "[^"]+"/, `"name": "${slug}"`]]);
edita('src/negocio.js', [[/nombre: 'Taller Ejemplo'/, () => `nombre: ${JSON.stringify(nombre)}`]]);
fs.copyFileSync('documentos/1-cuestionario-cliente.md', path.join(destino, 'CUESTIONARIO.md'));
fs.copyFileSync('documentos/3-lista-de-entrega.md', path.join(destino, 'ENTREGA.md'));
console.log('Instalando…'); execSync('npm install --no-audit --no-fund', { stdio: 'ignore' });
console.log(`\nLista: ${destino}\n\n1. Rellena CUESTIONARIO.md con el cliente.\n2. Pasa sus datos a src/negocio.js y los textos a src/contenido.js.\n3. Mira la web: npm run dev -w ${slug}\n4. Antes de publicar: npm run build -w ${slug} && npm run revisar -w ${slug}`);

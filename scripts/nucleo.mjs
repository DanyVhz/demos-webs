// Lleva src/nucleo, los scripts y las páginas legales de la plantilla a las demos y, si lo pides, a un cliente.
// npm run nucleo             → demos        npm run nucleo -- bar-manolo → ese cliente
import fs from 'node:fs';
import path from 'node:path';
const c = process.argv[2];
const destinos = c ? [path.join('clientes', c)] : fs.readdirSync('demos').map((d) => path.join('demos', d));
for (const d of destinos) {
  if (!fs.existsSync(path.join(d, 'package.json'))) { console.error('No encuentro ' + d); process.exitCode = 1; continue; }
  for (const r of ['src/nucleo', 'scripts/revisar.mjs', 'src/pages/robots.txt.js', 'src/pages/sitemap.xml.js', 'src/pages/aviso-legal.astro', 'src/pages/privacidad.astro', 'src/pages/cookies.astro', 'astro.config.mjs'])
    fs.cpSync(path.join('plantilla', r), path.join(d, r), { recursive: true });
  console.log('Actualizado ' + d);
}

// Compila todas las demos juntas en publico/, con una portada que las enlaza.
// BASE=/mi-repo  SITIO=https://usuario.github.io  (los pone solo el flujo de GitHub)
import fs from 'node:fs';
import { execSync } from 'node:child_process';
const base = (process.env.BASE || '').replace(/\/$/, ''), sitio = process.env.SITIO || 'https://danyvhz.github.io';
const demos = [
  ['quisquilla', 'Taberna Quisquilla', 'Restaurante. Pides en el mantel y reservas con la comanda.', '#1b3fae', '#fff'],
  ['pua', 'Barbería Púa', 'Peluquería. La agenda es un peine: cada púa, una hora.', '#0862c4', '#fff'],
  ['bisagra', 'Bisagra Fisioterapia', 'Clínica. Señalas dónde te molesta en un maniquí 3D.', '#ffd21f', '#201a10'],
  ['grena', 'Panadería Greña', 'Panadería. Encargas el pan de mañana según a qué hora sale del horno.', '#f4b041', '#140c05'],
  ['remolino', 'Café Remolino', 'Cafetería. Pones la leche, remueves la taza y recoges el pedido.', '#17402f', '#f7ead2'],
  ['pepita', 'Pepita Cookies', 'Pastelería. Llenas la caja de cookies, escribes la tapa y la encargas.', '#cdb8f7', '#3b1c12'],
];
fs.rmSync('publico', { recursive: true, force: true }); fs.mkdirSync('publico');
for (const [d] of demos) {
  execSync(`npm run build -w ${d}`, { stdio: 'inherit', env: { ...process.env, BASE: `${base}/${d}`, SITIO: sitio } });
  fs.cpSync(`demos/${d}/dist`, `publico/${d}`, { recursive: true });
}
fs.writeFileSync('publico/index.html', `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><link rel="icon" href="data:,"><title>Demos por sector. Daniel Navarro</title>
<style>*{box-sizing:border-box}body{margin:0;font:500 1.15rem/1.45 system-ui,sans-serif;min-height:100svh;display:grid;grid-template-rows:auto 1fr}header{padding:22px 5vw;display:flex;gap:8px 30px;flex-wrap:wrap}h1{font-size:1.15rem;margin:0 auto 0 0}header a{color:inherit}main{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,520px),1fr));grid-auto-rows:minmax(190px,1fr)}main a{display:flex;flex-direction:column;justify-content:center;padding:26px 5vw;gap:10px;text-decoration:none}strong{font-size:clamp(2.1rem,5vw,4.8rem);line-height:1;letter-spacing:-.045em;transition:translate .35s cubic-bezier(.2,.9,.2,1)}main a:hover strong{translate:1.5vw 0}:focus-visible{outline:4px solid #e0402a;outline-offset:-8px}@media(prefers-reduced-motion:reduce){strong{transition:none}}</style>
<header><h1>Demos por sector: negocios ficticios, webs que funcionan</h1><a href="https://danyvhz.github.io/DanyVhz/">Daniel Navarro</a></header><main>${demos.map(([d, n, t, f, c]) => `<a href="${d}/" style="background:${f};color:${c}"><strong>${n}</strong><span>${t}</span></a>`).join('')}</main></html>`);
fs.writeFileSync('publico/.nojekyll', '');
console.log('\nListas en publico/');

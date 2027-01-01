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
const portada = `${sitio}${base}/`;
fs.writeFileSync('publico/index.html', `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><link rel="icon" href="data:,"><title>Webs para negocios. Demos de Daniel Navarro</title><meta name="description" content="Seis webs de muestra para restaurante, barbería, clínica, panadería, cafetería y pastelería. Se puede pedir, reservar y encargar en todas."><meta property="og:title" content="Webs para negocios. Demos de Daniel Navarro"><meta property="og:description" content="Seis webs de muestra en las que se puede pedir, reservar y encargar."><meta property="og:image" content="${portada}quisquilla/og.jpg"><meta property="og:url" content="${portada}">
<style>*{box-sizing:border-box}body{margin:0;font:500 1.1rem/1.45 system-ui,sans-serif;color:#15130f;background:#fff}a{color:inherit}header{padding:clamp(28px,6vw,90px) 5vw clamp(28px,4vw,60px);display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:20px 6vw;align-items:end}h1{font-size:clamp(2.5rem,7.4vw,7rem);line-height:.95;letter-spacing:-.055em;margin:0;text-wrap:balance}header p{margin:0;max-width:30em}
main{display:grid;grid-template-columns:1fr 1fr}main a{display:grid;grid-template-rows:auto 1fr;gap:clamp(22px,3vw,44px);padding:clamp(24px,3.4vw,52px) 5vw 0;text-decoration:none;overflow:hidden}h2{font-size:clamp(1.9rem,3.7vw,3.6rem);line-height:1;letter-spacing:-.045em;margin:0 0 10px}main p{margin:0;max-width:30em}main img{display:block;width:100%;height:auto;aspect-ratio:1200/630;object-fit:cover;object-position:top;border-radius:10px 10px 0 0;box-shadow:0 20px 50px -16px #0009;align-self:end;transform:translateY(7%);transition:transform .6s cubic-bezier(.2,.9,.2,1)}main a:hover img,main a:focus-visible img{transform:translateY(0)}:focus-visible{outline:4px solid #e0402a;outline-offset:-8px}footer{padding:40px 5vw;display:flex;flex-wrap:wrap;gap:8px 30px}footer a{padding:6px 0}
@media(max-width:760px){header,main{grid-template-columns:minmax(0,1fr)}}@media(prefers-reduced-motion:reduce){main img{transition:none;transform:none}}</style></head><body>
<header><h1>Webs que atienden a tus clientes</h1><p>Seis negocios inventados y seis webs que funcionan. En todas puedes pedir, reservar o encargar para ver cómo sería la tuya.</p></header>
<main>${demos.map(([d, n, t, f, c], i) => `<a href="${d}/" style="background:${f};color:${c}"><div><h2>${n}</h2><p>${t}</p></div><img src="${d}/og.jpg" width="1200" height="630" alt="" ${i < 2 ? '' : 'loading="lazy"'}></a>`).join('')}</main>
<footer><a href="https://danyvhz.github.io/DanyVhz/">Daniel Navarro, diseño y desarrollo web</a><a href="https://github.com/DanyVhz/demos-webs">Código en GitHub</a></footer></body></html>`);
// Dirección que no existe: GitHub Pages enseña este archivo.
fs.writeFileSync('publico/404.html', `<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><link rel="icon" href="data:,"><title>Página no encontrada</title><style>body{margin:0;min-height:100svh;display:grid;place-content:center;padding:6vw;font:500 1.15rem/1.5 system-ui,sans-serif;background:#1b3fae;color:#fff}h1{font-size:clamp(2.4rem,8vw,6rem);line-height:1;letter-spacing:-.045em;margin:0 0 18px}a{color:inherit}</style><h1>Aquí no hay nada</h1><p>La dirección no existe o ha cambiado. <a href="${base}/">Ver todas las demos</a></p></html>`);
fs.writeFileSync('publico/.nojekyll', '');
console.log('\nListas en publico/');

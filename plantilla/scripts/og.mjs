// Crea public/og.jpg (1200 × 630), la imagen que sale al compartir el enlace.
// Uso: npm run og            → nombre y lema sobre los colores de src/styles/tema.css
import fs from 'node:fs';
import { createRequire } from 'node:module';
import satori from 'satori';
import sharp from 'sharp';
import wawoff from 'wawoff2';
import negocio from '../src/negocio.js';

const css = fs.readFileSync('src/styles/tema.css', 'utf8');
const v = (k, d) => css.match(new RegExp(`--${k}:\\s*(#[0-9a-f]{3,8})`, 'i'))?.[1] || d;
const require = createRequire(import.meta.url);
const letra = Buffer.from(await wawoff.decompress(fs.readFileSync(require.resolve('@fontsource/instrument-sans/files/instrument-sans-latin-600-normal.woff2'))));
const caja = (style, children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });
const svg = await satori(caja({ width: '100%', height: '100%', flexDirection: 'column', justifyContent: 'space-between', padding: 72, background: v('tinta', '#17324d'), color: v('papel', '#fff') }, [
  caja({ fontSize: 40 }, negocio.nombre),
  caja({ fontSize: negocio.lema.length > 34 ? 92 : 116, lineHeight: 1, letterSpacing: -4, maxWidth: 1000 }, negocio.lema),
  caja({ fontSize: 30 }, [negocio.direccion.calle, negocio.direccion.ciudad].join(', ')),
]), { width: 1200, height: 630, fonts: [{ name: 'L', data: letra, weight: 600 }] });
await sharp(Buffer.from(svg)).jpeg({ quality: 88 }).toFile('public/og.jpg');
console.log('Lista: public/og.jpg');

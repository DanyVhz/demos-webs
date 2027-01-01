import { defineConfig } from 'astro/config';
import negocio from './src/negocio.js';

// La dirección sale de src/negocio.js. SITIO y BASE solo los usa la publicación automática.
const sitio = new URL(process.env.SITIO || negocio.url);

export default defineConfig({
  site: sitio.origin,
  base: process.env.BASE || (sitio.pathname === '/' ? undefined : sitio.pathname),
  trailingSlash: 'ignore',
  build: { format: 'file' },
  devToolbar: { enabled: false },
});

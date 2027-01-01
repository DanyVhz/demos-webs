import negocio from '../negocio.js';
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const GET = ({ site }) => new Response(negocio.estado === 'real'
  ? `User-agent: *\nAllow: /\nSitemap: ${new URL(base + '/sitemap.xml', site)}\n` : 'User-agent: *\nDisallow: /\n');

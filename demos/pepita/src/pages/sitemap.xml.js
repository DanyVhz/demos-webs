// Añade aquí las páginas nuevas que deban salir en Google.
const PAGINAS = [''];
const base = import.meta.env.BASE_URL.replace(/\/$/, '');
export const GET = ({ site }) => new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${PAGINAS.map((p) => `<url><loc>${new URL(`${base}/${p}`, site)}</loc></url>`).join('')}</urlset>\n`, { headers: { 'Content-Type': 'application/xml' } });

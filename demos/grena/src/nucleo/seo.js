// Datos estructurados del negocio para Google. Solo incluye lo que exista en negocio.js.
const DIAS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const limpia = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v != null && !(Array.isArray(v) && !v.length)));

export function fichaNegocio(n, imagen) {
  const d = n.direccion;
  return limpia({
    '@context': 'https://schema.org',
    '@type': n.tipo,
    '@id': n.url + '#negocio',
    name: n.nombre, description: n.descripcion, url: n.url, image: imagen,
    telephone: n.telefono, email: n.correo, priceRange: n.precios,
    address: limpia({ '@type': 'PostalAddress', streetAddress: d.calle, postalCode: d.cp, addressLocality: d.ciudad, addressRegion: d.provincia, addressCountry: d.pais }),
    geo: d.lat && d.lng ? { '@type': 'GeoCoordinates', latitude: d.lat, longitude: d.lng } : null,
    hasMap: d.mapa,
    openingHoursSpecification: Object.entries(n.horario.semana).flatMap(([dia, tramos]) => tramos.map(([opens, closes]) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: 'https://schema.org/' + DIAS[dia - 1], opens, closes }))),
    sameAs: Object.values(n.redes || {}).filter(Boolean),
    ...(n.extraSeo || {}),
  });
}
// Evita que un texto con </script> rompa la página.
export const seguro = (o) => JSON.stringify(o).replace(/</g, '\\u003c');

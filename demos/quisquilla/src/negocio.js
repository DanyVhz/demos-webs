// Taberna Quisquilla es una demo: el negocio, la dirección y los precios son inventados.
export default {
  estado: 'concepto',
  idioma: 'es',
  nombre: 'Taberna Quisquilla', corto: 'Quisquilla',
  tipo: 'Restaurant',
  lema: 'Pide en el mantel y reserva mesa',
  descripcion: 'Taberna de concepto. Elige tus platos, mira cómo el camarero apunta la comanda en el mantel de papel y reserva mesa con ella.',
  url: 'https://danyvhz.github.io/demos-webs/quisquilla',
  telefono: '+34 600 000 000', whatsapp: '', correo: 'hola@ejemplo.com',
  direccion: { calle: 'Calle Inventada, 9', cp: '28000', ciudad: 'Madrid', provincia: 'Madrid', pais: 'ES', lat: null, lng: null, mapa: '', llegar: '' },
  horario: {
    zona: 'Europe/Madrid',
    semana: {
      1: [], 2: [['13:00', '16:30'], ['20:00', '23:30']], 3: [['13:00', '16:30'], ['20:00', '23:30']], 4: [['13:00', '16:30'], ['20:00', '23:30']],
      5: [['13:00', '16:30'], ['20:00', '00:30']], 6: [['13:00', '17:00'], ['20:00', '00:30']], 7: [['13:00', '17:00']],
    },
    cierres: [],
  },
  redes: {},
  formulario: { destino: 'demo', url: '', proveedor: '' },
  legal: { titular: 'Negocio ficticio de demostración', nif: 'no aplica', domicilio: 'no aplica', registro: '', alojamiento: 'GitHub Pages' },
  autor: { nombre: 'Daniel Navarro', url: 'https://danyvhz.github.io/DanyVhz/' },
};

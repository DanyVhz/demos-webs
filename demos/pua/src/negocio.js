// Barbería Púa es una demo: el negocio, la dirección, los precios y los huecos son inventados.
export default {
  estado: 'concepto', idioma: 'es',
  nombre: 'Barbería Púa', corto: 'Púa', tipo: 'HairSalon',
  lema: 'Cada púa del peine es una hora',
  descripcion: 'Barbería de concepto. La agenda es un peine: cada púa es una hora libre y las rotas ya están cogidas. Elige servicio, púa y pide cita.',
  url: 'https://danyvhz.github.io/demos-webs/pua',
  telefono: '+34 600 000 000', whatsapp: '', correo: 'hola@ejemplo.com',
  direccion: { calle: 'Calle Inventada, 21', cp: '28000', ciudad: 'Madrid', provincia: 'Madrid', pais: 'ES', lat: null, lng: null, mapa: '', llegar: '' },
  horario: {
    zona: 'Europe/Madrid',
    semana: { 1: [], 2: [['10:00', '20:00']], 3: [['10:00', '20:00']], 4: [['10:00', '20:00']], 5: [['10:00', '20:00']], 6: [['10:00', '15:00']], 7: [] },
    cierres: [{ fecha: '2027-01-06', motivo: 'Reyes' }],
  },
  redes: {},
  formulario: { destino: 'demo', url: '', proveedor: '' },
  legal: { titular: 'Negocio ficticio de demostración', nif: 'no aplica', domicilio: 'no aplica', registro: '', alojamiento: 'GitHub Pages' },
  autor: { nombre: 'Daniel Navarro', url: 'https://danyvhz.github.io/DanyVhz/' },
};

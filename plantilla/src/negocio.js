// TODOS los datos del negocio viven aquí. Cambia este archivo y cambia la web entera.
// estado: 'ejemplo'  → datos inventados para ver la plantilla. No se puede publicar.
//         'concepto' → demo con aviso visible. Fuera de buscadores.
//         'real'     → web de un cliente, con datos confirmados por él.

export default {
  estado: 'ejemplo',
  idioma: 'es',
  nombre: 'Taller Ejemplo',
  // Tipo de schema.org: Restaurant, BarOrPub, CafeOrCoffeeShop, HairSalon, BeautySalon, AutoRepair, Dentist, Physiotherapy, Store…
  tipo: 'LocalBusiness',
  lema: 'Arreglamos lo que otros tiran',
  descripcion: 'Taller de reparación de lámparas, radios y pequeños muebles. Presupuesto antes de empezar y piezas guardadas durante un año.',
  // Dirección final, con https. Si va en una subcarpeta, inclúyela: https://usuario.github.io/web
  url: 'https://ejemplo.com',

  telefono: '+34 600 000 000',
  whatsapp: '34600000000', // solo cifras, con prefijo. Vacío = no se muestra
  correo: 'hola@ejemplo.com',

  direccion: {
    calle: 'Calle de Ejemplo, 12',
    cp: '28000',
    ciudad: 'Madrid',
    provincia: 'Madrid',
    pais: 'ES',
    lat: null, // opcional: 40.4168
    lng: null,
    mapa: '', // enlace de Google Maps al local
    llegar: 'A tres minutos de la parada de autobús. Hay un vado para descargar piezas grandes.',
  },

  horario: {
    zona: 'Europe/Madrid',
    // 1 = lunes … 7 = domingo. Cada tramo es [abre, cierra]. Si cierra pasada la medianoche, escribe la hora tal cual: ['20:00', '02:00']
    semana: {
      1: [['10:00', '14:00'], ['17:00', '20:00']],
      2: [['10:00', '14:00'], ['17:00', '20:00']],
      3: [['10:00', '14:00'], ['17:00', '20:00']],
      4: [['10:00', '14:00'], ['17:00', '20:00']],
      5: [['10:00', '14:00']],
      6: [],
      7: [],
    },
    cierres: [], // { fecha: '2027-08-15', motivo: 'Festivo' }
  },

  redes: { instagram: '', facebook: '', tiktok: '' },

  formulario: {
    // 'demo'     → no envía nada y lo dice
    // 'whatsapp' → abre WhatsApp con el mensaje escrito
    // 'servicio' → lo manda a `url` (Formspree, Getform, Basin o un servidor propio que acepte JSON)
    destino: 'demo',
    url: '',
    // Nombre del servicio que recibe los mensajes. Sale en la política de privacidad.
    proveedor: '',
    // true si el formulario pregunta por molestias, alergias o lesiones: pide un permiso expreso (RGPD, art. 9).
    salud: false,
  },

  // Obligatorios en España para publicar (LSSI y RGPD). Pídeselos al cliente.
  legal: {
    titular: '',
    nif: '',
    domicilio: '',
    registro: '', // solo sociedades: datos del Registro Mercantil
    alojamiento: '', // empresa donde está alojada la web
  },

  autor: { nombre: 'Daniel Navarro', url: 'https://danyvhz.github.io/DanyVhz/' },
};

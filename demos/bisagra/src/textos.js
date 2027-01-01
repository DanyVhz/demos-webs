// Textos de la portada. Cámbialos aquí; los datos del negocio están en negocio.js.
export default {
  titular: 'Señala dónde te molesta',
  entrada: 'Toca el maniquí o elige la zona. También puedes moverle los brazos y las piernas.',
  fichaTitulo: '¿Qué te pasa?',
  fichaTexto: 'Elige una zona y te contamos qué te preguntaremos y qué ropa traer.',
  pasosTitulo: 'La primera visita dura una hora',
  preciosTitulo: 'Lo que cuesta',
  urgenciasTitulo: 'Cuándo no venir aquí primero',
  dudasTitulo: 'Dudas habituales',
  citaTitulo: 'Pide cita',
  citaTexto: 'Te llamamos para cerrar la hora. No hace falta que nos cuentes más por aquí.',
  visitaTitulo: 'Dónde estamos',
  // Las señales de alarma las escribe y valida el profesional sanitario.
  urgencias: [
    'Tienes dolor en el pecho o te cuesta respirar.',
    'Has perdido fuerza o sensibilidad de golpe en un brazo o una pierna.',
    'Te has dado un golpe fuerte y no puedes apoyar o la zona está deformada.',
    'Te duele la espalda y además tienes fiebre o no controlas el pis.',
  ],
  dudas: [
    { p: '¿Necesito que me mande un médico?', r: 'No para pedir cita. Si tienes informes o pruebas recientes, tráelos.' },
    { p: '¿Qué ropa llevo?', r: 'Cómoda y que deje ver la zona. Al señalarla en el maniquí te decimos cuál.' },
    { p: '¿Cuántas sesiones voy a necesitar?', r: 'Depende de lo que encontremos. Al acabar la primera visita te damos una previsión.' },
    { p: '¿Dais factura para el seguro?', r: 'Sí, con el número de colegiado. Pregunta a tu aseguradora si te la reembolsa.' },
  ],
};

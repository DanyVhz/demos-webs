// Textos y secciones de la portada. Si borras un bloque o lo dejas vacío, su sección no aparece.

export default {
  portada: {
    titulo: 'Arreglamos lo que otros tiran',
    texto: 'Lámparas, radios y muebles pequeños. Te decimos el precio antes de tocar nada.',
    accion: 'Pedir presupuesto',
  },

  servicios: {
    titulo: 'Qué arreglamos',
    texto: 'Precios de mano de obra. Las piezas se presupuestan aparte.',
    lista: [
      { nombre: 'Lámparas', detalle: 'Cable, casquillo, interruptor y limpieza', precio: 'desde 25 €' },
      { nombre: 'Radios y tocadiscos', detalle: 'Diagnóstico, soldadura y ajuste', precio: 'desde 45 €' },
      { nombre: 'Sillas', detalle: 'Encolado, rejilla y asientos nuevos', precio: 'desde 35 €' },
      { nombre: 'Diagnóstico', detalle: 'Se descuenta si haces el arreglo', precio: '12 €' },
    ],
  },

  // Tienda con cesta y pedido. El pedido llega por donde diga `formulario.destino` en negocio.js.
  // No cobra en la web: el cliente paga como indiques en `pago`. Sin productos, la sección no sale.
  tienda: {
    titulo: 'Listas para llevarte',
    texto: 'Piezas que ya hemos arreglado. Las apartamos dos días a tu nombre.',
    productos: [
      // id: no lo cambies cuando la web esté publicada. quedan: unidades; bórralo si no hay límite, 0 = agotado.
      // Con foto: importa la imagen arriba (import flexo from './img/flexo.jpg') y pon foto: flexo, alt: 'Flexo negro sobre una mesa'
      { id: 'flexo', nombre: 'Flexo de brazo', detalle: 'Cable e interruptor nuevos', precio: 48, opciones: { nombre: 'Color', valores: ['Negro', 'Verde'] }, quedan: 3 },
      { id: 'radio', nombre: 'Radio de válvulas', detalle: 'Revisada y con entrada auxiliar', precio: 135, quedan: 1 },
      { id: 'taburete', nombre: 'Taburete de taller', detalle: 'Asiento encolado y barniz al agua', precio: 39.5 },
    ],
    entrega: { recogida: 'Recoger en el taller', envio: { texto: 'Envío a domicilio', precio: 7.5, gratisDesde: 120 } },
    minimo: 0,
    // solo: 'recogida' o 'envio' enseña esa forma de pago solo con esa entrega
    pago: [{ texto: 'Tarjeta o efectivo al recoger', solo: 'recogida' }, 'Bizum', 'Transferencia'],
    boton: 'Hacer pedido',
  },

  pasos: {
    titulo: 'Cómo funciona',
    lista: [
      { titulo: 'Mándanos una foto', texto: 'Con eso ya sabemos si tiene arreglo y cuánto puede costar.' },
      { titulo: 'Trae la pieza', texto: 'La revisamos delante de ti y te damos un precio cerrado.' },
      { titulo: 'Recógela', texto: 'Te avisamos cuando esté lista. La guardamos hasta un año.' },
    ],
  },

  // Imágenes en src/img/. Describe siempre lo que se ve en `alt`.
  galeria: { titulo: 'Trabajos del taller', fotos: [] },

  sobre: {
    titulo: 'El taller',
    texto: [
      'Aquí va la historia del negocio contada por su dueño: quién es, desde cuándo trabaja y qué hace distinto.',
      'Dos párrafos bastan. Mejor un dato concreto que tres adjetivos.',
    ],
  },

  // Solo opiniones reales, con permiso y enlace a la fuente. Sin opiniones, la sección no sale.
  opiniones: { titulo: 'Lo que dicen', lista: [] }, // { texto, autor, fuente, enlace }

  preguntas: {
    titulo: 'Preguntas frecuentes',
    lista: [
      { p: '¿Cuánto tarda un arreglo?', r: 'Depende de las piezas. Te damos una fecha cuando revisamos la tuya.' },
      { p: '¿Y si no tiene arreglo?', r: 'Te lo decimos y solo pagas el diagnóstico.' },
      { p: '¿Recogéis a domicilio?', r: 'Sí, si la pieza no cabe en un coche. Pregúntanos el precio para tu zona.' },
    ],
  },

  contacto: {
    titulo: 'Cuéntanos qué se ha roto',
    texto: 'Respondemos en horario de taller.',
    boton: 'Enviar consulta',
    campos: [
      { id: 'nombre', etiqueta: 'Nombre', tipo: 'text', autocomplete: 'name', obligatorio: true },
      { id: 'telefono', etiqueta: 'Teléfono', tipo: 'tel', autocomplete: 'tel', obligatorio: true },
      { id: 'pieza', etiqueta: 'Qué quieres arreglar', tipo: 'select', opciones: ['Una lámpara', 'Una radio o un tocadiscos', 'Una silla', 'Otra cosa'], obligatorio: true },
      { id: 'mensaje', etiqueta: 'Qué le pasa', tipo: 'textarea', ayuda: 'Marca, medidas o lo que recuerdes.' },
    ],
  },
};

// Textos de muestra. En una clínica real los escribe y valida el fisioterapeuta.
// `junta` es la articulación del maniquí que lleva la banda roja.
export const zonas = [
  { id: 'cuello', nombre: 'Cuello', por: 'el cuello', junta: 'cuello', pregunta: 'Cómo duermes, cuántas horas pasas delante de una pantalla y hacia qué lado giras peor.', trae: 'Una camiseta de tirantes.' },
  { id: 'hombro', nombre: 'Hombro', por: 'el hombro', junta: 'hombroD', pregunta: 'Si te despierta por la noche y qué gesto lo enciende: peinarte, abrocharte o levantar peso.', trae: 'Una camiseta de tirantes.' },
  { id: 'espalda', nombre: 'Espalda', por: 'la espalda', junta: 'cintura', pregunta: 'Si empeora sentado o de pie, y si baja hacia la pierna.', trae: 'Ropa cómoda y fácil de quitar.' },
  { id: 'codo', nombre: 'Codo', por: 'el codo', junta: 'codoD', pregunta: 'Qué trabajo haces con las manos y si te cuesta girar una llave o un pomo.', trae: 'Manga corta.' },
  { id: 'muneca', nombre: 'Muñeca y mano', por: 'la muñeca', junta: 'munecaD', pregunta: 'Si se te duermen los dedos, cuáles, y a qué hora del día.', trae: 'Manga corta y sin anillos.' },
  { id: 'cadera', nombre: 'Cadera', por: 'la cadera', junta: 'caderaD', pregunta: 'Si te molesta al ponerte los calcetines, al subir escaleras o al dormir de lado.', trae: 'Pantalón corto.' },
  { id: 'rodilla', nombre: 'Rodilla', por: 'la rodilla', junta: 'rodillaD', pregunta: 'Si se hincha, si falla al bajar escaleras y si recuerdas un mal gesto.', trae: 'Pantalón corto.' },
  { id: 'tobillo', nombre: 'Tobillo y pie', por: 'el tobillo', junta: 'tobilloD', pregunta: 'Cuándo te lo torciste y cómo son los primeros pasos de la mañana.', trae: 'El calzado que más usas.' },
];
export const pasos = [
  { pose: 'habla', titulo: 'Hablamos', min: '15 min', texto: 'Nos cuentas qué te pasa y qué has dejado de hacer por eso. Si traes informes, los leemos contigo.' },
  { pose: 'sube', titulo: 'Te mueves', min: '15 min', texto: 'Te pedimos gestos sencillos, como levantar los brazos o agacharte. Buscamos cuál falla y por qué.' },
  { pose: 'sentadilla', titulo: 'Trabajamos', min: '20 min', texto: 'Tratamos la zona con las manos y probamos si el gesto de antes sale mejor.' },
  { pose: 'zancada', titulo: 'Te llevas deberes', min: '10 min', texto: 'Dos o tres ejercicios para casa, con las repeticiones apuntadas. Si no hace falta que vuelvas, te lo decimos.' },
];
export const precios = [
  { nombre: 'Primera visita', detalle: 'Valoración y tratamiento', tiempo: '60 min', precio: 48 },
  { nombre: 'Sesión', detalle: 'Para seguir el plan', tiempo: '45 min', precio: 40 },
  { nombre: 'Cinco sesiones', detalle: 'Caducan al año', tiempo: '45 min cada una', precio: 180 },
];

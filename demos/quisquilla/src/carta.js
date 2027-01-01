// La carta. `foto` es el nombre del archivo en src/img/. Los alérgenos van siempre a la vista.
export const carta = [
  { grupo: 'Para picar', platos: [
    { id: 'quisquillas', nombre: 'Quisquillas', corto: 'quisquillas', texto: 'Cocidas y con sal gorda. Se pelan con los dedos.', precio: 14, alergenos: ['crustáceos'] },
    { id: 'gildas', nombre: 'Gildas', corto: 'gildas', texto: 'Tres. Oliva, anchoa y guindilla.', precio: 6, alergenos: ['pescado'] },
    { id: 'croquetas', nombre: 'Croquetas de jamón', corto: 'croquetas', texto: 'Seis. Crujen por fuera y se escapan por dentro.', precio: 9, alergenos: ['gluten', 'lácteos', 'huevo'] },
    { id: 'pan', nombre: 'Pan con tomate', corto: 'pan tomate', texto: 'Tres tostas de hogaza y tomate rallado en el momento.', precio: 4.5, alergenos: ['gluten'] },
  ] },
  { grupo: 'Para repartir', platos: [
    { id: 'bravas', nombre: 'Patatas bravas', corto: 'bravas', texto: 'Salsa de pimentón picante y un hilo de alioli.', precio: 7, alergenos: ['huevo'] },
    { id: 'padron', nombre: 'Pimientos de Padrón', corto: 'padrón', texto: 'Fritos y con sal. Alguno pica, no sabemos cuál.', precio: 7.5, alergenos: [] },
    { id: 'tortilla', nombre: 'Pincho de tortilla', corto: 'tortilla', texto: 'Con cebolla y poco cuajada.', precio: 4, alergenos: ['huevo'] },
  ] },
  { grupo: 'Dulce', platos: [
    { id: 'tarta', nombre: 'Tarta de queso', corto: 'tarta queso', texto: 'Tostada por arriba y cremosa en el centro.', precio: 6, alergenos: ['lácteos', 'huevo'] },
  ] },
  { grupo: 'Beber', platos: [
    { id: 'cana', nombre: 'Caña', corto: 'caña', texto: 'Bien tirada, con dos dedos de espuma.', precio: 2.2, alergenos: ['gluten'] },
    { id: 'vermu', nombre: 'Vermú de grifo', corto: 'vermú', texto: 'Con hielo, naranja y una aceituna.', precio: 3.5, alergenos: ['sulfitos'] },
  ] },
];
export const platos = carta.flatMap((g) => g.platos);

// Menú del día: 1 = lunes … 7 = domingo. Vacío = ese día no hay.
export const menu = {
  precio: 15, incluye: 'Pan, bebida y postre o café.',
  dias: {
    2: { primero: 'Lentejas con verduras', segundo: 'Merluza a la romana', postre: 'Arroz con leche' },
    3: { primero: 'Ensaladilla', segundo: 'Carrilleras al vino', postre: 'Flan' },
    4: { primero: 'Cocido, la sopa', segundo: 'Cocido, lo demás', postre: 'Naranja con canela' },
    5: { primero: 'Arroz con sepia', segundo: 'Pollo al ajillo', postre: 'Tarta de queso' },
  },
};

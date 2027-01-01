// Pruebas con los datos de la demo. No pasan a las webs de clientes: allí mandan las de datos.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { total, cambia, euros, palotes, resumen, unidades } from '../src/comanda.js';
import { platos, menu } from '../src/carta.js';
test('suma sin errores de decimales', () => assert.equal(total({ cana: 3, pan: 1 }, platos), 11.1));
test('apuntar y quitar', () => { let c = cambia({}, 'cana', 1); c = cambia(c, 'cana', 1); assert.equal(unidades(c), 2); c = cambia(cambia(c, 'cana', -1), 'cana', -1); assert.deepEqual(c, {}); });
test('nunca baja de cero ni pasa de veinte', () => { assert.deepEqual(cambia({}, 'cana', -1), {}); assert.equal(cambia({ cana: 20 }, 'cana', 1).cana, 20); });
test('precios a la española', () => { assert.equal(euros(7.5), '7,50 €'); assert.equal(euros(14), '14 €'); });
test('un palote por unidad', () => assert.equal((palotes(7).d.match(/M/g) || []).length, 7));
test('resumen legible', () => assert.equal(resumen({ cana: 2, tarta: 1 }, platos), '2 Caña, 1 Tarta de queso'));
test('cada plato tiene id único, precio y alérgenos', () => { assert.equal(new Set(platos.map((p) => p.id)).size, platos.length); assert.ok(platos.every((p) => p.precio > 0 && Array.isArray(p.alergenos))); });
test('el menú solo ofrece días de la semana', () => assert.ok(Object.keys(menu.dias).every((d) => d >= 1 && d <= 7)));

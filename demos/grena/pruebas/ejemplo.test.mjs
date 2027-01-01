// Pruebas con los datos de la demo. No pasan a las webs de clientes: allí mandan las de datos.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { hornadas, proxima, diasDeEncargo, horasDeRecogida, total } from '../src/hornadas.js';
import n from '../src/negocio.js';
const h = n.horario;
test('un martes hay cinco hornadas', () => assert.deepEqual(hornadas(h, '2027-01-05').map((x) => x.hora), ['8:00', '10:00', '11:00', '12:30', '18:00']));
test('el domingo abre más tarde y no hay hornada de tarde', () => assert.deepEqual(hornadas(h, '2027-01-03').map((x) => x.hora), ['8:30', '10:00', '11:00', '12:30']));
test('lunes sin pan', () => assert.equal(hornadas(h, '2027-01-04').length, 0));
test('próxima hornada', () => { assert.equal(proxima(h, new Date('2027-01-05T10:30:00Z')).hora, '12:30'); assert.equal(proxima(h, new Date('2027-01-03T16:00:00Z')).cuando, 'el martes 5'); });
test('pasado el límite ya no se encarga para mañana', () => { assert.equal(diasDeEncargo(h, new Date('2027-01-07T17:00:00Z'))[0], '2027-01-08'); assert.equal(diasDeEncargo(h, new Date('2027-01-07T18:30:00Z'))[0], '2027-01-09'); });
test('nunca se ofrece lunes ni festivo', () => assert.ok(!diasDeEncargo(h, new Date('2027-01-02T09:00:00Z')).some((d) => ['2027-01-04', '2027-01-06'].includes(d))));
test('se recoge cuando ha salido todo', () => { assert.equal(horasDeRecogida(h, '2027-01-05', { hogaza: 1 })[0], '8:00'); assert.equal(horasDeRecogida(h, '2027-01-05', { hogaza: 1, barra: 2 })[0], '12:30'); });
test('suma exacta', () => assert.equal(total({ barra: 3, cruasan: 1 }), 6.9));

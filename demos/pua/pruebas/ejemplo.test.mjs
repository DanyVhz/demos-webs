// Pruebas con los datos de la demo. No pasan a las webs de clientes: allí mandan las de datos.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { puas, cabe, proximosDias, ocupadas } from '../src/agenda.js';
import negocio from '../src/negocio.js';
const h = negocio.horario, viernes = new Date('2027-01-01T15:00:00Z');
test('martes: veinte púas de 10:00 a 19:30', () => { const v = puas(h, '2027-01-05', viernes); assert.equal(v.length, 20); assert.equal(v[0].hora, '10:00'); assert.equal(v.at(-1).hora, '19:30'); });
test('hoy solo salen las horas que quedan', () => assert.equal(puas(h, '2027-01-01', viernes)[0].hora, '16:30'));
test('lunes y festivo sin púas', () => { assert.equal(puas(h, '2027-01-04', viernes).length, 0); assert.equal(puas(h, '2027-01-06', viernes).length, 0); });
test('los días propuestos están abiertos', () => assert.ok(proximosDias(h, 6, viernes).every((d) => !['lunes', 'domingo'].includes(d.dia) && d.iso !== '2027-01-06')));
test('una hora no cabe si la segunda púa está rota o no existe', () => { const v = [{ m: 600, libre: true }, { m: 630, libre: false }, { m: 660, libre: true }]; assert.ok(cabe(v, 0, 1)); assert.ok(!cabe(v, 0, 2)); assert.ok(!cabe(v, 2, 2)); });
test('los huecos de ejemplo no cambian entre visitas', () => assert.deepEqual(ocupadas('2027-01-05'), ocupadas('2027-01-05')));

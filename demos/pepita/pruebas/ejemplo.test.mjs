// Pruebas con los datos de la demo. No pasan a las webs de clientes: allí mandan las de datos.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { mete, saca, faltan, cambia, sorpresa, resumen, dias, limpia, total } from '../src/caja.js';
import n from '../src/negocio.js';
const v = (k) => Array(k).fill(null);
test('mete en el primer hueco y no se pasa', () => { let c = v(4); for (let i = 0; i < 6; i++) c = mete(c, 'limon'); assert.equal(c.length, 4); assert.equal(faltan(c), 0); c = mete(saca(c, 1), 'velvet'); assert.equal(c[1], 'velvet'); });
test('cambiar de seis a cuatro conserva las primeras', () => assert.deepEqual(cambia(['limon', null, 'velvet', 'doble', 'clasica', 'pistacho'], 4), ['limon', 'velvet', 'doble', 'clasica']));
test('cambiar de cuatro a seis deja huecos', () => assert.equal(faltan(cambia(['limon', null, null, null], 6)), 5));
test('la sorpresa no repite si puede', () => { const c = sorpresa(v(6)); assert.equal(new Set(c).size, 6); assert.equal(sorpresa(['limon', null, null, null])[0], 'limon'); });
test('resumen', () => assert.equal(resumen(['limon', 'limon', 'doble', null]), '2 Limón, 1 Doble choco'));
test('limpia lo guardado y suma', () => { const d = limpia({ caja: ['limon', null, 'x', null], para: 'a'.repeat(40), pedido: [{ caja: Array(4).fill('limon'), para: 'Ana' }, { caja: ['limon', null, null, null] }, { caja: Array(5).fill('limon') }] }); assert.equal(d.caja.length, 6); assert.equal(d.para.length, 28); assert.equal(d.pedido.length, 1); assert.equal(total([...d.pedido, { caja: Array(6).fill('limon') }]), 31); assert.equal(limpia(null), null); });
test('se recoge desde mañana, sin lunes ni festivos', () => { const d = dias(n.horario, new Date('2027-01-02T10:00:00Z')); assert.deepEqual(d.slice(0, 3).map((x) => x.iso), ['2027-01-03', '2027-01-05', '2027-01-07']); });
test('después de las seis, un día más', () => assert.equal(dias(n.horario, new Date('2027-01-12T17:30:00Z'))[0].iso, '2027-01-14'));

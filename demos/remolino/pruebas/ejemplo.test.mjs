// Pruebas con los datos de la demo. No pasan a las webs de clientes: allí mandan las de datos.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { cafeDe, precioDe, recogida, suma, linea, limpia } from '../src/cafes.js';
import n from '../src/negocio.js';
test('la leche decide el café', () => { assert.equal(cafeDe(0).id, 'solo'); assert.equal(cafeDe(20).id, 'cortado'); assert.equal(cafeDe(60).id, 'con-leche'); assert.equal(cafeDe(100).id, 'manchado'); });
test('la avena se cobra solo si hay leche', () => { assert.equal(precioDe(0, 'De avena'), 1.5); assert.equal(precioDe(26, 'De avena'), 2); assert.equal(precioDe(56, 'Entera'), 1.9); });
test('recogida hoy desde dentro de diez minutos', () => { const r = recogida(n.horario, new Date('2027-01-05T10:03:00Z')); assert.equal(r.cuando, 'hoy'); assert.equal(r.horas[0], '11:20'); assert.equal(r.horas.at(-1), '19:40'); });
test('ya cerrado: mañana', () => { const r = recogida(n.horario, new Date('2027-01-07T20:00:00Z')); assert.equal(r.cuando, 'mañana'); assert.equal(r.horas[0], '8:00'); });
test('víspera de festivo salta al siguiente día', () => assert.equal(recogida(n.horario, new Date('2027-01-05T20:00:00Z')).cuando, 'el jueves'));
test('suma', () => assert.equal(suma({ 'cafe|cortado|Entera': 3, 'bolsa|En grano': 1 }), 16.3));
test('cada línea con su nombre y su precio', () => { assert.deepEqual(linea('cafe|cortado|De avena'), { nombre: 'Cortado, leche de avena', precio: 2 }); assert.deepEqual(linea('cafe|solo'), { nombre: 'Solo', precio: 1.5 }); assert.equal(linea('cafe|solo|Entera'), null); assert.equal(linea('bolsa|Molido fino'), null); });
test('limpia pedidos guardados que ya no valen', () => assert.deepEqual(limpia({ 'cafe|solo': 2, 'cafe|moka|Entera': 1, 'bolsa|En grano': 99 }), { 'cafe|solo': 2 }));

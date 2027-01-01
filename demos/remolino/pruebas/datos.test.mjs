import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { cafes, leches, moliendas, bolsa } from '../src/cafes.js';
const hay = (f) => assert.ok(fs.existsSync(new URL('../src/img/' + f, import.meta.url)), 'Falta la foto src/img/' + f);
const unicos = (l) => assert.equal(new Set(l.map((x) => x.id)).size, l.length, 'Hay algún id repetido');
const precio = (x) => assert.ok(typeof x.precio === 'number' && x.precio > 0, 'Precio mal escrito en ' + x.nombre);
test('cafés ordenados de menos a más leche, con precio', () => { unicos(cafes); cafes.forEach(precio); cafes.forEach((c, i) => assert.ok(c.leche >= 0 && c.leche <= 84 && (!i || c.leche > cafes[i - 1].leche), 'Revisa la leche de ' + c.nombre)); });
test('leches, moliendas y bolsa', () => { assert.ok(leches.length && leches.every((l) => l.mas >= 0)); assert.ok(moliendas.length); precio(bolsa); ['arriba.jpg', 'mesa.jpg', 'bolsa.jpg'].forEach(hay); });

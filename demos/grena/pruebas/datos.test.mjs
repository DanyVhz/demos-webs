import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { panes } from '../src/hornadas.js';
const hay = (f) => assert.ok(fs.existsSync(new URL('../src/img/' + f, import.meta.url)), 'Falta la foto src/img/' + f);
const unicos = (l) => assert.equal(new Set(l.map((x) => x.id)).size, l.length, 'Hay algún id repetido');
const precio = (x) => assert.ok(typeof x.precio === 'number' && x.precio > 0, 'Precio mal escrito en ' + x.nombre);
test('cada pan con precio, alérgenos, foto y hora de salida', () => { unicos(panes); for (const p of panes) { precio(p); assert.ok(p.alergenos && p.foto && p.peso, 'Faltan datos en ' + p.nombre); hay(p.id + '.jpg'); assert.ok(p.sale.length, p.nombre + ' no sale nunca del horno'); p.sale.forEach((h) => assert.match(h, /^\d{1,2}:\d\d$/)); } });

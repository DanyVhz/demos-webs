import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { servicios, cogidas } from '../src/servicios.js';
const hay = (f) => assert.ok(fs.existsSync(new URL('../src/img/' + f, import.meta.url)), 'Falta la foto src/img/' + f);
const unicos = (l) => assert.equal(new Set(l.map((x) => x.id)).size, l.length, 'Hay algún id repetido');
const precio = (x) => assert.ok(typeof x.precio === 'number' && x.precio > 0, 'Precio mal escrito en ' + x.nombre);
test('servicios completos', () => { unicos(servicios); for (const s of servicios) { precio(s); assert.ok(Number.isInteger(s.tramos) && s.tramos > 0, 'tramos debe ser 1, 2, 3… en ' + s.nombre); hay(s.foto + '.webp'); } });
test('horas cogidas bien escritas', () => { for (const [d, l] of Object.entries(cogidas)) { assert.match(d, /^\d{4}-\d\d-\d\d$/); l.forEach((h) => assert.match(h, /^\d{1,2}:(00|30)$/)); } });

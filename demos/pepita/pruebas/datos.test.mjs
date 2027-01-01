import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { sabores, tamanos } from '../src/caja.js';
const hay = (f) => assert.ok(fs.existsSync(new URL('../src/img/' + f, import.meta.url)), 'Falta la foto src/img/' + f);
const unicos = (l) => assert.equal(new Set(l.map((x) => x.id)).size, l.length, 'Hay algún id repetido');
const precio = (x) => assert.ok(typeof x.precio === 'number' && x.precio > 0, 'Precio mal escrito en ' + x.nombre);
test('cada sabor con ingredientes, alérgenos y foto', () => { unicos(sabores); for (const s of sabores) { assert.ok(s.texto && s.tiene, 'Faltan datos en ' + s.nombre); assert.match(s.fondo, /^#[0-9a-f]{6}$/i); hay(s.id + '.webp'); } });
test('hay caja dibujada para cada tamaño', () => { assert.deepEqual(Object.keys(tamanos), ['4', '6']); assert.ok(Object.values(tamanos).every((p) => p > 0)); });

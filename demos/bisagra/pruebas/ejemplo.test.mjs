// Pruebas con los datos de la demo. No pasan a las webs de clientes: allí mandan las de datos.test.mjs.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { zonas, pasos } from '../src/zonas.js';
const m = fs.readFileSync(new URL('../src/maniqui.js', import.meta.url), 'utf8');
test('cada zona tiene su gesto en el maniquí', () => zonas.forEach((z) => assert.match(m, new RegExp(`\\b${z.junta}: \\['`), z.junta)));
test('cada paso tiene su postura', () => pasos.forEach((p) => assert.match(m, new RegExp(`\\n  ${p.pose}: \\{`), p.pose)));
test('los minutos de la visita suman una hora', () => assert.equal(pasos.reduce((s, p) => s + parseInt(p.min), 0), 60));

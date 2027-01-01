import test from 'node:test';
import assert from 'node:assert/strict';
import { estadoAhora, agrupado } from '../src/nucleo/horario.js';
import { error, telefonoValido, redacta, enlaceWhatsapp } from '../src/nucleo/mensaje.js';
import { fichaNegocio, seguro } from '../src/nucleo/seo.js';
import negocio from '../src/negocio.js';

const h = { zona: 'Europe/Madrid', semana: { 1: [['10:00', '14:00'], ['17:00', '20:00']], 2: [['10:00', '14:00']], 3: [], 4: [], 5: [['20:00', '02:00']], 6: [], 7: [] }, cierres: [{ fecha: '2027-01-11' }] };
const en = (iso) => estadoAhora(h, new Date(iso)); // enero: Madrid = UTC+1

test('abierto por la mañana', () => assert.deepEqual(en('2027-01-04T10:00:00Z'), { abierto: true, texto: 'Abierto hasta las 14:00' }));
test('cerrado a mediodía, abre hoy', () => assert.equal(en('2027-01-04T14:30:00Z').texto, 'Cerrado. Abre hoy a las 17:00'));
test('la hora de cierre ya es cerrado', () => assert.equal(en('2027-01-04T13:00:00Z').abierto, false));
test('abre mañana', () => assert.equal(en('2027-01-04T20:00:00Z').texto, 'Cerrado. Abre mañana a las 10:00'));
test('salta días cerrados', () => assert.equal(en('2027-01-05T18:00:00Z').texto, 'Cerrado. Abre el viernes a las 20:00'));
test('turno que pasa de medianoche', () => assert.equal(en('2027-01-08T23:30:00Z').texto, 'Abierto hasta las 2:00'));
test('después de ese turno, cerrado', () => assert.equal(en('2027-01-09T01:30:00Z').abierto, false));
test('cierre puntual', () => assert.equal(en('2027-01-11T10:00:00Z').texto, 'Cerrado. Abre mañana a las 10:00'));
test('horario de verano', () => assert.equal(estadoAhora(h, new Date('2027-07-05T08:30:00Z')).abierto, true));
test('sin horario', () => assert.equal(estadoAhora({ zona: 'Europe/Madrid', semana: {} }).texto, 'Cerrado temporalmente'));
test('agrupa días iguales', () => assert.deepEqual(agrupado(h.semana).map((g) => g.dias), ['Lunes', 'Martes', 'Miércoles y jueves', 'Viernes', 'Sábado y domingo']));

test('teléfonos', () => { for (const t of ['600 000 000', '+34 600-000-000', '(091) 555 12 34']) assert.ok(telefonoValido(t), t); for (const t of ['123', '600 00a 000', '']) assert.ok(!telefonoValido(t), t); });
test('campos obligatorios y formatos', () => {
  assert.equal(error({ obligatorio: true }, '  '), 'Rellena este dato.');
  assert.equal(error({}, ''), '');
  assert.match(error({ tipo: 'email', obligatorio: true }, 'ana@'), /Revisa el correo/);
  assert.equal(error({ tipo: 'email' }, 'ana@correo.es'), '');
});
test('mensaje sin campos vacíos', () => assert.equal(redacta('Hola', [['Nombre', 'Ana'], ['Nota', '']]), 'Hola\nNombre: Ana'));
test('enlace de WhatsApp', () => assert.equal(enlaceWhatsapp('+34 600', 'a & b\nñ'), 'https://wa.me/34600?text=a%20%26%20b%0A%C3%B1'));
test('la ficha de Google no lleva huecos', () => { const f = fichaNegocio(negocio, 'x'); assert.ok(!Object.values(f).includes('')); assert.ok(!('geo' in f)); });
test('el JSON no puede cerrar el script', () => assert.ok(!seguro({ a: '</script>' }).includes('</script')));

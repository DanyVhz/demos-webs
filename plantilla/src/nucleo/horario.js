// Calcula si el negocio está abierto en su propia zona horaria, aunque el visitante esté en otra.
export const DIAS = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo'];
const min = (h) => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };
const sumaDias = (iso, n) => new Date(Date.parse(iso + 'T12:00:00Z') + n * 864e5).toISOString().slice(0, 10);
const diaSemana = (iso) => ((new Date(iso + 'T12:00:00Z').getUTCDay() + 6) % 7) + 1;

export function enZona(fecha, zona) {
  const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', {
    timeZone: zona, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
  }).formatToParts(fecha).map((x) => [x.type, x.value]));
  return { iso: `${p.year}-${p.month}-${p.day}`, minutos: Number(p.hour) * 60 + Number(p.minute) };
}

export function tramosDe(horario, iso) {
  if (horario.cierres?.some((c) => c.fecha === iso)) return [];
  return (horario.semana[diaSemana(iso)] || []).map(([a, c]) => {
    const abre = min(a); let cierra = min(c);
    if (cierra <= abre) cierra += 1440; // pasa de medianoche
    return { abre, cierra, a, c };
  });
}

export function estadoAhora(horario, fecha = new Date()) {
  const { iso, minutos } = enZona(fecha, horario.zona);
  const deAyer = tramosDe(horario, sumaDias(iso, -1)).find((t) => t.cierra > 1440 && minutos < t.cierra - 1440);
  const deHoy = tramosDe(horario, iso).find((t) => minutos >= t.abre && minutos < t.cierra);
  const actual = deAyer || deHoy;
  if (actual) return { abierto: true, texto: `Abierto hasta ${hora(actual.c)}` };
  for (let n = 0; n < 15; n++) {
    const d = sumaDias(iso, n);
    const t = tramosDe(horario, d).find((x) => n > 0 || x.abre > minutos);
    if (!t) continue;
    const cuando = n === 0 ? 'hoy' : n === 1 ? 'mañana' : n < 7 ? `el ${DIAS[diaSemana(d) - 1]}` : `el ${Number(d.slice(8))}/${Number(d.slice(5, 7))}`;
    return { abierto: false, texto: `Cerrado. Abre ${cuando} a ${hora(t.a)}` };
  }
  return { abierto: false, texto: 'Cerrado temporalmente' };
}
const hora = (h) => (/^0?1:/.test(h) ? 'la ' : 'las ') + h.replace(/^0(?=\d)/, '');

// Agrupa días seguidos con el mismo horario: "Lunes a jueves".
export function agrupado(semana) {
  const grupos = [];
  for (let d = 1; d <= 7; d++) {
    const t = (semana[d] || []).map((x) => x.join(' – ')), clave = t.join('|'), u = grupos.at(-1);
    if (u && u.clave === clave) u.fin = d; else grupos.push({ ini: d, fin: d, clave, tramos: t });
  }
  return grupos.map((g) => {
    const a = DIAS[g.ini - 1], b = DIAS[g.fin - 1];
    const dias = g.ini === g.fin ? a : `${a} ${g.fin - g.ini === 1 ? 'y' : 'a'} ${b}`;
    return { dias: dias[0].toUpperCase() + dias.slice(1), tramos: g.tramos };
  });
}

if (typeof document !== 'undefined') {
  for (const el of document.querySelectorAll('[data-horario]')) {
    const h = JSON.parse(el.dataset.horario);
    const pinta = () => { const e = estadoAhora(h); el.textContent = e.texto; el.dataset.abierto = e.abierto; };
    pinta(); setInterval(pinta, 60000);
  }
}

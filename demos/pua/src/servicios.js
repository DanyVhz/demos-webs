// Cada tramo son 30 minutos: una púa. Un servicio de 60 minutos ocupa dos púas seguidas.
export const servicios = [
  { id: 'corte', nombre: 'Corte', precio: 16, tramos: 1, foto: 'tijera', texto: 'Tijera o máquina, lavado y peinado.' },
  { id: 'barba', nombre: 'Barba', precio: 12, tramos: 1, foto: 'navaja', texto: 'Perfilado a navaja y toalla caliente.' },
  { id: 'completo', nombre: 'Corte y barba', precio: 25, tramos: 2, foto: 'brocha', texto: 'Los dos, sin prisa. Te sale tres euros mejor.' },
];
// Horas ya dadas, por día. La web no las descuenta sola: confirma siempre la cita por teléfono.
export const cogidas = { /* '2027-01-12': ['10:00', '17:30'] */ };

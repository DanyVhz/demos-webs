// Maniquí articulado construido por código: piezas torneadas colgadas unas de otras.
import * as T from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const V = (x, y, z) => new T.Vector3(x, y, z), g = Math.PI / 180;
// Posturas: giros en grados por articulación [x, y, z]. Lo que no aparece está recto.
export const POSES = {
  recto: { hombroD: [0, 0, -9], hombroI: [0, 0, 9], codoD: [-12, 0, 0], codoI: [-12, 0, 0], caderaD: [0, 0, -3], caderaI: [0, 0, 3] },
  molesta: { cintura: [7, 0, 15], pecho: [6, 4, 9], cuello: [16, 22, 12], hombroD: [10, 120, 24], codoD: [-66, 0, 0], hombroI: [-22, 0, 7], codoI: [-20, 0, 0], caderaD: [-4, 0, -5], rodillaD: [8, 0, 0], caderaI: [6, 0, 4], rodillaI: [4, 0, 0] },
  habla: { pecho: [0, 12, 0], cuello: [2, 14, -6], hombroD: [-30, 0, -14], codoD: [-108, 20, 0], hombroI: [-14, 0, 16], codoI: [-84, -40, 0], caderaI: [2, 0, 6], caderaD: [-4, 0, -4] },
  sube: { cintura: [-5, 0, 0], pecho: [-7, 0, 0], cuello: [-16, 0, 0], hombroD: [-168, 0, -16], hombroI: [-172, 0, 16], codoD: [-10, 0, 0], codoI: [-8, 0, 0], caderaD: [0, 0, -7], caderaI: [0, 0, 7] },
  sentadilla: { cadera: [26, 0, 0], cintura: [4, 0, 0], pecho: [-4, 0, 0], cuello: [-18, 0, 0], caderaD: [-112, 0, -12], caderaI: [-112, 0, 12], rodillaD: [112, 0, 0], rodillaI: [112, 0, 0], tobilloD: [-26, 0, 0], tobilloI: [-26, 0, 0], hombroD: [-112, 0, -5], hombroI: [-112, 0, 5], codoD: [-8, 0, 0], codoI: [-8, 0, 0] },
  zancada: { cadera: [3, 0, 0], pecho: [0, 10, 0], cuello: [0, -10, 0], caderaD: [-82, 0, -4], rodillaD: [86, 0, 0], tobilloD: [-7, 0, 0], caderaI: [22, 0, 4], rodillaI: [66, 0, 0], tobilloI: [34, 0, 0], hombroD: [34, 0, -10], codoD: [-84, 0, 0], hombroI: [-38, 0, 10], codoI: [-84, 0, 0] },
};
// Gesto que hace cada zona al señalarla
const GESTO = { cuello: ['cuello', 'z', 20], hombroD: ['hombroD', 'x', -60], cintura: ['cintura', 'z', -16], codoD: ['codoD', 'x', -50], munecaD: ['munecaD', 'x', -50], caderaD: ['caderaD', 'x', -46], rodillaD: ['rodillaD', 'x', 62], tobilloD: ['tobilloD', 'x', 28] };

function madera() {
  const c = document.createElement('canvas'); c.width = 512; c.height = 1024; const x = c.getContext('2d');
  x.fillStyle = '#dfa45c'; x.fillRect(0, 0, 512, 1024); let s = 5; const r = () => ((s = (s * 16807) % 2147483647) / 2147483647);
  for (let i = 0; i < 210; i++) {
    const a = r() * 512, w = .6 + r() * 3.4, b = r() * 22; x.strokeStyle = r() > .35 ? `rgba(160,96,38,${.07 + r() * .17})` : `rgba(255,226,170,${.1 + r() * .2})`; x.lineWidth = w; x.beginPath();
    for (let y = -10; y <= 1034; y += 30) { const q = a + Math.sin(y / 170 + b) * (5 + b * .5); y < 0 ? x.moveTo(q, y) : x.lineTo(q, y); } x.stroke();
  }
  const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.wrapS = t.wrapT = T.RepeatWrapping; t.anisotropy = 4; return t;
}

export function creaManiqui(canvas, { calma = false } = {}) {
  const R = new T.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  R.shadowMap.enabled = true; R.shadowMap.type = T.PCFShadowMap; R.toneMapping = T.ACESFilmicToneMapping; R.toneMappingExposure = 1.02;
  const E = new T.Scene(), pm = new T.PMREMGenerator(R); E.environment = pm.fromScene(new RoomEnvironment(), .04).texture; E.environmentIntensity = .55;
  const cam = new T.PerspectiveCamera(24, 1, 1, 60);
  const sol = new T.DirectionalLight('#fff3dc', 3.1); sol.position.set(-5, 11, 8); sol.castShadow = true; sol.shadow.mapSize.set(1024, 1024); sol.shadow.radius = 5; sol.shadow.bias = -.0006; sol.shadow.normalBias = .03; Object.assign(sol.shadow.camera, { left: -5, right: 5, top: 9, bottom: -3, near: 2, far: 28 }); E.add(sol);
  const suelo = new T.Mesh(new T.PlaneGeometry(30, 30), new T.ShadowMaterial({ color: '#7a4a00', opacity: .34 })); suelo.rotation.x = -Math.PI / 2; suelo.receiveShadow = true; E.add(suelo);

  const tx = madera(), claro = new T.MeshPhysicalMaterial({ map: tx, roughness: .48, clearcoat: .35, clearcoatRoughness: .35 }), bola = new T.MeshPhysicalMaterial({ map: tx, color: '#cf9a62', roughness: .42, clearcoat: .4, clearcoatRoughness: .3 });
  const banda = new T.MeshStandardMaterial({ color: '#e02f22', roughness: .62 });
  const J = {}, mallas = [];
  const malla = (geo, m, padre, pos) => { const o = new T.Mesh(geo, m); o.castShadow = o.receiveShadow = true; if (pos) o.position.copy(pos); padre.add(o); mallas.push(o); return o; };
  const junta = (n, padre, pos, r) => { const q = new T.Group(); q.position.copy(pos); padre.add(q); q.userData = { n, r, base: new T.Euler() }; J[n] = q; if (r) malla(new T.SphereGeometry(r, 32, 24), bola, q); return q; };
  const torneado = (pts, esc = [1, 1, 1]) => { const c = new T.SplineCurve(pts.map(([r, y]) => new T.Vector2(r, y))).getPoints(40); c[0].x = c.at(-1).x = .0001; const q = new T.LatheGeometry(c, 40); q.scale(...esc); q.computeVertexNormals(); return q; };
  const hueso = (L, a, b, c) => torneado([[0, -.1], [a * .8, -.13], [a, -.24], [b, -L * .45], [c, -L + .22], [c * .84, -L + .12], [0, -L + .1]]);

  const raiz = new T.Group(), cuerpo = new T.Group(); E.add(raiz); raiz.add(cuerpo);
  const cadera = junta('cadera', cuerpo, V(0, 3.78, 0));
  malla(torneado([[0, .36], [.34, .34], [.47, .12], [.5, -.12], [.36, -.34], [0, -.38]], [1, 1, .72]), claro, cadera);
  const cintura = junta('cintura', cadera, V(0, .46, 0), .27), pecho = junta('pecho', cintura, V(0, .2, 0));
  malla(torneado([[0, -.02], [.3, 0], [.43, .22], [.56, .72], [.58, 1.02], [.42, 1.3], [.2, 1.38], [0, 1.39]], [1, 1, .66]), claro, pecho);
  const cuello = junta('cuello', pecho, V(0, 1.47, 0), .17);
  malla(torneado([[0, .1], [.2, .13], [.31, .36], [.38, .72], [.3, 1.04], [.13, 1.17], [0, 1.19]], [1, 1, 1.1]), claro, cuello, V(0, .02, .05));
  for (const [s, k] of [[-1, 'D'], [1, 'I']]) { // D = su derecha
    const h = junta('hombro' + k, pecho, V(s * .72, 1.08, 0), .21); malla(hueso(1.3, .185, .175, .125), claro, h);
    const c = junta('codo' + k, h, V(0, -1.3, 0), .15); malla(hueso(1.18, .15, .145, .085), claro, c);
    const m = junta('muneca' + k, c, V(0, -1.18, 0), .1); const mano = torneado([[0, -.06], [.1, -.09], [.16, -.3], [.13, -.52], [.05, -.64], [0, -.65]], [1, 1, .5]); mano.rotateY(Math.PI / 2); malla(mano, claro, m); const pul = malla(new T.CapsuleGeometry(.042, .17, 6, 12), claro, m, V(0, -.24, .17)); pul.rotation.x = -.5;
    const q = junta('cadera' + k, cadera, V(s * .29, -.3, 0), .22); malla(hueso(1.62, .25, .215, .15), claro, q);
    const r = junta('rodilla' + k, q, V(0, -1.62, 0), .17); malla(hueso(1.48, .165, .175, .095), claro, r);
    const t = junta('tobillo' + k, r, V(0, -1.48, 0), .125); const pie = new T.SphereGeometry(1, 36, 24); pie.scale(.2, .2, .46); const a = pie.attributes.position; for (let i = 0; i < a.count; i++) if (a.getY(i) < -.1) a.setY(i, -.1); pie.computeVertexNormals(); malla(pie, claro, t, V(0, -.14, .2));
  }

  /* ---------- Estado ---------- */
  const meta = {}, act = {}; for (const n in J) { meta[n] = [0, 0, 0]; act[n] = { p: [0, 0, 0], v: [0, 0, 0] }; }
  let pose = 'molesta', sel = null, aro = null, giro = .5, vg = 0, girando = false, manual = {}, gesto = 0, sucio = 3, aGiro = null, calidad = 1, lentos = 0, antes = 0;
  const pon = (n) => { for (const k in meta) meta[k] = (POSES[n][k] || [0, 0, 0]).map((x) => x * g); };
  const aplica = () => { for (const n in J) { if (manual[n]) { if (J[n].quaternion.angleTo(manual[n]) > .002) { J[n].quaternion.slerp(manual[n], .35); sucio = Math.max(sucio, 1); } } else { J[n].quaternion.setFromEuler(J[n].rotation.set(...act[n].p)); } } };
  const aro3d = (n) => { aro?.removeFromParent(); aro = null; if (!n) return; const r = J[n].userData.r || .2, q = { cintura: [1.45, .09], cuello: [1.35, .07] }[n] || [1.28, .065]; aro = new T.Mesh(new T.CylinderGeometry(r * q[0], r * q[0], r * 1.05, 40, 1, true), banda); aro.material.side = T.DoubleSide; aro.castShadow = true; J[n].add(aro); };

  function mide() { const c = canvas.getBoundingClientRect(); if (!c.width) return; R.setPixelRatio(Math.min(devicePixelRatio, innerWidth < 800 ? 1.75 : 2) * calidad); R.setSize(c.width, c.height, false); cam.aspect = c.width / c.height; const alto = 8.3, ancho = 5.4, d = Math.max(alto / 2, ancho / 2 / cam.aspect) / Math.tan(cam.fov / 2 * g); cam.position.set(0, 4.5, d + 1); cam.lookAt(0, 3.62, 0); cam.updateProjectionMatrix(); sucio = 3; }
  const ro = new ResizeObserver(mide); ro.observe(canvas); mide();

  function paso(dt) {
    let mov = sucio > 0; sucio--; dt = Math.min(dt, .033);
    if (gesto > 0) { gesto = Math.max(0, gesto - dt / 1.9); mov = true; }
    for (const n in act) for (let i = 0; i < 3; i++) {
      let m = meta[n][i]; const G = sel && GESTO[sel]; if (G && gesto > 0 && G[0] === n && 'xyz'[i] === G[1]) m += Math.sin((1 - gesto) * Math.PI * 2) ** 2 * G[2] * g;
      const a = act[n]; if (calma) { a.p[i] = m; continue; }
      a.v[i] += ((m - a.p[i]) * 62 - a.v[i] * 11) * dt; a.p[i] += a.v[i] * dt; if (Math.abs(a.v[i]) > .002 || Math.abs(m - a.p[i]) > .001) mov = true;
    }
    if (aGiro !== null && !girando) { giro += (aGiro - giro) * (calma ? 1 : Math.min(1, dt * 5)); mov = true; if (Math.abs(aGiro - giro) < .002) aGiro = null; }
    if (!girando && Math.abs(vg) > .0004) { giro += vg; vg *= .94; mov = true; }
    if (!mov) return false;
    raiz.rotation.y = giro; cuerpo.position.y = 0; aplica(); raiz.updateMatrixWorld(true);
    // los pies siempre tocan el suelo
    let min = 9; for (const k of ['tobilloD', 'tobilloI']) for (const z of [-.16, .2, .58]) min = Math.min(min, J[k].localToWorld(V(0, -.24, z)).y); cuerpo.position.y = -min; raiz.updateMatrixWorld(true);
    R.render(E, cam);
    // Si el equipo no llega, menos resolución antes que tirones.
    const t = performance.now(), d = t - antes; antes = t; if (d < 250) { lentos = d > 30 ? lentos + 1 : Math.max(0, lentos - 1); if (lentos > 8 && calidad > .5) { calidad = Math.max(.5, calidad - .25); lentos = 0; mide(); R.render(E, cam); } }
    return true;
  }

  /* ---------- Tocar y mover ---------- */
  const rc = new T.Raycaster(), p2 = new T.Vector2(), plano = new T.Plane(), pt = V(0, 0, 0);
  const apunta = (e) => { const c = canvas.getBoundingClientRect(); p2.set((e.clientX - c.left) / c.width * 2 - 1, -(e.clientY - c.top) / c.height * 2 + 1); rc.setFromCamera(p2, cam); };
  const ZONA = ['cuello', 'hombroD', 'hombroI', 'cintura', 'codoD', 'codoI', 'munecaD', 'munecaI', 'caderaD', 'caderaI', 'rodillaD', 'rodillaI', 'tobilloD', 'tobilloI'];
  const cerca = (p) => { let b = null, d = 9; for (const n of ZONA) { const q = J[n].getWorldPosition(V(0, 0, 0)).distanceTo(p); if (q < d) { d = q; b = n; } } return b; };
  const CADENA = { codo: ['hombro'], muneca: ['codo', 'hombro'], rodilla: ['cadera'], tobillo: ['rodilla', 'cadera'] };
  let s = null, alTocar = () => {};
  canvas.addEventListener('pointerdown', (e) => {
    apunta(e); const h = rc.intersectObjects(mallas, false)[0]; s = { x: e.clientX, y: e.clientY, h, giro, movido: false }; if (!h && e.pointerType === 'touch') { s.libre = true; }
    if (h) { const n = cerca(h.point), k = n.slice(0, -1), lado = n.at(-1), cad = CADENA[k]; if (cad) { s.cad = cad.map((c) => c + lado); s.fin = n; cam.getWorldDirection(pt); plano.setFromNormalAndCoplanarPoint(pt.clone(), J[n].getWorldPosition(V(0, 0, 0))); } s.junta = n; }
    canvas.setPointerCapture(e.pointerId); girando = true; vg = 0; aGiro = null;
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!s) { if (e.pointerType === 'mouse') { apunta(e); canvas.style.cursor = rc.intersectObjects(mallas, false).length ? 'pointer' : 'grab'; } return; }
    const dx = e.clientX - s.x, dy = e.clientY - s.y; if (!s.movido && Math.hypot(dx, dy) < 7) return; s.movido = true; canvas.style.cursor = 'grabbing';
    if (s.cad) { apunta(e); const obj = rc.ray.intersectPlane(plano, V(0, 0, 0)); if (obj) ik(s.cad, s.fin, obj); } else { const n = s.giro + dx * .009; vg = (n - giro) * .6; giro = n; }
    sucio = 2;
  });
  const fin = () => { if (!s) return; girando = false; canvas.style.cursor = ''; if (!s.movido && s.junta) alTocar(s.junta); s = null; };
  canvas.addEventListener('pointerup', fin); canvas.addEventListener('pointercancel', () => { s = null; girando = false; });
  function ik(cad, fin, obj) { // CCD: cada articulación gira lo justo para acercar la punta al dedo
    const a = V(0, 0, 0), b = V(0, 0, 0), c = V(0, 0, 0), q = new T.Quaternion(), w = new T.Quaternion(), pq = new T.Quaternion();
    for (let k = 0; k < 6; k++) for (const n of cad) {
      const o = J[n]; o.getWorldPosition(a); J[fin].getWorldPosition(b).sub(a).normalize(); c.copy(obj).sub(a).normalize(); q.setFromUnitVectors(b, c); o.getWorldQuaternion(w); o.parent.getWorldQuaternion(pq); o.quaternion.copy(pq.invert().multiply(q.multiply(w))); manual[n] = o.quaternion.clone(); o.updateMatrixWorld(true);
    }
  }

  return {
    paso, escena: E, camara: cam, juntas: J,
    pose(n, quieto) { if (n === pose && !Object.keys(manual).length) return; pose = n; for (const k in manual) { const e = new T.Euler().setFromQuaternion(J[k].quaternion); act[k].p = [e.x, e.y, e.z]; act[k].v = [0, 0, 0]; } manual = {}; pon(n); if (quieto) for (const k in act) act[k].p = [...meta[k]]; sucio = 3; },
    marca(n) { sel = n; aro3d(n); gesto = n && !calma ? 1 : 0; sucio = 3; },
    gira(a) { aGiro = a; vg = 0; sucio = 3; },
    alTocar(f) { alTocar = f; }, foto() { sucio = 1; paso(0); return canvas.toDataURL('image/png'); },
    inicia() { pon(pose); for (const k in act) act[k].p = [...meta[k]]; sucio = 3; }, despierta() { sucio = 3; },
  };
}

// FRONTLINE — 3D first-person engine (three.js r159, MIT)
'use strict';
const E = (() => {
const V3 = THREE.Vector3;
let R, scene, cam, clock, world, P, M, ui, audio, rnd;
const solids = [];      // AABB {x0,x1,y0,y1,z0,z1}
let clearZones = [], M_plumes = [], plumeT = 0;     // [x,z,r] areas kept free of generated props
const actors = [];      // soldiers (enemy + ally)
const drones = [], fx = [], shells = [], tracers = [], nades = [], rockets = [], vehicles = [];
let running = false, paused = false, onEnd = null, mobile = false;
const keys = {}, touch = { mx: 0, my: 0, lookX: 0, lookY: 0, fire: false, ads: false };
let yaw = 0, pitch = 0, shake = 0, kick = 0;

// ---------- random ----------
function mulberry(a) { return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const rr = (a, b) => a + (b - a) * rnd();
const ri = (a, b) => Math.floor(rr(a, b + 1));
const pick = a => a[Math.floor(rnd() * a.length)];

// ---------- materials ----------
const MATS = {};
function mat(c, o = {}) { const k = c + JSON.stringify(o); return MATS[k] || (MATS[k] = (G.lowEnd ? new THREE.MeshLambertMaterial(Object.assign({ color: c }, o)) : new THREE.MeshStandardMaterial(Object.assign({ color: c, roughness: 0.85 }, o)))); }
const BOX = new THREE.BoxGeometry(1, 1, 1);
// color: hex number, or texture key string, or [key, tintHex]
function addBox(x, y, z, w, h, d, color, solid = true, rotY = 0, force = false, ts = 2) {
  if (!force) for (const [cx, cz, cr] of clearZones) if (Math.hypot(x - cx, z - cz) < cr + Math.max(w, d) / 2) return new THREE.Object3D();
  let m;
  if (typeof color === 'number') { m = new THREE.Mesh(BOX, mat(color)); m.scale.set(w, h, d); }
  else { const [k, tint] = Array.isArray(color) ? color : [color]; m = new THREE.Mesh(G.boxGeo(w, h, d, ts), G.M(k, tint !== undefined ? { color: tint } : {})); }
  m.position.set(x, y + h / 2, z); m.rotation.y = rotY; m.castShadow = h > 0.3; m.receiveShadow = true;
  world.add(m);
  if (solid) {
    if (rotY) { const c = Math.abs(Math.cos(rotY)), s = Math.abs(Math.sin(rotY)); const ww = w * c + d * s, dd = w * s + d * c; w = ww; d = dd; }
    solids.push({ x0: x - w / 2, x1: x + w / 2, y0: y, y1: y + h, z0: z - d / 2, z1: z + d / 2, rot: rotY });
  }
  return m;
}

// ---------- world generation ----------
const PAL = {
  day:   { top: 0x6f8fb4, bot: 0xb9c6d0, fog: 0xb4c6d4, near: 45, far: 330, hemi: 0.7, sun: 3.6, sunC: 0xffe6c0, exp: 0.88, ground: 'grass', sky: 'sky_day', sunDir: [0.62, 0.52, 0.42], fx: { zen: 0x2f66ad, hor: 0xb9cfe0, sc: 0xffdca8, cov: 0.5 } },
  dusk:  { top: 0x3c3c5a, bot: 0xc88a62, fog: 0x8c6e62, near: 25, far: 230, hemi: 0.5, sun: 1.6, sunC: 0xffa66a, exp: 1.25, ground: 'grass', sky: 'sky_dusk', sunDir: [0.8, 0.12, -0.3] },
  night: { top: 0x05070c, bot: 0x1a2232, fog: 0x121822, near: 8, far: 85, hemi: 0.5, sun: 0.7, sunC: 0x9fb4ff, exp: 1.75, ground: 'grass', sky: 'sky_night', sunDir: [-0.3, 0.6, -0.5] },
  snow:  { top: 0x8e9aa8, bot: 0xd6dbe0, fog: 0xcfd5db, near: 22, far: 190, hemi: 0.85, sun: 1.3, sunC: 0xf4f6ff, exp: 0.95, ground: 'snow', sky: 'sky_day', sunDir: [0.4, 0.5, 0.4] },
  mud:   { top: 0x5e646c, bot: 0x9da3a8, fog: 0x8f969c, near: 20, far: 180, hemi: 0.7, sun: 0.9, sunC: 0xe8e8e8, exp: 1.0, ground: 'mud', sky: 'sky_day', sunDir: [0.3, 0.8, 0.2] },
};
let sunLight = null, weather = null, skyMesh = null;
const ENV = {};
function envFor(k) { // reflections from the sky image
  const t = G.T[k]; if (!t || !R) return null; if (ENV[k]) return ENV[k];
  try { const pm = new THREE.PMREMGenerator(R); ENV[k] = pm.fromEquirectangular(t).texture; pm.dispose(); } catch (e) { return null; } return ENV[k];
}
function envSky(sd, fx) { if (ENV.day) return ENV.day; if (!R || mobile) return envFor('sky_day'); try { const sc = new THREE.Scene(); sc.add(G.daySky(sd, fx)); const gm = new THREE.Mesh(new THREE.CircleGeometry(300, 24), new THREE.MeshBasicMaterial({ color: 0x4a4632 })); gm.rotation.x = -Math.PI / 2; gm.position.y = -8; sc.add(gm); const pm = new THREE.PMREMGenerator(R); ENV.day = pm.fromScene(sc, 0, 0.5, 500).texture; pm.dispose(); } catch (e) { return envFor('sky_day'); } return ENV.day; }
let mist = [], ash = null, grade = null;
function atmosphere(o, pal, sd) {
  mist = []; ash = null; const night = o.time === 'night', dusk = o.time === 'dusk';
  grade = { tint: dusk ? [1.05, 0.985, 0.93] : night ? [0.92, 0.98, 1.08] : o.time === 'snow' ? [0.98, 1.0, 1.035] : o.time === 'mud' ? [0.985, 1.0, 1.0] : [1.03, 1.0, 0.95], sat: o.time === 'mud' ? 0.86 : night ? 0.8 : 0.96 };
  // low drifting ground mist
  const map = G.T.smokep || G.T.soft, n = mobile ? 7 : 16, c = new THREE.Color(pal.fog).lerp(new THREE.Color(pal.sunC), dusk ? 0.35 : 0.12);
  for (let i = 0; i < n; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map, color: c, transparent: true, opacity: 0.1 + Math.random() * 0.09, depthWrite: false, fog: false })); const s = 16 + Math.random() * 18; m.scale.set(s, s * 0.32, 1); m.position.set((Math.random() - 0.5) * 150, 1.2 + Math.random() * 1.8, (Math.random() - 0.5) * 150); m.userData.o = m.material.opacity; m.userData.v = 0.25 + Math.random() * 0.4; scene.add(m); mist.push(m); }
  // floating ash and dust
  if (o.time !== 'snow' && o.time !== 'mud') { const k = mobile ? 90 : 260, p = new Float32Array(k * 3); for (let i = 0; i < k; i++) { p[i * 3] = (Math.random() - 0.5) * 34; p[i * 3 + 1] = Math.random() * 9; p[i * 3 + 2] = (Math.random() - 0.5) * 34; } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(p, 3)); ash = new THREE.Points(g, new THREE.PointsMaterial({ map: G.T.soft, color: dusk ? 0xffc890 : 0xd8d4c8, size: 0.045, transparent: true, opacity: 0.55, depthWrite: false })); ash.frustumCulled = false; scene.add(ash); }
  if (GFX.setGrade) GFX.setGrade(grade);
}
function updateAtmos(dt) {
  G.WIND && (G.WIND.value += dt);
  for (const m of mist) { m.position.x += m.userData.v * dt; if (m.position.x > 80) m.position.x = -80; const d = m.position.distanceTo(cam.position); m.material.opacity = m.userData.o * Math.min(1, Math.max(0, (d - 7) / 14)); }
  if (ash) { const a = ash.geometry.attributes.position, cx = cam.position.x, cz = cam.position.z; for (let i = 0; i < a.count; i++) { let x = a.getX(i) + dt * (0.35 + (i % 7) * 0.06), y = a.getY(i) - dt * (0.12 + (i % 5) * 0.05), z = a.getZ(i) + Math.sin(G.WIND.value + i) * dt * 0.25; if (y < 0) y += 9; if (x - cx > 17) x -= 34; else if (x - cx < -17) x += 34; if (z - cz > 17) z -= 34; else if (z - cz < -17) z += 34; a.setXYZ(i, x, y, z); } a.needsUpdate = true; }
}
function puddles(n) { // shallow reflective water
  const geo = new THREE.CircleGeometry(1, 28), mm = new THREE.MeshStandardMaterial({ color: 0x3a3d3c, roughness: 0.06, metalness: 0.0, transparent: true, opacity: 0.82, envMapIntensity: 1.6, polygonOffset: true, polygonOffsetFactor: -2 });
  for (let i = 0; i < n; i++) { const g = geo.clone(), p = g.attributes.position, a0 = Math.random() * 6; for (let k = 1; k < p.count; k++) { const a = Math.atan2(p.getY(k), p.getX(k)), f = 0.72 + 0.2 * Math.sin(a * 2 + a0) + 0.12 * Math.sin(a * 5 + a0 * 2); p.setXY(k, p.getX(k) * f, p.getY(k) * f); } g.rotateX(-Math.PI / 2); const m = new THREE.Mesh(g, mm); m.position.set((Math.random() - 0.5) * 130, 0.024 + i * 0.0002, (Math.random() - 0.5) * 130); const s = 0.7 + Math.random() * 2; m.scale.set(s, 1, s * (0.5 + Math.random() * 0.5)); world.add(m); }
}
function ground(pal) {
  const g = new THREE.PlaneGeometry(240, 240, 80, 80); g.rotateX(-Math.PI / 2);
  const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * 60, uv.getY(i) * 60);
  const col = [], t = new THREE.Color();
  for (let i = 0; i < g.attributes.position.count; i++) { const x = g.attributes.position.getX(i), z = g.attributes.position.getZ(i); const n = 0.78 + 0.22 * (Math.sin(x * 0.07) * Math.cos(z * 0.05) * 0.5 + 0.5) + rr(-0.05, 0.05); t.setRGB(n, n, n * 0.97); col.push(t.r, t.g, t.b); }
  g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
  const m = new THREE.Mesh(g, G.groundMat(pal.ground, pal.ground === 'snow' ? 'mud' : pal.ground === 'mud' ? 'dirt' : 'dirt', pal.ground === 'snow' ? 0.72 : pal.ground === 'mud' ? 0.6 : 0.56)); m.receiveShadow = true; world.add(m);
  // dirt tracks
  for (let i = 0; i < 3; i++) { const L = rr(80, 200), w = rr(2.5, 4); const r = new THREE.PlaneGeometry(w, L); r.rotateX(-Math.PI / 2); const ruv = r.attributes.uv; for (let k = 0; k < ruv.count; k++) ruv.setXY(k, ruv.getX(k) * w / 3, ruv.getY(k) * L / 3);
    const rm = new THREE.Mesh(r, G.M(pal.ground === 'snow' ? 'mud' : 'dirt', { color: 0xdddddd })); rm.position.set(rr(-50, 50), 0.012 + i * 0.002, rr(-40, 40)); rm.rotation.y = rr(0, Math.PI); rm.receiveShadow = true; world.add(rm); }
}
let leafy = 0;
function tree(x, z, s = 1, snow = false, dead = false) {
  for (const [cx, cz, cr] of clearZones) if (Math.hypot(x - cx, z - cz) < cr + 2) return;
  const t = dead ? G.deadTree(s) : !snow && Math.random() < (leafy || 0) ? G.oak(s) : G.pine(s, snow); t.position.set(x, 0, z); world.add(t);
  solids.push({ x0: x - 0.22 * s, x1: x + 0.22 * s, y0: 0, y1: 6 * s, z0: z - 0.22 * s, z1: z + 0.22 * s });
}
function bushAt(x, z, snow) { for (const [cx, cz, cr] of clearZones) if (Math.hypot(x - cx, z - cz) < cr + 5) return; const b = G.bush(rr(0.8, 1.5), snow); b.position.set(x, 0, z); world.add(b); }
function sandbags(x, z, len, rot = 0, h = 1.0, c = 'sandbag', force = false) { addBox(x, 0, z, len, h, 0.8, typeof c === 'number' ? 'sandbag' : c, true, rot, force, 2.2); }
function crater(x, z, r) {
  const m = new THREE.Mesh(new THREE.CircleGeometry(r, 16), new THREE.MeshBasicMaterial({ map: G.T.soft, color: 0x1e1a14, transparent: true, opacity: 0.85, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(x, 0.02 + rnd() * 0.004, z); world.add(m);
  if (Math.hypot(x, z - 64) > 8) { const rim = new THREE.Mesh(new THREE.TorusGeometry(r * 0.8, r * 0.1, 4, 14), G.M('dirt', { color: 0x8a7e66 })); rim.rotation.x = -Math.PI / 2; rim.position.set(x, 0, z); rim.scale.z = 0.25; rim.receiveShadow = true; world.add(rim); }
}
function wreck(x, z, rot) {
  for (const [cx, cz, cr] of clearZones) if (Math.hypot(x - cx, z - cz) < cr + 3.2) return;
  const m = G.wreck(); m.position.set(x, -0.08, z); m.rotation.y = rot; m.rotation.z = (Math.random() - 0.5) * 0.07; world.add(m);
  for (const k of [-1.7, 0, 1.7]) { const cx = x + Math.sin(rot) * k, cz = z + Math.cos(rot) * k; solids.push({ x0: cx - 1.15, x1: cx + 1.15, y0: 0, y1: 2.0, z0: cz - 1.15, z1: cz + 1.15, rot: 1 }); }
}
function windowsOn(x0, z0, len, H, axis, outward, matKey) { // dark window recesses with frames
  const n = Math.max(1, Math.floor(len / 2.6));
  for (let i = 0; i < n; i++) { const t = (i + 0.5) / n - 0.5; const cx = axis === 'x' ? x0 + t * len : x0, cz = axis === 'z' ? z0 + t * len : z0;
    const w = axis === 'x' ? 0.9 : 0.06, d = axis === 'z' ? 0.9 : 0.06;
    const u = G.windowUnit(rnd() < 0.45); u.position.set(cx + (axis === 'z' ? outward * 0.17 : 0), 1.55, cz + (axis === 'x' ? outward * 0.17 : 0)); u.rotation.y = axis === 'x' ? (outward < 0 ? Math.PI : 0) : outward * Math.PI / 2; world.add(u); }
}
function house(x, z, w, d, rot, broken, pal) {
  const swap = Math.abs(Math.sin(rot)) > 0.5; const W = swap ? d : w, D = swap ? w : d;
  for (const [cx, cz, cr] of clearZones) if (Math.hypot(x - cx, z - cz) < cr + Math.max(W, D) / 2) return;
  const wm = rnd() < 0.3 ? 'brick' : ['plaster', pick([0xffffff, 0xe8e0c8, 0xd8e0e0, 0xf0dcc0])];
  const H = broken ? rr(1.4, 2.6) : 2.8, t = 0.3;
  const seg = (cx, cz, sw, sd, h = H) => addBox(cx, 0, cz, sw, h, sd, wm, true, 0, true, Array.isArray(wm) ? 6.5 : 2.6);
  addBox(x, 0, z, W + 0.4, 0.25, D + 0.4, 'concrete', false, 0, true);
  seg(x, z - D / 2, W, t); seg(x - W / 2, z, t, D); seg(x + W / 2, z, t, D * (broken ? 0.6 : 1));
  const gap = 1.3; const side = (W - gap) / 2;
  seg(x - W / 2 + side / 2, z + D / 2, side, t); seg(x + W / 2 - side / 2, z + D / 2, side, t);
  if (!broken) {
    const dr = G.doorUnit(); dr.position.set(x, 0, z + D / 2); world.add(dr); for (const sg of [-1, 1]) if (side > 2) { const u = G.windowUnit(rnd() < 0.45); u.position.set(x + sg * (gap / 2 + side / 2), 1.55, z + D / 2 + 0.17); world.add(u); }
    seg(x, z + D / 2, gap, t, 0.6).position.y = H - 0.3;
    windowsOn(x, z - D / 2, W, H, 'x', -1); windowsOn(x - W / 2, z, D, H, 'z', -1); windowsOn(x + W / 2, z, D, H, 'z', 1);
    // gable roof: two slanted slabs
    const rk = rnd() < 0.5 ? 'tile' : 'roof', ov = 0.4, half = D / 2 + ov, slope = 0.55, len = half / Math.cos(slope);
    for (const sgn of [-1, 1]) { const r = new THREE.Mesh(G.boxGeo(W + ov * 2, 0.12, len, rk === 'tile' ? 2.5 : 3), G.M(rk)); r.position.set(x, H + Math.tan(slope) * half / 2, z + sgn * half / 2); r.rotation.x = sgn * slope; r.castShadow = true; r.receiveShadow = true; world.add(r); }
    const gable = new THREE.Shape(); gable.moveTo(-D / 2, 0); gable.lineTo(D / 2, 0); gable.lineTo(0, Math.tan(slope) * D / 2); gable.lineTo(-D / 2, 0);
    for (const sgn of [-1, 1]) { const gg = new THREE.ShapeGeometry(gable), gu = gg.attributes.uv; for (let i = 0; i < gu.count; i++) gu.setXY(i, gu.getX(i) / 6.5 + 0.2, gu.getY(i) / 6.5 + 0.55); const gm = new THREE.Mesh(gg, G.M(Array.isArray(wm) ? 'plaster' : 'brick', { side: THREE.DoubleSide, color: Array.isArray(wm) ? wm[1] : undefined })); gm.rotation.y = Math.PI / 2; gm.position.set(x + sgn * W / 2, H, z); world.add(gm); }
    if (rnd() < 0.6) addBox(x + W * 0.25, H + 0.6, z - D * 0.2, 0.5, 1.4, 0.5, 'brick', false, 0, true);
  } else { const rb = G.rubble(Math.min(W, D) * 0.42); rb.position.set(x, 0.1, z); world.add(rb); const r2 = G.rubble(1.6); r2.position.set(x + W / 2 + 0.6, 0, z + rr(-D / 3, D / 3)); world.add(r2); for (let i = 0; i < 2; i++) addBox(x + rr(-W / 3, W / 3), 0, z + rr(-D / 3, D / 3), rr(0.6, 1.6), rr(0.25, 0.7), rr(0.6, 1.6), ['concrete', 0xa09a90], true, rr(0, 3), true, 1); }
}
function block(x, z, w, d, h) {
  for (const [cx, cz, cr] of clearZones) if (Math.hypot(x - cx, z - cz) < cr + Math.max(w, d) / 2) return;
  const c = ['concrete', pick([0xd8d0c4, 0xc8c2b8])], kind = ri(0, 2);
  const wall = (cx, cz, len, hh, axis) => { if (len < 0.5) return; const m = G.ruinWall(len, hh, kind, axis); m.position.set(cx, 0, cz); world.add(m); const W = axis ? 0.4 : len, D = axis ? len : 0.4; solids.push({ x0: cx - W / 2, x1: cx + W / 2, y0: 0, y1: hh * 0.72, z0: cz - D / 2, z1: cz + D / 2, rot: 0 }); };
  wall(x, z - d / 2, w, h, 0); wall(x - w / 2, z, d, h * rr(0.6, 1), 1); wall(x + w / 2, z, d, h * rr(0.5, 1), 1);
  const fw = (w - 2) / 2; wall(x - w / 2 + fw / 2, z + d / 2, fw, h * rr(0.45, 0.95), 0); wall(x + w / 2 - fw / 2, z + d / 2, fw, h * rr(0.45, 0.95), 0);
  for (const [ox, oz, r] of [[0, 0, 2.6], [w / 2 + 1, rr(-d / 3, d / 3), 1.9], [rr(-w / 3, w / 3), d / 2 + 1.1, 1.7]]) { const rb = G.rubble(r); rb.position.set(x + ox, 0, z + oz); world.add(rb); }
  for (let i = 0; i < 2; i++) addBox(x + rr(-w / 2.5, w / 2.5), 0, z + rr(-d / 3, d / 3), rr(1, 2.5), rr(0.4, 1.1), rr(1, 2.5), ['concrete', 0x8a857c], true, rr(0, 3), true, 1);
  for (let k = 1; k < h / 3; k++) { const s = addBox(x, k * 3, z, w * 0.98, 0.25, d * rr(0.3, 0.95), c, false, 0, true); s.position.z -= d * 0.02; }
  for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, rr(1, 2.5), 4), mat(0x5a3a28)); r.position.set(x + rr(-w / 2, w / 2), h * rr(0.3, 0.9), z - d / 2); r.rotation.z = rr(-1, 1); world.add(r); }
}
function trenchLine(z0, z1, xc, amp, pal) {
  const segs = 10, len = (z1 - z0) / segs; let px = xc, pz = z0;
  const earth = pal.ground === 'snow' ? ['snow'] : ['mud', 0xbbb0a0];
  for (let i = 1; i <= segs; i++) {
    const nx = xc + (i % 2 ? amp : -amp) * rr(0.4, 1), nz = z0 + i * len;
    const mx = (px + nx) / 2, mz = (pz + nz) / 2, L = Math.hypot(nx - px, nz - pz), a = Math.atan2(nx - px, nz - pz);
    const ox = Math.cos(a) * 1.6, oz = -Math.sin(a) * 1.6;
    addBox(mx + ox, 0, mz + oz, 1.4, 1.4, L + 1.2, earth, true, a, false, 2); addBox(mx - ox, 0, mz - oz, 1.4, 1.4, L + 1.2, earth, true, a, false, 2);
    addBox(mx - ox, 1.4, mz - oz, 1.0, 0.35, L, 'sandbag', true, a, false, 2.2);
    for (let k = 0; k < 3; k++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.6, 5), G.M('wood')); p.position.set(mx + ox * 0.62 + Math.sin(a) * (k - 1) * L / 3, 0.8, mz + oz * 0.62 + Math.cos(a) * (k - 1) * L / 3); world.add(p); }
    px = nx; pz = nz;
  }
}
function weatherFx(kind) {
  const n = kind === 'snow' ? 1500 : 2200; const g = new THREE.BufferGeometry(); const p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { p[i * 3] = rr(-30, 30); p[i * 3 + 1] = rr(0, 22); p[i * 3 + 2] = rr(-30, 30); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  const m = new THREE.Points(g, new THREE.PointsMaterial({ color: kind === 'snow' ? 0xffffff : 0x9aa6b2, size: kind === 'snow' ? 0.12 : 0.05, transparent: true, opacity: kind === 'snow' ? 0.9 : 0.55, depthWrite: false, map: kind === 'snow' ? G.T.soft : null }));
  m.frustumCulled = false; scene.add(m); weather = { m, kind };
}

const PSZ = { concrete_road_barrier_02: [1.57, 1.05, 0.44], covered_car: [1.8, 1.4, 4.3], namaqualand_boulder_04: [2.2, 1.6, 2.2], Barrel_01: [0.56, 0.88, 0.56], barrel_03: [0.62, 0.92, 0.62], old_military_crate: [0.95, 0.36, 0.7], wooden_military_crate: [1.2, 0.4, 0.7], wooden_crate_02: [0.53, 0.45, 1.15], dead_tree_trunk: [3, 0.28, 0.28], street_lamp_01: [0.3, 3.8, 0.3] };
function prop(n, x, z, rot = 0, s = 1, solid = true, y = 0, rx = 0, rz = 0) {
  if (!G.PROP[n]) return; for (const [cx, cz, cr] of clearZones) if (y === 0 && Math.hypot(x - cx, z - cz) < cr + 1) return; if (y === 0 && solid && blocked(x, z, (PSZ[n] ? Math.max(PSZ[n][0], PSZ[n][2]) / 2 : 0.4) * s * 0.7, 0, 1)) return;
  const dy = { covered_car: 0.29, old_tyre: 0, old_military_crate: 0.1, dead_tree_trunk: 0.03, wooden_crate_02: 0.03, wooden_military_crate: 0.03, metal_jerrycan_green: 0.04, tree_stump_01: -0.02 }[n] || 0;
  G.propAdd(n, x, y + dy * s, z, rot, s, rx, rz); const z0 = PSZ[n]; if (solid && z0) { const c = Math.abs(Math.cos(rot)), q = Math.abs(Math.sin(rot)), w = (z0[0] * c + z0[2] * q) * s, d = (z0[0] * q + z0[2] * c) * s; solids.push({ x0: x - w / 2, x1: x + w / 2, y0: y, y1: y + z0[1] * s, z0: z - d / 2, z1: z + d / 2, rot: 1 }); } return true;
}
function dressMap(type, snow) { const r = (a, b) => a + (b - a) * Math.random(), k = mobile ? 0.55 : 1, N = (n, f) => { for (let i = 0; i < Math.round(n * k); i++) f(r(-72, 72), r(-72, 54), i); }; const city = type === 'ruins' || type === 'industrial', wild = type === 'forest' || type === 'field' || type === 'trench';
  if (city || type === 'village') { N(city ? 13 : 5, (x, z) => { const a = r(0, 3.14), n = 2 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) prop('concrete_road_barrier_02', x + Math.cos(a) * i * 1.68, z - Math.sin(a) * i * 1.68, a + r(-0.06, 0.06)); }); N(city ? 9 : 6, (x, z) => prop('covered_car', x, z, r(0, 6))); N(city ? 9 : 4, (x, z) => { for (let i = 0; i < 4; i++) prop('trashbag', x + r(-0.8, 0.8), z + r(-0.8, 0.8), r(0, 6), r(0.8, 1.2), false); }); N(city ? 8 : 5, (x, z) => { for (let i = 0; i < 3; i++) prop('cement_bag', x + r(-0.1, 0.1), z + r(-0.08, 0.08), r(-0.2, 0.2), 1, false, i * 0.17); }); if (city) N(11, (x, z) => prop('street_lamp_01', x, z, r(0, 6), 1.15, true, 0, 0, Math.random() < 0.3 ? 0.12 : 0)); }
  N(city ? 13 : 7, (x, z) => { const n = 1 + (Math.random() * 3 | 0); for (let i = 0; i < n; i++) { const lie = Math.random() < 0.25; prop(Math.random() < 0.45 ? 'Barrel_01' : 'barrel_03', x + i * 0.72, z + r(-0.25, 0.25), r(0, 6), 1, !lie, lie ? 0.3 : 0, lie ? Math.PI / 2 : 0); } });
  N(12, (x, z) => { const a = r(0, 6); if (prop(Math.random() < 0.5 ? 'old_military_crate' : 'wooden_military_crate', x, z, a)) { if (Math.random() < 0.5) prop('ammo_box', x + r(-0.2, 0.2), z + r(-0.1, 0.1), a + r(-0.5, 0.5), 1.15, false, 0.44); if (Math.random() < 0.5) prop('metal_jerrycan_green', x + 0.95, z + 0.4, r(0, 6), 1, false); } });
  N(8, (x, z) => { for (let i = 0; i < 1 + (Math.random() * 3 | 0); i++) prop('old_tyre', x + r(-0.06, 0.06), z + r(-0.06, 0.06), 0, 1.15, false, 0.09 + i * 0.18, Math.PI / 2, 0); });
  if (wild) { N(type === 'forest' ? 18 : 9, (x, z) => prop('namaqualand_boulder_04', x, z, r(0, 6), r(0.45, 1.15))); N(type === 'forest' ? 24 : 9, (x, z) => prop('dead_tree_trunk', x, z, r(0, 6), r(1.2, 2.1))); N(type === 'forest' ? 26 : 10, (x, z) => prop('tree_stump_01', x, z, r(0, 6), r(0.7, 1.15), false)); }
  // supplies by the starting cover
  G.propAdd('wooden_military_crate', 2.9, 0.03, 60.2, 0.35, 1); solids.push({ x0: 2.3, x1: 3.5, y0: 0, y1: 0.42, z0: 59.8, z1: 60.7, rot: 1 }); G.propAdd('ammo_box', 2.75, 0.43, 60.2, 0.7, 1.15); G.propAdd('metal_jerrycan_green', 3.75, 0.04, 60.7, 1.1, 1); G.propFlush(world);
}
function buildMap(o) {
  G.propReset();
  const pal = PAL[o.time] || PAL.day; const snow = o.time === 'snow';
  const sd = new V3(...pal.sunDir).normalize();
  scene.background = new THREE.Color(pal.bot); scene.fog = new THREE.Fog(pal.fog, pal.near, pal.far);
  skyMesh = pal.fx ? G.daySky(sd, pal.fx) : G.sky(pal.top, pal.bot, sd, pal.sky); scene.add(skyMesh); world.add(G.horizon(snow ? 'snow' : ''));
  R.toneMappingExposure = pal.exp * (mobile ? 1.05 : 1.22);
  const env = !mobile && G.T[pal.sky]; const hemi = new THREE.HemisphereLight(0xdfe8ff, 0x4a4030, pal.hemi * (env ? 0.62 : 1.45)); world.add(hemi);
  scene.environment = pal.fx ? envSky(sd, pal.fx) : envFor(pal.sky); atmosphere(o, pal, sd);
  sunLight = new THREE.DirectionalLight(pal.sunC, pal.sun); sunLight.position.copy(sd).multiplyScalar(60);
  { sunLight.castShadow = GFX.shadow; const ms = mobile ? 1024 : GFX.level >= 2 ? 4096 : 2048, sr = mobile ? 26 : GFX.level >= 2 ? 58 : 40; sunLight.shadow.mapSize.set(ms, ms); const sc = sunLight.shadow.camera; sc.left = sc.bottom = -sr; sc.right = sc.top = sr; sc.near = 1; sc.far = 160; sunLight.shadow.bias = -0.0005; sunLight.shadow.normalBias = 0.03; }
  scene.add(sunLight); scene.add(sunLight.target);
  ground(pal);
  for (const [x, z, w, d] of [[0, -82, 170, 3], [0, 82, 170, 3], [-82, 0, 3, 170], [82, 0, 3, 170]]) { solids.push({ x0: x - w / 2, x1: x + w / 2, y0: 0, y1: 1.1, z0: z - d / 2, z1: z + d / 2, rot: 1 }); }
  const type = o.map; leafy = o.time === 'mud' ? 0.15 : type === 'forest' ? 0.28 : 0.62;
  const keepClear = (x, z) => Math.hypot(x - 0, z - 64) < 7;
  if (type === 'forest' || type === 'field' || type === 'trench') {
    const n = type === 'forest' ? (mobile ? 150 : 230) : 60;
    for (let i = 0; i < n; i++) { const x = rr(-78, 78), z = rr(-78, 78); if (!keepClear(x, z)) tree(x, z, rr(0.8, 1.25), snow, rnd() < (type === 'forest' ? 0.12 : 0.35)); }
    if (type !== 'forest') for (let l = 0; l < 4; l++) { const z = rr(-60, 50); for (let x = -75; x < 75; x += rr(3.5, 6.5)) if (rnd() < 0.7) tree(x, z + rr(-2, 2), rr(0.8, 1.1), snow, rnd() < 0.4); }
  }
  if (type === 'village' || type === 'field') {
    const n = type === 'village' ? 20 : 6;
    for (let i = 0; i < n; i++) { const x = rr(-60, 60), z = rr(-60, 45); if (!keepClear(x, z)) house(x, z, rr(6, 9), rr(5, 8), rnd() < 0.5 ? 0 : Math.PI / 2, rnd() < (o.ruin || 0.35), pal); }
    for (let i = 0; i < 16; i++) { const x = rr(-70, 70), z = rr(-65, 55), r = rnd() < 0.5 ? 0 : Math.PI / 2, L = rr(4, 9);
      for (let k = 0; k < L; k += 0.25) addBox(x + (r ? 0 : k - L / 2), 0, z + (r ? k - L / 2 : 0), 0.08, rr(0.9, 1.2), 0.03, 'wood', false, r, false, 1);
      addBox(x, 0, z, r ? 0.15 : L, 1.0, r ? L : 0.15, 'wood', true, 0, false, 1).visible = false; }
    for (let i = 0; i < 40; i++) tree(rr(-78, 78), rr(-78, 78), rr(0.7, 1), snow, rnd() < 0.3);
  }
  if (type === 'ruins' || type === 'industrial') {
    for (let gx = -60; gx <= 60; gx += 24) for (let gz = -60; gz <= 40; gz += 24) {
      if (rnd() < 0.2) continue;
      const x = gx + rr(-4, 4), z = gz + rr(-4, 4);
      if (type === 'ruins') block(x, z, rr(10, 15), rr(9, 13), ri(2, 5) * 3);
      else { addBox(x, 0, z - 6, 16, 7, 0.5, ['concrete', 0xb8bcc0], true, 0, false, 3); addBox(x - 8, 0, z, 0.5, 7, 12, ['concrete', 0xb8bcc0], true, 0, false, 3); addBox(x + 8, 0, z + 2, 0.5, 7, 8, ['concrete', 0xb8bcc0], true, 0, false, 3);
        addBox(x, 7, z - 1, 16.5, 0.3, 11, 'roof', false, 0, false, 3);
        for (let k = 0; k < 3; k++) addBox(x + rr(-6, 6), 0, z + rr(-3, 4), 2.4, 2.6, 6, ['rust', pick([0xff9a80, 0x9ac0d0, 0xc8c890])], true, rnd() < 0.5 ? 0 : Math.PI / 2, false, 2); }
    }
    for (let i = 0; i < 22; i++) wreck(rr(-70, 70), rr(-70, 55), rr(0, 3));
    for (let i = 0; i < 30; i++) addBox(rr(-75, 75), 0, rr(-75, 55), rr(1, 3), rr(0.4, 1.2), rr(1, 3), ['concrete', 0x9a958c], true, rr(0, 3), false, 1);
  }
  if (type === 'trench') {
    trenchLine(-70, 70, -10, 6, pal); trenchLine(-70, 70, 25, 5, pal);
    for (let i = 0; i < 14; i++) sandbags(rr(-60, 60), rr(-55, 40), rr(2.5, 5), rnd() * 3);
  }
  for (let i = 0; i < (mobile ? 30 : 50); i++) crater(rr(-78, 78), rr(-78, 78), rr(1, 3.2));
  for (let i = 0; i < 14; i++) { const x = rr(-55, 55), z = rr(-55, 45); if (!keepClear(x, z)) sandbags(x, z, rr(2, 4), rnd() * 3); }
  if (type === 'field') for (let i = 0; i < 6; i++) wreck(rr(-60, 60), rr(-60, 40), rnd() * 3);
  for (let i = 0; i < (type === 'ruins' || type === 'industrial' ? 15 : 60); i++) bushAt(rr(-78, 78), rr(-78, 78), snow);
  if (!snow) { const avoid = (x, z) => solids.some(s => x > s.x0 - 0.3 && x < s.x1 + 0.3 && z > s.z0 - 0.3 && z < s.z1 + 0.3 && s.y1 > 0.3);
    const dens = type === 'ruins' || type === 'industrial' ? 0.3 : 1; world.add(G.grassField(Math.round((mobile ? 3000 : 11000) * dens), 160, avoid, false)); }
  M_plumes = []; for (let i = 0; i < 3; i++) M_plumes.push(new V3(rr(-70, 70), 0, rr(-75, -20)));
  if (!mobile && !snow) puddles(o.time === 'mud' ? 46 : type === 'trench' ? 16 : 7);
  if (o.time === 'mud') weatherFx('rain'); else if (snow) weatherFx('snow');
  dressMap(type, snow);
  // start position cover
  sandbags(0, 58, 4, 0, 1, 'sandbag', true); sandbags(-4, 60, 3, 1.2, 1, 'sandbag', true);
}

// ---------- soldiers ----------
function soldierMesh(team, side) { return G.SOL.ready ? G.makeSoldier(side) : G.soldier(side); }
function spawnSoldier(x, z, team, o = {}) {
  const side = team === 'enemy' ? (P.side === 'ua' ? 'ru' : 'ua') : P.side;
  const mesh = soldierMesh(team, side); mesh.position.set(x, 0, z); scene.add(mesh);
  const a = { mesh, team, hp: o.hp || 100, state: o.state || 'idle', alert: 0, cool: rr(0.5, 2), burst: 0, los: false, losT: rr(0, 0.3),
    target: null, goal: null, home: new V3(x, 0, z), speed: o.speed || 3.0, acc: o.acc || 1, dead: false, dt: 0, step: rnd() * 6, name: o.name, zone: o.zone };
  actors.push(a); return a;
}

// ---------- collision & rays ----------
function vehCircles(v) { const h = v.m.rotation.y, sx = Math.sin(h), cz = Math.cos(h), p = v.m.position; return [[p.x + sx * 1.8, p.z + cz * 1.8], [p.x, p.z], [p.x - sx * 1.8, p.z - cz * 1.8]]; }
function blocked(x, z, r, y0 = 0, y1 = 1.6, self) {
  if (y0 < 2.5) for (const v of vehicles) { if (v === self) continue; for (const [cx, cz] of vehCircles(v)) if (Math.hypot(x - cx, z - cz) < r + 1.45) return v; }
  for (const s of solids) {
    if (s.y1 <= y0 + 0.45 || s.y0 >= y1) continue;
    if (x + r > s.x0 && x - r < s.x1 && z + r > s.z0 && z - r < s.z1) return s;
  }
  return null;
}
function moveCircle(pos, dx, dz, r, h) {
  if (!blocked(pos.x + dx, pos.z, r, pos.y, pos.y + h)) pos.x += dx;
  if (!blocked(pos.x, pos.z + dz, r, pos.y, pos.y + h)) pos.z += dz;
}
function rayBox(o, d, s, max) {
  let t0 = 0, t1 = max;
  for (const [a, lo, hi] of [['x', s.x0, s.x1], ['y', s.y0, s.y1], ['z', s.z0, s.z1]]) {
    const inv = 1 / d[a]; let ta = (lo - o[a]) * inv, tb = (hi - o[a]) * inv; if (ta > tb) [ta, tb] = [tb, ta];
    t0 = Math.max(t0, ta); t1 = Math.min(t1, tb); if (t1 < t0) return -1;
  }
  return t0;
}
function rayWorld(o, d, max) {
  let best = max;
  if (d.y < 0) { const tg = -o.y / d.y; if (tg < best) best = tg; }
  for (const s of solids) { const t = rayBox(o, d, s, best); if (t >= 0 && t < best) best = t; }
  for (const v of vehicles) for (const [cx, cz] of vehCircles(v)) { const t = raySphere(o, d, new V3(cx, 1.3, cz), 1.45, best); if (t >= 0) best = t; }
  return best;
}
function raySphere(o, d, c, r, max) {
  const ox = o.x - c.x, oy = o.y - c.y, oz = o.z - c.z; const b = ox * d.x + oy * d.y + oz * d.z, cc = ox * ox + oy * oy + oz * oz - r * r;
  const h = b * b - cc; if (h < 0) return -1; const t = -b - Math.sqrt(h); return t >= 0 && t < max ? t : -1;
}
function losTo(from, to) { const d = new V3().subVectors(to, from); const L = d.length(); d.divideScalar(L); return rayWorld(from, d, L) >= L - 0.3; }

// ---------- effects ----------
const SPR = {};
function sprMat(key, color, add) { const k = key + color + add; return SPR[k] || (SPR[k] = new THREE.SpriteMaterial({ map: G.T[key], color, transparent: true, depthWrite: false, blending: add ? THREE.AdditiveBlending : THREE.NormalBlending })); }
function puff(p, color, n = 6, size = 0.12, life = 0.6, up = 1) {
  for (let i = 0; i < n; i++) {
    const s = new THREE.Sprite(sprMat('soft', color, false).clone()); const sz = size * rr(1.5, 3); s.scale.set(sz, sz, 1); s.position.copy(p); scene.add(s);
    fx.push({ m: s, v: new V3(rr(-1, 1), rr(0.2, 1.5) * up, rr(-1, 1)), life, t: 0, sz, spr: 1 });
  }
}
function smoke(p, n = 10, color = 0x55524c, big = 1) {
  for (let i = 0; i < n; i++) {
    const s = new THREE.Sprite(sprMat(G.T.smokep ? 'smokep' : 'smoke', color, false).clone()); const sz = rr(1.6, 3.0) * big; s.scale.set(sz, sz, 1);
    s.position.copy(p).add(new V3(rr(-1, 1), rr(0, 1), rr(-1, 1))); s.material.rotation = rr(0, 6); scene.add(s);
    fx.push({ m: s, v: new V3(rr(-0.4, 0.4), rr(0.6, 1.6), rr(-0.4, 0.4)), life: rr(2, 4), t: 0, grow: 0.6, sz, spr: 1, op: 0.7 });
  }
}
const HOT = new THREE.Color(3.2, 2.3, 1.35), EMB = new THREE.Color(3.6, 1.7, 0.5);
function fireball(p, r) {
  const n = mobile ? 4 : 7;
  for (let i = 0; i < n; i++) { const m = sprMat(G.T.explosion ? 'explosion' : 'smoke', 0xffffff, true).clone(); m.color.copy(HOT); m.fog = false; m.rotation = rr(0, 6); const s = new THREE.Sprite(m); const sz = r * rr(0.55, 1.15); s.scale.set(sz, sz, 1); s.position.copy(p).add(new V3(rr(-0.18, 0.18) * r, rr(0.05, 0.3) * r, rr(-0.18, 0.18) * r)); scene.add(s);
    fx.push({ m: s, v: new V3(rr(-1, 1), rr(1, 3.5), rr(-1, 1)), life: rr(0.22, 0.6), t: 0, grow: 2.2, sz, spr: 1, op: 1 }); }
}
function sparks(p, n, sp, life, col = EMB, up = 1) { // one Points object per burst
  const g = new THREE.BufferGeometry(), a = new Float32Array(n * 3), v = []; for (let i = 0; i < n; i++) { a[i * 3] = p.x; a[i * 3 + 1] = p.y; a[i * 3 + 2] = p.z; const d = new V3(rr(-1, 1), rr(0, 1.3) * up, rr(-1, 1)).normalize().multiplyScalar(sp * rr(0.3, 1)); v.push(d); }
  g.setAttribute('position', new THREE.BufferAttribute(a, 3)); const m = new THREE.Points(g, new THREE.PointsMaterial({ map: G.T.soft, color: col, size: 0.09, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); m.frustumCulled = false; scene.add(m); fx.push({ m, pts: v, life, t: 0 });
}
const CHUNK = [0x3a3126, 0x4a4034, 0x2a251e];
function debris(p, n, sp) { for (let i = 0; i < n; i++) { const m = new THREE.Mesh(BOX, mat(pick(CHUNK))); const s = rr(0.04, 0.17); m.scale.set(s, s * rr(0.5, 1), s * rr(0.6, 1.4)); m.position.copy(p); m.castShadow = false; scene.add(m); const a = rr(0, 6.28), h = rr(0.15, 0.7); fx.push({ m, v: new V3(Math.cos(a) * h, rr(0.6, 1.3), Math.sin(a) * h).multiplyScalar(sp), life: rr(1.4, 2.8), t: 0, spin: 1, trail: i % 4 === 0 && !mobile }); } }
function dustRing(p, r) { const n = mobile ? 8 : 16; for (let i = 0; i < n; i++) { const a = i / n * 6.28 + rr(-0.2, 0.2); const s = new THREE.Sprite(sprMat(G.T.smokep ? 'smokep' : 'smoke', 0x8a7c66, false).clone()); const sz = r * rr(0.28, 0.45); s.material.rotation = rr(0, 6); s.scale.set(sz, sz, 1); s.position.set(p.x, 0.35, p.z); scene.add(s); const v = r * rr(0.9, 1.7); fx.push({ m: s, v: new V3(Math.cos(a) * v, rr(0.1, 0.5), Math.sin(a) * v), drag: 2.6, life: rr(1.1, 2), t: 0, grow: 0.9, sz, spr: 1, op: 0.55 }); } }
function column(p, r) { const n = mobile ? 6 : 12; for (let i = 0; i < n; i++) { const k = i / n, c = pick([0x2b2722, 0x3a342c, 0x4c4438]); const s = new THREE.Sprite(sprMat(G.T.smokep ? 'smokep' : 'smoke', c, false).clone()); const sz = r * rr(0.4, 0.7) * (1 - k * 0.3); s.material.rotation = rr(0, 6); s.scale.set(sz, sz, 1); s.position.copy(p).add(new V3(rr(-0.2, 0.2) * r, k * r * 0.5, rr(-0.2, 0.2) * r)); scene.add(s); fx.push({ m: s, v: new V3(rr(-0.4, 0.8), 1.5 + k * r * 1.15, rr(-0.4, 0.4)), drag: 1.1, life: rr(2.6, 5), t: 0, grow: 0.42, sz, spr: 1, op: 0.82, turn: rr(-0.4, 0.4) }); } }
// bullet marks (pooled)
const holes = []; let holeI = 0;
function hitNormal(p) { if (p.y < 0.04) return new V3(0, 1, 0); for (const s of solids) { if (s.rot || p.x < s.x0 - 0.05 || p.x > s.x1 + 0.05 || p.y < s.y0 - 0.05 || p.y > s.y1 + 0.05 || p.z < s.z0 - 0.05 || p.z > s.z1 + 0.05) continue; const c = [[p.x - s.x0, -1, 0, 0], [s.x1 - p.x, 1, 0, 0], [s.y1 - p.y, 0, 1, 0], [p.z - s.z0, 0, 0, -1], [s.z1 - p.z, 0, 0, 1]].sort((a, b) => Math.abs(a[0]) - Math.abs(b[0]))[0]; return new V3(c[1], c[2], c[3]); } return null; }
function bulletMark(p) { const n = hitNormal(p); const wall = n && n.y === 0; puff(p, wall ? 0xb0a898 : 0x7a6a52, wall ? 5 : 4, wall ? 0.1 : 0.09, 0.7, 1.4); if (wall || rnd() < 0.15) sparks(p, 5, 3.5, 0.22); if (!n) return;
  let m = holes[holeI]; if (!m || !m.parent || m.userData.sc !== scene) { m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: G.T.soft, color: 0x15120e, transparent: true, opacity: 0.9, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3 })); m.userData.sc = scene; scene.add(m); holes[holeI] = m; } holeI = (holeI + 1) % (mobile ? 24 : 70);
  const s = n.y ? rr(0.16, 0.26) : rr(0.07, 0.12); m.scale.set(s, s, 1); m.position.copy(p).addScaledVector(n, 0.012); m.lookAt(m.position.clone().add(n)); }
function muzzleSmoke() { if (!vm) return; const p = new V3(0, 0.01, vm.userData.U.muzzle - 0.05).applyMatrix4(vm.matrixWorld); const s = new THREE.Sprite(sprMat(G.T.smokep ? 'smokep' : 'smoke', 0xa8a49a, false).clone()); const sz = rr(0.12, 0.2); s.material.rotation = rr(0, 6); s.scale.set(sz, sz, 1); s.position.copy(p); scene.add(s); const f = new V3(0, 0, -1).applyQuaternion(cam.quaternion).multiplyScalar(1.6); f.y += 0.35; fx.push({ m: s, v: f, drag: 3, life: rr(0.35, 0.7), t: 0, grow: 2.4, sz, spr: 1, op: 0.28 }); }
function casing() {
  const m = new THREE.Mesh(BOX, mat(0xb08a3a, { metalness: 0.7, roughness: 0.35 })); m.scale.set(0.007, 0.007, 0.022);
  const p = new V3(0.05, 0.03, -0.12).applyMatrix4(vm.matrixWorld); m.position.copy(p); scene.add(m);
  const v = new V3(rr(1.5, 2.5), rr(1.5, 2.5), rr(-0.5, 0.5)).applyQuaternion(cam.quaternion);
  fx.push({ m, v, life: 0.8, t: 0, spin: 1 });
}
function tracer(a, b, color = 0xffd27a) {
  const g = new THREE.BufferGeometry().setFromPoints([a.clone(), b.clone()]);
  const l = new THREE.Line(g, new THREE.LineBasicMaterial({ color, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending })); scene.add(l); tracers.push({ l, t: 0 });
}
function explode(p, radius, dmg, src) {
  audio.boom(p.distanceTo(cam.position)); fireball(p, radius * 0.95); column(p, radius); dustRing(p, radius); sparks(p.clone().setY(p.y + 0.3), mobile ? 24 : 60, radius * 3, 1.1); debris(p.clone().setY(p.y + 0.3), mobile ? 8 : 22, radius * 1.5); crater(p.x, p.z, radius * 0.4);
  const fl = new THREE.PointLight(0xffa860, 220, radius * 7, 1.6); fl.position.copy(p).setY(p.y + 1.5); scene.add(fl); fx.push({ m: fl, life: 0.3, t: 0, light: 1 });
  const dp = cam.position.distanceTo(p); shake = Math.max(shake, Math.max(0, 1.2 - dp / (radius * 4)));
  if (dp < radius) hurtPlayer(dmg * (1 - dp / radius) * (P.crouch ? 0.75 : 1), p);
  for (const a of actors) if (!a.dead) { const d = a.mesh.position.distanceTo(p); if (d < radius) damageActor(a, dmg * 1.3 * (1 - d / radius), src); }
  for (const d of drones) if (!d.dead && d.m.position.distanceTo(p) < radius) d.dead = true;
  for (const v of vehicles) if (!v.dead) { const d = Math.max(0, v.m.position.distanceTo(p) - 2); if (d < radius) damageVehicle(v, (src === 'player' || src === 'nade' ? 30 : 12) * (1 - d / radius)); }
}


// ---------- pickups ----------
const pickups = [];
let SENS = { mouse: 1, touch: 1, turn: true };
const PICK = { ammo: { label: 'pAmmo', col: 0xffd060 }, ammobox: { label: 'pAmmobox', col: 0xffd060 }, band: { label: 'pBand', col: 0x9ff0a0 }, nade: { label: 'pNade', col: 0xff9a6a } };
function pickupMesh(kind) {
  const g = new THREE.Group();
  if (kind === 'ammo') { for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(BOX, mat(0x2b2a26, { roughness: 0.6 })); b.scale.set(0.035, 0.05, 0.07); b.position.set(0, 0.025 + i * 0.045, i * 0.016); b.rotation.x = -i * 0.09; g.add(b); } g.rotation.z = Math.PI / 2; g.position.y = 0.05; }
  else if (kind === 'ammobox' && G.PROP.ammo_box) { const b = G.propMesh('ammo_box', 1.2); b.position.y = 0.02; g.add(b); }
  else if (kind === 'band' && G.PROP.medical_box) { const b = G.propMesh('medical_box', 0.6); b.position.y = 0.03; g.add(b); }
  else if (kind === 'ammobox') { const b = new THREE.Mesh(G.boxGeo(0.32, 0.2, 0.16, 0.5), G.M('metal', { color: 0x6a7a48, rough: 0.6 })); b.position.y = 0.1; g.add(b); const h = new THREE.Mesh(BOX, mat(0x222222)); h.scale.set(0.14, 0.03, 0.03); h.position.y = 0.215; g.add(h); }
  else if (kind === 'band') { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.09, 12), mat(0xf2efe6, { roughness: 0.9 })); r.rotation.z = Math.PI / 2; r.position.y = 0.05; g.add(r); const t = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.052, 0.025, 12), mat(0xb8a27a)); t.rotation.z = Math.PI / 2; t.position.y = 0.05; g.add(t); }
  else { const n = nadeModel(2.2); n.position.y = 0.09; g.add(n); }
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.28, 0.34, 20), new THREE.MeshBasicMaterial({ color: PICK[kind].col, transparent: true, opacity: 0.55, depthWrite: false, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.03; g.add(ring);
  const glow = new THREE.Sprite(new THREE.SpriteMaterial({ map: G.T.soft, color: PICK[kind].col, transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); glow.scale.set(1.3, 1.3, 1); glow.position.y = 0.45; g.add(glow);
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.2, 6, 1, true), new THREE.MeshBasicMaterial({ color: PICK[kind].col, transparent: true, opacity: 0.3, depthWrite: false, blending: THREE.AdditiveBlending })); beam.position.y = 1.1; g.add(beam);
  g.userData.ring = ring; g.userData.glow = glow;
  g.traverse(o => { if (o.isMesh) o.castShadow = true; });
  return g;
}
function spawnPickup(kind, x, z) { const m = pickupMesh(kind); m.scale.setScalar(1.5); m.position.set(x, 0, z); m.rotation.y = rr(0, 6); scene.add(m); pickups.push({ m, kind, t: rr(0, 6) }); }
function scatterPickups(o) {
  const kinds = ['ammo', 'ammo', 'ammo', 'ammo', 'ammobox', 'band', 'band', 'nade', 'nade'];
  const n = o.type === 'defend' ? 7 : 11;
  for (let i = 0; i < n; i++) { let x, z, k = 0;
    do { if (o.type === 'defend') { const a = rr(0, 6.28), d = rr(2, 9); x = M.goal.x + Math.sin(a) * d; z = M.goal.z + Math.cos(a) * d; } else { const t = rnd(); x = rr(-25, 25) + (M.goal.x) * t; z = 60 + (M.goal.z - 60) * t + rr(-8, 8); } } while (blocked(x, z, 0.4) && k++ < 25);
    spawnPickup(kinds[i % kinds.length], x, z); }
}
function updatePickups(dt) {
  for (let i = pickups.length - 1; i >= 0; i--) { const p = pickups[i]; p.t += dt;
    p.m.userData.ring.material.opacity = 0.35 + 0.25 * Math.sin(p.t * 3); p.m.userData.glow.material.opacity = 0.35 + 0.25 * Math.sin(p.t * 3); p.m.children[0] && (p.m.rotation.y += dt * 0.8);
    if (Math.hypot(p.m.position.x - P.pos.x, p.m.position.z - P.pos.z) < 1.4) {
      const k = p.kind;
      if (k === 'band' && P.band >= 6) continue; if (k === 'nade' && P.nades >= 5) continue; const w0 = P.W[0]; if (P.wi === 0) storeSlot();
      if ((k === 'ammo' || k === 'ammobox') && w0.res >= w0.D.res) { if (!p.full) { p.full = 1; ui.toast(tr('ammoFullW', wName(w0.id), w0.D.res), 1.2); } continue; }
      let got = 0; if (k === 'ammo' || k === 'ammobox') { got = Math.min(w0.D.res - w0.res, Math.max(1, Math.round((k === 'ammo' ? 30 : 90) / w0.D.cost))); w0.res += got; if (P.wi === 0) P.ammo = w0.res; }
      else if (k === 'band') P.band++; else P.nades++;
      ui.toast(got ? tr('gotAmmo', wName(w0.id), got) : tr('got', tr(PICK[k].label)), 1.4); audio.click(); audio.reload && 0; scene.remove(p.m); pickups.splice(i, 1);
    } }
}
function dropLoot(pos) { const r = rnd(); if (r < 0.45) spawnPickup('ammo', pos.x + rr(-0.5, 0.5), pos.z + rr(-0.5, 0.5)); else if (r < 0.55) spawnPickup('band', pos.x, pos.z); else if (r < 0.62) spawnPickup('nade', pos.x, pos.z); }

// ---------- player ----------
function mkSlot(id, pool) {
  const D = WEAPONS[id]; if (!D || D.kind === 'none') return null;
  if (D.melee) return { id, D, mag: 0, res: 0 };
  const res = D.fixed ? D.res : Math.min(D.res, Math.floor((pool ?? 150) / D.cost));
  return { id, D, mag: D.mag, res };
}
function newPlayer(st) {
  const L = Object.assign({}, W_DEFAULT, st.load || {});
  const W = [mkSlot(L.p, st.ammo), mkSlot(L.s), mkSlot(L.h)];
  const kg = [L.p, L.s, L.h].reduce((t, id) => t + (WEAPONS[id] ? WEAPONS[id].kg : 0), 0);
  const p = { side: st.side, pos: new V3(0, 0, 64), vy: 0, hp: 100, maxHp: 100, W, wi: 0, kg, spd: wSpeed(kg), nadeHold: -1, nades: st.nades ?? 2, band: st.band ?? 2,
    crouch: false, reload: 0, reloadMax: 2.1, fireT: 0, healT: 0, ads: 0, recoil: 0, hurtT: 0, kills: 0, onGround: true, interact: 0, carry: false, spotted: 0, swapT: 0, swing: 0, breath: 1, latch: false, cyc: 0 };
  p.mag = W[0].mag; p.ammo = W[0].res; p.magMax = W[0].D.mag; p.D = W[0].D;
  return p;
}
function hurtPlayer(d, from) {
  if (P.hp <= 0 || M.done) return;
  P.hp -= d; P.hurtT = 1; audio.hurt();
  if (from) { const a = Math.atan2(from.x - P.pos.x, from.z - P.pos.z) - yaw; ui.hitDir(-a + Math.PI); }
  if (P.hp <= 0) { P.hp = 0; finish(false, 'kia'); }
}
function damageActor(a, d, src, head) {
  if (a.dead) return;
  a.hp -= d; a.alert = 10; if (a.state === 'idle' || a.state === 'patrol') a.state = 'combat';
  puff(a.mesh.position.clone().setY(head ? 1.65 : 1.2), 0x6a1610, head ? 6 : 3, 0.09, 0.45, 0.5);
  if (a.hp <= 0) {
    a.dead = true; a.deadT = 0; a.fallDir = rnd() < 0.5 ? 1 : -1; G.rigDie(a.mesh); if (a.team === 'enemy') dropLoot(a.mesh.position);
    if (a.team === 'enemy' && src === 'player') { P.kills++; ui.hitmark(true); }
    if (a.team === 'ally') ui.toast(tr('down', a.name ? nm(a.name) : tr('comrade')));
    M.onKill && M.onKill(a);
  } else { G.rigHit(a.mesh); if (src === 'player') ui.hitmark(false); }
}

// ---------- weapons ----------
let vm, flash, flashLight;
function cw() { return P.W[P.wi]; }
function buildViewModel() {
  if (vm) cam.remove(vm);
  vm = G.viewModel(P.side, cw().id); flash = vm.userData.flash;
  flashLight = new THREE.PointLight(0xffc070, 0, 10); flashLight.position.set(0, 0, -0.9); vm.add(flashLight);
  vm.traverse(o => { if (o.material) { o.renderOrder = 10; } });
  cam.add(vm); scene.add(cam); showWarhead();
}
function showWarhead() { const U = vm && vm.userData.U; if (U && U.warhead) U.warhead.forEach(o => o.visible = P.mag > 0); }
const HIP0 = new V3(0.16, -0.175, -0.42), HIPS = { pistol: new V3(0.13, -0.15, -0.36), knife: new V3(0.15, -0.13, -0.4), launcher: new V3(0.2, -0.11, -0.28) };
function hipPos() { return HIPS[P.D.kind] || HIP0; }
function adsPos() { const U = vm.userData.U; if (P.D.kind === 'launcher') return new V3(0.15, -0.085, -0.3); if (P.D.kind === 'knife') return hipPos(); return new V3(0, -(U.sight + 0.004), P.D.kind === 'pistol' ? -0.4 : cw().id === 'akr' ? -0.36 : -0.44); }
function storeSlot() { const w = cw(); w.mag = P.mag; w.res = P.ammo; }
function switchTo(i) {
  if (!P.W[i] || i === P.wi || P.nadeHold >= 0 || P.healT > 0) return;
  storeSlot(); P.reload = 0; P.wi = i; const w = cw(); P.D = w.D; P.mag = w.mag; P.ammo = w.res; P.magMax = w.D.mag || 0;
  P.swapT = 0.45; P.fireT = Math.max(P.fireT, 0.45); P.ads = 0; buildViewModel(); audio.click(); ui.toast(wName(w.id) + ' · ' + wType(w.id), 1);
}
function nextWeapon(dir = 1) { for (let k = 1; k <= 3; k++) { const i = (P.wi + k * dir + 3) % 3; if (P.W[i]) { switchTo(i); return; } } }
function hitScan(o, d, maxD) {
  let best = rayWorld(o, d, maxD), hit = null, head = false, veh = null;
  for (const a of actors) {
    if (a.dead || a.team !== 'enemy') continue;
    const p = a.mesh.position, crouchY = a.crouch ? -0.45 : 0;
    const th = raySphere(o, d, new V3(p.x, 1.65 + crouchY, p.z), 0.2, best); if (th >= 0) { best = th; hit = a; head = true; }
    const tb = raySphere(o, d, new V3(p.x, 1.15 + crouchY, p.z), 0.38, best); if (tb >= 0) { best = tb; hit = a; head = false; }
    const tl = raySphere(o, d, new V3(p.x, 0.55, p.z), 0.3, best); if (tl >= 0 && !a.crouch) { best = tl; hit = a; head = false; }
  }
  for (const dr of drones) { if (dr.dead) continue; const t = raySphere(o, d, dr.m.position, 0.45, best); if (t >= 0) { best = t; hit = dr; } }
  return { best, hit, head };
}
function fire() {
  const D = P.D;
  if (P.reload > 0 || P.healT > 0 || P.fireT > 0 || P.swapT > 0) return;
  if (D.semi || D.melee || D.kind === 'launcher') { if (P.latch) return; P.latch = true; }
  if (D.melee) return knifeSwing();
  if (P.mag <= 0) { audio.click(); P.fireT = 0.3; if (P.ammo > 0) startReload(); return; }
  P.mag--; P.fireT = D.rate; P.cyc = D.bolt || D.pump ? D.rate : 0;
  P.recoil = Math.min(P.recoil + D.recoil, 2.4);
  flash.visible = true; P.flashT = 0.05; P.flashNew = true; flash.material.rotation = rr(0, 6); flashLight.intensity = 3.2;
  if (D.kind === 'launcher') { fireRocket(D); return; }
  audio.shot(0); if (D.kind === 'sniper') { audio.shot(0); } casing(); muzzleSmoke();
  if (D.bolt || D.pump) setTimeout(() => audio.click(), D.rate * 450);
  const scoped = D.scope && P.ads > 0.8;
  const base = (P.ads > 0.5 ? D.spread[1] : D.spread[0]) * (1 + P.recoil * (D.kind === 'sniper' || D.kind === 'dmr' ? 0.1 : 0.6)) * (P.crouch ? 0.7 : 1) * (moving ? (scoped ? 4 : 1.6) : 1);
  const o = cam.position.clone(), muzzle = new V3(0, 0, vm.userData.U.muzzle).applyMatrix4(vm.matrixWorld);
  const dmgOf = new Map(); let anyHead = false, drone = null;
  for (let k = 0; k < (D.pellets || 1); k++) {
    const sp = base;
    const d = new V3(rr(-sp, sp), rr(-sp, sp), -1).normalize().applyQuaternion(cam.quaternion);
    const r = hitScan(o, d, D.kind === 'sniper' ? 400 : 300); const end = o.clone().addScaledVector(d, r.best);
    if (rnd() < (D.pellets ? 0.25 : 0.5)) tracer(muzzle, end);
    if (r.hit && r.hit.m) drone = r.hit;
    else if (r.hit) { let dm = r.head ? D.head : rr(D.dmg[0], D.dmg[1]); if (D.fall && r.best > D.fall) dm *= Math.max(0.3, 1 - (r.best - D.fall) / (D.fall * 2)); dmgOf.set(r.hit, (dmgOf.get(r.hit) || 0) + dm); anyHead = anyHead || r.head; }
    else if (r.best < 300) { const v = vehicles.find(v => !v.dead && v.m.position.distanceTo(end) < 3.2); if (v) { puff(end, 0xffd890, 3, 0.05, 0.25); if (k === 0) audio.click(); } else if (k < 4) bulletMark(end); }
  }
  if (drone) { drone.dead = true; puff(drone.m.position, 0x222222, 8, 0.08); ui.hitmark(true); audio.crack(); M.onDrone && M.onDrone(); }
  for (const [a, dm] of dmgOf) damageActor(a, dm, 'player', anyHead);
  alertNear(P.pos, D.kind === 'pistol' ? 32 : D.kind === 'sniper' ? 70 : 45);
  kick = Math.min(D.kind === 'sniper' ? 0.16 : 0.09, kick + 0.011 * (D.recoil / 0.35) * (P.ads > 0.5 ? 0.6 : 1)); yaw += rr(-0.003, 0.003) * (D.recoil / 0.35);
}
function knifeSwing() {
  P.swing = 0.5; P.fireT = 0.55; audio.zip && audio.zip();
  const fwd = new V3(-Math.sin(yaw), 0, -Math.cos(yaw)); let best = null, bd = 2.4;
  for (const a of actors) { if (a.dead || a.team !== 'enemy') continue; const v = a.mesh.position.clone().sub(P.pos).setY(0); const d = v.length(); if (d > bd) continue; v.normalize(); if (v.dot(fwd) < 0.6) continue; best = a; bd = d; }
  if (!best) return;
  const face = new V3(-Math.sin(best.mesh.rotation.y + Math.PI), 0, -Math.cos(best.mesh.rotation.y + Math.PI));
  const behind = face.dot(fwd) < -0.2 ? false : true; const unaware = best.state !== 'combat' || !best.los;
  setTimeout(() => { if (best.dead) return; damageActor(best, unaware || behind ? 220 : 70, 'player', false); if (!(unaware || behind)) alertNear(P.pos, 12); }, 160);
}
function fireRocket(D) {
  audio.shot(0); audio.boom(14); shake = Math.max(shake, 0.35);
  const d = new V3(rr(-D.spread[P.ads > 0.5 ? 1 : 0], D.spread[P.ads > 0.5 ? 1 : 0]), rr(-0.004, 0.004), -1).normalize().applyQuaternion(cam.quaternion);
  const p = new V3(0, 0, vm.userData.U.muzzle).applyMatrix4(vm.matrixWorld);
  const m = new THREE.Group(); const body = new THREE.Mesh(BOX, mat(0x4e5a35)); body.scale.set(0.08, 0.08, 0.5); m.add(body);
  const glow = new THREE.Sprite(sprMat('flash', 0xffb060, true)); glow.scale.set(0.5, 0.5, 1); glow.position.z = 0.3; m.add(glow);
  m.position.copy(p); m.lookAt(p.clone().add(d)); scene.add(m);
  rockets.push({ m, v: d.multiplyScalar(D.rocket.v), t: 0, R: D.rocket });
  alertNear(P.pos, 60); P.mag = 0; showWarhead();
  // back blast
  const bb = cam.position.clone().add(new V3(0, 0, 1.2).applyQuaternion(cam.quaternion)); smoke(bb, 6, 0x9a9488, 0.8);
  if (P.ammo > 0) setTimeout(() => { if (P && cw().D === D) startReload(); }, 500);
}
function updateRockets(dt) {
  for (let i = rockets.length - 1; i >= 0; i--) { const r = rockets[i]; r.t += dt; const p = r.m.position; const step = r.v.length() * dt; const dir = r.v.clone().normalize();
    let hitT = rayWorld(p, dir, step), boom = hitT < step, direct = null;
    for (const v of vehicles) if (!v.dead) for (const [cx, cz] of vehCircles(v)) { const t = raySphere(p, dir, new V3(cx, 1.3, cz), 1.5, step + 0.01); if (t >= 0 && (!boom || t <= hitT)) { boom = true; hitT = t; direct = v; } }
    for (const a of actors) if (!a.dead && a.team === 'enemy') { const t = raySphere(p, dir, a.mesh.position.clone().setY(1.1), 0.5, step); if (t >= 0) { boom = true; hitT = Math.min(hitT, t); } }
    if (boom || r.t > 5) { const at = p.clone().addScaledVector(dir, Math.min(hitT, step)); scene.remove(r.m); rockets.splice(i, 1); if (direct) damageVehicle(direct, r.R.dmg, true); explode(at, r.R.r, r.R.blast, 'player'); alertNear(at, 60); continue; }
    p.addScaledVector(r.v, dt); r.v.y -= 1.2 * dt; if (rnd() < 0.8) smoke(p.clone(), 1, 0xb8b2a6, 0.5); }
}
function startReload() { if (P.D.melee || P.reload > 0 || P.mag >= P.magMax || P.ammo <= 0) return; P.reload = P.reloadMax = P.D.reload; audio.reload(); }
// ---------- armored vehicles ----------
function spawnVehicle(x, z, rot) {
  const side = P.side === 'ua' ? 'ru' : 'ua'; const m = G.apc(side); m.position.set(x, 0, z); m.rotation.y = rot; scene.add(m);
  const v = { m, hp: 120, maxHp: 120, dead: false, fireT: rr(3, 5), mgT: rr(1, 2), mgB: 0, t: 0, smokeT: 0 }; vehicles.push(v);
  ui.toast(tr('apcWarn'), 2.6); audio.droneOn && 0; return v;
}
function damageVehicle(v, d, direct) {
  if (v.dead) return; v.hp -= d; ui.hitmark(v.hp <= 0); if (direct) ui.toast(tr('apcHit', Math.max(0, Math.ceil(v.hp / v.maxHp * 100))), 1.2);
  if (v.hp <= 0) { v.dead = true; P.kills++; explode(v.m.position.clone().setY(1.6), 6, 70, 'apc');
    v.m.traverse(o => { if (o.material && o.material.color) { o.material = o.material.clone(); o.material.color.multiplyScalar(0.25); } }); v.m.userData.tur.rotation.z = 0.25;
    M_plumes.push(v.m.position.clone()); ui.toast(tr('apcDown'), 2.4); M.onVehicle && M.onVehicle(v); }
}
function vehicleUpdate(v, dt) {
  const p = v.m.position; if (v.dead) return;
  v.t += dt; const toP = new V3(P.pos.x - p.x, 0, P.pos.z - p.z); const dist = toP.length();
  const eye = p.clone().setY(3.0), tgt = P.pos.clone().setY(P.crouch ? 0.95 : 1.45); const see = dist < 95 && losTo(eye, tgt);
  // drive toward a stand-off point
  if (dist > (see ? 34 : 18)) { const want = Math.atan2(toP.x, toP.z) + Math.PI; let dh = want - v.m.rotation.y; dh = Math.atan2(Math.sin(dh), Math.cos(dh));
    v.m.rotation.y += Math.max(-0.5 * dt, Math.min(0.5 * dt, dh)); const sp = 3.4 * dt, fx0 = -Math.sin(v.m.rotation.y), fz0 = -Math.cos(v.m.rotation.y); const nx = p.x + fx0 * sp, nz = p.z + fz0 * sp;
    const blk = blocked(nx + fx0 * 2.4, nz + fz0 * 2.4, 1.3, 0, 2, v);
    if (!blk || (blk.x0 !== undefined && blk.y1 < 1.2)) { p.x = Math.max(-76, Math.min(76, nx)); p.z = Math.max(-76, Math.min(76, nz)); v.m.userData.wheels.forEach(w => w.rotation.x += sp * 1.8); } else v.m.rotation.y += 0.9 * dt; }
  // turret
  const tur = v.m.userData.tur; const want = Math.atan2(toP.x, toP.z) - v.m.rotation.y + Math.PI; let dt2 = want - tur.rotation.y; dt2 = Math.atan2(Math.sin(dt2), Math.cos(dt2)); tur.rotation.y += Math.max(-1.2 * dt, Math.min(1.2 * dt, dt2));
  const aimed = Math.abs(dt2) < 0.12;
  if (see && aimed) {
    v.fireT -= dt; v.mgT -= dt;
    const muz = new V3(0, 0.32, -2.5).applyMatrix4(tur.matrixWorld);
    if (v.fireT <= 0) { v.fireT = rr(3.2, 4.8) / (M.diff || 1); audio.shot(muz.distanceTo(cam.position) * 0.5); audio.boom(muz.distanceTo(cam.position)); fireball(muz, 0.6);
      const err = 1.2 + dist * 0.045; const hit = P.pos.clone().add(new V3(rr(-err, err), 0, rr(-err, err))).setY(0.3); tracer(muz, hit, 0xffc070);
      setTimeout(() => { if (!M.done) explode(hit, 3.6, 58, 'apc'); }, 140); }
    if (v.mgT <= 0) { if (!v.mgB) v.mgB = ri(4, 8); v.mgB--; v.mgT = v.mgB > 0 ? 0.11 : rr(1.4, 2.6);
      const from = new V3(0.25, 0.3, -1.3).applyMatrix4(tur.matrixWorld); audio.shot(from.distanceTo(cam.position)); if (rnd() < 0.5) tracer(from, tgt.clone().add(new V3(rr(-1.5, 1.5), rr(-0.8, 0.8), rr(-1.5, 1.5))), 0xff9a6a);
      if (rnd() < Math.max(0.05, 0.3 - dist / 180) * (P.crouch ? 0.6 : 1) * (M.diff || 1)) hurtPlayer(rr(8, 12), p); else if (dist < 30) audio.whiz(); }
  } else { v.fireT = Math.max(v.fireT, 1.2); }
  if (v.hp < v.maxHp * 0.5) { v.smokeT -= dt; if (v.smokeT <= 0) { v.smokeT = 0.3; smoke(p.clone().setY(2.6), 1, 0x2e2c28, 0.8); } }
}
// grenade: hold to pull pin and charge, release to throw
let nadeHand = null, nadeArc = null, nadeRing = null;
const NADE_G = 14, NADE_CHARGE = 1.3;
function nadeModel(scale = 1) {
  const g = new THREE.Group();
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.035 * scale, 10, 8), mat(0x4a5534, { roughness: 0.7 })); body.scale.y = 1.25; g.add(body);
  const top = new THREE.Mesh(new THREE.CylinderGeometry(0.012 * scale, 0.014 * scale, 0.025 * scale, 8), mat(0x777770, { metalness: 0.5, roughness: 0.4 })); top.position.y = 0.05 * scale; g.add(top);
  const lever = new THREE.Mesh(BOX, mat(0x8a8a80, { metalness: 0.5, roughness: 0.4 })); lever.scale.set(0.008 * scale, 0.06 * scale, 0.014 * scale); lever.position.set(0.02 * scale, 0.025 * scale, 0); lever.rotation.z = -0.25; g.add(lever);
  return g;
}
function nadeDir() { return new V3(0, 0.28, -1).normalize().applyQuaternion(cam.quaternion); }
function nadeSpeed() { return 7 + 17 * Math.min(1, P.nadeHold / NADE_CHARGE); }
function nadeStart() { return cam.position.clone().add(new V3(0.18, -0.08, -0.35).applyQuaternion(cam.quaternion)); }
function beginNade() {
  if (!P || P.nades <= 0 || P.healT > 0 || P.nadeHold >= 0 || M.done) return;
  P.nadeHold = 0; P.reload = 0; audio.pin();
  if (!nadeHand) { nadeHand = nadeModel(1); const glove = new THREE.Mesh(BOX, mat(0x3a3a32)); glove.scale.set(0.06, 0.05, 0.08); glove.position.set(0, -0.035, 0.01); nadeHand.add(glove); }
  nadeHand.scale.setScalar(0.55); nadeHand.position.set(0.2, -0.17, -0.4); cam.add(nadeHand); nadeHand.visible = true;
  if (!nadeArc) {
    nadeArc = new THREE.InstancedMesh(new THREE.SphereGeometry(0.07, 6, 4), new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: 0.85, depthWrite: false, fog: false }), 40);
    nadeArc.frustumCulled = false;
    nadeRing = new THREE.Mesh(new THREE.RingGeometry(0.6, 0.8, 24), new THREE.MeshBasicMaterial({ color: 0xffd060, transparent: true, opacity: 0.8, depthWrite: false, side: THREE.DoubleSide }));
    nadeRing.rotation.x = -Math.PI / 2;
  }
  scene.add(nadeArc); scene.add(nadeRing);
}
function updateNadeAim(dt) {
  if (P.nadeHold < 0) return;
  P.nadeHold += dt; const pw = Math.min(1, P.nadeHold / NADE_CHARGE);
  // wind-up: arm pulls back while charging
  nadeHand.position.set(0.2 + pw * 0.04, -0.17 + pw * 0.05, -0.4 + pw * 0.1); nadeHand.rotation.x = -pw * 0.6;
  const p = nadeStart(), v = nadeDir().multiplyScalar(nadeSpeed()); let land = null, n = 0; const m4 = new THREE.Matrix4();
  for (let i = 0; i < 40; i++) {
    const dc = p.distanceTo(cam.position); const sc = land || dc < 1.8 ? 0 : Math.min(1.6, 0.6 + dc * 0.03); m4.makeScale(sc, sc, sc); m4.setPosition(p.x, p.y, p.z); nadeArc.setMatrixAt(i, m4); n = i;
    if (land) continue;
    for (let k = 0; k < 3; k++) { v.y -= NADE_G * 0.02; p.addScaledVector(v, 0.02); }
    if (p.y <= 0.07 || blocked(p.x, p.z, 0.07, p.y - 0.1, p.y + 0.1)) { p.y = Math.max(0.07, p.y); land = p.clone(); }
  }
  nadeArc.instanceMatrix.needsUpdate = true;
  if (land) { nadeRing.visible = true; nadeRing.position.set(land.x, Math.max(0.06, land.y - 0.05), land.z); const s = 1 + 0.15 * Math.sin(performance.now() / 120); nadeRing.scale.set(s, s, s); } else nadeRing.visible = false;
  ui.nadePower && ui.nadePower(pw);
}
function releaseNade() {
  if (!P || P.nadeHold < 0) return;
  const speed = nadeSpeed(); P.nadeHold = -1; P.nades--;
  const m = nadeModel(1.6); m.position.copy(nadeStart()); scene.add(m);
  nades.push({ m, v: nadeDir().multiplyScalar(speed), t: 2.6, src: 'player' });
  endNadeAim(); audio.click();
}
function cancelNade() { if (P && P.nadeHold >= 0) { P.nadeHold = -1; endNadeAim(); } }
function endNadeAim() { if (nadeHand) cam.remove(nadeHand); if (nadeArc) { scene.remove(nadeArc); scene.remove(nadeRing); } ui.nadePower && ui.nadePower(-1); }
function throwNade() { beginNade(); if (P.nadeHold >= 0) { P.nadeHold = NADE_CHARGE * 0.6; releaseNade(); } }
function bandage() { if (P.band <= 0 || P.hp >= P.maxHp || P.healT > 0) return; P.band--; P.healT = 3; audio.zip(); }
function alertNear(p, r) { for (const a of actors) if (!a.dead && a.team === 'enemy' && a.mesh.position.distanceTo(p) < r) { a.alert = Math.max(a.alert, 6); if (a.state === 'idle' || a.state === 'patrol') a.state = 'combat'; } }

// ---------- AI ----------
function nearestFoe(a) {
  let best = null, bd = 1e9; const p = a.mesh.position;
  if (a.team === 'enemy') { bd = p.distanceTo(P.pos); best = 'player'; for (const b of actors) if (!b.dead && b.team === 'ally') { const d = p.distanceTo(b.mesh.position); if (d < bd * 0.8) { bd = d; best = b; } } }
  else for (const b of actors) if (!b.dead && b.team === 'enemy') { const d = p.distanceTo(b.mesh.position); if (d < bd) { bd = d; best = b; } }
  return [best, bd];
}
function findCover(a, threat) {
  const p = a.mesh.position; let best = null, bs = 1e9;
  for (let i = 0; i < 14; i++) {
    const s = solids[Math.floor(rnd() * solids.length)]; if (!s || s.y1 < 0.9 || s.y1 - s.y0 > 12) continue;
    const cx = (s.x0 + s.x1) / 2, cz = (s.z0 + s.z1) / 2; const dir = new V3(cx - threat.x, 0, cz - threat.z).normalize();
    const hw = Math.max(s.x1 - s.x0, s.z1 - s.z0) / 2 + 0.8; const c = new V3(cx + dir.x * Math.min(hw, 3), 0, cz + dir.z * Math.min(hw, 3));
    if (blocked(c.x, c.z, 0.35)) continue;
    const d = c.distanceTo(p); if (d > 22) continue; const sc = d + Math.abs(c.distanceTo(threat) - 22) * 0.4;
    if (sc < bs) { bs = sc; best = c; }
  }
  return best;
}
function aiUpdate(a, dt) {
  const p = a.mesh.position;
  if (a.dead) { if (a.mesh.userData.rig) { if (a.deadT < 3) { a.deadT += dt; G.animRig(a.mesh, 0, false, false, dt); } return; } if (a.deadT < 1) { a.deadT += dt * 1.8; a.mesh.rotation.x = -Math.min(a.deadT, 1) * Math.PI / 2 * a.fallDir; a.mesh.position.y = Math.min(a.deadT, 1) * 0.15; } return; }
  const [foe, fd] = nearestFoe(a); const foePos = foe === 'player' ? P.pos : foe ? foe.mesh.position : null;
  a.losT -= dt;
  if (a.losT <= 0 && foePos) {
    a.losT = 0.25 + rnd() * 0.15;
    const eye = p.clone().setY(a.crouch ? 1.15 : 1.6), tgt = foePos.clone().setY(foe === 'player' ? (P.crouch ? 0.95 : 1.45) : 1.4);
    const view = M.night ? (P.crouch ? 16 : 26) : (P.crouch ? 45 : 70);
    a.los = fd < (a.alert > 0 ? view * 1.6 : view) && losTo(eye, tgt);
    if (a.los) { if (a.team === 'enemy' && foe === 'player' && a.state !== 'combat') { a.state = 'combat'; P.spotted++; M.onSpotted && M.onSpotted(a); } a.alert = 8; a.lastSeen = foePos.clone(); }
  }
  if (a.alert > 0) a.alert -= dt;
  let move = null, sp = a.speed;
  if (a.team === 'ally' && (!foe || fd > 40 || !a.los)) {
    const lead = P.pos; const off = new V3(Math.sin(yaw + a.slot) * 3, 0, Math.cos(yaw + a.slot) * 3);
    const goal = a.hold ? a.hold : lead.clone().add(off); if (p.distanceTo(goal) > 2.5) move = goal; sp = p.distanceTo(goal) > 10 ? 5.5 : 3.2;
    a.crouch = P.crouch;
  }
  if (a.state === 'patrol' && a.team === 'enemy') { if (!a.goal || p.distanceTo(a.goal) < 1) a.goal = a.home.clone().add(new V3(rr(-10, 10), 0, rr(-10, 10))); move = a.goal; sp = 1.4; }
  if (a.state === 'combat' || (a.team === 'ally' && foe && a.los)) {
    a.cool -= dt;
    if (a.cover && p.distanceTo(a.cover) > 0.8) { move = a.cover; sp = a.speed * 1.4; a.crouch = false; }
    else { a.crouch = a.los && rnd() < 0.5 ? a.crouch : true; if (!a.los) a.crouch = false; }
    if (a.cool <= 0) {
      a.cool = rr(3, 7);
      if (rnd() < 0.55 && foePos) a.cover = findCover(a, foePos);
      else if (!a.los && a.lastSeen) a.cover = a.lastSeen.clone().add(new V3(rr(-6, 6), 0, rr(-6, 6)));
      if (a.rush) a.cover = foePos.clone().add(new V3(rr(-4, 4), 0, rr(-4, 4)));
    }
    if (a.los && foePos) {
      const ang = Math.atan2(foePos.x - p.x, foePos.z - p.z); a.mesh.rotation.y = ang + Math.PI;
      a.burstT = (a.burstT || 0) - dt;
      if (a.burstT <= 0) {
        if (!a.burst) a.burst = ri(2, 5);
        a.burst--; a.burstT = a.burst > 0 ? 0.12 : rr(0.9, 2.2) * (M.night ? 1.4 : 1);
        shoot(a, foe, foePos, fd);
      }
    }
  }
  if (move) {
    const d = new V3(move.x - p.x, 0, move.z - p.z); const L = d.length();
    if (L > 0.3) { d.divideScalar(L); const s = Math.min(sp * dt, L) * (a.crouch ? 0.55 : 1); const ox = p.x, oz = p.z; moveCircle(p, d.x * s, d.z * s, 0.35, 1.6);
      if (Math.abs(p.x - ox) + Math.abs(p.z - oz) < s * 0.3) { a.cover = null; a.goal = null; }
      if (!a.los) a.mesh.rotation.y = Math.atan2(d.x, d.z) + Math.PI; a.step += dt * sp * 3; }
  }
  if (a.mesh.userData.rig) { const sp = a.lastPos ? Math.hypot(p.x - a.lastPos.x, p.z - a.lastPos.z) / Math.max(dt, 1e-3) : 0; a.spd = (a.spd || 0) * 0.8 + sp * 0.2; a.lastPos = (a.lastPos || new V3()).copy(p); G.animRig(a.mesh, a.spd, a.crouch, a.los && a.state !== 'patrol', dt); }
  else G.animSoldier(a.mesh, a.step, !!move, a.crouch, dt);
}
function shoot(a, foe, foePos, dist) {
  G.rigShoot(a.mesh);
  const p = a.mesh.position; const from = p.clone().setY(a.crouch ? 1.05 : 1.4);
  const fromRot = new V3(Math.sin(a.mesh.rotation.y + Math.PI) * 0.6, 0, Math.cos(a.mesh.rotation.y + Math.PI) * 0.6); from.add(fromRot);
  audio.shot(from.distanceTo(cam.position));
  let hitChance;
  if (foe === 'player') { hitChance = Math.max(0.04, 0.36 - dist / 140) * a.acc * (P.crouch ? 0.6 : 1) * (moving ? 0.7 : 1) * (M.night ? 0.55 : 1) * (M.diff || 1);
    const end = foePos.clone().setY(1.3).add(new V3(rr(-1.5, 1.5), rr(-0.8, 1), rr(-1.5, 1.5)));
    if (rnd() < 0.45) tracer(from, end, a.team === 'enemy' ? 0xff9a6a : 0xffe08a);
    if (rnd() < hitChance) hurtPlayer(rr(7, 13), p); else if (dist < 25) audio.whiz();
  } else if (foe) { hitChance = Math.max(0.08, 0.4 - dist / 120) * a.acc; const end = foePos.clone().setY(1.2).add(new V3(rr(-1, 1), rr(-0.5, 0.8), rr(-1, 1))); if (rnd() < 0.4) tracer(from, end, a.team === 'enemy' ? 0xff9a6a : 0xffe08a);
    if (rnd() < hitChance) damageActor(foe, rr(20, 40) * (foe.team === 'ally' ? 0.6 : 1), a.team === 'ally' ? 'ally' : 'enemy'); }
}

// ---------- drones & artillery ----------
function spawnDrone() {
  const ang = rr(0, Math.PI * 2), d = rr(55, 75);
  const m = new THREE.Group(); const b = new THREE.Mesh(BOX, mat(0x262626)); b.scale.set(0.35, 0.12, 0.35); m.add(b);
  for (const [x, z] of [[0.28, 0.28], [-0.28, 0.28], [0.28, -0.28], [-0.28, -0.28]]) { const r = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.01, 8), mat(0x555555, { transparent: true, opacity: 0.6 })); r.position.set(x, 0.07, z); m.add(r); }
  const war = new THREE.Mesh(BOX, mat(0x4b5a33)); war.scale.set(0.12, 0.12, 0.32); war.position.set(0, -0.1, 0); m.add(war);
  m.position.set(P.pos.x + Math.cos(ang) * d, rr(18, 28), P.pos.z + Math.sin(ang) * d); scene.add(m);
  drones.push({ m, dead: false, t: 0, phase: 'hunt', speed: rr(11, 15) }); audio.droneOn(); ui.toast(tr('droneWarn'), 2.5);
}
function droneUpdate(d, dt) {
  if (d.dead) { if (!d.boom) { d.boom = 1; d.m.visible = false; if (d.fall !== false) explode(d.m.position.clone().setY(Math.max(0.3, d.m.position.y)), 3, 30, 'drone'); } return; }
  d.t += dt; const tgt = P.pos.clone().setY(P.crouch ? 0.9 : 1.4); const p = d.m.position;
  const dist = p.distanceTo(tgt);
  // under cover (roof/solid above or LOS blocked) drone circles and searches
  const seen = losTo(p, tgt);
  const v = new V3().subVectors(tgt, p);
  if (d.phase === 'hunt') { v.y = 0; if (v.length() < 18 && seen) d.phase = 'dive'; v.normalize().multiplyScalar(d.speed * dt); p.add(v); p.y += (14 - p.y) * dt * 0.5; }
  else { if (!seen && dist > 6) { d.phase = 'hunt'; } v.normalize().multiplyScalar(d.speed * 1.5 * dt); p.add(v); if (dist < 1.6) { d.dead = true; } }
  d.m.rotation.y += dt * 8; d.m.lookAt(tgt.x, p.y - 2, tgt.z);
  if (p.y < 0.3 || blocked(p.x, p.z, 0.2, p.y - 0.3, p.y + 0.3)) d.dead = true;
  if (d.t > 40) { d.dead = true; d.fall = false; }
}
function artillery(n = 3) {
  audio.whistle();
  for (let i = 0; i < n; i++) {
    const p = P.pos.clone().add(new V3(rr(-14, 14), 0, rr(-14, 14)));
    const ring = new THREE.Mesh(new THREE.RingGeometry(5.2, 6, 24), new THREE.MeshBasicMaterial({ color: 0xff4030, transparent: true, opacity: 0.5, depthWrite: false }));
    ring.rotation.x = -Math.PI / 2; ring.position.copy(p).setY(0.05); scene.add(ring);
    shells.push({ p, ring, t: 2.2 + i * 0.6 });
  }
  ui.toast(tr('artWarn'), 2);
}

// ---------- mission ----------
function pickGoal(o) { const g = new V3(rr(-20, 20), 0, rr(-48, -30)); if (o.type === 'extract' || o.type === 'gauntlet') g.set(rr(-30, 30), 0, -70); return g; }
function setupMission(o, goal) {
  M = Object.assign({ t: 0, done: false, night: o.time === 'night', diff: o.diff || 1 }, o);
  M.goal = goal;
  const ring = new THREE.Mesh(new THREE.RingGeometry(o.type === 'defend' ? 9.5 : 3.6, o.type === 'defend' ? 10 : 4, 32), new THREE.MeshBasicMaterial({ color: 0x6ee7ff, transparent: true, opacity: 0.45, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.copy(goal).setY(0.06); scene.add(ring); M.ring = ring;
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.15, 30, 6, 1, true), new THREE.MeshBasicMaterial({ color: 0x6ee7ff, transparent: true, opacity: 0.18, depthWrite: false })); beam.position.copy(goal).setY(15); scene.add(beam); M.beam = beam;
  if (o.type === 'defend') { P.pos.copy(goal).add(new V3(0, 0, 3)); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; sandbags(goal.x + Math.sin(a) * 7, goal.z + Math.cos(a) * 7, 3.5, a + Math.PI / 2, 1, 0x8a7a55, true); } }
  const n = o.enemies || 8;
  const zoneEnemies = o.type === 'assault' || o.type === 'rescue' || o.type === 'recon' ? n : o.type === 'defend' ? 0 : Math.ceil(n * 0.5);
  for (let i = 0; i < zoneEnemies; i++) { let x, z, k = 0; do { x = goal.x + rr(-16, 16); z = goal.z + rr(-14, 14); } while (blocked(x, z, 0.5) && k++ < 20); spawnSoldier(x, z, 'enemy', { state: rnd() < 0.5 ? 'patrol' : 'idle', acc: o.acc || 1, zone: true }); }
  if (o.type !== 'defend') for (let i = 0; i < n - zoneEnemies; i++) { let x, z, k = 0; do { x = rr(-60, 60); z = rr(-60, 30); } while ((blocked(x, z, 0.5) || Math.hypot(x - P.pos.x, z - P.pos.z) < 30) && k++ < 20); spawnSoldier(x, z, 'enemy', { state: 'patrol', acc: o.acc || 1 }); }
  M.waves = o.type === 'defend' ? (o.waves || 3) : 0; M.waveT = 6; M.wave = 0;
  (o.allies || []).forEach((nm, i) => {
    if (o.type === 'defend') { const ang = (i ? 0.9 : -0.9); const a = spawnSoldier(goal.x + Math.sin(ang) * 6, goal.z + Math.cos(ang) * 6, 'ally', { name: nm, acc: 0.9 }); a.hold = a.mesh.position.clone(); a.slot = 0; a.mesh.rotation.y = Math.PI; return; }
    const a = spawnSoldier(P.pos.x + (i ? 2 : -2), P.pos.z + 3, 'ally', { name: nm, acc: 0.9 }); a.slot = (i ? 2.4 : -2.4); a.state = 'follow'; });
  M.droneT = o.drones ? rr(12, 25) : 1e9; M.artT = o.artillery ? rr(15, 30) : 1e9;
  M.markers = []; if (o.type === 'recon') { for (let i = 0; i < 3; i++) M.markers.push({ p: new V3(rr(-55, 55), 0, rr(-60, 20)), ok: false }); M.markers.forEach(m => { const r = new THREE.Mesh(new THREE.RingGeometry(2.6, 3, 24), new THREE.MeshBasicMaterial({ color: 0xffe36e, transparent: true, opacity: 0.5, depthWrite: false })); r.rotation.x = -Math.PI / 2; r.position.copy(m.p).setY(0.06); scene.add(r); m.r = r; }); }
  if (o.type === 'rescue') { const w = soldierMesh('ally', P.side); w.rotation.x = -Math.PI / 2; w.position.copy(goal).setY(0.2); scene.add(w); M.wounded = w; }
  M.start = P.pos.clone();
  M.apc = o.apc || 0;
  if (M.apc && o.type !== 'defend') for (let i = 0; i < M.apc; i++) spawnVehicle(goal.x + rr(-14, 14), Math.max(-74, goal.z - 16 - i * 12), Math.PI);
  scatterPickups(o);
}
function objectiveText() {
  const T = M.type, rem = actors.filter(a => !a.dead && a.team === 'enemy' && (a.zone || T === 'defend')).length;
  if (T === 'assault') return tr('oAssault', rem);
  if (T === 'defend') return M.wave <= M.waves ? tr('oDefend', M.wave, M.waves, actors.filter(a => !a.dead && a.team === 'enemy').length) : tr('oDefendDone');
  if (T === 'extract') return tr('oExtract');
  if (T === 'gauntlet') return tr('oGauntlet');
  if (T === 'rescue') return P.carry ? tr('oCarry') : tr('oRescue');
  if (T === 'recon') return tr('oRecon', M.markers.filter(m => m.ok).length);
  return '';
}
function curGoal() {
  if (M.type === 'rescue' && P.carry) return M.start;
  if (M.type === 'recon') { const m = M.markers.find(m => !m.ok); return m ? m.p : M.start; }
  return M.goal;
}
function missionUpdate(dt) {
  M.t += dt; const g = curGoal(); const dg = Math.hypot(P.pos.x - g.x, P.pos.z - g.z);
  M.ring.position.set(g.x, 0.06, g.z); M.beam.position.set(g.x, 15, g.z);
  if (M.type === 'assault') { const rem = actors.filter(a => !a.dead && a.team === 'enemy' && a.zone).length; if (rem === 0 && dg < 12) finish(true); }
  if (M.type === 'extract' || M.type === 'gauntlet') { if (dg < 4) finish(true); }
  if (M.type === 'rescue') {
    if (!P.carry && dg < 3) { ui.prompt(mobile ? tr('holdBtn') : tr('holdE')); if (keys.KeyE || touch.use) { P.interact += dt; ui.progress(P.interact / 3); if (P.interact >= 3) { P.carry = true; M.wounded.visible = false; ui.toast(tr('carried')); alertNear(P.pos, 60); ui.progress(0); } } else { P.interact = 0; ui.progress(0); } }
    else ui.prompt('');
    if (P.carry && dg < 4) finish(true);
  }
  if (M.type === 'recon') { const m = M.markers.find(m => !m.ok); if (m && dg < 3) { m.ok = true; m.r.visible = false; ui.toast(tr('reconOk')); audio.click(); } if (!m && dg < 4) finish(true); }
  if (M.type === 'defend') {
    const alive = actors.filter(a => !a.dead && a.team === 'enemy').length;
    if (M.wave === 0 || (alive <= 1 && M.wave <= M.waves)) { M.waveT -= dt; if (M.waveT <= 0) { M.wave++; if (M.wave > M.waves) { finish(true); return; } M.waveT = 8; const k = (M.enemies || 6) + M.wave * 2; ui.toast(tr('wave', M.wave), 2); if (M.wave === 2 && M.apc) for (let i = 0; i < M.apc; i++) spawnVehicle(Math.max(-70, Math.min(70, M.goal.x + rr(-22, 22))), Math.min(74, M.goal.z + 58), 0);
      for (let i = 0; i < k; i++) { const ang = rr(-1.2, 1.2) - Math.PI / 2 * 0 + Math.PI; const d = rr(45, 60); let x = M.goal.x + Math.sin(ang) * d, z = M.goal.z + Math.cos(ang) * d * -1; x = Math.max(-75, Math.min(75, x)); z = Math.max(-75, Math.min(75, z)); const a = spawnSoldier(x, z, 'enemy', { state: 'combat', acc: M.acc || 1 }); a.rush = rnd() < 0.35; a.lastSeen = M.goal.clone(); a.cover = M.goal.clone().add(new V3(rr(-12, 12), 0, rr(-12, 12))); a.alert = 10; } } }
  }
  M.droneT -= dt; if (M.droneT <= 0) { spawnDrone(); M.droneT = rr(18, 35) / (M.drones || 1); }
  M.artT -= dt; if (M.artT <= 0) { artillery(M.type === 'gauntlet' ? 4 : 3); M.artT = rr(20, 40) / (M.artillery || 1); }
  if (M.timeLimit && M.t > M.timeLimit) finish(false, 'time');
  if (M.type === 'recon' && P.spotted > 2 && !M.warned) { M.warned = 1; ui.toast(tr('spotted')); }
  const allies = actors.filter(a => a.team === 'ally'); M.alliesLost = allies.filter(a => a.dead).map(a => a.name);
}
function finish(win, why) {
  if (M.done) return; M.done = true; running = false; audio.droneOff(); cancelNade();
  document.exitPointerLock && document.exitPointerLock();
  storeSlot(); const w0 = P.W[0]; const res = { win, why, kills: P.kills, hp: Math.round(P.hp), ammo: Math.min(300, (w0.mag + w0.res) * w0.D.cost), nades: P.nades, band: P.band, time: Math.round(M.t), spotted: P.spotted, alliesLost: M.alliesLost || [] };
  setTimeout(() => onEnd && onEnd(res), win ? 900 : 1600);
  ui.end(win, why);
}

// ---------- loop ----------
let moving = false, last = 0;
const GFX = { info: () => { R.info.autoReset = false; R.info.reset(); if (GFX.comp) GFX.comp.render(0.016); else R.render(scene, cam); const i = R.info.render, o = { calls: i.calls, tris: i.triangles, level: GFX.level }; R.info.autoReset = true; return o; }, mode: 'auto', level: 2, shadow: true, comp: null, setGrade: null, ft: 16, n: 0, warm: 0 };
const GradeShader = { uniforms: { tDiffuse: { value: null }, tint: { value: new V3(1, 1, 1) }, sat: { value: 1 }, t: { value: 0 }, px: { value: new THREE.Vector2(1 / 1280, 1 / 720) } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform vec3 tint; uniform float sat, t; uniform vec2 px; varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
    void main(){ vec3 c = texture2D(tDiffuse, vUv).rgb;
      vec3 b = (texture2D(tDiffuse, vUv + vec2(px.x, 0.)).rgb + texture2D(tDiffuse, vUv - vec2(px.x, 0.)).rgb + texture2D(tDiffuse, vUv + vec2(0., px.y)).rgb + texture2D(tDiffuse, vUv - vec2(0., px.y)).rgb) * 0.25;
      c = clamp(c + (c - b) * 0.38, 0., 1.); float l = dot(c, vec3(0.299, 0.587, 0.114)); c = mix(vec3(l), c, sat) * tint;
      c = mix(c, c * c * (3. - 2. * c), 0.16); vec2 q = vUv - 0.5; c *= 1. - smoothstep(0.35, 0.95, length(q) * 1.15) * 0.3;
      c += (h(vUv * 913. + t) - 0.5) * 0.022; gl_FragColor = vec4(c, 1.); }` };
function buildComposer() {
  if (GFX.comp) { GFX.comp.dispose && GFX.comp.dispose(); GFX.comp = null; } if (mobile || GFX.level < 1 || !THREE.EffectComposer || !scene) return;
  const sz = new THREE.Vector2(); R.getSize(sz); const pr = R.getPixelRatio();
  const rt = new THREE.WebGLRenderTarget(sz.x * pr, sz.y * pr, { type: THREE.HalfFloatType, samples: GFX.level >= 2 ? 0 : 4 }); const C = new THREE.EffectComposer(R, rt); C.setPixelRatio(pr); C.setSize(sz.x, sz.y);
  if (GFX.level >= 2) { const ao = new THREE.N8AOPass(scene, cam, sz.x, sz.y); Object.assign(ao.configuration, { aoRadius: 1.3, distanceFalloff: 0.8, intensity: 1.7, gammaCorrection: false, halfRes: true }); ao.configuration.color = new THREE.Color(0x0c0a08); ao.setQualityMode && ao.setQualityMode('Medium'); C.addPass(ao); } else C.addPass(new THREE.RenderPass(scene, cam));
  C.addPass(new THREE.UnrealBloomPass(new THREE.Vector2(sz.x / 2, sz.y / 2), 0.42, 0.55, 0.96)); C.addPass(new THREE.OutputPass());
  if (GFX.level >= 2) C.addPass(new THREE.SMAAPass(sz.x * pr, sz.y * pr)); const gp = new THREE.ShaderPass(GradeShader); C.addPass(gp); GFX.grade = gp; gp.uniforms.px.value.set(1 / (sz.x * pr), 1 / (sz.y * pr));
  GFX.setGrade = g => { if (!g) return; gp.uniforms.tint.value.set(...g.tint); gp.uniforms.sat.value = g.sat; }; GFX.setGrade(grade); GFX.comp = C;
}
// quality levels: 2 full, 1 bloom only, 0 plain; phones: 2 shadows, 1 no shadows, 0 reduced resolution
function applyLevel(l) {
  GFX.level = l; GFX.shadow = mobile ? l >= 2 : true; const base = mobile ? [0.9, 1.15, 1.35][l] : [1, 1.25, 1.5][l]; R.setPixelRatio(Math.min(devicePixelRatio, base)); if (sunLight) sunLight.castShadow = GFX.shadow; if (GFX.rs) GFX.rs(); buildComposer(); GFX.ft = 16; GFX.n = 0; GFX.warm = 0;
}
function setGfx(m) { GFX.mode = m; if (!R) return; applyLevel(m === 'low' ? 0 : m === 'mid' ? 1 : 2); }
function adapt(ms) { if (GFX.mode !== 'auto' || !running || paused || document.hidden) return; if (++GFX.warm < 90) return; GFX.ft += (Math.min(ms, 120) - GFX.ft) * 0.03; if (++GFX.n > 150 && GFX.ft > (mobile ? 30 : 26) && GFX.level > 0) applyLevel(GFX.level - 1); }
function update(dt) {
  // look
  if (mobile) { const zf = P.D && P.D.scope ? 1 - P.ads * (1 - Math.max(0.22, (P.D.fov || 45) / 72)) : 1; yaw -= touch.lookX * 0.0055 * SENS.touch * zf; pitch -= touch.lookY * 0.0055 * SENS.touch * zf; touch.lookX = touch.lookY = 0; }
  pitch = Math.max(-1.45, Math.min(1.45, pitch));
  // move
  let fx_ = 0, fz = 0;
  if (keys.KeyW) fz -= 1; if (keys.KeyS) fz += 1; if (keys.KeyA) fx_ -= 1; if (keys.KeyD) fx_ += 1;
  if (mobile) { if (SENS.turn) { const tx = Math.abs(touch.mx) > 0.12 ? touch.mx : 0; yaw -= tx * Math.abs(tx) * 2.0 * SENS.touch * (P.ads > 0.5 ? (P.D.scope ? 0.25 : 0.5) : 1) * dt; fz += touch.my; } else { fx_ += touch.mx; fz += touch.my; } }
  const L = Math.hypot(fx_, fz); moving = L > 0.1;
  const sprint = (keys.ShiftLeft || (mobile && L > 0.95)) && fz < 0 && !P.crouch && P.ads < 0.3 && P.reload <= 0;
  const spd = (sprint ? 7.2 : P.crouch ? 2.2 : 4.4) * P.spd * (P.carry ? 0.6 : 1) * (P.ads > 0.5 ? (P.D.scope ? 0.45 : 0.6) : 1);
  if (L > 0.05) { const nx = fx_ / Math.max(1, L), nz = fz / Math.max(1, L); const s = Math.sin(yaw), c = Math.cos(yaw);
    moveCircle(P.pos, (nx * c + nz * s) * spd * dt, (-nx * s + nz * c) * spd * dt, 0.35, P.crouch ? 1.0 : 1.6); }
  P.pos.x = Math.max(-79, Math.min(79, P.pos.x)); P.pos.z = Math.max(-79, Math.min(79, P.pos.z));
  if (keys.Space && P.onGround) { P.vy = 4.2; P.onGround = false; }
  P.vy -= 12 * dt; P.pos.y += P.vy * dt;
  // stand on low solids
  let floor = 0; for (const s of solids) if (s.y1 <= P.pos.y + 0.5 && P.pos.x > s.x0 - 0.2 && P.pos.x < s.x1 + 0.2 && P.pos.z > s.z0 - 0.2 && P.pos.z < s.z1 + 0.2) floor = Math.max(floor, s.y1);
  if (P.pos.y <= floor) { P.pos.y = floor; P.vy = 0; P.onGround = true; }
  const eyeH = P.crouch ? 1.0 : 1.62; P.bob = (P.bob || 0) + (moving && P.onGround ? dt * (sprint ? 13 : 9) : 0);
  cam.position.set(P.pos.x, P.pos.y + eyeH + (moving ? Math.sin(P.bob) * 0.035 : 0), P.pos.z);
  shake = Math.max(0, shake - dt * 1.5);
  cam.rotation.set(0, 0, 0); cam.rotation.order = 'YXZ'; cam.rotation.y = yaw + rr(-1, 1) * shake * 0.03; cam.rotation.x = pitch + kick + rr(-1, 1) * shake * 0.03;
  if (P.D.scope && P.ads > 0.5) { const hold = keys.ShiftLeft && P.breath > 0.02 && !mobile; P.breath = hold ? Math.max(0, P.breath - dt * 0.3) : Math.min(1, P.breath + dt * 0.22); P.holding = hold;
    const A = (P.D.scope === 'sniper' ? 0.011 : 0.005) * (hold ? 0.12 : 1) * (P.crouch ? 0.6 : 1) * (mobile ? 0.45 : 1) * (P.breath < 0.05 ? 1.6 : 1) * P.ads, tt = performance.now() / 1000;
    cam.rotation.y += Math.sin(tt * 0.83) * A + Math.sin(tt * 2.1) * A * 0.3; cam.rotation.x += Math.cos(tt * 1.27) * A * 0.8; } else { P.breath = Math.min(1, P.breath + dt * 0.22); P.holding = false; } kick = Math.max(0, kick - dt * ((keys.Mouse0 || touch.fire) ? 0.05 : 0.35));
  // weapon
  const wantAds = (keys.Mouse2 || touch.ads) && P.reload <= 0 && !sprint && !P.D.melee && P.swapT <= 0 && P.cyc <= (P.D.rate || 0) * 0.35;
  P.ads += ((wantAds ? 1 : 0) - P.ads) * Math.min(1, dt * 12);
  cam.fov = 72 - P.ads * (72 - (P.D.fov || 60)); cam.updateProjectionMatrix();
  P.swapT = Math.max(0, P.swapT - dt); P.swing = Math.max(0, P.swing - dt); P.cyc = Math.max(0, P.cyc - dt);
  const scoped = P.D.scope && P.ads > 0.82; ui.scope && ui.scope(scoped ? P.D.scope : null, P.breath, P.holding);
  P.fireT -= dt; P.recoil = Math.max(0, P.recoil - dt * 3);
  if ((keys.Mouse0 || touch.fire) && !sprint && P.nadeHold < 0) fire(); else if (!(keys.Mouse0 || touch.fire)) P.latch = false;
  updateNadeAim(dt);
  if (P.reload > 0) { P.reload -= dt; if (P.reload <= 0) { const need = P.magMax - P.mag, take = Math.min(need, P.ammo); P.mag += take; P.ammo -= take; showWarhead(); } }
  if (P.mag <= 0 && P.ammo > 0 && !P.D.melee && P.reload <= 0 && P.fireT <= 0 && P.swapT <= 0 && P.healT <= 0 && P.nadeHold < 0) startReload(); // empty magazine reloads by itself
  if (P.healT > 0) { P.healT -= dt; P.hp = Math.min(P.maxHp, P.hp + 14 * dt); }
  vm.visible = P.nadeHold < 0 && !scoped;
  vm.position.lerpVectors(hipPos(), adsPos(), P.ads); vm.position.z += P.recoil * 0.03; vm.position.y += (moving ? Math.sin(P.bob) * 0.006 : 0) - (P.reload > 0 ? Math.sin(Math.min(1, (P.reloadMax - P.reload) / P.reloadMax) * Math.PI) * 0.12 : 0) - (P.swapT > 0 ? Math.sin(P.swapT / 0.45 * Math.PI / 2) * 0.25 : 0) - (P.cyc > 0 ? Math.sin(P.cyc / P.D.rate * Math.PI) * 0.03 : 0) - (sprint ? 0.05 : 0) - (P.healT > 0 ? 0.25 : 0);
  vm.rotation.x = P.recoil * 0.04 + (sprint ? -0.4 : 0) + (P.cyc > 0 && P.D.bolt ? Math.sin(P.cyc / P.D.rate * Math.PI) * 0.12 : 0); vm.rotation.y = sprint ? 0.5 : 0; vm.rotation.z = P.cyc > 0 && P.D.bolt ? Math.sin(P.cyc / P.D.rate * Math.PI) * 0.25 : 0;
  if (P.swing > 0) { const k = 1 - P.swing / 0.5; vm.position.x -= Math.sin(k * Math.PI) * 0.16; vm.position.z -= Math.sin(k * Math.PI) * 0.12; vm.rotation.y = Math.sin(k * Math.PI) * 0.9; }
  const U = vm.userData.U; if (U.pump) U.pump.position.z = -0.3 + (P.cyc > 0 ? Math.sin(P.cyc / P.D.rate * Math.PI) * 0.08 : 0);
  if (P.flashNew) P.flashNew = false; else P.flashT = (P.flashT || 0) - dt; if (flash.visible && P.flashT <= 0) { flash.visible = false; flashLight.intensity = 0; }
  P.hurtT = Math.max(0, P.hurtT - dt * 1.5);
  if (P.hp < P.maxHp && P.hp > 0 && P.hurtT <= 0 && !M.noRegen) P.hp = Math.min(P.hp < 30 ? 30 : P.hp, P.hp + dt * 1.2); // slow wound stabilisation up to 30
  // world
  for (const a of actors) aiUpdate(a, dt);
  for (const d of drones) droneUpdate(d, dt);
  for (const v of vehicles) vehicleUpdate(v, dt);
  updateRockets(dt);
  for (let i = shells.length - 1; i >= 0; i--) { const s = shells[i]; s.t -= dt; s.ring.material.opacity = 0.3 + 0.3 * Math.sin(s.t * 20); if (s.t <= 0) { scene.remove(s.ring); explode(s.p.clone().setY(0.2), 6, 95, 'art'); shells.splice(i, 1); } }
  for (let i = nades.length - 1; i >= 0; i--) { const n = nades[i]; n.t -= dt; n.v.y -= 14 * dt; const np = n.m.position.clone().addScaledVector(n.v, dt);
    if (np.y < 0.07) { np.y = 0.07; n.v.y *= -0.3; n.v.x *= 0.6; n.v.z *= 0.6; }
    if (blocked(np.x, np.z, 0.07, np.y - 0.1, np.y + 0.1)) { n.v.x *= -0.4; n.v.z *= -0.4; } else n.m.position.copy(np);
    if (n.t <= 0) { scene.remove(n.m); explode(n.m.position.clone(), 7, 120, n.src); alertNear(n.m.position, 50); nades.splice(i, 1); } }
  for (let i = fx.length - 1; i >= 0; i--) { const f = fx[i]; f.t += dt; const k = f.t / f.life;
    if (f.light) { f.m.intensity *= Math.pow(0.82, dt * 60); }
    else if (f.pts) { const a = f.m.geometry.attributes.position; for (let q = 0; q < f.pts.length; q++) { const v = f.pts[q]; v.y -= 9.8 * dt; v.multiplyScalar(1 - dt * 1.2); let y = a.getY(q) + v.y * dt; if (y < 0.03) { y = 0.03; v.set(v.x * 0.4, Math.abs(v.y) * 0.3, v.z * 0.4); } a.setXYZ(q, a.getX(q) + v.x * dt, y, a.getZ(q) + v.z * dt); } a.needsUpdate = true; f.m.material.opacity = 1 - k * k; }
    else if (f.spin) { f.m.position.addScaledVector(f.v, dt); f.v.y -= 9.8 * dt; f.m.rotation.x += dt * 20; f.m.rotation.y += dt * 13; if (f.trail && f.v.y > -6 && rnd() < dt * 26) { const s = new THREE.Sprite(sprMat(G.T.smokep ? 'smokep' : 'smoke', 0x4a4238, false).clone()); s.scale.set(0.35, 0.35, 1); s.position.copy(f.m.position); scene.add(s); fx.push({ m: s, v: new V3(0, 0.2, 0), life: 0.9, t: 0, grow: 0.9, sz: 0.35, spr: 1, op: 0.45 }); } if (f.m.position.y < 0.02) { f.m.position.y = 0.02; f.v.set(0, 0, 0); f.trail = 0; f.spin = 0.0001; } }
    else { if (f.drag) f.v.multiplyScalar(Math.max(0, 1 - f.drag * dt)); if (f.turn) f.m.material.rotation += f.turn * dt; f.m.position.addScaledVector(f.v, dt); f.v.y -= f.grow ? -0.1 * dt : 4 * dt; if (f.grow) { f.sz *= 1 + dt * f.grow; f.m.scale.set(f.sz, f.sz, 1); } f.m.material.opacity = (f.op || 0.9) * (1 - k) * (f.grow ? Math.min(1, f.t * 4) : 1); }
    if (k >= 1) { scene.remove(f.m); if (f.spr) f.m.material.dispose(); if (f.pts) { f.m.material.dispose(); f.m.geometry.dispose(); } fx.splice(i, 1); } }
  for (let i = tracers.length - 1; i >= 0; i--) { const t = tracers[i]; t.t += dt; t.l.material.opacity = 0.85 * (1 - t.t / 0.08); if (t.t > 0.08) { scene.remove(t.l); t.l.geometry.dispose(); tracers.splice(i, 1); } }
  plumeT -= dt; if (plumeT <= 0) { plumeT = 0.5; for (const p of M_plumes) smoke(p.clone().setY(2), 1, 0x3c3934); }
  if (sunLight && sunLight.castShadow) { const sd = sunLight.position.clone().sub(sunLight.target.position).normalize(); sunLight.target.position.set(P.pos.x, 0, P.pos.z); sunLight.position.copy(sunLight.target.position).addScaledVector(sd, 60); }
  if (weather) { const a = weather.m.geometry.attributes.position, sp = weather.kind === 'snow' ? 1.2 : 14; for (let i = 0; i < a.count; i++) { let y = a.getY(i) - sp * dt; if (y < 0) y += 22; a.setY(i, y); if (weather.kind === 'snow') a.setX(i, a.getX(i) + Math.sin(y + i) * dt * 0.3); } a.needsUpdate = true; weather.m.position.set(cam.position.x, 0, cam.position.z); }
  updatePickups(dt); updateAtmos(dt);
  missionUpdate(dt);
  // drone audio
  let nd = 1e9; for (const d of drones) if (!d.dead) nd = Math.min(nd, d.m.position.distanceTo(cam.position)); audio.droneLevel(nd);
  ui.hud(P, M, objectiveText(), objArrow(), drones.filter(d => !d.dead).length);
}
function objArrow() { const g = curGoal(); const a = Math.atan2(g.x - P.pos.x, g.z - P.pos.z); return { ang: -(a - yaw) + Math.PI, dist: Math.round(Math.hypot(g.x - P.pos.x, g.z - P.pos.z)) }; }
function loop(t) {
  requestAnimationFrame(loop);
  const rawMs = t - last || 16, dt = Math.min(0.05, rawMs / 1000); last = t;
  if (running && !paused) update(dt);
  if (skyMesh) skyMesh.position.copy(cam.position);
  if (!R || !scene) return; adapt(rawMs);
  if (GFX.comp) { GFX.grade.uniforms.t.value = (t * 0.001) % 7; GFX.comp.render(dt); } else { if (mobile && GFX.shadow) { R.shadowMap.autoUpdate = false; R.shadowMap.needsUpdate = (GFX.fr = (GFX.fr || 0) + 1) % 2 === 0; } R.render(scene, cam); }
}

// ---------- input ----------
function bindInput(canvas) {
  addEventListener('keydown', e => { keys[e.code] = true; if (!running || paused) return;
    if (e.code === 'KeyR') startReload(); if (e.code === 'KeyG' && !e.repeat) beginNade(); if (e.code === 'KeyQ' || e.code === 'KeyH') bandage();
    if (e.code === 'KeyC' || e.code === 'ControlLeft') P.crouch = !P.crouch;
    if (e.code === 'Digit1') switchTo(0); if (e.code === 'Digit2') switchTo(1); if (e.code === 'Digit3') switchTo(2); if (e.code === 'KeyX') nextWeapon(); });
  addEventListener('wheel', e => { if (running && !paused && P && document.pointerLockElement) nextWeapon(e.deltaY > 0 ? 1 : -1); }, { passive: true });
  addEventListener('keyup', e => { keys[e.code] = false; if (e.code === 'KeyG' && running && !paused) releaseNade(); });
  canvas.addEventListener('mousedown', e => { if (!running || paused || mobile) return; if (document.pointerLockElement !== canvas) { canvas.requestPointerLock(); return; } keys['Mouse' + e.button] = true; });
  addEventListener('mouseup', e => keys['Mouse' + e.button] = false);
  canvas.addEventListener('contextmenu', e => e.preventDefault());
  addEventListener('mousemove', e => { if (document.pointerLockElement === canvas && running && !paused) { const s = 0.0022 * SENS.mouse * (P.D && P.D.scope ? 1 - P.ads * (1 - Math.max(0.2, (P.D.fov || 45) / 72)) : 1 - P.ads * 0.45); yaw -= e.movementX * s; pitch -= e.movementY * s; } });
  document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && running && !mobile && !M.done) ui.pause(true); });
}

// ---------- public ----------
function init(canvas, uiApi, audioApi) {
  ui = uiApi; audio = audioApi; mobile = matchMedia('(pointer:coarse)').matches || 'ontouchstart' in window;
  R = new THREE.WebGLRenderer({ canvas, antialias: !mobile, powerPreference: 'high-performance' });
  R.outputColorSpace = THREE.SRGBColorSpace; R.toneMapping = THREE.ACESFilmicToneMapping; R.toneMappingExposure = 1.0;
  R.shadowMap.enabled = true; R.shadowMap.type = mobile ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  G.buildTextures(mobile);
  R.setPixelRatio(Math.min(devicePixelRatio, mobile ? 1.25 : 1.6));
  const VW = () => window.FLV ? FLV.w() : innerWidth, VH = () => window.FLV ? FLV.h() : innerHeight;
  const rs = () => { R.setSize(VW(), VH(), false); if (GFX.comp) { GFX.comp.setPixelRatio(R.getPixelRatio()); GFX.comp.setSize(VW(), VH()); GFX.grade.uniforms.px.value.set(1 / (VW() * R.getPixelRatio()), 1 / (VH() * R.getPixelRatio())); } if (cam) { cam.aspect = VW() / VH(); cam.updateProjectionMatrix(); } }; addEventListener('resize', () => setTimeout(rs, 30)); addEventListener('orientationchange', () => setTimeout(rs, 260));
  cam = new THREE.PerspectiveCamera(72, VW() / VH(), 0.05, 400); rs();
  scene = new THREE.Scene(); GFX.rs = rs; applyLevel(GFX.mode === 'low' ? 0 : GFX.mode === 'mid' ? 1 : 2); bindInput(canvas); requestAnimationFrame(loop);
  return { mobile };
}
function start(mission, state, cb) {
  // clear
  if (scene) { scene.traverse(o => { if (o.geometry && o.geometry !== BOX) o.geometry.dispose(); }); }
  scene = new THREE.Scene(); world = new THREE.Group(); scene.add(world);
  pickups.length = 0;
  solids.length = actors.length = drones.length = fx.length = shells.length = tracers.length = nades.length = rockets.length = vehicles.length = 0; weather = null; sunLight = null;
  rnd = mulberry(mission.seed || (Date.now() & 0xffffff));
  if (nadeHand) cam.remove(nadeHand); nadeArc = nadeRing = null;
  P = newPlayer(state); yaw = 0; pitch = 0; shake = 0; onEnd = cb;
  const goal = pickGoal(mission);
  clearZones = [[0, 64, 5], [goal.x, goal.z, mission.type === 'defend' ? 9 : 3]];
  buildMap(mission); buildViewModel(); setupMission(mission, goal);
  if (mission.type === 'defend') yaw = Math.PI;
  buildComposer(); GFX.warm = 0; GFX.ft = 16; GFX.n = 0;
  running = true; paused = false; ui.start(mission);
}
function setPaused(v) { if (v) cancelNade(); paused = v; if (!v && !mobile) R.domElement.requestPointerLock(); }
function quit() { running = false; audio.droneOff(); }
return { setGfx, gfx: GFX, setSens: (m, t, turn) => { SENS.mouse = m; SENS.touch = t; if (turn !== undefined) SENS.turn = turn; }, loadAssets: base => Promise.all([G.loadImages(base, mobile), G.loadSoldier('models/'), G.loadReal('models/')]).then(r => { G.resetVmat && G.resetVmat(); return r; }), _dbg: () => ({ boom: (x, z, r) => explode(new V3(x, 0.2, z), r, 0, 'art'), actors, P, M, drones, pickups, vehicles, rockets, spawnVehicle, cam: () => cam, paused: () => paused, view: () => ({ yaw, pitch, kick }), setView: (y, p) => { yaw = y; pitch = p; } }), switchTo: i => switchTo(i), nextWeapon: () => nextWeapon(), init, start, setPaused, quit, touch, keys, fire, startReload, throwNade, beginNade, releaseNade, cancelNade, bandage, crouch: () => { P.crouch = !P.crouch; }, get running() { return running; } };
})();

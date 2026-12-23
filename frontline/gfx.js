// FRONTLINE graphics: procedural textures, materials and models (no external assets)
'use strict';
const G = (() => {
  const T = {}, MT = {};
  let lowEnd = false;
  // ---------- noise ----------
  const P = new Uint8Array(512); { const p = [...Array(256).keys()]; for (let i = 255; i > 0; i--) { const j = (Math.random() * (i + 1)) | 0; [p[i], p[j]] = [p[j], p[i]]; } for (let i = 0; i < 512; i++) P[i] = p[i & 255]; }
  const fade = t => t * t * (3 - 2 * t);
  function vnoise(x, y, per) { // tileable value noise
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const h = (a, b) => P[(P[((a % per) + per) % per] + ((b % per) + per) % per) & 511] / 255;
    const u = fade(xf), v = fade(yf);
    return (h(xi, yi) * (1 - u) + h(xi + 1, yi) * u) * (1 - v) + (h(xi, yi + 1) * (1 - u) + h(xi + 1, yi + 1) * u) * v;
  }
  function fbm(x, y, oct, per) { let s = 0, a = 0.5, f = 1, n = 0; for (let i = 0; i < oct; i++) { s += a * vnoise(x * f, y * f, per * f); n += a; a *= 0.5; f *= 2; } return s / n; }
  // build a texture from a per-pixel function returning [r,g,b,height]
  function gen(name, size, fn, opts = {}) {
    const c = document.createElement('canvas'); c.width = c.height = size; const x = c.getContext('2d');
    const img = x.createImageData(size, size), d = img.data, hgt = new Float32Array(size * size);
    for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
      const r = fn(i / size, j / size, i, j); const k = (j * size + i) * 4;
      d[k] = r[0]; d[k + 1] = r[1]; d[k + 2] = r[2]; d[k + 3] = r[4] === undefined ? 255 : r[4]; hgt[j * size + i] = r[3] || 0;
    }
    x.putImageData(img, 0, 0);
    if (opts.post) opts.post(x, size);
    const tex = new THREE.CanvasTexture(c); tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
    T[name] = tex;
    if (opts.normal) { // normal map from height
      const n = document.createElement('canvas'); n.width = n.height = size; const nx = n.getContext('2d'); const ni = nx.createImageData(size, size), nd = ni.data, s = opts.normal;
      for (let j = 0; j < size; j++) for (let i = 0; i < size; i++) {
        const l = hgt[j * size + ((i - 1 + size) % size)], r = hgt[j * size + ((i + 1) % size)], u = hgt[((j - 1 + size) % size) * size + i], dn = hgt[((j + 1) % size) * size + i];
        let vx = (l - r) * s, vy = (u - dn) * s, vz = 1; const L = Math.hypot(vx, vy, vz); const k = (j * size + i) * 4;
        nd[k] = (vx / L * 0.5 + 0.5) * 255; nd[k + 1] = (vy / L * 0.5 + 0.5) * 255; nd[k + 2] = (vz / L * 0.5 + 0.5) * 255; nd[k + 3] = 255;
      }
      nx.putImageData(ni, 0, 0); const nt = new THREE.CanvasTexture(n); nt.wrapS = nt.wrapT = THREE.RepeatWrapping; T[name + 'N'] = nt;
    }
    return tex;
  }
  const mix = (a, b, t) => a + (b - a) * t, cl = v => Math.max(0, Math.min(255, v));
  const col = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t), mix(a[2], b[2], t)];

  function buildTextures(lo) {
    lowEnd = lo; const S = lo ? 256 : 512;
    gen('grass', S, (u, v) => { const n = fbm(u * 8, v * 8, 5, 8), m = fbm(u * 3 + 5, v * 3, 3, 3), sp = Math.random();
      let c = col([62, 72, 38], [96, 98, 56], n); c = col(c, [92, 78, 52], Math.max(0, m - 0.55) * 2.2); const k = 0.82 + sp * 0.3;
      return [cl(c[0] * k), cl(c[1] * k), cl(c[2] * k), n + sp * 0.15]; }, { normal: 3 });
    gen('mud', S, (u, v) => { const n = fbm(u * 6, v * 6, 5, 6), w = fbm(u * 14 + 3, v * 14, 3, 14); let c = col([58, 46, 34], [92, 76, 56], n);
      if (w > 0.62) c = col(c, [48, 50, 52], 0.55); const k = 0.9 + Math.random() * 0.15; return [cl(c[0] * k), cl(c[1] * k), cl(c[2] * k), n * 1.2 - (w > 0.62 ? 0.3 : 0)]; }, { normal: 4 });
    gen('snow', S, (u, v) => { const n = fbm(u * 6, v * 6, 5, 6), m = fbm(u * 3, v * 3 + 7, 3, 3); let c = col([200, 206, 214], [238, 241, 245], n);
      if (m > 0.62) c = col(c, [110, 104, 92], (m - 0.62) * 2.2); return [c[0], c[1], c[2], n]; }, { normal: 2 });
    gen('dirt', S, (u, v) => { const n = fbm(u * 10, v * 10, 5, 10); const c = col([82, 68, 50], [124, 106, 80], n); const k = 0.85 + Math.random() * 0.25; return [cl(c[0] * k), cl(c[1] * k), cl(c[2] * k), n + Math.random() * 0.2]; }, { normal: 3 });
    gen('plaster', S, (u, v) => { const n = fbm(u * 6, v * 6, 5, 6), st = fbm(u * 2, v * 3 + 2, 4, 2), cr = fbm(u * 20, v * 20, 2, 20);
      let c = col([214, 206, 188], [236, 230, 214], n); c = col(c, [120, 110, 92], Math.max(0, st - 0.58) * 1.6 + (v > 0.85 ? (v - 0.85) * 2.5 : 0)); if (Math.abs(cr - 0.5) < 0.012) c = col(c, [90, 84, 74], 0.7);
      return [c[0], c[1], c[2], n * 0.6 - (Math.abs(cr - 0.5) < 0.012 ? 0.4 : 0)]; }, { normal: 2 });
    gen('brick', S, (u, v) => { const rows = 16, cols = 8, row = Math.floor(v * rows), off = row % 2 ? 0.5 / cols : 0, bu = ((u + off) * cols) % 1, bv = (v * rows) % 1;
      const mortar = bu < 0.06 || bv < 0.1; const id = Math.floor((u + off) * cols) + row * 31; const tone = (P[id & 511] / 255) * 0.35; const n = fbm(u * 16, v * 16, 3, 16);
      const c = mortar ? [150, 144, 132] : col([132, 62, 44], [170, 96, 66], tone + n * 0.4); const k = 0.9 + Math.random() * 0.12; return [cl(c[0] * k), cl(c[1] * k), cl(c[2] * k), mortar ? 0 : 0.6 + n * 0.3]; }, { normal: 5 });
    gen('concrete', S, (u, v) => { const n = fbm(u * 8, v * 8, 5, 8), st = fbm(u * 2 + 9, v * 2, 3, 2); const seam = (u * 2) % 1 < 0.01 || (v * 2) % 1 < 0.01;
      let c = col([128, 126, 120], [168, 166, 158], n); c = col(c, [80, 76, 70], Math.max(0, st - 0.55) * 1.5); if (seam) c = col(c, [70, 70, 66], 0.6); const k = 0.92 + Math.random() * 0.1;
      return [cl(c[0] * k), cl(c[1] * k), cl(c[2] * k), n - (seam ? 0.5 : 0)]; }, { normal: 3 });
    gen('roof', 256, (u, v) => { const r = Math.sin(u * Math.PI * 24) * 0.5 + 0.5, n = fbm(u * 8, v * 8, 4, 8), rust = fbm(u * 4 + 1, v * 4, 4, 4);
      let c = col([92, 96, 98], [130, 134, 136], r * 0.6 + n * 0.4); c = col(c, [122, 70, 42], Math.max(0, rust - 0.55) * 2); return [c[0], c[1], c[2], r]; }, { normal: 4 });
    gen('tile', 256, (u, v) => { const row = Math.floor(v * 10), bu = ((u + (row % 2) * 0.05) * 10) % 1, bv = (v * 10) % 1; const n = fbm(u * 10, v * 10, 3, 10);
      const c = col([120, 54, 38], [158, 78, 52], n + bv * 0.3); const edge = bv > 0.88 || bu < 0.04; return [edge ? c[0] * 0.6 : c[0], edge ? c[1] * 0.6 : c[1], edge ? c[2] * 0.6 : c[2], bv]; }, { normal: 4 });
    gen('bark', 256, (u, v) => { const n = fbm(u * 6, v * 24, 4, 6), s = fbm(u * 30, v * 3, 2, 30); const c = col([46, 36, 28], [92, 76, 58], n * 0.6 + s * 0.4); return [c[0], c[1], c[2], s]; }, { normal: 4 });
    gen('needles', 256, (u, v) => { const n = fbm(u * 12, v * 12, 4, 12), sp = Math.random(); const c = col([24, 40, 22], [58, 82, 40], n * 0.7 + sp * 0.3); return [c[0], c[1], c[2], n + sp * 0.4]; }, { normal: 3 });
    gen('sandbag', 256, (u, v) => { const row = Math.floor(v * 4), off = row % 2 ? 0.25 : 0; const bu = ((u + off) * 2) % 1, bv = (v * 4) % 1;
      const bulge = Math.pow(Math.sin(bu * Math.PI), 0.35) * Math.pow(Math.sin(bv * Math.PI), 0.5); const weave = ((u * 160 | 0) + (v * 160 | 0)) % 2 ? 0.03 : 0; const n = fbm(u * 8, v * 8, 4, 8);
      const id = Math.floor((u + off) * 2) + row * 7; const tone = P[(id * 13) & 511] / 255 * 0.25;
      const c = col([96, 88, 62], [168, 154, 112], bulge * 0.65 + n * 0.25 + tone - weave); return [c[0], c[1], c[2], bulge * 1.2 + weave]; }, { normal: 5 });
    gen('wood', 256, (u, v) => { const g = Math.sin((u * 40 + fbm(u * 3, v * 3, 3, 3) * 8)) * 0.5 + 0.5; const c = col([70, 42, 22], [118, 76, 42], g * 0.5 + fbm(u * 20, v * 2, 2, 20) * 0.5); return [c[0], c[1], c[2], g]; }, { normal: 2 });
    gen('metal', 128, (u, v) => { const n = fbm(u * 10, v * 10, 3, 10); const c = col([26, 27, 28], [52, 53, 55], n); return [c[0], c[1], c[2], n]; }, { normal: 1 });
    gen('rust', 256, (u, v) => { const n = fbm(u * 6, v * 6, 5, 6), b = fbm(u * 3 + 4, v * 3, 3, 3); let c = col([40, 36, 32], [70, 60, 50], n); c = col(c, [98, 52, 30], Math.max(0, b - 0.5) * 1.8); c = col(c, [18, 18, 18], Math.max(0, n - 0.7) * 2); return [c[0], c[1], c[2], n]; }, { normal: 3 });
    // camo: UA style blots, RU style digital
    gen('camoUA', 256, (u, v) => { const a = fbm(u * 5, v * 5, 3, 5), b = fbm(u * 7 + 3, v * 7, 3, 7), c2 = fbm(u * 9 + 7, v * 9 + 1, 2, 9);
      let c = [104, 104, 74]; if (a > 0.55) c = [66, 76, 50]; if (b > 0.6) c = [92, 74, 52]; if (c2 > 0.66) c = [42, 44, 34]; return [c[0], c[1], c[2], a]; }, { normal: 1 });
    gen('camoRU', 256, (u, v) => { const px = Math.floor(u * 48) / 48, py = Math.floor(v * 48) / 48; const a = fbm(px * 6, py * 6, 3, 6), b = fbm(px * 8 + 2, py * 8, 2, 8);
      let c = [112, 108, 82]; if (a > 0.52) c = [76, 82, 56]; if (b > 0.6) c = [58, 52, 40]; if (a < 0.35) c = [130, 124, 98]; return [c[0], c[1], c[2], a]; }, { normal: 1 });
    gen('skin', 64, () => { const k = 0.95 + Math.random() * 0.08; return [198 * k, 156 * k, 128 * k, 0]; });
    gen('glove', 128, (u, v) => { const n = fbm(u * 8, v * 8, 3, 8); const c = col([36, 36, 32], [60, 58, 50], n); return [c[0], c[1], c[2], n]; }, { normal: 2 });
    // sprites
    gen('soft', 64, (u, v) => { const d = Math.hypot(u - 0.5, v - 0.5) * 2; const a = Math.max(0, 1 - d); return [255, 255, 255, 0, a * a * 255]; });
    gen('smoke', 128, (u, v) => { const d = Math.hypot(u - 0.5, v - 0.5) * 2; const n = fbm(u * 5, v * 5, 4, 5); const a = Math.max(0, 1 - d) * (0.55 + n * 0.6); return [255, 255, 255, 0, cl(a * 230)]; });
    gen('flash', 128, (u, v) => { const dx = u - 0.5, dy = v - 0.5, d = Math.hypot(dx, dy) * 2, ang = Math.atan2(dy, dx); const star = Math.pow(Math.abs(Math.cos(ang * 3)), 8) * 0.7 + 0.3;
      const a = Math.max(0, 1 - d / star); return [255, 220 + a * 35, 140 + a * 100, 0, cl(a * 255)]; });
    gen('blade', 128, (u, v) => { let a = 0; for (let k = 0; k < 7; k++) { const cx = 0.12 + k * 0.125 + Math.sin(k * 7) * 0.03, w = 0.03 * (1 - v) + 0.004, lean = (k % 2 ? 1 : -1) * (1 - v) * 0.08; if (Math.abs(u - cx - lean * (1 - v)) < w && v > 0.15 + (k % 3) * 0.12) a = 255; }
      const c = col([58, 70, 32], [140, 140, 80], 1 - v); return [c[0], c[1], c[2], 0, a]; });
    T.blade.colorSpace = THREE.SRGBColorSpace;
  }
  const IMG_TILES = ['grass', 'mud', 'snow', 'dirt', 'plaster', 'brick', 'concrete', 'roof', 'tile', 'sandbag', 'rust', 'bark', 'wood', 'camoUA', 'camoRU', 'needles'];
  function loadImages(base, lo) {
    const L = new THREE.TextureLoader(); const jobs = [];
    const ld = (url, cb) => jobs.push(new Promise(res => L.load(url, t => { cb(t); res(); }, undefined, () => res())));
    for (const k of IMG_TILES) {
      ld(`${base}${k}${lo ? '_s' : ''}.webp`, t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = lo ? 2 : 8; T[k] = t; });
      if (!lo) ld(`${base}${k}_n.webp`, t => { t.wrapS = t.wrapT = THREE.RepeatWrapping; T[k + 'N'] = t; });
    }
    for (const k of ['sky_day', 'sky_dusk', 'sky_night']) ld(`${base}${k}.webp`, t => { t.colorSpace = THREE.SRGBColorSpace; t.mapping = THREE.EquirectangularReflectionMapping; T[k] = t; });
    for (const k of ['flash', 'explosion', 'smokep']) ld(`${base}${k}.png`, t => { t.colorSpace = THREE.SRGBColorSpace; T[k] = t; });
    return Promise.all(jobs).then(() => { for (const k in MT) delete MT[k]; });
  }
  function M(name, o = {}) {
    const key = name + JSON.stringify(o); if (MT[key]) return MT[key];
    const tex = T[name]; const opt = { roughness: o.rough ?? 0.92, metalness: o.metal ?? 0 };
    if (tex) { opt.map = tex; if (T[name + 'N'] && !lowEnd) { opt.normalMap = T[name + 'N']; opt.normalScale = new THREE.Vector2(o.ns ?? 1, o.ns ?? 1); } }
    if (o.color !== undefined) opt.color = o.color;
    if (o.side) opt.side = o.side; if (o.transparent) { opt.transparent = true; opt.opacity = o.opacity ?? 1; opt.depthWrite = false; }
    if (o.alphaTest) opt.alphaTest = o.alphaTest; if (o.vertexColors) opt.vertexColors = true;
    return (MT[key] = lowEnd ? new THREE.MeshLambertMaterial(Object.assign({}, opt.map ? { map: opt.map } : {}, o.color !== undefined ? { color: o.color } : {}, o.side ? { side: o.side } : {}, o.alphaTest ? { alphaTest: o.alphaTest } : {}, o.vertexColors ? { vertexColors: true } : {}, o.transparent ? { transparent: true, opacity: o.opacity ?? 1, depthWrite: false } : {}))
      : new THREE.MeshStandardMaterial(opt));
  }
  // box geometry with world-scale UVs (texScale metres per texture repeat)
  function boxGeo(w, h, d, ts = 2) {
    const g = new THREE.BoxGeometry(w, h, d); const uv = g.attributes.uv;
    const dims = [[d, h], [d, h], [w, d], [w, d], [w, h], [w, h]];
    for (let f = 0; f < 6; f++) for (let k = 0; k < 4; k++) { const i = f * 4 + k; uv.setXY(i, uv.getX(i) * dims[f][0] / ts, uv.getY(i) * dims[f][1] / ts); }
    return g;
  }
  // ---------- sky ----------
  function sky(top, bottom, sunDir, img) {
    if (img && T[img]) { const m = new THREE.Mesh(new THREE.SphereGeometry(380, 32, 16), new THREE.MeshBasicMaterial({ map: T[img], side: THREE.BackSide, fog: false, depthWrite: false })); m.renderOrder = -1; return m; }
    const g = new THREE.SphereGeometry(380, 24, 12);
    const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: { top: { value: new THREE.Color(top) }, bot: { value: new THREE.Color(bottom) }, sun: { value: sunDir.clone().normalize() } },
      vertexShader: 'varying vec3 vp; void main(){ vp = normalize(position); gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
      fragmentShader: `uniform vec3 top; uniform vec3 bot; uniform vec3 sun; varying vec3 vp;
        float h(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
        float n(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x), mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x), f.y); }
        void main(){ float y = clamp(vp.y*1.4+0.1,0.0,1.0); vec3 c = mix(bot, top, y);
          vec2 q = vp.xz/(vp.y+0.25)*2.0; float cl = n(q)*0.5+n(q*2.3)*0.3+n(q*5.1)*0.2; cl = smoothstep(0.45,0.85,cl)*smoothstep(0.0,0.3,vp.y);
          c = mix(c, mix(bot, vec3(0.92), 0.5), cl*0.55);
          float s = max(dot(vp, sun),0.0); c += vec3(1.0,0.9,0.7)*pow(s,400.0)*1.5 + vec3(1.0,0.85,0.6)*pow(s,8.0)*0.15;
          gl_FragColor = vec4(c,1.0); }` });
    const mesh = new THREE.Mesh(g, m); mesh.renderOrder = -1; return mesh;
  }
  // ---------- soldier ----------
  function limb(len, r0, r1, matl) { const g = new THREE.CylinderGeometry(r1, r0, len, 7); g.translate(0, -len / 2, 0); const m = new THREE.Mesh(g, matl); m.castShadow = true; return m; }
  function soldier(side, opts = {}) {
    const camo = M(side === 'ua' ? 'camoUA' : 'camoRU', { ns: 0.6 });
    const gear = M('camoUA', { color: side === 'ua' ? 0x9a9a7a : 0x7f826a, ns: 0.4 }), dark = M('metal', { rough: 0.7 });
    const skin = M('skin'), glove = M('glove'), boot = M('metal', { color: 0x554a3a, rough: 0.8 }), helmC = M('camoUA', { color: side === 'ua' ? 0x8a8f6a : 0x9a9570 });
    const tape = new THREE.MeshStandardMaterial({ color: side === 'ua' ? 0xd8c53a : 0xeeeeea, roughness: 0.8 });
    const root = new THREE.Group(), hips = new THREE.Group(); hips.position.y = 0.95; root.add(hips);
    const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.16, 0.2, 8), camo); pelvis.castShadow = true; hips.add(pelvis);
    const torso = new THREE.Group(); torso.position.y = 0.08; hips.add(torso);
    const chest = new THREE.Mesh(new THREE.CylinderGeometry(0.21, 0.17, 0.55, 8), camo); chest.position.y = 0.3; chest.scale.z = 0.72; chest.castShadow = true; torso.add(chest);
    const plate = new THREE.Mesh(boxGeo(0.4, 0.42, 0.3, 0.5), gear); plate.position.set(0, 0.33, 0); plate.castShadow = true; torso.add(plate);
    for (let i = -1; i <= 1; i++) { const p = new THREE.Mesh(boxGeo(0.1, 0.14, 0.07, 0.3), gear); p.position.set(i * 0.12, 0.2, -0.18); torso.add(p); }
    const pack = new THREE.Mesh(boxGeo(0.3, 0.36, 0.16, 0.4), gear); pack.position.set(0, 0.34, 0.22); pack.castShadow = true; torso.add(pack);
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.06, 8), tape); band.position.set(0.24, 0.42, 0); torso.add(band);
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.07, 0.1, 6), skin); neck.position.y = 0.62; torso.add(neck);
    const head = new THREE.Group(); head.position.y = 0.76; torso.add(head);
    const face = new THREE.Mesh(new THREE.SphereGeometry(0.115, 10, 8), skin); face.scale.set(0.92, 1.08, 1); head.add(face);
    const helmet = new THREE.Mesh(new THREE.SphereGeometry(0.15, 12, 8, 0, Math.PI * 2, 0, Math.PI * 0.55), helmC); helmet.position.y = 0.03; helmet.castShadow = true; head.add(helmet);
    const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.155, 0.16, 0.025, 12), helmC); brim.position.y = 0.0; head.add(brim);
    if (opts.goggles || Math.random() < 0.4) { const gg = new THREE.Mesh(boxGeo(0.18, 0.05, 0.05), dark); gg.position.set(0, 0.07, -0.13); head.add(gg); }
    if (Math.random() < 0.5) { const sc = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.11, 0.08, 8), M('camoUA', { color: 0x666655 })); sc.position.y = -0.1; head.add(sc); }
    // arms in rifle-holding pose
    const mkArm = (sx) => { const sh = new THREE.Group(); sh.position.set(0.22 * sx, 0.5, 0); torso.add(sh);
      const up = limb(0.3, 0.055, 0.065, camo); sh.add(up); const el = new THREE.Group(); el.position.y = -0.3; sh.add(el);
      const lo = limb(0.28, 0.045, 0.055, camo); el.add(lo); const hand = new THREE.Mesh(new THREE.SphereGeometry(0.045, 6, 5), glove); hand.position.y = -0.3; el.add(hand); return { sh, el }; };
    const aR = mkArm(1), aL = mkArm(-1);
    aR.sh.rotation.set(-0.9, 0, 0.15); aR.el.rotation.set(-1.1, 0, 0); aL.sh.rotation.set(-1.25, 0, -0.55); aL.el.rotation.set(-0.5, 0, 0.4);
    // rifle
    const gun = rifle(false); gun.scale.setScalar(1.15); gun.position.set(0.1, 0.42, -0.32); torso.add(gun);
    // legs
    const mkLeg = (sx) => { const th = new THREE.Group(); th.position.set(0.1 * sx, -0.05, 0); hips.add(th);
      const t = limb(0.44, 0.07, 0.085, camo); th.add(t); const kn = new THREE.Group(); kn.position.y = -0.44; th.add(kn);
      const pad = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 4), gear); pad.position.set(0, 0, -0.05); kn.add(pad);
      const s = limb(0.42, 0.055, 0.07, camo); kn.add(s); const b = new THREE.Mesh(boxGeo(0.11, 0.1, 0.24, 0.3), boot); b.position.set(0, -0.44, -0.04); b.castShadow = true; kn.add(b); return { th, kn }; };
    const lL = mkLeg(-1), lR = mkLeg(1);
    root.userData = { hips, torso, lL, lR, aR, aL, head };
    return root;
  }
  function animSoldier(s, step, moving, crouch, dt) {
    const u = s.userData; const sw = moving ? Math.sin(step) : 0;
    u.lL.th.rotation.x = sw * 0.55 - (crouch ? 0.9 : 0); u.lR.th.rotation.x = -sw * 0.55 - (crouch ? 0.2 : 0);
    u.lL.kn.rotation.x = (moving ? Math.max(0, -Math.cos(step)) * 0.8 : 0) + (crouch ? 1.6 : 0); u.lR.kn.rotation.x = (moving ? Math.max(0, Math.cos(step)) * 0.8 : 0) + (crouch ? 1.2 : 0);
    u.hips.position.y += ((crouch ? 0.6 : 0.95) + (moving ? Math.abs(Math.cos(step)) * 0.03 : 0) - u.hips.position.y) * Math.min(1, dt * 10);
    u.torso.rotation.x = crouch ? -0.15 : moving ? -0.08 : 0;
  }
  // ---------- rifle (AK-pattern generic) ----------
  function rifle(view) {
    const g = new THREE.Group(), met = M('metal', { color: view ? 0xb0b0b0 : 0xffffff, rough: 0.5, metal: 0.25 }), wood = M('wood', { color: 0x9a6a40, rough: 0.6 }), poly = M('metal', { color: 0x8a8578, rough: 0.8 });
    const add = (geo, m, x, y, z, rx = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.x = rx; o.castShadow = !view; g.add(o); return o; };
    add(boxGeo(0.045, 0.06, 0.3, 0.3), met, 0, 0, -0.05);                 // receiver
    add(boxGeo(0.04, 0.025, 0.28, 0.3), met, 0, 0.04, -0.05);             // dust cover
    for (let i = 0; i < 5; i++) add(boxGeo(0.042, 0.004, 0.006), met, 0, 0.053, 0.03 - i * 0.012);
    add(boxGeo(0.05, 0.05, 0.2, 0.3), wood, 0, -0.005, -0.3);             // handguard lower
    add(boxGeo(0.042, 0.03, 0.17, 0.3), wood, 0, 0.035, -0.29);           // upper handguard
    add(new THREE.CylinderGeometry(0.009, 0.009, 0.28, 8), met, 0, 0.005, -0.52, Math.PI / 2); // barrel
    add(new THREE.CylinderGeometry(0.008, 0.008, 0.2, 6), met, 0, 0.035, -0.44, Math.PI / 2);  // gas tube
    add(new THREE.CylinderGeometry(0.014, 0.014, 0.05, 8), met, 0, 0.005, -0.68, Math.PI / 2); // muzzle
    add(boxGeo(0.01, 0.035, 0.012), met, 0, 0.04, -0.62);                 // front sight
    add(boxGeo(0.03, 0.018, 0.04), met, 0, 0.06, -0.2);                   // rear sight
    // curved magazine
    for (let i = 0; i < 5; i++) add(boxGeo(0.032, 0.045, 0.06), poly, 0, -0.05 - i * 0.04, -0.09 + i * 0.016, -0.25 - i * 0.08);
    add(boxGeo(0.03, 0.1, 0.045), wood, 0, -0.07, 0.07, 0.35);            // grip
    add(boxGeo(0.035, 0.016, 0.06), met, 0, -0.045, 0.02);                // trigger guard
    const st = add(boxGeo(0.04, 0.07, 0.26, 0.3), wood, 0, -0.03, 0.22, -0.12); // stock
    add(boxGeo(0.045, 0.1, 0.02), poly, 0, -0.05, 0.35, -0.12);           // buttpad
    return g;
  }
  // ---------- other first-person guns (generic, procedural) ----------
  function gunKit(view) {
    const g = new THREE.Group();
    const met = M('metal', { color: view ? 0xa8a8a8 : 0xffffff, rough: 0.5, metal: 0.25 }), dark = M('metal', { color: 0x55534e, rough: 0.55, metal: 0.3 }),
      wood = M('wood', { color: 0x9a6a40, rough: 0.6 }), poly = M('metal', { color: 0x6c6a62, rough: 0.85 }), olive = M('metal', { color: 0x7a8456, rough: 0.8 }),
      glass = new THREE.MeshStandardMaterial({ color: 0x101820, roughness: 0.1, metalness: 0.6 });
    const add = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = !view; g.add(o); return o; };
    const cyl = (r, l, m, x, y, z, seg = 10) => add(new THREE.CylinderGeometry(r, r, l, seg), m, x, y, z, Math.PI / 2);
    return { g, met, dark, wood, poly, olive, glass, add, cyl };
  }
  function gunModel(id, view) {
    if (id === 'akr') { const g = rifle(view); g.userData = { hr: [0.012, -0.07, 0.065], hl: [-0.012, -0.04, -0.3], muzzle: -0.72, sight: 0.06 }; return g; }
    const k = gunKit(view), { add, cyl, met, dark, wood, poly, olive } = k; let ud;
    if (id === 'ksv') {
      add(boxGeo(0.045, 0.065, 0.26, 0.3), dark, 0, 0, -0.06); add(boxGeo(0.04, 0.02, 0.24, 0.3), dark, 0, 0.042, -0.06);
      cyl(0.011, 0.14, met, 0, 0.006, -0.25); cyl(0.016, 0.06, dark, 0, 0.006, -0.33);
      add(boxGeo(0.03, 0.17, 0.04), poly, 0, -0.11, -0.12, -0.08); add(boxGeo(0.03, 0.1, 0.045), poly, 0, -0.07, 0.06, 0.35);
      add(boxGeo(0.01, 0.03, 0.01), dark, 0, 0.055, -0.17); add(boxGeo(0.026, 0.016, 0.03), dark, 0, 0.058, 0.02);
      add(boxGeo(0.008, 0.008, 0.24), met, 0.018, -0.02, 0.18); add(boxGeo(0.008, 0.008, 0.24), met, -0.018, -0.02, 0.18); add(boxGeo(0.045, 0.07, 0.01), met, 0, -0.04, 0.3);
      ud = { hr: [0.012, -0.07, 0.065], hl: [-0.008, -0.045, -0.2], muzzle: -0.37, sight: 0.062 };
    } else if (id === 'pkr') {
      add(boxGeo(0.05, 0.07, 0.34, 0.3), dark, 0, 0, -0.04); add(boxGeo(0.044, 0.03, 0.3, 0.3), dark, 0, 0.045, -0.04);
      cyl(0.012, 0.5, met, 0, 0.01, -0.45); cyl(0.018, 0.07, dark, 0, 0.01, -0.73); cyl(0.009, 0.3, met, 0, -0.022, -0.36);
      add(boxGeo(0.05, 0.05, 0.16, 0.3), wood, 0, 0.0, -0.27); add(boxGeo(0.09, 0.1, 0.11), olive, 0.0, -0.09, -0.06);
      add(boxGeo(0.012, 0.035, 0.012), dark, 0, 0.05, -0.66); add(boxGeo(0.03, 0.02, 0.04), dark, 0, 0.07, -0.16);
      add(boxGeo(0.014, 0.012, 0.2), dark, 0.016, -0.03, -0.58, 0.05); add(boxGeo(0.014, 0.012, 0.2), dark, -0.016, -0.03, -0.58, 0.05);
      add(boxGeo(0.03, 0.1, 0.045), wood, 0, -0.07, 0.07, 0.35); add(boxGeo(0.04, 0.075, 0.28, 0.3), wood, 0, -0.03, 0.25, -0.1); add(boxGeo(0.045, 0.1, 0.02), poly, 0, -0.05, 0.38, -0.1);
      ud = { hr: [0.012, -0.07, 0.065], hl: [-0.012, -0.04, -0.27], muzzle: -0.78, sight: 0.08 };
    } else if (id === 'dm14' || id === 'sr338') {
      const sr = id === 'sr338';
      add(boxGeo(0.05, 0.06, 0.3, 0.3), sr ? olive : dark, 0, 0, -0.04); add(boxGeo(0.052, 0.05, 0.3, 0.3), sr ? olive : poly, 0, -0.005, -0.3);
      cyl(sr ? 0.013 : 0.011, sr ? 0.5 : 0.36, met, 0, 0.005, sr ? -0.66 : -0.6); cyl(sr ? 0.022 : 0.017, 0.07, dark, 0, 0.005, sr ? -0.93 : -0.8);
      add(boxGeo(0.034, sr ? 0.07 : 0.11, 0.06), dark, 0, -0.06, -0.05, -0.12);
      if (sr) { add(new THREE.CylinderGeometry(0.008, 0.008, 0.06, 8), met, 0.04, 0.01, 0.06, 0, 0, Math.PI / 2); add(new THREE.SphereGeometry(0.014, 8, 6), met, 0.072, 0.0, 0.06); }
      add(boxGeo(0.032, 0.1, 0.045), poly, 0, -0.07, 0.08, 0.3); add(boxGeo(0.04, 0.05, 0.3, 0.3), sr ? olive : poly, 0, -0.02, 0.27); add(boxGeo(0.04, 0.03, 0.12), poly, 0, 0.03, 0.27);
      add(boxGeo(0.045, 0.11, 0.025), poly, 0, -0.04, 0.42);
      if (sr) { add(boxGeo(0.008, 0.012, 0.16), dark, 0.018, -0.04, -0.52, -0.6); add(boxGeo(0.008, 0.012, 0.16), dark, -0.018, -0.04, -0.52, -0.6); }
      const sy = 0.085; k.cyl(sr ? 0.019 : 0.016, sr ? 0.3 : 0.22, k.dark, 0, sy, -0.05); k.cyl(sr ? 0.027 : 0.022, 0.07, k.dark, 0, sy, -0.24); k.cyl(sr ? 0.022 : 0.019, 0.05, k.dark, 0, sy, 0.12);
      add(new THREE.CylinderGeometry(0.009, 0.009, 0.03, 8), k.dark, 0, sy + 0.03, -0.05); add(new THREE.CylinderGeometry(0.009, 0.009, 0.03, 8), k.dark, 0.032, sy, -0.05, 0, 0, Math.PI / 2);
      add(boxGeo(0.02, 0.04, 0.03), k.dark, 0, 0.05, -0.14); add(boxGeo(0.02, 0.04, 0.03), k.dark, 0, 0.05, 0.04);
      ud = { hr: [0.012, -0.07, 0.08], hl: [-0.012, -0.045, -0.3], muzzle: sr ? -0.97 : -0.84, sight: sy };
    } else if (id === 'sg12') {
      add(boxGeo(0.045, 0.07, 0.24, 0.3), dark, 0, 0, -0.02); cyl(0.013, 0.5, met, 0, 0.018, -0.36); cyl(0.012, 0.42, dark, 0, -0.016, -0.32);
      const pump = add(boxGeo(0.05, 0.045, 0.14, 0.3), wood, 0, -0.016, -0.3); add(boxGeo(0.008, 0.012, 0.008), met, 0, 0.04, -0.6);
      add(boxGeo(0.032, 0.1, 0.045), wood, 0, -0.07, 0.1, 0.35); add(boxGeo(0.042, 0.075, 0.27, 0.3), wood, 0, -0.035, 0.26, -0.14); add(boxGeo(0.046, 0.1, 0.02), poly, 0, -0.06, 0.39, -0.14);
      ud = { hr: [0.012, -0.07, 0.09], hl: [-0.012, -0.05, -0.3], muzzle: -0.62, sight: 0.05, pump };
    } else if (id === 'pm9') {
      add(boxGeo(0.032, 0.035, 0.19, 0.3), dark, 0, 0.03, -0.1); add(boxGeo(0.03, 0.025, 0.16, 0.3), poly, 0, 0.0, -0.09);
      add(boxGeo(0.03, 0.11, 0.045), poly, 0, -0.055, -0.02, 0.22); add(boxGeo(0.01, 0.012, 0.008), dark, 0, 0.053, -0.185); add(boxGeo(0.026, 0.012, 0.01), dark, 0, 0.053, -0.02);
      ud = { hr: [0.008, -0.07, 0.0], hl: [-0.03, -0.075, 0.01], muzzle: -0.2, sight: 0.055, short: 1 };
    } else if (id === 'knife') {
      add(boxGeo(0.026, 0.03, 0.11, 0.3), poly, 0, 0, 0.0); add(boxGeo(0.05, 0.012, 0.012), dark, 0, 0, -0.06);
      const bl = add(boxGeo(0.006, 0.034, 0.18, 0.3), met, 0, 0.004, -0.15); bl.scale.set(1, 1, 1);
      ud = { hr: [0.0, -0.02, 0.0], hl: null, muzzle: -0.25, sight: 0.03, knife: 1 };
    } else if (id === 'rl7' || id === 'pf60') {
      const pf = id === 'pf60';
      cyl(pf ? 0.032 : 0.038, pf ? 0.8 : 0.95, olive, 0, 0, -0.05, 12);
      if (!pf) { cyl(0.05, 0.08, k.dark, 0, 0, 0.42, 12); const w = add(new THREE.ConeGeometry(0.055, 0.2, 12), olive, 0, 0, -0.73); w.rotation.x = -Math.PI / 2; cyl(0.055, 0.08, olive, 0, 0, -0.58, 12); }
      else { const w = add(new THREE.SphereGeometry(0.075, 14, 10), olive, 0, 0, -0.5); w.scale.set(1, 1, 1.6); add(boxGeo(0.02, 0.06, 0.02), k.dark, 0, 0.06, -0.12); }
      add(boxGeo(0.03, 0.09, 0.04), poly, 0, -0.07, 0.06, 0.25); add(boxGeo(0.03, 0.08, 0.04), poly, 0, -0.065, -0.2, 0.15);
      add(boxGeo(0.03, 0.04, 0.05), k.dark, -0.05, 0.03, -0.08);
      ud = { hr: [0.012, -0.08, 0.06], hl: [-0.012, -0.07, -0.2], muzzle: pf ? -0.6 : -0.85, sight: 0.065, tube: 1, warhead: pf ? [k.g.children[1]] : [k.g.children[2], k.g.children[3]] };
    }
    k.g.userData = ud; return k.g;
  }
  function viewModel(side, id = 'akr') {
    const g = new THREE.Group(); const gun = gunModel(id, true); g.add(gun); const U = gun.userData; if (U.knife) { gun.rotation.set(0.45, 0.3, -1.25); gun.position.set(-0.01, 0.0, 0.0); }
    const camo = M(side === 'ua' ? 'camoUA' : 'camoRU'), glove = M('glove');
    const aim = (o, x, y, z) => { const d = new THREE.Vector3(x, y, z).sub(o.position).normalize(); o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d); };
    const arm = (len, r0, r1) => { const geo = new THREE.CylinderGeometry(r1, r0, len, 10); geo.translate(0, len / 2, 0); geo.rotateX(Math.PI / 2); return new THREE.Mesh(geo, camo); };
    const [rx, ry, rz] = U.hr;
    const fr = arm(0.3, 0.042, 0.034); fr.position.set(rx + 0.063, ry - 0.1, rz + 0.235); aim(fr, rx, ry - 0.005, rz + 0.005); g.add(fr);
    const handR = new THREE.Mesh(boxGeo(0.05, 0.065, 0.085), glove); handR.position.set(rx, ry, rz); handR.rotation.x = U.knife ? -0.2 : 0.35; g.add(handR);
    if (!U.knife) { const thumb = new THREE.Mesh(boxGeo(0.018, 0.018, 0.05), glove); thumb.position.set(rx - 0.037, ry + 0.03, rz - 0.015); g.add(thumb); }
    if (U.hl) { const [lx, ly, lz] = U.hl;
      const fl2 = arm(0.34, 0.044, 0.035); fl2.position.set(lx - 0.19, ly - 0.18, lz + 0.25 + (U.short ? 0.05 : 0)); aim(fl2, lx - 0.003, ly - 0.005, lz); g.add(fl2);
      const handL = new THREE.Mesh(boxGeo(0.06, 0.05, 0.11), glove); handL.position.set(lx, ly, lz); g.add(handL);
      for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(boxGeo(0.014, 0.02, 0.018), glove); f.position.set(lx + 0.04, ly + 0.015, lz - 0.03 + i * 0.024); g.add(f); } }
    const fl = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.flash, color: 0xffd8a0, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true }));
    fl.scale.set(U.tube ? 0.5 : 0.22, U.tube ? 0.5 : 0.22, 1); fl.position.set(0, 0.005, U.muzzle - 0.02); fl.visible = false; g.add(fl);
    const vl = new THREE.PointLight(0xfff4e0, 1.6, 1.6, 1); vl.position.set(0.15, 0.25, 0.1); g.add(vl);
    g.userData = { flash: fl, gun, U };
    return g;
  }
  // armored vehicle (generic 8-wheel APC)
  function apc(side) {
    const g = new THREE.Group(); const hullM = M('metal', { color: side === 'ua' ? 0x6f7552 : 0x67704a, rough: 0.8, metal: 0.2 }), tyre = M('metal', { color: 0x1d1d1b, rough: 0.95 }), dark = M('metal', { color: 0x3a3c33, rough: 0.7 });
    const add = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.castShadow = true; o.receiveShadow = true; g.add(o); return o; };
    add(boxGeo(2.6, 1.0, 6.6, 1), hullM, 0, 1.35, 0); add(boxGeo(2.4, 0.5, 6.0, 1), hullM, 0, 2.1, 0.2);
    add(boxGeo(2.5, 0.9, 1.4, 1), hullM, 0, 1.55, -3.4, 0.55);
    for (const x of [-1.33, 1.33]) add(boxGeo(0.06, 0.7, 5.6, 1), dark, x, 1.25, 0.1);
    const wheels = [];
    for (const z of [-2.4, -1.0, 1.0, 2.4]) for (const x of [-1.3, 1.3]) { const w = add(new THREE.CylinderGeometry(0.55, 0.55, 0.42, 14), tyre, x, 0.55, z, 0, 0, Math.PI / 2); wheels.push(w); }
    const tur = new THREE.Group(); tur.position.set(0, 2.45, -0.6); g.add(tur);
    const tm = (geo, m, x, y, z, rx = 0) => { const o = new THREE.Mesh(geo, m); o.position.set(x, y, z); o.rotation.x = rx; o.castShadow = true; tur.add(o); return o; };
    tm(new THREE.CylinderGeometry(0.9, 1.0, 0.45, 12), hullM, 0, 0.2, 0); tm(boxGeo(0.9, 0.35, 0.9, 1), hullM, 0, 0.45, 0.1);
    const gun = tm(new THREE.CylinderGeometry(0.06, 0.07, 2.2, 8), dark, 0, 0.32, -1.4, Math.PI / 2); tm(new THREE.CylinderGeometry(0.03, 0.03, 0.8, 6), dark, 0.25, 0.3, -0.9, Math.PI / 2);
    for (const x of [-0.7, 0.7]) add(boxGeo(0.5, 0.3, 0.6, 1), dark, x, 2.4, 2.5);
    g.userData = { tur, wheels, gun };
    return g;
  }
  // ---------- vegetation ----------
  function pine(s, snow) {
    const g = new THREE.Group(); const h = (5 + Math.random() * 4) * s;
    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.1 * s, 0.22 * s, h, 7), M('bark')); trunk.position.y = h / 2; trunk.castShadow = true; g.add(trunk);
    const nm = snow ? M('snow') : M('needles', { color: 0xffffff });
    const layers = 4 + (Math.random() * 2 | 0);
    for (let i = 0; i < layers; i++) { const t = i / layers; const r = (1.9 - t * 1.4) * s * (0.85 + Math.random() * 0.3), ch = (2.2 - t * 0.8) * s;
      const c = new THREE.Mesh(new THREE.ConeGeometry(r, ch, 8, 1, true), nm); c.position.y = h * 0.32 + t * h * 0.62 + ch * 0.3; c.rotation.y = Math.random() * 6; c.castShadow = true; g.add(c); }
    return g;
  }
  function deadTree(s) {
    const g = new THREE.Group(); const h = (3 + Math.random() * 5) * s; const bark = M('bark', { color: 0x777066 });
    const t = new THREE.Mesh(new THREE.CylinderGeometry(0.07 * s, 0.2 * s, h, 6), bark); t.position.y = h / 2; t.rotation.z = (Math.random() - 0.5) * 0.15; t.castShadow = true; g.add(t);
    for (let i = 0; i < 4; i++) { const l = (0.8 + Math.random() * 1.4) * s; const b = new THREE.Mesh(new THREE.CylinderGeometry(0.02 * s, 0.05 * s, l, 4), bark); b.geometry.translate(0, l / 2, 0);
      b.position.y = h * (0.45 + Math.random() * 0.45); b.rotation.set((Math.random() - 0.5) * 1.6, Math.random() * 6, 0.6 + Math.random() * 0.8); g.add(b); }
    return g;
  }
  function bush(s, snow) { const g = new THREE.Group(); const m = snow ? M('snow') : M('needles', { color: 0x9aa070 });
    for (let i = 0; i < 4; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry((0.5 + Math.random() * 0.5) * s, 0), m); b.position.set((Math.random() - 0.5) * s, 0.35 * s, (Math.random() - 0.5) * s); b.castShadow = true; g.add(b); } return g; }
  function grassField(count, area, avoid, snow) {
    const geo = new THREE.PlaneGeometry(0.9, 0.55); geo.translate(0, 0.27, 0);
    const g2 = geo.clone(); g2.rotateY(Math.PI / 2); const merged = mergeGeos([geo, g2]);
    const mtl = new THREE.MeshLambertMaterial({ map: T.blade, alphaTest: 0.5, side: THREE.DoubleSide, color: snow ? 0xb8bca8 : 0xffffff });
    const mesh = new THREE.InstancedMesh(merged, mtl, count); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new THREE.Vector3(), p = new THREE.Vector3(); let n = 0;
    for (let i = 0; i < count * 2 && n < count; i++) { const x = (Math.random() - 0.5) * area, z = (Math.random() - 0.5) * area; if (avoid(x, z)) continue;
      const s = 0.6 + Math.random() * 0.9; q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.random() * 6); sc.set(s, s * (0.7 + Math.random() * 0.6), s); p.set(x, 0, z); m4.compose(p, q, sc); mesh.setMatrixAt(n++, m4); }
    mesh.count = n; return mesh;
  }
  function mergeGeos(list) { const pos = [], uv = [], nor = [], idx = []; let off = 0;
    for (const g of list) { const gi = g.index ? g.index.array : null; const P2 = g.attributes.position.array, U = g.attributes.uv.array, Nn = g.attributes.normal.array;
      pos.push(...P2); uv.push(...U); nor.push(...Nn); if (gi) for (const i of gi) idx.push(i + off); off += g.attributes.position.count; }
    const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); m.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); m.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); m.setIndex(idx); return m; }

  // ---------- rigged soldier (Quaternius CC0 base character + Universal Animation Library) ----------
  const SOL = { ready: false };
  const UPPER = /^(spine_02|spine_03|neck_01|Head|clavicle_|upperarm_|lowerarm_|hand_|index_|middle_|ring_|pinky_|thumb_)/;
  function filterClip(clip, upper) { const c = clip.clone(); c.tracks = c.tracks.filter(t => UPPER.test(t.name.split('.')[0]) === upper); c.name = clip.name + (upper ? '_U' : '_L'); return c; }
  function loadSoldier(base) {
    const L = new THREE.GLTFLoader(), TL = new THREE.TextureLoader();
    const tex = side => new Promise(r => TL.load(`${base}soldier_${side}.webp`, t => { t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; r(t); }, undefined, () => r(null)));
    return Promise.all([L.loadAsync(base + 'soldier.glb'), L.loadAsync(base + 'anims.glb'), tex('ua'), tex('ru')]).then(([c, a, tua, tru]) => {
      SOL.tpl = c.scene; SOL.clips = {};
      for (const k of a.animations) SOL.clips[k.name] = k;
      const want = { L: ['Idle_Loop', 'Walk_Loop', 'Jog_Fwd_Loop', 'Sprint_Loop', 'Crouch_Idle_Loop', 'Crouch_Fwd_Loop'], U: ['Pistol_Idle_Loop', 'Pistol_Aim_Neutral', 'Pistol_Shoot', 'Pistol_Reload', 'Hit_Chest', 'Walk_Loop', 'Jog_Fwd_Loop', 'Sprint_Loop'] };
      SOL.lower = {}; SOL.upper = {};
      for (const n of want.L) SOL.lower[n] = filterClip(SOL.clips[n], false);
      for (const n of want.U) SOL.upper[n] = filterClip(SOL.clips[n], true);
      const mk = t => new THREE.MeshStandardMaterial({ map: t, roughness: 0.92, metalness: 0 });
      SOL.mat = { ua: mk(tua), ru: mk(tru) }; SOL.brow = new THREE.MeshStandardMaterial({ color: 0x2a2018, roughness: 1 }); SOL.eye = new THREE.MeshStandardMaterial({ color: 0x1a1612, roughness: 0.3 });
      SOL.ready = true;
    }).catch(e => { console.warn('soldier load failed', e); });
  }
  function bone(root, n) { let b = null; root.traverse(o => { if (!b && o.isBone && o.name === n) b = o; }); return b; }
  function attachAt(root, boneName, obj, x, y, z) { // place obj at model-space position in the current pose, then parent to bone keeping world transform
    root.updateMatrixWorld(true); obj.position.set(x, y, z); root.add(obj); obj.updateMatrixWorld(true); bone(root, boneName).attach(obj);
  }
  function makeSoldier(side) {
    const outer = new THREE.Group(), model = THREE.SkeletonUtils.clone(SOL.tpl); model.rotation.y = Math.PI; outer.add(model);
    model.traverse(o => { if (o.isMesh) { o.castShadow = true; o.frustumCulled = false; if (o.material.name === 'MI_Superhero_Male') o.material = SOL.mat[side]; else if (o.material.name === 'MI_Eyes') o.material = SOL.eye; else o.material = SOL.brow; } });
    // pose to aim stance so the rifle can be fitted to the hands
    const mixer = new THREE.AnimationMixer(model);
    const pa = mixer.clipAction(SOL.clips.Pistol_Aim_Neutral); pa.play(); mixer.update(0); model.updateMatrixWorld(true);
    const P = n => { const v = new THREE.Vector3(); bone(model, n).getWorldPosition(v); return model.worldToLocal(v); };
    const hr = P('hand_r'), hl = P('hand_l'), head = P('Head'), chest = P('spine_03');
    const camo = M(side === 'ua' ? 'camoUA' : 'camoRU', { ns: 0.5 }), gear = M('camoUA', { color: side === 'ua' ? 0x9a9a7a : 0x7f826a, ns: 0.4 });
    const helmC = M(side === 'ua' ? 'camoUA' : 'camoRU', { color: 0xffffff, ns: 0.4 });
    // helmet + goggles
    const helm = new THREE.Group();
    const shell = new THREE.Mesh(new THREE.SphereGeometry(0.155, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.56), helmC); shell.scale.set(1, 0.95, 1.08); shell.castShadow = true; helm.add(shell);
    const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.158, 0.03, 14), helmC); rim.position.y = 0.0; helm.add(rim);
    if (Math.random() < 0.5) { const gg = new THREE.Mesh(boxGeo(0.17, 0.045, 0.05), M('metal', { rough: 0.5 })); gg.position.set(0, 0.07, 0.15); helm.add(gg); }
    attachAt(model, 'Head', helm, head.x, head.y + 0.09, head.z + 0.01);
    // plate carrier, pouches, backpack, armband
    const vest = new THREE.Group();
    const plate = new THREE.Mesh(boxGeo(0.38, 0.42, 0.3, 0.5), gear); plate.castShadow = true; vest.add(plate);
    for (let i = -1; i <= 1; i++) { const p = new THREE.Mesh(boxGeo(0.1, 0.13, 0.07, 0.3), gear); p.position.set(i * 0.12, -0.11, 0.17); vest.add(p); }
    const radio = new THREE.Mesh(boxGeo(0.06, 0.14, 0.05, 0.3), M('metal')); radio.position.set(0.15, 0.12, 0.17); vest.add(radio);
    const pack = new THREE.Mesh(boxGeo(0.3, 0.38, 0.16, 0.4), gear); pack.position.set(0, 0.02, -0.23); pack.castShadow = true; vest.add(pack);
    attachAt(model, 'spine_03', vest, chest.x, chest.y - 0.05, chest.z + 0.01);
    const tape = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 10), new THREE.MeshStandardMaterial({ color: side === 'ua' ? 0xd8c53a : 0xeeeeea, roughness: 0.8 }));
    const ua = P('upperarm_l'), la = P('lowerarm_l'); tape.position.copy(ua.clone().lerp(la, 0.45)); tape.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), la.clone().sub(ua).normalize());
    model.add(tape); tape.updateMatrixWorld(true); bone(model, 'upperarm_l').attach(tape);
    // knee pads + belt
    for (const s of ['l', 'r']) { const c = P('calf_' + s); const kp = new THREE.Mesh(new THREE.SphereGeometry(0.065, 8, 6), gear); kp.scale.set(1, 1, 0.6); attachAt(model, 'calf_' + s, kp, c.x, c.y, c.z + 0.07); }
    const pel = P('pelvis'); const belt = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.17, 0.07, 12), M('metal', { color: 0x6a6450 })); belt.scale.z = 0.8; attachAt(model, 'pelvis', belt, pel.x, pel.y + 0.06, pel.z);
    // rifle: grip at right hand, muzzle along the aim line
    const rifleM = G.gunModel ? G.gunModel(Math.random() < 0.8 ? 'akr' : 'pkr', false) : rifle(false); rifleM.scale.setScalar(1.25);
    const fwd = new THREE.Vector3(0, 0, 1); // model forward
    const r = new THREE.Group(); r.add(rifleM); rifleM.rotation.y = Math.PI; rifleM.position.set(0, -0.02, 0.06);
    r.position.copy(hr); r.lookAt(hr.clone().add(fwd)); r.rotation.y += 0; model.add(r); r.updateMatrixWorld(true); bone(model, 'hand_r').attach(r);
    pa.stop(); mixer.stopAllAction();
    // animation state
    const S = { mixer, model, lo: null, up: null, loN: '', upN: '', dead: false, t: Math.random() * 5 };
    const act = (clip, w = 1) => { const a = mixer.clipAction(clip); a.enabled = true; a.setEffectiveWeight(w); return a; };
    S.setLo = (n, fade = 0.25, ts = 1) => { if (S.loN === n) { S.lo.timeScale = ts; return; } const a = act(SOL.lower[n]); a.reset().play(); a.timeScale = ts; if (S.lo) S.lo.crossFadeTo(a, fade, false); S.lo = a; S.loN = n; };
    S.setUp = (n, fade = 0.2) => { if (S.upN === n) return; const a = act(SOL.upper[n]); a.reset().play(); if (S.up) S.up.crossFadeTo(a, fade, false); S.up = a; S.upN = n; };
    S.setLo('Idle_Loop', 0); S.setUp('Pistol_Aim_Neutral', 0); mixer.update(Math.random());
    outer.userData = { rig: S };
    return outer;
  }
  // per-frame control: speed m/s, crouch, aiming
  function animRig(o, speed, crouch, aiming, dt) {
    const S = o.userData.rig; if (!S || S.dead) { if (S) S.mixer.update(dt); return; }
    let lo = 'Idle_Loop', ts = 1;
    if (crouch) { lo = speed > 0.3 ? 'Crouch_Fwd_Loop' : 'Crouch_Idle_Loop'; ts = speed > 0.3 ? Math.max(0.6, speed / 1.6) : 1; }
    else if (speed > 5.5) { lo = 'Sprint_Loop'; ts = speed / 6.5; }
    else if (speed > 2.6) { lo = 'Jog_Fwd_Loop'; ts = speed / 3.6; }
    else if (speed > 0.3) { lo = 'Walk_Loop'; ts = speed / 1.5; }
    S.setLo(lo, 0.25, ts);
    if (S.oneShot > 0) S.oneShot -= dt;
    else S.setUp('Pistol_Aim_Neutral', 0.18);
    S.mixer.update(dt);
  }
  function rigShoot(o) { const S = o.userData.rig; if (!S || S.dead) return; const a = S.mixer.clipAction(SOL.upper.Pistol_Shoot); a.setLoop(THREE.LoopOnce); a.reset().setEffectiveWeight(1).play(); a.timeScale = 2.2; if (S.up && S.up !== a) S.up.crossFadeTo(a, 0.05, false); S.up = a; S.upN = 'Pistol_Shoot'; S.oneShot = 0.28; }
  function rigHit(o) { const S = o.userData.rig; if (!S || S.dead) return; const a = S.mixer.clipAction(SOL.upper.Hit_Chest); a.setLoop(THREE.LoopOnce); a.reset().play(); if (S.up && S.up !== a) S.up.crossFadeTo(a, 0.05, false); S.up = a; S.upN = 'Hit_Chest'; S.oneShot = 0.33; }
  function rigDie(o) { const S = o.userData.rig; if (!S || S.dead) return false; S.dead = true; S.mixer.stopAllAction(); const a = S.mixer.clipAction(SOL.clips.Death01); a.setLoop(THREE.LoopOnce); a.clampWhenFinished = true; a.reset().play(); return true; }
  return { SOL, loadSoldier, makeSoldier, animRig, rigShoot, rigHit, rigDie, buildTextures, loadImages, M, T, boxGeo, sky, soldier, animSoldier, rifle, viewModel, gunModel, apc, pine, deadTree, bush, grassField, get lowEnd() { return lowEnd; } };
})();

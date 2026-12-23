// FRONTLINE graphics pack 2: contoured guns + gloves, card-based trees, rubble, vehicle, wind. Overrides parts of G.
'use strict';
(() => {
  const V3 = THREE.Vector3, PI = Math.PI, WIND = { value: 0 };
  G.WIND = WIND;
  // ---------- geometry helpers ----------
  function merge(list) { // [geometry] -> one non-indexed geometry (position, normal, uv)
    let n = 0; const gs = list.map(g => { const q = g.index ? g.toNonIndexed() : g; n += q.attributes.position.count; return q; });
    const p = new Float32Array(n * 3), nn = new Float32Array(n * 3), u = new Float32Array(n * 2); let o = 0;
    for (const g of gs) { const c = g.attributes.position.count; p.set(g.attributes.position.array, o * 3); nn.set(g.attributes.normal.array, o * 3); if (g.attributes.uv) u.set(g.attributes.uv.array, o * 2); o += c; g.dispose(); }
    const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.BufferAttribute(p, 3)); m.setAttribute('normal', new THREE.BufferAttribute(nn, 3)); m.setAttribute('uv', new THREE.BufferAttribute(u, 2)); return m;
  }
  function uvMul(g, k) { const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * k, u.getY(i) * k); return g; }
  function shapeOf(pts) { const s = new THREE.Shape(); s.moveTo(pts[0][0], pts[0][1]); for (let i = 1; i < pts.length; i++) { const q = pts[i]; if (q.length === 4) s.quadraticCurveTo(q[0], q[1], q[2], q[3]); else s.lineTo(q[0], q[1]); } s.closePath(); return s; }
  // side profile: points are [z, y] (muzzle = -z), extruded across the gun's width
  function side(pts, w, b = 0.003, seg = 2) {
    const g = new THREE.ExtrudeGeometry(shapeOf(pts), { depth: Math.max(0.0005, w - b * 2), bevelEnabled: b > 0, bevelThickness: b, bevelSize: b * 0.9, bevelOffset: -b * 0.9, bevelSegments: seg, curveSegments: 8 });
    g.translate(0, 0, -(w - b * 2) / 2); g.rotateY(-PI / 2); return uvMul(g, 5);
  }
  // cross-section [x, y] swept along z from z0 (rear) to z1 (front, smaller)
  function along(pts, z0, z1, b = 0.0025) {
    const L = Math.abs(z0 - z1); const g = new THREE.ExtrudeGeometry(shapeOf(pts), { depth: L - b * 2, bevelEnabled: b > 0, bevelThickness: b, bevelSize: b, bevelOffset: -b, bevelSegments: 2, curveSegments: 8 });
    g.translate(0, 0, Math.min(z0, z1) + b); return uvMul(g, 5);
  }
  function rrect(w, h, r, cy = 0, cx = 0) { const x = w / 2, y = h / 2; return [[cx - x + r, cy - y], [cx + x - r, cy - y], [cx + x, cy - y, cx + x, cy - y + r], [cx + x, cy + y - r], [cx + x, cy + y, cx + x - r, cy + y], [cx - x + r, cy + y], [cx - x, cy + y, cx - x, cy + y - r], [cx - x, cy - y + r], [cx - x, cy - y, cx - x + r, cy - y]]; }
  // turned part along z: list of [z, radius]
  function turn(list, x = 0, y = 0, seg = 16) { const g = new THREE.LatheGeometry(list.map(([z, r]) => new THREE.Vector2(Math.max(r, 0.0001), z)), seg); g.rotateX(PI / 2); g.translate(x, y, 0); fixN(g); return uvMul(g, 1.5); }
  function fixN(g) { // make normals point away from the lathe axis
    g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal; let s = 0; const c = new V3(); g.computeBoundingBox(); g.boundingBox.getCenter(c);
    for (let i = 0; i < p.count; i++) s += (p.getX(i) - c.x) * n.getX(i) + (p.getY(i) - c.y) * n.getY(i);
    if (s < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } g.computeVertexNormals(); }
  }
  function box(w, h, d, x, y, z, rx = 0, ry = 0, rz = 0) { const g = G.boxGeo(w, h, d, 0.25); if (rx || ry || rz) { g.rotateX(rx); g.rotateY(ry); g.rotateZ(rz); } g.translate(x, y, z); return g; }
  function pin(r, l, x, y, z) { const g = new THREE.CylinderGeometry(r, r, l, 10); g.rotateZ(PI / 2); g.translate(x, y, z); return g; }
  function capsule(a, b, r) { const A = new V3(...a), B = new V3(...b), d = B.clone().sub(A), L = d.length(); const g = new THREE.CapsuleGeometry(r, L, 4, 9); g.translate(0, 0, 0); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), d.normalize())); g.translate((A.x + B.x) / 2, (A.y + B.y) / 2, (A.z + B.z) / 2); return uvMul(g, 1.2); }
  function wire(pts, r, closed) { return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(p => new V3(...p)), !!closed, 'catmullrom', 0.2), pts.length * 5, r, 7, !!closed); }

  // ---------- materials (view models keep real shading on phones too) ----------
  const MC = {}; let GR = null;
  function grunge() { // light wear texture: fine grain, scratches, smudges
    if (GR) return GR; const c = document.createElement('canvas'); c.width = c.height = 256; const x = c.getContext('2d'), R = Math.random; x.fillStyle = '#d8d8d8'; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < 60; i++) { const r = 10 + R() * 40, v = R() < 0.5 ? 170 : 250, px = R() * 256, py = R() * 256; for (const ox of [-256, 0, 256]) for (const oy of [-256, 0, 256]) { const q = x.createRadialGradient(px + ox, py + oy, 0, px + ox, py + oy, r); q.addColorStop(0, `rgba(${v},${v},${v},0.16)`); q.addColorStop(1, `rgba(${v},${v},${v},0)`); x.fillStyle = q; x.fillRect(px + ox - r, py + oy - r, r * 2, r * 2); } }
    const d = x.getImageData(0, 0, 256, 256); for (let i = 0; i < d.data.length; i += 4) { const n = (R() - 0.5) * 26; d.data[i] += n; d.data[i + 1] += n; d.data[i + 2] += n; } x.putImageData(d, 0, 0);
    for (let i = 0; i < 70; i++) { x.strokeStyle = R() < 0.7 ? 'rgba(255,255,255,0.35)' : 'rgba(90,90,90,0.3)'; x.lineWidth = 0.4 + R() * 0.7; const px = R() * 256, py = R() * 256, a = R() * 6, l = 4 + R() * 26; x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(a) * l, py + Math.sin(a) * l); x.stroke(); }
    GR = new THREE.CanvasTexture(c); GR.wrapS = GR.wrapT = THREE.RepeatWrapping; GR.colorSpace = THREE.SRGBColorSpace; GR.anisotropy = 4; return GR; }
  function vmat(k) {
    if (MC[k]) return MC[k];
    const T = G.T, S = o => { const m = new THREE.MeshStandardMaterial(o); m.envMapIntensity = o.metalness > 0.3 ? 1.5 : 0.7; return m; };
    const met = grunge(), nrm = !G.lowEnd;
    const N = (n, s) => (nrm && T[n + 'N'] ? { normalMap: T[n + 'N'], normalScale: new THREE.Vector2(s, s) } : {});
    const D = {
      steel: () => S({ color: 0x6d7074, map: met, metalness: 0.7, roughness: 0.4 }),
      dark: () => S({ color: 0x3f4246, map: met, metalness: 0.6, roughness: 0.4 }),
      bright: () => S({ color: 0xd4d6d8, map: met, metalness: 0.8, roughness: 0.28 }),
      wood: () => S({ color: 0xd08c58, map: T.wood, metalness: 0, roughness: 0.48, ...N('wood', 0.5) }),
      poly: () => S({ color: 0x55534c, map: met, metalness: 0.05, roughness: 0.72 }),
      black: () => S({ color: 0x3a3b3d, map: met, metalness: 0.05, roughness: 0.65 }),
      tan: () => S({ color: 0x9a8a66, map: met, metalness: 0.02, roughness: 0.75 }),
      olive: () => S({ color: 0x586044, map: met, metalness: 0.1, roughness: 0.62 }),
      brass: () => S({ color: 0xc79a4a, metalness: 0.9, roughness: 0.3 }),
      glass: () => S({ color: 0x18324a, metalness: 0.9, roughness: 0.05 }),
      red: () => S({ color: 0x5e2a1c, metalness: 0.1, roughness: 0.6 }),
      glove: () => S({ color: 0x5d5746, map: met, metalness: 0, roughness: 0.9 }),
      pad: () => S({ color: 0x2f2d27, map: met, metalness: 0, roughness: 0.8 }),
      camoUA: () => S({ map: T.camoUA, metalness: 0, roughness: 0.95, ...N('camoUA', 0.8) }),
      camoRU: () => S({ map: T.camoRU, metalness: 0, roughness: 0.95, ...N('camoRU', 0.8) })
    };
    return (MC[k] = D[k]());
  }
  G.resetVmat = () => { for (const k in MC) delete MC[k]; };
  function kit() { const by = {}; return { put: (m, ...gs) => { (by[m] || (by[m] = [])).push(...gs); }, build(view) { const g = new THREE.Group(); for (const m in by) { const o = new THREE.Mesh(merge(by[m]), vmat(m)); o.castShadow = !view; o.receiveShadow = !!view; g.add(o); } return g; } }; }
  function curveMag(w, d, len, bend, z, y, lean = 0) { // curved box magazine as a side profile
    const f = [], r = [], n = 9; for (let i = 0; i <= n; i++) { const t = i / n, a = lean + bend * t * t; const cy = y - len * t, cz = z - a * len; const wz = d / 2 * (1 + 0.06 * t); f.push([cz - wz, cy + bend * t * 0.02]); r.push([cz + wz, cy - bend * t * 0.03]); }
    return side([...f, ...r.reverse()], w, 0.004);
  }
  function grip(z, y, h, w, a, d = 0.042) { const s = a * h; return side([[z - d / 2, y], [z + d / 2, y], [z + d / 2 + s * 0.55, y - h * 0.45, z + d / 2 + s, y - h * 0.95], [z + d / 2 + s - 0.006, y - h, z + s, y - h], [z - d / 2 + s, y - h * 0.97], [z - d / 2 + s * 0.35 + 0.004, y - h * 0.4, z - d / 2, y]], w, 0.008, 3); }
  function guard(z, y, l = 0.07, h = 0.034) { return wire([[0, y, z + l / 2], [0, y - h * 0.8, z + l * 0.42], [0, y - h, z], [0, y - h * 0.8, z - l * 0.42], [0, y, z - l / 2]], 0.0028); }
  function trigger(z, y) { return side([[z - 0.004, y], [z + 0.005, y], [z - 0.002, y - 0.012, z + 0.001, y - 0.024], [z - 0.006, y - 0.024], [z - 0.009, y - 0.012, z - 0.004, y]], 0.007, 0.001, 1); }
  function rail(z0, z1, y, w = 0.02) { const a = [box(w * 0.8, 0.005, Math.abs(z0 - z1), 0, y, (z0 + z1) / 2)]; for (let z = Math.max(z0, z1) - 0.006; z > Math.min(z0, z1); z -= 0.0105) a.push(box(w, 0.0045, 0.0055, 0, y + 0.0045, z)); return a; }
  function scope(k, y, z, len, r, obj, eye) {
    k.put('black', turn([[z + len / 2 + 0.04, eye * 0.9], [z + len / 2 + 0.04, eye], [z + len / 2 - 0.01, eye], [z + len / 2 - 0.035, r], [z - len / 2 + 0.05, r], [z - len / 2 + 0.01, obj], [z - len / 2 - 0.06, obj], [z - len / 2 - 0.06, obj * 0.9]], 0, y, 22));
    k.put('dark', turn([[z + 0.018, r * 1.2], [z + 0.014, r * 1.32], [z - 0.014, r * 1.32], [z - 0.018, r * 1.2]], 0, y, 20));
    for (const [ax, ay] of [[0, 1], [1, 0]]) { const g = new THREE.CylinderGeometry(0.0105, 0.0115, 0.024, 18); if (ax) g.rotateZ(PI / 2); g.translate(ax * (r + 0.013), y + ay * (r + 0.013), z); k.put('dark', g); }
    for (const mz of [z + len * 0.24, z - len * 0.2]) { k.put('dark', turn([[mz + 0.009, r], [mz + 0.009, r + 0.004], [mz - 0.009, r + 0.004], [mz - 0.009, r]], 0, y, 18), box(0.02, 0.03, 0.018, 0, y - r - 0.01, mz), pin(0.004, 0.034, 0, y - r - 0.006, mz)); }
    const f = new THREE.CircleGeometry(obj * 0.9, 20); f.rotateY(PI); f.translate(0, y, z - len / 2 - 0.054); const b = new THREE.CircleGeometry(eye * 0.9, 20); b.translate(0, y, z + len / 2 + 0.034); k.put('glass', f, b);
  }

  // ---------- guns ----------
  const GUNS = {
    akr(k) {
      k.put('dark', side([[0.105, -0.032], [0.108, 0.018], [0.09, 0.026], [-0.2, 0.026], [-0.2, -0.022], [-0.125, -0.022], [-0.12, -0.034]], 0.04, 0.003),
        along([[-0.0195, 0.022], [0.0195, 0.022], [0.0195, 0.036], [0.019, 0.051, 0, 0.052], [-0.019, 0.051, -0.0195, 0.036]], 0.1, -0.165, 0.002));
      for (let i = 0; i < 6; i++) k.put('dark', along([[-0.0206, 0.024], [0.0206, 0.024], [0.0206, 0.036], [0.02, 0.0525, 0, 0.0538], [-0.02, 0.0525, -0.0206, 0.036]], 0.078 - i * 0.026, 0.074 - i * 0.026, 0.001));
      k.put('steel', box(0.003, 0.014, 0.08, 0.0208, 0.018, -0.07), side([[-0.04, 0.012], [0.03, -0.002], [0.032, 0.006], [-0.038, 0.02]], 0.0465, 0.001, 1)); // ejection port, selector
      k.put('bright', pin(0.0045, 0.026, 0.03, 0.026, -0.1), turn([[-0.092, 0.003], [-0.108, 0.003]], 0.042, 0.026, 8));
      for (const [y, z] of [[-0.02, 0.08], [-0.022, -0.1], [0.0, -0.18], [-0.012, 0.02], [-0.012, 0.055]]) k.put('steel', pin(0.0032, 0.0425, 0, y, z));
      k.put('wood', along(rrect(0.05, 0.046, 0.018, -0.002), -0.202, -0.385, 0.005), along([[-0.017, 0.03], [0.017, 0.03], [0.019, 0.045], [0.014, 0.058, 0, 0.058], [-0.014, 0.058, -0.019, 0.045]], -0.205, -0.36, 0.003));
      for (let i = 0; i < 3; i++) k.put('black', box(0.0515, 0.004, 0.03, 0, 0.012, -0.245 - i * 0.045));
      k.put('steel', turn([[-0.2, 0.0105], [-0.47, 0.0098], [-0.5, 0.0085], [-0.655, 0.0082]], 0, 0.006), turn([[-0.36, 0.0085], [-0.475, 0.0085]], 0, 0.04, 12), turn([[-0.385, 0.0165], [-0.39, 0.0165], [-0.39, 0.0112], [-0.4, 0.0112]], 0, 0.006));
      k.put('dark', side([[-0.462, -0.008], [-0.5, -0.008], [-0.5, 0.012], [-0.485, 0.05], [-0.462, 0.052]], 0.022, 0.002), // gas block
        side([[-0.592, -0.008], [-0.632, -0.008], [-0.632, 0.016], [-0.617, 0.05], [-0.604, 0.05], [-0.592, 0.016]], 0.018, 0.002), // front sight base
        turn([[-0.65, 0.0082], [-0.65, 0.0135], [-0.7, 0.0135], [-0.715, 0.012], [-0.715, 0.006]], 0, 0.006, 14), turn([[-0.45, 0.0035], [-0.625, 0.0035]], 0, -0.013, 8));
      k.put('dark', wire([[0.0085, 0.05, -0.611], [0.0105, 0.063, -0.611], [0.006, 0.071, -0.611]], 0.0018), wire([[-0.0085, 0.05, -0.611], [-0.0105, 0.063, -0.611], [-0.006, 0.071, -0.611]], 0.0018), box(0.0022, 0.02, 0.0022, 0, 0.054, -0.611));
      k.put('dark', side([[-0.165, 0.045], [-0.215, 0.045], [-0.215, 0.054], [-0.165, 0.058]], 0.022, 0.002), box(0.007, 0.007, 0.0035, 0.006, 0.0605, -0.168), box(0.007, 0.007, 0.0035, -0.006, 0.0605, -0.168));
      k.put('red', curveMag(0.026, 0.062, 0.2, 0.42, -0.09, -0.022, 0.04)); for (const s of [-1, 1]) k.put('red', curveMag(0.003, 0.03, 0.185, 0.42, -0.09, -0.03, 0.04).translate(s * 0.0138, 0, 0));
      k.put('steel', guard(0.012, -0.034, 0.085)); k.put('bright', trigger(0.018, -0.032));
      k.put('wood', grip(0.068, -0.03, 0.1, 0.03, 0.42), side([[0.105, -0.026], [0.105, 0.012], [0.16, 0.008, 0.2, 0.004], [0.36, -0.018], [0.36, -0.138], [0.25, -0.086, 0.18, -0.05]], 0.038, 0.008, 3));
      k.put('dark', side([[0.358, -0.02], [0.366, -0.02], [0.366, -0.142], [0.358, -0.142]], 0.038, 0.002));
      return { hr: [0.004, -0.075, 0.088], hl: [0, -0.02, -0.29], hw: 0.027, muzzle: -0.73, sight: 0.064 };
    },
    ksv(k) {
      k.put('dark', along(rrect(0.044, 0.05, 0.008, 0.004), 0.1, -0.2, 0.004), along(rrect(0.036, 0.022, 0.006, 0.036), 0.09, -0.19, 0.003));
      k.put('poly', side([[0.1, -0.016], [0.1, -0.03], [0.02, -0.034], [-0.06, -0.034], [-0.09, -0.05], [-0.155, -0.05], [-0.16, -0.018]], 0.042, 0.004), along(rrect(0.05, 0.05, 0.014, -0.004), -0.16, -0.27, 0.005));
      for (let i = 0; i < 4; i++) k.put('black', box(0.052, 0.006, 0.014, 0, 0.004, -0.185 - i * 0.021));
      k.put('black', ...rail(0.085, -0.255, 0.05)); k.put('steel', turn([[-0.26, 0.0095], [-0.33, 0.009]], 0, 0.006), box(0.002, 0.016, 0.06, 0.0224, 0.012, -0.06));
      k.put('black', turn([[-0.32, 0.012], [-0.325, 0.0165], [-0.42, 0.0165], [-0.425, 0.013], [-0.425, 0.006]], 0, 0.006, 18));
      k.put('dark', side([[-0.236, 0.055], [-0.252, 0.055], [-0.247, 0.082], [-0.24, 0.082]], 0.018, 0.0015), side([[0.074, 0.055], [0.056, 0.055], [0.06, 0.08], [0.07, 0.08]], 0.02, 0.0015));
      k.put('poly', curveMag(0.024, 0.036, 0.19, 0.12, -0.12, -0.04, 0.02), grip(0.062, -0.028, 0.1, 0.031, 0.34)); k.put('steel', guard(0.012, -0.034, 0.075)); k.put('bright', trigger(0.016, -0.032), pin(0.0045, 0.02, -0.03, 0.036, -0.13));
      k.put('steel', wire([[0.018, 0.012, 0.1], [0.018, 0.01, 0.2], [0.018, 0.004, 0.3]], 0.004), wire([[-0.018, 0.012, 0.1], [-0.018, 0.01, 0.2], [-0.018, 0.004, 0.3]], 0.004)); k.put('black', side([[0.295, 0.02], [0.312, 0.02], [0.312, -0.095], [0.3, -0.095]], 0.046, 0.005), along(rrect(0.05, 0.02, 0.006, 0.014), 0.24, 0.17, 0.004));
      return { hr: [0.004, -0.073, 0.08], hl: [0, -0.022, -0.215], hw: 0.027, muzzle: -0.44, sight: 0.078 };
    },
    pkr(k) {
      k.put('dark', side([[0.11, -0.04], [0.11, 0.022], [-0.26, 0.022], [-0.26, -0.03], [-0.16, -0.04]], 0.05, 0.004), along([[-0.027, 0.018], [0.027, 0.018], [0.027, 0.045], [0.022, 0.056], [-0.022, 0.056], [-0.027, 0.045]], 0.06, -0.2, 0.003));
      for (let i = 0; i < 5; i++) k.put('steel', box(0.046, 0.003, 0.006, 0, 0.058, -0.02 - i * 0.03));
      k.put('steel', turn([[-0.24, 0.0135], [-0.34, 0.013], [-0.6, 0.0105], [-0.72, 0.0105]], 0, 0.012), turn([[-0.25, 0.0095], [-0.56, 0.0095]], 0, -0.022, 12));
      for (let i = 0; i < 7; i++) k.put('steel', turn([[-0.3 - i * 0.022, 0.012], [-0.303 - i * 0.022, 0.0185], [-0.309 - i * 0.022, 0.0185], [-0.312 - i * 0.022, 0.012]], 0, 0.012, 16));
      k.put('dark', turn([[-0.71, 0.0105], [-0.715, 0.017], [-0.79, 0.013], [-0.79, 0.007]], 0, 0.012, 14), side([[-0.54, -0.034], [-0.57, -0.034], [-0.57, 0.0], [-0.54, 0.0]], 0.026, 0.003), side([[-0.66, 0.02], [-0.69, 0.02], [-0.683, 0.066], [-0.67, 0.066]], 0.016, 0.002), box(0.0025, 0.02, 0.0025, 0, 0.074, -0.677), side([[-0.17, 0.054], [-0.21, 0.054], [-0.205, 0.083], [-0.19, 0.083]], 0.026, 0.002));
      k.put('steel', wire([[0.01, -0.03, -0.555], [0.022, -0.04, -0.44], [0.03, -0.042, -0.32]], 0.0055), wire([[-0.01, -0.03, -0.555], [-0.022, -0.04, -0.44], [-0.03, -0.042, -0.32]], 0.0055)); // folded bipod
      k.put('wood', along(rrect(0.05, 0.046, 0.016, -0.036), -0.262, -0.4, 0.005), grip(0.072, -0.036, 0.1, 0.032, 0.36));
      k.put('steel', wire([[0.026, 0.05, -0.24], [0.05, 0.085, -0.25], [0.05, 0.085, -0.34], [0.03, 0.05, -0.35]], 0.005));
      k.put('olive', side([[-0.0, -0.046], [-0.15, -0.046], [-0.15, -0.15], [-0.0, -0.15]], 0.1, 0.008, 3), box(0.104, 0.008, 0.14, 0, -0.06, -0.075), box(0.02, 0.012, 0.05, 0.056, -0.08, -0.075));
      for (let i = 0; i < 9; i++) { const a = i / 8; k.put('brass', turn([[-0.055, 0.0052], [-0.09, 0.0052], [-0.098, 0.0032], [-0.112, 0.0008]], 0.032 + Math.sin(a * PI * 0.5) * 0.018, 0.034 - a * 0.085, 8)); k.put('dark', box(0.0125, 0.0035, 0.02, 0.032 + Math.sin(a * PI * 0.5) * 0.018, 0.034 - a * 0.085, -0.068)); }
      k.put('steel', guard(0.014, -0.04, 0.085)); k.put('bright', trigger(0.02, -0.038));
      k.put('wood', side([[0.11, -0.036], [0.11, 0.014], [0.2, 0.016, 0.24, 0.006], [0.37, -0.006], [0.38, -0.12], [0.3, -0.12], [0.285, -0.06], [0.21, -0.052], [0.17, -0.055]], 0.04, 0.008, 3)); k.put('dark', side([[0.37, -0.004], [0.379, -0.004], [0.389, -0.123], [0.38, -0.123]], 0.042, 0.002));
      return { hr: [0.004, -0.08, 0.09], hl: [0, -0.052, -0.33], hw: 0.027, muzzle: -0.8, sight: 0.083 };
    },
    dm14(k) {
      k.put('dark', side([[0.09, -0.012], [0.1, 0.03], [-0.17, 0.03], [-0.17, -0.02], [-0.02, -0.02]], 0.04, 0.003), side([[0.09, -0.012], [0.02, -0.034], [-0.03, -0.034], [-0.035, -0.062], [-0.1, -0.056], [-0.1, -0.02], [-0.02, -0.02]], 0.034, 0.003));
      k.put('black', along([[-0.013, -0.028], [0.013, -0.028], [0.024, -0.014], [0.024, 0.016], [0.013, 0.03], [-0.013, 0.03], [-0.024, 0.016], [-0.024, -0.014]], -0.172, -0.47, 0.003), ...rail(0.085, -0.46, 0.034));
      for (let i = 0; i < 7; i++) k.put('dark', box(0.049, 0.01, 0.022, 0, 0.001, -0.2 - i * 0.038), box(0.0245, 0.0585, 0.02, 0, 0.001, -0.2 - i * 0.038));
      k.put('steel', turn([[-0.46, 0.0115], [-0.55, 0.0105], [-0.72, 0.0095]], 0, 0.003), box(0.002, 0.016, 0.06, 0.0205, 0.01, -0.04)); k.put('dark', turn([[-0.71, 0.0095], [-0.712, 0.0145], [-0.79, 0.0145], [-0.795, 0.012], [-0.795, 0.006]], 0, 0.003, 14), side([[-0.5, -0.008], [-0.53, -0.008], [-0.525, 0.024], [-0.505, 0.024]], 0.022, 0.002));
      k.put('poly', side([[-0.03, -0.05], [-0.094, -0.05], [-0.102, -0.14], [-0.036, -0.144]], 0.025, 0.004), grip(0.07, -0.024, 0.1, 0.03, 0.36), side([[0.17, 0.0], [0.17, 0.024], [0.34, 0.024], [0.352, 0.02], [0.352, -0.1], [0.335, -0.1], [0.32, -0.05], [0.2, -0.022]], 0.036, 0.006, 3), along(rrect(0.036, 0.022, 0.009, 0.032), 0.32, 0.2, 0.004)); k.put('dark', turn([[0.1, 0.0145], [0.2, 0.0145]], 0, 0.01, 14)); k.put('black', side([[0.35, 0.026], [0.364, 0.026], [0.364, -0.104], [0.35, -0.104]], 0.036, 0.004));
      k.put('steel', guard(0.012, -0.03, 0.078)); k.put('bright', trigger(0.018, -0.028)); scope(k, 0.085, -0.045, 0.2, 0.0145, 0.021, 0.019);
      return { hr: [0.004, -0.07, 0.088], hl: [0, -0.026, -0.32], hw: 0.025, muzzle: -0.81, sight: 0.085 };
    },
    sr338(k) {
      k.put('olive', side([[0.1, -0.014], [0.1, 0.004], [-0.45, 0.004], [-0.455, -0.03], [-0.13, -0.042], [-0.04, -0.04], [0.03, -0.03]], 0.05, 0.007, 3), side([[0.095, -0.002], [0.12, 0.002], [0.16, 0.018], [0.36, 0.018], [0.375, 0.012], [0.375, -0.115], [0.35, -0.118], [0.31, -0.07], [0.19, -0.05], [0.14, -0.02]], 0.042, 0.008, 3), grip(0.088, -0.018, 0.108, 0.034, 0.3, 0.046), along(rrect(0.038, 0.026, 0.011, 0.034), 0.34, 0.2, 0.005));
      k.put('black', side([[0.373, 0.022], [0.392, 0.022], [0.392, -0.12], [0.373, -0.12]], 0.042, 0.004));
      k.put('dark', turn([[0.095, 0.0165], [-0.22, 0.0175], [-0.23, 0.015]], 0, 0.014, 18), side([[-0.045, -0.036], [-0.115, -0.038], [-0.118, -0.084], [-0.046, -0.082]], 0.03, 0.004)); k.put('black', ...rail(0.075, -0.2, 0.034));
      k.put('steel', turn([[-0.21, 0.0145], [-0.34, 0.0125], [-0.86, 0.0105]], 0, 0.014, 18), box(0.002, 0.014, 0.075, 0.0172, 0.018, -0.05)); for (let i = 0; i < 6; i++) { const a = i / 6 * PI * 2; k.put('black', box(0.004, 0.002, 0.42, Math.cos(a) * 0.0112, 0.014 + Math.sin(a) * 0.0112, -0.6, 0, 0, a + PI / 2)); }
      k.put('dark', turn([[-0.85, 0.0105], [-0.855, 0.019], [-0.95, 0.019], [-0.96, 0.015], [-0.96, 0.007]], 0, 0.014, 18)); for (const z of [-0.88, -0.905, -0.93]) k.put('black', box(0.041, 0.018, 0.012, 0, 0.014, z));
      k.put('bright', turn([[0.13, 0.009], [0.125, 0.0115], [0.06, 0.0115]], 0, 0.014, 14), wire([[0.012, 0.012, 0.07], [0.04, 0.0, 0.074], [0.058, -0.014, 0.08]], 0.0042)); { const s = new THREE.SphereGeometry(0.0125, 14, 10); s.translate(0.064, -0.018, 0.082); k.put('black', s); }
      k.put('dark', wire([[0.012, -0.03, -0.43], [0.02, -0.044, -0.33], [0.024, -0.05, -0.23]], 0.0052), wire([[-0.012, -0.03, -0.43], [-0.02, -0.044, -0.33], [-0.024, -0.05, -0.23]], 0.0052));
      k.put('steel', guard(0.03, -0.034, 0.078)); k.put('bright', trigger(0.034, -0.03)); scope(k, 0.092, -0.06, 0.27, 0.0165, 0.029, 0.0215);
      return { hr: [0.004, -0.07, 0.104], hl: [0, -0.034, -0.3], hw: 0.027, muzzle: -0.98, sight: 0.092 };
    },
    sg12(k) {
      k.put('dark', side([[0.1, -0.026], [0.108, 0.012], [0.07, 0.036, 0.03, 0.036], [-0.15, 0.036], [-0.155, -0.03], [0.02, -0.034]], 0.04, 0.005, 3)); k.put('steel', turn([[-0.14, 0.0125], [-0.62, 0.0115], [-0.62, 0.009]], 0, 0.02, 18), turn([[-0.14, 0.0125], [-0.54, 0.0125], [-0.545, 0.0145], [-0.57, 0.0145], [-0.575, 0.01]], 0, -0.012, 18), box(0.002, 0.018, 0.07, 0.0204, 0.012, -0.05), side([[-0.525, -0.022], [-0.54, -0.022], [-0.54, 0.032], [-0.525, 0.032]], 0.03, 0.004));
      k.put('dark', box(0.007, 0.004, 0.44, 0, 0.034, -0.39)); k.put('brass', turn([[-0.605, 0.002], [-0.612, 0.003], [-0.617, 0.002]], 0, 0.0395, 10));
      k.put('wood', side([[0.1, -0.022], [0.104, 0.01], [0.15, -0.004, 0.2, -0.006], [0.37, -0.018], [0.375, -0.14], [0.27, -0.102, 0.2, -0.075], [0.165, -0.085, 0.14, -0.075], [0.115, -0.045]], 0.04, 0.009, 3)); k.put('red', side([[0.368, -0.016], [0.385, -0.016], [0.392, -0.144], [0.374, -0.144]], 0.041, 0.004));
      k.put('steel', guard(0.03, -0.032, 0.08)); k.put('bright', trigger(0.036, -0.03)); for (let i = 0; i < 4; i++) k.put('red', turn([[0.02 - i * 0.03 + 0.012, 0.0095], [0.02 - i * 0.03 - 0.012, 0.0095]], -0.03, 0.012, 12));
      return { hr: [0.004, -0.06, 0.12], hl: [0, -0.02, -0.3], hw: 0.025, muzzle: -0.63, sight: 0.042, pumpKit: p => { p.put('wood', along(rrect(0.05, 0.044, 0.017, -0.01), 0.075, -0.075, 0.006)); for (let i = 0; i < 7; i++) p.put('wood', along(rrect(0.0525, 0.0465, 0.018, -0.01), 0.055 - i * 0.017, 0.048 - i * 0.017, 0.002)); } };
    },
    pm9(k) {
      k.put('dark', side([[0.03, 0.016], [0.034, 0.046], [0.028, 0.05], [-0.168, 0.05], [-0.174, 0.044], [-0.174, 0.018], [-0.16, 0.014]], 0.0265, 0.003)); for (let i = 0; i < 7; i++) k.put('steel', box(0.0272, 0.024, 0.0022, 0, 0.034, 0.02 - i * 0.0055, 0.15));
      k.put('steel', box(0.002, 0.012, 0.036, 0.0128, 0.04, -0.07), turn([[-0.17, 0.0062], [-0.178, 0.0062], [-0.178, 0.0042]], 0, 0.034, 14));
      k.put('poly', side([[0.032, 0.014], [-0.155, 0.014], [-0.155, -0.002], [-0.07, -0.006], [-0.02, -0.01], [0.012, -0.112], [0.056, -0.106], [0.036, -0.03, 0.036, -0.006]], 0.027, 0.006, 3)); k.put('black', side([[0.01, -0.112], [0.058, -0.105], [0.057, -0.117], [0.008, -0.123]], 0.029, 0.003));
      k.put('poly', guard(-0.045, -0.002, 0.07, 0.03)); k.put('dark', trigger(-0.035, -0.004), side([[-0.158, 0.05], [-0.166, 0.05], [-0.164, 0.057], [-0.159, 0.057]], 0.004, 0.0005, 1), box(0.006, 0.0065, 0.006, 0.0065, 0.0535, 0.02), box(0.006, 0.0065, 0.006, -0.0065, 0.0535, 0.02));
      return { hr: [0.0, -0.05, 0.02], hl: [-0.012, -0.055, 0.004], hw: 0.02, muzzle: -0.19, sight: 0.056, short: 1 };
    },
    knife(k) {
      k.put('bright', side([[-0.06, -0.014], [-0.06, 0.014], [-0.17, 0.014], [-0.21, 0.01, -0.245, -0.004], [-0.2, -0.014, -0.17, -0.014]], 0.0045, 0.0018, 1)); k.put('steel', box(0.0052, 0.004, 0.09, 0, 0.004, -0.13)); for (let i = 0; i < 6; i++) k.put('dark', box(0.0046, 0.003, 0.004, 0, 0.0145, -0.072 - i * 0.008));
      k.put('dark', side([[-0.052, -0.026], [-0.062, -0.026], [-0.062, 0.024], [-0.052, 0.024]], 0.014, 0.002)); k.put('black', along([[-0.011, -0.014], [0.011, -0.014], [0.0135, 0], [0.011, 0.014], [-0.011, 0.014], [-0.0135, 0]], 0.062, -0.052, 0.003)); for (let i = 0; i < 6; i++) k.put('black', along(rrect(0.029, 0.031, 0.012), 0.05 - i * 0.016, 0.043 - i * 0.016, 0.002)); k.put('steel', side([[0.062, -0.014], [0.072, -0.01], [0.072, 0.01], [0.062, 0.014]], 0.024, 0.003));
      return { hr: [0.0, -0.004, 0.0], hl: null, hw: 0.014, muzzle: -0.25, sight: 0.03, knife: 1 };
    },
    rl7(k) {
      k.put('steel', turn([[0.46, 0.062], [0.455, 0.066], [0.42, 0.05], [0.36, 0.027], [0.3, 0.024], [0.1, 0.024], [0.08, 0.03], [-0.02, 0.03], [-0.03, 0.022], [-0.52, 0.022], [-0.52, 0.018]], 0, 0, 24)); k.put('wood', turn([[0.27, 0.025], [0.265, 0.036], [0.05, 0.038], [0.045, 0.025]], 0, 0, 22), turn([[-0.08, 0.023], [-0.085, 0.033], [-0.22, 0.033], [-0.225, 0.023]], 0, 0, 22));
      k.put('dark', turn([[0.27, 0.0365], [0.258, 0.0375], [0.25, 0.0365]], 0, 0, 20), side([[0.03, -0.022], [-0.06, -0.022], [-0.05, -0.05], [0.03, -0.05]], 0.026, 0.004)); k.put('poly', grip(0.036, -0.045, 0.095, 0.03, 0.3), grip(-0.2, -0.03, 0.095, 0.03, 0.1)); k.put('steel', guard(-0.015, -0.05, 0.07)); k.put('bright', trigger(-0.01, -0.048));
      k.put('dark', side([[-0.3, 0.02], [-0.315, 0.02], [-0.312, 0.066], [-0.303, 0.066]], 0.008, 0.001), side([[-0.02, 0.028], [-0.036, 0.028], [-0.032, 0.066], [-0.024, 0.066]], 0.018, 0.002)); k.put('black', turn([[0.02, 0.012], [0.02, 0.017], [-0.03, 0.017], [-0.036, 0.021], [-0.08, 0.021], [-0.08, 0.016]], -0.055, 0.045, 18), box(0.03, 0.012, 0.04, -0.038, 0.03, -0.03));
      return { hr: [0.004, -0.09, 0.05], hl: [0, -0.075, -0.19], hw: 0.017, muzzle: -0.85, sight: 0.065, tube: 1, vgrip: 1, warKit: w => { w.put('olive', turn([[-0.52, 0.0185], [-0.545, 0.021], [-0.6, 0.044], [-0.655, 0.0475], [-0.68, 0.0475], [-0.79, 0.014], [-0.8, 0.0095]], 0, 0, 26)); w.put('steel', turn([[-0.655, 0.0482], [-0.672, 0.0486], [-0.68, 0.048]], 0, 0, 26), turn([[-0.8, 0.0095], [-0.83, 0.008], [-0.835, 0.003]], 0, 0, 14)); w.put('red', turn([[-0.555, 0.0265], [-0.563, 0.0298]], 0, 0, 24)); } };
    },
    pf60(k) {
      k.put('olive', turn([[0.36, 0.022], [0.36, 0.0255], [-0.42, 0.0255], [-0.42, 0.022]], 0, 0, 24)); k.put('dark', turn([[0.362, 0.027], [0.34, 0.027]], 0, 0, 22), turn([[-0.39, 0.027], [-0.415, 0.027]], 0, 0, 22), side([[0.02, 0.022], [-0.13, 0.022], [-0.13, 0.034], [0.0, 0.034]], 0.018, 0.002), side([[-0.115, 0.03], [-0.128, 0.03], [-0.126, 0.066], [-0.118, 0.066]], 0.024, 0.002)); k.put('red', box(0.012, 0.008, 0.03, 0, 0.037, -0.03));
      k.put('poly', grip(0.03, -0.022, 0.09, 0.03, 0.25), side([[0.03, -0.02], [-0.07, -0.02], [-0.06, -0.04], [0.03, -0.04]], 0.026, 0.004)); k.put('steel', guard(-0.02, -0.038, 0.07)); k.put('bright', trigger(-0.014, -0.036)); k.put('tan', turn([[0.18, 0.0262], [0.12, 0.0262]], 0, 0, 22));
      return { hr: [0.004, -0.07, 0.045], hl: [0, -0.02, -0.22], hw: 0.026, muzzle: -0.62, sight: 0.066, tube: 1, warKit: w => { w.put('olive', turn([[-0.41, 0.02], [-0.44, 0.03], [-0.48, 0.066], [-0.515, 0.07], [-0.54, 0.066], [-0.59, 0.03], [-0.605, 0.006]], 0, 0, 28)); w.put('dark', turn([[-0.507, 0.0708], [-0.52, 0.0712], [-0.525, 0.0705]], 0, 0, 28)); w.put('tan', turn([[-0.452, 0.0412], [-0.46, 0.0482]], 0, 0, 26)); } };
    }
  };
  G.gunModel = function (id, view) {
    if (view && G.REAL && G.REAL[id]) { const r = G.REAL[id], g = r.make(); g.userData = Object.assign({}, r.U); return g; }
    const k = kit(), U = GUNS[id](k), g = k.build(view); const ud = Object.assign({}, U); delete ud.pumpKit; delete ud.warKit;
    if (U.pumpKit) { const p = kit(); U.pumpKit(p); const m = p.build(view); m.position.z = -0.3; g.add(m); ud.pump = m; }
    if (U.warKit) { const p = kit(); U.warKit(p); const m = p.build(view); g.add(m); ud.warhead = [m]; }
    g.userData = ud; return g;
  };

  // ---------- gloved hands ----------
  function finger(pts, r) { const a = []; for (let i = 0; i < pts.length - 1; i++) a.push(capsule(pts[i], pts[i + 1], r * (1 - i * 0.07))); return a; }
  function ellip(rx, ry, rz, x, y, z, ax = 0, ay = 0, az = 0) { const g = new THREE.SphereGeometry(1, 18, 14); g.scale(rx, ry, rz); g.rotateX(ax); g.rotateY(ay); g.rotateZ(az); g.computeVertexNormals(); g.translate(x, y, z); return uvMul(g, 0.5); }
  function sleeve(from, to, r0, r1, camo) { // wrinkled cloth sleeve from elbow to wrist
    const A = new V3(...from), B = new V3(...to), L = A.distanceTo(B), pts = []; const n = 26;
    for (let i = 0; i <= n; i++) { const t = i / n; const w = Math.sin(t * 31) * 0.0016 + Math.sin(t * 17 + 1) * 0.0024 + Math.sin(t * 53) * 0.0008; pts.push(new THREE.Vector2(r0 + (r1 - r0) * t + w * (0.5 + t), t * L)); }
    pts.push(new THREE.Vector2(r1 * 1.08, L + 0.002), new THREE.Vector2(r1 * 1.06, L + 0.012), new THREE.Vector2(r1 * 0.8, L + 0.013));
    const g = new THREE.LatheGeometry(pts, 26); const p = g.attributes.position;
    for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), k = 1 + 0.035 * Math.sin(a * 3 + y * 40) + 0.025 * Math.sin(a * 2 - y * 65); p.setXYZ(i, x * k, y, z * k); }
    fixN2(g); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * 0.55, u.getY(i) * 0.8);
    g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), B.clone().sub(A).normalize())); g.translate(A.x, A.y, A.z);
    const m = new THREE.Mesh(g, vmat(camo)); m.receiveShadow = true; return m;
  }
  function fixN2(g) { g.computeVertexNormals(); const p = g.attributes.position, n = g.attributes.normal; let s = 0; for (let i = 0; i < p.count; i++) s += p.getX(i) * n.getX(i) + p.getZ(i) * n.getZ(i); if (s < 0) { const ix = g.index.array; for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } g.computeVertexNormals(); } }
  function handR(U) { // wraps a pistol grip; U.hr = grip centre
    const [x, y, z] = U.hr, w = U.hw && U.short ? 0.0165 : 0.0175, k = kit(), r = 0.0098; const O = (a, b, c) => [x + a, y + b, z + c];
    k.put('glove', ellip(0.017, 0.045, 0.036, x + w + 0.012, y + 0.012, z + 0.022, 0.35), ellip(0.026, 0.031, 0.02, x + 0.006, y + 0.012, z + 0.04, 0.2), ellip(0.024, 0.025, 0.036, x + 0.016, y - 0.012, z + 0.058));
    for (let i = 0; i < 3; i++) { const dy = 0.018 - i * 0.0215, dz = i * 0.006; k.put('glove', ...finger([O(w + 0.013, dy + 0.004, 0.012 + dz), O(w + 0.009, dy, -0.022 + dz), O(-0.004, dy - 0.001, -0.036 + dz), O(-w - 0.007, dy - 0.001, -0.02 + dz), O(-w - 0.007, dy, 0.0 + dz)], r)); k.put('pad', ellip(0.007, 0.008, 0.011, x + w + 0.0185, y + dy + 0.002, z - 0.006 + dz)); }
    k.put('glove', ...finger(U.knife ? [O(w + 0.013, 0.03, 0.004), O(w + 0.006, 0.03, -0.03), O(-0.006, 0.028, -0.038), O(-w - 0.007, 0.026, -0.02)] : [O(w + 0.013, 0.036, 0.004), O(w + 0.012, 0.043, -0.034), O(0.012, 0.045, -0.062)], r)); // index on the trigger
    k.put('glove', ...finger([O(0.008, 0.036, 0.042), O(-w - 0.009, 0.036, 0.022), O(-w - 0.011, 0.034, -0.012), O(-w - 0.007, 0.03, -0.036)], r * 1.12));
    return k.build(true);
  }
  function handL(U) { // cradles the handguard from below; fingers come up the far side
    const [x, y, z] = U.hl, w = U.hw || 0.026, k = kit(), r = 0.0098; const O = (a, b, c) => [x + a, y + b, z + c];
    if (U.vgrip) { for (let i = 0; i < 4; i++) { const dy = 0.034 - i * 0.021; k.put('glove', ...finger([O(-w - 0.012, dy, 0.014), O(-w - 0.007, dy, -0.022), O(0.002, dy, -0.034), O(w + 0.008, dy, -0.018), O(w + 0.007, dy, 0.0)], r)); } k.put('glove', ellip(0.017, 0.045, 0.034, x - w - 0.011, y + 0.006, z + 0.02), ellip(0.028, 0.034, 0.02, x - 0.004, y, z + 0.038), ...finger([O(-0.006, 0.04, 0.034), O(w + 0.008, 0.042, 0.016), O(w + 0.01, 0.042, -0.01)], r * 1.1)); return k.build(true); }
    if (U.short) { // support hand over the firing hand
      for (let i = 0; i < 4; i++) { const dy = 0.022 - i * 0.02; k.put('glove', ...finger([O(-w - 0.01, dy, 0.02), O(-w - 0.004, dy, -0.028), O(0.012, dy, -0.05), O(0.038, dy, -0.034), O(0.042, dy, -0.012)], r)); } k.put('glove', ellip(0.017, 0.042, 0.036, x - w - 0.012, y - 0.002, z + 0.018), ...finger([O(-w - 0.012, 0.03, 0.03), O(-w + 0.002, 0.05, 0.0), O(-w + 0.004, 0.054, -0.034)], r * 1.1)); return k.build(true); }
    const dn = -0.03; k.put('glove', ellip(0.038, 0.019, 0.05, x - 0.008, y + dn, z), ellip(0.03, 0.026, 0.034, x - w * 0.9, y + dn + 0.002, z + 0.034));
    for (let i = 0; i < 4; i++) { const dz = -0.034 + i * 0.0215; k.put('glove', ...finger([O(0.006, dn - 0.003, dz), O(w + 0.006, dn + 0.006, dz - 0.002), O(w + 0.011, dn + 0.03, dz - 0.004), O(w + 0.004, dn + 0.05, dz - 0.005)], r)); k.put('pad', ellip(0.01, 0.007, 0.0085, x + w + 0.008, y + dn + 0.002, z + dz)); }
    k.put('glove', ...finger([O(-w * 0.6, dn, 0.03), O(-w - 0.012, dn + 0.016, 0.008), O(-w - 0.01, dn + 0.034, -0.022), O(-w - 0.004, dn + 0.042, -0.045)], r * 1.12)); return k.build(true);
  }
  G.viewModel = function (sd, id = 'akr') {
    const g = new THREE.Group(), gun = G.gunModel(id, true), U = gun.userData; g.add(gun); const camo = sd === 'ua' ? 'camoUA' : 'camoRU', [rx, ry, rz] = U.hr;
    if (U.knife) { gun.rotation.set(0.45, 0.3, -1.25); const h = handR(U); h.rotation.copy(gun.rotation); g.add(h); g.add(sleeve([0.2, -0.26, 0.5], [0.03, -0.035, 0.05], 0.052, 0.036, camo)); }
    else { g.add(handR(U)); g.add(sleeve(U.short ? [rx + 0.2, ry - 0.26, rz + 0.55] : [rx + 0.115, ry - 0.15, rz + 0.3], [rx + 0.022, ry - 0.014, rz + 0.07], 0.055, 0.036, camo)); }
    if (U.hl) { const [lx, ly, lz] = U.hl; g.add(handL(U));
      if (U.short) g.add(sleeve([lx - 0.33, ly - 0.27, lz + 0.52], [lx - 0.04, ly - 0.018, lz + 0.045], 0.055, 0.036, camo));
      else g.add(sleeve([lx - 0.23, ly - 0.24, lz + 0.31], [lx - 0.038, ly - 0.04, lz + 0.055], 0.058, 0.037, camo)); }
    const T = G.T, fl = new THREE.Group(); const mk = (s, z, c) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.flash, color: c, blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, fog: false })); m.scale.set(s, s, 1); m.position.z = z; fl.add(m); return m; };
    const s = U.tube ? 0.7 : id === 'sg12' || id === 'sr338' ? 0.42 : U.short ? 0.2 : 0.28; const a = mk(s, 0, new THREE.Color(2.6, 1.9, 1.1)), b = mk(s * 0.6, -0.06, new THREE.Color(3, 2.4, 1.6)), c = mk(s * 0.38, -0.13, new THREE.Color(2.4, 1.5, 0.7));
    fl.position.set(0, 0.008, U.muzzle - 0.02); fl.visible = false; g.add(fl); fl.material = { set rotation(v) { a.material.rotation = v; b.material.rotation = v * 1.7; c.material.rotation = -v; }, get rotation() { return 0; } };
    const vl = new THREE.PointLight(0xfff4e0, 0.55, 1.4, 1.2); vl.position.set(0.18, 0.3, 0.1); g.add(vl);
    g.userData = { flash: fl, gun, U }; return g;
  };

  // ---------- wind ----------
  function sway(m, amp, hRef) { m.onBeforeCompile = s => { s.uniforms.uWind = WIND; s.vertexShader = 'uniform float uWind;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      #ifdef USE_INSTANCING
        vec3 wO = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
      #else
        vec3 wO = vec3(modelMatrix[3][0], 0.0, modelMatrix[3][2]);
      #endif
      float wK = clamp(position.y / ${hRef.toFixed(2)}, 0.0, 1.0); wK *= wK;
      transformed.x += sin(uWind * 1.7 + wO.x * 0.35 + position.y * 0.8) * ${amp.toFixed(3)} * wK; transformed.z += cos(uWind * 1.3 + wO.z * 0.4 + position.x * 0.9) * ${(amp * 0.7).toFixed(3)} * wK;`); s.fragmentShader = s.fragmentShader.replace('#include <normal_fragment_begin>', THREE.ShaderChunk.normal_fragment_begin.replace('gl_FrontFacing ? 1.0 : - 1.0', '1.0')).replace('#include <lights_lambert_fragment>', THREE.ShaderChunk.lights_lambert_fragment); }; m.customProgramCacheKey = () => 'sway' + amp + hRef; return m; }

  // ---------- foliage textures ----------
  const FT = {};
  function tex(c) { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; }
  function boughTex(snow) { const key = 'b' + !!snow; if (FT[key]) return FT[key]; const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.lineCap = 'round'; const R = Math.random;
    const twig = (x0, y0, x1, y1, w) => { x.strokeStyle = '#4a3a2a'; x.lineWidth = w; x.beginPath(); x.moveTo(x0, y0); x.lineTo(x1, y1); x.stroke(); const L = Math.hypot(x1 - x0, y1 - y0), a = Math.atan2(y1 - y0, x1 - x0);
      for (let d = 0; d < L; d += 1.5) for (const s of [-1, 1]) { const t = d / L, px = x0 + (x1 - x0) * t, py = y0 + (y1 - y0) * t, l = (16 + R() * 12) * (1 - t * 0.35), an = a + s * (0.6 + R() * 0.45); const v = 62 + R() * 62; x.strokeStyle = snow && R() < 0.45 ? `rgb(${205 + R() * 40},${212 + R() * 35},${222 + R() * 30})` : `rgb(${v * 0.93 | 0},${v * 1.0 + 2 | 0},${v * 0.66 | 0})`; x.lineWidth = 1.6 + R(); x.beginPath(); x.moveTo(px, py); x.lineTo(px + Math.cos(an) * l, py + Math.sin(an) * l); x.stroke(); } };
    twig(256, 508, 256, 24, 7); for (let i = 0; i < 9; i++) { const y = 470 - i * 47, l = 205 * (1 - i / 10.5) + 20; for (const s of [-1, 1]) twig(256, y, 256 + s * l * 0.86, y - l * 0.62, 3.5); }
    return (FT[key] = tex(c)); }
  function leafTex(kind) { if (FT[kind]) return FT[kind]; const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'), R = Math.random; x.lineCap = 'round';
    for (let i = 0; i < 46; i++) { const a = -PI / 2 + (R() - 0.5) * 2.1, l = 150 + R() * 300; let px = 256 + (R() - 0.5) * 60, py = 510, an = a; x.strokeStyle = '#4b4030'; for (let d = 0; d < l; d += 16) { x.lineWidth = 3.4 * (1 - d / l) + 0.8; x.beginPath(); x.moveTo(px, py); an += (R() - 0.5) * 0.35; px += Math.cos(an) * 16; py += Math.sin(an) * 16; x.lineTo(px, py); x.stroke();
      if (d > 50 && kind !== 'twigs') for (let j = 0; j < 3; j++) { const w = 6 + R() * 8, v = 88 + R() * 70; x.fillStyle = kind === 'snow' && R() < 0.55 ? `rgb(${210 + R() * 40 | 0},${216 + R() * 36 | 0},${226 + R() * 28 | 0})` : R() < 0.22 ? `rgb(${v * 1.35 | 0},${v * 1.05 | 0},${v * 0.45 | 0})` : `rgb(${v * 0.82 | 0},${v * 1.08 | 0},${v * 0.46 | 0})`; x.save(); x.translate(px + (R() - 0.5) * 26, py + (R() - 0.5) * 26); x.rotate(R() * 6); x.beginPath(); x.ellipse(0, 0, w, w * 0.5, 0, 0, 7); x.fill(); x.restore(); } } }
    return (FT[kind] = tex(c)); }
  const FM = {};
  function fmat(key, map, amp, h) { return FM[key] || (FM[key] = sway(new THREE.MeshLambertMaterial({ map, alphaTest: 0.42, side: THREE.DoubleSide, emissive: 0xffffff, emissiveMap: map, emissiveIntensity: 0.07 }), amp, h)); }

  // ---------- trees ----------
  const VAR = {}; const R = Math.random;
  function card(w, l, yaw, droop, y, off, roll = 0) { const g = new THREE.PlaneGeometry(w, l, 1, 3); g.translate(0, l / 2, 0); const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const t = p.getY(i) / l; p.setZ(i, -t * t * l * 0.22); } g.rotateY(roll); g.rotateX(PI / 2 - droop); g.translate(0, 0, off); g.rotateY(yaw); g.translate(0, y, 0);
    const n = g.attributes.normal, q = g.attributes.position; for (let i = 0; i < n.count; i++) { const v = new V3(q.getX(i), 0.9 + (q.getY(i) - y) * 0.4, q.getZ(i)).normalize(); n.setXYZ(i, v.x, v.y, v.z); } return g; }
  function rod(a, b, r0, r1, seg = 7) { const A = new V3(...a), B = new V3(...b), d = B.clone().sub(A), L = d.length(); const g = new THREE.CylinderGeometry(r1, r0, L, seg, 1, true); g.translate(0, L / 2, 0); const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) * Math.max(1, Math.round(r0 * 8)), u.getY(i) * L * 0.6); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(new V3(0, 1, 0), d.normalize())); g.translate(A.x, A.y, A.z); return g; }
  function pineVar(i) { const k = 'pine' + i; if (VAR[k]) return VAR[k]; const h = [7, 8.5, 6, 9.6][i], lo = G.lowEnd, tr = [], cs = []; let px = 0, pz = 0; const seg = 5; for (let s = 0; s < seg; s++) { const nx = px + (R() - 0.5) * 0.12, nz = pz + (R() - 0.5) * 0.12; tr.push(rod([px, h * s / seg, pz], [nx, h * (s + 1) / seg, nz], 0.2 * (1 - s / seg) + 0.025, 0.2 * (1 - (s + 1) / seg) + 0.02, 8)); px = nx; pz = nz; }
    for (let s = 0; s < 5; s++) { const a = R() * 6, y = h * (0.08 + R() * 0.16); tr.push(rod([0, y, 0], [Math.cos(a) * 0.7, y + 0.05, Math.sin(a) * 0.7], 0.025, 0.008, 4)); }
    const lay = lo ? 9 : 14; for (let s = 0; s < lay; s++) { const t = s / (lay - 1), y = h * (0.2 + t * 0.76), len = (2.25 * Math.pow(1 - t, 0.8) + 0.45) * (0.85 + R() * 0.3), n = Math.round((lo ? 5 : 6) - t * 2); const a0 = R() * 6; for (let c = 0; c < n; c++) cs.push(card(len * 0.86, len, a0 + c / n * PI * 2 + (R() - 0.5) * 0.35, 0.28 + (1 - t) * 0.3 + R() * 0.12 - (t > 0.85 ? 0.7 : 0), y + (R() - 0.5) * 0.25, 0.03, (R() - 0.5) * 0.7)); }
    return (VAR[k] = { t: merge(tr), c: merge(cs) }); }
  function finish(g, geos) { for (const [geo, m] of geos) { const o = new THREE.Mesh(geo, m); o.castShadow = true; o.receiveShadow = !G.lowEnd; g.add(o); } return g; }
  G.pine = function (s, snow) { const v = pineVar(R() * 4 | 0), g = new THREE.Group(); finish(g, [[v.t, G.M('bark')], [v.c, fmat('pine' + !!snow, boughTex(snow), 0.12, 8)]]); const k = s * (0.85 + R() * 0.35); g.scale.set(k, k * (0.9 + R() * 0.25), k); g.rotation.y = R() * 6; return g; };
  function deadVar(i) { const k = 'dead' + i; if (VAR[k]) return VAR[k]; const tr = [], tw = []; const grow = (a, dir, len, r, d) => { let p = a, v = dir.clone(); const n = d ? 3 : 5; for (let s = 0; s < n; s++) { v.x += (R() - 0.5) * 0.28; v.z += (R() - 0.5) * 0.28; v.y += d ? 0.06 : 0; v.normalize(); const q = [p[0] + v.x * len / n, p[1] + v.y * len / n, p[2] + v.z * len / n], r0 = r * (1 - s / n * 0.75), r1 = r * (1 - (s + 1) / n * 0.75); tr.push(rod(p, q, r0, r1, d ? 4 : 8)); if (d < 2 && s > (d ? 0 : 1)) { const kids = d ? 1 : 2; for (let c = 0; c < kids; c++) { const a2 = R() * PI * 2; grow(q, new V3(Math.cos(a2) * 0.9, 0.55 + R() * 0.4, Math.sin(a2) * 0.9).normalize(), len * (d ? 0.5 : 0.42) * (0.7 + R() * 0.5), r1 * 0.55, d + 1); } } else if (d === 2) for (let c = 0; c < 2; c++) { const e = [q[0] + (R() - 0.5) * 0.9, q[1] + 0.15 + R() * 0.5, q[2] + (R() - 0.5) * 0.9]; tr.push(rod(q, e, r1 * 0.6 + 0.004, 0.003, 3)); } p = q; } };
    const broken = i === 3; grow([0, 0, 0], new V3(0, 1, 0), broken ? 3.2 : [6.5, 7.5, 5.5][i], 0.2, broken ? 1.5 : 0); if (broken) for (let c = 0; c < 6; c++) { const a = c / 6 * 6.28; tr.push(rod([Math.cos(a) * 0.05, 3.0, Math.sin(a) * 0.05], [Math.cos(a) * 0.09, 3.25 + R() * 0.45, Math.sin(a) * 0.09], 0.035, 0.004, 4)); }
    return (VAR[k] = { t: merge(tr), c: tw.length ? merge(tw) : null }); }
  G.deadTree = function (s) { const v = deadVar(R() * 4 | 0), g = new THREE.Group(), a = [[v.t, G.M('bark', { color: 0x9a9086 })]]; if (v.c) a.push([v.c, fmat('twigs', leafTex('twigs'), 0.08, 7)]); finish(g, a); const k = s * (0.8 + R() * 0.4); g.scale.setScalar(k); g.rotation.y = R() * 6; return g; };
  G.bush = function (s, snow) { const k = 'bush' + (R() * 3 | 0); if (!VAR[k]) { const cs = []; for (let i = 0; i < 9; i++) { const w = 1.1 + R() * 0.5, a = i / 9 * 6.28 + R() * 0.4; const c = card(w, w * 0.95, a, 1.05 + R() * 0.45, -0.04, 0.05); cs.push(c); } VAR[k] = merge(cs); } const g = new THREE.Group(); finish(g, [[VAR[k], fmat('bush' + !!snow, leafTex(snow ? 'snow' : 'leaf'), 0.06, 1.2)]]); g.scale.set(s, s * (0.8 + R() * 0.4), s); g.rotation.y = R() * 6; return g; };
  function grassTex() { if (FT.grass) return FT.grass; const c = document.createElement('canvas'); c.width = 512; c.height = 256; const x = c.getContext('2d'); x.lineCap = 'round'; for (let i = 0; i < 230; i++) { const px = 20 + R() * 472, h = 70 + R() * 175 * (1 - Math.abs(px - 256) / 420), ln = (R() - 0.5) * 90, dry = R(), v = 105 + R() * 75; const g = x.createLinearGradient(0, 256, 0, 256 - h); const col = dry < 0.6 ? [v * 1.1, v * 1.04, v * 0.68] : [v * 0.84, v * 0.95, v * 0.52]; g.addColorStop(0, `rgb(${col.map(q => q * 0.55 | 0)})`); g.addColorStop(1, `rgb(${col.map(q => Math.min(255, q) | 0)})`); x.fillStyle = g; const w = 2.6 + R() * 2.6; x.beginPath(); x.moveTo(px - w, 256); x.quadraticCurveTo(px - w * 0.6 + ln * 0.3, 256 - h * 0.6, px + ln, 256 - h); x.quadraticCurveTo(px + w * 0.6 + ln * 0.3, 256 - h * 0.6, px + w, 256); x.fill(); } return (FT.grass = tex(c)); }
  G.grassField = function (count, area, avoid, snow) { const lo = G.lowEnd; count = Math.round(count * (lo ? 1.2 : 2.1)); const ps = []; for (const a of [0, 1.05, 2.1]) { const p = new THREE.PlaneGeometry(0.95, 0.44); p.translate(0, 0.205, 0); p.rotateY(a); const n = p.attributes.normal; for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0); ps.push(p); }
    const mtl = sway(new THREE.MeshLambertMaterial({ map: grassTex(), alphaTest: 0.36, side: THREE.DoubleSide, color: snow ? 0xd8dcd0 : 0xffffff }), 0.08, 0.5); const mesh = new THREE.InstancedMesh(merge(ps), mtl, count); const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), sc = new V3(), p = new V3(), up = new V3(0, 1, 0), col = new THREE.Color(); let n = 0;
    for (let i = 0; i < count * 2 && n < count; i++) { const x = (R() - 0.5) * area, z = (R() - 0.5) * area; const pt = Math.sin(x * 0.11) + Math.cos(z * 0.13) + Math.sin(x * 0.37 + z * 0.29) * 0.6; if (pt + R() * 2.6 < 0.2 || avoid(x, z)) continue; const s = (0.5 + R() * 0.75) * (pt > 0.6 ? 1.15 : 0.85); q.setFromAxisAngle(up, R() * 6); sc.set(s, s * (0.65 + R() * 0.7), s); p.set(x, 0, z); m4.compose(p, q, sc); mesh.setMatrixAt(n, m4); const v = 0.8 + R() * 0.35; col.setRGB(v, v * (0.94 + R() * 0.1), v * 0.92); mesh.setColorAt(n++, col); } mesh.count = n; mesh.receiveShadow = !lo; mesh.frustumCulled = false; return mesh; };

  // ---------- ruined apartment facade ----------
  function facadeTex(kind) { const key = 'fac' + kind; if (FT[key]) return FT[key]; const lo = G.lowEnd, S = lo ? 512 : 1024, n = 4, u = S / n; const c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d'); const base = G.T[['plaster', 'concrete', 'plaster'][kind]]; x.fillStyle = '#b5afa4'; x.fillRect(0, 0, S, S); if (base && base.image && kind !== 1) { for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) x.drawImage(base.image, i * S / 2, j * S / 2, S / 2, S / 2); }
    x.globalCompositeOperation = 'multiply'; x.fillStyle = ['#cfc8ba', '#c4c2bd', '#c9b79a'][kind]; x.fillRect(0, 0, S, S); x.globalCompositeOperation = 'source-over';
    for (let i = 0; i < 90; i++) { const r = u * (0.1 + R() * 0.5), px = R() * S, py = R() * S, q = x.createRadialGradient(px, py, 0, px, py, r); q.addColorStop(0, R() < 0.6 ? 'rgba(60,52,44,0.13)' : 'rgba(235,228,212,0.12)'); q.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = q; x.fillRect(px - r, py - r, r * 2, r * 2); }
    x.fillStyle = 'rgba(40,36,32,0.5)'; for (let i = 0; i <= n; i++) { x.fillRect(0, i * u - 1, S, u * 0.014); x.fillRect(i * u - 1, 0, u * 0.01, S); }
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const X = i * u, Y = j * u, wx = X + u * 0.26, wy = Y + u * 0.24, ww = u * 0.48, wh = u * 0.46, r = R();
      if (r < 0.55) { const q = x.createLinearGradient(0, wy, 0, Y - u * 0.25); q.addColorStop(0, 'rgba(14,12,10,0.85)'); q.addColorStop(1, 'rgba(14,12,10,0)'); x.fillStyle = q; x.beginPath(); x.moveTo(wx, wy); x.quadraticCurveTo(wx - u * 0.08, wy - u * 0.25, wx + u * 0.02, Y - u * 0.2); x.lineTo(wx + ww, Y - u * 0.2); x.quadraticCurveTo(wx + ww + u * 0.08, wy - u * 0.25, wx + ww, wy); x.fill(); }
      x.fillStyle = '#dcd6c8'; x.fillRect(wx - u * 0.03, wy - u * 0.03, ww + u * 0.06, wh + u * 0.06); const q = x.createLinearGradient(wx, wy, wx, wy + wh); q.addColorStop(0, '#07080a'); q.addColorStop(1, '#1c1e22'); x.fillStyle = q; x.fillRect(wx, wy, ww, wh); x.fillStyle = '#3c2f26'; x.fillRect(wx + ww * 0.1, wy + wh * 0.72, ww * R() * 0.6, wh * 0.28);
      if (r > 0.35) { x.fillStyle = '#c8c1b0'; x.fillRect(wx + ww * 0.48, wy, ww * 0.05, wh); if (R() < 0.6) x.fillRect(wx, wy + wh * 0.34, ww, wh * 0.045); } if (r > 0.6) { x.fillStyle = 'rgba(150,172,186,0.42)'; x.beginPath(); x.moveTo(wx, wy); x.lineTo(wx + ww * 0.46, wy); x.lineTo(wx + ww * (0.1 + R() * 0.3), wy + wh * (0.4 + R() * 0.5)); x.lineTo(wx, wy + wh * (0.6 + R() * 0.4)); x.fill(); } if (r < 0.12) { x.fillStyle = '#8a6d4c'; for (let k = 0; k < 4; k++) x.fillRect(wx - u * 0.02, wy + k * wh / 4 + 1, ww + u * 0.04, wh / 4 - 3); }
      x.fillStyle = 'rgba(30,26,22,0.45)'; x.fillRect(wx - u * 0.04, wy + wh + u * 0.03, ww + u * 0.08, u * 0.018);
      for (let k = 0; k < 16; k++) { const s = u * (0.004 + R() * 0.014), px = X + R() * u, py = Y + R() * u; x.fillStyle = 'rgba(28,24,20,0.75)'; x.beginPath(); x.arc(px, py, s, 0, 7); x.fill(); x.strokeStyle = 'rgba(225,216,200,0.35)'; x.lineWidth = s * 0.5; x.beginPath(); x.arc(px, py, s * 1.5, 0, 7); x.stroke(); }
      if (R() < 0.35) { const bx = X + R() * u * 0.8, by = Y + u * 0.8; x.fillStyle = '#7d4a36'; x.beginPath(); for (let k = 0; k < 9; k++) { const a = k / 9 * 6.28, rr = u * (0.08 + R() * 0.07); x.lineTo(bx + Math.cos(a) * rr * 1.3, by + Math.sin(a) * rr); } x.fill(); x.strokeStyle = 'rgba(50,30,22,0.6)'; x.lineWidth = 1; for (let k = -3; k < 4; k++) { x.beginPath(); x.moveTo(bx - u * 0.12, by + k * u * 0.028); x.lineTo(bx + u * 0.12, by + k * u * 0.028); x.stroke(); } } }
    const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = lo ? 2 : 8; return (FT[key] = t); }
  // broken wall: ragged top, blast holes above head height. local frame: centred on x, base y=0, thickness along z
  G.ruinWall = function (len, h, kind, axis) { const s = new THREE.Shape(); s.moveTo(-len / 2, 0); s.lineTo(len / 2, 0); let y = h * (0.75 + R() * 0.25); s.lineTo(len / 2, y); const st = Math.max(4, Math.round(len / 0.7)); for (let i = 1; i < st; i++) { const X = len / 2 - i / st * len; if (R() < 0.3) { const ny = h * (0.62 + R() * 0.38); s.lineTo(X, y); y = ny; } else y = Math.min(h, Math.max(h * 0.55, y + (R() - 0.5) * 0.6)); s.lineTo(X, y); } s.lineTo(-len / 2, h * (0.7 + R() * 0.3)); s.closePath();
    const nh = h > 5 ? (R() < 0.75 ? 1 : 0) + (len > 11 && R() < 0.6 ? 1 : 0) : 0; for (let k = 0; k < nh; k++) { const r = 0.8 + R() * 0.9, cx = (k ? 0.24 : -0.2) * len + (R() - 0.5) * 1.5, cy = Math.min(h * 0.5, 3.4 + R() * Math.max(0.1, h * 0.5 - 3.4)); if (cy + r > h * 0.55 || cy - r < 2.1 || Math.abs(cx) + r > len / 2 - 0.4) continue; const p = new THREE.Path(), n = 15; for (let i = 0; i <= n; i++) { const a = -i / n * PI * 2, rr = r * (0.72 + (i % n * 7919 % 11) / 11 * 0.5); i ? p.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9) : p.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * 0.9); } s.holes.push(p); }
    const g = new THREE.ExtrudeGeometry(s, { depth: 0.4, bevelEnabled: false }); g.translate(0, 0, -0.2); const ox = Math.floor(R() * 4) * 3; const u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, (u.getX(i) + ox + len / 2) / 12, u.getY(i) / 12); if (axis) g.rotateY(PI / 2);
    const k = 'facm' + kind; const mt = FM[k] || (FM[k] = G.lowEnd ? new THREE.MeshLambertMaterial({ map: facadeTex(kind) }) : new THREE.MeshStandardMaterial({ map: facadeTex(kind), roughness: 0.95, envMapIntensity: 0.6 })); const side0 = FM.facEdge || (FM.facEdge = G.M('concrete', { color: 0xa59d92 })); const m = new THREE.Mesh(g, [mt, side0]); m.castShadow = m.receiveShadow = true; return m; };

  // ---------- rubble pile: broken slabs, bricks, beams, bent rebar ----------
  G.rubble = function (r, opt = {}) { const g = new THREE.Group(), A = [], B = [], C = [], D = []; const n = Math.round((G.lowEnd ? 16 : 34) * r / 2);
    for (let i = 0; i < n; i++) { const a = R() * 6.28, d = Math.sqrt(R()) * r, h = Math.max(0, (1 - d / r)) * r * 0.32, s = (0.16 + R() * R() * 0.75); const q = G.boxGeo(s * (0.7 + R()), s * (0.22 + R() * 0.4), s * (0.6 + R() * 0.8), 1.2); const p = q.attributes.position; const cr = {}; for (let v = 0; v < p.count; v++) { const key = [p.getX(v) > 0, p.getY(v) > 0, p.getZ(v) > 0].join(); const e = cr[key] || (cr[key] = [1 - R() * 0.35, 1 - R() * 0.3, 1 - R() * 0.35]); p.setXYZ(v, p.getX(v) * e[0], p.getY(v) * e[1], p.getZ(v) * e[2]); } const f = q.toNonIndexed(); f.computeVertexNormals(); f.rotateX((R() - 0.5) * 1.1); f.rotateY(R() * 6); f.rotateZ((R() - 0.5) * 0.9); f.translate(Math.cos(a) * d, h + s * 0.08, Math.sin(a) * d); (R() < 0.3 ? B : A).push(f); }
    for (let i = 0; i < 3; i++) { const a = R() * 6.28, L = r * (0.7 + R() * 0.6); const b = G.boxGeo(0.12, 0.12, L, 0.8); b.rotateX(-0.12 - R() * 0.4); b.rotateY(a); b.translate((R() - 0.5) * r, r * 0.16, (R() - 0.5) * r); C.push(b); }
    for (let i = 0; i < 4; i++) { const x = (R() - 0.5) * r, z = (R() - 0.5) * r; const q = [[x, 0.05, z]]; for (let k = 1; k < 4; k++) q.push([x + (R() - 0.5) * 0.5 * k, 0.05 + k * (0.18 + R() * 0.12), z + (R() - 0.5) * 0.5 * k]); D.push(wire(q, 0.012)); }
    finish(g, [[merge(A), G.M('concrete', { color: opt.c || 0xa8a298 })], ...(B.length ? [[merge(B), G.M('brick')]] : []), [merge(C), G.M('wood', { color: 0x8a7a68 })], [merge(D), G.M('rust')]]); return g; };

  // ---------- armoured vehicle ----------
  G.apc = function (sd) {
    const g = new THREE.Group(), by = {}, put = (m, ...a) => (by[m] || (by[m] = [])).push(...a); const S = (pts, w, b = 0.04) => { const q = side(pts, w, b, 2); return uvMul(q, 0.16); };
    put('hull', S([[3.45, 1.0], [3.5, 1.9], [3.2, 2.3], [-1.9, 2.3], [-3.0, 1.75], [-3.95, 1.45], [-3.6, 0.95], [-3.0, 0.75], [3.0, 0.75]], 2.2), S([[3.4, 1.25], [3.3, 1.75], [-2.9, 1.65], [-3.5, 1.4], [-3.2, 1.25]], 2.75, 0.05));
    put('dark', S([[3.3, 1.12], [-3.2, 1.12], [-3.2, 1.25], [3.3, 1.25]], 2.72, 0.02)); for (const x of [-1, 1]) { for (let i = 0; i < 4; i++) put('dark', box(0.03, 0.32, 0.05, x * 1.39, 1.5, -1.5 + i * 1.3)); put('dark', box(0.34, 0.42, 1.7, x * 1.22, 1.98, 1.9), turn([[3.2, 0.09], [2.0, 0.09]], x * 1.42, 1.72, 10)); put('glass', box(0.24, 0.1, 0.03, x * 0.55, 1.93, -2.62, -0.45)); put('lamp', turn([[-3.62, 0.09], [-3.68, 0.1], [-3.7, 0.02]], x * 0.95, 1.62, 14)); put('dark', box(0.5, 0.05, 0.6, x * 0.62, 2.33, 2.5), box(0.5, 0.05, 0.5, x * 0.55, 2.33, -1.75)); }
    for (let i = 0; i < 5; i++) put('dark', box(1.4, 0.03, 0.06, 0, 2.33, 1.0 + i * 0.14)); put('dark', box(1.9, 0.5, 0.06, 0, 1.42, -3.78, -0.5)); put('hull', wire([[-1.2, 1.35, 3.55], [-0.4, 1.35, 3.62], [0.4, 1.35, 3.62], [1.2, 1.35, 3.55]], 0.03));
    const col = sd === 'ua' ? 0x7c8260 : 0x6f7a50; const HM = (c, r, m) => new THREE.MeshStandardMaterial({ color: c, map: grunge(), roughness: r, metalness: m }); const mm = { hull: HM(col, 0.78, 0.1), dark: HM(0x3a3c36, 0.7, 0.2), glass: vmat('glass'), lamp: vmat('bright') };
    for (const k in by) { const o = new THREE.Mesh(merge(by[k]), mm[k]); o.castShadow = o.receiveShadow = true; g.add(o); }
    const tl = []; tl.push(new THREE.TorusGeometry(0.42, 0.16, 10, 26).rotateY(PI / 2), new THREE.CylinderGeometry(0.46, 0.46, 0.3, 26).rotateZ(PI / 2)); for (let i = 0; i < 22; i++) { const a = i / 22 * PI * 2; const b = box(0.32, 0.05, 0.06, 0, 0, 0); b.translate(0, 0.565, 0); b.rotateX(a); tl.push(b); } const tyre = merge(tl), hub = merge([new THREE.CylinderGeometry(0.24, 0.27, 0.36, 18).rotateZ(PI / 2), new THREE.CylinderGeometry(0.1, 0.1, 0.42, 12).rotateZ(PI / 2)]);
    const wheels = []; for (const z of [-2.5, -1.05, 1.05, 2.5]) for (const x of [-1.2, 1.2]) { const w = new THREE.Group(); const a = new THREE.Mesh(tyre, HM(0x26261f, 0.95, 0)), b = new THREE.Mesh(hub, mm.hull); a.castShadow = true; w.add(a, b); w.position.set(x, 0.6, z); g.add(w); wheels.push(w); }
    const tur = new THREE.Group(); tur.position.set(0, 2.3, -0.6); g.add(tur); const th = [S([[0.95, 0.0], [0.75, 0.55], [-0.5, 0.55], [-1.05, 0.3], [-1.05, 0.0]], 1.35)], td = [turn([[-0.9, 0.12], [-1.2, 0.1], [-1.25, 0.055], [-2.75, 0.042], [-2.78, 0.062], [-2.98, 0.062], [-3.0, 0.03]], 0, 0.32, 14), turn([[-0.9, 0.05], [-1.55, 0.03]], 0.28, 0.3, 10), box(0.4, 0.05, 0.45, -0.25, 0.58, 0.2), box(0.26, 0.2, 0.3, 0.4, 0.66, -0.25)]; for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const c = new THREE.CylinderGeometry(0.05, 0.05, 0.28, 10); c.rotateX(-0.9); c.translate(s * (0.72 + i * 0.02), 0.32, -0.1 + i * 0.16); td.push(c); }
    td.push(wire([[-0.4, 0.55, 0.6], [-0.42, 1.4, 0.65], [-0.46, 2.3, 0.75]], 0.008)); for (const [a, m] of [[th, mm.hull], [td, mm.dark]]) { const o = new THREE.Mesh(merge(a), m); o.castShadow = o.receiveShadow = true; tur.add(o); }
    g.userData = { tur, wheels, gun: tur.children[1] }; return g;
  };
  // burnt-out hull: the vehicle collapsed into one mesh
  let WR = null; G.wreck = function () { if (!WR) { const v = G.apc('ru'); v.userData.tur.rotation.set(0.06, 0.7, 0.1); v.userData.wheels.forEach((w, i) => { w.position.y -= 0.12; w.rotation.z = (i % 3 - 1) * 0.12; }); v.updateMatrixWorld(true); const l = []; v.traverse(o => { if (o.isMesh) l.push((o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone()).applyMatrix4(o.matrixWorld)); }); WR = uvMul(merge(l), 1); }
    const m = new THREE.Mesh(WR, G.M('rust', { color: 0xb8a596 })); m.castShadow = m.receiveShadow = true; m.scale.setScalar(0.86); return m; };
  // ---------- leafy tree ----------
  function clumpTex() { if (FT.clump) return FT.clump; const c = document.createElement('canvas'); c.width = c.height = 512; const x = c.getContext('2d'); x.lineCap = 'round'; for (let i = 0; i < 26; i++) { x.strokeStyle = '#4f4434'; x.lineWidth = 2 + R() * 3; x.beginPath(); x.moveTo(256, 300); x.lineTo(256 + (R() - 0.5) * 420, 256 + (R() - 0.5) * 420); x.stroke(); }
    for (let i = 0; i < 1500; i++) { const a = R() * 6.28, d = Math.pow(R(), 0.62) * 232 * (0.82 + 0.18 * Math.sin(a * 5 + 1)), px = 256 + Math.cos(a) * d, py = 256 + Math.sin(a) * d, w = 7 + R() * 9, sh = 0.62 + 0.5 * (1 - py / 512) + (R() - 0.5) * 0.25, v = 118 * sh; const t = R(); x.fillStyle = t < 0.16 ? `rgb(${v * 1.45 | 0},${v * 1.12 | 0},${v * 0.42 | 0})` : `rgb(${v * 0.86 | 0},${v * 1.0 | 0},${v * 0.5 | 0})`; x.save(); x.translate(px, py); x.rotate(R() * 6); x.beginPath(); x.ellipse(0, 0, w, w * 0.52, 0, 0, 7); x.fill(); x.restore(); } return (FT.clump = tex(c)); }
  function oakVar(i) { const k = 'oak' + i; if (VAR[k]) return VAR[k]; const tr = [], cs = [], H = [6.4, 7.6, 5.4][i], lo = G.lowEnd; const tips = []; const grow = (a, v0, len, r, d) => { let p = a, v = v0.clone(); const n = d ? 3 : 4; for (let s = 0; s < n; s++) { v.x += (R() - 0.5) * 0.3; v.z += (R() - 0.5) * 0.3; v.normalize(); const q = [p[0] + v.x * len / n, p[1] + v.y * len / n, p[2] + v.z * len / n], r0 = r * (1 - s / n * 0.6), r1 = r * (1 - (s + 1) / n * 0.6); tr.push(rod(p, q, r0, r1, d ? 5 : 9)); if (d < 2 && s >= (d ? 1 : 1)) for (let c = 0; c < (d ? 1 : 2); c++) { const a2 = R() * 6.28; grow(q, new V3(Math.cos(a2), 0.5 + R() * 0.45, Math.sin(a2)).normalize(), len * 0.5 * (0.75 + R() * 0.5), r1 * 0.55, d + 1); } p = q; if (d) tips.push(q); } tips.push(p); }; grow([0, 0, 0], new V3(0, 1, 0), H * 0.72, 0.24, 0);
    const cen = new V3(0, H * 0.62, 0); const use = tips.filter(() => R() < (lo ? 0.55 : 1)); for (const t of use) for (let c = 0; c < (lo ? 2 : 3); c++) { const w = 1.9 + R() * 1.2, q = new THREE.PlaneGeometry(w, w); q.rotateX((R() - 0.5) * 1.5); q.rotateY(R() * 6.28); q.rotateZ((R() - 0.5) * 0.8); q.translate(t[0] + (R() - 0.5) * 0.9, Math.max(H * 0.3, t[1] + (R() - 0.3) * 0.7), t[2] + (R() - 0.5) * 0.9); const nn = q.attributes.normal, qp = q.attributes.position; for (let m = 0; m < nn.count; m++) { const e = new V3(qp.getX(m), qp.getY(m), qp.getZ(m)).sub(cen); e.y += 0.8; e.normalize(); nn.setXYZ(m, e.x, e.y, e.z); } cs.push(q); }
    for (let c = 0; c < (lo ? 12 : 26); c++) { const a = R() * 6.28, y = (R() - 0.35) * 1.5, rr = Math.sqrt(Math.max(0, 1 - (y * 0.65) ** 2)) * (1.2 + R() * 0.9), w = 1.8 + R(); const q = new THREE.PlaneGeometry(w, w); q.rotateX((R() - 0.5) * 1.6); q.rotateY(R() * 6.28); q.translate(Math.cos(a) * rr, H * 0.7 + y, Math.sin(a) * rr); const nn = q.attributes.normal, qp = q.attributes.position; for (let m = 0; m < nn.count; m++) { const e = new V3(qp.getX(m), qp.getY(m), qp.getZ(m)).sub(cen); e.y += 0.8; e.normalize(); nn.setXYZ(m, e.x, e.y, e.z); } cs.push(q); }
    return (VAR[k] = { t: merge(tr), c: merge(cs) }); }
  G.oak = function (s) { const v = oakVar(R() * 3 | 0), g = new THREE.Group(); finish(g, [[v.t, G.M('bark', { color: 0xc0b4a4 })], [v.c, fmat('oak', clumpTex(), 0.1, 7)]]); const k = s * (0.85 + R() * 0.4); g.scale.set(k, k * (0.9 + R() * 0.2), k); g.rotation.y = R() * 6; return g; };

  // ---------- sky with sun and cumulus (day) ----------
  G.daySky = function (sun, o) { const m = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, fog: false, uniforms: { sun: { value: sun.clone().normalize() }, zen: { value: new THREE.Color(o.zen) }, hor: { value: new THREE.Color(o.hor) }, sc: { value: new THREE.Color(o.sc) }, cov: { value: o.cov }, t: WIND },
      vertexShader: 'varying vec3 v; void main(){ v = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.); }',
      fragmentShader: `uniform vec3 sun, zen, hor, sc; uniform float cov, t; varying vec3 v;
        float h(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
        float n(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
        float fb(vec2 p){ float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * n(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
        void main(){ vec3 d = normalize(v); float y = max(d.y, 0.); vec3 c = mix(hor, zen, pow(smoothstep(0., .75, y), .55)); float sd = max(dot(d, sun), 0.);
          c += sc * (pow(sd, 6.) * .16 + pow(sd, 48.) * .22); vec2 q = d.xz / (y + .16) * 1.05 + vec2(t * .004, t * .0015); float f = fb(q * 1.25); float cl = smoothstep(cov, cov + .2, f) * smoothstep(.015, .16, y); float lit = clamp((f - fb(q * 1.25 + sun.xz * .16)) * 3.2 + .62, 0., 1.);
          vec3 cc = mix(hor * .74, vec3(1.0, .985, .955) * 1.12, lit); c = mix(c, cc, cl * .93); c += sc * smoothstep(.9994, .9998, sd) * 9. * (1. - cl * .8); gl_FragColor = vec4(c, 1.);
          #include <colorspace_fragment>
        }` }); const mesh = new THREE.Mesh(new THREE.SphereGeometry(380, 48, 24), m); mesh.renderOrder = -1; return mesh; };

  // ---------- ground: two textures blended by large noise, no visible tiling ----------
  G.groundMat = function (a, b, bias) { const lo = G.lowEnd, T = G.T; const m = lo ? new THREE.MeshLambertMaterial({ map: T[a], vertexColors: true }) : new THREE.MeshStandardMaterial({ map: T[a], vertexColors: true, roughness: 0.96, normalMap: T[a + 'N'] || null, normalScale: new THREE.Vector2(0.9, 0.9), envMapIntensity: 0.5 });
    m.onBeforeCompile = s => { s.uniforms.mapB = { value: T[b] }; s.uniforms.gB = { value: bias }; s.vertexShader = 'varying vec3 gP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\n gP = position;'); s.fragmentShader = `varying vec3 gP; uniform sampler2D mapB; uniform float gB;
        float gh(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); } float gn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(gh(i), gh(i + vec2(1, 0)), f.x), mix(gh(i + vec2(0, 1)), gh(i + vec2(1, 1)), f.x), f.y); }\n` + s.fragmentShader.replace('#include <map_fragment>', `
        vec2 rU = mat2(.8, -.6, .6, .8) * vMapUv * .37; vec4 a1 = texture2D(map, vMapUv), a2 = texture2D(map, rU); float k1 = gn(gP.xz * .23); vec4 ga = mix(a1, a2, smoothstep(.3, .7, k1));
        vec4 b1 = texture2D(mapB, vMapUv * .8), b2 = texture2D(mapB, rU * 1.3); vec4 gb = mix(b1, b2, k1); float k = gn(gP.xz * .06 + 3.) * .55 + gn(gP.xz * .21) * .3 + gn(gP.xz * .9) * .15; float la = dot(ga.rgb, vec3(.33)); k = smoothstep(gB, gB + .16, k + (la - .35) * .25);
        diffuseColor *= mix(ga, gb, k); diffuseColor.rgb *= .84 + .32 * gn(gP.xz * .035 + 9.);`); }; m.customProgramCacheKey = () => 'gnd' + a + b + bias + lo; return m; };

  // ---------- hills and far forest around the playable area ----------
  G.horizon = function (kind) { const g = new THREE.Group(), seg = G.lowEnd ? 72 : 120, rings = [80, 88, 104, 130, 170, 225, 300]; const hs = a => 0.5 + 0.5 * Math.sin(a * 3 + 1.3) * Math.cos(a * 5 + 0.4); const H = (r, a) => { const k = Math.max(0, (r - 82) / 218); return k <= 0 ? (r > 81 ? 0 : -0.3) : 1.2 + k * (9 + 26 * hs(a) + 5 * Math.sin(a * 17)); }; const pos = [], uv = [], col = [], ix = []; const sq = a => 1 / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a)));
    rings.forEach((r, j) => { for (let i = 0; i <= seg; i++) { const a = i / seg * PI * 2, f = 1 + (sq(a) - 1) * Math.max(0, 1 - j / 5), x = Math.cos(a) * r * f, z = Math.sin(a) * r * f; pos.push(x, j === 0 ? -0.2 : H(r, a), z); uv.push(x / 4, z / 4); const n = 0.72 + 0.25 * R(); col.push(n, n, n * 0.94); } }); for (let j = 0; j < rings.length - 1; j++) for (let i = 0; i < seg; i++) { const p = j * (seg + 1) + i, q = p + seg + 1; ix.push(p, p + 1, q, p + 1, q + 1, q); }
    const m = new THREE.BufferGeometry(); m.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); m.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); m.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); m.setIndex(ix); m.computeVertexNormals(); if (m.attributes.normal.getY(seg * 3) < 0) { for (let i = 0; i < ix.length; i += 3) { const t = ix[i]; ix[i] = ix[i + 1]; ix[i + 1] = t; } m.setIndex(ix); m.computeVertexNormals(); }
    const tk = kind === 'snow' ? 'snow' : 'grass'; const me = new THREE.Mesh(m, G.M(tk, { vertexColors: true })); me.receiveShadow = false; g.add(me);
    const snow = kind === 'snow', n = G.lowEnd ? 200 : 400, v = [pineVar(0), pineVar(1)], mt = fmat('pine' + snow, boughTex(snow), 0.12, 8), m4 = new THREE.Matrix4(), qt = new THREE.Quaternion(), up = new V3(0, 1, 0); for (let k = 0; k < 2; k++) { const a1 = new THREE.InstancedMesh(v[k].c, mt, n >> 1), a2 = new THREE.InstancedMesh(v[k].t, G.M('bark'), n >> 1); for (let i = 0; i < n >> 1; i++) { const r = 86 + Math.pow(R(), 0.8) * 105, a = R() * 6.28, f = 1 + (sq(a) - 1) * Math.max(0, 1 - (r - 80) / 90), s = 0.9 + R() * 0.7; qt.setFromAxisAngle(up, R() * 6); m4.compose(new V3(Math.cos(a) * r * f, H(r, a) - 0.5, Math.sin(a) * r * f), qt, new V3(s, s * (0.9 + R() * 0.3), s)); a1.setMatrixAt(i, m4); a2.setMatrixAt(i, m4); } a1.frustumCulled = a2.frustumCulled = false; g.add(a1, a2); } return g; };

  // ---------- window unit: recessed glass, frame, sill, optional shutters ----------
  const WG = {}; G.windowUnit = function (broken) { const k = broken ? 'b' : 'a'; if (!WG[k]) { const W = 0.98, H = 1.12, fr = [], gl = [], sl = []; const F = (w, h, x, y) => fr.push(box(w, h, 0.07, x, y, 0.02)); F(W + 0.12, 0.08, 0, H / 2); F(W + 0.12, 0.08, 0, -H / 2); F(0.08, H, -W / 2, 0); F(0.08, H, W / 2, 0); if (!broken) { F(0.05, H, 0.0, 0); F(W, 0.045, 0, H * 0.2); } sl.push(box(W + 0.28, 0.07, 0.2, 0, -H / 2 - 0.07, 0.06), box(W + 0.2, 0.09, 0.09, 0, H / 2 + 0.09, 0.03)); gl.push(box(W, H, 0.02, 0, 0, -0.01)); WG[k] = [merge(fr), merge(sl), merge(gl)]; }
    const g = new THREE.Group(); const gm = FM['wg' + k] || (FM['wg' + k] = G.lowEnd ? new THREE.MeshLambertMaterial({ color: broken ? 0x0b0c0e : 0x2a3640 }) : new THREE.MeshStandardMaterial({ color: broken ? 0x08090b : 0x1a242c, roughness: broken ? 0.9 : 0.06, metalness: broken ? 0 : 0.35, envMapIntensity: 1.5 })); const ms = [G.M('wood', { color: 0xf2efe6 }), G.M('concrete', { color: 0xcfc8bc }), gm]; WG[k].forEach((q, i) => { const o = new THREE.Mesh(q, ms[i]); o.castShadow = i < 2; o.receiveShadow = true; g.add(o); }); return g; };
  G.doorUnit = function () { const g = new THREE.Group(), f = merge([box(0.1, 2.15, 0.2, -0.6, 1.07, 0), box(0.1, 2.15, 0.2, 0.6, 1.07, 0), box(1.3, 0.1, 0.2, 0, 2.15, 0)]), d = merge([box(1.06, 2.05, 0.05, -0.5, 1.05, -0.46, 0, 0, 0), box(0.4, 0.7, 0.07, -0.5, 1.5, -0.46), box(0.4, 0.55, 0.07, -0.5, 0.6, -0.46)]); d.translate(0.5, 0, 0.46); d.rotateY(-1.15); d.translate(-0.55, 0, 0); for (const [q, c] of [[f, 0xe6dfd0], [d, 0x7a8a7c]]) { const o = new THREE.Mesh(q, G.M('wood', { color: c })); o.castShadow = o.receiveShadow = true; g.add(o); } return g; };
  // ---------- photoscanned props and guns (Poly Haven, CC0) ----------
  G.REAL = {}; G.PROP = {};
  function bake(node, names) { const by = new Map(); node.updateMatrixWorld(true); node.traverse(o => { if (!o.isMesh || (names && !names.some(n => o.name === n || (o.parent && o.parent.name === n)))) return; const q = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone(); const c = new THREE.BufferGeometry(); for (const k of ['position', 'normal', 'uv']) { const a = q.attributes[k]; if (!a) continue; const n = a.itemSize, f = new Float32Array(a.count * n); for (let i = 0; i < a.count; i++) for (let j = 0; j < n; j++) f[i * n + j] = a.getComponent(i, j); c.setAttribute(k, new THREE.BufferAttribute(f, n)); } c.applyMatrix4(o.matrixWorld); if (!by.has(o.material)) by.set(o.material, []); by.get(o.material).push(c); }); return [...by].map(([m, l]) => [merge(l), m]); }
  G.loadReal = function (base) { const L = new THREE.GLTFLoader(), lo = G.lowEnd, sfx = lo ? '_s' : ''; const ok = n => L.loadAsync(base + n + sfx + '.glb').catch(() => null);
    return Promise.all([ok('props'), ok('guns')]).then(([p, q]) => {
      if (p) for (const n of [...p.scene.children]) { const parts = bake(n).map(([geo, m]) => { let mt = m; if (lo) mt = new THREE.MeshLambertMaterial({ map: m.map, color: m.color, transparent: m.transparent, opacity: m.opacity }); else { m.envMapIntensity = 0.75; if (m.map) m.map.anisotropy = 4; } return [geo, mt]; }); G.PROP[n.name] = parts; }
      if (q) { const get = n => q.scene.children.find(c => c.name === n);
        const mk = (parts, fit) => { const M4 = new THREE.Matrix4(); fit(M4, parts); parts.forEach(([geo, m]) => { geo.applyMatrix4(M4); if (m.map) m.map.anisotropy = 8; m.envMapIntensity = 1.1; }); return () => { const g = new THREE.Group(); parts.forEach(([geo, m]) => { const o = new THREE.Mesh(geo, m); o.receiveShadow = true; g.add(o); }); return g; }; };
        const r = get('bolt_action_rifle_7_62'), s = get('service_pistol'); const turnY = new THREE.Matrix4().makeRotationY(PI / 2);
        if (r) { const all = []; r.traverse(o => { if (o.isMesh && !/bullet/.test(o.name)) all.push(o.name); }); G.REAL.sr338 = { make: mk(bake(r, all), M4 => { M4.makeTranslation(0, -0.036, -0.28).multiply(turnY); }), U: { hr: [0.002, -0.042, 0.075], hl: [0, 0.0, -0.27], hw: 0.021, muzzle: -0.89, sight: 0.062 } }; }
        if (s) { const parts = bake(s, ['service_pistol_pistol_a', 'service_pistol_slide_a', 'service_pistol_hammer_a', 'service_pistol_trigger_a']); G.REAL.pm9 = { make: mk(parts, (M4, ps) => { const b = new THREE.Box3(); ps.forEach(([geo]) => { geo.computeBoundingBox(); b.union(geo.boundingBox); }); M4.makeTranslation(-(b.min.z + b.max.z) / 2, 0.056 - b.max.y, b.max.x - 0.19).multiply(turnY); }), U: { hr: [0.0, -0.038, 0.0], hl: [-0.012, -0.043, -0.012], hw: 0.016, muzzle: -0.2, sight: 0.056, short: 1 } }; } }
    }); };
  // props are queued, then drawn instanced
  let Q = {}; G.propReset = () => { Q = {}; }; G.propAdd = (n, x, y, z, ry = 0, s = 1, rx = 0, rz = 0) => { if (!G.PROP[n]) return false; (Q[n] || (Q[n] = [])).push(new THREE.Matrix4().compose(new V3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(rx, ry, rz, 'YXZ')), typeof s === 'number' ? new V3(s, s, s) : new V3(...s))); return true; };
  G.propFlush = parent => { for (const n in Q) for (const [geo, m] of G.PROP[n]) { const im = new THREE.InstancedMesh(geo, m, Q[n].length); Q[n].forEach((q, i) => im.setMatrixAt(i, q)); im.castShadow = !m.transparent; im.receiveShadow = true; im.frustumCulled = false; parent.add(im); } Q = {}; };
  G.propMesh = (n, s = 1) => { const p = G.PROP[n]; if (!p) return null; const g = new THREE.Group(); for (const [geo, m] of p) { const o = new THREE.Mesh(geo, m); o.castShadow = true; g.add(o); } g.scale.setScalar(s); return g; };
  G.merge2 = merge; G.wire2 = wire;
})();

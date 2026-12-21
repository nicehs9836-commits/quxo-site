// NEON OUTLAWS · rendering: tile textures, buildings, lights, minimap
'use strict';
const TEX = {};
// ---------- painted art (loaded after start; procedural art is the fallback) ----------
const ART = {}; let artReady = false;
const ART_FILES = ['t_v0', 't_v1', 't_h0', 't_h1', 't_inter', 't_walk', 't_park', 't_water', 't_lot', 't_sand', 'r_shop', 'r_pad', 'r_tank', 'r_neon', 'r_build', 'fountain', 'tree',
  'hero0', 'hero1', 'hero2', 'hero3', 'ped_biz', 'ped_hood', 'ped_courier', 'ped_cop', 'i_cash', 'i_wrench', 'i_nitro', 'i_star', 'i_box', 'i_toolbox', 'i_repair', 'i_smoke', 'i_bribe', 'i_bat', 'i_baton', 'i_spray', ...Object.keys(MODELS).filter(k => !MODELS[k].art).map(k => 'car_' + k)];
function loadArt(done) {
  let left = ART_FILES.length, bad = 0;
  for (const n of ART_FILES) {
    const im = new Image(); im.decoding = 'async';
    im.onload = () => { ART[n] = im; if (--left === 0) fin(); };
    im.onerror = () => { bad++; if (--left === 0) fin(); };
    im.src = 'art/' + n + '.webp?v=1';
  }
  function fin() { if (!ART.t_v0 || !ART.hero0) return; artReady = true; buildArtTextures(); carCache.clear(); done && done(); }
}
function spanTex(img, k, mirror, tint) { // texture covering k×k tiles (2k×2k when mirrored, to hide seams)
  const P = T * 2, n = mirror ? 2 * k : k, cv = mk(P * n, P * n), c = cv.getContext('2d');
  for (let j = 0; j < (mirror ? 2 : 1); j++) for (let i = 0; i < (mirror ? 2 : 1); i++) {
    c.save(); c.translate(i * P * k + (i ? P * k : 0), j * P * k + (j ? P * k : 0)); c.scale(i ? -1 : 1, j ? -1 : 1); c.drawImage(img, 0, 0, P * k, P * k); c.restore();
  }
  if (tint) { c.fillStyle = tint; c.fillRect(0, 0, cv.width, cv.height); }
  return { cv, kx: n, ky: n };
}
function buildArtTextures() {
  const P = T * 2;
  const strip = (img, vert) => { const cv = mk(vert ? P : P * 3, vert ? P * 3 : P); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); return { cv, kx: vert ? 1 : 3, ky: vert ? 3 : 1 }; };
  TEX.v0 = strip(ART.t_v0, 1); TEX.v1 = strip(ART.t_v1, 1); TEX.h0 = strip(ART.t_h0, 0); TEX.h1 = strip(ART.t_h1, 0);
  TEX.inter = { cv: (() => { const cv = mk(P * 2, P * 2); cv.getContext('2d').drawImage(ART.t_inter, 0, 0, P * 2, P * 2); return cv; })(), kx: 2, ky: 2 };
  const zebra = (base, vert, edgeAt) => { const cv = mk(P, P), c = cv.getContext('2d'); c.drawImage(base.cv, 0, 0, P, P, 0, 0, P, P); c.scale(2, 2);
    c.fillStyle = 'rgba(240,240,250,.82)'; for (let k = 6; k < T; k += 12) vert ? c.fillRect(k, 8, 6, T - 16) : c.fillRect(8, k, T - 16, 6); return cv; };
  TEX.zv0 = zebra(TEX.v0, true); TEX.zv1 = zebra(TEX.v1, true); TEX.zh0 = zebra(TEX.h0, false); TEX.zh1 = zebra(TEX.h1, false);
  TEX.bridge = TEX.inter;
  TEX.walk = spanTex(ART.t_walk, 2, false);
  TEX.plaza = spanTex(ART.t_walk, 3, false, 'rgba(90,40,120,.18)');
  TEX.park = spanTex(ART.t_park, 3, true);
  TEX.grass = spanTex(ART.t_park, 3, true, 'rgba(0,10,0,.25)');
  TEX.lot = spanTex(ART.t_lot, 3, false);
  TEX.sand = spanTex(ART.t_sand, 3, true);
  TEX.water = spanTex(ART.t_water, 3, true);
  TEX.ocean = spanTex(ART.t_water, 3, true, 'rgba(0,20,60,.35)');
}
function tileTex(c, n, x, y, px, py) {
  const t = TEX[n]; if (!t) return;
  if (t.kx) { const sw = t.cv.width / t.kx, sh = t.cv.height / t.ky; c.drawImage(t.cv, (x % t.kx) * sw, (y % t.ky) * sh, sw, sh, px, py, T + .5, T + .5); }
  else c.drawImage(t, px, py, T + .5, T + .5);
}
function mk(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function noiseFill(c, w, h, base, amt, n) {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) { const v = Math.random(); c.fillStyle = v < .5 ? `rgba(0,0,0,${amt * Math.random()})` : `rgba(255,255,255,${amt * .6 * Math.random()})`; c.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 2, 1 + Math.random() * 2); }
}
function buildTextures() {
  const Z = 2, P = T * Z;
  const tex = (name, fn) => { const cv = mk(P, P), c = cv.getContext('2d'); c.scale(Z, Z); fn(c); TEX[name] = cv; };
  const asphalt = c => { noiseFill(c, T, T, '#1c1e26', .35, 260); };
  const dash = (c, x0, y0, x1, y1) => { c.strokeStyle = 'rgba(255,214,90,.85)'; c.lineWidth = 2; c.setLineDash([10, 10]); c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); c.setLineDash([]); };
  const edge = (c, x0, y0, x1, y1) => { c.strokeStyle = 'rgba(235,240,255,.55)'; c.lineWidth = 2; c.beginPath(); c.moveTo(x0, y0); c.lineTo(x1, y1); c.stroke(); };
  tex('inter', c => asphalt(c));
  tex('v0', c => { asphalt(c); dash(c, T - 1, 0, T - 1, T); edge(c, 3, 0, 3, T); });
  tex('v1', c => { asphalt(c); dash(c, 1, 0, 1, T); edge(c, T - 3, 0, T - 3, T); });
  tex('h0', c => { asphalt(c); dash(c, 0, T - 1, T, T - 1); edge(c, 0, 3, T, 3); });
  tex('h1', c => { asphalt(c); dash(c, 0, 1, T, 1); edge(c, 0, T - 3, T, T - 3); });
  const zebra = (c, vert) => { c.fillStyle = 'rgba(240,240,250,.78)'; for (let k = 6; k < T; k += 12) vert ? c.fillRect(k, 8, 6, T - 16) : c.fillRect(8, k, T - 16, 6); };
  tex('zv0', c => { asphalt(c); zebra(c, true); edge(c, 3, 0, 3, T); });
  tex('zv1', c => { asphalt(c); zebra(c, true); edge(c, T - 3, 0, T - 3, T); });
  tex('zh0', c => { asphalt(c); zebra(c, false); edge(c, 0, 3, T, 3); });
  tex('zh1', c => { asphalt(c); zebra(c, false); edge(c, 0, T - 3, T, T - 3); });
  tex('walk', c => { noiseFill(c, T, T, '#3d3f4c', .25, 120); c.strokeStyle = 'rgba(0,0,0,.28)'; c.lineWidth = 1; for (let k = 0; k <= T; k += 16) { c.beginPath(); c.moveTo(k, 0); c.lineTo(k, T); c.moveTo(0, k); c.lineTo(T, k); c.stroke(); } });
  tex('grass', c => { noiseFill(c, T, T, '#1f3a28', .35, 220); });
  tex('park', c => { noiseFill(c, T, T, '#24462d', .35, 240); c.fillStyle = 'rgba(120,200,120,.12)'; for (let i = 0; i < 6; i++) c.fillRect(Math.random() * T, Math.random() * T, 3, 3); });
  tex('lot', c => { noiseFill(c, T, T, '#25262e', .3, 160); c.strokeStyle = 'rgba(240,240,255,.6)'; c.lineWidth = 2; c.beginPath(); c.moveTo(2, 0); c.lineTo(2, T * .55); c.moveTo(2, T); c.lineTo(2, T * .45 + T * .1); c.stroke(); });
  tex('plaza', c => { noiseFill(c, T, T, '#4a4452', .2, 120); c.strokeStyle = 'rgba(255,255,255,.08)'; c.lineWidth = 1; for (let k = 0; k <= T; k += 32) { c.beginPath(); c.moveTo(k, 0); c.lineTo(k, T); c.moveTo(0, k); c.lineTo(T, k); c.stroke(); } });
  tex('sand', c => { noiseFill(c, T, T, '#a8875a', .25, 240); });
  tex('bridge', c => { asphalt(c); });
}

const tileName = (x, y, t) => {
  if (t === TL.ROAD || t === TL.BRIDGE) {
    const rx = isRoadX(x), ry = isRoadY(y);
    if (rx && ry) return 'inter';
    if (rx) { const nearI = isRoadY(y - 1) || isRoadY(y + 1); return (nearI ? 'zv' : 'v') + (x % S); }
    const nearI = isRoadX(x - 1) || isRoadX(x + 1); return (nearI ? 'zh' : 'h') + (y % S);
  }
  return { [TL.WALK]: 'walk', [TL.GRASS]: 'grass', [TL.PARK]: 'park', [TL.LOT]: 'lot', [TL.PLAZA]: 'plaza', [TL.SAND]: 'sand', [TL.BLD]: 'walk' }[t];
};

function drawGround(c, x0, y0, x1, y1, time) {
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const t = at(x, y), px = x * T, py = y * T;
    if ((t === TL.WATER || t === TL.OCEAN) && artReady) {
      tileTex(c, t === TL.OCEAN ? 'ocean' : 'water', x, y, px, py);
      const k = (time * 18 + x * 37 + y * 23) % T;
      c.fillStyle = 'rgba(160,230,255,.10)'; c.fillRect(px + ((k * 1.7) % T), py + k, 18, 2);
      continue;
    }
    if (t === TL.WATER || t === TL.OCEAN) {
      c.fillStyle = t === TL.OCEAN ? '#0b2a4a' : '#0c3550'; c.fillRect(px, py, T + .5, T + .5);
      const k = (time * 18 + x * 37 + y * 23) % T;
      c.fillStyle = 'rgba(120,220,255,.12)'; c.fillRect(px + ((k * 1.7) % T), py + k, 18, 2); c.fillRect(px + ((k * 3.1 + 20) % T), py + ((k + 30) % T), 12, 2);
      continue;
    }
    if (t === TL.FENCE) {
      const o = fenceOrig.get(y * W + x), on = tileName(x, y, o === undefined ? TL.GRASS : o);
      if (on) tileTex(c, on, x, y, px, py);
      const vert = x === XF;
      c.fillStyle = '#15151c'; vert ? c.fillRect(px + T / 2 - 9, py, 18, T + .5) : c.fillRect(px, py + T / 2 - 9, T + .5, 18);
      c.fillStyle = '#ffd23b';
      for (let k = 0; k < T; k += 16) vert ? c.fillRect(px + T / 2 - 9, py + k, 18, 8) : c.fillRect(px + k, py + T / 2 - 9, 8, 18);
      c.fillStyle = (Math.floor(time * 2) + x + y) % 2 ? '#ff3b5c' : '#5a1020';
      c.beginPath(); c.arc(px + T / 2, py + T / 2, 4, 0, 7); c.fill();
      continue;
    }
    const n = tileName(x, y, t); if (n) tileTex(c, n, x, y, px, py);
    if (t === TL.BRIDGE) {
      const rx = isRoadX(x);
      c.fillStyle = '#8a8fa6';
      if (rx && !isRoadX(x - 1)) c.fillRect(px, py, 5, T + .5);
      if (rx && !isRoadX(x + 1)) c.fillRect(px + T - 5, py, 5, T + .5);
    }
    if (t === TL.WALK && !artReady) { // curbs
      c.fillStyle = '#5a5d6e';
      if (isRoad(at(x - 1, y))) c.fillRect(px, py, 3, T); if (isRoad(at(x + 1, y))) c.fillRect(px + T - 3, py, 3, T);
      if (isRoad(at(x, y - 1))) c.fillRect(px, py, T, 3); if (isRoad(at(x, y + 1))) c.fillRect(px, py + T - 3, T, 3);
    }
  }
}

function drawBuilding(c, b, cam, night, time) {
  const x = b.x * T, y = b.y * T, w = b.w * T, h = b.h * T;
  const hgt = 6 + b.height * 5;
  // shadow toward bottom-right
  c.fillStyle = 'rgba(0,0,0,.45)';
  c.beginPath(); c.moveTo(x + w, y + 4); c.lineTo(x + w + hgt, y + hgt + 4); c.lineTo(x + w + hgt, y + h + hgt); c.lineTo(x + hgt, y + h + hgt); c.lineTo(x, y + h); c.lineTo(x + w, y + h); c.closePath(); c.fill();
  // walls (fake 3D lip)
  c.fillStyle = shade(b.pal[0], -.35); c.fillRect(x, y + h - 6, w, 6);
  const roofImg = artReady && { shop: 'r_shop', ac: b.id % 3 || b.tag ? 'r_shop' : 'r_build', tank: 'r_tank', pad: 'r_pad', neon: 'r_neon', garden: 'garden' }[b.roof];
  if (roofImg) {
    const rx = x + 3, ry = y + 3, rw = w - 6, rh = h - 9;
    c.save(); c.beginPath(); c.rect(rx, ry, rw, rh); c.clip();
    if (roofImg === 'garden') { c.fillStyle = '#1a2a1e'; c.fillRect(rx, ry, rw, rh); const pt = TEX.park.cv; c.drawImage(pt, 0, 0, Math.min(pt.width, rw * 2), Math.min(pt.height, rh * 2), rx + 8, ry + 8, Math.min(pt.width / 2, rw - 16), Math.min(pt.height / 2, rh - 16)); }
    else {
      const im = ART[roofImg], s = Math.max(rw / im.width, rh / im.height);
      c.translate(rx + rw / 2, ry + rh / 2); if (b.id % 2 && roofImg !== 'r_pad') c.scale(-1, 1);
      c.drawImage(im, -im.width * s / 2, -im.height * s / 2, im.width * s, im.height * s);
    }
    c.restore();
    c.fillStyle = 'rgba(8,6,20,' + (.05 + (b.id % 4) * .06) + ')'; c.fillRect(rx, ry, rw, rh);
    c.strokeStyle = shade(b.pal[1], .1); c.lineWidth = 3; c.strokeRect(x + 4.5, y + 4.5, w - 9, h - 12);
  } else {
  // roof
  const g = c.createLinearGradient(x, y, x + w, y + h); g.addColorStop(0, b.pal[1]); g.addColorStop(1, b.pal[0]);
  c.fillStyle = g; c.fillRect(x + 3, y + 3, w - 6, h - 9);
  c.strokeStyle = shade(b.pal[1], .25); c.lineWidth = 3; c.strokeRect(x + 4.5, y + 4.5, w - 9, h - 12);
  // roof details
  const rs = (b.id * 9301 + 49297) % 233280 / 233280;
  if (b.roof === 'ac' || b.roof === 'tank') {
    for (let k = 0; k < Math.min(6, b.w * b.h / 3); k++) {
      const ax = x + 14 + ((rs * 997 + k * 53) % Math.max(10, w - 40)), ay = y + 14 + ((rs * 557 + k * 71) % Math.max(10, h - 44));
      if (b.roof === 'tank') { c.fillStyle = '#6b6f80'; c.beginPath(); c.arc(ax + 10, ay + 10, 10, 0, 7); c.fill(); c.fillStyle = '#8b90a3'; c.beginPath(); c.arc(ax + 8, ay + 8, 5, 0, 7); c.fill(); }
      else { c.fillStyle = '#7c8193'; c.fillRect(ax, ay, 20, 14); c.fillStyle = '#4b4f5e'; c.beginPath(); c.arc(ax + 10, ay + 7, 5, 0, 7); c.fill(); }
    }
  } else if (b.roof === 'pad' && w >= 2 * T && h >= 2 * T) {
    const cx = x + w / 2, cy = y + h / 2 - 3, r = Math.min(w, h) * .3;
    c.fillStyle = '#3a3f50'; c.beginPath(); c.arc(cx, cy, r, 0, 7); c.fill();
    c.strokeStyle = '#ffd23b'; c.lineWidth = 3; c.beginPath(); c.arc(cx, cy, r - 6, 0, 7); c.stroke();
    c.fillStyle = '#e8e8f0'; c.font = `bold ${r * .9}px system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('H', cx, cy + 1);
  } else if (b.roof === 'garden') {
    c.fillStyle = '#2b5a35'; c.fillRect(x + 12, y + 12, w - 24, h - 30);
    c.fillStyle = '#3f7d48'; for (let k = 0; k < 5; k++) { c.beginPath(); c.arc(x + 20 + ((k * 61 + rs * 300) % Math.max(10, w - 40)), y + 20 + ((k * 43 + rs * 200) % Math.max(10, h - 50)), 7, 0, 7); c.fill(); }
  }
  }
  // neon trim + sign
  const neon = b.pal[2], glow = night > .2;
  if (b.roof === 'neon' || b.sign || b.tag) {
    c.strokeStyle = neon; c.globalAlpha = glow ? .35 : .15; c.lineWidth = 8; c.strokeRect(x + 4.5, y + 4.5, w - 9, h - 12);
    c.globalAlpha = glow ? .95 : .5; c.lineWidth = 2; c.strokeRect(x + 4.5, y + 4.5, w - 9, h - 12); c.globalAlpha = 1;
  }
  if (b.tag === 'shop') { // big neon "NEON MART" sign across the roof
    const cx = x + w / 2, cy = y + h / 2 - 4, bw = w * .78, bh = h * .38, fl = night > .2 ? (Math.sin(time * 7) > -.95 ? 1 : .4) : .7;
    c.fillStyle = '#0a0612e6'; rr(c, cx - bw / 2, cy - bh / 2, bw, bh, 10); c.fill();
    c.save(); c.shadowColor = '#3bff9b'; c.shadowBlur = 18 * fl; c.strokeStyle = '#3bff9b'; c.lineWidth = 3; rr(c, cx - bw / 2 + 4, cy - bh / 2 + 4, bw - 8, bh - 8, 8); c.stroke();
    c.font = `900 ${bh * .36}px Impact,"Arial Black",system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle';
    c.shadowColor = '#ff4fb8'; c.shadowBlur = 22 * fl; c.fillStyle = fl > .5 ? '#ffd6f0' : '#ff4fb8'; c.fillText('NEON', cx - bw * .21, cy + 1);
    c.shadowColor = '#3bff9b'; c.fillStyle = fl > .5 ? '#d9ffe9' : '#3bff9b'; c.fillText('MART', cx + bw * .23, cy + 1); c.restore();
    if (artReady && ART.i_cash) { const s2 = bh * .55; c.drawImage(ART.i_box, x + 10, y + h - s2 - 12, s2, s2); c.drawImage(ART.i_nitro, x + w - s2 - 10, y + h - s2 - 12, s2, s2); }
  }
  if (b.tag) {
    const icon = { garage: '🔧', police: '🚓', safe: '🏠', station: '🏁', shop: '' }[b.tag];
    c.font = `${Math.min(w, h) * .38}px system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(icon, x + w / 2, y + h / 2 - 4);
  }
}

function drawTree(c, t) {
  if (artReady) { const s = t.r * 2.5; c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(t.x + 6, t.y + 8, t.r * .95, 0, 7); c.fill();
    c.save(); c.translate(t.x, t.y); c.rotate((t.x * 7 + t.y * 13) % 6.28); c.drawImage(ART.tree, -s / 2, -s / 2, s, s); c.restore(); return; }
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(t.x + 6, t.y + 8, t.r, 0, 7); c.fill();
  const g = c.createRadialGradient(t.x - t.r * .3, t.y - t.r * .3, 2, t.x, t.y, t.r);
  g.addColorStop(0, '#4f9a5a'); g.addColorStop(1, '#1d4a26');
  c.fillStyle = g; c.beginPath(); c.arc(t.x, t.y, t.r, 0, 7); c.fill();
}
function drawFountain(c, f, time) {
  if (artReady) { const s = f.r * 2.85; c.drawImage(ART.fountain, f.x - s / 2, f.y - s / 2, s, s);
    c.strokeStyle = 'rgba(190,240,255,.35)'; c.lineWidth = 2; for (let k = 0; k < 3; k++) { const r = 8 + ((time * 24 + k * 16) % (f.r * .55)); c.beginPath(); c.arc(f.x, f.y, r, 0, 7); c.stroke(); } return; }
  c.fillStyle = '#6b6f80'; c.beginPath(); c.arc(f.x, f.y, f.r, 0, 7); c.fill();
  c.fillStyle = '#1b5a7a'; c.beginPath(); c.arc(f.x, f.y, f.r - 8, 0, 7); c.fill();
  c.strokeStyle = 'rgba(160,230,255,.5)'; c.lineWidth = 2;
  for (let k = 0; k < 3; k++) { const r = ((time * 30 + k * 20) % (f.r - 10)); c.beginPath(); c.arc(f.x, f.y, r, 0, 7); c.stroke(); }
}

// minimap: 2px per tile
let MINI = null;
function buildMinimap() {
  const s = 2; MINI = mk(W * s, H * s); const c = MINI.getContext('2d');
  const col = { [TL.FENCE]: '#ffd23b', [TL.GRASS]: '#1c2f22', [TL.ROAD]: '#5b5f73', [TL.BRIDGE]: '#5b5f73', [TL.WALK]: '#2c2e38', [TL.BLD]: '#14151c', [TL.PARK]: '#244a2c', [TL.WATER]: '#0f4a6e', [TL.OCEAN]: '#0b2f4f', [TL.LOT]: '#2a2b34', [TL.PLAZA]: '#3a3542', [TL.SAND]: '#8a7048' };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { c.fillStyle = col[at(x, y)]; c.fillRect(x * s, y * s, s, s); }
  for (const b of buildings) if (b.tag) { c.fillStyle = { garage: '#36f1ff', police: '#3b6bff', safe: '#ff3fa4', station: '#ffd23b', shop: '#3bff9b' }[b.tag]; c.fillRect(b.x * s, b.y * s, b.w * s, b.h * s); }
}

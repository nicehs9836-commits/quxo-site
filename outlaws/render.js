// NEON OUTLAWS · rendering: tile textures, buildings, lights, minimap
'use strict';
const TEX = {};
const art = { tiles: null, cars: null }; // optional painted art (filled in later)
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
    if (t === TL.WATER || t === TL.OCEAN) {
      c.fillStyle = t === TL.OCEAN ? '#0b2a4a' : '#0c3550'; c.fillRect(px, py, T + .5, T + .5);
      const k = (time * 18 + x * 37 + y * 23) % T;
      c.fillStyle = 'rgba(120,220,255,.12)'; c.fillRect(px + ((k * 1.7) % T), py + k, 18, 2); c.fillRect(px + ((k * 3.1 + 20) % T), py + ((k + 30) % T), 12, 2);
      continue;
    }
    if (t === TL.FENCE) {
      const o = fenceOrig.get(y * W + x), on = tileName(x, y, o === undefined ? TL.GRASS : o);
      if (on) c.drawImage(TEX[on], px, py, T + .5, T + .5);
      const vert = x === XF;
      c.fillStyle = '#15151c'; vert ? c.fillRect(px + T / 2 - 9, py, 18, T + .5) : c.fillRect(px, py + T / 2 - 9, T + .5, 18);
      c.fillStyle = '#ffd23b';
      for (let k = 0; k < T; k += 16) vert ? c.fillRect(px + T / 2 - 9, py + k, 18, 8) : c.fillRect(px + k, py + T / 2 - 9, 8, 18);
      c.fillStyle = (Math.floor(time * 2) + x + y) % 2 ? '#ff3b5c' : '#5a1020';
      c.beginPath(); c.arc(px + T / 2, py + T / 2, 4, 0, 7); c.fill();
      continue;
    }
    const n = tileName(x, y, t); if (n) c.drawImage(TEX[n], px, py, T + .5, T + .5);
    if (t === TL.BRIDGE) {
      const rx = isRoadX(x);
      c.fillStyle = '#8a8fa6';
      if (rx && !isRoadX(x - 1)) c.fillRect(px, py, 5, T + .5);
      if (rx && !isRoadX(x + 1)) c.fillRect(px + T - 5, py, 5, T + .5);
    }
    if (t === TL.WALK) { // curbs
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
  // neon trim + sign
  const neon = b.pal[2], glow = night > .2;
  if (b.roof === 'neon' || b.sign || b.tag) {
    c.strokeStyle = neon; c.globalAlpha = glow ? .35 : .15; c.lineWidth = 8; c.strokeRect(x + 4.5, y + 4.5, w - 9, h - 12);
    c.globalAlpha = glow ? .95 : .5; c.lineWidth = 2; c.strokeRect(x + 4.5, y + 4.5, w - 9, h - 12); c.globalAlpha = 1;
  }
  if (b.tag) {
    const icon = { garage: '🔧', police: '🚓', safe: '🏠', station: '🏁' }[b.tag];
    c.font = `${Math.min(w, h) * .38}px system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(icon, x + w / 2, y + h / 2 - 4);
  }
}

function drawTree(c, t) {
  c.fillStyle = 'rgba(0,0,0,.35)'; c.beginPath(); c.arc(t.x + 6, t.y + 8, t.r, 0, 7); c.fill();
  const g = c.createRadialGradient(t.x - t.r * .3, t.y - t.r * .3, 2, t.x, t.y, t.r);
  g.addColorStop(0, '#4f9a5a'); g.addColorStop(1, '#1d4a26');
  c.fillStyle = g; c.beginPath(); c.arc(t.x, t.y, t.r, 0, 7); c.fill();
}
function drawFountain(c, f, time) {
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
  for (const b of buildings) if (b.tag) { c.fillStyle = { garage: '#36f1ff', police: '#3b6bff', safe: '#ff3fa4', station: '#ffd23b' }[b.tag]; c.fillRect(b.x * s, b.y * s, b.w * s, b.h * s); }
}

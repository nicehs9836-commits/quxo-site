// NEON OUTLAWS · vehicles: models, drawing, physics
'use strict';
const MODELS = {
  hatch:   { name: 'Bolt Hatch',    len: 50, wid: 26, acc: 420, max: 520, grip: 7.5, turn: 2.9, mass: 1.0, price: 0,    color: '#d83a3a', kind: 'hatch' },
  sedan:   { name: 'Civic Line',    len: 56, wid: 27, acc: 440, max: 560, grip: 7.0, turn: 2.6, mass: 1.1, price: 900,  color: '#e9edf2', kind: 'sedan' },
  taxi:    { name: 'Neon Cab',      len: 56, wid: 27, acc: 430, max: 550, grip: 7.0, turn: 2.6, mass: 1.1, price: 1200, color: '#ffc928', kind: 'taxi' },
  police:  { name: 'Interceptor',   len: 58, wid: 28, acc: 560, max: 700, grip: 7.8, turn: 2.7, mass: 1.3, price: 99999, color: '#15171c', kind: 'police' },
  muscle:  { name: 'Thunder V8',    len: 60, wid: 29, acc: 620, max: 720, grip: 5.6, turn: 2.4, mass: 1.3, price: 2600, color: '#ff7a1a', kind: 'muscle' },
  sports:  { name: 'Viper GT',      len: 56, wid: 27, acc: 700, max: 800, grip: 8.4, turn: 2.9, mass: 1.0, price: 4200, color: '#3bff7a', kind: 'sports' },
  super:   { name: 'Phantom X',     len: 58, wid: 29, acc: 820, max: 920, grip: 9.0, turn: 3.0, mass: 1.0, price: 7800, color: '#9b4bff', kind: 'super' },
  pickup:  { name: 'Ranger Pick',   len: 62, wid: 30, acc: 480, max: 560, grip: 6.4, turn: 2.3, mass: 1.6, price: 1500, color: '#2f6bff', kind: 'pickup' },
  van:     { name: 'Cargo Runner',  len: 66, wid: 30, acc: 380, max: 480, grip: 6.2, turn: 2.1, mass: 1.8, price: 1100, color: '#f2f2f2', kind: 'van' },
  suv:     { name: 'Shadow SUV',    len: 62, wid: 30, acc: 520, max: 620, grip: 6.8, turn: 2.4, mass: 1.6, price: 2200, color: '#202226', kind: 'suv' },
  roadster:{ name: 'Classic 59',    len: 54, wid: 27, acc: 520, max: 640, grip: 7.2, turn: 2.8, mass: 1.0, price: 3400, color: '#f3e7c8', kind: 'roadster' },
  pgold:   { name: 'Arcade Pass Gold', len: 58, wid: 29, acc: 820, max: 920, grip: 9.0, turn: 3.0, mass: 1.0, price: 0,    color: '#ffcd3c', kind: 'super', art: 'super', base: '#9b4bff' },
  qcar:    { name: 'QUXO Entangler', len: 58, wid: 29, acc: 820, max: 920, grip: 9.0, turn: 3.0, mass: 1.0, price: 0,    color: '#121216', kind: 'super' },
  drift:   { name: 'Kanji Drift',   len: 55, wid: 27, acc: 640, max: 760, grip: 4.6, turn: 3.3, mass: 1.0, price: 3800, color: '#ff4fb8', kind: 'drift' },
};
const SHOP_ORDER = ['hatch', 'sedan', 'van', 'taxi', 'pickup', 'suv', 'roadster', 'muscle', 'drift', 'sports', 'super'];
const TRAFFIC_KINDS = ['hatch', 'sedan', 'sedan', 'taxi', 'van', 'suv', 'pickup', 'hatch', 'sedan'];
const TRAFFIC_COLORS = ['#d83a3a', '#e9edf2', '#3a4a6b', '#2f6bff', '#8a8f99', '#1b1d22', '#5a7a3a', '#a03aa0', '#c8b37a'];
// rare collectible cars hidden around the city
const RARE = [
  { id: 'r1', kind: 'super', color: '#ffd23b', name: 'Golden Phantom' },
  { id: 'r2', kind: 'sports', color: '#36f1ff', name: 'Ice Viper' },
  { id: 'r3', kind: 'muscle', color: '#111111', name: 'Midnight V8' },
  { id: 'r4', kind: 'drift', color: '#ffffff', name: 'Ghost Drift' },
  { id: 'r5', kind: 'roadster', color: '#ff3b3b', name: 'Cherry 59' },
  { id: 'r6', kind: 'suv', color: '#3bff9b', name: 'Toxic SUV' },
  { id: 'r7', kind: 'van', color: '#ff7a1a', name: 'Sunset Runner' },
  { id: 'r8', kind: 'pickup', color: '#9b4bff', name: 'Neon Ranger' },
];

const hexRgb = h => { h = h.replace('#', ''); if (h.length === 3) h = h.replace(/./g, '$&$&'); const n = parseInt(h, 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
const lum = ([r, g, b]) => (.2126 * r + .7152 * g + .0722 * b) / 255;
// painted car, recolored when it isn't the model's own paint (keeps shading, windows and tyres)
function artCar(kind, color) {
  const m = MODELS[kind], im = ART['car_' + (m.art || kind)], h = m.len * 1.08, w = h * im.width / im.height, Z = 2;
  const cv = document.createElement('canvas'); cv.width = Math.round(w * Z); cv.height = Math.round(h * Z);
  const c = cv.getContext('2d'); c.imageSmoothingQuality = 'high'; c.drawImage(im, 0, 0, cv.width, cv.height);
  const own = m.base || m.color;
  if (color && (m.base || color.toLowerCase() !== m.color.toLowerCase())) {
    const d = c.getImageData(0, 0, cv.width, cv.height), p = d.data, tg = hexRgb(color), base = Math.max(.12, lum(hexRgb(own))) / (lum(hexRgb(color)) > .6 ? 1.45 : 1);
    for (let i = 0; i < p.length; i += 4) {
      if (!p[i + 3]) continue;
      const r = p[i], g = p[i + 1], b = p[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b);
      if (mx > 150 && (mx - mn) > 110 && Math.abs(r - hexRgb(m.color)[0]) > 90 && (r > 200 && g < 90)) continue; // keep red tail-lights on non-red cars
      const y = lum([r, g, b]) / base, spec = Math.max(0, y - 1);
      for (let k = 0; k < 3; k++) p[i + k] = Math.min(255, tg[k] * Math.min(y, 1) + 255 * Math.min(1, spec * .8));
    }
    c.putImageData(d, 0, 0);
  }
  return { cv, w, h };
}
function shade(hex, f) { // f<0 darker, f>0 lighter
  const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  if (f < 0) { r *= 1 + f; g *= 1 + f; b *= 1 + f; } else { r += (255 - r) * f; g += (255 - g) * f; b += (255 - b) * f; }
  return `rgb(${r | 0},${g | 0},${b | 0})`;
}
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }

const carCache = new Map();
// draws the car facing UP, centered, at 2x resolution
function carSprite(kind, color) {
  const key = kind + color;
  if (carCache.has(key)) return carCache.get(key);
  if (typeof artReady !== 'undefined' && artReady && ART['car_' + ((MODELS[kind] && MODELS[kind].art) || kind)]) { const o = artCar(kind, color); carCache.set(key, o); return o; }
  const m = MODELS[kind], Z = 2, pad = 8;
  const cw = (m.wid + pad * 2) * Z, ch = (m.len + pad * 2) * Z;
  const cv = document.createElement('canvas'); cv.width = cw; cv.height = ch;
  const c = cv.getContext('2d'); c.scale(Z, Z); c.translate(pad, pad);
  const L = m.len, Wd = m.wid;
  // body
  const g = c.createLinearGradient(0, 0, Wd, 0);
  g.addColorStop(0, shade(color, -.35)); g.addColorStop(.45, shade(color, .18)); g.addColorStop(.55, shade(color, .1)); g.addColorStop(1, shade(color, -.4));
  c.fillStyle = g; rr(c, 0, 0, Wd, L, kind === 'van' ? 5 : 9); c.fill();
  c.strokeStyle = 'rgba(0,0,0,.55)'; c.lineWidth = 1; c.stroke();
  // wheels peeking
  c.fillStyle = '#0b0b0d';
  for (const [wx, wy] of [[-1.5, L * .16], [Wd - 2, L * .16], [-1.5, L * .7], [Wd - 2, L * .7]]) c.fillRect(wx, wy, 3.5, L * .14);
  // windows
  const glass = c.createLinearGradient(0, 0, 0, L);
  glass.addColorStop(0, '#9fd8ff'); glass.addColorStop(.5, '#1b2b45'); glass.addColorStop(1, '#0d1626');
  const front = kind === 'van' ? .08 : kind === 'pickup' ? .2 : .26, roofEnd = kind === 'van' ? .92 : kind === 'pickup' ? .52 : kind === 'roadster' ? .55 : .74;
  c.fillStyle = glass;
  c.beginPath(); c.moveTo(4, L * front + 6); c.lineTo(Wd - 4, L * front + 6); c.lineTo(Wd - 6, L * front); c.lineTo(6, L * front); c.closePath(); c.fill();
  // roof
  if (kind !== 'roadster') {
    const rg = c.createLinearGradient(0, 0, Wd, 0);
    rg.addColorStop(0, shade(color, -.25)); rg.addColorStop(.5, shade(color, .3)); rg.addColorStop(1, shade(color, -.3));
    c.fillStyle = rg; rr(c, 4, L * front + 6, Wd - 8, L * (roofEnd - front) - 8, 5); c.fill();
    c.fillStyle = 'rgba(160,210,255,.65)'; c.fillRect(4, L * roofEnd - 4, Wd - 8, 3.5); // rear glass
  } else {
    c.fillStyle = '#3a2a22'; rr(c, 5, L * .36, Wd - 10, L * .22, 4); c.fill(); // seats
  }
  if (kind === 'pickup') { c.fillStyle = shade(color, -.5); rr(c, 3, L * .56, Wd - 6, L * .4, 3); c.fill(); c.strokeStyle = shade(color, .2); c.strokeRect(3.5, L * .56, Wd - 7, L * .4); }
  if (kind === 'muscle' || kind === 'drift') { // stripes
    c.fillStyle = kind === 'muscle' ? 'rgba(0,0,0,.75)' : 'rgba(54,241,255,.85)';
    c.fillRect(Wd / 2 - 4, 1, 3, L - 2); c.fillRect(Wd / 2 + 1, 1, 3, L - 2);
  }
  if (kind === 'super' || kind === 'sports') { c.fillStyle = 'rgba(0,0,0,.6)'; c.fillRect(3, L - 5, Wd - 6, 3); } // spoiler
  if (kind === 'taxi') { c.fillStyle = '#fff5c0'; rr(c, Wd / 2 - 6, L * .48, 12, 6, 2); c.fill(); c.fillStyle = '#111'; c.fillRect(Wd / 2 - 4, L * .5, 8, 2); }
  if (kind === 'police') {
    c.fillStyle = '#f2f2f2'; c.fillRect(1, L * .2, Wd - 2, L * .3); // white doors
    c.fillStyle = '#15171c'; rr(c, 4, L * front + 6, Wd - 8, L * (roofEnd - front) - 8, 5); c.fill();
  }
  // lights
  c.fillStyle = '#fff6d8'; c.fillRect(2, 0.5, 6, 3); c.fillRect(Wd - 8, 0.5, 6, 3);
  c.fillStyle = '#ff2a3a'; c.fillRect(2, L - 3, 6, 2.5); c.fillRect(Wd - 8, L - 3, 6, 2.5);
  // highlight
  c.fillStyle = 'rgba(255,255,255,.18)'; rr(c, 3, 2, Wd * .35, L - 4, 6); c.fill();
  const out = { cv, w: cw / Z, h: ch / Z };
  carCache.set(key, out); return out;
}

let carSeq = 0;
function makeCar(kind, x, y, a, opts = {}) {
  const m = MODELS[kind];
  return Object.assign({ id: ++carSeq, kind, m, x, y, a, vx: 0, vy: 0, av: 0, color: opts.color || m.color, hp: 100, role: 'parked', ai: null,
    throttle: 0, brake: 0, steer: 0, hand: 0, nitro: 0, nitroFuel: 1, up: { eng: 0, grip: 0, nos: 0, arm: 0 }, smoke: 0, siren: 0, r: Math.max(m.wid, m.len) * .42 }, opts);
}
const fwdOf = a => ({ x: Math.sin(a), y: -Math.cos(a) });

function carStats(car) {
  const m = car.m, u = car.up || {};
  return { acc: m.acc * (1 + .12 * (u.eng || 0)), max: m.max * (1 + .08 * (u.eng || 0)), grip: m.grip * (1 + .1 * (u.grip || 0)), turn: m.turn * (1 + .05 * (u.grip || 0)), nos: .6 + .4 * (u.nos || 0), arm: 1 - .15 * (u.arm || 0) };
}

function stepCar(car, dt) {
  const st = carStats(car), f = fwdOf(car.a);
  let fs = car.vx * f.x + car.vy * f.y;            // forward speed
  let lx = car.vx - f.x * fs, ly = car.vy - f.y * fs; // lateral velocity
  const dead = car.hp <= 0;
  let thr = dead ? 0 : car.throttle, br = car.brake;
  let acc = 0, boost = false;
  if (car.nitro && car.nitroFuel > 0 && thr > 0 && !dead) { boost = true; car.nitroFuel = Math.max(0, car.nitroFuel - dt * .35); }
  else car.nitroFuel = Math.min(1, car.nitroFuel + dt * .05 * st.nos);
  car.boost = boost;
  const top = st.max * (boost ? 1.4 : 1);
  if (thr > 0) acc += st.acc * thr * (boost ? 2.1 : 1) * (fs < top ? 1 : 0);
  if (thr < 0) acc += (fs > 0 ? -st.acc * 1.6 : -st.acc * .55) * -thr * (fs > -st.max * .4 ? 1 : 0);
  if (br) acc -= Math.sign(fs) * Math.min(Math.abs(fs) / dt, st.acc * 2.2);
  fs += acc * dt;
  if (fs > top * 1.02) fs -= (fs - top) * 2 * dt;
  fs -= fs * (thr === 0 ? .9 : .25) * dt;             // rolling + air drag
  if (Math.abs(fs) < 4 && thr === 0) fs = 0;
  // steering scales with speed, reverses when backing up
  const sp = Math.min(1, Math.abs(fs) / 160);
  const turn = st.turn * (car.hand ? 1.35 : 1);
  car.a += car.steer * turn * sp * Math.sign(fs || 1) * dt;
  // grip kills sideways slide; handbrake lets it drift
  const grip = car.hand ? st.grip * .18 : st.grip;
  const k = Math.exp(-grip * dt);
  lx *= k; ly *= k;
  if (car.hand) fs *= Math.exp(-.8 * dt);
  const nf = fwdOf(car.a);
  car.vx = nf.x * fs + lx; car.vy = nf.y * fs + ly;
  car.x += car.vx * dt; car.y += car.vy * dt;
  car.speed = Math.hypot(car.vx, car.vy);
  car.slide = Math.hypot(lx, ly);
  if (car.hp < 35) car.smoke += dt;
}

// push a circle out of solid tiles / trees; returns impact speed
function collideWorld(o, r) {
  let hit = 0;
  const tx0 = Math.floor((o.x - r) / T), tx1 = Math.floor((o.x + r) / T), ty0 = Math.floor((o.y - r) / T), ty1 = Math.floor((o.y + r) / T);
  for (let ty = ty0; ty <= ty1; ty++) for (let tx = tx0; tx <= tx1; tx++) {
    if (!solidTile(at(tx, ty))) continue;
    const cx = Math.max(tx * T, Math.min(o.x, tx * T + T)), cy = Math.max(ty * T, Math.min(o.y, ty * T + T));
    let dx = o.x - cx, dy = o.y - cy, d = Math.hypot(dx, dy);
    if (d >= r) continue;
    if (d < .001) { dx = 0; dy = -1; d = 1; const c = { x: tx * T + T / 2, y: ty * T + T / 2 }; dx = o.x - c.x; dy = o.y - c.y; d = Math.hypot(dx, dy) || 1; }
    const nx = dx / d, ny = dy / d, pen = r - d;
    o.x += nx * pen; o.y += ny * pen;
    if (o.vx !== undefined) { const vn = o.vx * nx + o.vy * ny; if (vn < 0) { o.vx -= nx * vn * 1.35; o.vy -= ny * vn * 1.35; hit = Math.max(hit, -vn); } }
  }
  for (const t of trees.concat(fountains)) {
    const dx = o.x - t.x, dy = o.y - t.y, rr2 = r + t.r * .55, d = Math.hypot(dx, dy);
    if (d >= rr2 || d < .001) continue;
    const nx = dx / d, ny = dy / d; o.x = t.x + nx * rr2; o.y = t.y + ny * rr2;
    if (o.vx !== undefined) { const vn = o.vx * nx + o.vy * ny; if (vn < 0) { o.vx -= nx * vn * 1.3; o.vy -= ny * vn * 1.3; hit = Math.max(hit, -vn); } }
  }
  return hit;
}
function collideCars(a, b) {
  const dx = b.x - a.x, dy = b.y - a.y, rr2 = a.r + b.r, d = Math.hypot(dx, dy);
  if (d >= rr2 || d < .001) return 0;
  const nx = dx / d, ny = dy / d, pen = (rr2 - d) / 2;
  const ma = a.m.mass, mb = b.m.mass;
  a.x -= nx * pen; a.y -= ny * pen; b.x += nx * pen; b.y += ny * pen;
  const rv = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
  if (rv > 0) return 0;
  const j = -(1.5) * rv / (1 / ma + 1 / mb);
  a.vx -= j * nx / ma; a.vy -= j * ny / ma; b.vx += j * nx / mb; b.vy += j * ny / mb;
  return -rv;
}

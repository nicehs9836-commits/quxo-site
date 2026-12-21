// NEON OUTLAWS · core game: player, traffic, pedestrians, police, camera, loop
'use strict';
const cv = document.getElementById('game'), ctx = cv.getContext('2d');
const light = mk(1, 1), lctx = light.getContext('2d');
let DPR = 1, VW = 0, VH = 0;
function resize() {
  DPR = Math.min(2, window.devicePixelRatio || 1);
  VW = innerWidth; VH = innerHeight;
  cv.width = VW * DPR; cv.height = VH * DPR; cv.style.width = VW + 'px'; cv.style.height = VH + 'px';
  light.width = Math.ceil(VW / 2); light.height = Math.ceil(VH / 2);
}
addEventListener('resize', resize); resize();

// ---------- save ----------
const SAVE_KEY = 'neonOutlaws.v1';
let save = { cash: 300, owned: [{ kind: 'hatch', color: MODELS.hatch.color, up: { eng: 0, grip: 0, nos: 0, arm: 0 } }], rares: [], stats: { taxi: 0, deliv: 0, races: 0, wins: 0, getaway: 0, busted: 0, best: 0 }, tut: 0 };
try { const s = JSON.parse(localStorage.getItem(SAVE_KEY)); if (s && s.owned) save = Object.assign(save, s); } catch {}
function persist() { try { localStorage.setItem(SAVE_KEY, JSON.stringify(save)); } catch {} }
setInterval(persist, 5000);

// ---------- world state ----------
const cars = [], peds = [], skids = [], parts = [];
const player = { onFoot: true, x: 0, y: 0, a: 0, vx: 0, vy: 0, car: null, step: 0, r: 12 };
const wanted = { stars: 0, heat: 0, lastSeen: 0, bustT: 0 };
let time = 0, night = .6, paused = true, camX = 0, camY = 0, zoom = 1, shake = 0;
const garageB = buildingByTag('garage'), policeB = buildingByTag('police'), safeB = buildingByTag('safe'), clubB = buildingByTag('station');
const GARAGE = doorOf(garageB), POLICE = doorOf(policeB), SAFE = doorOf(safeB), CLUB = doorOf(clubB);

function spawnPlayerAt(p, inCarKind, color, up) {
  player.x = p.x; player.y = p.y; player.onFoot = true; player.car = null;
  if (inCarKind) { const c = makeCar(inCarKind, p.x, p.y, Math.PI, { color, role: 'player', owned: true, up: up || { eng: 0, grip: 0, nos: 0, arm: 0 } }); cars.push(c); enterCar(c); }
}
// parked cars in lots + rare cars
for (const s of parkedSpots) if (Math.random() < .55) { const k = pick(TRAFFIC_KINDS); cars.push(makeCar(k, s.x, s.y, s.a, { color: Math.random() < .6 ? MODELS[k].color : pick(TRAFFIC_COLORS), role: 'parked' })); }
const rareSpots = [];
RARE.forEach((r, k) => {
  const p = randomCurb(GARAGE, 1500, true, k % 4);
  const rp = roadNear(p); const dx = rp.x - p.x, dy = rp.y - p.y;
  const a = Math.abs(dx) > Math.abs(dy) ? 0 : Math.PI / 2;
  const c = makeCar(r.kind, p.x, p.y, a, { color: r.color, role: 'parked', rare: r.id });
  cars.push(c); rareSpots.push(c);
});

// ---------- helpers ----------
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const angDiff = (a, b) => { let d = b - a; while (d > Math.PI) d -= Math.PI * 2; while (d < -Math.PI) d += Math.PI * 2; return d; };
const headingTo = (from, to) => Math.atan2(to.x - from.x, -(to.y - from.y));
function los(a, b) { // tiles in between not solid
  const n = Math.ceil(dist(a, b) / (T / 2));
  for (let k = 1; k < n; k++) { const x = a.x + (b.x - a.x) * k / n, y = a.y + (b.y - a.y) * k / n; if (at(Math.floor(x / T), Math.floor(y / T)) === TL.BLD) return false; }
  return true;
}
const me = () => player.onFoot ? player : player.car;
function onScreen(p, m = 80) { const s = toScreen(p); return s.x > -m && s.y > -m && s.x < VW + m && s.y < VH + m; }
function toScreen(p) { return { x: (p.x - camX) * zoom + VW / 2, y: (p.y - camY) * zoom + VH / 2 }; }

// ---------- enter / exit ----------
function enterCar(c) {
  if (c.role === 'traffic' || c.role === 'cop') {
    // the driver hops out and runs off
    peds.push(makePed(c.x + Math.cos(c.a) * 30, c.y + Math.sin(c.a) * 30, true));
    crime(c.role === 'cop' ? 2.2 : .6, true);
    if (c.role === 'cop') wanted.stars = Math.max(wanted.stars, 2);
  }
  if (c.rare && !save.rares.includes(c.rare)) { toast(L('rareFound', RARE.find(r => r.id === c.rare).name), 4200); if (!c.spotted) { c.spotted = 1; ev('rareSpot'); } }
  c.role = 'player'; c.ai = null; c.siren = 0;
  player.car = c; player.onFoot = false;
  sfx('door');
}
function exitCar() {
  const c = player.car; if (!c) return;
  if (c.speed > 120) return toast(L('tooFast'));
  const side = fwdOf(c.a + Math.PI / 2);
  player.x = c.x + side.x * 34; player.y = c.y + side.y * 34;
  collideWorld(player, 10);
  c.role = 'parked'; c.throttle = c.brake = c.steer = 0; c.hand = 1; c.nitro = 0;
  player.onFoot = true; player.car = null;
  sfx('door');
}
function nearestCar(p, maxD) {
  let best = null, bd = maxD;
  for (const c of cars) { if (c.role === 'player') continue; const d = dist(c, p); if (d < bd) { bd = d; best = c; } }
  return best;
}

// ---------- pedestrians ----------
const PED_COLORS = ['#e9e9f2', '#ffb13b', '#36f1ff', '#ff3fa4', '#7cff6b', '#c38bff', '#ff6b3b', '#6b8cff'];
function makePed(x, y, panic) { return { x, y, a: Math.random() * 7, vx: 0, vy: 0, hp: 3, tough: Math.random() < .2, mad: 0, ko: 0, flash: 0, look: pick(['ped_biz', 'ped_hood', 'ped_courier', 'ped_biz', 'ped_hood']), sp: 40 + Math.random() * 30, col: pick(PED_COLORS), skin: pick(['#f1c7a3', '#d9a27a', '#8d5a3b', '#f5d6b8']), t: 0, panic: panic ? 4 : 0, down: 0, step: Math.random() * 6 }; }
function walkable(x, y) { const t = at(Math.floor(x / T), Math.floor(y / T)); return t === TL.WALK || t === TL.PLAZA || t === TL.PARK || t === TL.LOT || t === TL.SAND; }
function spawnPeds() {
  const want = 34;
  for (let i = peds.length - 1; i >= 0; i--) if (dist(peds[i], player.onFoot ? player : player.car) > 1500) peds.splice(i, 1);
  let tries = 0;
  while (peds.length < want && tries++ < 40) {
    const p = me(), a = Math.random() * 7, r = 500 + Math.random() * 700;
    const x = p.x + Math.cos(a) * r, y = p.y + Math.sin(a) * r;
    if (!walkable(x, y) || !openAt(x, y) || onScreen({ x, y }, 40)) continue;
    peds.push(makePed(x, y));
  }
}
function stepPeds(dt) {
  for (const p of peds) {
    p.step += dt * (p.panic ? 14 : 8);
    p.flash = Math.max(0, p.flash - dt);
    if (p.down > 0) { p.down -= dt; if (p.down <= 0 && p.ko) { p.ko = 0; p.hp = 3; p.panic = 5; p.mad = 0; } continue; }
    if (p.kbx || p.kby) { p.x += p.kbx * dt; p.y += p.kby * dt; p.kbx *= .85; p.kby *= .85; if (Math.abs(p.kbx) + Math.abs(p.kby) < 5) p.kbx = p.kby = 0; collideWorld(p, 8); }
    if (p.mad > 0 && player.onFoot) { // tough guys fight back
      p.mad -= dt; const dx = player.x - p.x, dy = player.y - p.y, d = Math.hypot(dx, dy);
      p.a = Math.atan2(dx, -dy); p.step += dt * 10;
      if (d > 26) { p.x += dx / d * 120 * dt; p.y += dy / d * 120 * dt; collideWorld(p, 8); }
      else if ((p.cd = (p.cd || 0) - dt) <= 0) { p.cd = .9; p.swing = .15; player.x += dx / d * 18; player.y += dy / d * 18; player.dizzy = .35; shake = Math.max(shake, 6); sfx('punch'); spark(player.x, player.y, '#ff4f6d'); }
      p.swing = Math.max(0, (p.swing || 0) - dt);
      continue;
    }
    let fleeX = 0, fleeY = 0;
    for (const c of cars) { if (c.speed < 60) continue; const dx = p.x - c.x, dy = p.y - c.y, d = Math.hypot(dx, dy); if (d < 130) { fleeX += dx / d; fleeY += dy / d; p.panic = 3; } }
    if (p.panic > 0) {
      p.panic -= dt;
      if (fleeX || fleeY) p.a = Math.atan2(fleeX, -fleeY);
    } else if ((p.t -= dt) <= 0) { p.t = 2 + Math.random() * 4; p.a = Math.floor(Math.random() * 4) * Math.PI / 2; }
    const sp = p.panic > 0 ? p.sp * 3.2 : p.sp;
    const nx = p.x + Math.sin(p.a) * sp * dt, ny = p.y - Math.cos(p.a) * sp * dt;
    if (walkable(nx, ny) || p.panic > 0) { p.x = nx; p.y = ny; } else { p.a += Math.PI / 2 + Math.random(); }
    collideWorld(p, 8);
  }
}

// ---------- traffic ----------
function laneTarget(ai) { const n = nodePos(ai.to.i, ai.to.j), o = laneOffset(ai.dir); return { x: n.x + o[0], y: n.y + o[1] }; }
function chooseDir(i, j, cameDir, toward) {
  const opts = nodeNeighbors(i, j).filter(([, , k]) => k !== (cameDir + 2) % 4 || nodeNeighbors(i, j).length === 1);
  if (toward) { // greedy toward a target node
    opts.sort((p, q) => (Math.abs(p[0] - toward.i) + Math.abs(p[1] - toward.j)) - (Math.abs(q[0] - toward.i) + Math.abs(q[1] - toward.j)) + (Math.random() - .5) * .6);
    return opts[0];
  }
  return pick(opts);
}
function spawnTraffic() {
  const want = 24, p = me();
  for (let i = cars.length - 1; i >= 0; i--) { const c = cars[i]; if ((c.role === 'traffic' || (c.role === 'cop' && wanted.stars === 0)) && dist(c, p) > 1700 && !onScreen(c, 200)) cars.splice(i, 1); }
  let n = cars.filter(c => c.role === 'traffic').length, tries = 0;
  while (n < want && tries++ < 30) {
    const i = ri(0, G - 1), j = ri(0, G - 1); if (!nodeOpen(i, j)) continue; const nbs = nodeNeighbors(i, j); if (!nbs.length) continue; const nb = pick(nbs);
    const a = nodePos(i, j), b = nodePos(nb[0], nb[1]), f = .2 + Math.random() * .6, o = laneOffset(nb[2]);
    const x = a.x + (b.x - a.x) * f + o[0], y = a.y + (b.y - a.y) * f + o[1];
    const d = Math.hypot(x - p.x, y - p.y);
    if (d < 500 || d > 1500 || onScreen({ x, y }, 120)) continue;
    if (cars.some(c => Math.hypot(c.x - x, c.y - y) < 120)) continue;
    const tk = pick(TRAFFIC_KINDS), c = makeCar(tk, x, y, [0, Math.PI / 2, Math.PI, -Math.PI / 2][nb[2]], { color: Math.random() < .6 ? MODELS[tk].color : pick(TRAFFIC_COLORS), role: 'traffic' });
    c.ai = { to: { i: nb[0], j: nb[1] }, dir: nb[2], cruise: 170 + Math.random() * 90, wait: 0 };
    const f2 = fwdOf(c.a); c.vx = f2.x * 150; c.vy = f2.y * 150;
    cars.push(c); n++;
  }
}
function driveTo(c, tgt, cruise, dt, avoid = true) {
  const want = headingTo(c, tgt), d = angDiff(c.a, want);
  c.steer = Math.max(-1, Math.min(1, d * 2.6));
  let target = cruise * (1 - Math.min(.65, Math.abs(d) / 1.6));
  if (avoid) { // brake for anything right in front
    const f = fwdOf(c.a);
    for (const o of cars) { if (o === c) continue; const dx = o.x - c.x, dy = o.y - c.y, ahead = dx * f.x + dy * f.y, side = Math.abs(dx * f.y - dy * f.x); if (ahead > 0 && ahead < 110 && side < 30) target = Math.min(target, (ahead - 60) * 3); }
    for (const p of peds) { const dx = p.x - c.x, dy = p.y - c.y, ahead = dx * f.x + dy * f.y, side = Math.abs(dx * f.y - dy * f.x); if (ahead > 0 && ahead < 90 && side < 24) target = Math.min(target, 0); }
    if (player.onFoot) { const dx = player.x - c.x, dy = player.y - c.y, ahead = dx * f.x + dy * f.y, side = Math.abs(dx * f.y - dy * f.x); if (ahead > 0 && ahead < 100 && side < 26) target = 0; }
  }
  const fs = c.vx * fwdOf(c.a).x + c.vy * fwdOf(c.a).y;
  c.throttle = fs < target - 15 ? 1 : 0; c.brake = fs > target + 25 ? 1 : 0; c.hand = 0;
}
function stepTrafficAI(c, dt) {
  const ai = c.ai; if (!ai) return;
  if (c.hp <= 0) { c.throttle = 0; c.brake = 1; return; }
  const t = laneTarget(ai);
  if (dist(c, t) < 46) {
    const nb = chooseDir(ai.to.i, ai.to.j, ai.dir);
    ai.to = { i: nb[0], j: nb[1] }; ai.dir = nb[2];
  }
  driveTo(c, laneTarget(ai), ai.cruise, dt);
}

// ---------- fists (cartoon: knocked down, gets up and runs off) ----------
function spark(x, y, col) { for (let k = 0; k < 7; k++) { const a = Math.random() * 7, v = 60 + Math.random() * 120; parts.push({ x, y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .25, col, size: 3 }); } }
function doPunch() {
  const w = weapon();
  player.punchT = save.weapon === 'fist' ? .18 : .26; player.punchCd = w.cd; player.hand = 1 - (player.hand || 0);
  const f = { x: Math.sin(player.a), y: -Math.cos(player.a) }, reach = save.weapon === 'fist' ? 20 : 28, hx = player.x + f.x * reach, hy = player.y + f.y * reach;
  if (!weaponHit(f, hx, hy)) { sfx('whoosh'); return; }
  shake = Math.max(shake, save.weapon === 'fist' ? 4 : 6); sfx('punch'); spark(hx, hy, save.weapon === 'baton' ? '#7ff6ff' : '#ffd23b');
}
const pops = [];
function drawPops() {
  for (const p of pops) {
    ctx.save(); ctx.globalAlpha = Math.min(1, p.t * 3); ctx.font = '900 18px Impact,"Arial Black",system-ui'; ctx.textAlign = 'center'; ctx.lineWidth = 4; ctx.strokeStyle = '#000'; ctx.strokeText(p.txt, p.x, p.y); ctx.fillStyle = p.txt[0] === 'K' ? '#ff4fb8' : '#ffd23b'; ctx.fillText(p.txt, p.x, p.y); ctx.restore(); }
}

// ---------- police ----------
function crime(amount, visibleOnly) {
  const seen = cars.some(c => c.role === 'cop' && dist(c, me()) < 600) || !visibleOnly;
  if (!seen && visibleOnly && Math.random() < .5) return;
  wanted.heat += amount;
  const s = Math.min(5, Math.floor(wanted.heat));
  if (s > wanted.stars) { wanted.stars = s; wanted._from = Math.max(wanted._from || 0, s); wanted.lastSeen = time; toast('★'.repeat(s) + ' ' + L('wantedUp'), 1800); sfx('alert'); }
}
function setStars(n) { wanted._from = Math.max(wanted._from || 0, n); wanted.stars = n; wanted.heat = Math.max(wanted.heat, n); wanted.lastSeen = time; }
function clearWanted() { wanted.stars = 0; wanted.heat = 0; wanted._from = 0; for (const c of cars) if (c.role === 'cop') { c.role = 'traffic'; c.siren = 0; c.ai = { to: nodeOf(c.x, c.y), dir: 0, cruise: 200 }; } }
function spawnCops() {
  if (!wanted.stars) return;
  const want = [0, 1, 2, 4, 6, 8][wanted.stars], p = me();
  let n = cars.filter(c => c.role === 'cop').length, tries = 0;
  while (n < want && tries++ < 20) {
    const i = ri(0, G - 1), j = ri(0, G - 1), pos = nodePos(i, j), d = dist(pos, p);
    if (!nodeOpen(i, j)) continue;
    if (d < 700 || d > 1400 || onScreen(pos, 100)) continue;
    const c = makeCar('police', pos.x, pos.y, headingTo(pos, p), { role: 'cop' });
    c.ai = { to: { i, j }, dir: 0, cruise: 520 + wanted.stars * 40 + (wanted.stars >= 3 ? 60 : 0) };
    if (wanted.stars >= 4) c.up = { eng: 3, grip: 2, nos: 0, arm: 2 }; else if (wanted.stars >= 3) c.up = { eng: 2, grip: 1, nos: 0, arm: 1 };
    cars.push(c); n++;
  }
}
function stepCopAI(c, dt) {
  const p = me(), d = dist(c, p);
  c.siren += dt;
  if (c.hp <= 0) { c.throttle = 0; c.brake = 1; return; }
  if (d < 480 && !(wanted.blindT > 0) && los(c, p)) {
    const lead = { x: p.x + (p.vx || 0) * .35, y: p.y + (p.vy || 0) * .35 };
    driveTo(c, lead, c.ai.cruise, dt, false);
    if (d < 140 && (player.onFoot || (player.car && player.car.speed < 60))) { c.throttle = 0; c.brake = 1; }
    wanted.lastSeen = time;
  } else {
    const ai = c.ai, t = laneTarget(ai);
    if (dist(c, t) < 70 || !ai.ok) {
      const nb = chooseDir(ai.to.i, ai.to.j, ai.dir, nodeOf(p.x, p.y));
      if (nb) { ai.to = { i: nb[0], j: nb[1] }; ai.dir = nb[2]; ai.ok = 1; }
    }
    driveTo(c, laneTarget(ai), ai.cruise, dt, false);
  }
}
function stepWanted(dt) {
  if (wanted.blindT > 0) wanted.blindT -= dt;
  if (!wanted.stars) { wanted.heat = Math.max(0, wanted.heat - dt * .05); return; }
  const p = me();
  // busted: police right next to you while you are stopped
  const near = cars.some(c => c.role === 'cop' && c.hp > 0 && dist(c, p) < (player.onFoot ? 70 : 105));
  const slow = player.onFoot || player.car.speed < 70 || player.car.hp <= 0;
  if (near && slow) { wanted.bustT += dt; if (wanted.bustT > (player.onFoot ? 1.2 : 2.2)) busted(); }
  else wanted.bustT = Math.max(0, wanted.bustT - dt * 2);
  // escape: out of sight long enough drops a star
  if (time - wanted.lastSeen > 9 + wanted.stars * 1.5) { wanted.stars--; wanted.heat = wanted.stars; wanted.lastSeen = time; if (!wanted.stars) { toast(L('escaped'), 2200); onEscaped(); clearWanted(); } }
}
function busted() {
  if ((save.bail || 0) > 0) { // QUXO bail card: no fine, keep the car and the mission
    save.bail--; clearWanted(); wanted.bustT = 0; toast(L('bailUsed', save.bail), 3200); sfx('cash'); persist(); return;
  }
  const lose = Math.floor(save.cash * .2);
  save.cash -= lose; save.stats.busted++;
  missionFail(L('bustedFail'));
  if (player.car) { const c = player.car; player.car = null; player.onFoot = true; c.role = 'parked'; }
  clearWanted(); wanted.bustT = 0;
  const rp = unlocked[1] ? POLICE : { x: GARAGE.x + 70, y: GARAGE.y }; player.x = rp.x; player.y = rp.y; player.onFoot = true;
  bigMsg(L('busted'), L('bustedSub', lose), '#3b8bff');
  if (typeof QX !== 'undefined' && QX.tok) setTimeout(() => toast(L('bustedTip'), 3600), 2200);
  sfx('busted'); persist();
}

// ---------- collisions & damage ----------
function damage(c, impact) {
  if (impact < 180) return;
  const st = carStats(c);
  c.hp = Math.max(0, c.hp - (impact - 180) * .05 * st.arm * (c === player.car && (save.story?.ch || 0) >= 3 ? 1.2 : 1));
  shake = Math.min(14, shake + impact / 60);
  for (let k = 0; k < 6; k++) parts.push({ x: c.x, y: c.y, vx: (Math.random() - .5) * 260, vy: (Math.random() - .5) * 260, life: .4, col: '#ffd23b', size: 2 });
  if (c.role === 'player') { sfx('crash', impact); bankDrift(true); if (c.hp <= 0) toast(L('wrecked'), 2600); }
}
function stepCollisions() {
  for (const c of cars) { const hit = collideWorld(c, c.r * .8); if (hit) damage(c, hit); }
  for (let i = 0; i < cars.length; i++) for (let j = i + 1; j < cars.length; j++) {
    const a = cars[i], b = cars[j];
    if (Math.abs(a.x - b.x) > 90 || Math.abs(a.y - b.y) > 90) continue;
    const imp = collideCars(a, b);
    if (imp > 0) {
      damage(a, imp); damage(b, imp);
      const pc = a.role === 'player' ? b : b.role === 'player' ? a : null;
      if (pc && imp > 160) { if (pc.role === 'cop') crime(.9, false); else crime(.25, true); }
    }
  }
  // cars vs peds: peds dive out of the way (no injuries), counts as reckless driving
  for (const c of cars) { if (c.speed < 120) continue; for (const p of peds) { if (p.down > 0) continue; if (Math.hypot(p.x - c.x, p.y - c.y) < c.r + 6) { p.down = 1.6; p.panic = 4; const n = fwdOf(c.a + Math.PI / 2); p.x += n.x * 26; p.y += n.y * 26; if (c.role === 'player') crime(.5, true); } } }
  if (player.onFoot) for (const c of cars) { const d = Math.hypot(player.x - c.x, player.y - c.y); if (d < c.r + 10 && d > 0) { const nx = (player.x - c.x) / d, ny = (player.y - c.y) / d; player.x = c.x + nx * (c.r + 10); player.y = c.y + ny * (c.r + 10); } }
}

// ---------- player control ----------
function stepPlayer(dt) {
  const I = input.read();
  if (player.onFoot) {
    player.punchT = Math.max(0, (player.punchT || 0) - dt); player.punchCd = Math.max(0, (player.punchCd || 0) - dt); player.dizzy = Math.max(0, (player.dizzy || 0) - dt);
    if (I.punch && player.punchCd <= 0 && !player.dizzy) doPunch();
    const run = (I.boost ? 1.7 : 1) * (player.dizzy ? .3 : 1);
    let mx = I.mx, my = I.my;
    const m = Math.hypot(mx, my);
    if (m > .15) { player.a = Math.atan2(mx, -my); player.step += dt * 10 * run; }
    player.vx = mx * 150 * run; player.vy = my * 150 * run;
    player.x += player.vx * dt; player.y += player.vy * dt;
    collideWorld(player, 10);
    player.x = Math.max(20, Math.min(W * T - 20, player.x)); player.y = Math.max(20, Math.min(H * T - 20, player.y));
    const c = nearestCar(player, 75);
    hint(c ? L('enterHint') : '');
    if (I.actionPressed && c) enterCar(c);
  } else {
    const c = player.car;
    if (I.joy) { // point-to-drive (touch): steer toward stick direction, gas by stick strength
      const m = Math.min(1, Math.hypot(I.mx, I.my));
      if (m > .2) {
        const want = Math.atan2(I.mx, -I.my), d = angDiff(c.a, want);
        if (Math.abs(d) > 2.4 && c.speed < 120) { c.throttle = -1; c.steer = -Math.sign(d); }
        else { c.steer = Math.max(-1, Math.min(1, d * 2.2)); c.throttle = m; }
      } else { c.throttle = 0; c.steer = 0; }
      c.brake = I.brake ? 1 : 0;
    } else {
      c.steer = I.steer; c.throttle = I.gas ? 1 : I.rev ? -1 : 0; c.brake = 0;
    }
    c.hand = I.hand ? 1 : 0; c.nitro = I.boost ? 1 : 0;
    hint(c.hp <= 0 ? L('wreckedHint') : '');
    if (I.actionPressed) exitCar();
    // skid marks
    if ((c.slide > 110 || (c.hand && c.speed > 120)) && c.speed > 80) { const b = fwdOf(c.a + Math.PI); skids.push({ x: c.x + b.x * c.m.len * .35, y: c.y + b.y * c.m.len * .35, a: c.a, t: time }); if (skids.length > 500) skids.shift(); if (Math.random() < .55) driftSmoke(c); }
    if (c.boost) parts.push({ x: c.x - fwdOf(c.a).x * c.m.len * .55, y: c.y - fwdOf(c.a).y * c.m.len * .55, vx: -c.vx * .2, vy: -c.vy * .2, life: .25, col: '#36f1ff', size: 4 });
  }
}

// ---------- camera ----------
function stepCamera(dt) {
  const p = me(), sp = player.onFoot ? 0 : player.car.speed;
  const base = Math.max(.62, Math.min(1.15, Math.min(VW, VH) / (T * 8.5)));
  const zt = base * (player.onFoot ? 1.12 : 1 - Math.min(.32, sp / 2400));
  zoom += (zt - zoom) * Math.min(1, dt * 2);
  const lx = p.x + (p.vx || 0) * .45, ly = p.y + (p.vy || 0) * .45;
  camX += (lx - camX) * Math.min(1, dt * 4); camY += (ly - camY) * Math.min(1, dt * 4);
  shake = Math.max(0, shake - dt * 30);
}

// ---------- draw ----------
function drawCar(c) {
  const sp = carSprite(c.kind, c.color);
  ctx.save(); ctx.translate(c.x, c.y); ctx.rotate(c.a);
  ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.beginPath(); ctx.ellipse(5, 7, c.m.wid * .62, c.m.len * .56, 0, 0, 7); ctx.fill();
  if (c === player.car) drawUnderglow(c);
  ctx.drawImage(sp.cv, -sp.w / 2, -sp.h / 2, sp.w, sp.h);
  if (c.kind === 'police' && c.role === 'cop') { const on = Math.floor(c.siren * 8) % 2; ctx.fillStyle = on ? '#ff2a3a' : '#2a6bff'; ctx.fillRect(-c.m.wid / 2 + 4, -c.m.len * .02, c.m.wid / 2 - 4, 5); ctx.fillStyle = on ? '#2a6bff' : '#ff2a3a'; ctx.fillRect(0, -c.m.len * .02, c.m.wid / 2 - 4, 5); }
  if (c.hp <= 0) { ctx.fillStyle = 'rgba(0,0,0,.45)'; ctx.fillRect(-c.m.wid / 2, -c.m.len / 2, c.m.wid, c.m.len); }
  ctx.restore();
  if (c.rare && c.role === 'parked' && !save.rares.includes(c.rare)) { const s = 1 + Math.sin(time * 5) * .2; ctx.strokeStyle = `rgba(255,210,59,${.5 + Math.sin(time * 5) * .3})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(c.x, c.y, 44 * s, 0, 7); ctx.stroke(); }
  if (c.smoke > 0 && Math.random() < .3) parts.push({ x: c.x, y: c.y, vx: (Math.random() - .5) * 30, vy: -30 - Math.random() * 30, life: 1.2, col: c.hp <= 0 ? 'rgba(40,40,40,.5)' : 'rgba(120,120,130,.35)', size: 10 });
}
function drawPed(p) {
  if (artReady && ART[p.look]) {
    const im = ART[p.look], h = 30, w = h * im.width / im.height, bob = p.down > 0 ? 0 : Math.sin(p.step) * .06;
    ctx.save(); ctx.translate(p.x, p.y);
    ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(3, 4, 10, 8, 0, 0, 7); ctx.fill();
    ctx.rotate(p.down > 0 ? p.a + 1.4 : p.a + bob * 1.5);
    if (p.flash) ctx.filter = 'brightness(2.2)';
    ctx.drawImage(im, -w / 2, -h / 2 * (1 + bob), w, h * (1 + bob));
    ctx.filter = 'none';
    if (p.swing) { ctx.fillStyle = '#d9a27a'; ctx.beginPath(); ctx.arc(6, -17, 4, 0, 7); ctx.fill(); }
    ctx.restore();
  } else {
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.down > 0 ? p.a + 1.2 : p.a);
  ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(3, 4, 9, 7, 0, 0, 7); ctx.fill();
  if (p.down <= 0) { const sw = Math.sin(p.step) * 5; ctx.fillStyle = '#1a1a22'; ctx.fillRect(-6, -2 + sw, 4, 8); ctx.fillRect(2, -2 - sw, 4, 8); }
  if (p.swing) { ctx.fillStyle = p.skin; ctx.beginPath(); ctx.arc(5, -13, 3.5, 0, 7); ctx.fill(); }
  ctx.fillStyle = p.flash ? '#fff' : p.col; ctx.beginPath(); ctx.ellipse(0, 0, 9, 6, 0, 0, 7); ctx.fill();
  ctx.fillStyle = p.skin; ctx.beginPath(); ctx.arc(0, -1, 4.5, 0, 7); ctx.fill();
  ctx.restore();
  }
  if (p.ko && p.down > 0) { for (let k = 0; k < 3; k++) { const a = time * 5 + k * 2.1; ctx.fillStyle = '#ffd23b'; ctx.font = 'bold 10px system-ui'; ctx.textAlign = 'center'; ctx.fillText('★', p.x + Math.cos(a) * 11, p.y - 4 + Math.sin(a) * 5); } }
  if (p.mad > 0 && p.down <= 0) { ctx.fillStyle = '#ff4f6d'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center'; ctx.fillText('💢', p.x, p.y - 15); }
  else if (p.panic > 0 && p.down <= 0 && Math.sin(time * 10) > 0) { ctx.fillStyle = '#fff'; ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center'; ctx.fillText('!', p.x, p.y - 14); }
}
function drawHero() {
  const p = player;
  if (artReady) {
    const moving = Math.hypot(p.vx, p.vy) > 20, fr = moving ? ['hero1', 'hero2', 'hero3', 'hero2'][Math.floor(p.step / 1.6) % 4] : 'hero0', im = heroArt(fr), h = 36, w = h * im.width / im.height;
    ctx.save(); ctx.translate(p.x, p.y);
    ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(3, 5, 12, 9, 0, 0, 7); ctx.fill();
    ctx.rotate(p.a); ctx.drawImage(im, -w / 2, -h / 2, w, h);
    if (save.weapon !== 'fist') {
      const sw = p.punchT > 0 ? (1 - p.punchT / .26) : 0, ang = p.punchT > 0 ? -1.3 + sw * 2.4 : .5;
      ctx.save(); ctx.translate(9, -4); ctx.rotate(ang);
      if (save.weapon === 'bat') { ctx.fillStyle = '#c8955a'; ctx.beginPath(); ctx.moveTo(-1.5, 0); ctx.lineTo(1.5, 0); ctx.lineTo(3.5, -24); ctx.lineTo(-3.5, -24); ctx.closePath(); ctx.fill(); ctx.fillStyle = '#3a2a1a'; ctx.fillRect(-1.8, -2, 3.6, 6); }
      else { ctx.shadowColor = '#36f1ff'; ctx.shadowBlur = 10; ctx.fillStyle = '#1a2030'; ctx.fillRect(-2, -4, 4, 8); ctx.fillStyle = '#7ff6ff'; ctx.fillRect(-1.6, -22, 3.2, 18); ctx.shadowBlur = 0; }
      ctx.fillStyle = '#e0b08a'; ctx.beginPath(); ctx.arc(0, 2, 4, 0, 7); ctx.fill(); ctx.restore();
    } else if (p.punchT > 0) { const ext = 12 + (1 - p.punchT / .18) * 10, sx = p.hand ? 8 : -8; ctx.fillStyle = '#20263a'; ctx.fillRect(sx - 2.5, -ext, 5, ext - 4); ctx.fillStyle = '#e0b08a'; ctx.beginPath(); ctx.arc(sx, -ext - 2, 4.5, 0, 7); ctx.fill(); }
    ctx.restore();
    if (p.dizzy > 0) { ctx.fillStyle = '#ffd23b'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center'; ctx.fillText('✦', p.x + Math.cos(time * 9) * 12, p.y - 16); }
    ctx.strokeStyle = 'rgba(54,241,255,.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, 21 + Math.sin(time * 4) * 2, 0, 7); ctx.stroke();
    return;
  }
  ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a);
  ctx.fillStyle = 'rgba(0,0,0,.4)'; ctx.beginPath(); ctx.ellipse(3, 5, 11, 8, 0, 0, 7); ctx.fill();
  const sw = Math.sin(p.step) * 6; ctx.fillStyle = '#101018'; ctx.fillRect(-7, -2 + sw, 5, 10); ctx.fillRect(2, -2 - sw, 5, 10);
  ctx.fillStyle = '#1b2236'; ctx.beginPath(); ctx.ellipse(0, 0, 11, 7.5, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = '#36f1ff'; ctx.lineWidth = 2; ctx.stroke();
  ctx.fillStyle = '#2a3350'; ctx.beginPath(); ctx.arc(0, -1, 5.5, 0, 7); ctx.fill();
  if (p.punchT > 0) { const ext = 8 + (1 - p.punchT / .18) * 10, sx = p.hand ? 6 : -6; ctx.fillStyle = '#1b2236'; ctx.fillRect(sx - 2, -ext, 4, ext); ctx.fillStyle = '#f1c7a3'; ctx.beginPath(); ctx.arc(sx, -ext - 2, 4, 0, 7); ctx.fill(); }
  ctx.restore();
  if (p.dizzy > 0) { ctx.fillStyle = '#ffd23b'; ctx.font = 'bold 11px system-ui'; ctx.textAlign = 'center'; ctx.fillText('✦', p.x + Math.cos(time * 9) * 12, p.y - 14); }
  ctx.strokeStyle = 'rgba(54,241,255,.55)'; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(p.x, p.y, 18 + Math.sin(time * 4) * 2, 0, 7); ctx.stroke();
}
function drawWorld() {
  const sx = shake ? (Math.random() - .5) * shake : 0, sy = shake ? (Math.random() - .5) * shake : 0;
  ctx.setTransform(DPR * zoom, 0, 0, DPR * zoom, DPR * (VW / 2 - camX * zoom + sx), DPR * (VH / 2 - camY * zoom + sy));
  const hw = VW / 2 / zoom, hh = VH / 2 / zoom;
  const x0 = Math.floor((camX - hw) / T) - 1, x1 = Math.floor((camX + hw) / T) + 1, y0 = Math.floor((camY - hh) / T) - 1, y1 = Math.floor((camY + hh) / T) + 1;
  ctx.fillStyle = '#0b2a4a'; ctx.fillRect(camX - hw - T, camY - hh - T, hw * 2 + 2 * T, hh * 2 + 2 * T);
  drawGround(ctx, x0, y0, x1, y1, time);
  const vis = o => o.x > camX - hw - 160 && o.x < camX + hw + 160 && o.y > camY - hh - 160 && o.y < camY + hh + 160;
  // skids
  ctx.fillStyle = 'rgba(0,0,0,.35)';
  for (const s of skids) if (vis(s)) { ctx.save(); ctx.translate(s.x, s.y); ctx.rotate(s.a); ctx.fillRect(-11, -3, 5, 6); ctx.fillRect(6, -3, 5, 6); ctx.restore(); }
  drawMarkers(ctx);
  for (const f of fountains) if (vis(f)) drawFountain(ctx, f, time);
  for (const p of peds) if (vis(p)) drawPed(p);
  if (player.onFoot) drawHero();
  for (const c of cars) if (vis(c)) drawCar(c);
  drawPickups(vis);
  for (const t of trees) if (vis(t)) drawTree(ctx, t);
  for (const b of buildings) { const bx = (b.x + b.w / 2) * T, by = (b.y + b.h / 2) * T; if (Math.abs(bx - camX) < hw + b.w * T && Math.abs(by - camY) < hh + b.h * T) drawBuilding(ctx, b, null, night, time); }
  for (const p of parts) { ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 2)); ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(p.x, p.y, p.size * (p.col.startsWith('rgba') ? Math.max(.3, 2 - p.life) : 1), 0, 7); ctx.fill(); }
  ctx.globalAlpha = 1; drawPops();
  ctx.globalAlpha = 1;
  drawLighting(x0, y0, x1, y1, vis);
}
function drawLighting(x0, y0, x1, y1, vis) {
  if (night < .05) return;
  const lw = light.width, lh = light.height, s = .5 * zoom;
  lctx.setTransform(1, 0, 0, 1, 0, 0);
  lctx.globalCompositeOperation = 'source-over';
  lctx.clearRect(0, 0, lw, lh);
  lctx.fillStyle = `rgba(4,6,22,${night})`; lctx.fillRect(0, 0, lw, lh);
  lctx.globalCompositeOperation = 'destination-out';
  lctx.setTransform(s, 0, 0, s, lw / 2 - camX * s, lh / 2 - camY * s);
  const blob = (x, y, r, a) => { const g = lctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, `rgba(0,0,0,${a})`); g.addColorStop(1, 'rgba(0,0,0,0)'); lctx.fillStyle = g; lctx.beginPath(); lctx.arc(x, y, r, 0, 7); lctx.fill(); };
  for (const l of lamps) if (vis(l)) { blob(l.x - 40, l.y - 40, 190, .85); blob(l.x + 40, l.y + 40, 190, .85); }
  for (const b of buildings) if ((b.sign || b.tag) && vis({ x: (b.x + b.w / 2) * T, y: (b.y + b.h / 2) * T })) blob((b.x + b.w / 2) * T, (b.y + b.h / 2) * T, Math.max(b.w, b.h) * T * .65, .55);
  for (const c of cars) if (vis(c) && c.role !== 'parked' && c.hp > 0) { const f = fwdOf(c.a); for (let k = 1; k <= 3; k++) blob(c.x + f.x * (30 + k * 45), c.y + f.y * (30 + k * 45), 40 + k * 22, .55); }
  if (player.onFoot) blob(player.x, player.y, 120, .7);
  for (const m of activeMarkers()) if (vis(m)) blob(m.x, m.y, 120, .8);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.drawImage(light, 0, 0, lw, lh, 0, 0, cv.width, cv.height);
  // additive glows
  ctx.setTransform(DPR * zoom, 0, 0, DPR * zoom, DPR * (VW / 2 - camX * zoom), DPR * (VH / 2 - camY * zoom));
  ctx.globalCompositeOperation = 'lighter';
  const glow = (x, y, r, col) => { const g = ctx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, col); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
  for (const c of cars) if (vis(c)) {
    if (c.role === 'cop') { const on = Math.floor(c.siren * 8) % 2; glow(c.x, c.y, 120, on ? 'rgba(255,40,60,.45)' : 'rgba(40,100,255,.45)'); }
    if (c.boost) glow(c.x - fwdOf(c.a).x * 40, c.y - fwdOf(c.a).y * 40, 50, 'rgba(54,241,255,.6)');
  }
  for (const l of lamps) if (vis(l)) glow(l.x, l.y, 60, `rgba(255,200,120,${.18 * night})`);
  ctx.globalCompositeOperation = 'source-over';
}

// ---------- loop ----------
let last = performance.now(), frameN = 0, kmAcc = 0, nosAcc = 0, curDist = 0;
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000); last = now;
  if (!paused) {
    time += dt; frameN++;
    night = .45 + .2 * Math.sin(time / 90);
    stepPlayer(dt);
    for (const c of cars) {
      if (c.role === 'traffic') stepTrafficAI(c, dt);
      else if (c.role === 'cop') stepCopAI(c, dt);
      else if (c.role === 'racer') stepRacerAI(c, dt);
      else if (c.role === 'target') stepTargetAI(c, dt);
      else if (c.role === 'parked') { c.throttle = 0; c.steer = 0; c.hand = 1; c.brake = 1; }
      stepCar(c, dt);
    }
    stepCollisions();
    stepPeds(dt);
    if (frameN % 30 === 0) { spawnTraffic(); spawnPeds(); spawnCops(); spawnPickups(); }
    stepPickups();
    stepWanted(dt);
    stepMission(dt);
    stepDrift(dt);
    if (player.car) { const km = player.car.speed * dt / 33120; save.stats.km = (save.stats.km || 0) + km; kmAcc += km; if (kmAcc >= .5) { ev('km', kmAcc); kmAcc = 0; } if (player.car.boost) { nosAcc += dt; if (nosAcc >= 1) { ev('nitro', 1); nosAcc -= 1; } } }
    const dn = distOfXY(me().x, me().y); if (dn !== curDist) { curDist = dn; toast('📍 ' + (DISTRICTS[dn][LANG] || DISTRICTS[dn].en), 1600); }
    for (let i = pops.length - 1; i >= 0; i--) { const p = pops[i]; p.t -= dt; p.y -= 40 * dt; if (p.t <= 0) pops.splice(i, 1); }
    for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i]; p.x += p.vx * dt; p.y += p.vy * dt; p.life -= dt; if (p.life <= 0) parts.splice(i, 1); }
    for (const c of cars) { c.x = Math.max(20, Math.min(W * T - 20, c.x)); c.y = Math.max(20, Math.min(H * T - 20, c.y)); }
    stepCamera(dt);
    engineSound();
  }
  drawWorld();
  drawHUD(dt);
  if (typeof musicTick === 'function') musicTick();
  requestAnimationFrame(frame);
}

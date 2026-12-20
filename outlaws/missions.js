// NEON OUTLAWS · missions (side + story), garage, markers
'use strict';
const MARKERS = [];
(function placeMarkers() {
  for (let d = 0; d < 4; d++) {
    const add = (type, n) => { for (let k = 0; k < n; k++) { const p = roadNear(randomCurb(null, 0, true, d)); MARKERS.push({ type, x: p.x, y: p.y, d }); } };
    add('taxi', 1); add('deliv', 1); add('race', 1); add('getaway', 1);
    add(['drift', 'trial', 'drift', 'trial'][d], 1);
  }
  MARKERS.push({ type: 'garage', x: GARAGE.x, y: GARAGE.y, d: 0 });
  for (const b of buildings) if (b.tag === 'shop') { const p = doorOf(b); MARKERS.push({ type: 'shop', x: p.x, y: p.y, d: distOfXY(p.x, p.y) }); }
})();
function placeDistrictMarkers() {} // markers already exist; they show once the district opens
const MK = { taxi: ['🚕', '#ffd23b'], deliv: ['📦', '#ff9b3b'], race: ['🏁', '#3bff9b'], getaway: ['💰', '#ff3b5c'], drift: ['🛞', '#ff3fa4'], trial: ['⏱', '#36f1ff'], garage: ['🔧', '#36f1ff'], shop: ['🛒', '#3bff9b'], target: ['', '#ffd23b'], safe: ['🏠', '#ff3fa4'], cp: ['', '#3bff9b'], story: ['⭐', '#c46bff'], car: ['', '#ff3fa4'] };
let mission = null;
function freeMarkers() { const list = MARKERS.filter(m => unlocked[m.d]); const s = storySpot(); if (s) list.push(s); return list; }
function activeMarkers() {
  if (mission) return mission.target ? [{ x: mission.target.x, y: mission.target.y, type: mission.markType || 'target' }] : [];
  return freeMarkers();
}
function drawMarkers(c) {
  for (const m of activeMarkers()) {
    const [icon, col] = MK[m.type] || MK.target, pul = 1 + Math.sin(time * 4) * .08, r = (m.type === 'cp' ? 100 : m.type === 'car' ? 54 : 62) * pul;
    c.fillStyle = col + '22'; c.beginPath(); c.arc(m.x, m.y, r, 0, 7); c.fill();
    c.strokeStyle = col; c.lineWidth = m.type === 'story' ? 6 : 4; c.setLineDash([14, 10]); c.lineDashOffset = -time * 40; c.beginPath(); c.arc(m.x, m.y, r, 0, 7); c.stroke(); c.setLineDash([]);
    if (m.type === 'shop' && artReady) { const s = 54, bob = Math.sin(time * 3) * 4; c.drawImage(ART.i_box, m.x - s / 2, m.y - s / 2 - 8 + bob, s, s); c.font = '900 13px system-ui'; c.textAlign = 'center'; c.fillStyle = '#3bff9b'; c.fillText('SHOP', m.x, m.y + 30); continue; }
    if (icon) { c.font = '34px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(icon, m.x, m.y - 2 + Math.sin(time * 3) * 4); }
  }
  if (mission && mission.cps) { const n = mission.cps[mission.cpi + 1]; if (n) { c.strokeStyle = 'rgba(59,255,155,.35)'; c.lineWidth = 3; c.beginPath(); c.arc(n.x, n.y, 70, 0, 7); c.stroke(); } }
  if (mission) { c.globalAlpha = .55; c.font = '30px system-ui'; c.textAlign = 'center'; c.fillText('🔧', GARAGE.x, GARAGE.y); c.globalAlpha = 1; }
}

// ---------- offers ----------
let offer = null, offerCool = 0, garageArmed = false, shopArmed = true;
function stepMission(dt) {
  offerCool = Math.max(0, offerCool - dt);
  const p = me();
  if (!mission) {
    if (dist(GARAGE, p) > 220) garageArmed = true;
    if (MARKERS.every(m => m.type !== 'shop' || dist(m, p) > 220)) shopArmed = true;
    let found = null;
    for (const m of freeMarkers()) if (dist(m, p) < 80) found = m;
    if (found && found.type === 'shop') { if (shopArmed && (player.onFoot || player.car.speed < 120)) { shopArmed = false; openShop(); } return; }
    if (found && found.type === 'garage') { if (garageArmed && !player.onFoot && player.car.speed < 120) { garageArmed = false; openGarage(); } return; }
    if (found && found !== offer && offerCool <= 0) { offer = found; showOffer(found); }
    if (!found && offer) { offer = null; hideOffer(); }
    return;
  }
  const M = mission;
  if (M.timer !== undefined) { M.timer -= dt; if (M.timer <= 0) return missionFail(L(M.type === 'taxi' ? 'taxiLate' : 'timeUp')); }
  if (M.needCar && player.onFoot && M.type !== 'steal') { M.footT = (M.footT || 0) + dt; if (M.footT > 15) return missionFail(L('leftCar')); } else M.footT = 0;
  M.tick(dt);
}
const SIDE = { // repeatable side missions
  taxi: { t: 'taxi', p: { n: 5 }, pay: 300, xp: 120 }, deliv: { t: 'deliv', p: { n: 3, mul: 1 }, pay: 150, xp: 100 },
  race: { t: 'race', p: { cps: 9, rivals: [['sports', '#ff3b5c'], ['muscle', '#36f1ff']], skill: .9 }, pay: 900, xp: 160 },
  getaway: { t: 'getaway', p: { stars: 3 }, pay: 650, xp: 150 }, drift: { t: 'drift', p: { score: 4000, time: 60 }, pay: 600, xp: 140 }, trial: { t: 'trial', p: { cps: 8 }, pay: 600, xp: 140 } };
function startMission(type) {
  hideOffer(); offer = null;
  let def = SIDE[type], story = false;
  if (type === 'story') { const cur = storyCur(); if (!cur) return; def = cur.m; story = true; }
  if (def.t !== 'steal' && player.onFoot) return toast(L('needCar'));
  if (wanted.stars && !['getaway', 'escape'].includes(def.t)) return toast(L('loseCopsFirst'));
  if (def.t === 'race' && type !== 'story') { const lvl = save.lv || 1; def = { ...def, p: { ...def.p, skill: Math.min(1.02, .84 + lvl * .01) } }; }
  ({ taxi: startTaxi, deliv: startDeliv, race: startRace, getaway: startGetaway, escape: startEscape, steal: startSteal, drift: startDrift, trial: startTrial, follow: startFollow, takedown: startTakedown })[def.t](def.p);
  mission.def = def; mission.story = story; mission.pay = def.pay; mission.xp = def.xp;
  sfx('start');
}
function missionDone(extra, msg) {
  const M = mission; const pay = (M.pay || 0) + (extra || 0);
  save.cash += pay; save.stats.missions = (save.stats.missions || 0) + 1; save.stats.best = Math.max(save.stats.best, save.cash);
  addXP(M.xp || 80);
  bigMsg(L('passed'), (msg ? msg + ' · ' : '') + '+$' + pay.toLocaleString() + ' · +' + (M.xp || 80) + 'XP', '#3bff9b'); sfx('cash');
  const story = M.story;
  endMission(); ev('mission');
  if (story) storyAdvance();
  persist();
}
function missionFail(msg) {
  if (!mission) return;
  bigMsg(L('failed'), msg + (mission.story ? ' · ' + L('retry') : ''), '#ff3b5c'); sfx('fail');
  endMission();
}
function endMission() {
  if (mission && mission.cleanup) mission.cleanup();
  mission = null; setMissionText(''); offerCool = 4;
}
const arrived = (t, r = 95) => dist(me(), t) < r && (player.onFoot || player.car.speed < 70);
function routeFrom(x, y, n) { // n checkpoints along open roads
  const route = []; let cur = nodeOf(x, y), came = -1, guard = 0;
  while (route.length < n && guard++ < 200) {
    const nb = chooseDir(cur.i, cur.j, came < 0 ? 4 : came); if (!nb) break;
    let nx = cur.i, ny = cur.j; const steps = 1 + (route.length % 2);
    for (let s2 = 0; s2 < steps; s2++) { const ti = nx + DIRS[nb[2]][0], tj = ny + DIRS[nb[2]][1]; if (ti < 0 || tj < 0 || ti >= G || tj >= G || !nodeOpen(ti, tj)) break; nx = ti; ny = tj; }
    if (nx === cur.i && ny === cur.j) { came = -1; continue; }
    cur = { i: nx, j: ny }; came = nb[2]; route.push(nodePos(nx, ny));
  }
  return route;
}

// ---------- taxi ----------
function startTaxi(p) {
  const N = p.n || 5;
  const M = mission = { type: 'taxi', needCar: true, fares: 0, stage: 'pick' };
  const next = () => { M.stage = 'pick'; M.target = randomCurb(me(), 700); M.markType = 'target'; M.timer = undefined; M.pax = makePed(M.target.x, M.target.y); M.pax.sp = 0; peds.push(M.pax); setMissionText(L('taxiPick', M.fares + 1, N)); };
  next();
  M.tick = () => {
    if (M.stage === 'pick' && arrived(M.target)) {
      const i = peds.indexOf(M.pax); if (i >= 0) peds.splice(i, 1);
      M.stage = 'drop'; M.from = { x: me().x, y: me().y }; M.target = randomCurb(me(), 1700); M.markType = 'target';
      M.timer = Math.round(dist(M.from, M.target) / 330 + 14); setMissionText(L('taxiDrop')); sfx('door');
    } else if (M.stage === 'drop' && arrived(M.target)) {
      const pay = Math.round(40 + dist(M.from, M.target) / 18 + M.timer * 3);
      M.fares++; save.cash += pay; save.stats.taxi++; toast(L('fare', pay), 2000); sfx('cash'); ev('fare');
      if (M.fares >= N) missionDone(0, L('taxiAll')); else next();
    }
  };
  M.cleanup = () => { if (M.pax) M.pax.sp = 50; };
}
// ---------- delivery ----------
function startDeliv(p) {
  const N = p.n || 3, M = mission = { type: 'deliv', needCar: true, n: 0 };
  const drops = []; let prev = me();
  for (let k = 0; k < N; k++) { const d = randomCurb(prev, 900); drops.push(d); prev = d; }
  let total = dist(me(), drops[0]); for (let k = 1; k < N; k++) total += dist(drops[k - 1], drops[k]);
  M.target = drops[0]; M.markType = 'target';
  M.timer = Math.round((total / 300 + 8 * N) * (p.mul || 1));
  if (p.stars) setStars(p.stars);
  setMissionText(L('delivTo', 1, N));
  M.tick = () => {
    if (arrived(M.target)) {
      M.n++; save.cash += 100; toast('📦 +$100', 1500); sfx('cash'); ev('drop');
      if (M.n >= N) { save.stats.deliv++; return missionDone(Math.round(M.timer * 4), L('delivAll')); }
      M.target = drops[M.n]; setMissionText(L('delivTo', M.n + 1, N)); M.timer += 5;
    }
  };
}
// ---------- getaway / escape ----------
function startGetaway(p) {
  const M = mission = { type: 'getaway', needCar: true };
  setStars(p.stars || 3);
  const dest = unlocked[3] ? SAFE : randomCurb(me(), 2600);
  M.target = dest; M.markType = 'safe';
  setMissionText(L('getawayGo'));
  M.tick = () => { if (dist(me(), dest) < 120) { const st = wanted.stars; save.stats.getaway++; clearWanted(); if (st >= 3) ev('escape3'); missionDone(st * 100, L('safeHome')); } };
}
function startEscape(p) {
  const M = mission = { type: 'escape', needCar: true, need: p.stars };
  setStars(p.stars); M.target = null;
  setMissionText(L('escapeGo', '★'.repeat(p.stars)));
  M.tick = () => { if (wanted.stars === 0) { if (M.need >= 3) ev('escape3'); if (M.need >= 5) save.stats.esc5 = (save.stats.esc5 || 0) + 1; missionDone(0, L('escaped')); } };
}
function onEscaped() { const s0 = wanted._from || 0; if (!mission && s0 >= 3) ev('escape3'); if (!mission && s0 >= 5) save.stats.esc5 = (save.stats.esc5 || 0) + 1; }
// ---------- steal ----------
function startSteal(p) {
  const M = mission = { type: 'steal', needCar: true, stage: 'get' };
  const spot = randomCurb(me(), 1500);
  const car = makeCar(p.kind, spot.x, spot.y, 0, { color: p.color, role: 'parked', target: true });
  cars.push(car); M.car = car; M.target = car; M.markType = 'car';
  setMissionText(L('stealGet'));
  M.tick = () => {
    if (car.hp <= 0) return missionFail(L('carWrecked'));
    if (M.stage === 'get' && player.car === car) { M.stage = 'bring'; M.target = GARAGE; M.markType = 'target'; if (p.stars) setStars(p.stars); setMissionText(L('stealBring')); garageArmed = false; }
    else if (M.stage === 'bring' && player.car !== car) setMissionText(L('stealBack'));
    else if (M.stage === 'bring' && player.car === car) {
      setMissionText(wanted.stars ? L('loseCopsFirst') : L('stealBring'));
      if (dist(car, GARAGE) < 130 && car.speed < 90 && !wanted.stars) { player.car = null; player.onFoot = true; player.x = GARAGE.x + 70; player.y = GARAGE.y; const i = cars.indexOf(car); if (i >= 0) cars.splice(i, 1); missionDone(Math.round(car.hp * 3), L('delivered')); }
    }
  };
  M.cleanup = () => { car.target = false; };
}
// ---------- drift ----------
function startDrift(p) {
  const M = mission = { type: 'drift', needCar: true, score: 0, goal: p.score, timer: p.time };
  M.target = null; setMissionText(L('driftGo', 0, p.score));
  M.tick = () => { setMissionText(L('driftGo', M.score + Math.round(drift.combo), M.goal)); if (M.score >= M.goal) missionDone(0, L('driftDone')); };
}
// ---------- time trial ----------
function startTrial(p) {
  const M = mission = { type: 'trial', needCar: true, cpi: 0 };
  M.cps = routeFrom(me().x, me().y, p.cps || 8);
  let total = dist(me(), M.cps[0]); for (let k = 1; k < M.cps.length; k++) total += dist(M.cps[k - 1], M.cps[k]);
  M.timer = Math.round(total / 470 + 6); M.target = M.cps[0]; M.markType = 'cp';
  M.tick = () => {
    if (dist(me(), M.target) < 110) { M.cpi++; sfx('cp'); M.timer += 1.5; if (M.cpi >= M.cps.length) return missionDone(Math.round(M.timer * 15), L('trialDone')); M.target = M.cps[M.cpi]; }
    setMissionText(L('trialStat', M.cpi, M.cps.length));
  };
}
// ---------- follow ----------
function spawnTargetCar(kind, color, cruise, minD) {
  const p = me(); let best = null;
  for (let k = 0; k < 80; k++) { const i = ri(0, G - 1), j = ri(0, G - 1); if (!nodeOpen(i, j)) continue; const q = nodePos(i, j), d = dist(q, p); if (d > minD && d < minD + 700) { best = { i, j, q }; break; } }
  if (!best) { const n = nodeOf(p.x, p.y); best = { i: n.i, j: n.j, q: nodePos(n.i, n.j) }; }
  const nb = chooseDir(best.i, best.j, 4) || [best.i, best.j, 0];
  const c = makeCar(kind, best.q.x, best.q.y, [0, Math.PI / 2, Math.PI, -Math.PI / 2][nb[2]], { color, role: 'target' });
  c.ai = { to: { i: nb[0], j: nb[1] }, dir: nb[2], cruise };
  cars.push(c); return c;
}
function startFollow(p) {
  const M = mission = { type: 'follow', needCar: true, left: p.time, lost: 0 };
  const c = spawnTargetCar('sedan', '#101114', p.cruise, 350); M.car = c; M.target = c; M.markType = 'car'; M.started = false;
  M.tick = dt => {
    const d = dist(me(), c);
    if (!M.started) { setMissionText(L('followFind')); if (d < 500) M.started = true; return; }
    if (d > 700) { M.lost += dt; if (M.lost > 6) return missionFail(L('lostHim')); setMissionText(L('followClose', Math.ceil(6 - M.lost))); }
    else { M.lost = Math.max(0, M.lost - dt); M.left -= dt; setMissionText(L('followStat', Math.ceil(M.left))); }
    if (d < 70) { M.spot = (M.spot || 0) + dt; if (M.spot > 1.5) return missionFail(L('spotted')); } else M.spot = 0;
    if (M.left <= 0) missionDone(0, L('followDone'));
  };
  M.cleanup = () => { c.role = 'traffic'; };
}
// ---------- takedown ----------
function startTakedown(p) {
  const M = mission = { type: 'takedown', needCar: true, timer: p.time };
  const c = spawnTargetCar(p.kind, p.color, MODELS[p.kind].max * .7, 400); c.flee = true; c.up = { eng: 0, grip: 0, nos: 0, arm: 1 };
  M.car = c; M.target = c; M.markType = 'car';
  M.tick = () => { setMissionText(L('takedownStat', Math.round(c.hp))); if (c.hp <= 0) { c.role = 'parked'; missionDone(0, L('takenDown')); } };
  M.cleanup = () => { if (c.hp > 0) c.role = 'traffic'; c.flee = false; };
}
function stepTargetAI(c, dt) {
  const ai = c.ai; if (!ai) return;
  if (c.hp <= 0) { c.throttle = 0; c.brake = 1; return; }
  const t = laneTarget(ai);
  if (dist(c, t) < 50) {
    let nb;
    if (c.flee) { const p = me(), pn = nodeOf(p.x, p.y), opts = nodeNeighbors(ai.to.i, ai.to.j).filter(o => o[2] !== (ai.dir + 2) % 4); opts.sort((a, b) => (Math.abs(b[0] - pn.i) + Math.abs(b[1] - pn.j)) - (Math.abs(a[0] - pn.i) + Math.abs(a[1] - pn.j)) + (Math.random() - .5)); nb = opts[0] || chooseDir(ai.to.i, ai.to.j, ai.dir); }
    else nb = chooseDir(ai.to.i, ai.to.j, ai.dir);
    if (nb) { ai.to = { i: nb[0], j: nb[1] }; ai.dir = nb[2]; }
  }
  driveTo(c, laneTarget(ai), ai.cruise, dt, !c.flee);
}
// ---------- race ----------
function startRace(p) {
  const M = mission = { type: 'race', needCar: true, cpi: 0, count: 3.5, place: 1 };
  M.cps = routeFrom(me().x, me().y, p.cps || 9); M.target = M.cps[0]; M.markType = 'cp';
  const pc = player.car, f = fwdOf(pc.a), side = fwdOf(pc.a + Math.PI / 2);
  pc.vx = pc.vy = 0;
  M.rivals = (p.rivals || [['sports', '#ff3b5c'], ['muscle', '#36f1ff']]).map(([k, col], i) => {
    const c = makeCar(k, pc.x + side.x * (i ? -46 : 46) - f.x * 20, pc.y + side.y * (i ? -46 : 46) - f.y * 20, pc.a, { color: col, role: 'racer' });
    c.race = { cpi: 0, skill: (p.skill || .9) + i * .04 }; cars.push(c); return c;
  });
  setMissionText(L('raceReady'));
  M.tick = dt => {
    if (M.count > 0) { M.count -= dt; pc.throttle = 0; pc.brake = 1; pc.vx *= .5; pc.vy *= .5; for (const r of M.rivals) { r.vx = r.vy = 0; } const n = Math.ceil(M.count); if (n !== M.lastN) { M.lastN = n; bigMsg(n > 0 ? String(n) : 'GO!', '', '#3bff9b', 700); sfx(n > 0 ? 'beep' : 'go'); } return; }
    if (dist(me(), M.target) < 110) { M.cpi++; sfx('cp'); if (M.cpi >= M.cps.length) return finishRace(); M.target = M.cps[M.cpi]; }
    const prog = c => c.race ? c.race.cpi * 1e5 - dist(c, M.cps[Math.min(c.race.cpi, M.cps.length - 1)]) : M.cpi * 1e5 - dist(me(), M.target);
    M.place = 1 + M.rivals.filter(r => prog(r) > prog({})).length;
    setMissionText(L('raceStat', M.cpi, M.cps.length, M.place));
  };
  M.cleanup = () => { for (const r of M.rivals) { r.role = 'traffic'; r.ai = { to: nodeOf(r.x, r.y), dir: 0, cruise: 220 }; r.race = null; } };
}
function stepRacerAI(c, dt) {
  const M = mission; if (!M || M.type !== 'race') { c.role = 'traffic'; return; }
  if (M.count > 0) { c.throttle = 0; c.brake = 1; return; }
  const R = c.race; if (R.cpi >= M.cps.length) { c.throttle = 0; c.brake = 1; return; }
  const t = M.cps[R.cpi];
  if (dist(c, t) < 120) R.cpi++;
  const lead = (R.cpi - M.cpi);
  const cruise = c.m.max * R.skill * (lead > 0 ? .86 : lead < 0 ? 1.08 : 1);
  driveTo(c, t, cruise, dt, false);
}
function finishRace() {
  const M = mission, place = 1 + M.rivals.filter(r => r.race.cpi >= M.cps.length).length;
  save.stats.races++;
  if (place === 1) { save.stats.wins++; ev('raceWin'); missionDone(0, L('race1')); }
  else if (place === 2 && !M.story) { M.pay = Math.round(M.pay / 3); missionDone(0, L('race2')); }
  else missionFail(place === 2 ? L('race2need1') : L('race3'));
}

// ---------- garage ----------
const UPG = [['eng', '🔥'], ['grip', '🛞'], ['nos', '⚡'], ['arm', '🛡']];
const UPG_COST = [400, 900, 1600];
const PAINTS = ['#d83a3a', '#ff7a1a', '#ffd23b', '#3bff7a', '#36f1ff', '#2f6bff', '#9b4bff', '#ff4fb8', '#f2f2f2', '#15171c', '#8a8f99', '#c8a24a'];
function openGarage() { paused = true; sfx('door'); renderGarage('main'); document.getElementById('garage').hidden = false; }
function closeGarage() { document.getElementById('garage').hidden = true; paused = false; last = performance.now(); }
function storeCurrent() {
  const c = player.car; if (!c) return;
  if (c.kind === 'police') return toast(L('noCops'));
  if (c.target) return toast(L('notNow'));
  if (c.entry) return toast(L('alreadyOwned'));
  if (save.owned.length >= 12) return toast(L('garageFull'));
  const e = { kind: c.kind, color: c.color, up: { ...c.up }, rare: c.rare || null };
  save.owned.push(e); c.entry = e; c.owned = true;
  if (c.rare && !save.rares.includes(c.rare)) { save.rares.push(c.rare); save.cash += 500; addXP(200); toast(L('rareStored'), 2600); sfx('cash'); }
  else toast(L('stored'), 1600);
  checkAch(); persist(); renderGarage('main');
}
function takeOut(idx) {
  const e = save.owned[idx];
  if (player.car) { const old = player.car; if (old.target) return toast(L('notNow')); const i = cars.indexOf(old); if (i >= 0 && old.entry) cars.splice(i, 1); else old.role = 'parked'; player.car = null; player.onFoot = true; }
  for (let i = cars.length - 1; i >= 0; i--) if (cars[i].entry === e) cars.splice(i, 1);
  const c = makeCar(e.kind, GARAGE.x, GARAGE.y + 30, Math.PI, { color: e.color, up: e.up, entry: e, rare: e.rare, role: 'player' });
  cars.push(c); player.x = c.x; player.y = c.y; enterCar(c); garageArmed = false;
  renderGarage('main');
}
function buy(kind) {
  const m = MODELS[kind];
  if ((save.lv || 1) < LV_REQ[kind]) return toast(L('needLv', LV_REQ[kind]));
  if (save.cash < m.price) return toast(L('noCash'));
  if (save.owned.length >= 12) return toast(L('garageFull'));
  save.cash -= m.price;
  save.owned.push({ kind, color: m.color, up: { eng: 0, grip: 0, nos: 0, arm: 0 } });
  persist(); sfx('cash'); takeOut(save.owned.length - 1); toast(L('bought', m.name), 1800); checkAch();
}
function sell(idx) {
  if (save.owned.length <= 1) return;
  const e = save.owned[idx]; if (e.quxo) return; if (player.car && player.car.entry === e) return toast(L('notNow'));
  const val = Math.round(MODELS[e.kind].price * .5 + (e.rare ? 2000 : 0));
  if (!confirm(L('sellQ', val))) return;
  save.owned.splice(idx, 1); save.cash += val;
  for (let i = cars.length - 1; i >= 0; i--) if (cars[i].entry === e) cars.splice(i, 1);
  persist(); renderGarage('main');
}
function upgrade(key) {
  const c = player.car; if (!c || !c.entry) return toast(L('storeFirst'));
  const lv = c.entry.up[key] || 0; if (lv >= 3) return;
  const cost = UPG_COST[lv]; if (save.cash < cost) return toast(L('noCash'));
  save.cash -= cost; c.entry.up[key] = lv + 1; c.up = { ...c.entry.up }; sfx('cash'); checkAch(); persist(); renderGarage('tune');
}
function paint(col) {
  const c = player.car; if (!c || !c.entry) return toast(L('storeFirst'));
  if (save.cash < 150) return toast(L('noCash'));
  save.cash -= 150; c.color = col; c.entry.color = col; sfx('cash'); persist(); renderGarage('paint');
}
function repair() {
  const c = player.car; if (!c) return;
  const cost = Math.ceil((100 - c.hp) * 3); if (cost <= 0) return toast(L('noDamage'));
  if (save.cash < cost) return toast(L('noCash'));
  save.cash -= cost; c.hp = 100; c.smoke = 0; c.nitroFuel = 1; sfx('cash'); persist(); renderGarage('main');
}
const carName = o => o.rare ? '⭐ ' + RARE.find(r => r.id === o.rare).name : MODELS[o.kind].name;
function renderGarage(tab) {
  const el = document.getElementById('gbody'), c = player.car, lv = save.lv || 1;
  document.querySelectorAll('#garage [data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  document.getElementById('gcash').textContent = '$' + save.cash.toLocaleString();
  let h = '';
  if (tab === 'main') {
    if (c) {
      const own = !!c.entry;
      h += `<div class="gcar"><div class="gname">${c.rare ? '⭐ ' + RARE.find(r => r.id === c.rare).name : c.m.name}</div><div class="gsub">HP ${Math.round(c.hp)}% · ${own ? L('owned') : L('notOwned')}</div>
      <div class="grow">${own ? '' : `<button onclick="storeCurrent()">${L('store')}</button>`}<button onclick="repair()">${L('repair')} $${Math.ceil((100 - c.hp) * 3)}</button></div></div>`;
    }
    h += `<h4>${L('myCars')} (${save.owned.length}/12)</h4><div class="glist">` + save.owned.map((o, i) => `<div class="gitem"><i style="background:${o.color}"></i>${carName(o)}<small>${MODELS[o.kind].name}</small><span class="grow2"><button onclick="takeOut(${i})">${L('takeOut')}</button>${save.owned.length > 1 && !o.quxo ? `<button class="gs" onclick="sell(${i})">${L('sell')}</button>` : ''}</span></div>`).join('') + '</div>';
  } else if (tab === 'shop') {
    h += '<div class="glist">' + SHOP_ORDER.filter(k => MODELS[k].price > 0).map(k => { const m = MODELS[k], lock = lv < LV_REQ[k]; return `<button class="gitem ${lock ? 'dim' : ''}" onclick="buy('${k}')"><i style="background:${m.color}"></i>${m.name}<small>${lock ? '🔒 Lv ' + LV_REQ[k] : '$' + m.price.toLocaleString()} · ${L('spd')} ${Math.round(m.max / 9.2)} · ${L('acc')} ${Math.round(m.acc / 8.2)}</small></button>`; }).join('') + '</div>';
  } else if (tab === 'tune') {
    if (!c || !c.entry) h += `<p class="gnote">${L('storeFirst')}</p>`;
    else h += UPG.map(([k, ic]) => { const l2 = c.entry.up[k] || 0; return `<div class="gup"><span>${ic} ${L('up_' + k)}</span><b>${'■'.repeat(l2)}${'□'.repeat(3 - l2)}</b><button ${l2 >= 3 ? 'disabled' : ''} onclick="upgrade('${k}')">${l2 >= 3 ? 'MAX' : '$' + UPG_COST[l2]}</button></div>`; }).join('');
  } else if (tab === 'paint') {
    if (!c || !c.entry) h += `<p class="gnote">${L('storeFirst')}</p>`;
    else h += `<p class="gnote">${L('paintCost')}</p><div class="gpaint">` + PAINTS.map(p => `<button style="background:${p}" onclick="paint('${p}')" aria-label="${p}"></button>`).join('') + '</div>';
  } else if (tab === 'col') {
    h += `<p class="gnote">${L('colNote')} (${save.rares.length}/${RARE.length})</p><div class="glist">` + RARE.map((r, k) => { const got = save.rares.includes(r.id); return `<div class="gitem ${got ? '' : 'dim'}"><i style="background:${got ? r.color : '#333'}"></i>${got ? r.name : '???'}<small>${got ? MODELS[r.kind].name : L('hiddenIn', DISTRICTS[k % 4][LANG] || DISTRICTS[k % 4].en)}</small></div>`; }).join('') + '</div>';
  }
  el.innerHTML = h;
}

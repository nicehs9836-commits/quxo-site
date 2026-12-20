// NEON OUTLAWS · missions, garage, markers
'use strict';
const MARKERS = [];
(function placeMarkers() {
  const add = (type, near, n) => { for (let k = 0; k < n; k++) { const p = roadNear(randomCurb(near, k ? 900 : 0)); MARKERS.push({ type, x: p.x, y: p.y }); } };
  add('taxi', null, 3); add('deliv', null, 3); add('getaway', null, 2);
  MARKERS.push({ type: 'race', x: CLUB.x, y: CLUB.y });
  MARKERS.push({ type: 'garage', x: GARAGE.x, y: GARAGE.y });
})();
const MK = { taxi: ['🚕', '#ffd23b'], deliv: ['📦', '#ff9b3b'], race: ['🏁', '#3bff9b'], getaway: ['💰', '#ff3b5c'], garage: ['🔧', '#36f1ff'], target: ['', '#ffd23b'], safe: ['🏠', '#ff3fa4'], cp: ['', '#3bff9b'] };
let mission = null;
function activeMarkers() {
  if (mission) return mission.target ? [{ ...mission.target, type: mission.markType || 'target' }] : [];
  return MARKERS;
}
function drawMarkers(c) {
  for (const m of activeMarkers()) {
    const [icon, col] = MK[m.type] || MK.target, pul = 1 + Math.sin(time * 4) * .08, r = (m.type === 'cp' ? 100 : 62) * pul;
    c.fillStyle = col + '22'; c.beginPath(); c.arc(m.x, m.y, r, 0, 7); c.fill();
    c.strokeStyle = col; c.lineWidth = 4; c.setLineDash([14, 10]); c.lineDashOffset = -time * 40; c.beginPath(); c.arc(m.x, m.y, r, 0, 7); c.stroke(); c.setLineDash([]);
    if (icon) { c.font = '34px system-ui'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(icon, m.x, m.y - 2 + Math.sin(time * 3) * 4); }
  }
  if (mission && mission.type === 'race' && mission.cps) { // next-next checkpoint preview
    const n = mission.cps[mission.cpi + 1]; if (n) { c.strokeStyle = 'rgba(59,255,155,.35)'; c.lineWidth = 3; c.beginPath(); c.arc(n.x, n.y, 70, 0, 7); c.stroke(); }
  }
  // garage door always visible during free roam
  if (mission) { const [i, col] = MK.garage; c.globalAlpha = .55; c.font = '30px system-ui'; c.textAlign = 'center'; c.fillText(i, GARAGE.x, GARAGE.y); c.globalAlpha = 1; }
}

// ---------- start / end ----------
let offer = null, offerCool = 0, garageArmed = false;
function stepMission(dt) {
  offerCool = Math.max(0, offerCool - dt);
  const p = me();
  if (!mission) {
    let found = null;
    for (const m of MARKERS) if (dist(m, p) < 80) found = m;
    if (dist(GARAGE, p) > 220) garageArmed = true;
    if (found && found.type === 'garage') { if (garageArmed && !player.onFoot && player.car.speed < 120) { garageArmed = false; openGarage(); } return; }
    if (found && found !== offer && offerCool <= 0) { offer = found; showOffer(found); }
    if (!found && offer) { offer = null; hideOffer(); }
    return;
  }
  const M = mission;
  if (M.timer !== undefined) { M.timer -= dt; if (M.timer <= 0) return missionFail(L(M.type === 'taxi' ? 'taxiLate' : 'timeUp')); }
  if (M.needCar && player.onFoot && M.type !== 'race') { M.footT = (M.footT || 0) + dt; if (M.footT > 15) return missionFail(L('leftCar')); } else M.footT = 0;
  M.tick(dt);
}
function startMission(type) {
  hideOffer(); offer = null;
  if (type !== 'garage' && player.onFoot) return toast(L('needCar'));
  if (wanted.stars && type !== 'getaway') return toast(L('loseCopsFirst'));
  const fn = { taxi: startTaxi, deliv: startDeliv, race: startRace, getaway: startGetaway }[type];
  fn(); sfx('start');
}
function missionDone(pay, msg) {
  save.cash += pay; save.stats.best = Math.max(save.stats.best, save.cash);
  bigMsg(L('passed'), (msg ? msg + ' · ' : '') + '+$' + pay.toLocaleString(), '#3bff9b'); sfx('cash');
  endMission(); persist();
}
function missionFail(msg) {
  if (!mission) return;
  bigMsg(L('failed'), msg, '#ff3b5c'); sfx('fail');
  endMission();
}
function endMission() {
  if (mission && mission.cleanup) mission.cleanup();
  mission = null; setMissionText(''); offerCool = 4;
}
const arrived = (t, r = 95) => dist(me(), t) < r && (player.onFoot || player.car.speed < 70);

// ---------- taxi ----------
function startTaxi() {
  const M = mission = { type: 'taxi', needCar: true, fares: 0, stage: 'pick', earned: 0 };
  const next = () => { M.stage = 'pick'; M.target = randomCurb(me(), 700); M.markType = 'target'; M.timer = undefined; M.pax = makePed(M.target.x, M.target.y); M.pax.sp = 0; peds.push(M.pax); setMissionText(L('taxiPick', M.fares + 1)); };
  next();
  M.tick = () => {
    if (M.stage === 'pick' && arrived(M.target)) {
      const i = peds.indexOf(M.pax); if (i >= 0) peds.splice(i, 1);
      M.stage = 'drop'; M.from = { x: me().x, y: me().y }; M.target = randomCurb(me(), 1800); M.markType = 'target';
      M.timer = Math.round(dist(M.from, M.target) / 330 + 14); setMissionText(L('taxiDrop')); sfx('door');
    } else if (M.stage === 'drop' && arrived(M.target)) {
      const pay = Math.round(40 + dist(M.from, M.target) / 18 + M.timer * 3);
      M.earned += pay; M.fares++; save.cash += pay; save.stats.taxi++; toast(L('fare', pay), 2000); sfx('cash');
      if (M.fares >= 5) { save.cash -= 0; missionDone(300, L('taxiAll')); } else next();
    }
  };
  M.cleanup = () => { if (M.pax) { const i = peds.indexOf(M.pax); if (i >= 0) M.pax.sp = 50; } };
}
// ---------- delivery ----------
function startDeliv() {
  const M = mission = { type: 'deliv', needCar: true, n: 0 };
  const drops = [randomCurb(me(), 900)]; drops.push(randomCurb(drops[0], 900)); drops.push(randomCurb(drops[1], 900));
  M.target = drops[0]; M.markType = 'target';
  M.timer = Math.round((dist(me(), drops[0]) + dist(drops[0], drops[1]) + dist(drops[1], drops[2])) / 300 + 20);
  setMissionText(L('delivTo', 1));
  M.tick = () => {
    if (arrived(M.target)) {
      M.n++; save.cash += 120; toast('📦 +$120', 1500); sfx('cash');
      if (M.n >= 3) { save.stats.deliv++; return missionDone(Math.round(150 + M.timer * 4), L('delivAll')); }
      M.target = drops[M.n]; setMissionText(L('delivTo', M.n + 1)); M.timer += 6;
    }
  };
}
// ---------- getaway ----------
function startGetaway() {
  const M = mission = { type: 'getaway', needCar: true };
  setStars(3); toast('★★★ ' + L('wantedUp'), 2000);
  M.target = SAFE; M.markType = 'safe';
  setMissionText(L('getawayGo'));
  M.tick = () => { if (dist(me(), SAFE) < 120) { save.stats.getaway++; clearWanted(); missionDone(650 + wanted.stars * 100, L('safeHome')); } };
}
function onEscaped() { if (mission && mission.type === 'getaway') setMissionText(L('getawayGo')); }
// ---------- race ----------
function startRace() {
  const M = mission = { type: 'race', needCar: true, cpi: 0, count: 3.5, place: 1 };
  const n0 = nodeOf(me().x, me().y);
  const route = []; let cur = n0, came = -1;
  for (let k = 0; k < 9; k++) { const nb = chooseDir(cur.i, cur.j, came < 0 ? 0 : came); const steps = 1 + (k % 2); let nx = cur.i, ny = cur.j; for (let s = 0; s < steps; s++) { const ti = nx + DIRS[nb[2]][0], tj = ny + DIRS[nb[2]][1]; if (ti < 0 || tj < 0 || ti >= G || tj >= G) break; nx = ti; ny = tj; } if (nx === cur.i && ny === cur.j) { k--; continue; } cur = { i: nx, j: ny }; came = nb[2]; route.push(nodePos(nx, ny)); }
  M.cps = route; M.target = route[0]; M.markType = 'cp';
  const pc = player.car, f = fwdOf(pc.a), side = fwdOf(pc.a + Math.PI / 2);
  pc.vx = pc.vy = 0;
  M.rivals = [['sports', '#ff3b5c'], ['muscle', '#36f1ff']].map(([k, col], i) => {
    const c = makeCar(k, pc.x + side.x * (i ? -46 : 46) - f.x * 20, pc.y + side.y * (i ? -46 : 46) - f.y * 20, pc.a, { color: col, role: 'racer' });
    c.race = { cpi: 0, skill: .9 + i * .06 }; cars.push(c); return c;
  });
  setMissionText(L('raceReady'));
  M.tick = dt => {
    if (M.count > 0) { M.count -= dt; pc.throttle = 0; pc.brake = 1; pc.vx *= .5; pc.vy *= .5; for (const r of M.rivals) { r.vx = r.vy = 0; } const n = Math.ceil(M.count); if (n !== M.lastN) { M.lastN = n; bigMsg(n > 0 ? String(n) : 'GO!', '', '#3bff9b', 700); sfx(n > 0 ? 'beep' : 'go'); } return; }
    if (dist(me(), M.target) < 110) { M.cpi++; sfx('cp'); if (M.cpi >= M.cps.length) return finishRace(); M.target = M.cps[M.cpi]; }
    const prog = c => c.race ? c.race.cpi * 1e5 - dist(c, M.cps[Math.min(c.race.cpi, M.cps.length - 1)]) : M.cpi * 1e5 - dist(me(), M.target);
    M.place = 1 + M.rivals.filter(r => prog(r) > prog({})).length;
    if (M.rivals.some(r => r.race.cpi >= M.cps.length) && M.cpi < M.cps.length) M.place = Math.max(M.place, 1 + M.rivals.filter(r => r.race.cpi >= M.cps.length).length);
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
  // rubber band: a bit faster when behind the player, slower when far ahead
  const lead = (R.cpi - M.cpi);
  const cruise = c.m.max * R.skill * (lead > 0 ? .86 : lead < 0 ? 1.08 : 1);
  driveTo(c, t, cruise, dt, false);
}
function finishRace() {
  const M = mission, place = 1 + M.rivals.filter(r => r.race.cpi >= M.cps.length).length;
  save.stats.races++;
  if (place === 1) { save.stats.wins++; missionDone(900, L('race1')); }
  else if (place === 2) missionDone(300, L('race2'));
  else missionFail(L('race3'));
}

// ---------- garage ----------
const UPG = [['eng', '🔥'], ['grip', '🛞'], ['nos', '⚡'], ['arm', '🛡']];
const UPG_COST = [400, 900, 1600];
const PAINTS = ['#d83a3a', '#ff7a1a', '#ffd23b', '#3bff7a', '#36f1ff', '#2f6bff', '#9b4bff', '#ff4fb8', '#f2f2f2', '#15171c', '#8a8f99', '#c8a24a'];
function ownedEntryOf(c) { return c && save.owned.find(o => o === c.entry); }
function openGarage() {
  paused = true; sfx('door');
  const c = player.car;
  // a car driven in that you don't own yet can be stored (stolen cars and rare finds)
  renderGarage('main');
  document.getElementById('garage').hidden = false;
}
function closeGarage() { document.getElementById('garage').hidden = true; paused = false; last = performance.now(); }
function storeCurrent() {
  const c = player.car; if (!c) return;
  if (c.kind === 'police') return toast(L('noCops'));
  if (c.entry) return toast(L('alreadyOwned'));
  if (save.owned.length >= 12) return toast(L('garageFull'));
  const e = { kind: c.kind, color: c.color, up: { ...c.up }, rare: c.rare || null };
  save.owned.push(e); c.entry = e; c.owned = true;
  if (c.rare && !save.rares.includes(c.rare)) { save.rares.push(c.rare); save.cash += 500; toast(L('rareStored'), 2600); sfx('cash'); }
  else toast(L('stored'), 1600);
  persist(); renderGarage('main');
}
function takeOut(idx) {
  const e = save.owned[idx];
  if (player.car) { const old = player.car; const i = cars.indexOf(old); if (i >= 0) cars.splice(i, 1); player.car = null; player.onFoot = true; }
  for (let i = cars.length - 1; i >= 0; i--) if (cars[i].entry === e) cars.splice(i, 1);
  const c = makeCar(e.kind, GARAGE.x, GARAGE.y + 30, Math.PI, { color: e.color, up: e.up, entry: e, rare: e.rare, role: 'player' });
  cars.push(c); player.x = c.x; player.y = c.y; enterCar(c);
  renderGarage('main');
}
function buy(kind) {
  const m = MODELS[kind];
  if (save.cash < m.price) return toast(L('noCash'));
  if (save.owned.length >= 12) return toast(L('garageFull'));
  save.cash -= m.price;
  save.owned.push({ kind, color: m.color, up: { eng: 0, grip: 0, nos: 0, arm: 0 } });
  persist(); sfx('cash'); takeOut(save.owned.length - 1); renderGarage('main'); toast(L('bought', m.name), 1800);
}
function upgrade(key) {
  const c = player.car; if (!c || !c.entry) return toast(L('storeFirst'));
  const lv = c.entry.up[key] || 0; if (lv >= 3) return;
  const cost = UPG_COST[lv]; if (save.cash < cost) return toast(L('noCash'));
  save.cash -= cost; c.entry.up[key] = lv + 1; c.up = { ...c.entry.up }; sfx('cash'); persist(); renderGarage('tune');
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
function renderGarage(tab) {
  const el = document.getElementById('gbody'), c = player.car;
  document.querySelectorAll('#garage [data-tab]').forEach(b => b.classList.toggle('on', b.dataset.tab === tab));
  document.getElementById('gcash').textContent = '$' + save.cash.toLocaleString();
  let h = '';
  if (tab === 'main') {
    if (c) {
      const own = !!c.entry;
      h += `<div class="gcar"><div class="gname">${c.rare ? '⭐ ' + RARE.find(r => r.id === c.rare).name : c.m.name}</div><div class="gsub">HP ${Math.round(c.hp)}% · ${own ? L('owned') : L('notOwned')}</div>
      <div class="grow">${own ? '' : `<button onclick="storeCurrent()">${L('store')}</button>`}<button onclick="repair()">${L('repair')} $${Math.ceil((100 - c.hp) * 3)}</button></div></div>`;
    }
    h += `<h4>${L('myCars')} (${save.owned.length}/12)</h4><div class="glist">` + save.owned.map((o, i) => `<button class="gitem" onclick="takeOut(${i})"><i style="background:${o.color}"></i>${o.rare ? '⭐ ' + RARE.find(r => r.id === o.rare).name : MODELS[o.kind].name}<small>${L('takeOut')}</small></button>`).join('') + '</div>';
  } else if (tab === 'shop') {
    h += '<div class="glist">' + SHOP_ORDER.filter(k => MODELS[k].price > 0).map(k => { const m = MODELS[k]; return `<button class="gitem" onclick="buy('${k}')"><i style="background:${m.color}"></i>${m.name}<small>$${m.price.toLocaleString()} · ${L('spd')} ${Math.round(m.max / 9.2)} · ${L('acc')} ${Math.round(m.acc / 8.2)}</small></button>`; }).join('') + '</div>';
  } else if (tab === 'tune') {
    if (!c || !c.entry) h += `<p class="gnote">${L('storeFirst')}</p>`;
    else h += UPG.map(([k, ic]) => { const lv = c.entry.up[k] || 0; return `<div class="gup"><span>${ic} ${L('up_' + k)}</span><b>${'■'.repeat(lv)}${'□'.repeat(3 - lv)}</b><button ${lv >= 3 ? 'disabled' : ''} onclick="upgrade('${k}')">${lv >= 3 ? 'MAX' : '$' + UPG_COST[lv]}</button></div>`; }).join('');
  } else if (tab === 'paint') {
    if (!c || !c.entry) h += `<p class="gnote">${L('storeFirst')}</p>`;
    else h += `<p class="gnote">${L('paintCost')}</p><div class="gpaint">` + PAINTS.map(p => `<button style="background:${p}" onclick="paint('${p}')" aria-label="${p}"></button>`).join('') + '</div>';
  } else if (tab === 'col') {
    h += `<p class="gnote">${L('colNote')} (${save.rares.length}/${RARE.length})</p><div class="glist">` + RARE.map(r => { const got = save.rares.includes(r.id); return `<div class="gitem ${got ? '' : 'dim'}"><i style="background:${got ? r.color : '#333'}"></i>${got ? r.name : '???'}<small>${got ? MODELS[r.kind].name : L('hidden')}</small></div>`; }).join('') + '</div>';
  }
  el.innerHTML = h;
}

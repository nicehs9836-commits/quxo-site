'use strict';
(() => {
const W = 540, H = 960, FIELD = 730;
const RX = 120, RY = 270, RS = 300, CX = RX + RS / 2, CY = RY + RS / 2;
const GX = 130, GY = 280, CS = 56, GN = 5;
const $ = id => document.getElementById(id), _ = window.RDT;
const cv = $('cv'), ctx = cv.getContext('2d');
const A = window.ART, ZM = A.zombie;
const rnd = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
const angDiff = (a, b) => { let d = b - a; while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; return d; };
const LS = {
  get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem(k); } catch (e) {} }
};

/* ================= data ================= */
const GRADE = [{ n: '일반', c: '#c8d0d8' }, { n: '희귀', c: '#4da3ff' }, { n: '영웅', c: '#b56cff' }, { n: '전설', c: '#ffb23c' }];
const ODDS = [.60, .28, .10, .02];
const SOL = {
  pistol: { g: 0, n: '권총병', spr: 'manBrown_gun', dmg: 10, cd: .55, r: 240, snd: 'pistol' },
  rifle: { g: 0, n: '소총병', spr: 'manOld_gun', dmg: 17, cd: .85, r: 290, snd: 'pistol' },
  smg: { g: 1, n: '기관단총병', spr: 'manBlue_machine', dmg: 8, cd: .13, r: 230, sp: .07, snd: 'smg' },
  shotgun: { g: 1, n: '산탄총병', spr: 'womanGreen_gun', dmg: 10, pel: 5, cd: .9, r: 190, sp: .22, snd: 'shotgun' },
  hmg: { g: 2, n: '중기관총병', spr: 'soldier1_machine', dmg: 14, cd: .09, r: 270, sp: .06, snd: 'smg' },
  gren: { g: 2, n: '척탄병', spr: 'survivor1_gun', dmg: 60, cd: 1.3, r: 290, splash: 52, lob: 1, snd: 'thump' },
  sniper: { g: 3, n: '저격수', spr: 'hitman1_silencer', dmg: 240, cd: 1.4, r: 999, pierce: 3, snd: 'rifle', hunt: 1 },
  robot: { g: 3, n: '전투로봇', spr: 'robot1_machine', dmg: 24, cd: .06, r: 280, sp: .05, snd: 'smg' }
};
const BY_G = [0, 1, 2, 3].map(g => Object.keys(SOL).filter(k => SOL[k].g === g));
const SELL_SOL = [15, 40, 110, 280];
const TOW = {
  mg: { n: '기관총 포탑', d: '빠른 연사', cost: 100, base: 182, head: [249, 249, 250, 250, 250], dmg: 9, cd: .14, r: 230 },
  rocket: { n: '로켓 포탑', d: '유도 로켓 · 범위', cost: 280, base: 183, head: [206, 206, 204, 204, 205], dmg: 55, cd: 1.7, r: 320, splash: 46 },
  mortar: { n: '박격포', d: '먼 거리 · 넓은 범위', cost: 220, base: 181, head: [228, 228, 228, 228, 228], dmg: 48, cd: 2.4, r: 430, splash: 62 },
  flame: { n: '화염방사기', d: '근거리 지속 화상', cost: 180, base: 182, head: [229, 229, 229, 229, 229], dmg: 42, cd: .1, r: 135 },
  tesla: { n: '전기 타워', d: '연쇄 번개', cost: 250, base: 181, dmg: 34, cd: 1.1, r: 220, chain: 3 },
  frost: { n: '냉각 타워', d: '주변 좀비 감속', cost: 160, base: 183, dmg: 6, cd: 1.0, r: 165, slow: .4 }
};
const TORDER = ['mg', 'rocket', 'mortar', 'flame', 'tesla', 'frost'];
const ZT = {
  walker: { hp: 40, spd: 26, dps: 8, r: 16, s: .5, gold: 3 },
  runner: { hp: 26, spd: 58, dps: 6, r: 14, s: .45, gold: 4 },
  toxic: { hp: 60, spd: 22, dps: 6, r: 17, s: .53, gold: 6 },
  brute: { hp: 300, spd: 17, dps: 24, r: 24, s: .8, gold: 18 },
  boss: { hp: 3000, spd: 13, dps: 90, r: 40, s: 1.3, gold: 250 }
};
const tLv = (t, lv) => { const d = TOW[t]; return { dmg: d.dmg * (1 + .55 * (lv - 1)), r: d.r * (1 + .07 * (lv - 1)), cd: d.cd * (1 - .05 * (lv - 1)), chain: (d.chain || 0) + lv - 1, slow: (d.slow || 0) + .05 * (lv - 1) }; };
const upCost = (t, lv) => Math.round(TOW[t].cost * .8 * Math.pow(1.55, lv - 1) / 5) * 5;
const drawCost = () => Math.min(400, 40 + S.draws * 8);
const trainMul = () => 1 + .12 * S.train;
const trainCost = () => Math.round(150 * Math.pow(1.45, S.train) / 5) * 5;
const wallMax = () => Math.round(1000 * (1 + .2 * S.wallLv));
const wallCost = () => Math.round(120 * Math.pow(1.5, S.wallLv) / 5) * 5;
const AIR_CD = 40;

/* ================= images ================= */
const IMG = {};
function loadAll() {
  const list = [];
  for (const k in A.chars) list.push(['c_' + k, 'art/c_' + k + '.png']);
  for (const k of ['walker', 'runner', 'brute', 'boss', 'toxic', 'hit']) list.push(['z_' + k, 'art/z_' + k + '.webp']);
  for (const n of [181, 182, 183, 204, 205, 206, 228, 229, 249, 250, 251, 270, 272, 296, 297, 298, 20, 21, 22, 131, 132, 134, 135, 136]) list.push(['d' + n, 'art/d_' + n + '.png']);
  for (const k of ['barrel', 'barrel_g', 'bush', 'bush_s', 'conc', 'conc2', 'crate', 'crate_r', 'debris', 'grass', 'grass2', 'oil', 'planks', 'rock', 'tire', 'tree_o']) list.push(['t_' + k, 'art/t_' + k + '.png']);
  return Promise.all(list.map(([k, src]) => new Promise(res => { const im = new Image(); im.addEventListener('load', () => { IMG[k] = im; res(); }); im.addEventListener('error', () => res()); im.src = src; })));
}

/* ================= state ================= */
let S = null, G = null, mode = 'title', paused = false, speed = 1;
function newRun() { return { wave: 0, gold: 260, kills: 0, wall: 1000, wallLv: 0, train: 0, draws: 0, cells: Array(GN * GN).fill(null), airT: 10 }; }
function freshG() { return { zs: [], bul: [], rockets: [], shells: [], parts: [], fx: [], bolts: [], texts: [], q: [], spawnT: 0, waveOn: false, nextT: 4, t: 0, shake: 0, boss: null, plane: null, groan: 3, regen: 0 }; }

/* ================= sizing / bg ================= */
let K = 1, bg = null, decal = null, dctx = null;
function resize() {
  const r = cv.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1);
  K = Math.max(.5, r.width * dpr / W); cv.width = Math.round(W * K); cv.height = Math.round(H * K); buildBg();
}
window.addEventListener('resize', () => setTimeout(resize, 60));
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
function buildBg() {
  bg = document.createElement('canvas'); bg.width = cv.width; bg.height = cv.height;
  const b = bg.getContext('2d'); b.setTransform(K, 0, 0, K, 0, 0);
  let seed = 11; const R = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let y = 0; y < H; y += 64) for (let x = 0; x < W; x += 64) b.drawImage(IMG[R() < .5 ? 't_grass' : 't_grass2'], x, y, 64, 64);
  // roads: ring + 4 arms
  const road = '#4a4e55';
  const ringO = 46, ringW = 44;
  const ox = RX - ringO - ringW, oy = RY - ringO - ringW, os = RS + 2 * (ringO + ringW);
  // sidewalk (light) under roads
  b.fillStyle = '#b9c0c6';
  b.fillRect(ox - 10, oy - 10, os + 20, os + 20);
  b.fillRect(CX - 40, 0, 80, oy); b.fillRect(CX - 40, oy + os, 80, H - oy - os); b.fillRect(0, CY - 40, ox, 80); b.fillRect(ox + os, CY - 40, W - ox - os, 80);
  b.fillStyle = road;
  b.fillRect(ox, oy, os, os);
  b.fillRect(CX - 30, 0, 60, oy + 5); b.fillRect(CX - 30, oy + os - 5, 60, H); b.fillRect(0, CY - 30, ox + 5, 60); b.fillRect(ox + os - 5, CY - 30, W, 60);
  // inner plaza (sidewalk around building)
  b.fillStyle = '#c9cfd4'; b.fillRect(RX - ringO, RY - ringO, RS + 2 * ringO, RS + 2 * ringO);
  for (let y = RY - ringO; y < RY + RS + ringO; y += 32) for (let x = RX - ringO; x < RX + RS + ringO; x += 32) { b.globalAlpha = .55; b.drawImage(IMG.t_conc2, x, y, 32, 32); b.globalAlpha = 1; }
  // road noise + lines
  for (let i = 0; i < 2200; i++) { const x = R() * W, y = R() * H; b.fillStyle = R() < .5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.08)'; b.fillRect(x, y, 2, 2); }
  b.fillStyle = '#f2d04a';
  for (let y = 0; y < oy - 10; y += 34) b.fillRect(CX - 2, y, 4, 18);
  for (let y = oy + os + 10; y < H; y += 34) b.fillRect(CX - 2, y, 4, 18);
  for (let x = 0; x < ox - 10; x += 34) b.fillRect(x, CY - 2, 18, 4);
  for (let x = ox + os + 10; x < W; x += 34) b.fillRect(x, CY - 2, 18, 4);
  b.strokeStyle = 'rgba(255,255,255,.7)'; b.setLineDash([16, 14]); b.lineWidth = 3; b.strokeRect(ox + ringW / 2, oy + ringW / 2, os - ringW, os - ringW); b.setLineDash([]);
  // props
  const put = (k, x, y, s, a) => { const im = IMG[k]; if (!im) return; b.save(); b.translate(x, y); b.rotate(a || 0); b.fillStyle = 'rgba(0,0,0,.25)'; b.beginPath(); b.ellipse(4, 6, im.width * s * .38, im.height * s * .32, 0, 0, 7); b.fill(); b.drawImage(im, -im.width * s / 2, -im.height * s / 2, im.width * s, im.height * s); b.restore(); };
  for (const [k, x, y, s] of [['t_tree_o', 40, 60, .9], ['t_bush', 500, 80, .8], ['d131', 40, 700, 1.1], ['t_bush', 505, 690, .75], ['d134', 120, 120, .9], ['d132', 430, 150, .9], ['t_bush_s', 470, 230, 1], ['d135', 30, 260, .8], ['d136', 510, 480, .8], ['t_tree_o', 500, 600, .7], ['d131', 25, 520, .9], ['t_bush_s', 80, 780, 1], ['d134', 460, 800, .8], ['t_tree_o', 60, 880, .8], ['t_bush', 480, 900, .8]]) put(k, x, y, s);
  put('t_oil', 150, 220, 1, .4); put('t_crate', 405, 200, .7, .3); put('t_barrel', 92, 610, .7); put('t_barrel_g', 112, 628, .6); put('t_planks', 445, 615, .9, 1); put('t_tire', 360, 650, .7);
  const car = (x, y, a, col) => { b.save(); b.translate(x, y); b.rotate(a); b.fillStyle = 'rgba(0,0,0,.3)'; b.fillRect(-22, -40, 50, 88); b.fillStyle = col; rr(b, -24, -46, 48, 92, 11); b.fill(); b.fillStyle = 'rgba(30,45,60,.85)'; rr(b, -18, -24, 36, 18, 5); b.fill(); rr(b, -17, 17, 34, 13, 5); b.fill(); b.fillStyle = 'rgba(255,255,255,.18)'; rr(b, -18, -3, 36, 18, 4); b.fill(); b.fillStyle = '#fff4b0'; b.fillRect(-18, -46, 8, 4); b.fillRect(10, -46, 8, 4); b.restore(); };
  car(CX + 60, 110, .3, '#d6453a'); car(40, CY + 90, 1.4, '#3a7ad6'); car(CX - 70, 820, -.2, '#e8b23a');
  // building shadow + roof
  b.fillStyle = 'rgba(0,0,0,.28)'; rr(b, RX + 10, RY + 14, RS, RS, 8); b.fill();
  const pg = b.createLinearGradient(RX, RY, RX + RS, RY + RS); pg.addColorStop(0, '#d9dee3'); pg.addColorStop(1, '#9aa3ab');
  b.fillStyle = pg; rr(b, RX, RY, RS, RS, 8); b.fill();
  b.fillStyle = '#8c959e'; b.fillRect(RX + 8, RY + 8, RS - 16, RS - 16);
  for (let y = GY; y < GY + GN * CS; y += 28) for (let x = GX; x < GX + GN * CS; x += 28) b.drawImage(IMG.t_conc, x, y, 28, 28);
  b.fillStyle = 'rgba(0,0,0,.18)'; b.fillRect(RX + 8, RY + 8, RS - 16, 5); b.fillRect(RX + 8, RY + 8, 5, RS - 16);
  // grid
  b.strokeStyle = 'rgba(40,50,60,.35)'; b.lineWidth = 1.5;
  for (let i = 0; i < GN; i++) for (let j = 0; j < GN; j++) { rr(b, GX + i * CS + 3, GY + j * CS + 3, CS - 6, CS - 6, 7); b.stroke(); }
  // parapet edge highlight
  b.strokeStyle = '#eef2f5'; b.lineWidth = 3; rr(b, RX + 1.5, RY + 1.5, RS - 3, RS - 3, 8); b.stroke();
  decal = document.createElement('canvas'); decal.width = W; decal.height = H; dctx = decal.getContext('2d');
}

/* ================= audio ================= */
let AC = null, NB = null, mute = LS.get('rd_mute', false); const lastS = {};
function audio() { if (AC) { if (AC.state === 'suspended') AC.resume(); return; } try { AC = new (window.AudioContext || window.webkitAudioContext)(); NB = AC.createBuffer(1, AC.sampleRate, AC.sampleRate); const d = NB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; } catch (e) { AC = null; } }
function noise(dur, f, q, vol, type, rate) { const s = AC.createBufferSource(); s.buffer = NB; s.playbackRate.value = rate || 1; const fl = AC.createBiquadFilter(); fl.type = type || 'bandpass'; fl.frequency.value = f; fl.Q.value = q; const g = AC.createGain(), t = AC.currentTime; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); s.connect(fl); fl.connect(g); g.connect(AC.destination); s.start(t, Math.random() * .5); s.stop(t + dur + .02); }
function tone(f1, f2, dur, vol, type) { const o = AC.createOscillator(); o.type = type || 'sine'; const g = AC.createGain(), t = AC.currentTime; o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + dur); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur); o.connect(g); g.connect(AC.destination); o.start(t); o.stop(t + dur + .02); }
function sfx(n, v) {
  if (!AC || mute) return; const now = performance.now(); if (now - (lastS[n] || 0) < (n === 'smg' ? 60 : 45)) return; lastS[n] = now; v = v || 1;
  try {
    switch (n) {
      case 'pistol': noise(.1, 1900, .9, .16 * v); break;
      case 'smg': noise(.06, 2400, .8, .12 * v); break;
      case 'shotgun': noise(.22, 900, .6, .25 * v, 'lowpass'); break;
      case 'rifle': noise(.28, 1300, .7, .28 * v); tone(240, 60, .2, .15 * v, 'sawtooth'); break;
      case 'thump': tone(160, 60, .15, .2 * v, 'sine'); break;
      case 'rocket': noise(.35, 600, .8, .14 * v); break;
      case 'boom': noise(.7, 380, .7, .5 * v, 'lowpass', .6); tone(90, 30, .5, .3 * v); break;
      case 'zap': tone(1800, 300, .15, .08 * v, 'square'); noise(.12, 4000, 1, .08 * v, 'highpass'); break;
      case 'flame': noise(.2, 500, .5, .06 * v, 'lowpass'); break;
      case 'frost': tone(1200, 2400, .2, .05 * v, 'triangle'); break;
      case 'groan': { const f = rnd(70, 110); tone(f, f * .7, .9, .04, 'sawtooth'); break; }
      case 'bang': noise(.16, 260, 1, .22, 'lowpass'); break;
      case 'coin': tone(900, 1500, .1, .08, 'triangle'); break;
      case 'buy': tone(600, 1200, .1, .14, 'triangle'); setTimeout(() => AC && tone(900, 1800, .12, .12, 'triangle'), 90); break;
      case 'merge': for (let i = 0; i < 4; i++) setTimeout(() => AC && tone(500 + i * 220, 900 + i * 300, .12, .12, 'triangle'), i * 70); break;
      case 'legend': for (let i = 0; i < 6; i++) setTimeout(() => AC && tone(600 + i * 200, 1200 + i * 250, .18, .14, 'triangle'), i * 90); break;
      case 'alarm': tone(420, 300, .5, .14, 'sawtooth'); setTimeout(() => AC && tone(420, 300, .5, .14, 'sawtooth'), 600); break;
      case 'plane': noise(2.2, 300, .4, .18, 'lowpass', .5); break;
      case 'place': tone(300, 150, .1, .18, 'square'); break;
    }
  } catch (e) {}
}

/* ================= waves ================= */
function waveList(n) {
  const total = Math.round(10 + n * 4 + n * n * .12), list = [];
  for (let i = 0; i < total; i++) {
    const r = Math.random(), pr = n >= 2 ? Math.min(.3, .08 + n * .02) : 0, pb = n >= 4 ? Math.min(.15, .03 + n * .008) : 0, pt = n >= 3 ? Math.min(.12, .04 + n * .006) : 0;
    list.push(r < pb ? 'brute' : r < pb + pt ? 'toxic' : r < pb + pt + pr ? 'runner' : 'walker');
  }
  if (n % 10 === 0) for (let i = 0; i < n / 10; i++) list.splice(Math.floor(total * (.4 + i * .12)), 0, 'boss');
  return list;
}
function startWave() {
  S.wave++; saveRun();
  G.q = waveList(S.wave); G.waveTotal = G.q.length; G.waveKilled = 0; G.waveOn = true; G.spawnT = .5;
  banner(`WAVE ${S.wave}`, S.wave % 10 === 0 ? _('⚠ 거대 좀비 출현!') : _('좀비 {0}마리', G.waveTotal));
  if (S.wave % 10 === 0) sfx('alarm');
  updHud();
}
function saveRun() { LS.set('rd_save', { ...S, wave: S.wave - 1 }); }
function spawn(t) {
  const d = ZT[t], n = Math.max(1, S.wave), hpm = 1 + .18 * (n - 1) + .005 * (n - 1) * (n - 1), spm = 1 + Math.min(.45, n * .012);
  const side = Math.random(); let x, y;
  if (side < .3) { x = rnd(0, W); y = -40; } else if (side < .55) { x = rnd(0, W); y = 780; } else if (side < .78) { x = -40; y = rnd(60, 760); } else { x = W + 40; y = rnd(60, 760); }
  if (t === 'boss') { const s = Math.floor(rnd(0, 4)); [x, y] = [[CX, -60], [CX, 800], [-60, CY], [W + 60, CY]][s]; }
  // target: nearest point on roof rect, jittered along edge
  let tx = clamp(x, RX + 10, RX + RS - 10), ty = clamp(y, RY + 10, RY + RS - 10);
  if (x > RX && x < RX + RS) tx = clamp(x + rnd(-60, 60), RX + 12, RX + RS - 12);
  if (y > RY && y < RY + RS) ty = clamp(y + rnd(-60, 60), RY + 12, RY + RS - 12);
  const z = { t, x, y, tx, ty, hp: d.hp * hpm, max: d.hp * hpm, spd: d.spd * spm * rnd(.88, 1.12), dps: d.dps * (1 + .07 * (n - 1)), r: d.r, s: d.s, gold: Math.round(d.gold * (1 + .045 * (n - 1))), ang: 0, a: 'move', ft: rnd(0, 17), hit: 0, seed: rnd(0, 9), slow: 0, slowT: 0, burn: 0, burnT: 0, dead: 0 };
  z.ang = Math.atan2(ty - y, tx - x);
  if (t === 'boss') { G.boss = z; sfx('alarm'); }
  G.zs.push(z);
}
function rectDist(x, y) { const dx = Math.max(RX - x, 0, x - (RX + RS)), dy = Math.max(RY - y, 0, y - (RY + RS)); return Math.hypot(dx, dy); }

/* ================= combat ================= */
const cellXY = i => [GX + (i % GN) * CS + CS / 2, GY + Math.floor(i / GN) * CS + CS / 2];
function part(x, y, vx, vy, c, life, sz, extra) { if (G.parts.length < 800) G.parts.push(Object.assign({ x, y, vx, vy, c, life, max: life, sz }, extra || {})); }
function splat(x, y, r, c) { for (let i = 0; i < 6; i++) { dctx.fillStyle = c + rnd(.25, .45) + ')'; dctx.beginPath(); dctx.ellipse(x + rnd(-r, r) * .6, y + rnd(-r, r) * .6, rnd(.3, .7) * r, rnd(.25, .55) * r, rnd(0, 3), 0, 7); dctx.fill(); } }
function damage(z, d, kx, ky, silent) {
  if (z.dead) return; z.hp -= d; z.hit = .1;
  if (!silent) for (let i = 0; i < 2; i++) part(z.x, z.y, rnd(-70, 70) + (kx || 0) * 50, rnd(-70, 70) + (ky || 0) * 50, z.t === 'toxic' ? '#8df04a' : '#9a1414', rnd(.2, .4), rnd(1.5, 3));
  if (z.hp <= 0) kill(z);
}
function kill(z) {
  z.dead = 1; S.kills++; S.gold += z.gold; G.waveKilled++;
  splat(z.x, z.y, z.r * 1.3 * (z.t === 'boss' ? 2.5 : 1), z.t === 'toxic' ? 'rgba(90,180,40,' : 'rgba(120,10,10,');
  for (let i = 0; i < 8; i++) part(z.x, z.y, rnd(-150, 150), rnd(-150, 150), z.t === 'toxic' ? '#8df04a' : '#a01616', rnd(.3, .6), rnd(2, 4));
  G.fx.push({ k: 'corpse', z, t: 0 });
  G.texts.push({ x: z.x, y: z.y - 10, s: '+' + z.gold, t: 0, c: '#ffd24a' });
  if (z.t === 'toxic') explode(z.x, z.y, 80, 60 * (1 + .1 * S.wave), 1);
  if (z.t === 'boss') { G.boss = null; G.shake = 16; sfx('boom'); }
}
function explode(x, y, rad, dmg, acid, from) {
  G.shake = Math.max(G.shake, acid ? 4 : 6); sfx('boom', acid ? .6 : .8);
  G.fx.push({ k: 'boom', x, y, rad, t: 0, acid });
  for (let i = 0; i < 16; i++) { const a = rnd(0, 7), v = rnd(60, 260); part(x, y, Math.cos(a) * v, Math.sin(a) * v, acid ? '#a6ff5a' : (i % 3 ? '#ffb23c' : '#ff5a3c'), rnd(.25, .55), rnd(2, 4)); }
  for (let i = 0; i < 4; i++) part(x + rnd(-15, 15), y + rnd(-15, 15), rnd(-25, 25), rnd(-30, 5), '', rnd(.7, 1.1), rnd(16, 26), { smoke: 1, acid });
  for (const z of G.zs) { if (z.dead) continue; const d = Math.hypot(z.x - x, z.y - y); if (d < rad + z.r) damage(z, dmg * (1 - .45 * d / (rad + z.r)), 0, 0, 1); }
  if (acid && rectDist(x, y) < 30) hitWall(50, x, y);
}
function hitWall(d, x, y) { S.wall -= d; G.wallHit = .25; G.lastHit = [x, y]; }
function findTarget(x, y, range, hunt) {
  let best = null, bs = -1e9;
  for (const z of G.zs) {
    if (z.dead) continue; const d = Math.hypot(z.x - x, z.y - y); if (d > range + z.r) continue;
    if (z.x < -20 || z.x > W + 20 || z.y < -20 || z.y > FIELD + 30) continue;
    const sc = hunt ? z.hp : -rectDist(z.x, z.y) * 2 - d * .3;
    if (sc > bs) { bs = sc; best = z; }
  }
  return best;
}
function shoot(x, y, ang, dmg, opt) {
  const pel = opt.pel || 1;
  for (let i = 0; i < pel; i++) { const a = ang + rnd(-(opt.sp || .02), opt.sp || .02), v = 1300; G.bul.push({ x, y, px: x, py: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, dmg, pierce: opt.pierce || 0, life: (opt.r || 300) / v + .05, hits: [], big: opt.big }); }
}
function muzzleOf(k, x, y, ang, sc) { const m = A.chars[k]; const dx = (m.mx - m.px) * sc, dy = (m.my - m.py) * sc; return [x + Math.cos(ang) * dx - Math.sin(ang) * dy, y + Math.sin(ang) * dx + Math.cos(ang) * dy]; }

/* ================= update ================= */
function update(dt) {
  G.t += dt;
  // waves
  if (!G.waveOn) { G.nextT -= dt; if (G.nextT <= 0) startWave(); }
  else {
    if (G.q.length) { G.spawnT -= dt; if (G.spawnT <= 0) { const n = S.wave, horde = Math.random() < Math.min(.35, .08 + n * .015) ? Math.floor(rnd(3, 6 + n * .15)) : 1; for (let i = 0; i < horde && G.q.length; i++) spawn(G.q.shift()); G.spawnT = Math.max(.22, 1.35 - n * .045) * rnd(.6, 1.3) * (horde > 1 ? 2 : 1); } }
    else if (!G.zs.length) { G.waveOn = false; G.nextT = 4; const bonus = 20 + S.wave * 6; S.gold += bonus; banner(_('웨이브 클리어!'), _('보너스 +{0} 💰', bonus)); sfx('buy'); }
  }
  // fade blood decals
  G.dfade = (G.dfade || 0) + dt; if (G.dfade > .5) { G.dfade = 0; dctx.globalCompositeOperation = 'destination-out'; dctx.fillStyle = 'rgba(0,0,0,.06)'; dctx.fillRect(0, 0, W, H); dctx.globalCompositeOperation = 'source-over'; }
  // wall regen
  S.wall = Math.min(wallMax(), S.wall + dt * (2 + S.wallLv * .5));
  S.airT = Math.max(0, S.airT - dt);
  // units
  for (let i = 0; i < GN * GN; i++) {
    const u = S.cells[i]; if (!u) continue; const [x, y] = cellXY(i);
    u.cd = (u.cd || 0) - dt;
    if (u.k === 'sol') {
      const d = SOL[u.t], tgt = findTarget(x, y, d.r, d.hunt);
      if (!tgt) continue;
      const ta = Math.atan2(tgt.y - y, tgt.x - x); u.ang = (u.ang ?? ta) + angDiff(u.ang ?? ta, ta) * Math.min(1, dt * 14);
      if (u.cd <= 0 && Math.abs(angDiff(u.ang, ta)) < .3) {
        u.cd = d.cd; const dmg = d.dmg * trainMul(); const [mx, my] = muzzleOf(d.spr, x, y, u.ang, 1.05);
        if (d.lob) G.shells.push({ sx: mx, sy: my, tx: tgt.x, ty: tgt.y, t: 0, dur: .55, dmg, rad: d.splash, small: 1 });
        else shoot(mx, my, u.ang, dmg, { pel: d.pel, sp: d.sp, pierce: d.pierce, r: Math.min(d.r, 700), big: d.hunt });
        G.fx.push({ k: 'muz', x: mx, y: my, ang: u.ang, t: 0 }); sfx(d.snd, .5);
      }
    } else {
      const d = TOW[u.t], L = tLv(u.t, u.lv);
      if (u.t === 'frost') {
        if (u.cd <= 0) { u.cd = L.cd; let any = 0; for (const z of G.zs) if (!z.dead && Math.hypot(z.x - x, z.y - y) < L.r + z.r) { z.slow = Math.max(z.slow, L.slow); z.slowT = 1.3; damage(z, L.dmg, 0, 0, 1); any = 1; } if (any) { G.fx.push({ k: 'ring', x, y, r: L.r, t: 0 }); sfx('frost'); } }
        u.spin = (u.spin || 0) + dt * 1.5; continue;
      }
      const tgt = findTarget(x, y, L.r, false);
      if (!tgt) { if (u.t === 'flame') u.firing = 0; continue; }
      const ta = Math.atan2(tgt.y - y, tgt.x - x);
      u.ang = (u.ang ?? -Math.PI / 2); u.ang += angDiff(u.ang, ta) * Math.min(1, dt * 9);
      const aimed = Math.abs(angDiff(u.ang, ta)) < .2;
      if (u.t === 'flame') {
        u.firing = aimed ? 1 : 0;
        if (aimed) {
          for (const z of G.zs) { if (z.dead) continue; const dd = Math.hypot(z.x - x, z.y - y); if (dd > L.r + z.r) continue; if (Math.abs(angDiff(u.ang, Math.atan2(z.y - y, z.x - x))) < .42) { damage(z, L.dmg * dt, 0, 0, 1); z.burn = L.dmg * .3; z.burnT = 2; } }
          if (Math.random() < dt * 40) { const a = u.ang + rnd(-.3, .3), v = rnd(180, 260); part(x + Math.cos(u.ang) * 22, y + Math.sin(u.ang) * 22, Math.cos(a) * v, Math.sin(a) * v, '', rnd(.3, .45), rnd(10, 18), { flame: 1 }); }
          if (Math.random() < dt * 4) sfx('flame');
        }
        continue;
      }
      if (u.cd > 0 || !aimed) continue;
      u.cd = L.cd; u.kick = 1;
      const hx = x + Math.cos(u.ang) * 22, hy = y + Math.sin(u.ang) * 22;
      if (u.t === 'mg') { const twin = u.lv >= 3; for (let k = 0; k < (twin ? 2 : 1); k++) { const o = twin ? (k ? 5 : -5) : 0; shoot(hx - Math.sin(u.ang) * o, hy + Math.cos(u.ang) * o, u.ang, L.dmg, { sp: .05, r: L.r }); } G.fx.push({ k: 'muz', x: hx, y: hy, ang: u.ang, t: 0 }); sfx('smg', .5); }
      else if (u.t === 'rocket') { const n = u.lv >= 3 ? 2 : 1; for (let k = 0; k < n; k++) G.rockets.push({ x: hx + (n > 1 ? (k ? 6 : -6) * -Math.sin(u.ang) : 0), y: hy + (n > 1 ? (k ? 6 : -6) * Math.cos(u.ang) : 0), ang: u.ang + rnd(-.3, .3), v: 200, tgt, dmg: L.dmg, rad: d.splash * (u.lv >= 5 ? 1.3 : 1), life: 3 }); sfx('rocket', .6); }
      else if (u.t === 'mortar') { G.shells.push({ sx: hx, sy: hy, tx: tgt.x + rnd(-10, 10), ty: tgt.y + rnd(-10, 10), t: 0, dur: .9, dmg: L.dmg, rad: d.splash * (1 + .05 * (u.lv - 1)) }); G.fx.push({ k: 'muz', x: hx, y: hy, ang: u.ang, t: 0, big: 1 }); sfx('thump', .8); }
      else if (u.t === 'tesla') {
        const pts = [[x, y - 14]]; const hit = new Set(); let cur = tgt, dm = L.dmg;
        for (let c = 0; c < L.chain && cur; c++) { hit.add(cur); pts.push([cur.x, cur.y]); damage(cur, dm, 0, 0, 1); cur.slow = Math.max(cur.slow, .5); cur.slowT = Math.max(cur.slowT, .25); dm *= .85; let nb = null, nd = 120; for (const z of G.zs) { if (z.dead || hit.has(z)) continue; const dd = Math.hypot(z.x - pts.at(-1)[0], z.y - pts.at(-1)[1]); if (dd < nd) { nd = dd; nb = z; } } cur = nb; }
        G.bolts.push({ pts, t: .16 }); sfx('zap', .7);
      }
    }
  }
  // bullets
  for (const b of G.bul) {
    b.px = b.x; b.py = b.y; b.x += b.vx * dt; b.y += b.vy * dt; b.life -= dt;
    const ex = b.x - b.px, ey = b.y - b.py, l2 = ex * ex + ey * ey;
    for (const z of G.zs) {
      if (z.dead || b.life <= 0 || b.hits.includes(z)) continue;
      let u = ((z.x - b.px) * ex + (z.y - b.py) * ey) / (l2 || 1); u = clamp(u, 0, 1);
      const cx = b.px + ex * u - z.x, cy = b.py + ey * u - z.y;
      if (cx * cx + cy * cy < z.r * z.r) { b.hits.push(z); const l = Math.sqrt(l2) || 1; damage(z, b.dmg, ex / l, ey / l); if (b.pierce-- <= 0) { b.life = 0; break; } }
    }
  }
  G.bul = G.bul.filter(b => b.life > 0);
  // rockets
  for (const r of G.rockets) {
    if (r.tgt && r.tgt.dead) r.tgt = findTarget(r.x, r.y, 260, false);
    if (r.tgt) { const ta = Math.atan2(r.tgt.y - r.y, r.tgt.x - r.x); r.ang += angDiff(r.ang, ta) * Math.min(1, dt * 7); }
    r.v = Math.min(520, r.v + dt * 700); r.x += Math.cos(r.ang) * r.v * dt; r.y += Math.sin(r.ang) * r.v * dt; r.life -= dt;
    if (Math.random() < .7) part(r.x - Math.cos(r.ang) * 8, r.y - Math.sin(r.ang) * 8, rnd(-15, 15), rnd(-15, 15), '', .45, rnd(4, 7), { smoke: 1, light: 1 });
    for (const z of G.zs) if (!z.dead && Math.hypot(z.x - r.x, z.y - r.y) < z.r + 6) { r.life = 0; break; }
    if (r.life <= 0) { r.done = 1; explode(r.x, r.y, r.rad, r.dmg); }
  }
  G.rockets = G.rockets.filter(r => !r.done);
  // shells
  for (const s of G.shells) { s.t += dt; if (s.t >= s.dur) { s.done = 1; explode(s.tx, s.ty, s.rad, s.dmg); } }
  G.shells = G.shells.filter(s => !s.done);
  // zombies
  for (const z of G.zs) {
    if (z.dead) continue;
    z.hit = Math.max(0, z.hit - dt);
    if (z.slowT > 0) { z.slowT -= dt; if (z.slowT <= 0) z.slow = 0; }
    if (z.burnT > 0) { z.burnT -= dt; damage(z, z.burn * dt, 0, 0, 1); if (z.dead) continue; if (Math.random() < dt * 8) part(z.x + rnd(-8, 8), z.y + rnd(-8, 8), 0, rnd(-30, -10), '', .4, rnd(6, 10), { flame: 1 }); }
    const rd = rectDist(z.x, z.y);
    if (rd <= z.r * .6) {
      if (z.a !== 'attack') { z.a = 'attack'; z.ft = 0; }
      if (z.t === 'toxic') { kill(z); continue; }
      const ta = Math.atan2(clamp(z.y, RY, RY + RS) - z.y, clamp(z.x, RX, RX + RS) - z.x); z.ang += angDiff(z.ang, ta) * Math.min(1, dt * 6);
      const f0 = Math.floor(z.ft); z.ft += dt * 11 * (1 - z.slow * .6) * (z.t === 'boss' ? .6 : 1);
      if (Math.floor(z.ft) % 9 === 5 && f0 % 9 !== 5) { hitWall(z.dps * .8, z.x, z.y); if (z.t === 'boss' || z.t === 'brute') { G.shake = Math.max(G.shake, z.t === 'boss' ? 8 : 3); sfx('bang'); } else if (Math.random() < .25) sfx('bang'); }
    } else {
      z.a = 'move';
      const sp = z.spd * (1 - z.slow) * (z.x < 0 || z.x > W || z.y < 0 || z.y > FIELD ? 1.5 : 1);
      const wob = Math.sin(G.t * 1.4 + z.seed) * .35;
      let a = Math.atan2(z.ty - z.y, z.tx - z.x) + wob * .5;
      z.x += Math.cos(a) * sp * dt; z.y += Math.sin(a) * sp * dt;
      z.ang += angDiff(z.ang, a) * Math.min(1, dt * 4); z.ft += dt * sp * .55;
    }
  }
  // separation
  const zs = G.zs;
  for (let i = 0; i < zs.length; i++) { const a = zs[i]; if (a.dead) continue; for (let j = i + 1; j < zs.length; j++) { const b = zs[j]; if (b.dead) continue; const dx = b.x - a.x, dy = b.y - a.y, m = (a.r + b.r) * .85; if (dx > m || dx < -m || dy > m || dy < -m) continue; const d = Math.hypot(dx, dy) || .01; if (d >= m) continue; const p = (m - d) / 2, ma = a.t === 'boss' ? .1 : 1, mb = b.t === 'boss' ? .1 : 1, nx = dx / d, ny = dy / d; a.x -= nx * p * ma; a.y -= ny * p * ma; b.x += nx * p * mb; b.y += ny * p * mb; } }
  for (const z of zs) if (!z.dead) { // keep out of the roof
    if (z.x > RX - z.r * .5 && z.x < RX + RS + z.r * .5 && z.y > RY - z.r * .5 && z.y < RY + RS + z.r * .5) {
      const dl = z.x - (RX - z.r * .5), dr = RX + RS + z.r * .5 - z.x, dtp = z.y - (RY - z.r * .5), db = RY + RS + z.r * .5 - z.y, m = Math.min(dl, dr, dtp, db);
      if (m === dl) z.x -= dl; else if (m === dr) z.x += dr; else if (m === dtp) z.y -= dtp; else z.y += db;
    }
  }
  G.zs = zs.filter(z => !z.dead);
  // airstrike
  if (G.plane) {
    const p = G.plane; p.t += dt; const u = p.t / 2.2;
    p.x = p.vert ? p.line : -120 + (W + 240) * u; p.y = p.vert ? -120 + (H + 240) * u : p.line;
    for (const bx of p.drops) if (!bx.done && (p.vert ? p.y >= bx.at : p.x >= bx.at)) { bx.done = 1; G.shells.push({ sx: p.x, sy: p.y, tx: p.vert ? p.line + rnd(-14, 14) : bx.at, ty: p.vert ? bx.at : p.line + rnd(-14, 14), t: 0, dur: .35, dmg: 110 * (1 + .12 * S.wave), rad: 70, bomb: 1 }); }
    if (u >= 1) G.plane = null;
  }
  // particles / fx
  for (const p of G.parts) { p.x += p.vx * dt; p.y += p.vy * dt; const f = p.smoke ? .8 : p.flame ? 2 : 3; p.vx -= p.vx * f * dt; p.vy -= p.vy * f * dt; if (p.smoke) p.sz += dt * 12; p.life -= dt; }
  G.parts = G.parts.filter(p => p.life > 0);
  for (const f of G.fx) f.t += dt;
  G.fx = G.fx.filter(f => f.t < ({ corpse: 1, boom: .45, muz: .06, ring: .4 })[f.k]);
  for (const t of G.texts) t.t += dt; G.texts = G.texts.filter(t => t.t < .8);
  for (const b of G.bolts) b.t -= dt; G.bolts = G.bolts.filter(b => b.t > 0);
  G.shake = Math.max(0, G.shake - dt * 30); G.wallHit = Math.max(0, (G.wallHit || 0) - dt);
  G.groan -= dt; if (G.groan <= 0) { G.groan = rnd(2, 5); if (G.zs.length) sfx('groan'); }
  if (S.wall <= 0) { S.wall = 0; gameOver(); }
}

/* ================= draw ================= */
function drawZombie(c, z, alpha) {
  const an = ZM.anims[z.a], fr = Math.floor(z.ft) % an.n, sh = IMG['z_' + z.t], s = z.s;
  c.save(); c.translate(z.x, z.y); c.rotate(z.ang); if (alpha !== undefined) c.globalAlpha = alpha;
  c.drawImage(sh, fr * ZM.cw, an.row * ZM.ch, ZM.cw, ZM.ch, -an.px * s, -an.py * s, ZM.cw * s, ZM.ch * s);
  if (alpha === undefined && (z.hit > 0 || z.slow > 0)) { c.globalAlpha = z.hit > 0 ? z.hit / .1 * .7 : .35; if (z.hit <= 0) c.filter = 'none'; c.drawImage(IMG.z_hit, fr * ZM.cw, an.row * ZM.ch, ZM.cw, ZM.ch, -an.px * s, -an.py * s, ZM.cw * s, ZM.ch * s); }
  c.restore();
  if (alpha === undefined && z.slow > 0) { c.fillStyle = 'rgba(120,200,255,.28)'; c.beginPath(); c.arc(z.x, z.y, z.r * 1.05, 0, 7); c.fill(); }
}
function drawTower(c, u, x, y, ghost, icon) {
  const d = TOW[u.t]; const base = IMG['d' + d.base];
  c.save(); if (ghost) c.globalAlpha = .55;
  c.drawImage(base, x - 27, y - 27, 54, 54);
  if (u.lv >= 4) { c.strokeStyle = u.lv >= 5 ? '#ffb23c' : '#7ec8ff'; c.lineWidth = 2.5; c.beginPath(); c.arc(x, y, 25, 0, 7); c.stroke(); }
  const ang = u.ang ?? -Math.PI / 2;
  if (u.t === 'tesla') {
    c.fillStyle = '#5a6470'; c.beginPath(); c.arc(x, y, 13, 0, 7); c.fill();
    c.strokeStyle = '#c08a3a'; c.lineWidth = 3; for (let r = 5; r <= 11; r += 3) { c.beginPath(); c.arc(x, y, r, 0, 7); c.stroke(); }
    const gl = .6 + Math.sin((G ? G.t : 0) * 8 + x) * .3; c.fillStyle = `rgba(140,220,255,${gl})`; c.beginPath(); c.arc(x, y, 5 + u.lv * .6, 0, 7); c.fill();
  } else if (u.t === 'frost') {
    c.save(); c.translate(x, y); c.rotate(u.spin || 0); c.fillStyle = '#bfe9ff'; c.strokeStyle = '#5ab8f0'; c.lineWidth = 2;
    for (let i = 0; i < 6; i++) { c.rotate(Math.PI / 3); c.beginPath(); c.moveTo(0, -3); c.lineTo(4, -12 - u.lv); c.lineTo(0, -16 - u.lv); c.lineTo(-4, -12 - u.lv); c.closePath(); c.fill(); c.stroke(); }
    c.fillStyle = '#e8f8ff'; c.beginPath(); c.arc(0, 0, 6, 0, 7); c.fill(); c.restore();
  } else {
    const hn = d.head[u.lv - 1], hm = A.heads[hn], im = IMG['d' + hn], kick = (u.kick || 0) * 4;
    c.save(); c.translate(x, y); c.rotate(ang + Math.PI / 2); c.translate(0, kick);
    const sc = .85 + .03 * (u.lv - 1); c.drawImage(im, -hm.cx * sc, -hm.cy * sc, 64 * sc, 64 * sc); c.restore();
    if (u.t === 'flame' && u.firing) { /* flames drawn as particles */ }
  }
  if (!ghost && !icon) { c.fillStyle = '#ffd24a'; c.font = 'bold 10px system-ui'; c.textAlign = 'center'; c.strokeStyle = '#000'; c.lineWidth = 3; const st = '★'.repeat(u.lv); c.strokeText(st, x, y + 26); c.fillText(st, x, y + 26); }
  c.restore();
}
function drawSol(c, u, x, y, ghost) {
  const d = SOL[u.t], g = GRADE[d.g];
  c.save(); if (ghost) c.globalAlpha = .6;
  c.fillStyle = g.c + '55'; c.strokeStyle = g.c; c.lineWidth = d.g >= 2 ? 3 : 2; c.beginPath(); c.arc(x, y, 22, 0, 7); c.fill(); c.stroke();
  if (d.g === 3) { const gl = .4 + Math.sin((G ? G.t : 0) * 5) * .25; c.strokeStyle = `rgba(255,210,90,${gl})`; c.lineWidth = 5; c.beginPath(); c.arc(x, y, 25, 0, 7); c.stroke(); }
  const m = A.chars[d.spr], im = IMG['c_' + d.spr], ang = u.ang ?? -Math.PI / 2, sc = 1.05;
  c.translate(x, y); c.rotate(ang); c.drawImage(im, -m.px * sc, -m.py * sc, m.w * sc, m.h * sc);
  c.restore();
}
function draw() {
  ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(bg, 0, 0);
  const sh = G ? G.shake : 0, ox = sh ? rnd(-sh, sh) : 0, oy = sh ? rnd(-sh, sh) : 0;
  ctx.setTransform(K, 0, 0, K, ox * K, oy * K);
  if (sh) ctx.drawImage(bg, 0, 0, bg.width, bg.height, 0, 0, W, H);
  ctx.drawImage(decal, 0, 0);
  if (!G || !S) return;
  for (const f of G.fx) if (f.k === 'corpse') drawZombie(ctx, f.z, (1 - f.t) * .9);
  const zs = G.zs.slice().sort((a, b) => a.y - b.y);
  ctx.fillStyle = 'rgba(0,0,0,.25)'; for (const z of zs) { ctx.beginPath(); ctx.ellipse(z.x + 3, z.y + 4, z.r, z.r * .85, 0, 0, 7); ctx.fill(); }
  for (const z of zs) drawZombie(ctx, z);
  for (const z of zs) if ((z.t === 'brute' || z.t === 'toxic') && z.hp < z.max) { ctx.fillStyle = '#000a'; ctx.fillRect(z.x - 16, z.y - z.r - 10, 32, 4); ctx.fillStyle = z.t === 'toxic' ? '#8df04a' : '#ff6a4a'; ctx.fillRect(z.x - 16, z.y - z.r - 10, 32 * z.hp / z.max, 4); }
  if (G.wallHit > 0) { ctx.strokeStyle = `rgba(255,60,40,${G.wallHit * 2.4})`; ctx.lineWidth = 6; rr(ctx, RX + 3, RY + 3, RS - 6, RS - 6, 8); ctx.stroke(); }
  // placement highlight
  if (placing) for (let i = 0; i < GN * GN; i++) if (!S.cells[i]) { const [x, y] = cellXY(i); ctx.fillStyle = 'rgba(120,255,140,.22)'; rr(ctx, x - 25, y - 25, 50, 50, 7); ctx.fill(); ctx.strokeStyle = 'rgba(120,255,140,.8)'; ctx.lineWidth = 2; ctx.stroke(); }
  if (sel >= 0 && S.cells[sel]) { const [x, y] = cellXY(sel), u = S.cells[sel]; const r = u.k === 'sol' ? Math.min(SOL[u.t].r, 420) : tLv(u.t, u.lv).r; ctx.fillStyle = 'rgba(255,255,255,.08)'; ctx.strokeStyle = 'rgba(255,255,255,.6)'; ctx.setLineDash([6, 6]); ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.setLineDash([]); ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 3; rr(ctx, x - 26, y - 26, 52, 52, 8); ctx.stroke(); }
  // merge hint while dragging
  if (drag && drag.moved) { const u = S.cells[drag.i]; for (let i = 0; i < GN * GN; i++) { const o = S.cells[i]; if (i !== drag.i && o && u.k === 'sol' && o.k === 'sol' && o.t === u.t && SOL[u.t].g < 3) { const [x, y] = cellXY(i); ctx.strokeStyle = '#ffd24a'; ctx.lineWidth = 3; ctx.setLineDash([5, 4]); rr(ctx, x - 26, y - 26, 52, 52, 8); ctx.stroke(); ctx.setLineDash([]); } } }
  // units
  for (let i = 0; i < GN * GN; i++) { const u = S.cells[i]; if (!u || (drag && drag.moved && drag.i === i)) continue; const [x, y] = cellXY(i); if (u.k === 'sol') drawSol(ctx, u, x, y); else drawTower(ctx, u, x, y); if (u.kick) u.kick = Math.max(0, u.kick - .15); }
  // flames & smoke
  ctx.globalCompositeOperation = 'lighter';
  for (const p of G.parts) if (p.flame) { const a = p.life / p.max; const im = IMG[a > .6 ? 'd296' : a > .3 ? 'd298' : 'd297']; ctx.globalAlpha = Math.min(1, a * 1.4); ctx.drawImage(im, p.x - p.sz, p.y - p.sz, p.sz * 2, p.sz * 2); }
  ctx.globalAlpha = 1; ctx.globalCompositeOperation = 'source-over';
  for (const p of G.parts) { if (p.flame) continue; const a = p.life / p.max; if (p.smoke) { ctx.globalAlpha = a * (p.light ? .35 : .55); ctx.fillStyle = p.acid ? '#9ad86a' : p.light ? '#e8e8e8' : '#5a5a5a'; ctx.beginPath(); ctx.arc(p.x, p.y, p.sz, 0, 7); ctx.fill(); } else { ctx.globalAlpha = Math.min(1, a * 1.5); ctx.fillStyle = p.c; ctx.fillRect(p.x - p.sz / 2, p.y - p.sz / 2, p.sz, p.sz); } }
  ctx.globalAlpha = 1;
  // bullets
  ctx.lineCap = 'round';
  for (const b of G.bul) { ctx.strokeStyle = b.big ? '#fff' : '#ffe27a'; ctx.lineWidth = b.big ? 3 : 2; ctx.beginPath(); ctx.moveTo(b.px - (b.x - b.px) * .5, b.py - (b.y - b.py) * .5); ctx.lineTo(b.x, b.y); ctx.stroke(); }
  // rockets
  for (const r of G.rockets) { ctx.save(); ctx.translate(r.x, r.y); ctx.rotate(r.ang + Math.PI / 2); ctx.drawImage(IMG.d251, -14, -20, 28, 40); ctx.restore(); }
  // shells
  for (const s of G.shells) { const u = s.t / s.dur, x = s.sx + (s.tx - s.sx) * u, y = s.sy + (s.ty - s.sy) * u, h = s.bomb ? 0 : Math.sin(u * Math.PI) * (s.small ? 40 : 90); ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.beginPath(); ctx.ellipse(x, y, 5, 3, 0, 0, 7); ctx.fill(); ctx.fillStyle = s.bomb ? '#333' : s.small ? '#4a6a3a' : '#2a2f35'; ctx.beginPath(); ctx.arc(x, y - h, (s.small ? 4 : 6) + h * .03, 0, 7); ctx.fill(); }
  // tesla bolts
  for (const b of G.bolts) { ctx.strokeStyle = `rgba(170,230,255,${b.t / .16})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(b.pts[0][0], b.pts[0][1]); for (let i = 1; i < b.pts.length; i++) { const [x0, y0] = b.pts[i - 1], [x1, y1] = b.pts[i]; for (let k = 1; k <= 4; k++) { const u = k / 4; ctx.lineTo(x0 + (x1 - x0) * u + (k < 4 ? rnd(-8, 8) : 0), y0 + (y1 - y0) * u + (k < 4 ? rnd(-8, 8) : 0)); } } ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 1.2; ctx.stroke(); }
  // fx
  for (const f of G.fx) {
    if (f.k === 'boom') { const u = f.t / .45; ctx.globalCompositeOperation = 'lighter'; const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.rad * (.5 + u * .7)); g.addColorStop(0, f.acid ? `rgba(210,255,140,${1 - u})` : `rgba(255,245,190,${1 - u})`); g.addColorStop(.45, f.acid ? `rgba(90,210,40,${.8 * (1 - u)})` : `rgba(255,130,30,${.85 * (1 - u)})`); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(f.x, f.y, f.rad * (.5 + u * .7), 0, 7); ctx.fill(); ctx.globalCompositeOperation = 'source-over'; ctx.strokeStyle = `rgba(255,255,255,${.6 * (1 - u)})`; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(f.x, f.y, f.rad * u * 1.1, 0, 7); ctx.stroke(); }
    else if (f.k === 'muz') { ctx.save(); ctx.translate(f.x, f.y); ctx.rotate(f.ang); ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = 'rgba(255,220,120,.9)'; ctx.beginPath(); ctx.ellipse(6, 0, f.big ? 14 : 9, f.big ? 7 : 4, 0, 0, 7); ctx.fill(); ctx.restore(); ctx.globalCompositeOperation = 'source-over'; }
    else if (f.k === 'ring') { const u = f.t / .4; ctx.strokeStyle = `rgba(150,220,255,${.8 * (1 - u)})`; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(f.x, f.y, f.r * u, 0, 7); ctx.stroke(); }
  }
  // plane
  if (G.plane) { const p = G.plane; ctx.save(); ctx.translate(p.x + 30, p.y + 40); ctx.rotate(p.vert ? Math.PI : Math.PI / 2); ctx.globalAlpha = .25; ctx.drawImage(IMG.d270, -60, -60, 120, 120); ctx.restore(); ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.vert ? Math.PI : Math.PI / 2); ctx.drawImage(IMG.d270, -64, -64, 128, 128); ctx.restore(); }
  // texts
  ctx.font = 'bold 14px system-ui'; ctx.textAlign = 'center'; ctx.lineWidth = 3;
  for (const t of G.texts) { const a = 1 - t.t / .8; ctx.globalAlpha = a; ctx.strokeStyle = '#000'; ctx.fillStyle = t.c; const y = t.y - t.t * 36; ctx.strokeText(t.s, t.x, y); ctx.fillText(t.s, t.x, y); }
  ctx.globalAlpha = 1;
  // dragged unit
  if (drag && drag.moved) { const u = S.cells[drag.i]; if (u) { if (u.k === 'sol') drawSol(ctx, u, drag.x, drag.y, 1); else drawTower(ctx, u, drag.x, drag.y, 1); } }
}

/* ================= title ambience ================= */
let TZ = [];
function titleTick(dt) {
  if (!G) G = freshG();
  if (TZ.length < 18 && Math.random() < dt * 3) { const s = Math.random(); TZ.push({ t: ['walker', 'walker', 'runner', 'brute', 'toxic'][Math.floor(rnd(0, 5))], x: s < .5 ? rnd(0, W) : (s < .75 ? -30 : W + 30), y: s < .25 ? -30 : s < .5 ? 760 : rnd(100, 700), a: 'move', ft: rnd(0, 17), hit: 0, slow: 0 }); }
  for (const z of TZ) { z.s = ZT[z.t].s; z.r = ZT[z.t].r; const a = Math.atan2(CY - z.y, CX - z.x); z.ang = a; if (rectDist(z.x, z.y) > z.r * .6) { z.x += Math.cos(a) * 30 * dt; z.y += Math.sin(a) * 30 * dt; z.ft += dt * 15; } else { z.a = 'attack'; z.ft += dt * 10; z.life = (z.life || 0) + dt; } }
  TZ = TZ.filter(z => !(z.life > 5));
}
function drawTitle() { ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(bg, 0, 0); ctx.setTransform(K, 0, 0, K, 0, 0); for (const z of TZ) drawZombie(ctx, z); }

/* ================= loop ================= */
let last = 0, hudAcc = 0;
function frame(t) {
  requestAnimationFrame(frame);
  const dt = Math.min(.05, (t - last) / 1000 || 0); last = t; if (!bg) return;
  if (mode === 'play') { if (!paused) { for (let i = 0; i < speed; i++) update(dt); } draw(); if (++hudAcc % 4 === 0) hudTick(); }
  else if (mode === 'title') { titleTick(dt); drawTitle(); }
  else if (mode === 'over') draw();
}

/* ================= input ================= */
let placing = null, sel = -1, drag = null;
const toL = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
const cellAt = (x, y) => { const i = Math.floor((x - GX) / CS), j = Math.floor((y - GY) / CS); return i >= 0 && i < GN && j >= 0 && j < GN ? j * GN + i : -1; };
cv.addEventListener('pointerdown', e => {
  audio(); if (mode !== 'play' || paused) return; e.preventDefault();
  const [x, y] = toL(e), c = cellAt(x, y);
  if (placing) { if (c >= 0 && !S.cells[c]) placeTower(c); else if (c < 0) { placing = null; renderBuild(); } return; }
  if (c >= 0 && S.cells[c]) { drag = { i: c, x, y, sx: x, sy: y, moved: false, id: e.pointerId }; try { cv.setPointerCapture(e.pointerId); } catch (_) {} return; }
  closePop();
});
cv.addEventListener('pointermove', e => { if (!drag || e.pointerId !== drag.id) return; const [x, y] = toL(e); drag.x = x; drag.y = y; if (!drag.moved && Math.hypot(x - drag.sx, y - drag.sy) > 12) { drag.moved = true; closePop(); } });
const endDrag = e => {
  if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null;
  if (!d.moved) { openPop(d.i); return; }
  const c = cellAt(d.x, d.y); if (c < 0 || c === d.i) return;
  const a = S.cells[d.i], b = S.cells[c];
  if (b && a.k === 'sol' && b.k === 'sol' && a.t === b.t && SOL[a.t].g < 3) { merge(d.i, c); return; }
  S.cells[c] = a; S.cells[d.i] = b; sfx('place');
};
cv.addEventListener('pointerup', endDrag); cv.addEventListener('pointercancel', e => { drag = null; });
window.addEventListener('keydown', e => { if (mode === 'play' && (e.key === 'Escape' || e.key === 'p')) togglePause(); });
document.addEventListener('visibilitychange', () => { if (document.hidden && mode === 'play' && !paused) togglePause(); });

/* ================= actions ================= */
function freeCell() { const free = []; for (let i = 0; i < GN * GN; i++) if (!S.cells[i]) free.push(i); if (!free.length) return -1; free.sort((a, b) => { const [ax, ay] = cellXY(a), [bx, by] = cellXY(b); return (Math.abs(bx - CX) + Math.abs(by - CY)) - (Math.abs(ax - CX) + Math.abs(ay - CY)); }); return free[0]; }
function rollGrade() { let r = Math.random(); for (let g = 0; g < 4; g++) { if (r < ODDS[g]) return g; r -= ODDS[g]; } return 0; }
function doDraw() {
  const c = drawCost(); if (S.gold < c) { toast(_('금화가 부족해요')); return; }
  const cell = freeCell(); if (cell < 0) { toast(_('빈칸이 없어요. 합성하거나 판매하세요')); return; }
  S.gold -= c; S.draws++;
  const g = rollGrade(), list = BY_G[g], t = list[Math.floor(Math.random() * list.length)];
  S.cells[cell] = { k: 'sol', t, cd: .3 }; showGacha(t, g === 3 ? 'legend' : 'buy');
  updHud();
}
function merge(a, b) {
  const u = S.cells[a], g = SOL[u.t].g + 1, list = BY_G[g], t = list[Math.floor(Math.random() * list.length)];
  S.cells[a] = null; S.cells[b] = { k: 'sol', t, cd: .3 };
  const [x, y] = cellXY(b); for (let i = 0; i < 18; i++) { const an = rnd(0, 7), v = rnd(60, 180); part(x, y, Math.cos(an) * v, Math.sin(an) * v, GRADE[g].c, rnd(.3, .7), rnd(2, 4)); }
  showGacha(t, g === 3 ? 'legend' : 'merge', _('합성 성공!')); closePop();
}
function showGacha(t, snd, head) {
  const d = SOL[t], g = GRADE[d.g]; sfx(snd);
  const el = $('gacha'); el.firstElementChild.innerHTML = `${head ? `<div style="font-size:1.6cqh;color:#ffd24a">${head}</div>` : ''}<img src="art/c_${d.spr}.png"><span style="color:${g.c}">[${_(g.n)}] ${_(d.n)}</span>`;
  el.classList.remove('show'); void el.offsetWidth; el.classList.add('show'); clearTimeout(showGacha.t); showGacha.t = setTimeout(() => el.classList.remove('show'), d.g >= 2 ? 1300 : 800);
}
function placeTower(c) {
  const d = TOW[placing]; if (S.gold < d.cost) { toast(_('금화가 부족해요')); placing = null; renderBuild(); return; }
  S.gold -= d.cost; S.cells[c] = { k: 'tow', t: placing, lv: 1, spent: d.cost, cd: .3 }; sfx('place'); updHud();
  if (S.gold < d.cost) { placing = null; } renderBuild();
}
function airstrike() {
  if (S.airT > 0) { toast(_('공습 준비 중 ({0}초)', Math.ceil(S.airT))); return; }
  if (!G.zs.length) { toast(_('좀비가 없어요')); return; }
  // densest row/col
  let best = null, bc = -1;
  for (const vert of [0, 1]) for (let l = 40; l <= (vert ? W - 40 : FIELD - 20); l += 20) { let c = 0; for (const z of G.zs) if (Math.abs((vert ? z.x : z.y) - l) < 45 && (vert ? z.y : z.x) > -10 && (vert ? z.y < FIELD : z.x < W + 10)) c += z.t === 'boss' ? 6 : z.t === 'brute' ? 3 : 1; if (c > bc) { bc = c; best = { vert, l }; } }
  const drops = []; for (let k = 0; k < 9; k++) drops.push({ at: 40 + k * ((best.vert ? FIELD : W) - 80) / 8 });
  G.plane = { vert: best.vert, line: best.l, t: 0, x: -200, y: -200, drops }; S.airT = AIR_CD; sfx('plane'); updHud();
}
function sellCell(i) {
  const u = S.cells[i]; if (!u) return; const v = u.k === 'sol' ? SELL_SOL[SOL[u.t].g] : Math.round(u.spent * .6);
  S.gold += v; S.cells[i] = null; sfx('coin'); closePop(); updHud(); toast(_('+{0} 💰 판매', v));
}
function upTower(i) { const u = S.cells[i]; if (!u || u.lv >= 5) return; const c = upCost(u.t, u.lv + 1); if (S.gold < c) { toast(_('금화가 부족해요')); return; } S.gold -= c; u.spent += c; u.lv++; sfx('buy'); const [x, y] = cellXY(i); for (let k = 0; k < 12; k++) { const a = rnd(0, 7); part(x, y, Math.cos(a) * 120, Math.sin(a) * 120, '#ffd24a', .5, 3); } openPop(i); updHud(); }
function autoMerge(i) { const u = S.cells[i]; for (let j = 0; j < GN * GN; j++) { const o = S.cells[j]; if (j !== i && o && o.k === 'sol' && o.t === u.t) { merge(j, i); return; } } }

/* ================= popups / UI ================= */
function openPop(i) {
  const u = S.cells[i]; if (!u) return; sel = i; placing = null; hideTrays();
  const el = $('pop'); let h;
  if (u.k === 'sol') {
    const d = SOL[u.t], g = GRADE[d.g];
    const mate = S.cells.some((o, j) => j !== i && o && o.k === 'sol' && o.t === u.t) && d.g < 3;
    h = `<b class="n" style="color:${g.c}">[${_(g.n)}] ${_(d.n)}</b><div class="st">${_('피해 {0}', Math.round(d.dmg * trainMul()) + (d.pel ? '×' + d.pel : ''))} · ${_('사거리 {0}', d.r > 900 ? _('무제한') : d.r)}${d.splash ? ' · ' + _('범위 공격') : ''}${d.pierce ? ' · ' + _('관통') : ''}<br>${_(d.g < 3 ? '같은 병사를 끌어다 겹치면 상위 등급으로 합성돼요' : '최고 등급이에요')}</div>
    <div class="row">${d.g < 3 ? `<button data-p="merge" ${mate ? '' : 'disabled'}>${_('✨ 합성')}</button>` : ''}<button class="g" data-p="sell">${_('판매 +{0}', SELL_SOL[d.g])}</button></div>`;
  } else {
    const d = TOW[u.t], L = tLv(u.t, u.lv), N = u.lv < 5 ? tLv(u.t, u.lv + 1) : null, c = u.lv < 5 ? upCost(u.t, u.lv + 1) : 0;
    const rg = L => ' · ' + _('사거리 {0}', Math.round(L.r)), stat = L => u.t === 'frost' ? _('감속 {0}%', Math.round(L.slow * 100)) + rg(L) : u.t === 'tesla' ? _('피해 {0}', Math.round(L.dmg)) + ' · ' + _('연쇄 {0}', L.chain) + rg(L) : u.t === 'flame' ? _('초당 피해 {0}', Math.round(L.dmg)) + rg(L) : _('피해 {0}', Math.round(L.dmg)) + rg(L);
    h = `<b class="n">${_(d.n)} <span style="color:#ffd24a">Lv ${u.lv}/5</span></b><div class="st">${stat(L)}${N ? `<br><span style="color:#8ce06a">${_('다음 ▶ {0}', stat(N))}</span>` : ''}</div>
    <div class="row"><button data-p="up" ${!N || S.gold < c ? 'disabled' : ''}>${N ? `⬆ 💰${c}` : _('최대 레벨')}</button><button class="g" data-p="sell">${_('판매 +{0}', Math.round(u.spent * .6))}</button></div>`;
  }
  el.innerHTML = h; el.dataset.i = i;
  const [x, y] = cellXY(i); el.style.left = `${clamp((x / W) * 100 - 27, 2, 44)}%`; el.style.top = `${(y / H) * 100 + (y > CY ? -21 : 4)}%`;
  el.classList.add('show');
}
function closePop() { $('pop').classList.remove('show'); sel = -1; }
$('pop').addEventListener('click', e => { const b = e.target.closest('[data-p]'); if (!b || b.disabled) return; const i = +$('pop').dataset.i; if (b.dataset.p === 'sell') { if (b.dataset.sure) sellCell(i); else { b.dataset.sure = 1; b.textContent = _('정말 판매?'); } } else if (b.dataset.p === 'up') upTower(i); else if (b.dataset.p === 'merge') autoMerge(i); });
function hideTrays() { $('tBuild').classList.remove('show'); $('tUp').classList.remove('show'); }
const iconCache = {};
function towerIcon(t) {
  if (iconCache[t]) return iconCache[t];
  const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); x.translate(32, 32); x.scale(64 / 60, 64 / 60); x.translate(-32, -32);
  const saveG = G; drawTower(x, { t, lv: 1, ang: -Math.PI / 2 }, 32, 32, false, true); iconCache[t] = c.toDataURL(); return iconCache[t];
}
function renderBuild() {
  const g = $('tg'); g.innerHTML = TORDER.map(t => { const d = TOW[t]; return `<div class="tc${placing === t ? ' on' : ''}${S.gold < d.cost ? ' no' : ''}" data-t="${t}"><img src="${towerIcon(t)}">${_(d.n)}<br><span class="c">💰${d.cost}</span><span class="d">${_(d.d)}</span></div>`; }).join('');
}
$('tg').addEventListener('click', e => { const c = e.target.closest('[data-t]'); if (!c) return; const t = c.dataset.t; if (S.gold < TOW[t].cost) { toast(_('금화가 부족해요')); return; } placing = placing === t ? null : t; closePop(); renderBuild(); if (placing) toast(_('초록색 빈칸을 누르세요')); });
function renderUp() {
  const tc = trainCost(), wc = wallCost(), miss = Math.ceil(wallMax() - S.wall), rc = Math.ceil(miss * .4 / 5) * 5;
  $('ug').innerHTML = `
  <div class="ur"><span style="font-size:3cqh">🎖</span><div class="t"><b>${_('병사 훈련 Lv {0}', S.train)}</b>${_('모든 병사 피해 +12% (현재 +{0}%)', S.train * 12)}</div><button data-u="train" ${S.gold < tc || S.train >= 30 ? 'disabled' : ''}>💰${tc}</button></div>
  <div class="ur"><span style="font-size:3cqh">🛡</span><div class="t"><b>${_('외벽 보강 Lv {0}', S.wallLv)}</b>${_('최대 내구도 +20% · 자동 회복 증가')}</div><button data-u="wall" ${S.gold < wc || S.wallLv >= 15 ? 'disabled' : ''}>💰${wc}</button></div>
  <div class="ur"><span style="font-size:3cqh">🧱</span><div class="t"><b>${_('외벽 수리')}</b>${Math.ceil(S.wall)} / ${wallMax()}</div><button data-u="fix" ${miss <= 0 || S.gold < 5 ? 'disabled' : ''}>${miss <= 0 ? _('완벽함') : '💰' + rc}</button></div>`;
}
$('ug').addEventListener('click', e => {
  const b = e.target.closest('[data-u]'); if (!b || b.disabled) return; const k = b.dataset.u;
  if (k === 'train') { const c = trainCost(); if (S.gold >= c) { S.gold -= c; S.train++; sfx('buy'); } }
  else if (k === 'wall') { const c = wallCost(); if (S.gold >= c) { S.gold -= c; S.wallLv++; S.wall += 200; sfx('buy'); } }
  else if (k === 'fix') { const miss = Math.ceil(wallMax() - S.wall), rc = Math.ceil(miss * .4 / 5) * 5; if (S.gold >= rc) { S.gold -= rc; S.wall = wallMax(); } else { S.wall += Math.floor(S.gold / .4); S.gold = 0; } sfx('buy'); }
  renderUp(); updHud();
});
for (const b of document.querySelectorAll('[data-x]')) b.addEventListener('click', () => { $(b.dataset.x).classList.remove('show'); placing = null; });
$('bDraw').addEventListener('click', () => { audio(); if (mode === 'play' && !paused) doDraw(); });
$('bBuild').addEventListener('click', () => { audio(); if (mode !== 'play') return; const on = $('tBuild').classList.contains('show'); hideTrays(); closePop(); placing = null; if (!on) { renderBuild(); $('tBuild').classList.add('show'); } });
$('bUp').addEventListener('click', () => { audio(); if (mode !== 'play') return; const on = $('tUp').classList.contains('show'); hideTrays(); closePop(); placing = null; if (!on) { renderUp(); $('tUp').classList.add('show'); } });
$('bAir').addEventListener('click', () => { audio(); if (mode === 'play' && !paused) airstrike(); });
function updHud() {
  if (!S) return;
  $('gold').textContent = `💰 ${S.gold}`; $('drawC').textContent = `💰${drawCost()}`;
  $('bDraw').classList.toggle('dis', S.gold < drawCost());
  $('tWave').textContent = `🌊 ${S.wave}`; $('tKill').textContent = `☠ ${S.kills}`;
  $('bSnd').textContent = mute ? '🔇' : '🔊'; $('bSpd').textContent = speed === 1 ? '▶ x1' : '⏩ x2';
}
let lastGold = -1;
function hudTick() {
  const m = wallMax(), u = clamp(S.wall / m, 0, 1);
  $('wbar').querySelector('i').style.width = u * 100 + '%'; $('wbar').classList.toggle('low', u < .3); $('wT').textContent = _('🧱 옥상 외벽 {0} / {1}', Math.ceil(S.wall), m);
  $('wave').textContent = G.waveOn ? _('웨이브 {0} · 남은 좀비 {1}', S.wave, G.q.length + G.zs.length) : _('다음 웨이브 {0}초', Math.ceil(G.nextT));
  if (S.gold !== lastGold) { lastGold = S.gold; updHud(); if ($('tBuild').classList.contains('show')) renderBuild(); if ($('tUp').classList.contains('show')) renderUp(); }
  const cd = $('bAir').querySelector('.cdv'); if (S.airT > 0) { cd.style.display = 'flex'; cd.textContent = Math.ceil(S.airT); } else cd.style.display = 'none';
  const bz = G.boss; $('bossbar').style.display = bz ? 'block' : 'none'; if (bz) $('bossbar').querySelector('i').style.width = bz.hp / bz.max * 100 + '%';
}
let banT = 0; function banner(a, b) { const el = $('banner'); el.querySelector('b').textContent = a; el.querySelector('span').textContent = b || ''; el.classList.add('show'); clearTimeout(banT); banT = setTimeout(() => el.classList.remove('show'), 2000); }
let toT = 0; function toast(s) { const el = $('toast'); el.firstElementChild.textContent = s; el.classList.add('show'); clearTimeout(toT); toT = setTimeout(() => el.classList.remove('show'), 1600); }
function showHud(on) { for (const id of ['top', 'wbar', 'panel']) $(id).style.display = on ? '' : 'none'; if (!on) { $('bossbar').style.display = 'none'; hideTrays(); closePop(); } }

/* ================= screens ================= */
function hideOv() { for (const id of ['title', 'how', 'cred', 'pause', 'over']) $(id).classList.remove('show'); }
function toTitle() {
  mode = 'title'; G = null; S = null; hideOv(); $('title').classList.add('show'); showHud(false); TZ = []; if (dctx) dctx.clearRect(0, 0, W, H);
  const sv = LS.get('rd_save', null); $('bCont').style.display = sv && sv.wave > 0 ? '' : 'none'; if (sv) $('bCont').textContent = _('이어하기 (웨이브 {0}부터)', sv.wave + 1);
  const best = LS.get('rd_best', 0); $('best').textContent = best ? _('최고 기록: 웨이브 {0}', best) : _('좀비 떼로부터 옥상을 끝까지 지켜내세요');
}
function begin(st) {
  S = st; G = freshG(); mode = 'play'; paused = false; hideOv(); showHud(true); dctx.clearRect(0, 0, W, H);
  for (const u of S.cells) if (u) { u.cd = .5; u.ang = undefined; }
  S.wall = Math.min(S.wall, wallMax()); updHud(); lastGold = -1;
  if (S.wave === 0) setTimeout(() => toast(_('🎲 병사 뽑기로 첫 병사를 배치해 보세요!')), 600);
}
function gameOver() {
  mode = 'over'; sfx('alarm'); const best = Math.max(LS.get('rd_best', 0), S.wave - 1); LS.set('rd_best', best);
  $('oSum').innerHTML = _('웨이브 {0}에서 외벽이 무너졌어요.<br>총 처치 {1}마리 · 최고 기록 웨이브 {2}', S.wave, S.kills, best);
  $('bRetry').style.display = LS.get('rd_save', null) ? '' : 'none';
  hideOv(); showHud(false); $('over').classList.add('show');
}
function togglePause() { if (mode !== 'play') return; paused = !paused; drag = null; paused ? $('pause').classList.add('show') : $('pause').classList.remove('show'); }
$('bNew').addEventListener('click', () => { audio(); LS.del('rd_save'); begin(newRun()); });
$('bCont').addEventListener('click', () => { audio(); const sv = LS.get('rd_save', null); if (sv) begin(sv); });
$('bHow').addEventListener('click', () => $('how').classList.add('show'));
$('bCred').addEventListener('click', () => $('cred').classList.add('show'));
for (const b of document.querySelectorAll('[data-close]')) b.addEventListener('click', () => $(b.dataset.close).classList.remove('show'));
$('bPause').addEventListener('click', togglePause); $('bResume').addEventListener('click', togglePause);
$('bQuit').addEventListener('click', () => { paused = false; toTitle(); });
$('bSnd').addEventListener('click', () => { audio(); mute = !mute; LS.set('rd_mute', mute); updHud(); });
$('bSpd').addEventListener('click', () => { speed = speed === 1 ? 2 : 1; updHud(); });
$('bRetry').addEventListener('click', () => { const sv = LS.get('rd_save', null); if (sv) begin(sv); });
$('bRestart').addEventListener('click', () => { LS.del('rd_save'); begin(newRun()); });
$('bTitle').addEventListener('click', toTitle);

loadAll().then(() => { resize(); toTitle(); requestAnimationFrame(frame); });
window.__rd = { get S() { return S; }, get G() { return G; }, get mode() { return mode; }, update, doDraw, merge, placeTower: (t, c) => { placing = t; placeTower(c); }, airstrike, spawn, openPop, SOL, TOW, BY_G, cellXY };
})();

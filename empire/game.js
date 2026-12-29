'use strict';
/* Empire Chronicles · PART 1 (prehistory → Iron Age) — real-time isometric city builder and battle game.
   World units are tiles. Screen: x = (i - j) * TW/2, y = (i + j) * TH/2. */
const TW = 128, TH = 64, N = 96;
const PB = [12, 12], AB = [N - 14, N - 14]; // base centre tiles
const LS = { get(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }, set(k, v) { try { localStorage.setItem(k, v); } catch (e) { } }, del(k) { try { localStorage.removeItem(k); } catch (e) { } } };
const LANGS = ['ko', 'en', 'ja', 'zh-Hans', 'es', 'fr'], LANG_NAMES = ['한국어', 'English', '日本語', '简体中文', 'Español', 'Français'];
const LI = Math.max(0, LANGS.indexOf(LS.get('qx-ages-lang') || 'en')) , LANG = LI === 0 ? 0 : 1;
const T = a => { if (!Array.isArray(a)) return a; if (LI < 2) return a[LI]; const t = typeof I18N !== 'undefined' && I18N[a[1]]; return t && t[LI - 2] != null ? t[LI - 2] : a[1]; };
const $ = id => document.getElementById(id);
const cv = $('cv'), cx = cv.getContext('2d');
const mm = $('mini'), mx = mm.getContext('2d');
let DPR = 1, VW = 0, VH = 0;

/* ---------- art ---------- */
const ART = {}, ART_DIM = {};
function img(k) {
  if (!ART[k]) { const im = new Image(); im.src = 'art/' + k + '.webp?v=2'; ART[k] = im; }
  return ART[k];
}
async function preload(keys, onp) {
  keys = [...new Set(keys)]; let n = 0;
  await Promise.all(keys.map(k => new Promise(r => {
    const im = img(k); let fin = 0; const done = () => { if (fin) return; fin = 1; n++; onp && onp(n / keys.length); r(); };
    if (im.complete) done(); else { im.addEventListener('load', done); im.addEventListener('error', done); setTimeout(done, 15000); }
  })));
}

/* ---------- state ---------- */
let S = null;            // whole saved game
let E = new Map();       // id -> entity (rebuilt from S.ents)
let sel = [];            // selected ids
let place = null;        // placement ghost {type, i, j, ok, a?:[i,j]}
const cam = { x: 0, y: 0, z: 0.8 };
let speed = 1, paused = false;
const rnd = (() => { let s = 1; return { seed(v) { s = v >>> 0 || 1; }, f() { s ^= s << 13; s >>>= 0; s ^= s >> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; } }; })();
const R = () => rnd.f();

function team(t) { return S.teams[t]; }
function era(t) { return S.teams[t] ? S.teams[t].era : 1; }
function cul(t) { return CULTURES[S.teams[t].cul]; }
function nat(t) { const n = S.teams[t].nat; return n == null ? null : NATIONS[n]; }
function nat3(t) { const n = S.teams[t] && S.teams[t].nat3; return n == null ? null : IRON[n]; }
function uPop(type, t) { if (type === 'guard' && nat3(t)) return GUARD[nat3(t).kind].pop || 1; return UNITS[type].pop || 1; }
function bonus(t, k) {
  const tm = S.teams[t]; if (!tm) return 0;
  let v = (CULTURES[tm.cul].bonus[k] || 0) + (tm.nat != null ? (NATIONS[tm.nat].bonus[k] || 0) : 0) + (tm.nat3 != null ? (IRON[tm.nat3].bonus[k] || 0) : 0);
  return v;
}
function has(t, r) { return S.teams[t] && S.teams[t].tech && S.teams[t].tech[r]; }

/* ---------- map ---------- */
function idx(i, j) { return j * N + i; }
function inb(i, j) { return i >= 0 && j >= 0 && i < N && j < N; }
function noise2(seed) {
  const L = Math.max(9, Math.round(N / 6)), g = []; for (let k = 0; k < (L + 1) * (L + 1); k++) g.push(R());
  return (x, y) => { // value noise on an L×L lattice over the map
    const fx = x / N * L, fy = y / N * L, ix = Math.min(L - 1, Math.floor(fx)), iy = Math.min(L - 1, Math.floor(fy)), tx = fx - ix, ty = fy - iy, W = L + 1;
    const a = g[iy * W + ix], b = g[iy * W + ix + 1], c = g[(iy + 1) * W + ix], d = g[(iy + 1) * W + ix + 1];
    const sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
    return a + (b - a) * sx + (c - a) * sy + (a - b - c + d) * sx * sy;
  };
}
function genMap(seed) {
  rnd.seed(seed);
  const ter = new Array(N * N).fill(0), occ = new Array(N * N).fill(0);
  const hN = noise2(), fN = noise2(), dN = noise2();
  // a river from one edge to another, avoiding both base corners
  const rv = [];
  let ry = 4 + R() * 6;
  for (let i = 0; i < N; i++) { ry += (R() - 0.5) * 1.6; ry = Math.max(2, Math.min(N - 3, ry)); rv.push(ry); }
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    const h = hN(i, j), dry = dN(i, j);
    let t = 0;
    const lake = h < 0.2;
    if (lake) t = h < 0.15 ? 4 : 3;
    else if (h < 0.27) t = 2;
    else if (dry > 0.7) t = 5;
    else if (fN(i, j) > 0.62) t = 1;
    ter[idx(i, j)] = t;
  }
  // a diagonal river (top-right to bottom-left side) keeping bases dry
  for (let k = 0; k < N; k++) {
    const ci = Math.round(k + (rv[k] - N / 2) * 0.35), cj = Math.round(N - 1 - k + (rv[k] - N / 2) * 0.35);
    for (let d = -1; d <= 1; d++) {
      const i = ci + d, j = cj; if (!inb(i, j)) continue;
      ter[idx(i, j)] = d === 0 ? 4 : 3;
      for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ii = i + a, jj = j + b; if (inb(ii, jj) && ter[idx(ii, jj)] < 2) ter[idx(ii, jj)] = 2; }
    }
  }
  // fords so both sides connect
  for (const k of [Math.floor(N * 0.2), Math.floor(N * 0.4), Math.floor(N * 0.6), Math.floor(N * 0.8)]) {
    const ci = Math.round(k + (rv[k] - N / 2) * 0.35), cj = Math.round(N - 1 - k + (rv[k] - N / 2) * 0.35);
    for (let d = -2; d <= 2; d++) for (let e = -1; e <= 1; e++) if (inb(ci + d, cj + e)) ter[idx(ci + d, cj + e)] = 2;
  }
  // a natural ford along the diagonal keeps both bases connected
  for (let k = 4; k < N - 4; k++) for (const [a, b] of [[k, k], [k + 1, k]]) if (inb(a, b) && ter[idx(a, b)] >= 3) ter[idx(a, b)] = 2;
  // clear both base areas
  const clear = (ci, cj, r) => { for (let j = cj - r; j <= cj + r; j++) for (let i = ci - r; i <= ci + r; i++) if (inb(i, j)) { ter[idx(i, j)] = ter[idx(i, j)] === 1 ? 1 : 0; if ((i - ci) ** 2 + (j - cj) ** 2 < (r - 1) ** 2) ter[idx(i, j)] = 0; } };
  clear(PB[0], PB[1], 9); clear(AB[0], AB[1], 9);
  return { ter, occ };
}
let AMPH = false;
function passable(i, j) { if (!inb(i, j)) return false; const t = S.map.ter[idx(i, j)]; return (t !== 3 || AMPH) && t !== 4 && !S.map.occ[idx(i, j)]; }
function setOcc(e, v) {
  const s = e.s || 1;
  for (let j = e.j; j < e.j + s; j++) for (let i = e.i; i < e.i + s; i++) if (inb(i, j)) S.map.occ[idx(i, j)] = v ? e.id : 0;
}

/* ---------- entities ---------- */
function add(e) { e.id = ++S.nid; S.ents.push(e); E.set(e.id, e); if (e.k === 'b' || e.k === 'r') setOcc(e, 1); return e; }
function kill(e) {
  if (e.dead) return; e.dead = 1;
  if (e.k === 'b' || e.k === 'r') setOcc(e, 0);
  E.delete(e.id); S.ents = S.ents.filter(x => x !== e); sel = sel.filter(x => x !== e.id);
}
function center(e) { const s = e.s || 1; return e.k === 'b' || e.k === 'r' ? [e.i + s / 2, e.j + s / 2] : [e.x, e.y]; }
function radius(e) { return e.k === 'b' ? (e.s || 1) * 0.5 : e.k === 'r' ? 0.5 : 0.3; }
function dist(a, b) { const [ax, ay] = center(a), [bx, by] = center(b); return Math.hypot(ax - bx, ay - by); }
function rectD(x, y, e) { const s = e.s || 1; const dx = Math.max(e.i - x, 0, x - (e.i + s)), dy = Math.max(e.j - y, 0, y - (e.j + s)); return Math.hypot(dx, dy); }
function gap(a, b) {
  if (a.k === 'u' && b.k !== 'u') return rectD(a.x, a.y, b) - 0.3;
  if (b.k === 'u' && a.k !== 'u') return rectD(b.x, b.y, a) - 0.3;
  return dist(a, b) - radius(a) - radius(b);
}

function newUnit(type, t, x, y) {
  const d = UNITS[type]; const st = unitStats(type, t);
  return add({ k: 'u', type, team: t, x, y, hp: st.hp, mhp: st.hp, task: null, carry: null, cool: 0, path: null, face: 1, var: S.nid % 2 });
}
function newAnimal(type, x, y) { const d = ANIMALS[type]; return add({ k: 'u', type, ani: 1, team: -1, x, y, hp: d.hp, mhp: d.hp, task: null, cool: 0, path: null, face: 1, home: [x, y] }); }
function newBuilding(type, t, i, j, done) {
  const d = BUILDS[type]; let hp = d.hp * (d.fort ? 1 + bonus(t, 'fort') : 1);
  return add({ k: 'b', type, team: t, i, j, s: d.s, hp: done ? hp : hp * 0.1, mhp: hp, prog: done ? 1 : 0, q: [], cool: 0, rq: null, ln3: type === 'landmark' && S.teams[t] && S.teams[t].nat3 != null ? S.teams[t].nat3 : null });
}
function newNode(type, i, j) { const d = NODES[type]; return add({ k: 'r', type, i, j, s: 1, amt: d.amt }); }

function unitStats(type, t) {
  const d = Object.assign({}, UNITS[type] || ANIMALS[type]);
  if (t > 0) {
    const n = nat(t);
    if (type === 'elite' && n) {
      if (CHARIOT_NATIONS[n.id]) Object.assign(d, { hp: 160, atk: 10, rng: 4, cd: 1.5, spd: 2.4, h: 112, ranged: 'arrow', pop: 2 });
      else if (n.id === 'babylon') Object.assign(d, { hp: 70, atk: 9, rng: 5.5, cd: 1.6, ranged: 'arrow' });
    }
    if (type === 'guard' && nat3(t)) Object.assign(d, GUARD[nat3(t).kind]);
    if (d.mil) {
      d.spd *= 1 + bonus(t, 'mil');
      let a = d.atk * (1 + bonus(t, 'atk'));
      if (!d.ranged && has(t, 'polish')) a += 2;
      if (d.ranged && has(t, 'bow')) { a += 1; d.rng += 1; }
      if (has(t, 'bronzearms')) a += 3;
      if (has(t, 'ironarms')) { a += 4; d.hp *= 1.1; }
      if (has(t, 'tactics')) { d.spd *= 1.1; if (d.ranged) d.rng += 1; }
      d.hp *= 1 + bonus(t, 'hp');
      d.atk = a;
      if (S.diff === 0 && t === 2) { d.atk *= 0.8; d.hp *= 0.85; }
      if (S.diff === 2 && t === 2) { d.atk *= 1.15; d.hp *= 1.15; }
    }
  }
  return d;
}
function unitSprite(e) {
  if (e.ani) return ANIMALS[e.type].spr;
  const tm = team(e.team), c = CULTURES[tm.cul], n = tm.nat != null ? NATIONS[tm.nat] : null;
  switch (e.type) {
    case 'worker': if (tm.nat3 != null) return 'i' + pad3(IRON[tm.nat3].i + e.var); return n ? 'b' + pad(n.b + e.var) : 'p' + pad(c.spr + e.var);
    case 'guard': return tm.nat3 != null ? 'i' + pad3(IRON[tm.nat3].i + 4) : 'i012';
    case 'warrior': return 'p' + pad(c.spr + 4);
    case 'elite': return n ? 'b' + pad(n.b + 4) : 'p' + pad(c.spr + 4);
    case 'chariot': return n && CHARIOT_NATIONS[n.id] ? 'b' + pad(n.b + 4) : 'b54';
    default: return UNITS[e.type].spr;
  }
}
function buildSprite(e) {
  const tm = team(e.team), c = CULTURES[tm.cul], n = tm.nat != null ? NATIONS[tm.nat] : null;
  if ((e.type === 'house' || e.type === 'tc') && tm.nat3 != null) return 'i' + pad3(IRON[tm.nat3].i + 5);
  if (e.type === 'landmark') { const k = e.id ? e.ln3 : tm.nat3; if (k != null) return 'i' + pad3(IRON[k].i + 6); }
  if (e.type === 'market' && tm.era >= 3) return 'i094';
  if (e.type === 'house' || e.type === 'tc') return n ? 'b' + pad(n.b + 5) : 'p' + pad(c.spr + 5);
  if (e.type === 'landmark') return 'b' + pad((n || NATIONS[0]).b + 6);
  if (e.type === 'farm') return has(e.team, 'irrigation') ? 'b71' : 'b70';
  return BUILDS[e.type].spr;
}

/* ---------- path finding (A* on tiles, 8-neighbour) ---------- */
function findPath(sx, sy, goal, maxN = 12000) {
  const si = Math.floor(sx), sj = Math.floor(sy);
  if (!inb(si, sj)) return null;
  const NN = N * N, G = new Float32Array(NN).fill(Infinity), came = new Int32Array(NN).fill(-1), closed = new Uint8Array(NN);
  const heap = []; const push = (f, k) => { heap.push([f, k]); let i = heap.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (heap[p][0] <= heap[i][0]) break; [heap[p], heap[i]] = [heap[i], heap[p]]; i = p; } };
  const pop = () => { const top = heap[0], last = heap.pop(); if (heap.length) { heap[0] = last; let i = 0; for (;;) { const l = 2 * i + 1, r = l + 1; let m = i; if (l < heap.length && heap[l][0] < heap[m][0]) m = l; if (r < heap.length && heap[r][0] < heap[m][0]) m = r; if (m === i) break; [heap[m], heap[i]] = [heap[i], heap[m]]; i = m; } } return top; };
  const [gx, gy] = goal.c; const k0 = idx(si, sj); G[k0] = 0; push(0, k0);
  let n = 0, best = k0, bestH = 1e9;
  while (heap.length && n++ < maxN) {
    const [, k] = pop(); if (closed[k]) continue; closed[k] = 1;
    const i = k % N, j = (k - i) / N;
    const h = Math.hypot(i + 0.5 - gx, j + 0.5 - gy);
    if (h < bestH) { bestH = h; best = k; }
    if (goal.ok(i, j)) { best = k; break; }
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]]) {
      const ni = i + di, nj = j + dj; if (!inb(ni, nj)) continue;
      if (!passable(ni, nj) && !(goal.enter && goal.ok(ni, nj))) continue;
      if (di && dj && (!passable(i + di, j) || !passable(i, j + dj))) continue;
      const nk = idx(ni, nj); if (closed[nk]) continue; const ng = G[k] + (di && dj ? 1.414 : 1);
      if (ng < G[nk]) { G[nk] = ng; came[nk] = k; push(ng + Math.hypot(ni + 0.5 - gx, nj + 0.5 - gy) * 1.05, nk); }
    }
  }
  const path = []; let k = best;
  while (k !== k0 && k >= 0) { path.push([k % N + 0.5, Math.floor(k / N) + 0.5]); k = came[k]; }
  return path.reverse();
}
function goTo(u, x, y) { // to a point (clamped to the map)
  x = Math.max(0.5, Math.min(N - 0.5, x)); y = Math.max(0.5, Math.min(N - 0.5, y));
  const ti = Math.floor(x), tj = Math.floor(y);
  AMPH = u.k === 'u' && !u.ani && u.type === 'guard' && !!unitStats('guard', u.team).amph;
  u.path = findPath(u.x, u.y, { c: [x, y], ok: (i, j) => i === ti && j === tj });
  AMPH = false;
  if (u.path && u.path.length) { const lp = u.path[u.path.length - 1]; if (Math.floor(lp[0]) === ti && Math.floor(lp[1]) === tj && passable(ti, tj)) u.path[u.path.length - 1] = [x, y]; }
}
function goNear(u, e) { // next to an entity (building, node, unit)
  const s = e.s || 1, [cx_, cy_] = center(e);
  const i0 = e.k === 'u' ? Math.floor(e.x) : e.i, j0 = e.k === 'u' ? Math.floor(e.y) : e.j, ss = e.k === 'u' ? 1 : s;
  AMPH = u.k === 'u' && !u.ani && u.type === 'guard' && !!unitStats('guard', u.team).amph;
  u.path = findPath(u.x, u.y, { c: [cx_, cy_], ok: (i, j) => i >= i0 - 1 && i <= i0 + ss && j >= j0 - 1 && j <= j0 + ss && passable(i, j) });
  AMPH = false;
}

/* ---------- economy helpers ---------- */
function can(t, cost) { const r = S.teams[t].res; for (const k in cost) if ((r[k] || 0) < cost[k]) return false; return true; }
function pay(t, cost) { const r = S.teams[t].res; for (const k in cost) r[k] -= cost[k]; }
function costOf(t, type) {
  const d = BUILDS[type]; const c = Object.assign({}, d.cost); const m = 1 - bonus(t, 'bcost') - (type === 'farm' ? bonus(t, 'farmCost') : 0);
  for (const k in c) c[k] = Math.round(c[k] * m); return c;
}
function unitCost(t, type) { const c = Object.assign({}, UNITS[type].cost); if (type === 'chariot' || (type === 'elite' && nat(t) && CHARIOT_NATIONS[nat(t).id])) for (const k in c) c[k] = Math.round(c[k] * (1 - bonus(t, 'chariot'))); return c; }
function eraCost(t) { const c = Object.assign({}, era(t) >= 2 ? ERA3_COST : ERA_COST); const m = 1 - bonus(t, 'eraCost'); for (const k in c) c[k] = Math.round(c[k] * m); return c; }
function popOf(t) { let n = 0; for (const e of S.ents) if (e.k === 'u' && e.team === t) n += uPop(e.type, t); for (const e of S.ents) if (e.k === 'b' && e.team === t) for (const q of e.q) n += uPop(q, t); return n; }
function popCap(t) { let n = 0; for (const e of S.ents) if (e.k === 'b' && e.team === t && e.prog >= 1) n += BUILDS[e.type].pop || 0; return Math.min(1000, n + bonus(t, 'pop')); }
function gatherRate(u, res, node) {
  let r = 0.9; const t = u.team;
  if (res === 'f') r *= 1 + bonus(t, 'food') + (has(t, 'pottery') ? 0.15 : 0) + (node && node.k === 'b' ? bonus(t, 'farm') + (has(t, 'irrigation') ? 0.3 : 0) + (has(t, 'ironplow') ? 0.3 : 0) - 0.25 : 0) + (node && node.ani ? bonus(t, 'hunt') + 0.4 : 0);
  if (res === 'w') r *= 1 + bonus(t, 'wood') + (has(t, 'ironplow') ? 0.15 : 0);
  if (res === 's') r *= 1 + bonus(t, 'stone') - 0.1;
  if (res === 'b') r *= 1 + bonus(t, 'bronze') - 0.2;
  r *= 1 + bonus(t, 'gather') + (has(t, 'writing') ? 0.1 : 0);
  // altar / landmark aura: nearby completed altar gives a bonus
  for (const b of S.ents) if (b.k === 'b' && b.team === t && b.prog >= 1 && BUILDS[b.type].aura && dist(b, u) < 9) { r *= 1 + BUILDS[b.type].aura; break; }
  return r;
}
function nearestDrop(u, res) {
  let best = null, bd = 1e9;
  for (const b of S.ents) if (b.k === 'b' && b.team === u.team && b.prog >= 1 && BUILDS[b.type].drop && BUILDS[b.type].drop.includes(res)) { const d = dist(b, u); if (d < bd) { bd = d; best = b; } }
  return best;
}
// one villager per tree, rock, bush, vein or field: who is working it right now?
function takenBy(n, u) {
  if (!n || !(n.k === 'r' || (n.k === 'b' && BUILDS[n.type].farm))) return null;
  const o = n.by && E.get(n.by);
  return o && o !== u && !o.dead && o.task && o.task.k === 'gather' && o.task.n === n.id ? o : null;
}
function nearestNode(u, res, from, r = 10) {
  let best = null, bd = 1e9; const [fx, fy] = from || [u.x, u.y];
  for (const n of S.ents) if (n.k === 'r' && NODES[n.type].res === res && n.amt > 0 && !takenBy(n, u)) { const [x, y] = center(n); const d = Math.hypot(x - fx, y - fy); if (d < bd && d < r) { bd = d; best = n; } }
  return best;
}

/* ---------- commands ---------- */
function cmdGather(u, n) {
  const res = n.k === 'r' ? NODES[n.type].res : 'f';
  if (takenBy(n, u)) { // someone is already on it: take the nearest free one of the same kind
    const alt = n.k === 'r' ? nearestNode(u, res, center(n), 9) : S.ents.find(f => f.k === 'b' && f.team === u.team && BUILDS[f.type].farm && f.prog >= 1 && !takenBy(f, u));
    if (alt) n = alt; else { u.task = null; return false; }
  }
  if (n.k === 'r' || n.k === 'b') n.by = u.id;
  u.task = { k: 'gather', n: n.id, res }; u.path = null; return true;
}
function cmdBuild(u, b) { u.task = { k: 'build', b: b.id }; u.path = null; }
function cmdAttack(u, tgt) { u.task = { k: 'attack', tgt: tgt.id }; u.path = null; }
function cmdMove(u, x, y) { u.task = { k: 'move', x, y }; goTo(u, x, y); }
function cmdRepair(u, b) { u.task = { k: 'repair', b: b.id }; u.path = null; }
function cmdHunt(u, a) { u.task = { k: 'hunt', tgt: a.id }; u.path = null; }

/* ---------- simulation ---------- */
const FX = [];   // projectiles and floating text (not saved)
function step(dt) {
  S.t += dt;
  for (const t of [1, 2]) { if (bonus(t, 'tax')) S.teams[t].res.f += bonus(t, 'tax') * dt; }
  for (const e of S.ents) if (e.k === 'b' && e.prog >= 1 && BUILDS[e.type].income && S.teams[e.team]) S.teams[e.team].res.f += BUILDS[e.type].income * dt;
  for (const e of [...S.ents]) {
    if (e.dead) continue;
    if (e.k === 'u') (e.ani ? stepAnimal : stepUnit)(e, dt);
    else if (e.k === 'b') stepBuilding(e, dt);
  }
  for (let k = FX.length - 1; k >= 0; k--) { const f = FX[k]; f.t += dt; if (f.t >= f.d) FX.splice(k, 1); }
  const us = S.ents.filter(e => e.k === 'u' && e.carcass == null);
  for (let a = 0; a < us.length; a++) for (let b = a + 1; b < us.length; b++) {
    const p = us[a], q = us[b]; const dx = q.x - p.x, dy = q.y - p.y, d2 = dx * dx + dy * dy;
    if (d2 > 0.16 || d2 === 0) continue; const d = Math.sqrt(d2), push = (0.4 - d) * 0.5 * dt * 6, nx = dx / d, ny = dy / d;
    const pm = !(p.task && p.task.k === 'gather' && !p.path), qm = !(q.task && q.task.k === 'gather' && !q.path);
    if (pm && passable(Math.floor(p.x - nx * push), Math.floor(p.y - ny * push))) { p.x -= nx * push; p.y -= ny * push; }
    if (qm && passable(Math.floor(q.x + nx * push), Math.floor(q.y + ny * push))) { q.x += nx * push; q.y += ny * push; }
  }
  stepAI(dt);
  stepWild(dt);
  checkEnd();
}
function moveAlong(u, dt, spdMul = 1) {
  if (!u.path || !u.path.length) return true;
  const d = unitStats(u.type, u.team).spd * spdMul * dt;
  const [tx, ty] = u.path[0]; const dx = tx - u.x, dy = ty - u.y, L = Math.hypot(dx, dy);
  if (L <= d) { u.x = tx; u.y = ty; u.path.shift(); }
  else { u.x += dx / L * d; u.y += dy / L * d; if (u.path.length > 1 && L - d < 0.4) u.path.shift(); }
  const sx = dx - dy; if (Math.abs(sx) > 0.01) u.face = sx > 0 ? 1 : -1;
  u.walk = (u.walk || 0) + dt;
  return !u.path.length;
}
function hit(att, tgt, dmg) {
  if (!tgt || tgt.dead) return;
  if (tgt.k === 'b' && att.k === 'u' && !UNITS[att.type]?.ranged) dmg *= att.type === 'worker' ? 0.3 : 0.6;
  if (tgt.k === 'b' && att.k === 'u' && att.team > 0) { const sg = unitStats(att.type, att.team).siege; dmg *= (sg ? sg / 0.6 : 1) * (1 + bonus(att.team, 'siege')); }
  tgt.hp -= dmg; tgt.hurt = S.t;
  if (tgt.team === 1 && att.team === 2 && (!S.alert || S.t - S.alert > 12)) { S.alert = S.t; S.alertAt = center(tgt); toast(T(['⚠️ 공격받고 있어요!', '⚠️ You are under attack!']), 2600); sfx('horn'); }
  if (tgt.k === 'u' && !tgt.task && att.team !== tgt.team && (tgt.ani ? ANIMALS[tgt.type].atk : true)) {
    if (tgt.ani && ANIMALS[tgt.type].flee) { tgt.flee = att.id; }
    else if (!tgt.ani && tgt.team > 0 && UNITS[tgt.type].mil) cmdAttack(tgt, att);
  }
  if (tgt.ani && ANIMALS[tgt.type].atk && !tgt.task) tgt.task = { k: 'attack', tgt: att.id };
  if (tgt.hp <= 0) {
    if (tgt.ani) { // carcass becomes food
      const f = ANIMALS[tgt.type].food;
      if (f) { tgt.carcass = f; tgt.hp = 0; tgt.task = null; tgt.path = null; return; }
    }
    if (tgt.k === 'u' && shown(tgt)) DIE.push({ k: 'die', spr: tgt.ani ? ANIMALS[tgt.type].spr : unitSprite(tgt), x: tgt.x, y: tgt.y, h: (tgt.ani ? ANIMALS[tgt.type].h : unitStats(tgt.type, tgt.team).h) * 1, flip: tgt.face < 0, t: 0, d: 0.9 });
    if (tgt.k === 'b') for (let k = 0; k < 6; k++) FX.push({ k: 'dust', x0: tgt.i + R() * tgt.s, y0: tgt.j + R() * tgt.s, vx: R() - 0.5, t: -k * 0.08, d: 1.2 });
    if (att.team === 1 && tgt.team === 2) S.stats.kills++;
    kill(tgt);
  }
}
function shoot(att, tgt, kind) {
  const [ax, ay] = center(att), [bx, by] = center(tgt);
  FX.push({ k: kind || 'arrow', x0: ax, y0: ay, x1: bx, y1: by, t: 0, d: 0.35 });
}
function fight(u, tgt, dt, st) {
  if (u.hold && gap(u, tgt) > st.rng + 0.2) { u.task = null; u.path = null; return false; }
  if (gap(u, tgt) <= st.rng) {
    u.path = null;
    const [tx, ty] = center(tgt); const sx = (tx - u.x) - (ty - u.y); if (Math.abs(sx) > 0.05) u.face = sx > 0 ? 1 : -1;
    if (u.cool <= 0) { u.cool = st.cd; if (st.ranged) shoot(u, tgt, st.ranged); hit(u, tgt, st.atk); u.swing = S.t; }
    return true;
  }
  if (!u.path || !u.path.length || (u.repath || 0) < S.t) { u.repath = S.t + 0.8; goNear(u, tgt); }
  moveAlong(u, dt);
  return false;
}
function enemyNear(u, r) {
  let best = null, bd = r;
  for (const e of S.ents) {
    if (e.k === 'r' || e.team === u.team || e.dead || e.carcass != null) continue;
    if (e.team === -1 && (!(e.ani && ANIMALS[e.type].hostile) || u.team === 2)) continue;
    const d = gap(u, e); if (d < bd) { bd = d; best = e; }
  }
  return best;
}
function stepUnit(u, dt) {
  const st = unitStats(u.type, u.team);
  u.cool -= dt;
  const tk = u.task;
  if (!tk) {
    if ((st.mil || u.team === 2) && (u.look || 0) < S.t) { u.look = S.t + 0.4; const en = enemyNear(u, u.hold ? st.rng + 0.3 : st.mil ? 5.5 : 0); if (en) cmdAttack(u, en); }
    return;
  }
  if (tk.k === 'move') { if (moveAlong(u, dt)) { u.task = tk.then || null; if (st.mil) { const en = enemyNear(u, 5); if (en) cmdAttack(u, en); } } return; }
  if (tk.k === 'amove') { // attack-move toward a point
    const en = enemyNear(u, 5.5); if (en) { u.task = { k: 'attack', tgt: en.id, back: tk }; u.path = null; return; }
    if (!u.path) goTo(u, tk.x, tk.y);
    if (moveAlong(u, dt)) { const t2 = targetFor(u); if (t2) cmdAttack(u, t2); else u.task = null; }
    return;
  }
  if (tk.k === 'attack') {
    const tgt = E.get(tk.tgt);
    if (!tgt || tgt.dead || tgt.carcass) { u.task = tk.back || null; u.path = null; if (!u.task && st.mil) { const en = enemyNear(u, 5.5); if (en) cmdAttack(u, en); } return; }
    fight(u, tgt, dt, st); return;
  }
  if (tk.k === 'hunt') {
    const a = E.get(tk.tgt);
    if (!a || a.dead) { u.task = null; return; }
    if (a.carcass) { u.task = { k: 'gather', n: a.id, res: 'f' }; return; }
    fight(u, a, dt, { rng: 2.8, cd: 1.3, atk: 4, ranged: 'spear' }); return;
  }
  if (tk.k === 'repair') {
    const b = E.get(tk.b);
    if (!b || b.dead || b.hp >= b.mhp) { u.task = null; return; }
    if (gap(u, b) > 0.75) { if (!u.path) goNear(u, b); if (moveAlong(u, dt) && gap(u, b) > 0.75) { u.path = null; u.tries = (u.tries || 0) + 1; if (u.tries > 5) { u.tries = 0; u.task = null; } } return; }
    u.path = null; if (S.t - (u.swing || 0) > 0.9) u.swing = S.t;
    const d = BUILDS[b.type], rate = b.mhp / Math.max(8, d.time * 1.4) * dt; // HP per tick
    const frac = Math.min(rate, b.mhp - b.hp) / b.mhp, cost = {};
    for (const k in d.cost) cost[k] = d.cost[k] * 0.5 * frac;
    if (b.type === 'tc') cost.w = (cost.w || 0) + 200 * 0.5 * frac;
    if (!can(u.team, cost)) { if (u.team === 1 && (S.repWarn || 0) < S.t) { S.repWarn = S.t + 4; toast(T(['수리할 자원이 모자라요', 'Not enough resources to repair'])); } u.task = null; return; }
    pay(u.team, cost); b.hp = Math.min(b.mhp, b.hp + rate);
    if (b.hp >= b.mhp) { u.task = null; if (u.team === 1) floatTxt(b, '🔧 ' + T(['수리 완료', 'Repaired'])); }
    return;
  }
  if (tk.k === 'build') {
    const b = E.get(tk.b);
    if (!b || b.dead || b.prog >= 1) { u.task = null; if (b && !b.dead && b.prog >= 1) afterBuild(u, b); return; }
    if (gap(u, b) > 0.75) { if (!u.path) goNear(u, b); if (moveAlong(u, dt) && gap(u, b) > 0.75) { u.path = null; u.tries = (u.tries || 0) + 1; if (u.tries > 5) { u.tries = 0; u.task = null; } } return; }
    u.path = null; u.swing = S.t;
    const d = BUILDS[b.type]; const add = dt / Math.max(1, d.time);
    b.prog = Math.min(1, b.prog + add); b.hp = Math.min(b.mhp, b.hp + b.mhp * add * 0.9);
    if (b.prog >= 1) { b.hp = Math.max(b.hp, b.mhp * 0.9); onBuilt(b); afterBuild(u, b); }
    return;
  }
  if (tk.k === 'gather') {
    let n = E.get(tk.n);
    const full = u.carry && u.carry.amt >= 10;
    if (!full && n && takenBy(n, u)) n = null; // lost it to another villager
    if (n && (n.k === 'r' || n.k === 'b') && !full) n.by = u.id;
    if (!full && (!n || n.dead || (n.k === 'r' && n.amt <= 0) || (n.ani && !n.carcass))) {
      const nn = tk.res && tk.res !== 'f' ? nearestNode(u, tk.res) : (nearestNode(u, 'f', null, 6) || null);
      if (nn) { tk.n = nn.id; n = nn; nn.by = u.id; } else if (u.carry && u.carry.amt > 0) { tk.ret = 1; } else { u.task = null; return; }
    }
    if (tk.ret || full) { // carry back
      const dr = nearestDrop(u, u.carry.res);
      if (!dr) { u.task = null; return; }
      if (gap(u, dr) > 0.75) { if (!u.path || tk.dr !== dr.id) { tk.dr = dr.id; goNear(u, dr); } if (moveAlong(u, dt) && gap(u, dr) > 0.75) { u.path = null; u.tries = (u.tries || 0) + 1; if (u.tries > 5) { u.tries = 0; u.task = null; } } return; }
      u.tries = 0;
      S.teams[u.team].res[u.carry.res] += u.carry.amt; if (u.team === 1) floatTxt(u, '+' + Math.floor(u.carry.amt) + RES_ICON[u.carry.res]);
      S.stats.gathered += u.carry.amt; u.carry = null; tk.ret = 0; tk.dr = null; u.path = null; return;
    }
    if (!n) { u.task = null; return; }
    if (gap(u, n) > (n.k === 'b' ? 0.05 : 0.75)) {
      if (n.k === 'b' && n.type === 'farm') { // walk onto the field
        const [fx, fy] = center(n); if (!u.path) { u.path = findPath(u.x, u.y, { c: [fx, fy], ok: (i, j) => i >= n.i && i < n.i + 2 && j >= n.j && j < n.j + 2, enter: 1 }); }
        if (moveAlong(u, dt) && gap(u, n) > 0.05) { u.path = [[fx, fy]]; } else if (!u.path || !u.path.length) { u.x = fx - 0.3 + (u.id % 3) * 0.3; u.y = fy; }
        if (Math.hypot(u.x - fx, u.y - fy) > 1.2) return;
      } else {
        if (!u.path) goNear(u, n);
        if (!moveAlong(u, dt)) return;
        if (gap(u, n) > 0.75) { u.path = null; u.tries = (u.tries || 0) + 1; if (u.tries > 4) { u.tries = 0; const nn = nearestNode(u, tk.res, null, 8); if (nn && nn !== n) tk.n = nn.id; else u.task = null; } return; }
      }
    }
    u.path = null; if (S.t - (u.swing || 0) > 0.9) { u.swing = S.t; if (n.k === 'r') { n.hit = S.t; if (shown(u)) FX.push({ k: 'spark', x0: n.i + 0.5, y0: n.j + 0.5, c: NODES[n.type].res === 'w' ? '#c9a56a' : NODES[n.type].res === 's' ? '#ddd' : NODES[n.type].res === 'b' ? '#ff9a3c' : '#e04a6a', seed: R() * 6, t: 0, d: 0.4 }); } }
    const res = n.k === 'r' ? NODES[n.type].res : 'f';
    if (!u.carry || u.carry.res !== res) u.carry = { res, amt: 0 };
    let g = gatherRate(u, res, n) * dt;
    if (n.k === 'r') { g = Math.min(g, n.amt); n.amt -= g; if (n.amt <= 0) kill(n); }
    else if (n.ani) { g = Math.min(g, n.carcass); n.carcass -= g; if (n.carcass <= 0) kill(n); }
    u.carry.amt += g;
    return;
  }
}
function afterBuild(u, b) {
  const d = BUILDS[b.type];
  if (d.farm) { cmdGather(u, b); return; }
  if (d.drop) { const n = nearestNode(u, 'w', null, 7) || nearestNode(u, 's', null, 7); if (n) cmdGather(u, n); return; }
  // continue on another unfinished building nearby
  let best = null, bd = BUILDS[b.type].wall ? 14 : 8;
  for (const o of S.ents) if (o.k === 'b' && o.team === u.team && o.prog < 1) { const dd = dist(o, u); if (dd < bd) { bd = dd; best = o; } }
  if (best) cmdBuild(u, best);
}
function onBuilt(b) {
  for (let k = 0; k < 5; k++) FX.push({ k: 'dust', x0: b.i + R() * b.s, y0: b.j + b.s - R() * 0.5, vx: R() - 0.5, t: -k * 0.06, d: 0.9 });
  if (b.team === 1) { S.stats.built++; toast(T(['완성: ', 'Built: ']) + T(BUILDS[b.type].name)); sfx('build'); }
}
function targetFor(u) { // nearest enemy building or unit for attackers
  let best = null, bd = 1e9;
  for (const e of S.ents) if (e.team > 0 && e.team !== u.team && (e.k === 'b' || e.k === 'u')) { const d = dist(u, e) + (e.k === 'b' && e.type === 'tc' ? -3 : 0) + (e.k === 'b' && BUILDS[e.type].wall ? 6 : 0); if (d < bd) { bd = d; best = e; } }
  return best;
}
const UPG = [null, { w: 80, s: 60 }, { w: 130, s: 110 }, { w: 180, s: 160, b: 40 }], UPG_T = [0, 20, 26, 32];
function upgCost(b) { const c = Object.assign({}, UPG[(b.lv || 0) + 1] || {}); if (c.b && era(b.team) < 2) { c.s += 60; delete c.b; } return c; }
function shotOf(b) { const d = BUILDS[b.type], lv = b.lv || 0; return { atk: d.shoot.atk * (b.type === 'tc' && era(b.team) > 1 ? (era(b.team) > 2 ? 2.1 : 1.6) : 1) * (era(b.team) > 2 && b.type !== 'tc' ? 1.3 : 1) + lv * 2, rng: d.shoot.rng + lv, cd: d.shoot.cd * (1 - lv * 0.06) }; }
function stepBuilding(b, dt) {
  const d = BUILDS[b.type];
  if (b.prog < 1) return;
  b.cool -= dt;
  if (d.shoot) {
    const sh = shotOf(b);
    if (b.cool <= 0) { const en = enemyNear(b, sh.rng); if (en) { b.cool = sh.cd; shoot(b, en, 'arrow'); hit(b, en, sh.atk); } }
  }
  if (b.q.length) {
    const ty = b.q[0]; const ut = UNITS[ty];
    if (popOf(b.team) - uPop(ty, b.team) >= popCap(b.team) && b.qt === 0) { b.wait = 1; return; }
    b.wait = 0; b.qt = (b.qt || 0) + dt;
    if (b.qt >= ut.time * (b.team === 2 ? 0.8 : 1)) {
      b.qt = 0; b.q.shift();
      const sp = spawnPoint(b); const u = newUnit(ty, b.team, sp[0], sp[1]);
      if (b.team === 1) { S.stats.trained++; sfx('spawn'); }
      if (b.rally) { const [rx, ry, rid] = b.rally; const tgt = rid && E.get(rid); if (tgt && ut.worker && (tgt.k === 'r' || (tgt.k === 'b' && BUILDS[tgt.type].farm))) cmdGather(u, tgt); else cmdMove(u, rx, ry); }
      else if (ut.worker && b.team === 1) { const n = nearestNode(u, 'f', null, 8) || nearestNode(u, 'w', null, 10); if (n) cmdGather(u, n); }
    }
  }
  if (b.rq) { // research or age-up
    b.rqt = (b.rqt || 0) + dt;
    const tm = b.rq === 'era' ? (era(b.team) >= 2 ? 60 : 40) : b.rq === 'upg' ? UPG_T[(b.lv || 0) + 1] : RESEARCH[b.rq].time * (1 - bonus(b.team, 'rsp'));
    if (b.rqt >= tm) {
      const r = b.rq; b.rq = null; b.rqt = 0;
      if (r === 'era') { if (era(b.team) >= 2) { if (b.team === 1) openIronPick(); else advanceAI3(); } else if (b.team === 1) { openNationPick(); } else advanceAI(); }
      else if (r === 'upg') { b.lv = Math.min(3, (b.lv || 0) + 1); b.mhp = Math.round(b.mhp * 1.12); b.hp = Math.min(b.mhp, b.hp + b.mhp * 0.12); if (b.team === 1) { toast(T(['강화 완료: ', 'Upgraded: ']) + T(BUILDS[b.type].name) + ' ' + '★'.repeat(b.lv)); sfx('build'); } }
      else { S.teams[b.team].tech[r] = 1; if (b.team === 1) { toast(T(['연구 완료: ', 'Research done: ']) + T(RESEARCH[r].name)); sfx('build'); } }
    }
  }
}
function spawnPoint(b) {
  for (let r = 1; r < 5; r++) for (let k = 0; k < 16; k++) {
    const i = b.i - r + Math.floor(R() * (b.s + 2 * r)), j = b.j + b.s + r - 1 - Math.floor(R() * 2);
    if (passable(i, j)) return [i + 0.5, j + 0.5];
  }
  return [b.i + b.s + 0.5, b.j + b.s + 0.5];
}
function stepAnimal(a, dt) {
  const d = ANIMALS[a.type];
  if (a.carcass != null) return;
  a.cool -= dt;
  if (a.flee) {
    const f = E.get(a.flee);
    if (!f || f.dead || dist(a, f) > 7) { a.flee = null; a.path = null; }
    else if (!a.path || !a.path.length) { const dx = a.x - f.x, dy = a.y - f.y, L = Math.hypot(dx, dy) || 1; goTo(a, Math.max(1, Math.min(N - 1, a.x + dx / L * 4)), Math.max(1, Math.min(N - 1, a.y + dy / L * 4))); }
    moveAlong(a, dt, 1.1); return;
  }
  if (a.task && a.task.k === 'attack') {
    const t = E.get(a.task.tgt);
    if (!t || t.dead || dist(a, t) > 9) { a.task = null; a.path = null; return; }
    fight(a, t, dt, d); return;
  }
  if (d.hostile && (a.look || 0) < S.t) { a.look = S.t + 1; let best = null, bd = 4; for (const e of S.ents) if (e.k === 'u' && e.team === 1) { const g = gap(a, e); if (g < bd) { bd = g; best = e; } } if (best) { a.task = { k: 'attack', tgt: best.id }; return; } }
  if (!a.path || !a.path.length) { if (R() < dt * 0.15) { const [hx, hy] = a.home; goTo(a, Math.max(1, Math.min(N - 2, hx + (R() - 0.5) * 6)), Math.max(1, Math.min(N - 2, hy + (R() - 0.5) * 6))); } }
  else moveAlong(a, dt, 0.45);
}
function stepWild(dt) { // wolves now and then in the prehistoric age
  S.wildT = (S.wildT || 0) + dt;
  if (S.wildT > 95 && era(1) === 1) {
    S.wildT = 0; const wolves = S.ents.filter(e => e.ani && ANIMALS[e.type].hostile).length;
    if (wolves < 8) for (let tries = 0; tries < 40; tries++) { const i = 2 + Math.floor(R() * (N - 4)), j = 2 + Math.floor(R() * (N - 4)); if (passable(i, j) && Math.hypot(i - PB[0], j - PB[1]) > 16 && Math.hypot(i - AB[0], j - AB[1]) > 12) { newAnimal('wolf', i + 0.5, j + 0.5); break; } }
  }
}

/* ---------- AI neighbour ---------- */
function stepAI(dt) {
  const A = S.ai, tm = S.teams[2]; if (!tm || S.over) return;
  const tc = S.ents.find(e => e.k === 'b' && e.team === 2 && e.type === 'tc'); if (!tc) return;
  const mul = [0.7, 1.0, 1.45][S.diff];
  const workers = S.ents.filter(e => e.k === 'u' && e.team === 2 && e.type === 'worker').length;
  // income from virtual + visible workers
  const inc = (1.1 + workers * 0.45) * mul * dt;
  tm.res.f += inc; tm.res.w += inc * 0.8; tm.res.s += inc * 0.45; if (tm.era > 1) tm.res.b += inc * (tm.era > 2 ? 0.6 : 0.4);
  // keep a few visible workers busy near home
  if (workers < 4 && !tc.q.includes('worker') && can(2, { f: 50 })) { pay(2, { f: 50 }); tc.q.push('worker'); }
  for (const u of S.ents) if (u.k === 'u' && u.team === 2 && u.type === 'worker' && !u.task) { const n = nearestNode(u, ['w', 'f', 's'][u.id % 3], [tc.i + 1, tc.j + 1], 9); if (n) { u.task = { k: 'gather', n: n.id, res: NODES[n.type].res }; } }
  // grow the town
  A.bt = (A.bt || 0) + dt;
  if (A.bt > 45 / mul) {
    A.bt = 0; const plan = tm.era > 2 ? ['house', 'cstable', 'tower', 'smithy', 'house', 'barracks', 'tower'] : tm.era > 1 ? ['house', 'tower', 'barracks', 'house', 'stable', 'tower', 'forge'] : ['house', 'workshop', 'tower', 'house', 'lodge', 'house', 'tower'];
    const ty = plan[(A.nb || 0) % plan.length];
    const spot = findSpot(2, ty, tc.i + 1, tc.j + 1, 9); if (spot) { newBuilding(ty, 2, spot[0], spot[1], true); A.nb = (A.nb || 0) + 1; }
    if (S.diff > 0 && (A.nb % 3 === 0)) { const tw = S.ents.find(x => x.k === 'b' && x.team === 2 && BUILDS[x.type].shoot && (x.lv || 0) < Math.min(3, S.diff + Math.floor(S.t / 600))); if (tw) { tw.lv = (tw.lv || 0) + 1; tw.mhp = Math.round(tw.mhp * 1.12); } }
  }
  // age up
  if (tm.era === 1 && S.t > [900, 720, 560][S.diff]) { tm.era = 2; advanceAI(); }
  if (tm.era === 2 && S.t > [1900, 1550, 1250][S.diff]) advanceAI3();
  // army
  const army = S.ents.filter(e => e.k === 'u' && e.team === 2 && UNITS[e.type].mil);
  const barr = S.ents.filter(e => e.k === 'b' && e.team === 2 && e.prog >= 1 && BUILDS[e.type].trains && BUILDS[e.type].trains.some(t => UNITS[t].mil));
  if (army.length < Math.min(tm.era > 2 ? 22 : 16, 3 + S.diff * 2 + Math.floor(S.t / 110))) for (const b of barr) if (!b.q.length) {
    const opts = BUILDS[b.type].trains.filter(t => !UNITS[t].era || tm.era >= UNITS[t].era);
    const ty = opts[Math.floor(R() * opts.length)]; const c = UNITS[ty].cost;
    if (can(2, c)) { pay(2, c); b.q.push(ty); }
  }
  // raids
  A.wt = (A.wt || 0) + dt;
  const first = [480, 330, 240][S.diff];
  if (!A.waves && A.wt > first || A.waves && A.wt > Math.max(120, [260, 200, 150][S.diff] - A.waves * 6)) {
    A.wt = 0;
    const idle = army.filter(u => !u.task || u.task.k !== 'amove');
    const size = Math.min(idle.length, 2 + Math.floor((A.waves || 0) * (0.7 + S.diff * 0.5)));
    if (size >= 2) {
      A.waves = (A.waves || 0) + 1;
      const ptc = S.ents.find(e => e.k === 'b' && e.team === 1 && e.type === 'tc');
      const [gx, gy] = ptc ? center(ptc) : [8, 8];
      for (const u of idle.slice(0, size)) { u.task = { k: 'amove', x: gx, y: gy + 2 }; u.path = null; }
      if (S.teams[1]) { toast(T(['⚠️ 이웃 부족이 쳐들어와요!', '⚠️ The neighbours are raiding!']), 4000); sfx('horn'); S.alert = S.t; S.alertAt = [gx, gy]; }
    }
  }
}
function advanceAI3() {
  const tm = S.teams[2]; tm.era = 3;
  if (tm.nat3 == null) tm.nat3 = NATIONS[tm.nat != null ? tm.nat : 0].next3 || 0;
  if (S.diff > 0) tm.tech.ironarms = 1;
  ensureIron();
  for (const e of S.ents) if (e.k === 'b' && e.team === 2 && e.type === 'tc') { e.mhp = 2600; e.hp = Math.min(2600, e.hp + 800); }
}
function advanceAI() {
  const tm = S.teams[2]; tm.era = 2;
  if (tm.nat == null) tm.nat = CULTURES[tm.cul].next;
  // AI gets a free bronze toolset
  tm.tech.bronzearms = S.diff > 0 ? 1 : 0;
}
function findSpot(t, type, ci, cj, r) {
  const s = BUILDS[type].s;
  for (let k = 0; k < 80; k++) {
    const i = Math.round(ci + (R() - 0.5) * 2 * r), j = Math.round(cj + (R() - 0.5) * 2 * r);
    if (spotOk(type, i, j, 1)) return [i, j];
  }
  return null;
}
function spotOk(type, i, j, margin = 0) {
  const s = BUILDS[type].s;
  for (let jj = j - margin; jj < j + s + margin; jj++) for (let ii = i - margin; ii < i + s + margin; ii++) {
    if (!inb(ii, jj)) return false;
    const inside = ii >= i && ii < i + s && jj >= j && jj < j + s;
    const t = S.map.ter[idx(ii, jj)];
    if (inside && (t === 3 || t === 4 || S.map.occ[idx(ii, jj)])) return false;
    if (!inside && margin && S.map.occ[idx(ii, jj)] && E.get(S.map.occ[idx(ii, jj)])?.k === 'b' && !BUILDS[E.get(S.map.occ[idx(ii, jj)]).type].wall) return false;
  }
  // units standing there
  if (BUILDS[type].s > 0) for (const u of S.ents) if (u.k === 'u' && u.x >= i && u.x < i + s && u.y >= j && u.y < j + s && !(u.ani && u.carcass != null)) return false;
  return true;
}

/* ---------- new game ---------- */
function newGame(ci, diff) {
  RES_ICON.b = '🔶';
  const seed = (Date.now() & 0xffffff) | 1;
  S = { v: 1, t: 0, nid: 0, seed, diff, ents: [], teams: {}, ai: {}, stats: { gathered: 0, built: 0, trained: 0, kills: 0 }, tut: 0, lang: LANG };
  S.map = genMap(seed);
  E = new Map(); sel = [];
  let ai = Math.floor(R() * CULTURES.length); if (ai === ci) ai = (ai + 3) % CULTURES.length;
  S.teams[1] = { cul: ci, nat: null, era: 1, res: { f: 200, w: 200, s: 100, b: 0 }, tech: {} };
  S.teams[2] = { cul: ai, nat: null, era: 1, res: { f: 200, w: 200, s: 100, b: 0 }, tech: {} };
  // bases
  const [pi, pj] = PB, [qi, qj] = AB;
  const p = newBuilding('tc', 1, pi - 1, pj - 1, true), q = newBuilding('tc', 2, qi - 1, qj - 1, true);
  for (let k = 0; k < 4; k++) newUnit('worker', 1, pi + 2.5 + (k % 2), pj + 3.6 + Math.floor(k / 2) * 0.6);
  for (let k = 0; k < 3; k++) newUnit('worker', 2, qi + 3.5 + (k % 2), qj + 3.5);
  newUnit('warrior', 2, qi - 1.5, qj + 3.5);
  if (diff > 0) newBuilding('tower', 2, qi - 3, qj - 3, true);
  newBuilding('house', 2, qi - 4, qj + 1, true); newBuilding('workshop', 2, qi + 1, qj - 4, true);
  if (diff > 1) newBuilding('lodge', 2, qi - 4, qj - 4, true);
  // resources: forests, rocks, berries around each base and across the map
  const put = (type, i, j) => { if (inb(i, j) && passable(i, j) && S.map.ter[idx(i, j)] !== 2 && !near(i, j, 2)) newNode(type, i, j); };
  const near = (i, j, r) => S.ents.some(e => e.k === 'b' && Math.abs(e.i + e.s / 2 - i - 0.5) < e.s / 2 + r && Math.abs(e.j + e.s / 2 - j - 0.5) < e.s / 2 + r);
  for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
    if (Math.hypot(i - pi, j - pj) < 5 || Math.hypot(i - qi, j - qj) < 5) continue;
    const t = S.map.ter[idx(i, j)];
    if (t === 1 && R() < 0.4) put(R() < 0.25 ? 'bamboo' : 'oak', i, j);
    else if (t === 0 && R() < 0.018) put('oak', i, j);
    else if (t === 5 && R() < 0.045) put('rock', i, j);
  }
  const cluster = (type, ci, cj, n, r = 1.6) => { for (let k = 0; k < n * 3 && n > 0; k++) { const i = Math.round(ci + (R() - 0.5) * 2 * r), j = Math.round(cj + (R() - 0.5) * 2 * r); if (inb(i, j) && passable(i, j) && !near(i, j, 1)) { newNode(type, i, j); n--; } } };
  for (const [bi, bj] of [PB, AB]) {
    cluster('oak', bi - 6, bj + 5, 12, 2.4); cluster('oak', bi + 6, bj - 6, 10, 2.2); cluster('berry', bi + 5, bj + 4, 6, 1.4); cluster('rock', bi - 5, bj - 5, 5, 1.3); cluster('oak', bi + 9, bj + 8, 8, 2);
    cluster('copper', bi + 11, bj - 3, 3, 1.2); cluster('tin', bi - 3, bj + 11, 3, 1.2);
  }
  const area = N * N / 1936; // the first map was 44×44
  const rp = () => 6 + R() * (N - 12);
  for (let k = 0; k < Math.round(6 * area); k++) cluster('rock', rp(), rp(), 3, 1);
  for (let k = 0; k < Math.round(4 * area); k++) cluster('berry', rp(), rp(), 3, 1);
  for (let k = 0; k < Math.round(4 * area); k++) cluster(k % 2 ? 'tin' : 'copper', rp(), rp(), 3, 1.2);
  for (const [bi, bj] of [PB, AB]) { cluster('ironore', bi + 13, bj + 6, 3, 1.2); cluster('mulberry', bi - 8, bj + 10, 3, 1.4); }
  for (let k = 0; k < Math.round(3 * area); k++) cluster(['ironore', 'salt', 'ironore', 'mulberry'][k % 4], rp(), rp(), 3, 1.2);
  S.iron = 1;
  // animals
  const herd = (type, ci, cj, n) => { for (let k = 0; k < n; k++) { const x = ci + (R() - 0.5) * 3, y = cj + (R() - 0.5) * 3; if (passable(Math.floor(x), Math.floor(y))) newAnimal(type, x, y); } };
  herd('deer', pi + 7, pj + 2, 3); herd('pheasant', pi + 2, pj + 8, 2); herd('boar', pi + 10, pj + 9, 1);
  for (let k = 0; k < Math.round(7 * area); k++) { const ty = ['deer', 'deer', 'boar', 'aurochs', 'goat', 'pheasant', 'deer'][k % 7]; herd(ty, rp(), rp(), ty === 'aurochs' ? 2 : 3); }
  for (let k = 0; k < Math.round(2 * area); k++) { const x = rp(), y = rp(); if (Math.hypot(x - pi, y - pj) > 18) herd('mammoth', x, y, 1); }
  for (let k = 0; k < Math.round(2 * area); k++) { const x = rp(), y = rp(); if (Math.hypot(x - pi, y - pj) > 16) herd(k % 2 ? 'camel' : 'elephant', x, y, k % 2 ? 3 : 2); }
  for (let k = 0; k < Math.round(1.5 * area); k++) { const x = rp(), y = rp(); if (Math.hypot(x - pi, y - pj) > 20 && Math.hypot(x - qi, y - qj) > 12) newAnimal(k % 2 ? 'wolf' : 'tiger', x, y); }
  focusOn(p); S.explored = new Array(N * N).fill(0); reveal();
  save();
}

/* ---------- end ---------- */
function checkEnd() {
  if (S.over) return;
  const p = S.ents.some(e => e.k === 'b' && e.team === 1 && e.type === 'tc');
  const a = S.ents.some(e => e.k === 'b' && e.team === 2 && e.type === 'tc');
  if (!a) { S.over = 'win'; endScreen(true); }
  else if (!p) { S.over = 'lose'; endScreen(false); }
}

/* ---------- vision: explored (remembered) and visible (now) ---------- */
let VIS = new Uint8Array(N * N);
function reveal() {
  if (!S.explored) S.explored = new Array(N * N).fill(0);
  VIS.fill(0);
  for (const e of S.ents) if (e.team === 1) {
    const [x, y] = center(e); const r = e.k === 'b' ? (e.prog < 1 ? 3 : (BUILDS[e.type].los || 5.5)) : 5;
    for (let j = Math.floor(y - r); j <= y + r; j++) for (let i = Math.floor(x - r); i <= x + r; i++) if (inb(i, j) && (i + 0.5 - x) ** 2 + (j + 0.5 - y) ** 2 <= r * r) { S.explored[idx(i, j)] = 1; VIS[idx(i, j)] = 1; }
  }
  fogDirty = 1;
}
const seen = (i, j) => S.explored && S.explored[idx(Math.max(0, Math.min(N - 1, i)), Math.max(0, Math.min(N - 1, j)))];
const visAt = (x, y) => VIS[idx(Math.max(0, Math.min(N - 1, Math.floor(x))), Math.max(0, Math.min(N - 1, Math.floor(y))))];
function shown(e) { // what the player may see of an entity
  if (e.team === 1) return true;
  const [x, y] = center(e);
  if (e.k === 'b' || e.k === 'r') return seen(Math.floor(x), Math.floor(y));
  return visAt(x, y);
}

/* ---------- view geometry ---------- */
let HUDH = 0;
function viewH() { return VH - HUDH; }
function iso(x, y) { return [(x - y) * TW / 2, (x + y) * TH / 2]; }
function toScreen(x, y) { const [a, b] = iso(x, y); return [(a - cam.x) * cam.z + VW / 2, (b - cam.y) * cam.z + viewH() / 2]; }
function toWorld(sx, sy) { const a = (sx - VW / 2) / cam.z + cam.x, b = (sy - viewH() / 2) / cam.z + cam.y; return [(a / (TW / 2) + b / (TH / 2)) / 2, (b / (TH / 2) - a / (TW / 2)) / 2]; }
function focusOn(e) { const [x, y] = Array.isArray(e) ? e : center(e); const [a, b] = iso(x, y); cam.x = a; cam.y = b; clampCam(); }
function clampCam() { const [a0] = iso(0, N), [a1] = iso(N, 0), [, b1] = iso(N, N); cam.x = Math.max(a0 * 0.96, Math.min(a1 * 0.96, cam.x)); cam.y = Math.max(TH * 3, Math.min(b1 - TH * 3, cam.y)); }

/* ---------- ground: one pre-painted, blended picture of the whole map ---------- */
const GT = 56, GH = 28, CH = 1024; // ground picture: tile size and chunk size
let ground = null, fogC = null, fogX = null, fogDirty = 1, miniC = null, miniX = null;
function buildGround() {
  const W = N * GT, H = N * GH + GH;
  const P = (i, j) => [(i - j) * GT / 2 + W / 2, (i + j) * GH / 2];
  rnd.seed(S.seed ^ 0x5bd1);
  // smooth, curved masks for each ground type (blurred tile map, then a soft threshold)
  const RZ = 5, MW = N * RZ;
  const smoothMask = (t, lo, hi) => {
    const f = new Float32Array(MW * MW);
    for (let y = 0; y < MW; y++) for (let x = 0; x < MW; x++) f[y * MW + x] = t.includes(S.map.ter[idx(Math.floor(x / RZ), Math.floor(y / RZ))]) ? 1 : 0;
    const tmp = new Float32Array(MW * MW), r = Math.round(RZ * 0.9);
    for (let pass = 0; pass < 2; pass++) {
      for (let y = 0; y < MW; y++) { let s = 0; for (let x = -r; x <= r; x++) s += f[y * MW + Math.max(0, Math.min(MW - 1, x))]; for (let x = 0; x < MW; x++) { tmp[y * MW + x] = s / (2 * r + 1); s += f[y * MW + Math.min(MW - 1, x + r + 1)] - f[y * MW + Math.max(0, x - r)]; } }
      for (let x = 0; x < MW; x++) { let s = 0; for (let y = -r; y <= r; y++) s += tmp[Math.max(0, Math.min(MW - 1, y)) * MW + x]; for (let y = 0; y < MW; y++) { f[y * MW + x] = s / (2 * r + 1); s += tmp[Math.min(MW - 1, y + r + 1) * MW + x] - tmp[Math.max(0, y - r) * MW + x]; } }
    }
    const c = document.createElement('canvas'); c.width = MW; c.height = MW; const cg = c.getContext('2d'); const d = cg.createImageData(MW, MW);
    for (let k = 0; k < MW * MW; k++) { const v = Math.max(0, Math.min(1, (f[k] - lo) / (hi - lo))); d.data[k * 4 + 3] = Math.round(255 * v * v * (3 - 2 * v)); }
    cg.putImageData(d, 0, 0); return c;
  };
  const layers = [[[5], 'p73', 0.25, 0.7], [[1], 'p69', 0.2, 0.7], [[2, 3, 4], 'p70', 0.12, 0.42], [[3, 4], 'p71', 0.26, 0.46], [[4], 'p72', 0.22, 0.5]].filter(l => l[0].some(v => S.map.ter.includes(v)));
  const masks = layers.map(l => smoothMask(l[0], l[2], l[3]));
  // light/shade patches and grass tufts, placed once
  const blots = [], tufts = [];
  for (let k = 0; k < N * N / 5; k++) { const i = R() * N, j = R() * N; if (S.map.ter[idx(Math.floor(i), Math.floor(j))] >= 3) continue; blots.push([...P(i, j), GT * (0.6 + R() * 1.4), R() < 0.55]); }
  for (let k = 0; k < N * N / 3; k++) { const i = R() * N, j = R() * N; if (S.map.ter[idx(Math.floor(i), Math.floor(j))] >= 2) continue; tufts.push([...P(i, j), R() < 0.5, [R(), R(), R()]]); }
  const tmp = document.createElement('canvas'); tmp.width = CH; tmp.height = CH; const tg = tmp.getContext('2d');
  const grass = img('p68');
  const chunks = [];
  for (let cy = 0; cy < H; cy += CH) for (let cx0 = 0; cx0 < W; cx0 += CH) {
    const c = document.createElement('canvas'); c.width = Math.min(CH, W - cx0); c.height = Math.min(CH, H - cy); const cg = c.getContext('2d');
    // which tiles touch this chunk (tile bbox test)
    const tiles = [];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const [x, y] = P(i, j); if (x + GT > cx0 && x - GT < cx0 + c.width && y + GH * 1.2 > cy && y - GH * 0.2 < cy + c.height) tiles.push([i, j, x - cx0, y - cy]); }
    if (!tiles.length) continue;
    for (const [, , x, y] of tiles) cg.drawImage(grass, x - GT * 0.56, y - GH * 0.06, GT * 1.12, GH * 1.12);
    layers.forEach(([t, k], li) => {
      tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over'; tg.clearRect(0, 0, CH, CH);
      const im = img(k); for (const [, , x, y] of tiles) tg.drawImage(im, x - GT * 0.56, y - GH * 0.06, GT * 1.12, GH * 1.12);
      tg.globalCompositeOperation = 'destination-in';
      tg.setTransform(GT / 2 / RZ, GH / 2 / RZ, -GT / 2 / RZ, GH / 2 / RZ, W / 2 - cx0, -cy);
      tg.imageSmoothingEnabled = true; tg.drawImage(masks[li], 0, 0);
      tg.setTransform(1, 0, 0, 1, 0, 0); tg.globalCompositeOperation = 'source-over';
      cg.drawImage(tmp, 0, 0);
    });
    for (const [x, y, r, dark] of blots) {
      if (x + r < cx0 || x - r > cx0 + c.width || y + r < cy || y - r > cy + c.height) continue;
      cg.save(); cg.translate(x - cx0, y - cy); cg.scale(1, 0.5);
      const gr = cg.createRadialGradient(0, 0, 0, 0, 0, r); gr.addColorStop(0, dark ? 'rgba(40,50,10,.16)' : 'rgba(255,240,180,.11)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
      cg.fillStyle = gr; cg.fillRect(-r, -r, 2 * r, 2 * r); cg.restore();
    }
    cg.lineWidth = 1;
    for (const [x, y, lightC, q] of tufts) {
      if (x < cx0 - 8 || x > cx0 + c.width + 8 || y < cy - 8 || y > cy + c.height + 8) continue;
      cg.strokeStyle = lightC ? 'rgba(150,170,60,.5)' : 'rgba(60,90,20,.55)';
      for (let b = 0; b < 3; b++) { cg.beginPath(); cg.moveTo(x - cx0 + b * 2, y - cy); cg.lineTo(x - cx0 + b * 2 + (q[b] - 0.5) * 4, y - cy - 3 - q[b] * 4); cg.stroke(); }
    }
    // cut to the map diamond
    cg.globalCompositeOperation = 'destination-in'; cg.beginPath();
    const [tx, ty] = P(0, 0), [rx, ry] = P(N, 0), [bx, by] = P(N, N), [lx, ly] = P(0, N);
    cg.moveTo(tx - cx0, ty - cy); cg.lineTo(rx - cx0, ry - cy); cg.lineTo(bx - cx0, by - cy); cg.lineTo(lx - cx0, ly - cy); cg.closePath(); cg.fill();
    chunks.push({ c, x: cx0, y: cy });
  }
  ground = { W, H, chunks };
  fogC = document.createElement('canvas'); fogC.width = N; fogC.height = N; fogX = fogC.getContext('2d');
  miniC = document.createElement('canvas'); miniC.width = N; miniC.height = N; miniX = miniC.getContext('2d');
}
function paintFog() {
  const d = fogX.createImageData(N, N);
  for (let k = 0; k < N * N; k++) { d.data[k * 4 + 3] = !S.explored[k] ? 245 : VIS[k] ? 0 : 120; d.data[k * 4] = 8; d.data[k * 4 + 1] = 10; d.data[k * 4 + 2] = 14; }
  fogX.putImageData(d, 0, 0); fogDirty = 0;
}

/* ---------- drawing ---------- */
const DIE = []; // dying units, drawn fading
function drawSprite(key, sx, sy, h, o = {}) {
  const im = img(key); if (!im.naturalWidth) return;
  const z = cam.z, hh = h * z, ww = hh * im.naturalWidth / im.naturalHeight;
  cx.save();
  if (o.alpha != null) cx.globalAlpha = o.alpha;
  cx.translate(sx + (o.dx || 0) * z, sy - (o.bob || 0) * z);
  if (o.rot) cx.rotate(o.rot);
  if (o.flip) cx.scale(-1, 1);
  if (o.sq) cx.scale(1 + o.sq, 1 - o.sq);
  if (o.tint) cx.filter = o.tint;
  cx.drawImage(im, -ww / 2, -hh, ww, hh);
  cx.restore();
}
function ellipse(sx, sy, rx, ry, col, w = 2, fill) {
  cx.beginPath(); cx.ellipse(sx, sy, rx, ry, 0, 0, 7);
  if (fill) { cx.fillStyle = fill; cx.fill(); }
  if (col) { cx.strokeStyle = col; cx.lineWidth = w; cx.stroke(); }
}
function bar(sx, sy, w, f, col) {
  const seg = Math.max(3, Math.round(w / 7));
  cx.fillStyle = 'rgba(0,0,0,.7)'; cx.fillRect(sx - w / 2 - 1, sy - 1, w + 2, 6);
  const c = f > 0.6 ? col : f > 0.3 ? '#f2c94c' : '#eb4d3d';
  cx.fillStyle = c; cx.fillRect(sx - w / 2, sy, w * Math.max(0, Math.min(1, f)), 4);
  cx.fillStyle = 'rgba(0,0,0,.45)'; for (let k = 1; k < seg; k++) cx.fillRect(sx - w / 2 + w * k / seg, sy, 1, 4);
}
const TEAMCOL = { 1: '#36e07a', 2: '#ff5a4a', '-1': '#f2d35b' };
function draw(dt) {
  FDT = dt || 0.016;
  cx.setTransform(DPR, 0, 0, DPR, 0, 0);
  cx.fillStyle = '#0c0f0b'; cx.fillRect(0, 0, VW, VH);
  // ground picture
  if (ground) {
    const k = cam.z * TW / GT; const [ox, oy] = toScreen(0, 0); const x0 = ox - ground.W / 2 * k;
    cx.imageSmoothingQuality = 'high';
    for (const ch of ground.chunks) { const sx = x0 + ch.x * k, sy = oy + ch.y * k, w = ch.c.width * k, h = ch.c.height * k; if (sx > VW || sy > viewH() || sx + w < 0 || sy + h < 0) continue; cx.drawImage(ch.c, sx, sy, w + 0.6, h + 0.6); }
  }
  // fields and placement ghost under everything
  for (const e of S.ents) if (e.k === 'b' && BUILDS[e.type].flat && shown(e)) { const [px, py] = toScreen(e.i, e.j); if (px > -300 && px < VW + 300 && py > -300 && py < viewH() + 100) drawBuilding(e); }
  // selection circles under units
  for (const id of sel) { const e = E.get(id); if (e && e.k === 'u') { const [sx, sy] = toScreen(e.x, e.y); const w = (UNITS[e.type] || ANIMALS[e.type]).w || 1; ellipse(sx, sy, 22 * cam.z * w, 10 * cam.z * w, TEAMCOL[e.team], 2); } }
  if (rally()) { const r = rally(); const [sx, sy] = toScreen(r[0], r[1]); drawFlag(sx, sy); }
  // depth-sorted world
  const list = [], mg = 260 * cam.z;
  for (const e of S.ents) {
    if (e.k === 'b' && BUILDS[e.type].flat) continue;
    const [x, y] = center(e); const [px, py] = toScreen(x, y);
    if (px < -mg || px > VW + mg || py < -40 || py > viewH() + mg * 1.4) continue;
    if (!shown(e)) continue; list.push([x + y + (e.k === 'b' ? e.s * 0.5 - 0.2 : 0), e]);
  }
  for (const d of DIE) list.push([d.x + d.y, d]);
  list.sort((a, b) => a[0] - b[0]);
  for (const [, e] of list) { if (e.k === 'b') drawBuilding(e); else if (e.k === 'r') drawNode(e); else if (e.k === 'die') drawDying(e); else drawUnit(e); }
  // fog of war: tiny canvas stretched over the map in iso space, smoothed
  if (fogDirty) paintFog();
  cx.save();
  const z = cam.z; cx.setTransform(DPR * z * TW / 2, DPR * z * TH / 2, -DPR * z * TW / 2, DPR * z * TH / 2, DPR * (VW / 2 - cam.x * z), DPR * (viewH() / 2 - cam.y * z));
  cx.imageSmoothingEnabled = true; cx.drawImage(fogC, 0, 0); cx.restore();
  // shots, sparks, text
  for (const f of FX) drawFX(f);
  if (place) drawGhost();
  if (box) { cx.strokeStyle = '#36e07a'; cx.lineWidth = 1.5; cx.fillStyle = 'rgba(54,224,122,.10)'; const [a, b, c2, d] = box; cx.fillRect(Math.min(a, c2), Math.min(b, d), Math.abs(c2 - a), Math.abs(d - b)); cx.strokeRect(Math.min(a, c2), Math.min(b, d), Math.abs(c2 - a), Math.abs(d - b)); }
  for (let k = DIE.length - 1; k >= 0; k--) { DIE[k].t += dt; if (DIE[k].t > DIE[k].d) DIE.splice(k, 1); }
}
function rally() { if (sel.length !== 1) return null; const e = E.get(sel[0]); return e && e.k === 'b' && e.team === 1 && e.rally ? e.rally : null; }
function drawFlag(sx, sy) { const z = cam.z; cx.strokeStyle = '#3a2410'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(sx, sy); cx.lineTo(sx, sy - 40 * z); cx.stroke(); cx.fillStyle = '#36e07a'; cx.beginPath(); cx.moveTo(sx, sy - 40 * z); cx.lineTo(sx + 20 * z, sy - 33 * z); cx.lineTo(sx, sy - 26 * z); cx.fill(); }
function footprint(e) { const s = e.s; return [toScreen(e.i, e.j), toScreen(e.i + s, e.j), toScreen(e.i + s, e.j + s), toScreen(e.i, e.j + s)]; }
function wallAt(i, j, t) { if (!inb(i, j)) return false; const id = S.map.occ[idx(i, j)]; const o = id && E.get(id); return o && o.k === 'b' && o.team === t && BUILDS[o.type].wall; }
function drawWall(e, ghost) {
  const z = cam.z, d = BUILDS[e.type], brick = e.type === 'bwall', p = ghost ? 1 : 0.35 + 0.65 * (e.prog == null ? 1 : e.prog);
  const c = [e.i + 0.5, e.j + 0.5];
  const nb = ghost ? ghost : [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([a, b]) => wallAt(e.i + a, e.j + b, e.team));
  const segs = nb.length ? nb : [[0.35, -0.35], [-0.35, 0.35]];
  // draw the far half-segments first so near stakes overlap them
  const parts = segs.map(([a, b]) => [a, b]).sort((p1, p2) => (p1[0] + p1[1]) - (p2[0] + p2[1]));
  cx.save(); if (ghost) cx.globalAlpha = 0.6; else if (e.prog < 1) cx.globalAlpha = 0.85;
  if (e.hurt && S.t - e.hurt < 0.12) cx.filter = 'brightness(1.6)';
  for (const [a, b] of parts) {
    const end = [c[0] + a * 0.5, c[1] + b * 0.5];
    if (brick) { // mud-brick wall: a thick block with battlements
      const [x0, y0] = toScreen(...c), [x1, y1] = toScreen(...end), H = 34 * z * p, T = 7 * z;
      cx.fillStyle = '#b5834a'; cx.beginPath(); cx.moveTo(x0, y0); cx.lineTo(x1, y1); cx.lineTo(x1, y1 - H); cx.lineTo(x0, y0 - H); cx.closePath(); cx.fill();
      cx.fillStyle = '#d9a866'; cx.beginPath(); cx.moveTo(x0, y0 - H); cx.lineTo(x1, y1 - H); cx.lineTo(x1, y1 - H - T); cx.lineTo(x0, y0 - H - T); cx.closePath(); cx.fill();
      cx.strokeStyle = 'rgba(90,55,25,.55)'; cx.lineWidth = 1;
      for (let k = 1; k < 4; k++) { const yy = H * k / 4; cx.beginPath(); cx.moveTo(x0, y0 - yy); cx.lineTo(x1, y1 - yy); cx.stroke(); }
      cx.fillStyle = '#c99556';
      for (let k = 0; k < 2; k++) { const f = 0.2 + k * 0.5, mx = x0 + (x1 - x0) * f, my = y0 + (y1 - y0) * f; cx.fillRect(mx - 3 * z, my - H - T - 7 * z, 6 * z, 7 * z); }
    } else { // palisade: a row of sharpened logs tied together
      const n = 4;
      for (let k = 0; k <= n; k++) {
        const f = k / n; const [x, y] = toScreen(c[0] + (end[0] - c[0]) * f, c[1] + (end[1] - c[1]) * f);
        const h = (40 + ((e.i * 7 + e.j * 13 + k * 5) % 7)) * z * p, w = 7 * z;
        const gr = cx.createLinearGradient(x - w / 2, 0, x + w / 2, 0); gr.addColorStop(0, '#6b4220'); gr.addColorStop(0.5, '#a8743f'); gr.addColorStop(1, '#5a361a');
        cx.fillStyle = gr; cx.beginPath(); cx.moveTo(x - w / 2, y); cx.lineTo(x - w / 2, y - h); cx.lineTo(x, y - h - 7 * z); cx.lineTo(x + w / 2, y - h); cx.lineTo(x + w / 2, y); cx.closePath(); cx.fill();
        cx.strokeStyle = 'rgba(40,22,8,.6)'; cx.lineWidth = 0.8; cx.stroke();
      }
      const [x0, y0] = toScreen(...c), [x1, y1] = toScreen(...end);
      cx.strokeStyle = '#d8c07a'; cx.lineWidth = 1.6 * z; for (const hh of [0.3, 0.72]) { const H = 40 * z * p * hh; cx.beginPath(); cx.moveTo(x0, y0 - H); cx.lineTo(x1, y1 - H); cx.stroke(); }
    }
  }
  cx.restore();
}
function drawBuilding(e) {
  const d = BUILDS[e.type];
  if (d.wall) {
    drawWall(e);
    const [sx, sy] = toScreen(e.i + 0.5, e.j + 0.5);
    if (sel.includes(e.id)) { const [t, r, b, l] = footprint(e); cx.strokeStyle = TEAMCOL[e.team]; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(t[0], t[1]); cx.lineTo(r[0], r[1]); cx.lineTo(b[0], b[1]); cx.lineTo(l[0], l[1]); cx.closePath(); cx.stroke(); }
    if ((e.team === 1 || e.team === 2) && (sel.includes(e.id) || e.prog < 1 || e.hp < e.mhp)) bar(sx, sy - 62 * cam.z, 34 * cam.z, e.prog < 1 ? e.prog : e.hp / e.mhp, e.prog < 1 ? '#6cb6ff' : TEAMCOL[e.team]);
    return;
  }
  const [t, r, b, l] = footprint(e);
  const isSel = sel.includes(e.id);
  const key = buildSprite(e), im = img(key);
  // ground shadow under the building
  if (!d.flat) { cx.fillStyle = 'rgba(0,0,0,.22)'; cx.beginPath(); cx.moveTo(t[0] + 6, t[1] + 4); cx.lineTo(r[0] + 10, r[1] + 4); cx.lineTo(b[0] + 4, b[1] + 6); cx.lineTo(l[0], l[1] + 4); cx.closePath(); cx.fill(); }
  if (isSel) { cx.strokeStyle = TEAMCOL[e.team]; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(t[0], t[1]); cx.lineTo(r[0], r[1]); cx.lineTo(b[0], b[1]); cx.lineTo(l[0], l[1]); cx.closePath(); cx.stroke(); }
  if (!im.naturalWidth) return;
  const fw = r[0] - l[0];
  if (d.flat) { cx.globalAlpha = e.prog < 1 ? 0.45 + 0.55 * e.prog : 1; cx.drawImage(im, l[0], b[1] - fw / 2, fw, fw / 2); cx.globalAlpha = 1; }
  else {
    const big = e.type === 'tc' ? 1.12 : e.type === 'landmark' ? 1.18 : d.wall ? 1.3 : 1.1;
    const w = fw * big, h = w * im.naturalHeight / im.naturalWidth, x0 = (l[0] + r[0]) / 2 - w / 2, y0 = b[1] - h + fw * 0.07;
    if (e.prog < 1) { // rises from the ground, with a wooden scaffold
      const p = Math.max(0.08, e.prog), cut = h * p;
      cx.save(); cx.beginPath(); cx.rect(x0 - 4, y0 + h - cut, w + 8, cut + 4); cx.clip(); cx.globalAlpha = 0.95; cx.drawImage(im, x0, y0, w, h); cx.restore();
      cx.strokeStyle = 'rgba(120,80,40,.9)'; cx.lineWidth = Math.max(1.5, 2.5 * cam.z);
      const top = y0 + h - Math.max(cut, h * 0.35);
      for (const fx of [0.18, 0.5, 0.82]) { cx.beginPath(); cx.moveTo(x0 + w * fx, b[1] - fw * 0.1); cx.lineTo(x0 + w * fx, top); cx.stroke(); }
      for (let k = 0; k < 3; k++) { const yy = top + (b[1] - top) * (k / 3); cx.beginPath(); cx.moveTo(x0 + w * 0.15, yy); cx.lineTo(x0 + w * 0.85, yy + 6 * cam.z); cx.stroke(); }
    } else {
      cx.save(); if (e.hurt && S.t - e.hurt < 0.12) cx.filter = 'brightness(1.6)'; cx.drawImage(im, x0, y0, w, h); cx.restore();
      if (e.type === 'tc') { const fi = img(era(e.team) > 1 ? 'b63' : 'p48'); if (fi.naturalWidth) { const q = fw * 0.4; cx.drawImage(fi, b[0] - q * 1.3, b[1] - q * 0.75, q, q * fi.naturalHeight / fi.naturalWidth); } }
      if (e.hp < e.mhp * 0.5) smoke(e, (l[0] + r[0]) / 2, y0 + h * 0.3);
    }
  }
  if ((e.team === 1 || e.team === 2) && (isSel || e.prog < 1 || e.hp < e.mhp)) {
    const top = d.flat ? b[1] - fw * 0.55 : b[1] - fw * 1.0;
    bar((l[0] + r[0]) / 2, Math.max(20, top), Math.min(90, 60 * cam.z * e.s / 2), e.prog < 1 ? e.prog : e.hp / e.mhp, e.prog < 1 ? '#6cb6ff' : TEAMCOL[e.team]);
  }
  if (e.team === 2) { cx.fillStyle = TEAMCOL[2]; cx.beginPath(); cx.arc(b[0], b[1] - 4, 3.5, 0, 7); cx.fill(); }
  if (e.lv && e.prog >= 1) { cx.font = `${Math.round(12 * Math.max(.8, cam.z))}px system-ui`; cx.textAlign = 'center'; cx.fillStyle = '#ffd24a'; cx.strokeStyle = 'rgba(0,0,0,.7)'; cx.lineWidth = 3; const s = '★'.repeat(e.lv), y = b[1] - fw * (d.flat ? 0.55 : 1.0) - 10; cx.strokeText(s, (l[0] + r[0]) / 2, y); cx.fillText(s, (l[0] + r[0]) / 2, y); }
}
function smoke(e, x, y) { if (R() < 0.06) FX.push({ k: 'smoke', sx: x + (R() - 0.5) * 30 * cam.z, sy: y, wx: 0, t: 0, d: 1.6, scr: 1 }); }
function drawNode(e) {
  const d = NODES[e.type]; const [sx, sy] = toScreen(e.i + 0.5, e.j + 0.5);
  const dim = d.era && era(1) < d.era;
  const shake = e.hit && S.t - e.hit < 0.15 ? Math.sin(S.t * 90) * 1.5 : 0;
  ellipse(sx, sy + 6 * cam.z, 26 * cam.z, 10 * cam.z, null, 0, 'rgba(0,0,0,.2)');
  const fl = e.flash && S.t - e.flash < 0.5 ? 1 + 0.35 * Math.sin((S.t - e.flash) * 25) ** 2 : 0;
  drawSprite(d.spr, sx + shake, sy + 12 * cam.z, d.h * (0.6 + 0.4 * Math.min(1, e.amt / d.amt + 0.35)), { tint: dim ? 'grayscale(.6) brightness(.85)' : fl ? `brightness(${fl})` : null });
  if (sel.includes(e.id)) bar(sx, sy + 14 * cam.z, 40 * cam.z, e.amt / d.amt, '#f2d35b');
}
/* A sprite brought to life: the legs are drawn as two halves that step in turn,
   the body above the waist leans, swings and breathes, and turning flips through a squash. */
let FDT = 0.016;
function drawActor(key, sx, sy, h, o) {
  const im = img(key); if (!im.naturalWidth) return;
  const iw = im.naturalWidth, ih = im.naturalHeight, z = cam.z;
  const H = h * z, W = H * iw / ih;
  const legF = o.leg || 0.36, legH = H * legF, srcLeg = ih * legF, ov = ih * 0.05;
  const walk = o.walk || 0, ph = o.ph || 0, sw = Math.sin(ph);
  cx.save();
  if (o.alpha != null) cx.globalAlpha = o.alpha;
  if (o.tint) cx.filter = o.tint;
  cx.translate(sx + (o.dx || 0) * z, sy - (o.bob || 0) * z);
  cx.scale(o.fs == null ? 1 : o.fs, 1);
  // legs: back half and front half step against each other
  const stride = W * 0.085 * walk, lift = H * 0.06 * walk;
  // the two halves overlap in the middle so no gap opens between the legs
  const a0 = iw * 0.58, b0 = iw * 0.42, wa = W * 0.58;
  const back = [0, -W / 2 + sw * stride, -legH - Math.max(0, sw) * lift], front = [b0, -W / 2 + W * 0.42 - sw * stride, -legH - Math.max(0, -sw) * lift];
  const legsOrder = sw > 0 ? [front, back] : [back, front];
  for (const [srcX, dx, dy] of legsOrder) cx.drawImage(im, srcX, ih - srcLeg, a0, srcLeg, dx, dy, wa, legH * (1 + 0.04 * walk * Math.abs(sw)));
  // upper body: lean (shear about the waist), sway and breathing
  cx.translate(0, -legH);
  const lean = (o.lean || 0) + walk * 0.07, br = (o.br || 0) - walk * 0.025 * Math.abs(Math.cos(ph));
  cx.transform(1, 0, -lean, 1 + br, (o.sway || 0) * z, 0);
  const bodyH = H - legH, srcBody = ih - srcLeg;
  cx.drawImage(im, 0, 0, iw, srcBody + ov, -W / 2, -bodyH, W, bodyH + ov * H / ih);
  cx.restore();
}
function drawUnit(e) {
  const st = e.ani ? ANIMALS[e.type] : UNITS[e.type]; const [sx, sy] = toScreen(e.x, e.y);
  const w = st.w || 1, z = cam.z;
  ellipse(sx, sy, 17 * z * w, 6.5 * z * w, null, 0, 'rgba(0,0,0,.28)');
  const uh = e.ani ? st.h : (unitStats(e.type, e.team).h || st.h);
  const key = e.ani ? st.spr : unitSprite(e);
  if (e.carcass != null) { drawSprite(key, sx, sy + 4, st.h * 0.85, { alpha: 0.7, tint: 'grayscale(.5) brightness(.65)', flip: e.face < 0, rot: (e.face < 0 ? -1 : 1) * 0.8 }); return; }
  // turning: the facing scale glides between -1 and 1 (a quick squash instead of an instant flip)
  const want = e.face < 0 ? -1 : 1; e.fs = e.fs == null ? want : e.fs + (want - e.fs) * Math.min(1, FDT * 16);
  const fs = Math.abs(e.fs) < 0.25 ? Math.sign(e.fs || want) * 0.25 : e.fs;
  const moving = e.path && e.path.length;
  e.wk = (e.wk || 0) * (moving ? 1 : 0.85) + (moving ? FDT * 4 : 0); e.wk = Math.min(1, e.wk); // ease into and out of walking
  const ph = (e.walk || 0) * (e.ani ? 9 : 8.5) * (st.spd || 1.5) / 1.5;
  const tk = e.task && e.task.k;
  const t = S.t - (e.swing || -9);
  let lean = 0, dx = 0, bob = Math.abs(Math.sin(ph)) * 4 * e.wk;
  const working = tk === 'gather' || tk === 'build' || tk === 'hunt';
  if (t < 0.42) { // wind up, strike, recover
    const a = t < 0.14 ? -0.26 * (t / 0.14) : t < 0.26 ? -0.26 + 0.72 * ((t - 0.14) / 0.12) : 0.46 * (1 - (t - 0.26) / 0.16);
    lean = a * (working ? 0.95 : 1.15);
    if (!working && !e.ani) dx = Math.max(0, a) * 26;
    if (e.ani) dx = Math.max(0, a) * 14;
  } else if (working && !moving) lean = 0.05 + Math.sin(S.t * 3 + e.id) * 0.02;
  const br = moving ? 0 : Math.sin(S.t * 2.2 + e.id * 1.7) * 0.012;
  const sway = moving ? Math.sin(ph) * 2 * e.wk : Math.sin(S.t * 0.7 + e.id) * 0.8;
  const hurt = e.hurt && S.t - e.hurt < 0.12, fl = e.flash && S.t - e.flash < 0.5;
  drawActor(key, sx, sy, uh, { fs, walk: e.wk, ph, bob, lean: lean * (e.ani ? 0.5 : 1), dx: dx * fs, br, sway, leg: e.ani ? 0.42 : e.type === 'chariot' || (e.type === 'elite' && st.w) ? 0.3 : 0.36, tint: hurt ? 'brightness(1.9) saturate(.6)' : fl ? `brightness(${1 + 0.35 * Math.sin((S.t - e.flash) * 25) ** 2})` : null });
  if (e.carry && e.carry.amt >= 1 && z > 0.45) { cx.font = `${Math.round(12 * z + 5)}px system-ui`; cx.textAlign = 'center'; cx.fillText(RES_ICON[e.carry.res], sx + 15 * z * want, sy - uh * z * 0.45 - bob * z); }
  const isSel = sel.includes(e.id);
  if ((isSel || e.hp < e.mhp) && e.team !== -1 || isSel) bar(sx, sy + 9 * z, Math.max(22, 34 * z * w), e.hp / e.mhp, TEAMCOL[e.team]);
}
function drawDying(d) {
  const p = d.t / d.d; const [sx, sy] = toScreen(d.x, d.y);
  drawSprite(d.spr, sx, sy + p * 10 * cam.z, d.h, { alpha: 1 - p, flip: d.flip, rot: (d.flip ? -1 : 1) * p * 0.9, tint: 'brightness(.7) saturate(.6)' });
}
function drawFX(f) {
  const p = f.t / f.d, z = cam.z;
  if (f.k === 'txt') { const [sx, sy] = toScreen(f.x0, f.y0); cx.globalAlpha = 1 - p; cx.font = `800 ${Math.round(13 * Math.max(.85, z))}px system-ui`; cx.textAlign = 'center'; cx.lineWidth = 3; cx.strokeStyle = 'rgba(0,0,0,.6)'; cx.strokeText(f.s, sx, sy - 80 * z - p * 26); cx.fillStyle = '#ffe7a0'; cx.fillText(f.s, sx, sy - 80 * z - p * 26); cx.globalAlpha = 1; return; }
  if (f.k === 'smoke' || f.k === 'dust') {
    const [sx, sy] = f.scr ? [f.sx, f.sy] : toScreen(f.x0, f.y0);
    const r = (f.k === 'dust' ? 14 : 10) * z * (1 + p * 2.2); cx.fillStyle = f.k === 'dust' ? `rgba(190,160,110,${0.45 * (1 - p)})` : `rgba(70,65,60,${0.4 * (1 - p)})`;
    cx.beginPath(); cx.arc(sx + (f.vx || 0) * p * 30 * z, sy - p * (f.k === 'dust' ? 18 : 50) * z, r, 0, 7); cx.fill(); return;
  }
  if (f.k === 'ping') {
    const [sx, sy] = toScreen(f.x0, f.y0);
    if (f.big) { // target confirmation: a red ring that tightens twice, with a soft red glow on the ground
      const s = f.big; const a = 1 - p;
      ellipse(sx, sy, 34 * z * s, 15 * z * s, null, 0, `rgba(255,59,48,${0.18 * a})`);
      for (const off of [0, 0.35]) { const q = Math.max(0, Math.min(1, (p - off) / 0.65)); if (p < off) continue; ellipse(sx, sy, 40 * z * s * (1 - q * 0.55), 17 * z * s * (1 - q * 0.55), `rgba(255,59,48,${1 - q})`, 3 * (1 - q) + 1); }
      return;
    }
    ellipse(sx, sy, 26 * z * (1 - p * 0.6), 11 * z * (1 - p * 0.6), f.c, 2.5 * (1 - p)); return;
  }
  if (f.k === 'spark') { const [sx, sy] = toScreen(f.x0, f.y0); cx.fillStyle = f.c || '#ffd27a'; cx.globalAlpha = 1 - p; for (let k = 0; k < 4; k++) { const a = k * 1.7 + f.seed; cx.fillRect(sx + Math.cos(a) * p * 16 * z, sy - 30 * z + Math.sin(a) * p * 12 * z - p * 8 * z, 3, 3); } cx.globalAlpha = 1; return; }
  // projectiles
  const x = f.x0 + (f.x1 - f.x0) * p, y = f.y0 + (f.y1 - f.y0) * p; const [sx, sy] = toScreen(x, y); const arc = Math.sin(p * Math.PI) * 46 * z;
  if (f.k === 'arrow' || f.k === 'spear') {
    const [ax, ay] = toScreen(f.x0, f.y0), [bx, by] = toScreen(f.x1, f.y1); const ang = Math.atan2((by - ay) - Math.cos(p * Math.PI) * 46 * z * 2, bx - ax);
    cx.save(); cx.translate(sx, sy - 40 * z - arc); cx.rotate(ang); cx.strokeStyle = '#3b2a18'; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(-9 * z, 0); cx.lineTo(9 * z, 0); cx.stroke(); cx.fillStyle = '#ddd'; cx.fillRect(8 * z, -1.5, 3, 3); cx.restore();
  } else { cx.fillStyle = '#b9b2a6'; cx.beginPath(); cx.arc(sx, sy - 36 * z - arc, 3.2 * Math.max(z, .7), 0, 7); cx.fill(); }
}
function drawGhost() {
  const d = BUILDS[place.type];
  const tiles = place.line && place.a ? lineTiles(place.a, [place.i, place.j]) : [[place.i, place.j]];
  for (const [i, j] of tiles) {
    const ok = spotOk(place.type, i, j) && seen(i, j);
    // tile grid of the footprint, StarCraft-style
    for (let jj = j; jj < j + d.s; jj++) for (let ii = i; ii < i + d.s; ii++) {
      const [t, r, b, l] = footprint({ i: ii, j: jj, s: 1 });
      const tok = inb(ii, jj) && S.map.ter[idx(ii, jj)] < 3 && !S.map.occ[idx(ii, jj)];
      cx.fillStyle = ok && tok ? 'rgba(54,224,122,.32)' : 'rgba(255,70,60,.42)'; cx.strokeStyle = 'rgba(255,255,255,.35)'; cx.lineWidth = 1;
      cx.beginPath(); cx.moveTo(t[0], t[1]); cx.lineTo(r[0], r[1]); cx.lineTo(b[0], b[1]); cx.lineTo(l[0], l[1]); cx.closePath(); cx.fill(); cx.stroke();
    }
    if (d.wall) { const k = tiles.findIndex(q => q[0] === i && q[1] === j), nb = []; const pv = tiles[k - 1], nx = tiles[k + 1]; for (const q of [pv, nx]) if (q) nb.push([q[0] - i, q[1] - j]); for (const [a, bb] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (wallAt(i + a, j + bb, 1) && !nb.some(q => q[0] === a && q[1] === bb)) nb.push([a, bb]); drawWall({ i, j, type: place.type, team: 1 }, nb.length ? nb : [[0.35, -0.35], [-0.35, 0.35]]); continue; }
    const key = d.flat ? 'b70' : (place.type === 'house' ? buildSprite({ type: 'house', team: 1 }) : place.type === 'landmark' ? buildSprite({ type: 'landmark', team: 1 }) : d.spr);
    const im = img(key); const [t, r, b, l] = footprint({ i, j, s: d.s });
    if (im.naturalWidth && !d.flat) { const w = (r[0] - l[0]) * 1.08, h = w * im.naturalHeight / im.naturalWidth; cx.globalAlpha = 0.55; cx.drawImage(im, (l[0] + r[0]) / 2 - w / 2, b[1] - h, w, h); cx.globalAlpha = 1; }
  }
}
function lineTiles(a, b) { // a 4-connected line, so every piece touches the next one
  const out = [[a[0], a[1]]]; let [i, j] = a; const di = Math.sign(b[0] - a[0]), dj = Math.sign(b[1] - a[1]);
  const ni = Math.abs(b[0] - a[0]), nj = Math.abs(b[1] - a[1]); let ei = 0, ej = 0;
  while ((i !== b[0] || j !== b[1]) && out.length < 40) {
    if (i !== b[0] && (j === b[1] || (ei + 1) / (ni || 1) <= (ej + 1) / (nj || 1))) { i += di; ei++; } else { j += dj; ej++; }
    out.push([i, j]);
  }
  return out;
}
function drawMini() {
  const W = mm.width, H = mm.height, sx = W / N / 2, sy = H / N / 2;
  const P = (x, y) => [W / 2 + (x - y) * sx, (x + y) * sy];
  const col = [[86, 127, 51], [69, 95, 40], [205, 178, 123], [58, 154, 156], [31, 76, 134], [184, 141, 69]];
  const d = miniX.createImageData(N, N);
  for (let k = 0; k < N * N; k++) { const ex = S.explored[k], c = col[S.map.ter[k]], m = !ex ? 0 : VIS[k] ? 1 : 0.62; d.data[k * 4] = ex ? c[0] * m : 7; d.data[k * 4 + 1] = ex ? c[1] * m : 9; d.data[k * 4 + 2] = ex ? c[2] * m : 10; d.data[k * 4 + 3] = 255; }
  miniX.putImageData(d, 0, 0);
  mx.setTransform(1, 0, 0, 1, 0, 0); mx.clearRect(0, 0, W, H);
  mx.setTransform(sx, sy, -sx, sy, W / 2, 0); mx.imageSmoothingEnabled = false; mx.drawImage(miniC, 0, 0); mx.setTransform(1, 0, 0, 1, 0, 0);
  for (const e of S.ents) {
    if (e.k === 'r' && !(NODES[e.type].res === 's' || NODES[e.type].res === 'b')) continue;
    if (!shown(e)) continue; const [x, y] = center(e);
    mx.fillStyle = e.k === 'r' ? (NODES[e.type].res === 's' ? '#9a9a9a' : '#e08a3a') : TEAMCOL[e.team];
    const z = e.k === 'b' ? Math.max(3, e.s * sx * 1.3) : e.k === 'r' ? 1.6 : 2.4; const [px, py] = P(x, y);
    mx.fillRect(px - z / 2, py - z / 2, z, z);
  }
  if (S.alert && S.t - S.alert < 6 && S.alertAt) { const [px, py] = P(...S.alertAt); mx.strokeStyle = '#ff5a4a'; mx.lineWidth = 2; mx.beginPath(); mx.arc(px, py, 5 + (S.t * 8) % 10, 0, 7); mx.stroke(); }
  const c = [toWorld(0, 0), toWorld(VW, 0), toWorld(VW, viewH()), toWorld(0, viewH())];
  mx.strokeStyle = '#fff'; mx.lineWidth = 1.2; mx.beginPath(); c.forEach((p, k) => { const [px, py] = P(p[0], p[1]); k ? mx.lineTo(px, py) : mx.moveTo(px, py); }); mx.closePath(); mx.stroke();
}
function floatTxt(e, s) { const [x, y] = center(e); FX.push({ k: 'txt', x0: x, y0: y, s, t: 0, d: 1.1 }); }
function ping(x, y, c, big) { FX.push({ k: 'ping', x0: x, y0: y, c, t: 0, d: big ? 0.9 : 0.5, big: big || 0 }); }
function markTarget(e) { e.flash = S.t; const [x, y] = center(e); ping(x, y, '#ff3b30', e.ani ? 1 : 1.25); }

/* ---------- selection helpers ---------- */
const mineSel = () => sel.map(id => E.get(id)).filter(u => u && u.k === 'u' && u.team === 1);
function selectUnits(list) {
  const mil = list.filter(u => UNITS[u.type] && UNITS[u.type].mil);
  sel = (mil.length ? mil : list).slice(0, 36).map(u => u.id);
  cmdPage = 'main'; mode = null;
  if (sel.length) sfx('sel');
}
function inScreenRect(e, x0, y0, x1, y1) { const [sx, sy] = toScreen(e.x, e.y); return sx >= Math.min(x0, x1) && sx <= Math.max(x0, x1) && sy - 30 * cam.z >= Math.min(y0, y1) - 30 * cam.z && sy - 30 * cam.z <= Math.max(y0, y1); }
const groups = {};

/* ---------- picking ---------- */
function pick(sx, sy) {
  const [wx, wy] = toWorld(sx, sy);
  let best = null, bd = 1e9;
  for (const e of S.ents) {
    if (!shown(e)) continue;
    if (e.k === 'u') {
      const st = e.ani ? ANIMALS[e.type] : UNITS[e.type]; const [px, py] = toScreen(e.x, e.y);
      let h = (st.h || 80) * cam.z, w = Math.max(26, 24 * cam.z * (st.w || 1));
      if (e.carcass != null) { w = Math.max(34, st.h * 0.75 * cam.z + 12); h = Math.max(30, st.h * 0.6 * cam.z); } // a lying carcass is wide and low
      if (sx > px - w && sx < px + w && sy < py + 14 && sy > py - h) { const d = Math.hypot(sx - px, sy - (py - h / 2)) - (e.team === 1 ? 8 : 0) - (e.carcass != null ? 30 : 0); if (d < bd) { bd = d; best = e; } }
    } else if (e.k === 'b') {
      const [t, r, b, l] = footprint(e); const fw = r[0] - l[0];
      const inFoot = wx >= e.i - 0.1 && wx <= e.i + e.s + 0.1 && wy >= e.j - 0.1 && wy <= e.j + e.s + 0.1;
      const inSprite = !BUILDS[e.type].flat && sx > l[0] + fw * 0.12 && sx < r[0] - fw * 0.12 && sy < b[1] && sy > b[1] - fw * 0.95;
      if ((inFoot || inSprite) && 40 < bd) { bd = 40; best = e; }
    } else if (e.k === 'r') {
      const [px, py] = toScreen(e.i + 0.5, e.j + 0.5); const h = NODES[e.type].h * cam.z;
      if ((Math.floor(wx) === e.i && Math.floor(wy) === e.j) || (Math.abs(sx - px) < 26 * cam.z + 6 && sy < py + 14 && sy > py - h)) { const d = 45 + Math.hypot(sx - px, sy - py) * 0.1; if (d < bd) { bd = d; best = e; } }
    }
  }
  return best;
}

/* ---------- commands from the player ---------- */
let mode = null;      // null | 'move' | 'attack' | 'rally'
let cmdPage = 'main'; // main | b1 | b2
function smart(wx, wy, e) {
  const mine = mineSel(); if (!mine.length) return false;
  if (e && e.k === 'r') {
    const res = NODES[e.type].res;
    if (res === 'b' && era(1) < 2) { toast(T(['청동은 청동기 시대부터 캘 수 있어요', 'Bronze can be mined from the Bronze Age'])); return true; }
    if (NODES[e.type].era && era(1) < NODES[e.type].era) { toast(T(['철기 시대부터 모을 수 있어요', 'Available from the Iron Age'])); return true; }
    mine.forEach(u => UNITS[u.type].worker ? cmdGather(u, e) : cmdMove(u, e.i + 0.5, e.j + 1.3)); markTarget(e); sfx('cmd'); tutCheck('gather'); return true;
  }
  if (e && e.k === 'u' && e.ani) { mine.forEach(u => UNITS[u.type].worker ? (e.carcass != null ? cmdGather(u, e) : cmdHunt(u, e)) : cmdAttack(u, e)); markTarget(e); sfx('cmd'); tutCheck('gather'); return true; }
  if (e && e.team === 2) { mine.forEach(u => cmdAttack(u, e)); markTarget(e); sfx('cmd'); return true; }
  if (e && e.k === 'b' && e.team === 1) {
    if (e.prog < 1) { const w = mine.filter(u => UNITS[u.type].worker); if (w.length) { w.forEach(u => cmdBuild(u, e)); markTarget(e); sfx('cmd'); return true; } }
    if (BUILDS[e.type].farm) { const w = mine.filter(u => UNITS[u.type].worker); if (w.length) { w.forEach(u => cmdGather(u, e)); markTarget(e); sfx('cmd'); return true; } }
    if (e.hp < e.mhp && !BUILDS[e.type].farm) { const w = mine.filter(u => UNITS[u.type].worker); if (w.length) { w.forEach(u => cmdRepair(u, e)); markTarget(e); sfx('cmd'); return true; } }
    if (mine.some(u => u.carry) && BUILDS[e.type].drop) { mine.forEach(u => { if (u.carry && BUILDS[e.type].drop.includes(u.carry.res)) u.task = { k: 'gather', n: (u.task && u.task.n) || 0, res: u.carry.res, ret: 1 }; }); sfx('cmd'); return true; }
  }
  // move (military attack-moves), in a loose formation
  const n = mine.length, cols = Math.ceil(Math.sqrt(n));
  mine.forEach((u, k) => {
    const ox = ((k % cols) - (cols - 1) / 2) * 0.55, oy = (Math.floor(k / cols) - (Math.ceil(n / cols) - 1) / 2) * 0.55;
    if (UNITS[u.type].mil) { u.task = { k: 'move', x: wx + ox, y: wy + oy }; goTo(u, wx + ox, wy + oy); u.hold = 0; } else cmdMove(u, wx + ox, wy + oy);
  });
  ping(wx, wy, '#36e07a'); sfx('cmd'); return true;
}
function doMode(wx, wy, e) {
  const mine = mineSel();
  if (mode === 'attack') {
    if (e && (e.team === 2 || (e.ani && e.carcass == null))) mine.forEach(u => cmdAttack(u, e));
    else mine.forEach((u, k) => { u.task = { k: 'amove', x: wx + (k % 3 - 1) * 0.5, y: wy + (Math.floor(k / 3) % 3 - 1) * 0.5 }; u.path = null; u.hold = 0; });
    ping(wx, wy, '#ff5a4a');
  } else if (mode === 'move') { mine.forEach((u, k) => { cmdMove(u, wx + (k % 3 - 1) * 0.5, wy + (Math.floor(k / 3) % 3 - 1) * 0.5); u.hold = 0; }); ping(wx, wy, '#36e07a'); }
  else if (mode === 'repair') { if (e && e.k === 'b' && e.team === 1 && e.prog >= 1 && e.hp < e.mhp) { mine.filter(u => UNITS[u.type].worker).forEach(u => cmdRepair(u, e)); markTarget(e); } else toast(T(['다친 우리 건물을 눌러 주세요', 'Tap one of your damaged buildings'])); }
  else if (mode === 'rally') { const b = E.get(sel[0]); if (b) b.rally = [wx, wy, e && (e.k === 'r' || (e.k === 'b' && BUILDS[e.type].farm)) ? e.id : 0]; ping(wx, wy, '#36e07a'); }
  mode = null; sfx('cmd'); ui(true);
}

/* ---------- input ---------- */
const ptr = new Map(); let drag = null, pinch = null, box = null, lastTap = { t: 0, type: null };
let selectMode = false; // phones: when on, a one-finger drag draws a selection box
const isTouch = ev => ev.pointerType === 'touch' || ev.pointerType === 'pen';
cv.addEventListener('pointerdown', ev => {
  cv.setPointerCapture(ev.pointerId); ptr.set(ev.pointerId, [ev.clientX, ev.clientY]);
  if (ptr.size === 2) { const [a, b] = [...ptr.values()]; pinch = [Math.hypot(a[0] - b[0], a[1] - b[1]), cam.z]; drag = null; box = null; return; }
  if (ptr.size > 2) return;
  drag = { x: ev.clientX, y: ev.clientY, cx: cam.x, cy: cam.y, t: performance.now(), moved: 0, btn: ev.button, touch: isTouch(ev) };
});
cv.addEventListener('pointermove', ev => {
  if (place && !ptr.size) { const [wx, wy] = toWorld(ev.clientX, ev.clientY); ghostAt(wx, wy); }
  hoverXY = [ev.clientX, ev.clientY, ev.pointerType];
  if (!ptr.has(ev.pointerId)) return;
  ptr.set(ev.pointerId, [ev.clientX, ev.clientY]);
  if (pinch && ptr.size >= 2) { const [a, b] = [...ptr.values()]; cam.z = Math.max(0.4, Math.min(1.5, pinch[1] * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinch[0])); clampCam(); return; }
  if (!drag) return;
  const dx = ev.clientX - drag.x, dy = ev.clientY - drag.y;
  if (!drag.moved && Math.hypot(dx, dy) > (drag.touch ? 10 : 5)) drag.moved = 1;
  if (!drag.moved) return;
  const panning = drag.touch ? (!selectMode || place) : (drag.btn === 1 || drag.btn === 2 && false || spaceDown);
  if (place && drag.touch) { const [wx, wy] = toWorld(ev.clientX, ev.clientY); ghostAt(wx, wy); return; }
  if (panning) { cam.x = drag.cx - dx / cam.z; cam.y = drag.cy - dy / cam.z; clampCam(); }
  else if (drag.btn === 0 && !place) box = [drag.x, drag.y, ev.clientX, ev.clientY];
});
function endPtr(ev) {
  const had = ptr.has(ev.pointerId); ptr.delete(ev.pointerId);
  if (pinch) { if (ptr.size < 2) pinch = null; drag = null; return; }
  if (!had || !drag) return;
  const d = drag; drag = null;
  if (box) {
    const [a, b, c, dd] = box; box = null;
    const list = S.ents.filter(e => e.k === 'u' && e.team === 1 && inScreenRect(e, a, b, c, dd));
    if (list.length) { selectUnits(list); tutCheck('select'); } else if (!ev.shiftKey) sel = [];
    ui(true); return;
  }
  if (d.moved) return;
  tap(ev.clientX, ev.clientY, d.btn === 2, ev.shiftKey, d.touch);
}
cv.addEventListener('pointerup', endPtr);
cv.addEventListener('pointercancel', ev => { ptr.delete(ev.pointerId); drag = null; pinch = null; box = null; });
cv.addEventListener('contextmenu', ev => ev.preventDefault());
cv.addEventListener('wheel', ev => { ev.preventDefault(); cam.z = Math.max(0.4, Math.min(1.5, cam.z * (ev.deltaY < 0 ? 1.1 : 0.91))); clampCam(); }, { passive: false });
let spaceDown = false, hoverXY = null;
addEventListener('keydown', ev => {
  if (!S || $('game').hidden) return;
  if (ev.key === ' ') { spaceDown = true; ev.preventDefault(); }
  if (ev.key === 'Escape') { if (place) place = null; else if (mode) mode = null; else if (cmdPage !== 'main') cmdPage = 'main'; else sel = []; ui(true); return; }
  if (/^[1-5]$/.test(ev.key)) {
    if (ev.ctrlKey || ev.metaKey) { groups[ev.key] = sel.slice(); toast(T(['부대 ', 'Group ']) + ev.key + T([' 지정', ' set'])); ev.preventDefault(); }
    else if (groups[ev.key]) { const now = performance.now(); sel = groups[ev.key].filter(id => E.has(id)); if (lastKey[0] === ev.key && now - lastKey[1] < 350 && sel.length) focusOn(E.get(sel[0])); lastKey = [ev.key, now]; cmdPage = 'main'; }
    ui(true); return;
  }
  const k = ev.key.toLowerCase();
  const btn = [...document.querySelectorAll('#cmd button[data-k]')].find(b => b.dataset.k === k && !b.disabled);
  if (btn) { btn.click(); ev.preventDefault(); return; }
  if (k === 'h') { const tc = S.ents.find(e => e.k === 'b' && e.team === 1 && e.type === 'tc'); if (tc) { focusOn(tc); sel = [tc.id]; ui(true); } }
  if (k === '.') $('idleBtn').click();
  if (ev.key.startsWith('Arrow')) { keysDown.add(ev.key); ev.preventDefault(); }
});
let lastKey = ['', 0];
addEventListener('keyup', ev => { if (ev.key === ' ') spaceDown = false; keysDown.delete(ev.key); });
mm.addEventListener('pointerdown', ev => {
  const r = mm.getBoundingClientRect(); const u = (ev.clientX - r.left) / r.width * 2 - 1, v = (ev.clientY - r.top) / r.height * 2; const x = (v + u) * N / 2, y = (v - u) * N / 2;
  if (ev.button === 2 && mineSel().length) { smart(x, y, null); return; }
  focusOn([x, y]);
});
mm.addEventListener('contextmenu', ev => ev.preventDefault());
function ghostAt(wx, wy) { if (!place) return; const s = BUILDS[place.type].s; place.i = Math.floor(wx - s / 2 + 0.5); place.j = Math.floor(wy - s / 2 + 0.5); }

function tap(sx, sy, right, shift, touch) {
  if (S.over) return;
  const [wx, wy] = toWorld(sx, sy);
  if (place) {
    ghostAt(wx, wy);
    if (BUILDS[place.type].wall && !place.a) { place.a = [place.i, place.j]; place.line = 1; ui(true); return; }
    if (!touch) { confirmPlace(); return; } // mouse: click places at once
    ui(true); return; // touch: move the ghost, confirm with the button
  }
  const e = pick(sx, sy);
  if (mode) { if (right) { mode = null; ui(true); return; } doMode(wx, wy, e); return; }
  const mine = mineSel();
  // mouse: left selects, right commands. touch: tap commands when units are selected (unless tapping your own unit/building)
  if (right) { if (mine.length) smart(wx, wy, e); else if (sel.length === 1 && E.get(sel[0])?.k === 'b' && E.get(sel[0]).team === 1 && BUILDS[E.get(sel[0]).type].trains) { E.get(sel[0]).rally = [wx, wy, e && (e.k === 'r' || (e.k === 'b' && BUILDS[e.type].farm)) ? e.id : 0]; ping(wx, wy, '#36e07a'); } ui(true); return; }
  if (touch && mine.length && !(e && e.team === 1 && (e.k === 'u' || (e.k === 'b' && e.prog >= 1 && !BUILDS[e.type].farm && !(BUILDS[e.type].drop && mine.some(u => u.carry)) && !(e.hp < e.mhp && mine.some(u => UNITS[u.type].worker)))))) { smart(wx, wy, e); ui(true); return; }
  if (touch && !mine.length && sel.length === 1) { const b = E.get(sel[0]); if (b && b.k === 'b' && b.team === 1 && BUILDS[b.type].trains && b.prog >= 1 && (!e || e.k === 'r' || (e.k === 'b' && BUILDS[e.type].farm && e.team === 1))) { b.rally = [wx, wy, e ? e.id : 0]; ping(wx, wy, '#36e07a'); toast(T(['깃발을 꽂았어요', 'Rally point set'])); return; } }
  if (e) {
    const now = performance.now();
    if (e.k === 'u' && e.team === 1 && lastTap.type === e.type && now - lastTap.t < 380) { // double tap: everyone of that type on screen
      selectUnits(S.ents.filter(u => u.k === 'u' && u.team === 1 && u.type === e.type && inScreenRect(u, 0, 0, VW, viewH())).filter(u => u.type === e.type));
      sel = S.ents.filter(u => u.k === 'u' && u.team === 1 && u.type === e.type && inScreenRect(u, 0, 0, VW, viewH())).map(u => u.id);
    } else if (shift && e.k === 'u' && e.team === 1) { if (sel.includes(e.id)) sel = sel.filter(x => x !== e.id); else sel.push(e.id); }
    else { sel = [e.id]; cmdPage = 'main'; }
    lastTap = { t: now, type: e.k === 'u' && e.team === 1 ? e.type : null };
    sfx('sel'); if (e.team === 1 && e.k === 'u' && UNITS[e.type].worker) tutCheck('select');
  } else { sel = []; cmdPage = 'main'; }
  ui(true);
}
function confirmPlace() {
  if (!place) return;
  const tiles = place.line && place.a ? lineTiles(place.a, [place.i, place.j]) : [[place.i, place.j]];
  const builders = mineSel().filter(u => UNITS[u.type].worker);
  let first = null, n = 0;
  for (const [i, j] of tiles) { const c = costOf(1, place.type); if (!can(1, c) || !spotOk(place.type, i, j) || !seen(i, j)) continue; pay(1, c); const bb = newBuilding(place.type, 1, i, j, false); first = first || bb; n++; }
  if (first) { const made = S.ents.filter(x => x.k === 'b' && x.team === 1 && x.prog === 0 && x.type === place.type).slice(-n); builders.forEach((u, k) => cmdBuild(u, made[Math.floor(k * made.length / Math.max(1, builders.length))] || first)); sfx('build'); tutCheck('build'); FX.push({ k: 'dust', x0: first.i + first.s / 2, y0: first.j + first.s / 2, t: 0, d: 0.6 }); }
  else { toast(T(['여기에는 지을 수 없어요', 'Can\'t build here'])); sfx('no'); return; }
  place = null; ui(true);
}
// edge scrolling with a mouse
// edge scrolling with a mouse: the closer to the edge, the faster; it eases in and out
const edgeV = { x: 0, y: 0 }, keysDown = new Set();
function edgeScroll(dt) {
  let tx = 0, ty = 0;
  if (hoverXY && hoverXY[2] === 'mouse' && !drag && !place?.dragging) {
    const [x, y] = hoverXY, m = 28;
    const f = d => Math.min(1, Math.max(0, (m - d) / m));
    tx = -f(x) + f(VW - 1 - x);
    // up: the top edge; down: the bottom of the screen or the strip just above the console
    ty = -f(y) + Math.max(f(VH - 1 - y), y < viewH() ? f(viewH() - y) : 0);
  }
  // held arrow keys / WASD pan too
  if (keysDown.has('ArrowLeft')) tx -= 1;
  if (keysDown.has('ArrowRight')) tx += 1;
  if (keysDown.has('ArrowUp')) ty -= 1;
  if (keysDown.has('ArrowDown')) ty += 1;
  const k = Math.min(1, dt * 10);
  edgeV.x += (tx - edgeV.x) * k; edgeV.y += (ty - edgeV.y) * k;
  if (Math.abs(edgeV.x) < 0.01 && Math.abs(edgeV.y) < 0.01) return;
  const v = 1100 * dt / cam.z;
  cam.x += edgeV.x * v; cam.y += edgeV.y * v; clampCam();
}
// track the mouse anywhere on the page (over the console too), and forget it when it leaves
addEventListener('pointermove', ev => { if (ev.pointerType === 'mouse') hoverXY = [ev.clientX, ev.clientY, 'mouse']; }, { passive: true });
document.addEventListener('mouseleave', () => { hoverXY = null; });
addEventListener('blur', () => { keysDown.clear(); });

/* ---------- HUD (StarCraft-style bottom console) ---------- */
function resize() {
  DPR = Math.min(2, devicePixelRatio || 1); VW = innerWidth; VH = innerHeight;
  cv.width = VW * DPR; cv.height = VH * DPR; cv.style.width = VW + 'px'; cv.style.height = VH + 'px';
  const hud = $('hud'); HUDH = hud && !$('game').hidden ? hud.offsetHeight : 0;
  document.documentElement.style.setProperty('--hud', HUDH + 'px');
  if ($('selMode')) $('selMode').hidden = !matchMedia('(pointer:coarse)').matches;
}
addEventListener('resize', () => { resize(); ui(true); });
function costHtml(c) { return Object.entries(c).filter(([, v]) => v).map(([k, v]) => `<span class="c ${can(1, { [k]: v }) ? '' : 'no'}">${RES_ICON[k]}${v}</span>`).join(''); }
function hudTop() {
  const r = S.teams[1].res, pop = popOf(1), cap = popCap(1);
  $('res').innerHTML = ['f', 'w', 's', 'b'].map(k => (k === 'b' && era(1) < 2) ? '' : `<span title="${T(k === 'b' && era(1) > 2 ? ['청동·철', 'Bronze & iron'] : RES_NAMES[k])}">${k === 'b' && era(1) > 2 ? '⛓️' : RES_ICON[k]}<b>${Math.floor(r[k])}</b></span>`).join('') +
    `<span class="${pop >= cap ? 'cap' : ''}" title="${T(['인구', 'Population'])}">👥<b>${pop}/${cap}</b></span>`;
  const m = Math.floor(S.t / 60), s = Math.floor(S.t % 60);
  $('clock').textContent = `${T(ERA_NAMES[era(1)])} · ${m}:${String(s).padStart(2, '0')}`;
  const idle = S.ents.filter(e => e.k === 'u' && e.team === 1 && UNITS[e.type].worker && !e.task).length;
  $('idleBtn').innerHTML = `🧍<b>${idle}</b>`; $('idleBtn').classList.toggle('hot', idle > 0);
  $('selMode').classList.toggle('on', selectMode);
}
const nameOf = (u, t = 1) => T(u === 'elite' && nat(t) ? nat(t).uname : u === 'guard' && nat3(t) ? nat3(t).uname : UNITS[u].name);
const bname = t => { const n = nat3(1) || nat(1); if (t === 'landmark' && n && LI > 1) return T(n.name) + (LI === 2 ? '' : ' ') + T(['상징', 'landmark']); return T(t === 'landmark' && n ? [n.name[0] + ' 상징', n.name[1] + ' landmark'] : t === 'market' && era(1) >= 3 ? ['저잣거리', 'Market street'] : BUILDS[t].name); };
const bkey = t => t === 'house' ? buildSprite({ type: 'house', team: 1 }) : t === 'landmark' ? buildSprite({ type: 'landmark', team: 1 }) : BUILDS[t].spr;
const BASIC = { 1: ['house', 'pit', 'farm', 'wall', 'tower'], 2: ['house', 'pit', 'farm', 'tower', 'bwall', 'granary'], 3: ['house', 'pit', 'farm', 'tower', 'swall', 'granary', 'pier'] };
const ADV = { 1: ['kiln', 'workshop', 'lodge', 'altar'], 2: ['forge', 'barracks', 'stable', 'market', 'landmark', 'workshop', 'lodge', 'altar'], 3: ['smithy', 'academy', 'cstable', 'barracks', 'market', 'landmark', 'forge', 'stable', 'workshop', 'lodge'] };
const HOT = 'qwerasdfzxcv';
function btn(a, v, icon, label, cost, opts = {}) { return { a, v, icon, label, cost, ...opts }; }
function commands() {
  const es = sel.map(id => E.get(id)).filter(Boolean); const out = [];
  if (place) return [btn('place-no', '', '✖', T(['취소', 'Cancel']))].concat(isTouchUI() ? [btn('place-ok', '', '✔', T(['여기에 짓기', 'Build here']), null, { hi: 1 })] : []);
  if (mode) return [btn('mode-no', '', '✖', T(['취소', 'Cancel']))];
  if (!es.length) return [];
  const e = es[0];
  const mine = es.filter(u => u.k === 'u' && u.team === 1);
  if (mine.length) {
    const workers = mine.every(u => UNITS[u.type].worker);
    if (workers && cmdPage !== 'main') {
      const list = (cmdPage === 'b1' ? BASIC : ADV)[era(1)];
      for (const t of list) { const lm = t === 'landmark' && S.ents.some(x => x.k === 'b' && x.team === 1 && x.type === 'landmark'); out.push(btn('build', t, `img:${bkey(t)}`, bname(t), costOf(1, t), { dis: lm })); }
      while (out.length < 11) out.push(null); out.push(btn('back', '', '↩', T(['뒤로', 'Back'])));
      return out;
    }
    out.push(btn('mode', 'move', '👣', T(['이동', 'Move'])), btn('stop', '', '✋', T(['정지', 'Stop'])), btn('mode', 'attack', '⚔️', T(['공격', 'Attack'])), btn('hold', '', '🛡', T(['위치 고수', 'Hold'])));
    if (workers) { out.push(btn('page', 'b1', '🔨', T(['기본 건설', 'Build']))); out.push(btn('page', 'b2', '🏛', T(['고급 건설', 'Advanced']))); out.push(btn('ret', '', '📦', T(['자원 가져다 놓기', 'Return cargo']))); out.push(btn('mode', 'repair', '🔧', T(['수리', 'Repair']))); }
    return out;
  }
  if (e.k === 'b' && e.team === 1 && e.prog >= 1) {
    const d = BUILDS[e.type];
    for (const u of (d.trains || []).filter(u => !UNITS[u].era || era(1) >= UNITS[u].era)) out.push(btn('train', u, `img:${unitSprite({ type: u, team: 1, var: 0 })}`, nameOf(u), unitCost(1, u)));
    for (const r of (d.research || []).filter(r => !S.teams[1].tech[r] && (!RESEARCH[r].era || era(1) >= RESEARCH[r].era))) out.push(btn('res', r, '📜', T(RESEARCH[r].name), RESEARCH[r].cost, { dis: !!e.rq, tip: T(RESEARCH[r].txt) }));
    if (d.shoot) { const lv = e.lv || 0; out.push(btn('upg', '', '⏫', lv >= 3 ? T(['강화 최대', 'Max level']) : T(['강화 ', 'Upgrade ']) + (lv + 1) + '/3', lv >= 3 ? null : upgCost(e), { dis: lv >= 3 || !!e.rq, tip: T(['공격력 +2 · 사거리 +1 · 체력 +12%', '+2 attack · +1 range · +12% HP']) })); }
    if (e.type === 'tc' && era(1) === 1) out.push(btn('era', '', '🌅', T(['청동기 시대로', 'Bronze Age']), eraCost(1), { dis: !!e.rq, tip: T(['집·목책 말고 다른 건물 2종 필요 · 40초', 'Needs 2 other building types · 40s']) }));
    if (e.type === 'tc' && era(1) === 2) out.push(btn('era', '', '⚔️', T(['철기 시대로', 'Iron Age']), eraCost(1), { dis: !!e.rq, tip: T(['청동기 건물 3종 필요 · 60초', 'Needs 3 Bronze Age building types · 60s']) }));
    if (d.market) for (const [x, y] of [['w', 'f'], ['s', 'f'], ['f', 'w'], ['f', 's'], ['f', 'b'], ['w', 'b']]) out.push(btn('trade', x + y, `${RES_ICON[x]}→${RES_ICON[y]}`, `${RES_ICON[x]}100→${RES_ICON[y]}${y === 'b' ? 45 : 75}`));
    if (d.trains) { while (out.length < 10) out.push(null); out[10] = btn('mode', 'rally', '🚩', T(['깃발', 'Rally'])); }
    if (e.type !== 'tc') { while (out.length < 11) out.push(null); out[11] = btn('del', '', '🗑', T(['철거', 'Demolish'])); }
    return out;
  }
  return [];
}
const isTouchUI = () => matchMedia('(pointer:coarse)').matches;
function info() {
  const es = sel.map(id => E.get(id)).filter(Boolean);
  if (place) { const d = BUILDS[place.type]; return `<div class="one"><img src="art/${bkey(place.type)}.webp?v=2" alt=""><div><b>${bname(place.type)}</b><span>${costHtml(costOf(1, place.type))}</span><small>${d.wall ? (place.a ? T(['끝 지점을 누르세요', 'Tap the end point']) : T(['시작 지점을 누르세요', 'Tap the start point'])) : isTouchUI() ? T(['위치를 고른 뒤 ✔를 누르세요', 'Pick a spot, then tap ✔']) : T(['지을 곳을 클릭하세요 (우클릭 취소)', 'Click to place (right-click cancels)'])}</small></div></div>`; }
  if (mode) return `<div class="one"><div><b>${{ move: T(['이동할 곳을 누르세요', 'Tap where to move']), attack: T(['공격할 곳이나 적을 누르세요', 'Tap an enemy or a place to attack-move']), rally: T(['깃발을 꽂을 곳을 누르세요', 'Tap where new units should gather']), repair: T(['수리할 건물을 누르세요', 'Tap a building to repair']) }[mode]}</b></div></div>`;
  if (!es.length) return `<div class="one empty"><div><b>${T(cul(1).name)}${nat(1) ? ' → ' + T(nat(1).name) : ''}${nat3(1) ? ' → ' + T(nat3(1).name) : ''}</b><small>${T(nat3(1) ? nat3(1).txt : nat(1) ? nat(1).txt : cul(1).txt)}</small><small>${isTouchUI() ? T(['유닛을 눌러 선택 · ▢로 여러 유닛 선택 · 두 번 누르면 같은 종류 모두', 'Tap to select · ▢ to box-select · double-tap selects that type']) : T(['드래그로 여러 유닛 선택 · 우클릭으로 명령 · Ctrl+숫자 부대 지정', 'Drag to select · right-click to command · Ctrl+number sets a group'])}</small></div></div>`;
  if (es.length > 1) return `<div class="multi">${es.slice(0, 24).map(u => `<button data-pick="${u.id}" class="${u.hp / u.mhp < 0.35 ? 'low' : u.hp / u.mhp < 0.7 ? 'mid' : ''}"><img src="art/${unitSprite(u)}.webp?v=2" alt=""><i style="width:${Math.round(100 * u.hp / u.mhp)}%"></i></button>`).join('')}${es.length > 24 ? `<span>+${es.length - 24}</span>` : ''}</div>`;
  const e = es[0];
  if (e.k === 'u') {
    const st = e.ani ? ANIMALS[e.type] : unitStats(e.type, e.team); const key = e.ani ? ANIMALS[e.type].spr : unitSprite(e);
    const nm = e.ani ? T(ANIMALS[e.type].name) : nameOf(e.type, e.team);
    const tk = e.task ? { gather: e.carry ? T(['나르는 중', 'Carrying']) : T(['모으는 중', 'Gathering']), build: T(['짓는 중', 'Building']), attack: T(['공격 중', 'Attacking']), amove: T(['진격 중', 'Advancing']), move: T(['이동 중', 'Moving']), hunt: T(['사냥 중', 'Hunting']) }[e.task.k] || '' : e.hold ? T(['위치 고수', 'Holding']) : T(['대기', 'Idle']);
    return `<div class="one"><img src="art/${key}.webp?v=2" alt=""><div><b>${nm}${e.team === 2 ? ` <em class="foe">${T(['이웃 부족', 'Enemy'])}</em>` : ''}</b><div class="hp"><i style="width:${Math.round(100 * Math.max(0, e.hp) / e.mhp)}%"></i><span>${Math.ceil(Math.max(0, e.hp))}/${Math.ceil(e.mhp)}</span></div>
      <small>${e.carcass != null ? `🌾 ${Math.floor(e.carcass)}` : `⚔️ ${Math.round(st.atk || 0)}${st.ranged || (st.rng || 0) > 1.5 ? ` · 🎯 ${Math.round(st.rng)}` : ''} · 👟 ${(st.spd || 0).toFixed(1)}`}${e.carry ? ` · ${RES_ICON[e.carry.res]} ${Math.floor(e.carry.amt)}/10` : ''}</small><small>${e.team === 1 ? tk : ''}</small></div></div>`;
  }
  if (e.k === 'b') {
    const d = BUILDS[e.type];
    let q = '';
    if (e.team === 1 && e.prog >= 1) {
      if (e.q.length) q += `<div class="q">${e.q.map((u, k) => `<button data-unq="${k}"><img src="art/${unitSprite({ type: u, team: 1, var: 0 })}.webp?v=2" alt="">${k === 0 ? `<i style="width:${Math.round(100 * (e.qt || 0) / UNITS[u].time)}%"></i>` : ''}</button>`).join('')}</div>${e.wait ? `<small class="warn">${T(['인구가 꽉 찼어요 · 집을 더 지으세요', 'Population full · build houses'])}</small>` : ''}`;
      if (e.rq) q += `<small>⏳ ${e.rq === 'era' ? (era(1) >= 2 ? T(['철기 시대로 발전 중', 'Advancing to the Iron Age']) : T(['청동기 시대로 발전 중', 'Advancing to the Bronze Age'])) : e.rq === 'upg' ? T(['강화 중', 'Upgrading']) + ' ' + ((e.lv || 0) + 1) + '/3' : T(RESEARCH[e.rq].name)} ${Math.floor(100 * (e.rqt || 0) / (e.rq === 'era' ? (era(1) >= 2 ? 60 : 40) : e.rq === 'upg' ? UPG_T[(e.lv || 0) + 1] : RESEARCH[e.rq].time))}%</small>`;
    }
    if (e.prog >= 1 && d.shoot) { const s = shotOf(e); q += `<small>${'★'.repeat(e.lv || 0)}${'☆'.repeat(3 - (e.lv || 0))} · ⚔️ ${Math.round(s.atk)} · 🎯 ${s.rng}</small>`; }
    if (e.team === 1 && e.prog >= 1 && d.pop) q += `<small class="pop">👥 ${T(['인구', 'Population'])} <b>${popOf(1)} / ${popCap(1)}</b> · ${T(['이 건물', 'this building'])} +${d.pop}</small>`;
    return `<div class="one"><img src="art/${buildSprite(e)}.webp?v=2" alt=""><div><b>${e.team === 1 ? bname(e.type) : T(d.name)}${e.team === 2 ? ` <em class="foe">${T(['이웃 부족', 'Enemy'])}</em>` : ''}</b><div class="hp"><i style="width:${Math.round(100 * (e.prog < 1 ? e.prog : e.hp / e.mhp))}%" class="${e.prog < 1 ? 'b' : ''}"></i><span>${e.prog < 1 ? '🔨 ' + Math.floor(e.prog * 100) + '%' : Math.ceil(e.hp) + '/' + Math.ceil(e.mhp)}</span></div>${q}</div></div>`;
  }
  const nm = T({ oak: ['참나무', 'Oak'], bamboo: ['대나무', 'Bamboo'], palm: ['대추야자', 'Date palm'], rock: ['바위', 'Rock'], berry: ['산열매', 'Berries'], copper: ['구리 광맥', 'Copper vein'], tin: ['주석 광맥', 'Tin vein'], ironore: ['철광석', 'Iron ore'], salt: ['소금 더미', 'Salt pile'], mulberry: ['뽕나무와 누에', 'Mulberry & silkworms'] }[e.type]);
  return `<div class="one"><img src="art/${NODES[e.type].spr}.webp?v=2" alt=""><div><b>${nm}</b><small>${RES_ICON[NODES[e.type].res]} ${Math.floor(e.amt)}</small><small>${T(['일꾼을 고른 뒤 이것을 누르면 모아요', 'Select villagers, then tap this to gather'])}</small></div></div>`;
}
let lastCmd = '', lastInfo = '', armed = null; // armed: demolish asked once, waiting 3 s for the second tap
function ui(force) {
  if (!S) return;
  sel = sel.filter(id => E.has(id) && (E.get(id).team === 1 || shown(E.get(id))));
  const cmds = commands();
  const ch = Array.from({ length: 12 }, (_, k) => {
    const b = cmds[k]; if (!b) return `<button class="nil" disabled></button>`;
    const aff = b.cost ? can(1, b.cost) : true;
    const ic = b.icon.startsWith('img:') ? `<img src="art/${b.icon.slice(4)}.webp?v=2" alt="">` : `<span class="ic">${b.icon}</span>`;
    return `<button data-a="${b.a}" data-v="${b.v}" data-k="${HOT[k]}" ${b.dis ? 'disabled' : ''} class="${b.hi ? 'hi' : ''} ${aff ? '' : 'poor'}" title="${b.label}${b.tip ? ' · ' + b.tip : ''}">${ic}<span class="lb">${b.label}</span>${b.cost ? `<span class="co">${costHtml(b.cost)}</span>` : ''}${isTouchUI() ? '' : `<kbd>${HOT[k].toUpperCase()}</kbd>`}</button>`;
  }).join('');
  const ih = info();
  const c = $('cmd'), inf = $('info');
  const armedNow = armed && performance.now() - armed.t < 3000 && sel.length === 1 && sel[0] === armed.id;
  if (armed && !armedNow) { armed = null; force = true; }
  if ((ch !== lastCmd || force) && !armedNow) { c.innerHTML = ch; lastCmd = ch; }
  if (ih !== lastInfo || force) { inf.innerHTML = ih; lastInfo = ih; }
  tutShow();
}
$('cmd').addEventListener('click', ev => {
  const b = ev.target.closest('button'); if (!b || b.disabled) return;
  const a = b.dataset.a, v = b.dataset.v; const es = sel.map(id => E.get(id)).filter(Boolean); const mine = mineSel();
  if (a === 'mode') { mode = v; }
  if (a === 'mode-no') mode = null;
  if (a === 'stop') mine.forEach(u => { u.task = null; u.path = null; u.hold = 0; });
  if (a === 'hold') mine.forEach(u => { u.task = null; u.path = null; u.hold = 1; });
  if (a === 'page') cmdPage = v;
  if (a === 'back') cmdPage = 'main';
  if (a === 'ret') mine.forEach(u => { if (u.carry) u.task = { k: 'gather', n: (u.task && u.task.n) || 0, res: u.carry.res, ret: 1 }; });
  if (a === 'build') { const c = costOf(1, v); if (!can(1, c)) { toast(T(['자원이 모자라요', 'Not enough resources'])); sfx('no'); } else { place = { type: v, i: 0, j: 0 }; const [wx, wy] = toWorld(VW / 2, viewH() / 2); ghostAt(wx, wy); cmdPage = 'main'; tutCheck('placemode'); } }
  if (a === 'place-no') place = null;
  if (a === 'place-ok') confirmPlace();
  if (a === 'train') { const e = es[0]; const c = unitCost(1, v); if (e.q.length >= 6) toast(T(['대기열이 가득 찼어요', 'Queue is full'])); else if (!can(1, c)) { toast(T(['자원이 모자라요', 'Not enough resources'])); sfx('no'); } else { pay(1, c); e.q.push(v); sfx('cmd'); if (v === 'worker') tutCheck('train'); } }
  if (a === 'upg') { const e = es[0]; const c = upgCost(e); if ((e.lv || 0) >= 3) return; if (!can(1, c)) { toast(T(['자원이 모자라요', 'Not enough resources'])); sfx('no'); } else { pay(1, c); e.rq = 'upg'; e.rqt = 0; sfx('cmd'); } }
  if (a === 'res') { const e = es[0]; const c = RESEARCH[v].cost; if (!can(1, c)) { toast(T(['자원이 모자라요', 'Not enough resources'])); sfx('no'); } else { pay(1, c); e.rq = v; e.rqt = 0; } }
  if (a === 'era') {
    const e = es[0]; const types = new Set(S.ents.filter(x => x.k === 'b' && x.team === 1 && x.prog >= 1 && !['tc', 'house', 'wall', 'bwall'].includes(x.type)).map(x => x.type));
    const need = era(1) >= 2 ? 3 : 2; const t2 = era(1) >= 2 ? new Set([...types].filter(x => BUILDS[x].era === 2)) : types;
    if (t2.size < need) toast(era(1) >= 2 ? T(['청동기 건물(청동 공방·병영·마구간·창고·장터 등)이 3종 이상 필요해요', 'Build 3+ kinds of Bronze Age buildings first']) : T(['집·목책 말고 다른 건물이 2종 이상 필요해요', 'Build 2+ other kinds of buildings first']), 3200);
    else if (!can(1, eraCost(1))) { toast(T(['자원이 모자라요', 'Not enough resources'])); sfx('no'); }
    else { pay(1, eraCost(1)); e.rq = 'era'; e.rqt = 0; sfx('horn'); }
  }
  if (a === 'trade') { const [x, y] = v.split(''); if (S.teams[1].res[x] >= 100) { S.teams[1].res[x] -= 100; S.teams[1].res[y] += Math.round((y === 'b' ? 45 : 75) * (1 + bonus(1, 'tradeup'))); sfx('build'); } else toast(T(['자원이 모자라요', 'Not enough resources'])); }
  if (a === 'del') { const e = es[0]; if (armed && armed.id === e.id && performance.now() - armed.t < 3000) { armed = null; FX.push({ k: 'dust', x0: e.i + e.s / 2, y0: e.j + e.s / 2, t: 0, d: 0.8 }); kill(e); sel = []; } else { armed = { id: e.id, t: performance.now() }; b.classList.add('arm'); b.querySelector('.lb').textContent = T(['한 번 더 누르면 철거', 'Tap again']); return; } }
  ui(true);
});
$('info').addEventListener('click', ev => {
  const p = ev.target.closest('[data-pick]'); if (p) { sel = [+p.dataset.pick]; cmdPage = 'main'; ui(true); return; }
  const q = ev.target.closest('[data-unq]'); if (q) { const e = E.get(sel[0]); const k = +q.dataset.unq; const u = e.q.splice(k, 1)[0]; if (u) { const c = unitCost(1, u); for (const r in c) S.teams[1].res[r] += c[r]; if (k === 0) e.qt = 0; } ui(true); }
});
$('idleBtn').onclick = () => { const w = S.ents.filter(e => e.k === 'u' && e.team === 1 && UNITS[e.type].worker && !e.task); if (w.length) { const u = w[(S.idleK = ((S.idleK || 0) + 1) % w.length)]; sel = [u.id]; cmdPage = 'main'; focusOn(u); ui(true); } else toast(T(['쉬는 일꾼이 없어요', 'No idle villagers'])); };
$('armyBtn').onclick = () => { const a = S.ents.filter(e => e.k === 'u' && e.team === 1 && UNITS[e.type].mil); if (a.length) { selectUnits(a); ui(true); } else toast(T(['병사가 없어요 · 석기 작업장에서 훈련하세요', 'No soldiers yet · train them at a workshop'])); };
$('selMode').onclick = () => { selectMode = !selectMode; toast(selectMode ? T(['▢ 선택 모드: 끌어서 여러 유닛 선택', '▢ Select mode: drag to box-select']) : T(['✋ 이동 모드: 끌어서 화면 이동', '✋ Pan mode: drag to move the view'])); hudTop(); };
$('homeBtn').onclick = () => { const tc = S.ents.find(e => e.k === 'b' && e.team === 1 && e.type === 'tc'); if (tc) { focusOn(tc); sel = [tc.id]; cmdPage = 'main'; ui(true); } };


/* ---------- tutorial ---------- */
const TUT = [
  ['select', ['👆 일꾼을 눌러 선택하세요 (PC: 클릭 · 드래그로 여러 명)', '👆 Tap a villager (PC: click, or drag a box)']],
  ['gather', ['🌳 일꾼을 고른 채로 나무·열매·사슴을 누르세요 (PC: 우클릭)', '🌳 With villagers selected, tap a tree, berries or a deer (PC: right-click)']],
  ['placemode', ['🔨 오른쪽 아래 「기본 건설」 → 「집」을 누르세요', '🔨 Tap "Build" → "House" in the command card']],
  ['build', ['✔ 지을 곳을 고르고 ✔를 누르세요 (PC: 클릭)', '✔ Pick a spot and tap ✔ (PC: click)']],
  ['train', ['🔥 마을을 눌러 일꾼을 더 뽑으세요 · 일꾼이 많을수록 빨리 커져요', '🔥 Select your village and train more villagers']],
  ['done', ['⚔️ 건물을 늘리고 군대를 키워 이웃 마을을 무너뜨리세요 · 이웃도 쳐들어와요!', '⚔️ Grow your town and army and bring down the neighbours. They will raid you too!']],
];
function tutCheck(k) { if (S.tut < TUT.length - 1 && TUT[S.tut][0] === k) { S.tut++; tutShow(); } }
function tutShow() {
  const t = $('tut'); if (!S || S.tut >= TUT.length || S.tutHide) { t.hidden = true; return; }
  const txt = isTouchUI() ? T(TUT[S.tut][1]).replace(/ ?\(PC:[^)]*\)/, '') : T(TUT[S.tut][1]);
  const h = `<span>${txt}</span><button id="tutx" aria-label="close">✖</button>`;
  if (t.dataset.k !== String(S.tut)) { t.innerHTML = h; t.dataset.k = S.tut; $('tutx').onclick = () => { S.tutHide = 1; t.hidden = true; }; }
  t.hidden = false;
  if (S.tut === TUT.length - 1 && !S.tutDoneT) S.tutDoneT = S.t;
  if (S.tutDoneT && S.t - S.tutDoneT > 20) S.tut = TUT.length;
}

function openNationPick() {
  paused = true;
  const c = CULTURES[S.teams[1].cul];
  $('modal').innerHTML = `<div class="box wide"><h2>🌅 ${T(['청동기 시대가 열렸어요', 'The Bronze Age begins'])}</h2><p>${T(['어떤 나라로 발전할지 골라 주세요. 추천은 지금 문화에서 이어지는 나라예요.', 'Choose the nation your people become. The recommended one grows from your culture.'])}</p>
  <div class="nations">${NATIONS.map((n, k) => `<button class="nat" data-n="${k}"><img src="art/${n.land}.webp?v=2" alt=""><b>${T(n.name)}${k === c.next ? ` <em>${T(['추천', 'Recommended'])}</em>` : ''}</b><span>${T(n.txt)}</span><span class="u">⚔️ ${T(n.uname)}</span></button>`).join('')}</div></div>`;
  $('modal').hidden = false;
  $('modal').onclick = ev => {
    const b = ev.target.closest('[data-n]'); if (!b) return;
    S.teams[1].nat = +b.dataset.n; S.teams[1].era = 2; $('modal').hidden = true; paused = false;
    for (const e of S.ents) if (e.k === 'b' && e.team === 1 && e.type === 'tc') { e.mhp = 2000; e.hp = Math.min(2000, e.hp + 600); }
    toast(T(['🔶 청동기 시대! 구리·주석 광맥에서 청동을 캐세요', '🔶 Bronze Age! Mine bronze from copper and tin veins']), 5000); sfx('horn');
    preload(['b' + pad(NATIONS[S.teams[1].nat].b), 'b' + pad(NATIONS[S.teams[1].nat].b + 1), 'b' + pad(NATIONS[S.teams[1].nat].b + 4), 'b' + pad(NATIONS[S.teams[1].nat].b + 5), 'b' + pad(NATIONS[S.teams[1].nat].b + 6)]);
    save(); ui(true);
    if (!S.guide2) { S.guide2 = 1; setTimeout(() => openEraGuide(), 1200); }
  };
}
function ensureIron() {
  if (S.iron) return; S.iron = 1;
  const cl = (type, ci, cj, n) => { for (let k = 0; k < n * 4 && n > 0; k++) { const i = Math.round(ci + (R() - 0.5) * 3), j = Math.round(cj + (R() - 0.5) * 3); if (inb(i, j) && passable(i, j)) { newNode(type, i, j); n--; } } };
  for (const [bi, bj] of [PB, AB]) { cl('ironore', bi + 13, bj + 6, 3); cl('mulberry', bi - 8, bj + 10, 3); }
  for (let k = 0; k < 8; k++) cl(['ironore', 'salt', 'ironore', 'mulberry'][k % 4], 6 + R() * (N - 12), 6 + R() * (N - 12), 3);
}
function openIronPick() {
  paused = true;
  const rec = NATIONS[S.teams[1].nat != null ? S.teams[1].nat : 0].next3;
  $('modal').innerHTML = `<div class="box wide"><h2>⚔️ ${T(['철기 시대와 고대 제국이 열렸어요', 'The Iron Age and the ancient empires begin'])}</h2><p>${T(['어떤 제국으로 커 나갈지 골라 주세요. 추천은 지금 나라에서 이어지는 제국이에요.', 'Choose the empire your nation grows into. The recommended one follows from your nation.'])}</p>
  <div class="nations">${IRON.map((n, k) => [n, k]).sort((a, b) => (b[1] === rec) - (a[1] === rec)).map(([n, k]) => `<button class="nat" data-n="${k}"><img src="art/${n.land}.webp?v=2" alt=""><b>${T(n.name)}${k === rec ? ` <em>${T(['추천', 'Recommended'])}</em>` : ''}</b><span>${T(n.txt)}</span><span class="u">⚔️ ${T(n.uname)}</span></button>`).join('')}</div></div>`;
  $('modal').hidden = false;
  $('modal').onclick = ev => {
    const b = ev.target.closest('[data-n]'); if (!b) return;
    const k = +b.dataset.n; S.teams[1].nat3 = k; S.teams[1].era = 3; $('modal').hidden = true; paused = false;
    for (const e of S.ents) if (e.k === 'b' && e.team === 1 && e.type === 'tc') { e.mhp = 2600; e.hp = Math.min(2600, e.hp + 800); }
    ensureIron(); RES_ICON.b = '⛓️';
    toast(T(['⛓️ 철기 시대! 철광석을 캐고 대장간·학당·기병 마구간을 지으세요', '⛓️ Iron Age! Mine iron ore and build a smithy, academy and cavalry stable']), 5500); sfx('horn');
    const I = IRON[k]; preload([0, 1, 4, 5, 6].map(o => 'i' + pad3(I.i + o)).concat(['i092', 'i093', 'i094', 'i095', 'i097', 'i098', 'i103', 'i033']));
    save(); ui(true);
  };
}

/* ---------- era goal tracker + era guide ---------- */
const ERA_B2 = ['forge', 'barracks', 'stable', 'granary', 'market', 'landmark'];
function eraProgress() {
  const e1 = era(1); if (e1 >= 3) return null;
  const types = new Set(S.ents.filter(x => x.k === 'b' && x.team === 1 && x.prog >= 1 && !['tc', 'house', 'wall', 'bwall'].includes(x.type)).map(x => x.type));
  const have = e1 >= 2 ? [...types].filter(x => BUILDS[x].era === 2) : [...types];
  const need = e1 >= 2 ? 3 : 2, cost = eraCost(1), res = S.teams[1].res;
  const tc = S.ents.find(x => x.k === 'b' && x.team === 1 && x.type === 'tc');
  const adv = tc && tc.rq === 'era' ? Math.floor(100 * (tc.rqt || 0) / (e1 >= 2 ? 60 : 40)) : -1;
  return { e1, have, need, cost, res, adv, ok: have.length >= need && Object.keys(cost).every(k => res[k] >= cost[k]) };
}
function updGoal() {
  const g = $('goal'); if (!g) return;
  if (!S || $('game').hidden) { g.hidden = true; return; }
  const P = eraProgress(); if (!P) { g.hidden = true; return; }
  const tgt = P.e1 >= 2 ? '⚔️ ' + T(['철기 시대', 'Iron Age']) : '🌅 ' + T(['청동기 시대', 'Bronze Age']);
  const bl = P.e1 >= 2 ? T(['청동기 건물', 'Bronze Age buildings']) : T(['집·목책 말고 다른 건물', 'Other building types']);
  const resH = Object.keys(P.cost).map(k => `<span class="${P.res[k] >= P.cost[k] ? 'ok' : 'no'}">${RES_ICON[k]}${Math.floor(P.res[k])}/${P.cost[k]}</span>`).join(' ');
  let h = `<b>🎯 ${T(['다음 시대', 'Next era'])}: ${tgt}</b><button id="goalHelp" aria-label="guide">?</button>`;
  if (P.adv >= 0) h += `<div class="gl ok">⏳ ${T(['발전 중', 'Advancing'])} ${P.adv}%</div>`;
  else if (!S.goalMini) {
    h += `<div class="gl ${P.have.length >= P.need ? 'ok' : 'no'}">${P.have.length >= P.need ? '✅' : '⬜'} ${bl} ${Math.min(P.have.length, P.need)}/${P.need}</div><div class="gl">${resH}</div>`;
    h += `<div class="gl ${P.ok ? 'ok' : ''}">${P.ok ? '👉' : '•'} ${T(['마을 회관 선택', 'Select the town centre'])} → ${P.e1 >= 2 ? '⚔️ ' + T(['철기 시대로', 'Iron Age']) + ' (60' : '🌅 ' + T(['청동기 시대로', 'Bronze Age']) + ' (40'}${T(['초)', 's)'])}</div>`;
  }
  if (g.dataset.h !== h) { g.innerHTML = h; g.dataset.h = h; $('goalHelp').onclick = ev => { ev.stopPropagation(); openEraGuide(); }; }
  g.hidden = false;
}
function openEraGuide(after) {
  const wasPaused = paused; paused = true;
  const bn = x => T(BUILDS[x].name), cost = c => Object.keys(c).map(k => RES_ICON[k] + c[k]).join(' ');
  const cur = S ? era(1) : 0;
  const step = (n, on, title, body) => `<div class="eg${on ? ' on' : ''}"><div class="en">${n}</div><div><h3>${title}</h3>${body}</div></div>`;
  $('modal').innerHTML = `<div class="box wide guide"><h2>📜 ${T(['시대 발전 안내', 'How to advance through the ages'])}</h2>
  ${step('1', cur === 1, '🌅 ' + T(['선사시대 → 청동기 시대', 'Prehistory → Bronze Age']), `<ul>
    <li>${T(['집·목책 말고 다른 건물을 2종 이상 지어요 (예: 채집 움막, 밭, 망루)', 'Build 2+ other kinds of buildings (not houses or palisades)'])}</li>
    <li>${T(['필요한 자원', 'Resources needed'])}: ${cost(ERA_COST)}</li>
    <li>${T(['마을 회관을 누르고 「🌅 청동기 시대로」 → 40초 기다리기', 'Select the town centre, press "🌅 Bronze Age" and wait 40s'])}</li>
    <li>${T(['청동기 나라 하나를 골라요. 구리·주석 광맥에서 🔶청동을 캘 수 있게 돼요', 'Pick a Bronze Age nation. Copper and tin veins now give 🔶 bronze'])}</li></ul>`)}
  ${step('2', cur === 2, '⚔️ ' + T(['청동기 시대 → 철기 시대 (고대 제국)', 'Bronze Age → Iron Age (ancient empires)']), `<ul>
    <li>${T(['청동기 건물을 3종 이상 지어요', 'Build 3+ kinds of Bronze Age buildings'])}: ${ERA_B2.map(bn).join(' · ')}</li>
    <li>${T(['필요한 자원', 'Resources needed'])}: ${cost(ERA3_COST)} — ${T(['🔶청동은 구리·주석 광맥에서 캐거나 장터에서 바꿔요', 'mine 🔶 bronze from copper/tin veins or trade at the market'])}</li>
    <li>${T(['마을 회관을 누르고 「⚔️ 철기 시대로」 → 60초 기다리기', 'Select the town centre, press "⚔️ Iron Age" and wait 60s'])}</li>
    <li>${T(['철기 제국 13개 중 하나를 골라요. 「추천」은 지금 나라에서 이어지는 제국이에요', 'Pick one of 13 Iron Age empires. "Recommended" follows from your nation'])}</li></ul>`)}
  ${step('3', cur === 3, '🏯 ' + T(['철기 시대에서 열리는 것', 'What the Iron Age unlocks']), `<ul>
    <li>${T(['새 자원 광맥', 'New resources'])}: ⛓️ ${T(['철광석', 'Iron ore'])} · 🧂 ${T(['소금', 'Salt'])} · 🌿 ${T(['뽕나무', 'Mulberry'])}</li>
    <li>${T(['새 건물', 'New buildings'])}: ${['smithy', 'academy', 'cstable', 'pier', 'swall'].map(bn).join(' · ')}</li>
    <li>${T(['새 병사', 'New units'])}: ${T(UNITS.guard.name)} · ${T(UNITS.cavalry.name)} — ${T(['제국마다 특수 병사와 특별 능력이 달라요', 'each empire has its own special unit and bonus'])}</li>
    <li>${T(['대장간·학당에서 철제 무기, 철제 농기구, 문자, 병법을 연구해요', 'Research iron weapons, iron ploughs, writing and tactics at the smithy and academy'])}</li></ul>`)}
  <p class="sm">💡 ${T(['화면 왼쪽 위 「🎯 다음 시대」에서 지금 무엇이 모자란지 바로 볼 수 있어요', 'The "🎯 Next era" panel at the top left shows what you still need'])}</p>
  <div class="row"><button class="go" data-g="x">${T(['알겠어요', 'Got it'])}</button></div></div>`;
  $('modal').hidden = false;
  $('modal').onclick = ev => { const b = ev.target.closest('[data-g]'); if (!b) return; $('modal').hidden = true; if (after) after(); else paused = S ? wasPaused && !$('game').hidden ? wasPaused : false : false; };
}
/* ---------- toasts, end screen ---------- */
let toastT = 0;
function toast(s, ms = 2400) { const t = $('toast'); t.textContent = s; t.hidden = false; clearTimeout(toastT); toastT = setTimeout(() => t.hidden = true, ms); }
function endScreen(win) {
  sfx(win ? 'horn' : 'no');
  const m = Math.floor(S.t / 60);
  $('modal').innerHTML = `<div class="box"><h2>${win ? T(['🏆 승리! 이웃 마을을 무너뜨렸어요', '🏆 Victory! The neighbours\' village has fallen']) : T(['💀 패배… 우리 마을이 무너졌어요', '💀 Defeat… your village has fallen'])}</h2>
  <p>${T(['걸린 시간', 'Time'])} ${m}${T(['분', ' min'])} · ${T(['모은 자원', 'Gathered'])} ${Math.floor(S.stats.gathered)} · ${T(['지은 건물', 'Built'])} ${S.stats.built} · ${T(['훈련한 유닛', 'Trained'])} ${S.stats.trained}</p>
  <p class="sm">${T(['PART 1은 선사시대부터 철기·고대 제국까지예요. 다음 이야기는 PART 2에서 이어져요.', 'PART 1 runs from prehistory to the Iron Age empires. The story continues in PART 2.'])}</p>
  <div class="row">${win ? `<button data-e="cont">▶ ${T(['계속 둘러보기', 'Keep playing'])}</button>` : ''}<button class="go" data-e="new">🔄 ${T(['새 게임', 'New game'])}</button></div></div>`;
  $('modal').hidden = false;
  $('modal').onclick = ev => { const b = ev.target.closest('[data-e]'); if (!b) return; if (b.dataset.e === 'cont') $('modal').hidden = true; else { LS.del(SAVE_KEY); location.reload(); } };
  LS.del(SAVE_KEY);
}

/* ---------- sound (tiny synth) ---------- */
let AC = null;
function sfx(k) {
  if (LS.get('qx-ages-mute') === '1') return;
  try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { return; }
  const o = AC.createOscillator(), g = AC.createGain(), t = AC.currentTime; o.connect(g); g.connect(AC.destination);
  const P = { sel: [520, .05, 'triangle', .04], cmd: [330, .06, 'triangle', .05], build: [180, .18, 'square', .04], spawn: [440, .12, 'triangle', .05], no: [140, .15, 'sawtooth', .04], horn: [110, .9, 'sawtooth', .05] }[k] || [400, .05, 'sine', .03];
  o.type = P[2]; o.frequency.setValueAtTime(P[0], t); if (k === 'horn') o.frequency.linearRampToValueAtTime(165, t + .5);
  g.gain.setValueAtTime(P[3], t); g.gain.exponentialRampToValueAtTime(0.0001, t + P[1]); o.start(t); o.stop(t + P[1] + .02);
}

/* ---------- save / load ---------- */
const SAVE_KEY = 'qx-ages-p1';
function save() { if (!S || S.over) return; try { LS.set(SAVE_KEY, JSON.stringify({ S, cam })); } catch (e) { } }
function load() {
  try {
    const raw = LS.get(SAVE_KEY); if (!raw) return false;
    const o = JSON.parse(raw); if (!o.S || o.S.v !== 1) return false;
    S = o.S; Object.assign(cam, o.cam || {}); E = new Map(S.ents.map(e => [e.id, e])); rnd.seed(S.seed + Math.floor(S.t)); RES_ICON.b = S.teams[1] && S.teams[1].era > 2 ? '⛓️' : '🔶'; return true;
  } catch (e) { return false; }
}
addEventListener('visibilitychange', () => { if (document.hidden) save(); });
addEventListener('pagehide', save);


/* ---------- main loop ---------- */
let last = performance.now(), acc = 0, saveT = 0, uiT = 0, mmT = 0, fogT = 0;
function loop(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (S && !paused && !S.over && !document.hidden) {
    acc += dt * speed;
    while (acc >= 0.05) { step(0.05); acc -= 0.05; }
    saveT += dt; if (saveT > 20) { saveT = 0; save(); }
    fogT += dt; if (fogT > 0.3) { fogT = 0; reveal(); }
  }
  if (S && !$('game').hidden) {
    edgeScroll(dt);
    draw(dt);
    uiT += dt; if (uiT > 0.2) { uiT = 0; hudTop(); ui(); }
    mmT += dt; if (mmT > 0.4) { mmT = 0; drawMini(); }
  }
  requestAnimationFrame(loop);
}

/* ---------- landscape on phones ---------- */
const isPhone = () => matchMedia('(pointer:coarse)').matches && Math.min(screen.width, screen.height) < 820;
async function goLandscape() {
  if (!isPhone()) return;
  try { if (!document.fullscreenElement && document.documentElement.requestFullscreen) await document.documentElement.requestFullscreen({ navigationUI: 'hide' }); } catch (e) { }
  try { if (screen.orientation && screen.orientation.lock) await screen.orientation.lock('landscape'); } catch (e) { }
  setTimeout(resize, 300);
}
$('rotBtn').onclick = goLandscape;
addEventListener('orientationchange', () => setTimeout(resize, 250));

/* ---------- start screen ---------- */
async function start() {
  resize();
  document.documentElement.lang = LANGS[LI];
  for (const el of document.querySelectorAll('[data-t]')) { const v = el.dataset.t.split('|'); el.textContent = LI === 0 ? v[0] : (v[1] ? T(v) : ''); }
  const ls = $('langSel'); if (ls) { ls.innerHTML = LANGS.map((l, k) => `<option value="${l}"${k === LI ? ' selected' : ''}>${LANG_NAMES[k]}</option>`).join(''); ls.onchange = () => { LS.set('qx-ages-lang', ls.value); location.reload(); }; }
  const base = ['p68', 'p69', 'p70', 'p71', 'p72', 'p73', 'p74', 'p75', 'p76', 'p77', 'b74', 'b75', 'b70', 'b71', 'p48', 'p49', 'p50', 'p51', 'p52', 'p53', 'p54', 'p55', 'p17', 'p47', 'b54', 'b63', 'b57', 'b60', 'b61', 'b62', 'b59', ...Object.values(ANIMALS).map(a => a.spr)];
  const resumed = load();
  $('cont').hidden = !resumed;
  $('cards').innerHTML = CULTURES.map((c, k) => `<button class="cul" data-c="${k}"><img src="art/${c.land}.webp?v=2" alt="" loading="lazy"><div><b>${T(c.name)}</b><span>${T(c.txt)}</span></div><img class="who" src="art/p${pad(c.spr + 2)}.webp?v=2" alt=""></button>`).join('');
  let pickC = null;
  $('cards').onclick = ev => { const b = ev.target.closest('[data-c]'); if (!b) return; pickC = +b.dataset.c; for (const x of document.querySelectorAll('.cul')) x.classList.toggle('on', x === b); $('go').disabled = false; };
  $('go').onclick = async () => {
    if (pickC == null) return;
    goLandscape();
    $('menu').hidden = true; $('load').hidden = false;
    const c = CULTURES[pickC]; const keys = [...base]; for (let k = 0; k < 6; k++) keys.push('p' + pad(c.spr + k));
    await preload(keys, f => $('bar').style.width = Math.round(f * 100) + '%');
    newGame(pickC, +document.querySelector('input[name=diff]:checked').value);
    cam.z = innerHeight < 560 ? 0.62 : 0.8; buildGround(); reveal();
    const ai = CULTURES[S.teams[2].cul]; await preload([0, 1, 4, 5].map(k => 'p' + pad(ai.spr + k)));
    hoverXY = null; $('load').hidden = true; $('game').hidden = false; document.body.classList.add('playing'); resize(); focusOn(S.ents.find(e => e.type === 'tc' && e.team === 1)); ui(true); hudTop(); toast(('🔥 ' + [T(c.name) + '의 이야기가 시작돼요', 'The story of ' + T(c.name) + ' begins', T(c.name) + 'の物語が始まります', T(c.name) + '的故事开始了', 'Comienza la historia de ' + T(c.name), 'L’histoire de ' + T(c.name) + ' commence'][LI]), 3500);
  };
  $('cont').onclick = async () => {
    goLandscape();
    $('menu').hidden = true; $('load').hidden = false;
    const keys = [...base]; for (const t of [1, 2]) { const tm = S.teams[t]; for (let k = 0; k < 6; k++) keys.push('p' + pad(CULTURES[tm.cul].spr + k)); if (tm.nat != null) for (let k = 0; k < 7; k++) keys.push('b' + pad(NATIONS[tm.nat].b + k)); if (tm.nat3 != null) for (let k = 0; k < 7; k++) keys.push('i' + pad3(IRON[tm.nat3].i + k)); }
    await preload(keys, f => $('bar').style.width = Math.round(f * 100) + '%');
    buildGround(); reveal();
    hoverXY = null; $('load').hidden = true; $('game').hidden = false; document.body.classList.add('playing'); resize(); ui(true); hudTop();
  };
  $('menuBtn').onclick = () => {
    paused = true;
    $('modal').innerHTML = `<div class="box"><h2>⏸ ${T(['일시 정지', 'Paused'])}</h2><div class="row col"><button class="go" data-m="r">▶ ${T(['계속하기', 'Resume'])}</button><button data-m="g">📜 ${T(['시대 발전 안내', 'How to advance through the ages'])}</button><button data-m="s">⏩ ${T(['속도', 'Speed'])}: ${speed}×</button><button data-m="snd">${LS.get('qx-ages-mute') === '1' ? '🔇' : '🔊'} ${T(['효과음', 'Sound'])}</button><button data-m="l">🌐 ${LANG_NAMES[LI]} → ${LANG_NAMES[(LI + 1) % LANGS.length]}</button><button data-m="q">🏠 ${T(['저장하고 메뉴로', 'Save & menu'])}</button><button data-m="n">🔄 ${T(['처음부터 다시', 'Restart'])}</button></div></div>`;
    $('modal').hidden = false;
    $('modal').onclick = ev => {
      const b = ev.target.closest('[data-m]'); if (!b) return; const m = b.dataset.m;
      if (m === 'r') { $('modal').hidden = true; paused = false; }
      if (m === 'g') { openEraGuide(() => { paused = false; }); return; }
      if (m === 's') { speed = speed === 1 ? 2 : speed === 2 ? 3 : 1; b.textContent = `⏩ ${T(['속도', 'Speed'])}: ${speed}×`; }
      if (m === 'snd') { LS.set('qx-ages-mute', LS.get('qx-ages-mute') === '1' ? '0' : '1'); b.textContent = `${LS.get('qx-ages-mute') === '1' ? '🔇' : '🔊'} ${T(['효과음', 'Sound'])}`; }
      if (m === 'l') { save(); LS.set('qx-ages-lang', LANGS[(LI + 1) % LANGS.length]); location.reload(); }
      if (m === 'q') { save(); location.reload(); }
      if (m === 'n') { if (b.dataset.sure) { LS.del(SAVE_KEY); location.reload(); } else { b.dataset.sure = 1; b.textContent = '⚠️ ' + T(['한 번 더 누르면 지금 게임이 지워져요', 'Tap again to delete this game']); } }
    };
  };
  requestAnimationFrame(loop);
  setInterval(updGoal, 600);
  $('goal').onclick = () => { if (!S) return; S.goalMini = !S.goalMini; $('goal').dataset.h = ''; updGoal(); };
  const mg = $('menuGuide'); if (mg) mg.onclick = () => openEraGuide(() => { $('modal').hidden = true; });
}
start();
window.__ages = { get S() { return S; }, advanceAI3, openIronPick, unitStats, unitSprite, buildSprite, popCap, E: () => E, step, newGame, tap, toWorld, toScreen, focusOn, get sel() { return sel; }, set sel(v) { sel = v; }, ui, place: () => place, cam, cmdGather, cmdBuild, newBuilding, newUnit, center, spotOk, reveal, buildGround, goTo, findPath };

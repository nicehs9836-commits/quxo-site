// NEON OUTLAWS · world: city generation, tiles, buildings, road graph
'use strict';
const T = 64;               // tile size (px)
const S = 12;               // road spacing (tiles)
const G = 11;               // intersections per axis
const CITY = (G - 1) * S + 2;
const W = CITY + 10, H = CITY; // beach on the east side
const TL = { GRASS: 0, ROAD: 1, WALK: 2, BLD: 3, PARK: 4, WATER: 5, LOT: 6, PLAZA: 7, SAND: 8, BRIDGE: 9, OCEAN: 10, FENCE: 11 };
const map = new Uint8Array(W * H);
const bmap = new Int16Array(W * H).fill(-1); // building id per tile
const buildings = [], trees = [], fountains = [], lamps = [], parkedSpots = [];
const CANAL_ROW = 5; // block row that holds the canal

// seeded random so every player gets the same city
let seed = 20261220;
const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
const ri = (a, b) => a + Math.floor(rnd() * (b - a + 1));
const pick = a => a[Math.floor(rnd() * a.length)];

const at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H) ? TL.OCEAN : map[y * W + x];
const set = (x, y, v) => { if (x >= 0 && y >= 0 && x < W && y < H) map[y * W + x] = v; };
const isRoadX = x => x <= CITY - 1 && (x % S === 0 || x % S === 1);
const isRoadY = y => y <= CITY - 1 && (y % S === 0 || y % S === 1);
const isRoad = t => t === TL.ROAD || t === TL.BRIDGE;
const solidTile = t => t === TL.BLD || t === TL.WATER || t === TL.OCEAN || t === TL.FENCE;
// ---- districts: 4 quadrants split by fences through the middle of block column/row 4
const XF = 4 * S + 7, YF = 4 * S + 7;
const DISTRICTS = [
  { ko: '다운타운', en: 'Downtown', col: '#36f1ff' }, { ko: '네온 하이츠', en: 'Neon Heights', col: '#ff3fa4' },
  { ko: '하버', en: 'Harbor', col: '#ffb13b' }, { ko: '선셋 비치', en: 'Sunset Beach', col: '#3bff9b' }];
const unlocked = [true, false, false, false];
const distOfXY = (x, y) => (x >= XF * T ? 1 : 0) + (y >= YF * T ? 2 : 0);
const distOfNode = (i, j) => (i >= 5 ? 1 : 0) + (j >= 5 ? 2 : 0);
const nodeOpen = (i, j) => unlocked[distOfNode(i, j)];
const openAt = (x, y) => unlocked[distOfXY(x, y)];
const fenceOrig = new Map();
function applyFences() {
  const want = (x, y) => { // is this fence tile still closed?
    if (x === XF && y === YF) return !unlocked.every(Boolean);
    if (x === XF) { const top = y < YF; return !(unlocked[top ? 0 : 2] && unlocked[top ? 1 : 3]); }
    const left = x < XF; return !(unlocked[left ? 0 : 1] && unlocked[left ? 2 : 3]);
  };
  const touch = (x, y) => {
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const k = y * W + x;
    if (!fenceOrig.has(k)) { const t = map[k]; if (t === TL.BLD || t === TL.WATER || t === TL.OCEAN) return; fenceOrig.set(k, t); }
    map[k] = want(x, y) ? TL.FENCE : fenceOrig.get(k);
  };
  for (let y = 0; y < H; y++) touch(XF, y);
  for (let x = 0; x < W; x++) touch(x, YF);
}

const PALETTES = [
  ['#2b2f45', '#383d5a', '#ff3fa4'], ['#23343f', '#2e4552', '#36f1ff'], ['#3a2a3f', '#4a3651', '#ffb13b'],
  ['#2d2d33', '#3b3b44', '#9b5bff'], ['#1f3530', '#294640', '#3bff9b'], ['#3b2f2a', '#4c3d36', '#ff6b3b'],
  ['#28283a', '#34344c', '#ff3fa4'], ['#202a3c', '#2a374f', '#36f1ff']
];

function genCity() {
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (x >= CITY) { set(x, y, x >= W - 5 ? TL.OCEAN : TL.SAND); continue; }
    set(x, y, (isRoadX(x) || isRoadY(y)) ? TL.ROAD : TL.GRASS);
  }
  const special = { garage: [2, 3], police: [6, 2], safe: [8, 7], station: [4, 8], shop0: [3, 1], shop1: [8, 3], shop2: [1, 7], shop3: [6, 8] };
  for (let bj = 0; bj < G - 1; bj++) for (let bi = 0; bi < G - 1; bi++) {
    const x0 = bi * S + 2, y0 = bj * S + 2; // 10x10 interior
    for (let y = y0; y < y0 + 10; y++) for (let x = x0; x < x0 + 10; x++)
      set(x, y, (x === x0 || y === y0 || x === x0 + 9 || y === y0 + 9) ? TL.WALK : TL.GRASS);
    if (bj === CANAL_ROW) { canalBlock(x0, y0); continue; }
    let kind = 'city';
    for (const k in special) if (special[k][0] === bi && special[k][1] === bj) kind = k;
    if (kind === 'city') {
      const r = rnd();
      kind = r < .12 ? 'park' : r < .2 ? 'plaza' : r < .3 ? 'lot' : 'city';
    }
    fillBlock(kind, x0 + 1, y0 + 1, bi, bj);
  }
  // canal water runs under the roads as bridges
  for (let x = 0; x < CITY; x++) for (let y = CANAL_ROW * S + 5; y <= CANAL_ROW * S + 8; y++)
    if (isRoadX(x)) set(x, y, TL.BRIDGE);
  // street lamps at intersections
  for (let j = 0; j < G; j++) for (let i = 0; i < G; i++) lamps.push({ x: (i * S + 1) * T, y: (j * S + 1) * T });
}

function canalBlock(x0, y0) {
  for (let y = y0 + 1; y < y0 + 9; y++) for (let x = x0; x < x0 + 10; x++) {
    const ry = y - y0;
    set(x, y, ry >= 3 && ry <= 6 ? TL.WATER : TL.PLAZA);
  }
  for (let x = x0 + 1; x < x0 + 9; x += 3) trees.push({ x: (x + .5) * T, y: (y0 + 1.5) * T, r: 22 }), trees.push({ x: (x + .5) * T, y: (y0 + 8.5) * T, r: 22 });
}

function addBuilding(x, y, w, h, opts = {}) {
  const id = buildings.length;
  const pal = opts.pal || pick(PALETTES);
  const b = { id, x, y, w, h, pal, height: opts.height || ri(1, 5), roof: opts.roof || pick(['ac', 'ac', 'pad', 'tank', 'garden', 'neon']), tag: opts.tag || null, sign: rnd() < .6 };
  buildings.push(b);
  for (let yy = y; yy < y + h; yy++) for (let xx = x; xx < x + w; xx++) { set(xx, yy, TL.BLD); bmap[yy * W + xx] = id; }
  return b;
}

function fillBlock(kind, x0, y0, bi, bj) { // 8x8 inner area
  if (kind === 'park') {
    for (let y = y0; y < y0 + 8; y++) for (let x = x0; x < x0 + 8; x++) set(x, y, TL.PARK);
    for (let k = 0; k < 9; k++) trees.push({ x: (x0 + .8 + rnd() * 6.4) * T, y: (y0 + .8 + rnd() * 6.4) * T, r: ri(18, 30) });
    return;
  }
  if (kind === 'plaza') {
    for (let y = y0; y < y0 + 8; y++) for (let x = x0; x < x0 + 8; x++) set(x, y, TL.PLAZA);
    fountains.push({ x: (x0 + 4) * T, y: (y0 + 4) * T, r: 70 });
    for (const [dx, dy] of [[1, 1], [7, 1], [1, 7], [7, 7]]) trees.push({ x: (x0 + dx) * T, y: (y0 + dy) * T, r: 22 });
    return;
  }
  if (kind === 'lot') {
    for (let y = y0; y < y0 + 8; y++) for (let x = x0; x < x0 + 8; x++) set(x, y, TL.LOT);
    for (let row = 0; row < 2; row++) for (let k = 0; k < 7; k++)
      parkedSpots.push({ x: (x0 + .5 + k + .1) * T, y: (y0 + 1.6 + row * 4.4) * T, a: row ? Math.PI : 0 });
    return;
  }
  if (kind.startsWith('shop')) {
    addBuilding(x0 + 1, y0 + 1, 6, 4, { pal: ['#2a1238', '#3a1a4d', '#3bff9b'], height: 2, roof: 'shop', tag: 'shop' });
    for (let y = y0 + 5; y < y0 + 8; y++) for (let x = x0; x < x0 + 8; x++) set(x, y, TL.LOT);
    return;
  }
  if (kind === 'garage' || kind === 'police' || kind === 'safe' || kind === 'station') {
    const pal = { garage: ['#1d2b4a', '#27406b', '#36f1ff'], police: ['#1c2233', '#2a3350', '#3b6bff'], safe: ['#2f2238', '#45304f', '#ff3fa4'], station: ['#2c2c2c', '#3a3a3a', '#ffd23b'] }[kind];
    addBuilding(x0 + 1, y0 + 1, 6, 5, { pal, height: 2, roof: kind === 'police' ? 'pad' : 'ac', tag: kind });
    for (let y = y0 + 6; y < y0 + 8; y++) for (let x = x0; x < x0 + 8; x++) set(x, y, TL.LOT);
    return;
  }
  // city block: split into lots with alleys sometimes
  const layout = pick([[[0, 0, 4, 4], [4, 0, 4, 4], [0, 4, 4, 4], [4, 4, 4, 4]], [[0, 0, 8, 4], [0, 4, 4, 4], [4, 4, 4, 4]], [[0, 0, 4, 8], [4, 0, 4, 4], [4, 4, 4, 4]], [[0, 0, 8, 8]], [[0, 0, 5, 8], [5, 0, 3, 8]], [[0, 0, 8, 3], [0, 3, 8, 5]]]);
  for (const [lx, ly, lw, lh] of layout) {
    const pad = rnd() < .35 ? 1 : 0;
    const w = Math.max(2, lw - pad), h = Math.max(2, lh - pad);
    for (let y = y0 + ly; y < y0 + ly + lh; y++) for (let x = x0 + lx; x < x0 + lx + lw; x++) set(x, y, TL.WALK);
    addBuilding(x0 + lx, y0 + ly, w, h, { height: lw * lh >= 32 ? ri(4, 7) : ri(1, 4) });
  }
}

// --- road graph: intersections (i,j) -> world center
const nodePos = (i, j) => ({ x: (i * S + 1) * T, y: (j * S + 1) * T });
const nodeOf = (x, y) => ({ i: Math.max(0, Math.min(G - 1, Math.round((x / T - 1) / S))), j: Math.max(0, Math.min(G - 1, Math.round((y / T - 1) / S))) });
const DIRS = [[0, -1], [1, 0], [0, 1], [-1, 0]]; // N E S W
// right-hand traffic: lane offset from road centerline
function laneOffset(dir) { // returns [dx,dy] perpendicular offset
  return [[T / 2, 0], [0, T / 2], [-T / 2, 0], [0, -T / 2]][dir];
}
function nodeNeighbors(i, j) { return DIRS.map((d, k) => [i + d[0], j + d[1], k]).filter(([a, b]) => a >= 0 && b >= 0 && a < G && b < G && nodeOpen(a, b) && nodeOpen(i, j)); }

// a random point on a sidewalk next to a road (for pickups, peds)
function randomCurb(minDistFrom, minDist = 0, any = false, district = -1) {
  for (let tries = 0; tries < 400; tries++) {
    const x = ri(1, CITY - 2), y = ri(1, CITY - 2);
    const dd = distOfXY((x + .5) * T, (y + .5) * T);
    if (at(x, y) !== TL.WALK || (!any && !unlocked[dd]) || (district >= 0 && dd !== district)) continue;
    if (!(isRoad(at(x + 1, y)) || isRoad(at(x - 1, y)) || isRoad(at(x, y + 1)) || isRoad(at(x, y - 1)))) continue;
    const p = { x: (x + .5) * T, y: (y + .5) * T };
    if (minDistFrom && Math.hypot(p.x - minDistFrom.x, p.y - minDistFrom.y) < minDist) continue;
    return p;
  }
  return { x: (S + .5) * T, y: (2 + .5) * T };
}
// nearest road lane point to a world position
function roadNear(p) {
  const tx = Math.floor(p.x / T), ty = Math.floor(p.y / T);
  let best = null, bd = 1e9;
  for (let r = 0; r < 4; r++) for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) {
    const x = tx + dx, y = ty + dy;
    if (!isRoad(at(x, y))) continue;
    const d = dx * dx + dy * dy;
    if (d < bd) { bd = d; best = { x: (x + .5) * T, y: (y + .5) * T }; }
  }
  return best || p;
}
function buildingByTag(tag) { return buildings.find(b => b.tag === tag); }
function doorOf(b) { // in front of the building, on its parking apron
  return { x: (b.x + b.w / 2) * T, y: (b.y + b.h + 1.2) * T };
}

genCity();
applyFences();

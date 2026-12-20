// NEON OUTLAWS · items: street pickups, shop consumables, on-foot weapons, cosmetics
'use strict';
const ITEMS = {
  repair: { img: 'i_repair', ico: '🔧', price: 150, ko: ['수리 키트', '타고 있는 차를 새것처럼 고쳐요'], en: ['Repair kit', 'Fully repairs the car you are in'] },
  nitro: { img: 'i_nitro', ico: '⚡', price: 100, ko: ['부스터 탱크', '부스터를 가득 채워요'], en: ['Boost tank', 'Refills your boost'] },
  smoke: { img: 'i_smoke', ico: '💨', price: 300, ko: ['연막탄', '6초 동안 경찰이 못 보고, 수배 별이 하나 내려가요'], en: ['Smoke bomb', 'Cops are blind for 6s and you drop a star'] },
  bribe: { img: 'i_bribe', ico: '💵', price: 600, ko: ['뇌물 봉투', '수배를 한 번에 지워요 (도주 미션 중엔 못 써요)'], en: ['Bribe envelope', 'Clears your wanted level (not during chase missions)'] },
};
const ITEM_MAX = 5;
const WEAPONS = {
  fist: { ico: '👊', lv: 1, price: 0, dmg: 1, range: 30, arc: 0, cd: .38, car: 0, ko: '주먹', en: 'Fists' },
  bat: { img: 'i_bat', ico: '🏏', lv: 3, price: 700, dmg: 2, range: 40, arc: .9, cd: .55, car: 7, ko: '야구방망이', en: 'Baseball bat', kd: ['두 번이면 K.O. · 여러 명 한 번에 · 차도 찌그러뜨려요', '2-hit K.O. · hits several people · dents cars'] },
  baton: { img: 'i_baton', ico: '🔦', lv: 6, price: 1800, dmg: 3, range: 34, arc: .5, cd: .7, car: 3, ko: '네온 전기봉', en: 'Neon baton', kd: ['한 방에 기절 · 짜릿한 전기 효과', 'One-hit stun · electric sparks'] },
};
const COS = {
  hood: [['cyan', '#36f1ff', 0], ['pink', '#ff4fb8', 800], ['lime', '#7dff3b', 800], ['gold', '#ffd23b', 2000], ['purple', '#a04bff', -1], ['red', '#ff3b4f', -1], ['white', '#f4f4ff', -1], ['quxo', 'quxo', -2], ['holo', 'holo', -2]],
  glow: [['none', '', 0], ['cyan', '#36f1ff', 1000], ['pink', '#ff4fb8', 1000], ['green', '#3bff9b', 1000], ['gold', '#ffd23b', -1], ['purple', '#a04bff', -1], ['rainbow', 'rainbow', -1], ['quxo', 'quxo', -2]],
  smoke: [['gray', 'rgba(170,170,180,', 0], ['pink', 'rgba(255,79,184,', 600], ['cyan', 'rgba(54,241,255,', 600], ['gold', 'rgba(255,210,59,', -1], ['purple', 'rgba(160,75,255,', -1], ['quxo', 'quxo', -2]],
};
const COS_NAMES = { cyan: ['시안', 'Cyan'], pink: ['핑크', 'Pink'], lime: ['라임', 'Lime'], gold: ['골드', 'Gold'], purple: ['퍼플', 'Purple'], red: ['레드', 'Red'], white: ['화이트', 'White'], none: ['없음', 'None'], green: ['그린', 'Green'], rainbow: ['무지개', 'Rainbow'], gray: ['기본 회색', 'Gray'], quxo: ['QUXO', 'QUXO'], holo: ['홀로그램', 'Holo'] };
const COS_SLOT = { hood: ['후드 네온', 'Hoodie neon'], glow: ['차 바닥 조명', 'Car underglow'], smoke: ['드리프트 연기', 'Drift smoke'] };

function invInit() {
  if (!save.inv) save.inv = { repair: 1, nitro: 1, smoke: 0, bribe: 0 };
  if (!save.weapons) save.weapons = ['fist'];
  if (!save.weapon) save.weapon = 'fist';
  if (!save.cos) save.cos = { owned: ['hood:cyan', 'glow:none', 'smoke:gray'], hood: 'cyan', glow: 'none', smoke: 'gray' };
  if (!save.stats.picks) save.stats.picks = 0;
}
invInit();
const cosSwatch = col => col === 'rainbow' || col === 'holo' ? 'linear-gradient(90deg,#f33,#fd3,#3f6,#3cf,#a4f)' : col === 'quxo' ? 'linear-gradient(90deg,#ffcd3c 50%,#3cf0ff 50%)' : !col ? 'transparent' : col.startsWith('rgba') ? col + '1)' : col;
const T2 = (o) => LANG === 'ko' ? o.ko : o.en;
const cosVal = (slot) => (COS[slot].find(c => c[0] === save.cos[slot]) || COS[slot][0])[1];
const weapon = () => WEAPONS[save.weapon] || WEAPONS.fist;

// ---------- using items ----------
function useItem(id) {
  if (!(save.inv[id] > 0)) return false;
  const c = player.car;
  const escaping = mission && (mission.type === 'escape' || mission.type === 'getaway');
  if (id === 'repair') { if (!c || c.hp >= 100) { toast(L('itNeedCar')); return false; } c.hp = 100; c.smoke = 0; sfx('cash'); }
  else if (id === 'nitro') { if (!c) { toast(L('itNeedCar')); return false; } c.nitroFuel = 1; sfx('start'); }
  else if (id === 'smoke') {
    if (!wanted.stars) { toast(L('itNoCops')); return false; }
    wanted.blindT = 6; wanted.lastSeen = time - (9 + wanted.stars * 1.5) + .6;
    const p = me(); for (let k = 0; k < 40; k++) { const a = Math.random() * 7, v = 30 + Math.random() * 120; parts.push({ x: p.x, y: p.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: 1.2 + Math.random() * .7, col: 'rgba(200,200,215,.45)', size: 14 }); }
    sfx('whoosh');
  } else if (id === 'bribe') {
    if (!wanted.stars) { toast(L('itNoCops')); return false; }
    if (escaping) { toast(L('notNow')); return false; }
    clearWanted(); toast(L('itBribed'), 2200); sfx('cash');
  }
  save.inv[id]--; persist(); return true;
}

// ---------- street pickups ----------
const PICK_KINDS = [['cash', '💰', 40], ['wrench', '🔧', 14], ['nitro', '⚡', 14], ['star', '🚫', 7], ['box', '🎁', 10], ['item', '🧰', 12]];
const PICK_IMG = { cash: 'i_cash', wrench: 'i_wrench', nitro: 'i_nitro', star: 'i_star', box: 'i_box', item: 'i_toolbox' };
const icoHtml = o => o.img ? `<img class="ico" src="art/${o.img}.webp?v=1" alt="">` : `<b class="ico">${o.ico}</b>`;
const pickups = [];
function spawnPickups() {
  const p = me();
  for (let i = pickups.length - 1; i >= 0; i--) if (dist(pickups[i], p) > 1900) pickups.splice(i, 1);
  let tries = 0;
  while (pickups.length < 14 && tries++ < 30) {
    const a = Math.random() * 7, r = 350 + Math.random() * 1100, x = p.x + Math.cos(a) * r, y = p.y + Math.sin(a) * r;
    const t = at(Math.floor(x / T), Math.floor(y / T));
    if (!(t === TL.WALK || t === TL.PLAZA || t === TL.PARK || t === TL.ROAD || t === TL.LOT || t === TL.SAND) || !openAt(x, y) || onScreen({ x, y }, 30)) continue;
    let w = Math.random() * PICK_KINDS.reduce((s, k) => s + k[2], 0), kind = PICK_KINDS[0];
    for (const k of PICK_KINDS) { if ((w -= k[2]) < 0) { kind = k; break; } }
    if (kind[0] === 'star' && !wanted.stars && Math.random() < .6) kind = PICK_KINDS[0];
    pickups.push({ x, y, kind: kind[0], ico: kind[1], ph: Math.random() * 6 });
  }
}
function stepPickups() {
  const p = me(), rr = player.onFoot ? 26 : player.car.r + 14;
  for (let i = pickups.length - 1; i >= 0; i--) {
    const k = pickups[i]; if (dist(k, p) > rr) continue;
    pickups.splice(i, 1); collect(k);
  }
}
function collect(k) {
  const c = player.car, lv = save.lv || 1; let msg = '';
  save.stats.picks = (save.stats.picks || 0) + 1;
  const giveItem = (id, n = 1) => { const before = save.inv[id] || 0; save.inv[id] = Math.min(ITEM_MAX, before + n); return save.inv[id] > before; };
  if (k.kind === 'cash') { const v = (40 + Math.floor(Math.random() * 120)) * (1 + Math.floor(lv / 4)); save.cash += v; msg = '💰 +$' + v; }
  else if (k.kind === 'wrench') { if (c && c.hp < 100) { c.hp = Math.min(100, c.hp + 40); msg = '🔧 ' + L('itFixed'); } else { giveItem('repair'); msg = '🔧 ' + T2(ITEMS.repair)[0] + ' +1'; } }
  else if (k.kind === 'nitro') { if (c && c.nitroFuel < .95) { c.nitroFuel = 1; msg = '⚡ ' + L('itFull'); } else { giveItem('nitro'); msg = '⚡ ' + T2(ITEMS.nitro)[0] + ' +1'; } }
  else if (k.kind === 'star') { if (wanted.stars) { wanted.lastSeen = time - (9 + wanted.stars * 1.5) + .3; msg = '🚫 ' + L('itStarDown'); } else { save.cash += 100; msg = '💰 +$100'; } }
  else if (k.kind === 'item') { const id = pick(['repair', 'nitro', 'nitro', 'smoke', 'repair', 'bribe']); giveItem(id); msg = ITEMS[id].ico + ' ' + T2(ITEMS[id])[0] + ' +1'; }
  else if (k.kind === 'box') msg = openBox();
  toast(msg, 2000); sfx('cash'); ev('pickup'); persist();
}
function openBox() {
  const r = Math.random();
  const locked = []; for (const slot in COS) for (const [id, , price] of COS[slot]) if (price === -1 && !save.cos.owned.includes(slot + ':' + id)) locked.push([slot, id]);
  if (r < .18 && locked.length) {
    const [slot, id] = pick(locked); save.cos.owned.push(slot + ':' + id);
    bigMsg('🎁 ' + L('itRare'), `${T2({ ko: COS_SLOT[slot][0], en: COS_SLOT[slot][1] })} · ${COS_NAMES[id][LANG === 'ko' ? 0 : 1]}`, '#ffd23b', 2800);
    return '🎁 ' + L('itRare');
  }
  if (r < .45) { const v = 300 + Math.floor(Math.random() * 500); save.cash += v; return '🎁 💰 +$' + v; }
  const id = pick(['repair', 'nitro', 'smoke', 'bribe', 'smoke']), n = 1 + (Math.random() < .4 ? 1 : 0);
  save.inv[id] = Math.min(ITEM_MAX, (save.inv[id] || 0) + n); return '🎁 ' + ITEMS[id].ico + ' ' + T2(ITEMS[id])[0] + ' +' + n;
}
function drawPickups(vis) {
  for (const k of pickups) {
    if (!vis(k)) continue;
    const b = Math.sin(time * 3 + k.ph) * 3, col = k.kind === 'box' ? '#ffd23b' : k.kind === 'cash' ? '#3bff9b' : k.kind === 'star' ? '#ff4f6d' : '#36f1ff';
    ctx.save(); ctx.globalCompositeOperation = 'lighter';
    const g = ctx.createRadialGradient(k.x, k.y, 2, k.x, k.y, 26); g.addColorStop(0, col + 'aa'); g.addColorStop(1, col + '00');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(k.x, k.y, 26, 0, 7); ctx.fill(); ctx.restore();
    const im = artReady && ART[PICK_IMG[k.kind]];
    if (im) {
      const s = k.kind === 'box' ? 46 : 40;
      ctx.fillStyle = 'rgba(0,0,0,.35)'; ctx.beginPath(); ctx.ellipse(k.x + 3, k.y + 15, 15, 6, 0, 0, 7); ctx.fill();
      ctx.save(); ctx.translate(k.x, k.y + b - 4); ctx.rotate(Math.sin(time * 2 + k.ph) * .12); ctx.drawImage(im, -s / 2, -s / 2, s, s); ctx.restore();
      if (Math.sin(time * 5 + k.ph) > .93) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(k.x + 9, k.y + b - 14, 1.8, 0, 7); ctx.fill(); }
    } else {
    ctx.strokeStyle = col; ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(k.x, k.y + b, 13, 0, 7); ctx.stroke();
    ctx.fillStyle = '#0b0b1ecc'; ctx.beginPath(); ctx.arc(k.x, k.y + b, 12, 0, 7); ctx.fill();
    ctx.font = '15px system-ui'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(k.ico, k.x, k.y + b + 1);
    }
  }
}

// ---------- weapons ----------
function weaponHit(f, hx, hy) { // returns true if something was hit
  const w = weapon(); let hitAny = false;
  const targets = peds.filter(p => p.down <= 0 && Math.hypot(p.x - hx, p.y - hy) < w.range);
  if (w.arc) targets.sort((a, b) => dist(a, player) - dist(b, player)); else if (targets.length > 1) targets.length = 1;
  for (const hit of targets.slice(0, w.arc ? 3 : 1)) {
    hitAny = true; hit.hp -= w.dmg; hit.flash = .15; hit.kbx = f.x * 280; hit.kby = f.y * 280;
    if (save.weapon === 'baton') { for (let k = 0; k < 10; k++) { const a = Math.random() * 7, v = 80 + Math.random() * 160; parts.push({ x: hit.x, y: hit.y, vx: Math.cos(a) * v, vy: Math.sin(a) * v, life: .3, col: '#7ff6ff', size: 2 }); } }
    pops.push({ x: hit.x, y: hit.y - 16, t: .5, txt: hit.hp <= 0 ? 'K.O.!' : save.weapon === 'baton' ? 'ZAP!' : save.weapon === 'bat' ? 'BONK!' : pick(['POW!', 'BAM!', 'WHAM!']) });
    for (const q of peds) if (q !== hit && dist(q, hit) < 220) q.panic = 4;
    if (hit.hp <= 0) { hit.down = save.weapon === 'baton' ? 5 : 4; hit.ko = 1; hit.mad = 0; hit.a = player.a; hit.kbx *= 1.5; hit.kby *= 1.5; crime(.8, true); ev('ko'); }
    else { if (hit.tough) hit.mad = 6; else { hit.panic = 4; hit.a = player.a; } crime(.35, true); }
  }
  if (!hitAny && w.car) { // dent a car
    for (const c of cars) {
      if (c === player.car || Math.hypot(c.x - hx, c.y - hy) > c.r + 12) continue;
      c.hp = Math.max(0, c.hp - w.car); hitAny = true; spark(hx, hy, '#ffd23b');
      pops.push({ x: hx, y: hy - 10, t: .5, txt: 'CLANG!' });
      if (c.role === 'cop') crime(1.2, false); else crime(.3, true);
      if (c.role === 'traffic' && c.speed < 40) { c.panicT = 3; }
      break;
    }
  }
  return hitAny;
}

// ---------- cosmetics ----------
const tintCache = new Map();
function heroArt(fr) {
  let col = cosVal('hood'); if (save.cos.hood === 'cyan' || !col) return ART[fr];
  if (col === 'holo') col = 'hsl' + Math.floor(time * 3) % 12;
  const key = fr + col; if (tintCache.has(key)) return tintCache.get(key);
  const im = ART[fr], cv = mk(im.width, im.height), c = cv.getContext('2d'); c.drawImage(im, 0, 0);
  const d = c.getImageData(0, 0, cv.width, cv.height), p = d.data;
  const hsl = h => { const f = n => { const k = (n + h / 30) % 12, a = .9 * Math.min(.5, 1 - .5); return Math.round(255 * (.55 - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))); }; return [f(0), f(8), f(4)]; };
  const tgAt = i => col === 'quxo' ? ((i / 4 / cv.width) < cv.height * .5 ? [255, 205, 60] : [60, 240, 255]) : col.startsWith('hsl') ? hsl(+col.slice(3) * 30) : hexRgb(col);
  const fixed = col === 'quxo' || col.startsWith('hsl') ? null : hexRgb(col);
  for (let i = 0; i < p.length; i += 4) {
    const r = p[i], g = p[i + 1], b = p[i + 2];
    if (b > 110 && g > 100 && b - r > 50 && g - r > 40) { const tg = fixed || tgAt(i), y = Math.min(1.2, (g + b) / 2 / 220); for (let k = 0; k < 3; k++) p[i + k] = Math.min(255, tg[k] * y + (y > 1 ? 40 : 0)); }
  }
  c.putImageData(d, 0, 0); tintCache.set(key, cv); return cv;
}
function drawUnderglow(c) {
  const col0 = cosVal('glow'); if (!col0) return;
  const col = col0 === 'rainbow' ? `hsl(${(time * 90) % 360},100%,60%)` : col0 === 'quxo' ? (Math.sin(time * 3) > 0 ? '#ffcd3c' : '#3cf0ff') : col0;
  const rx = c.m.wid * 1.15, ry = c.m.len * .78, pulse = .75 + Math.sin(time * 4) * .12;
  ctx.save(); ctx.globalCompositeOperation = 'lighter'; ctx.scale(1, ry / rx);
  const g = ctx.createRadialGradient(0, 0, rx * .2, 0, 0, rx); g.addColorStop(0, col); g.addColorStop(.55, col); g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.globalAlpha = pulse * .6; ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill(); ctx.restore();
}
function driftSmoke(c) {
  const b = fwdOf(c.a + Math.PI);
  for (const s of [-1, 1]) { const base = save.cos.smoke === 'quxo' ? (s < 0 ? 'rgba(255,205,60,' : 'rgba(60,240,255,') : cosVal('smoke'); const side = fwdOf(c.a + Math.PI / 2); parts.push({ x: c.x + b.x * c.m.len * .38 + side.x * s * c.m.wid * .4, y: c.y + b.y * c.m.len * .38 + side.y * s * c.m.wid * .4, vx: (Math.random() - .5) * 40 - c.vx * .1, vy: (Math.random() - .5) * 40 - c.vy * .1, life: .9, col: base + (save.cos.smoke === 'gray' ? '.30)' : '.5)'), size: 9 }); }
}

// ---------- bag / shop UI ----------
let bagTab = 'inv', bagWasPaused = false;
function openBag(tab) {
  if (!$('title').hidden || !$('garage').hidden || !$('pause').hidden || !$('shop').hidden) return;
  bagWasPaused = paused; paused = true; $('bag').hidden = false; renderBag(tab || bagTab);
}
function closeBag() { $('bag').hidden = true; paused = bagWasPaused; last = performance.now(); }
function renderBag(tab) {
  bagTab = tab; const K = LANG === 'ko', lv = save.lv || 1;
  document.querySelectorAll('#bag [data-btab]').forEach(b => b.classList.toggle('on', b.dataset.btab === tab));
  $('bagCash').textContent = '$' + save.cash.toLocaleString();
  let h = '';
  if (tab === 'inv') {
    h += `<h4>${L('itUse')}</h4><div class="glist">` + Object.entries(ITEMS).map(([id, it]) => { const n = save.inv[id] || 0, [nm, ds] = T2(it); return `<div class="gitem ${n ? '' : 'dim'}">${icoHtml(it)}${nm} <span class="cnt">×${n}</span><small>${ds}</small><span class="grow2"><button ${n ? '' : 'disabled'} onclick="if(useItem('${id}'))closeBag();else renderBag('inv')">${L('itUseBtn')}</button></span></div>`; }).join('') + '</div>';
    h += `<h4>${L('itWeapon')}</h4><div class="glist">` + save.weapons.map(id => { const w = WEAPONS[id], on = save.weapon === id; return `<div class="gitem ${on ? 'sel' : ''}">${icoHtml(w)}${K ? w.ko : w.en}<small>${w.kd ? w.kd[K ? 0 : 1] : L('itFistNote')}</small><span class="grow2"><button ${on ? 'disabled' : ''} onclick="save.weapon='${id}';persist();btnMode='';renderBag('inv')">${on ? L('itEquipped') : L('itEquip')}</button></span></div>`; }).join('') + '</div>';
  } else {
    for (const slot of ['hood', 'glow', 'smoke']) {
      h += `<h4>${COS_SLOT[slot][K ? 0 : 1]}</h4><div class="chips">` + COS[slot].map(([id, col, price]) => {
        const got = save.cos.owned.includes(slot + ':' + id), on = save.cos[slot] === id;
        const sw = cosSwatch(col);
        const tag = on ? '✓' : got ? '' : price === -1 ? '🎁' : price === -2 ? '💎' : '🛒';
        return `<button class="chip ${on ? 'on' : ''} ${got ? '' : 'lock'}" onclick="cosPick('${slot}','${id}')"><i style="background:${sw}"></i>${COS_NAMES[id][K ? 0 : 1]}<small>${tag}</small></button>`;
      }).join('') + '</div>';
    }
    h += `<p class="gnote">${L('itStyleNote')}</p>`;
  }
  $('bagBody').innerHTML = h;
}
function buyItem(id) { const pr = priceOf('item', id); if (save.cash < pr || (save.inv[id] || 0) >= ITEM_MAX) return; save.cash -= pr; save.inv[id] = (save.inv[id] || 0) + 1; sfx('cash'); persist(); renderShop('items'); }
function buyWeapon(id) { const w = WEAPONS[id], pr = priceOf('weapon', id); if (save.cash < pr || (save.lv || 1) < w.lv || save.weapons.includes(id)) return; save.cash -= pr; save.weapons.push(id); save.weapon = id; btnMode = ''; sfx('cash'); persist(); toast(w.ico + ' ' + (LANG === 'ko' ? w.ko : w.en) + ' · ' + L('itEquipped')); renderShop('weapons'); }
function cosPick(slot, id) {
  const row = COS[slot].find(c => c[0] === id), key = slot + ':' + id;
  if (!save.cos.owned.includes(key)) { toast(row[2] === -1 ? L('itBoxOnly') : row[2] === -2 ? L('qxOnly') : L('itAtShop')); return; }
  save.cos[slot] = id; persist(); renderBag('style');
}

// ---------- NEON MART (shops in each district) ----------
const DEAL_POOL = [['item', 'repair'], ['item', 'nitro'], ['item', 'smoke'], ['item', 'bribe'], ['weapon', 'bat'], ['weapon', 'baton'], ['item', 'smoke'], ['item', 'bribe']];
function todayDeal() { const d = today(); let h = 7; for (const ch of d) h = (h * 33 + ch.charCodeAt(0)) >>> 0; return DEAL_POOL[h % DEAL_POOL.length]; }
function priceOf(kind, id) {
  const base = kind === 'item' ? ITEMS[id].price : kind === 'weapon' ? WEAPONS[id].price : (COS[id.split(':')[0]].find(c => c[0] === id.split(':')[1]) || [])[2];
  const [dk, di] = todayDeal(); return dk === kind && di === id ? Math.round(base * .7 / 10) * 10 : base;
}
const CLERK = { ko: ['어서 와! 오늘 특가 놓치지 마.', '경찰한테 쫓기면 연막탄이 최고지.', '방망이는 레벨 3부터 팔 수 있어.', '선물상자에서만 나오는 물건도 있다고.', '부스터는 많을수록 좋아!'], en: ['Welcome! Don’t miss today’s deal.', 'Smoke bombs are the best when cops are on you.', 'I can sell you a bat from level 3.', 'Some styles only come from gift boxes.', 'You can never have too much boost!'] };
let shopTab = 'items', shopWasPaused = false;
function openShop() {
  if (!$('title').hidden || !$('garage').hidden || !$('pause').hidden || !$('bag').hidden) return;
  shopWasPaused = paused; paused = true; $('shop').hidden = false;
  $('clerk').textContent = '“' + pick(CLERK[LANG === 'ko' ? 'ko' : 'en']) + '”'; renderShop(shopTab); sfx('door');
}
function closeShop() { $('shop').hidden = true; paused = shopWasPaused; last = performance.now(); }
function renderShop(tab) {
  shopTab = tab;
  if (tab === 'quxo') { document.querySelectorAll('#shop [data-stab]').forEach(b => b.classList.toggle('on', b.dataset.stab === tab)); $('shopCash').textContent = '$' + save.cash.toLocaleString(); return qOpenTab(); } const K = LANG === 'ko', lv = save.lv || 1, [dk, di] = todayDeal();
  document.querySelectorAll('#shop [data-stab]').forEach(b => b.classList.toggle('on', b.dataset.stab === tab));
  $('shopCash').textContent = '$' + save.cash.toLocaleString();
  const dObj = dk === 'item' ? ITEMS[di] : WEAPONS[di], dName = dk === 'item' ? T2(dObj)[0] : (K ? dObj.ko : dObj.en);
  let h = `<div class="deal"><img src="art/${dObj.img}.webp?v=1" alt=""><div><b>${L('shDeal')}</b><span>${dName}</span><small><s>$${dObj.price.toLocaleString()}</s> → $${priceOf(dk, di).toLocaleString()} · ${L('shDealNote')}</small></div></div>`;
  const card = (img, name, desc, badge, btn, dis, act, deal) => `<div class="scard ${deal ? 'hot' : ''}">${deal ? '<i class="tag">-30%</i>' : ''}<div class="sart"><img src="art/${img}.webp?v=1" alt=""></div><b>${name}</b>${badge ? `<span class="cnt">${badge}</span>` : ''}<small>${desc}</small><button ${dis ? 'disabled' : ''} onclick="${act}">${btn}</button></div>`;
  if (tab === 'items') {
    h += `<div class="sgrid">` + Object.entries(ITEMS).map(([id, it]) => { const n = save.inv[id] || 0, [nm, ds] = T2(it), pr = priceOf('item', id), full = n >= ITEM_MAX; return card(it.img, nm, ds, (K ? '보유 ' : 'Have ') + n + '/' + ITEM_MAX, full ? L('shFull') : '$' + pr.toLocaleString(), full || save.cash < pr, `buyItem('${id}')`, dk === 'item' && di === id); }).join('') + '</div>';
  } else if (tab === 'weapons') {
    h += `<div class="sgrid">` + Object.entries(WEAPONS).filter(([id]) => id !== 'fist').map(([id, w]) => { const got = save.weapons.includes(id), lock = lv < w.lv, pr = priceOf('weapon', id); return card(w.img, K ? w.ko : w.en, w.kd[K ? 0 : 1], got ? L('itOwned') : '', got ? L('itOwned') : lock ? '🔒 Lv ' + w.lv : '$' + pr.toLocaleString(), got || lock || save.cash < pr, `buyWeapon('${id}')`, dk === 'weapon' && di === id); }).join('') + '</div>';
    h += `<p class="gnote">${L('shWeapNote')}</p>`;
  } else {
    for (const slot of ['hood', 'glow', 'smoke']) {
      h += `<h4>${COS_SLOT[slot][K ? 0 : 1]}</h4><div class="chips">` + COS[slot].filter(r => r[2] !== 0).map(([id, col, price]) => {
        const got = save.cos.owned.includes(slot + ':' + id);
        const sw = cosSwatch(col);
        const tag = got ? '✓' : price === -1 ? '🎁' : price === -2 ? '💎' : '$' + price.toLocaleString();
        return `<button class="chip ${got ? 'on' : ''} ${price === -1 && !got ? 'lock' : ''}" onclick="buyCos('${slot}','${id}')"><i style="background:${sw}"></i>${COS_NAMES[id][K ? 0 : 1]}<small>${tag}</small></button>`;
      }).join('') + '</div>';
    }
    h += `<p class="gnote">${L('shStyleNote')}</p>`;
  }
  $('shopBody').innerHTML = h;
}
function buyCos(slot, id) {
  const row = COS[slot].find(c => c[0] === id), key = slot + ':' + id;
  if (save.cos.owned.includes(key)) { save.cos[slot] = id; persist(); toast('✓ ' + L('itEquipped')); return; }
  if (row[2] === -1) { toast(L('itBoxOnly')); return; }
  if (row[2] === -2) { renderShop('quxo'); return; }
  if (save.cash < row[2]) { toast(L('noCash')); return; }
  save.cash -= row[2]; save.cos.owned.push(key); save.cos[slot] = id; sfx('cash'); persist(); toast('🎨 ' + COS_NAMES[id][LANG === 'ko' ? 0 : 1] + ' · ' + L('itEquipped')); renderShop('style');
}

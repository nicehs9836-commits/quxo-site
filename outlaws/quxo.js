// NEON OUTLAWS · QUXO shop (paid with the QUXO token through the QUXO payment server)
// One-time items stay on the wallet; bundles are handed to this game once (server-side claim).
'use strict';
const QX = {
  LIVE: /(^|\.)quxo\.me$/.test(location.hostname), API: 'https://app.quxo.me/api', TKN: 'quxo-world-login',
  phone: /Android|iPhone|iPad|iPod/i.test(navigator.userAgent),
  open: null, prices: {}, odds: null, oddsCos: [], tok: null, addr: '', prov: null, owned: {}, busy: false, msg: '', want: null,
};
try { QX.tok = JSON.parse(localStorage.getItem(QX.TKN)); } catch {}
const QITEMS = [
  { id: 'n_car_q', img: 'i_qcar', one: 1, ko: ['QUXO 엔탱글러', 'QUXO 한정 하이퍼카. 금색·청록 이중나선 랩핑 (성능은 Phantom X와 같아요)'], en: ['QUXO Entangler', 'QUXO-only hypercar with a gold/cyan helix wrap (same speed as Phantom X)'] },
  { id: 'n_hood_quxo', img: 'q_hood_gold', one: 1, ko: ['QUXO 골드 후드', '금색·청록 네온이 반씩 빛나는 전용 후드'], en: ['QUXO gold hoodie', 'Exclusive hoodie with gold and cyan neon'] },
  { id: 'n_hood_holo', img: 'q_hood_holo', one: 1, ko: ['홀로그램 후드', '무지개빛으로 계속 바뀌는 후드'], en: ['Holo hoodie', 'Neon that shifts through every color'] },
  { id: 'n_glow_quxo', img: 'q_glow', one: 1, ko: ['QUXO 바닥 조명', '금색과 청록이 번갈아 맥박치는 차 바닥 조명'], en: ['QUXO underglow', 'Gold and cyan pulsing car underglow'] },
  { id: 'n_smoke_q', img: 'q_smoke', one: 1, ko: ['퀀텀 연기', '드리프트할 때 금색·청록 연기가 얽혀 나와요'], en: ['Quantum smoke', 'Gold and cyan drift smoke, entangled'] },
  { id: 'n_cash', img: 'q_cash', ko: ['게임 머니 $5,000', '게임 속 $만 늘어나요 (QUXO로 바꿀 수 없어요)'], en: ['$5,000 game cash', 'In-game $ only (cannot be turned back into QUXO)'] },
  { id: 'n_pack', img: 'q_pack', ko: ['스타터 팩', '$3,000 + 수리 키트 3 + 부스터 탱크 3 + 연막탄 2'], en: ['Starter pack', '$3,000 + 3 repair kits + 3 boost tanks + 2 smoke bombs'] },
  { id: 'n_start', img: 'q_pack', one: 1, ko: ['스타터 팩 (첫 구매 할인)', '$3,000 + 수리 키트 3 + 부스터 탱크 3 + 연막탄 2 · 지갑당 한 번'], en: ['Starter pack (first-buy deal)', '$3,000 + 3 repair kits + 3 boost tanks + 2 smoke bombs · once per wallet'] },
  { id: 'n_xmas', img: 'q_hood_gold', one: 1, ko: ['연말 한정 패키지', 'QUXO 후드 + QUXO 네온 + 게임 머니 $10,000 · 1월 3일까지'], en: ['Year-end bundle', 'QUXO hoodie + QUXO neon + $10,000 game cash · until Jan 3'] },
  { id: 'n_bail', img: 'i_bribe', ko: ['보석 카드 3장', '체포돼도 벌금 없이 차와 미션을 지켜요'], en: ['3 Bail cards', 'Get busted without a fine and keep your car and mission'] },
  { id: 'n_box', img: 'q_box', box: 1, ko: ['QUXO 선물상자', '열면 아래 확률표대로 하나가 나와요'], en: ['QUXO gift box', 'Gives one reward from the odds table below'] },
];
const QBOX_NAMES = { cos: ['상자 전용 희귀 꾸미기 1개 (8종 중 같은 확률)', 'One box-only rare style (8 kinds, equal chance)'], bribe: ['뇌물 봉투 2개', '2 bribe envelopes'], smoke: ['연막탄 3개', '3 smoke bombs'], cash: ['게임 머니 $2,000', '$2,000 game cash'], kit: ['수리 키트 2개 + 부스터 탱크 2개', '2 repair kits + 2 boost tanks'] };
const qT = o => o[LANG === 'ko' ? 'ko' : 'en'];
const qfmt = n => Number(n).toLocaleString();
const qShort = w => w.slice(0, 4) + '…' + w.slice(-4);
const qEsc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const nap = ms => new Promise(r => setTimeout(r, ms));
function qSetTok(t) { QX.tok = t; try { t ? localStorage.setItem(QX.TKN, JSON.stringify(t)) : localStorage.removeItem(QX.TKN); } catch {} }

// ---- test mode (not on quxo.me): a pretend wallet and server, no real coins ----
const QDEMO_W = 'NeonTestWa11et1111111111111111111111111111';
const QD = (() => { try { return JSON.parse(localStorage.getItem('neonOutlaws.qdemo')) || { own: [], orders: [], nbox: [] }; } catch { return { own: [], orders: [], nbox: [] }; } })();
const qdKeep = () => { try { localStorage.setItem('neonOutlaws.qdemo', JSON.stringify(QD)); } catch {} };
const QODDS_DEMO = { cos: 10, bribe: 15, smoke: 20, cash: 25, kit: 30 }, QCOS_DEMO = ['hood:purple', 'hood:red', 'hood:white', 'glow:gold', 'glow:purple', 'glow:rainbow', 'smoke:gold', 'smoke:purple'];
const QPRICE_DEMO = { n_hood_quxo: 3000, n_hood_holo: 3000, n_glow_quxo: 3000, n_smoke_q: 2000, n_car_q: 20000, n_cash: 1000, n_pack: 1500, n_box: 500, n_start: 900, n_xmas: 6000, n_bail: 1000 };
const QREP_DEMO = ['n_cash', 'n_pack', 'n_box', 'n_bail'], QCLAIM_DEMO = [...QREP_DEMO, 'n_start', 'n_xmas'];
function qDemo(path, b) {
  const no = e => { throw Error(e); };
  if (path === '/shop/config') return { open: true, items: QPRICE_DEMO, nbox: QODDS_DEMO, nboxCos: QCOS_DEMO };
  if (path.startsWith('/shop/owned')) return { items: [...QD.own, ...(QD.own.includes('n_xmas') ? ['n_hood_quxo', 'n_glow_quxo'] : [])], nbox: QD.nbox.map(x => x.r) };
  if (path === '/world/nonce') return { id: 'n' };
  if (path === '/world/login') return { token: 't', wallet: QDEMO_W };
  if (path === '/world/logout') return {};
  if (path === '/shop/order') { if (!QPRICE_DEMO[b.item]) no('item'); if (!QREP_DEMO.includes(b.item) && QD.own.includes(b.item)) no('owned'); return { id: 'o' + Date.now(), price: QPRICE_DEMO[b.item], tx: b.item }; }
  if (path === '/shop/submit') { const item = b.tx, id = b.id; QD.orders.push({ id, item, claimed: false });
    if (item === 'n_box') { let n = Math.random() * 100, k = Object.keys(QODDS_DEMO).find(k => (n -= QODDS_DEMO[k]) < 0) || 'kit'; if (k === 'cos') k = 'cos:' + pick(QCOS_DEMO); QD.nbox.push({ id, r: k }); }
    else if (!QREP_DEMO.includes(item)) QD.own.push(item); qdKeep(); return { sig: 'x' }; }
  if (path === '/shop/status') return { status: 'paid' };
  if (path === '/world/nclaim') { const out = []; for (const o of QD.orders) if (!o.claimed && QCLAIM_DEMO.includes(o.item)) { o.claimed = true; out.push({ id: o.id, item: o.item, result: (QD.nbox.find(x => x.id === o.id) || {}).r || null }); } qdKeep(); return { claims: out }; }
  no('server');
}
async function qApi(path, body) {
  if (!QX.LIVE) { await nap(120); return qDemo(path, body); }
  const r = await fetch(QX.API + path, body && { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }), d = await r.json().catch(() => ({}));
  if (!r.ok || d.error) throw Error(d.error || 'server'); return d;
}
const qDemoProv = { publicKey: QDEMO_W, connect: async () => ({ publicKey: QDEMO_W }), disconnect: async () => {}, signMessage: async () => ({ signature: new Uint8Array(64) }), signTransaction: async t => t };
const qWallets = () => QX.LIVE ? { p: window.phantom?.solana?.isPhantom && window.phantom.solana, s: window.solflare?.isSolflare && window.solflare } : { t: qDemoProv };

// ---- applying what the wallet owns to this game ----
function qApplyOwned(d) {
  QX.owned = {}; for (const i of d.items || []) QX.owned[i] = 1;
  const own = k => { if (!save.cos.owned.includes(k)) save.cos.owned.push(k); };
  if (QX.owned.n_hood_quxo) own('hood:quxo'); if (QX.owned.n_hood_holo) own('hood:holo');
  if (QX.owned.n_glow_quxo) own('glow:quxo'); if (QX.owned.n_smoke_q) own('smoke:quxo');
  for (const r of d.nbox || []) if (r.startsWith('cos:')) own(r.slice(4));
  if (QX.owned.n_car_q && !save.owned.some(o => o.kind === 'qcar')) { save.owned.push({ kind: 'qcar', color: MODELS.qcar.color, up: { eng: 0, grip: 0, nos: 0, arm: 0 }, quxo: true }); toast('🚗 ' + qT(QITEMS[0])[0] + ' · ' + L('qxInGarage'), 3200); }
  persist();
}
// QUXO Arcade Pass NFT: perks only while the wallet holds it (sold = perks move to the new owner)
function qPass(on) {
  const out = [], had = !!save.pass; save.pass = on;
  if (on) {
    if (!save.owned.some(o => o.kind === 'pgold')) { save.owned.push({ kind: 'pgold', color: MODELS.pgold.color, up: { eng: 0, grip: 0, nos: 0, arm: 0 }, quxo: true, pass: true }); out.push('🚗 Arcade Pass Gold · ' + L('qxInGarage')); }
    const d = today(); if (save.passDay !== d) { save.passDay = d; save.cash += 1000; out.push('🎫 VIP +$1,000'); }
  } else if (had) {
    const i = save.owned.findIndex(o => o.kind === 'pgold'); if (i >= 0 && !(player.car && player.car.entry === save.owned[i])) save.owned.splice(i, 1);
  }
  document.body.classList.toggle('vip', on); persist(); return out;
}
function qGrant(c) { // one bundle, handed out by the server exactly once
  const K = LANG === 'ko', add = (id, n) => { save.inv[id] = Math.min(20, (save.inv[id] || 0) + n); };
  if (c.item === 'n_cash') { save.cash += 5000; return '💰 +$5,000'; }
  if (c.item === 'n_bail') { save.bail = (save.bail || 0) + 3; return '🪪 ' + (K ? '보석 카드 +3' : 'Bail cards +3'); }
  if (c.item === 'n_xmas') { save.cash += 10000; return '🎄 ' + (K ? '연말 패키지 · $10,000' : 'Year-end bundle · $10,000'); }
  if (c.item === 'n_start') { save.cash += 3000; add('repair', 3); add('nitro', 3); add('smoke', 2); return '🎒 ' + (K ? '스타터 팩' : 'Starter pack'); }
  if (c.item === 'n_pack') { save.cash += 3000; add('repair', 3); add('nitro', 3); add('smoke', 2); return '🎒 ' + qT(QITEMS[6])[0]; }
  const r = c.result || 'kit';
  if (r === 'bribe') { add('bribe', 2); return '🎁 ' + QBOX_NAMES.bribe[K ? 0 : 1]; }
  if (r === 'smoke') { add('smoke', 3); return '🎁 ' + QBOX_NAMES.smoke[K ? 0 : 1]; }
  if (r === 'cash') { save.cash += 2000; return '🎁 ' + QBOX_NAMES.cash[K ? 0 : 1]; }
  if (r === 'kit') { add('repair', 2); add('nitro', 2); return '🎁 ' + QBOX_NAMES.kit[K ? 0 : 1]; }
  if (r.startsWith('cos:')) { const [slot, id] = r.slice(4).split(':'); const nm = COS_NAMES[id] ? COS_NAMES[id][K ? 0 : 1] : id;
    if (save.cos.owned.includes(slot + ':' + id) && !c.fresh) { save.cash += 3000; return '🎁 ' + nm + ' (' + L('qxDup') + ')'; }
    if (!save.cos.owned.includes(slot + ':' + id)) save.cos.owned.push(slot + ':' + id); return '🎁 ✨ ' + COS_SLOT[slot][K ? 0 : 1] + ' · ' + nm; }
  return '';
}
async function qSync(claim = true) {
  if (!QX.tok) return;
  const w = QX.tok.wallet;
  try {
    let msgs = [];
    if (claim) { const before = new Set(save.cos.owned); const r = await qApi('/world/nclaim', { token: QX.tok.token });
      for (const c of r.claims || []) { if (c.result && c.result.startsWith('cos:') && !before.has(c.result.slice(4))) c.fresh = 1; msgs.push(qGrant(c)); } }
    const d = await qApi('/shop/owned?wallet=' + w); if (QX.tok?.wallet !== w) return; qApplyOwned(d);
    try { const n = QX.LIVE ? await fetch(QX.API + '/nft/owned?wallet=' + w).then(r => r.json()) : { pass: !!QD.pass }; if (QX.tok?.wallet === w && typeof n.pass === 'boolean') msgs.push(...qPass(n.pass)); } catch {}
    persist(); if (msgs.length) { bigMsg('QUXO', msgs.join(' · '), '#ffd23b', 3600); sfx('cash'); }
  } catch (e) { if (e.message === 'login') { qSetTok(null); QX.msg = L('qxRelogin'); } }
}

// ---- wallet ----
async function qLink(k) {
  const p = qWallets()[k];
  if (!p) { if (QX.phone && QX.LIVE) { location.href = (k === 'p' ? 'https://phantom.com/ul/browse/' : 'https://solflare.com/ul/v1/browse/') + encodeURIComponent(location.href.split('#')[0] + '#quxo') + '?ref=' + encodeURIComponent(location.origin); return false; } QX.msg = L('qxNoWallet'); return false; }
  try { const x = await p.connect(); QX.prov = p; QX.addr = String(x?.publicKey || p.publicKey || ''); } catch { return false; }
  if (QX.addr && QX.LIVE) window.QXKeep?.save(k);
  return !!QX.addr;
}
async function qLogin(k) {
  if (QX.busy) return; QX.busy = true; QX.msg = L('qxCheckWallet'); qRender();
  try {
    if (!await qLink(k)) return;
    if (QX.tok && QX.tok.wallet === QX.addr) { QX.msg = ''; await qSync(); return; }
    const w = QX.addr, { id } = await qApi('/world/nonce', {}); QX.msg = L('qxSign'); qRender(); let s;
    try { const x = await QX.prov.signMessage(new TextEncoder().encode(`QUXO World login|${w}|${id}`), 'utf8'); s = btoa(String.fromCharCode(...(x.signature || x))); } catch { QX.msg = L('qxSignCancel'); return; }
    const r = await qApi('/world/login', { id, wallet: w, sig: s }); qSetTok({ token: r.token, wallet: r.wallet }); QX.msg = ''; await qSync();
  } catch (e) { QX.msg = L('qxConnFail'); } finally { QX.busy = false; qRender(); }
}
async function qLogout() { window.QXKeep?.clear(); const t = QX.tok; qSetTok(null); QX.addr = ''; QX.owned = {}; try { await QX.prov?.disconnect(); } catch {} QX.prov = null; if (t) qApi('/world/logout', { token: t.token }).catch(() => {}); qRender(); }
async function qConfig() { try { const c = await qApi('/shop/config'); QX.open = c.open; QX.prices = c.items || {}; QX.next = c.next || null; QX.odds = c.nbox || null; QX.oddsCos = c.nboxCos || []; } catch { QX.open = false; } qRender(); }

// ---- buying ----
const QERR = { quxo: 'qxErrQuxo', sol: 'qxErrSol', pending: 'qxErrPending', closed: 'qxErrClosed', slow: 'qxErrSlow', order: 'qxErrOrder', rejected: 'qxErrRejected', owned: 'qxErrOwned' };
async function qBuy() {
  if (QX.busy || !QX.want) return; const x = QX.want.x;
  const say = (s, end) => { QX.want = { x, s, end }; qRender(); };
  if (!QX.prov || QX.addr !== QX.tok?.wallet) { QX.busy = true; const ok = await qLink(QX.LIVE ? (qWallets().p ? 'p' : 's') : 't'); QX.busy = false; if (!ok) return say(QX.msg); if (QX.addr !== QX.tok?.wallet) return say(L('qxOtherWallet')); }
  QX.busy = true; let sent = false; const w = QX.addr, price = QX.prices[x.id];
  try {
    say(L('qxPreparing'));
    const [lib, o] = await Promise.all([QX.LIVE ? import('../pay.js') : { parse: t => t, encode: t => t }, qApi('/shop/order', { wallet: w, item: x.id, pay: 'quxo' })]);
    if (o.price != null && o.price > price) throw Error('order');
    const tx = lib.parse(o.tx); say(L('qxApprove')); let s;
    try { s = (await QX.prov.signTransaction(tx)) || tx; } catch { QX.busy = false; return say(L('qxCancelled')); }
    if (QX.addr !== w) { QX.busy = false; return say(L('qxWalletChanged'), 1); }
    say(L('qxConfirming')); sent = true;
    try { await qApi('/shop/submit', { id: o.id, tx: lib.encode(s) }); } catch (e) { if (['rejected', 'tx', 'order', 'closed'].includes(e.message)) { sent = false; throw e; } }
    for (let i = 0; i < 30; i++) {
      await nap(QX.LIVE ? 2000 : 200);
      const r = await qApi('/shop/status', { id: o.id }).catch(() => ({}));
      if (r.status === 'paid') { QX.busy = false; QX.want = null; toast('✅ ' + qT(x)[0] + ' · ' + L('qxBought'), 2600); await qSync(); return qRender(); }
      if (r.status === 'failed') { QX.busy = false; return say(L('qxErrRejected')); }
    }
    QX.busy = false; say(L('qxSlow'), 1);
  } catch (e) { QX.busy = false; say(sent ? L('qxSlow') : L(QERR[e.message] || 'qxFail'), sent); }
}

// ---- the QUXO tab inside NEON MART ----
function qRender() {
  if ($('shop').hidden || shopTab !== 'quxo') return;
  const K = LANG === 'ko', w = QX.tok && QX.tok.wallet, el = $('shopBody'), y = el.scrollTop;
  let h = `<div class="qhead"><img src="art/q_coin.webp?v=1" alt="" onerror="this.remove()"><div><b>${L('qxTitle')}</b><small>${L('qxSub')}</small></div></div>`;
  if (!QX.LIVE) h += `<p class="gnote">${L('qxDemo')}</p>`;
  h += `<div class="qwal">${w ? `<p>${L('qxConnected', '<b>' + qEsc(qShort(w)) + '</b>')}</p><div class="grow2"><button class="gs" onclick="qLogout()">${L('qxDisconnect')}</button><button class="gs" onclick="qSync().then(qRender)">${L('qxRefresh')}</button></div>`
    : `<p>${L('qxConnectNote')}</p><div class="grow2">${QX.LIVE ? `<button onclick="qLogin('p')">Phantom</button><button onclick="qLogin('s')">Solflare</button>` : `<button onclick="qLogin('t')">${L('qxTestWallet')}</button>`}</div>`}<p class="qmsg" role="status">${qEsc(QX.msg)}</p></div>`;
  if (QX.open === false) h += `<p>${L('qxErrClosed')}</p>`;
  else if (QX.open === null) h += `<p>${L('qxLoading')}</p>`;
  else {
    h += `<div class="sgrid">` + QITEMS.filter(x => QX.prices[x.id]).map(x => {
      const has = x.one && QX.owned[x.id], p = QX.prices[x.id], [nm, ds] = qT(x), up = !has && QX.next && QX.next.items[x.id] && QX.next.items[x.id] !== p;
      return `<div class="scard qcard"><div class="sart"><img src="art/${x.img}.webp?v=1" alt=""></div><b>${nm}</b><small>${ds}${x.id === 'n_bail' ? '<br>' + L('bailHave', save.bail || 0) : ''}</small>${up ? `<small class="qup">${L('priceUp', qfmt(QX.next.items[x.id]))}</small>` : ''}${x.box && QX.odds ? qOdds() : ''}<button ${has || !w ? 'disabled' : ''} onclick="qWant('${x.id}')">${has ? L('itOwned') : qfmt(p) + ' QUXO'}</button></div>`;
    }).join('') + '</div>';
    if (QX.want) { const x = QX.want.x, p = QX.prices[x.id];
      h += `<div class="qbuy" id="qbuy"><b>${qT(x)[0]}</b><p>${qfmt(p)} QUXO <small>(≈ ${+(p * ([[Date.UTC(2027,0,15,9),.0035],[Date.UTC(2026,11,26),.002],[Date.UTC(2026,11,24,13,25),.0005],[Date.UTC(2026,11,24,9),.002]].find(x=>Date.now()>=x[0])?.[1]??.001)).toFixed(4)} USDT)</small></p><p class="qmsg">${qEsc(QX.want.s || L('qxFeeNote'))}</p><div class="grow2">${QX.want.end ? '' : `<button ${QX.busy ? 'disabled' : ''} onclick="qBuy()">${L('qxPay', qfmt(p))}</button>`}<button class="gs" ${QX.busy ? 'disabled' : ''} onclick="QX.want=null;qRender()">${L('close')}</button></div></div>`; }
    h += `<p class="gnote">${L('qxRules')}</p>`;
  }
  el.innerHTML = h; el.scrollTop = y; if (QX.want) $('qbuy')?.scrollIntoView({ block: 'nearest' });
}
function qOdds() {
  const K = LANG === 'ko';
  return `<div class="odds"><b>${L('qxOdds')}</b>` + Object.entries(QX.odds).map(([k, v]) => `<span>${QBOX_NAMES[k] ? QBOX_NAMES[k][K ? 0 : 1] : k} <i>${v}%</i></span>`).join('') + `<em>${L('qxOddsCos', QX.oddsCos.map(c => { const [s, id] = c.split(':'); return (COS_NAMES[id] || [id, id])[K ? 0 : 1] + ' ' + (COS_SLOT[s] || [s, s])[K ? 0 : 1]; }).join(', '))}</em></div>`;
}
function qWant(id) { if (!QX.tok) { QX.msg = L('qxConnectFirst'); return qRender(); } if (QX.busy) return; QX.want = { x: QITEMS.find(x => x.id === id) }; qRender(); }
function qOpenTab() { qConfig(); if (QX.tok) qSync().then(qRender); qRender(); }
// back from the wallet app's browser (phone): open the QUXO tab straight away
addEventListener('load', () => { document.body.classList.toggle('vip', !!save.pass); if (location.hash === '#quxo') { history.replaceState(null, '', location.pathname); setTimeout(() => { $('title').hidden || $('tStart').click(); setTimeout(() => { openShop(); renderShop('quxo'); }, 600); }, 400); } else if (QX.tok) setTimeout(() => qSync(), 2500);
  if (QX.LIVE) window.QXKeep?.restore(qWallets, !!QX.tok).then(r => { if (r && !QX.prov) { QX.prov = r.prov; QX.addr = r.addr; qRender(); } }); });

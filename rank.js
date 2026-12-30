// QUXO rankings: reads the best records the games keep in this browser and, only after the player has linked a wallet by signing a message, sends new bests.
(() => {
  if (window.QXRank) return;
  const API = window.RANK_API || 'https://app.quxo.me/api/rank/', PK = 'quxo-player', SK = 'quxo-rank-sent';
  const get = k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
  const set = (k, v) => { try { v === null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)); } catch {} };
  const ASC = b => b.startsWith('burnline.lap_');
  const sum = o => o && typeof o === 'object' ? Object.values(o).reduce((a, v) => a + (+v || 0), 0) : 0;
  function read() {
    const R = {}, put = (b, s, u = 0) => { s = Math.floor(+s); if (Number.isFinite(s) && s > 0) R[b] = [s, Math.max(0, Math.floor(+u || 0))]; };
    let d;
    if (d = get('qr_save')) { for (const k in d.best || {}) { const m = /^(city|coast|snow|ring)([01])$/.exec(k); if (m && d.best[k]) put(`burnline.lap_${m[1]}_${m[2]}`, Math.round(d.best[k] * 1000)); } put('burnline.career', sum(d.st)); }
    if (d = get('fl_surv1')) for (const m of ['city', 'rail', 'air', 'village', 'ruins']) if (d[m]) put('frontline.surv_' + m, d[m].s, d[m].w);
    if (d = get('fl_ops1')) put('frontline.ops', sum(d));
    if (d = get('qw_night')) for (const k of [0, 1, 2]) if (d[k]) put('breathe.night_' + k, d[k].n, d[k].t);
    if (d = get('qw_ends')) put('breathe.ends', new Set(d).size);
    if (d = get('neonOutlaws.v1')) { if (d.lv > 1) put('outlaws.lv', d.lv); put('outlaws.wins', d.stats && d.stats.wins); }
    put('rooftop.wave', get('rd_best'));
    if (d = get('quxo-defense')) { put('defense.stage', d.lv - 1); put('defense.kills', d.kills); }
    if (d = get('quxo-pop')) { put('pop.stage', d.lv - 1); put('pop.stars', sum(d.stars)); }
    if (d = get('quxo-world2-proto')) { put('realms.stage', d.sg - 1); put('realms.tower', d.tw); if (d.L > 1) put('realms.lv', d.L); }
    if (d = get('qx-ages-p1')) { const S = d.S, e = S && S.teams && S.teams[1] && S.teams[1].era; if (e > 1) put('empire.age', e, S.stats && S.stats.kills); }
    if (d = get('nr_save')) { put('royale.profit', d.best); put('royale.win', d.win); put('royale.bj', d.bj); }
    if (d = get('ga_set')) { put('atlas.win', d.win); put('atlas.worth', d.best); }
    if ((d = get('skyline-ny-1')) && d.peak >= 10) put('skyline.worth', Math.log10(d.peak) * 1e6); // net worth goes far past 2^53, so its base-10 logarithm is ranked
    if (d = get('quxo-river-best')) { for (const e of [1800, 1900, 2000, 2100, 2500]) if ((d.p || {})[e] >= 20) put('river.pop_' + e, d.p[e]); put('river.goals', d.g); put('river.years', d.y); }
    return R;
  }
  // NEON ROYALE: [wins, rounds, chips bet]. The server adds up every device of the same wallet
  const stat = () => { const d = get('nr_save'); if (!d || !d.n) return null; const n = sum(d.n), s = [d.w, n, d.used].map(x => Math.floor(+x || 0)); return n > 0 && s[0] <= n ? s : null; };
  // NEON ROYALE, per game: { k: week, w: this week, a: all time }, each [best net profit, rounds, wins]
  const casino = () => { const c = (get('nr_save') || {}).cs; if (!c) return null; const f = o => { const r = {}; for (const g in o || {}) { const v = o[g].slice(0, 3).map(x => Math.floor(+x || 0)); if (v[1] > 0) r[g] = v; } return r; }; const a = f(c.a); return Object.keys(a).length ? { k: c.k, w: f(c.w), a, c: Math.floor(+get('nr_save').chips || 0) } : null; };
  const key = make => { let p = get(PK); if (!(p && p.key) && make) p = { key: [...crypto.getRandomValues(new Uint8Array(32))].map(x => x.toString(16).padStart(2, '0')).join('') }; return p; };
  async function call(path, body) {
    const r = await fetch(API + path, body && { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }), d = await r.json().catch(() => ({}));
    if (!r.ok) throw Error(d.error || 'fail'); return d;
  }
  const hash = async () => { let p = key(); if (!p) set(PK, p = key(true)); return [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode('rank|' + p.key)))].map(x => x.toString(16).padStart(2, '0')).join(''); };
  const keep = d => { const p = key(true); if ((p.id || 0) !== (d.id || 0)) set(SK, null); set(PK, d.id ? { key: p.key, id: d.id, name: d.name, ...(d.nk ? { nk: d.nk } : {}) } : { key: p.key }); return d.id ? d : null; };
  // one signature (no transaction) links this browser, and the browser that opened the wallet app, to the wallet
  async function link(wallet, sign, from) {
    const hashes = [...new Set([await hash(), ...(/^[0-9a-f]{64}$/.test(from || '') ? [from] : [])])], { now: ts } = await call('now');
    const sig = await sign(new TextEncoder().encode(`QUXO Rankings\n\nSave my game records to this wallet.\nThis is not a transaction and costs nothing.\n\nWallet: ${wallet}\nLink: ${hashes.join(',')}\nTime: ${ts}`));
    return keep(await call('link', { wallet, hashes, ts, sig: btoa(String.fromCharCode(...sig)) }));
  }
  async function check() { const p = key(); return p ? keep(await call('me', { key: p.key })) : null; }
  async function unlink() { const p = key(); if (p) await call('unlink', { key: p.key }).catch(e => { if (e.message !== 'no player') throw e; }); keep({}); }
  async function leave() { const p = key(); if (p) await call('leave', { key: p.key }); keep({}); }
  let busy = 0;
  async function sync(all) { // sends only records better than the last ones sent
    const p = key(); if (!p || !p.id || busy) return null;
    const R = read(), sent = get(SK) || {}, up = {};
    for (const b in R) if (all || !sent[b] || (ASC(b) ? R[b][0] < sent[b] : R[b][0] > sent[b])) up[b] = R[b];
    const st = stat(), sk = st && st.join(), cs = casino(), ck = cs && JSON.stringify(cs); if (!all && !Object.keys(up).length && (!st || sent._st === sk) && (!cs || sent._cs === ck)) return null;
    busy = 1;
    try { const d = await call('sync', { key: p.key, recs: up, ...(st ? { stat: st } : {}), ...(cs ? { casino: cs } : {}) }); if (st) sent._st = sk; if (cs) sent._cs = ck; for (const b in up) sent[b] = up[b][0]; set(SK, sent); return { ...d, up: Object.keys(up) }; }
    catch (e) { if (e.message === 'no player') keep({}); throw e; }
    finally { busy = 0; }
  }
  // ---- this week's challenge: a new one every Monday 00:00 UTC. [board, how much to add to the record this browser had when the week began, lowest start]
  // the server keeps the same list (WEEKS)
  const WEEK0 = 2973, WEEKS = [['skyline.worth', 2e6, 3e6], ['pop.stage', 10, 0], ['outlaws.wins', 3, 0], ['defense.kills', 300, 0], ['atlas.win', 2, 0], ['burnline.career', 6, 0], ['realms.stage', 5, 0]];
  const weekNo = (t = Date.now()) => Math.floor((t / 864e5 - 4) / 7), weekOf = k => WEEKS[((k - WEEK0) % WEEKS.length + WEEKS.length) % WEEKS.length];
  function week() {
    const k = Math.max(WEEK0, weekNo()), [b, add, low] = weekOf(k), v = (read()[b] || [0])[0], old = get('quxo-week'), w = old && old.k === k ? { ...old } : { k, base: Math.max(low, v), won: old && old.won || [] };
    if (v < w.base) w.base = Math.max(low, v); // the game was started over
    if (!w.won.includes(k) && v - w.base >= add) { w.won = [k, ...w.won].slice(0, 200); w.fresh = 1; }
    if (JSON.stringify(w) !== JSON.stringify(old)) set('quxo-week', w);
    return { k, b, g: b.split('.')[0], add, base: w.base, got: Math.max(0, Math.min(add, v - w.base)), done: w.won.includes(k), won: w.won, end: ((k + 1) * 7 + 4) * 864e5 };
  }
  // after login the badge of this week (or of last week, if it was won offline) is saved to the wallet
  async function weekSave() {
    const p = key(), w = get('quxo-week'); if (!p || !p.id || !w) return null; const now = weekNo(), k = (w.won || []).find(x => x >= now - 1 && !(w.sent || []).includes(p.id + ':' + x)); if (!k) return null;
    await sync(); const d = await call('week', { key: p.key, k }), n = get('quxo-week') || w; n.sent = [p.id + ':' + k, ...(n.sent || [])].slice(0, 9); set('quxo-week', n); return d;
  }
  try { week(); } catch {}
  window.QXRank = { week, weekOf, weekSave, WEEK0, read, stat, sync, link, check, unlink, leave, hash, call, me: key, ASC, pic: id => API + 'pic?id=' + encodeURIComponent(id) };
  if (window.RANK_PAGE) return;
  // 🏠 and 🏆 on each game's start screen: [start screen, what they sit beside (a menu, or the right / left corner), 1 = the game has its own 🏆]
  const HOMES = { burnline: ['#s_home', '#lg'], breathe: ['#title', '#lang'], frontline: ['#title', 'r'], empire: ['#menu', 'l'], rooftop: ['#title', 'r'], outlaws: ['#title', 'r'], defense: ['#title', '.lang'], realms: ['#title,.sheet', '.lang'], pop: ['#title', '.lang'], atlas: ['#home', 'r'], royale: ['#menu', '#wl', 1], skyline: ['#title', 'r'], river: 0 }; // river has its own links
  const game = window.RANK_GAME || (location.pathname.match(/^\/(\w+)\//) || [])[1], H = HOMES[game];
  if (Object.hasOwn(HOMES, game)) { const pl = get('quxo-played') || {}; pl[game] = Date.now(); set('quxo-played', pl); } // for "keep playing" on /me/
  if (H) {
    const LR = { en: 'Rankings', ko: '게임 순위', ja: 'ランキング', zh: '排行榜', es: 'Clasificación', fr: 'Classement' }, LM = { en: 'QUXO home', ko: 'QUXO 홈으로', ja: 'QUXOホームへ', zh: 'QUXO 首页', es: 'Inicio de QUXO', fr: 'Accueil QUXO' };
    const mk = (id, href, html, L) => { const b = document.createElement('a'); b.id = id; b.href = href; b.innerHTML = html; b.L = L; b.draggable = false;
      b.style.cssText = 'all:unset;box-sizing:border-box;position:fixed;left:0;top:0;z-index:60;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font:24px/1 system-ui,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji";background:#0b1026d9;box-shadow:inset 0 0 0 1.5px #ffc93cb0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;pointer-events:auto';
      for (const e of ['pointerdown', 'mousedown', 'touchstart', 'keydown', 'click']) b.addEventListener(e, v => v.stopPropagation(), { passive: true });
      b.addEventListener('focus', () => { b.style.outline = b.matches(':focus-visible') ? '3px solid #fff' : ''; }); b.addEventListener('blur', () => { b.style.outline = ''; }); return b; };
    const home = mk('qxhome', '/', '<svg viewBox="0 0 24 24" width="25" height="25" aria-hidden="true" style="display:block"><path d="M3.2 11.6 12 4l8.8 7.6" fill="none" stroke="#ffc93c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><path d="M5.8 11.4V20h4.3v-5.2h3.8V20h4.3v-8.6L12 6.3z" fill="#fff"/></svg>', LM), cup = H[2] ? null : mk('qxrank', '/ranking/#' + game, '🏆', LR), all = cup ? [cup, home] : [home];
    const seen = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
    let was = '';
    const put = () => {
      const box = document.querySelector(H[0]); if (!box || !seen(box)) return; const lang = (document.documentElement.lang || 'en').slice(0, 2);
      for (const b of all) { if (b.parentNode !== box) { box.appendChild(b); was = ''; } const n = b.L[lang] || b.L.en; if (b.title !== n) { b.title = n; b.setAttribute('aria-label', n); } }
      const c = H[1].length > 1 && box.querySelector(H[1]), cr = c && seen(c) && c.getBoundingClientRect(), br = box.getBoundingClientRect(), sig = [innerWidth, innerHeight, br.left, br.top, br.right, br.bottom, ...(cr ? [cr.left, cr.top, cr.right, cr.bottom] : []), getComputedStyle(box).transform, ...(b => [b.left, b.top])(home.getBoundingClientRect())].join(); if (sig === was) return;
      // some games turn the whole screen on a phone held upright: measure how the start screen maps to the display, then place in its own coordinates
      const mid = (x, y) => { home.style.left = x + 'px'; home.style.top = y + 'px'; const r = home.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; };
      const o = mid(0, 0), u = mid(100, 0), v = mid(0, 100), a = (u[0] - o[0]) / 100, b = (u[1] - o[1]) / 100, d = (v[0] - o[0]) / 100, e = (v[1] - o[1]) / 100, D = a * e - b * d; if (Math.abs(D) < 1e-6) return;
      const inv = (x, y) => { x -= o[0]; y -= o[1]; return [(x * e - y * d) / D + 22, (y * a - x * b) / D + 22]; }, loc = r => { const P = [inv(r.left, r.top), inv(r.right, r.bottom)]; return [Math.min(P[0][0], P[1][0]), Math.min(P[0][1], P[1][1]), Math.max(P[0][0], P[1][0]), Math.max(P[0][1], P[1][1])]; };
      const B = loc(br), V = loc({ left: 0, top: 0, right: innerWidth, bottom: innerHeight }), L0 = Math.max(B[0], V[0]), T0 = Math.max(B[1], V[1]), R0 = Math.min(B[2], V[2]), C = cr && loc(cr);
      const y = C ? Math.max(V[1] + 4, (C[1] + C[3]) / 2 - 22) : T0 + 14, x = C ? C[0] - 54 : H[1] === 'l' ? L0 + 14 : R0 - 58, step = H[1] === 'l' ? 52 : -52;
      all.forEach((q, k) => { q.style.left = x + step * k + 'px'; q.style.top = y + 'px'; });
      if (game === 'defense' && R0 - L0 < 385) { home.style.left = L0 + 12 + 'px'; home.style.top = y + 54 + 'px'; } // small phones: the rank badge fills the top left
      was = [innerWidth, innerHeight, br.left, br.top, br.right, br.bottom, ...(cr ? [cr.left, cr.top, cr.right, cr.bottom] : []), getComputedStyle(box).transform, ...(b => [b.left, b.top])(home.getBoundingClientRect())].join();
    };
    setInterval(put, 500); addEventListener('resize', put); put();
  }
  // inside a game: look for a new best every 20 s
  const note = d => {
    const top = (d.recs || []).filter(r => d.up.includes(r.b) && r.r <= 100).sort((a, b) => a.r - b.r)[0]; if (!top) return;
    const e = document.createElement('div'); e.textContent = '🏆 #' + top.r;
    e.style.cssText = 'position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);z-index:99999;pointer-events:none;padding:7px 16px;border-radius:20px;background:#0a1128ee;color:#ffd866;font:800 16px system-ui;box-shadow:inset 0 0 0 1px #ffc93c88';
    document.body.appendChild(e); setTimeout(() => e.remove(), 3500);
  };
  const WT = { en: 'Weekly challenge complete!', ko: '이번 주 도전 성공!', ja: '今週のチャレンジ達成！', zh: '本周挑战完成！', es: '¡Reto de la semana superado!', fr: 'Défi de la semaine réussi !' };
  let wsent = 0;
  setInterval(() => { if (document.hidden) return; try { week(); } catch { return; }
    const w = get('quxo-week'); if (w && w.fresh) { delete w.fresh; set('quxo-week', w);
      const e = document.createElement('div'); e.textContent = '🏅 ' + (WT[(document.documentElement.lang || 'en').slice(0, 2)] || WT.en); e.setAttribute('role', 'status');
      e.style.cssText = 'position:fixed;left:50%;top:calc(12px + env(safe-area-inset-top));transform:translateX(-50%);z-index:99999;pointer-events:none;padding:11px 20px;border-radius:24px;background:#ffc93c;color:#1a1200;font:800 17px system-ui;white-space:nowrap;box-shadow:0 6px 30px #000a'; document.body.appendChild(e); setTimeout(() => e.remove(), 6000); }
    if (w && Date.now() - wsent > 6e4) { wsent = Date.now(); weekSave().catch(() => {}); } }, 5000);
  let wait = 0;
  const tick = () => { if (document.hidden || wait-- > 0) return; sync().then(d => d && note(d)).catch(() => { wait = 15; }); };
  setTimeout(tick, 6000); setInterval(tick, 20000);
})();

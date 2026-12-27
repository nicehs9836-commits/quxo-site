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
  const keep = d => { const p = key(true); if ((p.id || 0) !== (d.id || 0)) set(SK, null); set(PK, d.id ? { key: p.key, id: d.id, name: d.name } : { key: p.key }); return d.id ? d : null; };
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
  window.QXRank = { read, stat, sync, link, check, unlink, leave, hash, call, me: key, ASC };
  if (window.RANK_PAGE) return;
  // 🏆 on each game's start screen: [game, start screen, language menu it sits beside (or a corner)]
  const HOMES = { burnline: ['#s_home', '#lg'], breathe: ['#title', '#lang'], frontline: ['#title', 'r'], empire: ['#menu', 'l'], rooftop: ['#title', 'r'], outlaws: ['#title', 'r'], defense: ['#title', '.lang'], realms: ['#title,.sheet', '.lang'], pop: ['#title', '.lang'], atlas: ['#home', 'r'] };
  const game = window.RANK_GAME || (location.pathname.match(/^\/(\w+)\//) || [])[1], H = HOMES[game];
  if (H) {
    const LB = { en: 'Rankings', ko: '게임 순위', ja: 'ランキング', zh: '排行榜', es: 'Clasificación', fr: 'Classement' }, b = document.createElement('button');
    b.type = 'button'; b.textContent = '🏆'; b.id = 'qxrank';
    b.style.cssText = 'all:unset;box-sizing:border-box;position:fixed;z-index:60;width:44px;height:44px;border-radius:14px;display:grid;place-items:center;font:24px/1 system-ui,"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji";background:#0b1026d9;box-shadow:inset 0 0 0 1.5px #ffc93cb0;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;pointer-events:auto';
    for (const e of ['pointerdown', 'mousedown', 'touchstart', 'keydown']) b.addEventListener(e, v => v.stopPropagation(), { passive: true });
    b.addEventListener('focus', () => { b.style.outline = b.matches(':focus-visible') ? '3px solid #fff' : ''; }); b.addEventListener('blur', () => { b.style.outline = ''; });
    b.onclick = e => { e.stopPropagation(); location.href = '/ranking/#' + game; };
    const seen = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(e).visibility !== 'hidden'; };
    const put = () => {
      const box = document.querySelector(H[0]); if (!box || !seen(box)) return; if (b.parentNode !== box) box.appendChild(b);
      const n = LB[(document.documentElement.lang || 'en').slice(0, 2)] || LB.en; if (b.title !== n) { b.title = n; b.setAttribute('aria-label', n); }
      const c = H[1].length > 1 && box.querySelector(H[1]), r = c && c.getBoundingClientRect(), w = box.getBoundingClientRect(), R = Math.min(innerWidth, w.right), x = r ? r.left - 54 : H[1] === 'l' ? Math.max(0, w.left) + 14 : R - 58, y = r ? Math.max(4, r.top + r.height / 2 - 22) : Math.max(0, w.top) + 14;
      const p = b.getBoundingClientRect(), dx = x - p.left, dy = y - p.top; if (Math.abs(dx) > 1 || Math.abs(dy) > 1) { b.style.left = (parseFloat(b.style.left) || 0) + dx + 'px'; b.style.top = (parseFloat(b.style.top) || 0) + dy + 'px'; }
    };
    b.style.left = b.style.top = '0px'; setInterval(put, 500); addEventListener('resize', put); put();
  }
  // inside a game: look for a new best every 20 s
  const note = d => {
    const top = (d.recs || []).filter(r => d.up.includes(r.b) && r.r <= 100).sort((a, b) => a.r - b.r)[0]; if (!top) return;
    const e = document.createElement('div'); e.textContent = '🏆 #' + top.r;
    e.style.cssText = 'position:fixed;left:50%;top:calc(10px + env(safe-area-inset-top));transform:translateX(-50%);z-index:99999;pointer-events:none;padding:7px 16px;border-radius:20px;background:#0a1128ee;color:#ffd866;font:800 16px system-ui;box-shadow:inset 0 0 0 1px #ffc93c88';
    document.body.appendChild(e); setTimeout(() => e.remove(), 3500);
  };
  let wait = 0;
  const tick = () => { if (document.hidden || wait-- > 0) return; sync().then(d => d && note(d)).catch(() => { wait = 15; }); };
  setTimeout(tick, 6000); setInterval(tick, 20000);
})();

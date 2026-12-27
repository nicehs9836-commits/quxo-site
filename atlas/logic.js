'use strict';
/* GRAND ATLAS rules and computer players. No drawing here, so whole games can be simulated */
const AT = (() => {
  const buf = new Uint32Array(256); let bi = 256; const u32 = () => { if (bi > 255) { crypto.getRandomValues(buf); bi = 0; } return buf[bi++]; };
  const rnd = n => { const lim = 4294967296 - 4294967296 % n; let x; do x = u32(); while (x >= lim); return x % n; };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // 8 regions of 3 countries, cheap to expensive
  const REG = [['vietnam', 'thailand', 'indonesia'], ['kenya', 'egypt', 'south_africa'], ['peru', 'mexico', 'brazil'], ['india', 'turkey', 'uae'], ['greece', 'spain', 'italy'], ['germany', 'france', 'united_kingdom'], ['australia', 'canada', 'usa'], ['china', 'japan', 'korea']];
  const PRICE = [[600, 600, 800], [1000, 1000, 1200], [1400, 1400, 1600], [1800, 1800, 2000], [2200, 2200, 2400], [2600, 2600, 2800], [3000, 3000, 3200], [3500, 3700, 4000]];
  const COL = ['#1f9d76', '#d9812a', '#c2477f', '#c9a227', '#3d8fd1', '#6b59c9', '#c8442f', '#1f56a8'];
  const CELLS = []; { const mid = [['ev', 'tax'], ['ev', 'ev'], ['ev', 'ev'], ['ev', 'tax2']], cor = ['start', 'island', 'fest', 'travel'], air = ['air0', 'air1', 'air2', 'air3']; for (let s = 0; s < 4; s++) { const A = REG[s * 2].map((id, k) => ({ t: 'land', id, r: s * 2, p: PRICE[s * 2][k] })), B = REG[s * 2 + 1].map((id, k) => ({ t: 'land', id, r: s * 2 + 1, p: PRICE[s * 2 + 1][k] })); const x = k => ({ t: mid[s][k].replace('2', ''), id: mid[s][k] }); CELLS.push({ t: cor[s], id: cor[s] }, A[0], x(0), A[1], A[2], { t: 'air', id: air[s], p: 2000 }, B[0], x(1), B[1], B[2]); } }
  const LAND = CELLS.map((c, i) => i).filter(i => CELLS[i].t === 'land'), AIR = [5, 15, 25, 35], groupOf = i => LAND.filter(j => CELLS[j].r === CELLS[i].r);
  const START = 15000, PAY = 2000, OUT = 500, FEE = 500, MUL = [.10, .45, 1.15, 2.3, 4.0]; // rent as a share of the price, by building level
  const build = i => Math.round(CELLS[i].p * .5 / 100) * 100, r100 = x => Math.round(x / 10) * 10;
  // event cards: [kind, value]
  const DECK = [['cash', 1500], ['cash', 1000], ['cash', 800], ['cash', 500], ['cash', -600], ['cash', -1000], ['cash', -400], ['each', 300], ['each', -200], ['goto', 0], ['goto', 20], ['goto', 30], ['island'], ['free'], ['free'], ['move', -3], ['move', 5], ['repair', 250], ['air'], ['discount'], ['bonus'], ['storm']];
  const DIFF = [{ keep: 1500, greed: 1.05, bid: .95, trade: 1.25 }, { keep: 2600, greed: .9, bid: .85, trade: 1.4 }, { keep: 600, greed: 1.3, bid: 1.15, trade: 1.1 }];
  function create(o = {}) { return { v: 1, id: Date.now(), round: 1, max: o.max || 60, turn: 0, order: shuffle([0, 1, 2, 3].slice(0, o.n || 4)), pl: Array.from({ length: o.n || 4 }, (_, i) => ({ i, ai: i ? (i - 1) % 3 : -1, cash: START, pos: 0, jail: 0, out: 0, free: 0, trip: 0, off: 0, st: { rent: 0, got: 0, laps: 0 } })), own: {}, lvl: {}, fest: -1, storm: {}, deck: shuffle(DECK.map((_, i) => i)), done: 0 }; }
  const mine = (S, p) => Object.keys(S.own).map(Number).filter(i => S.own[i] === p), full = (S, i) => { const o = S.own[i]; return o !== undefined && CELLS[i].t === 'land' && groupOf(i).every(j => S.own[j] === o); };
  const rent = (S, i) => { const o = S.own[i], c = CELLS[i]; if (o === undefined) return 0; if (c.t === 'air') return 500 * 2 ** (AIR.filter(j => S.own[j] === o).length - 1); if (S.storm[i]) return 0; let v = c.p * MUL[S.lvl[i] || 0]; if (full(S, i)) v *= (S.lvl[i] || 0) ? 1.25 : 2; if (S.fest === i) v *= 2; v *= 1 + Math.min(1, Math.max(0, S.round - 15) * .012); return r100(v); };
  const value = (S, i) => CELLS[i].p + (S.lvl[i] || 0) * (CELLS[i].t === 'land' ? build(i) : 0), sellPrice = (S, i) => r100(value(S, i) * .6), worth = (S, p) => S.pl[p].cash + mine(S, p).reduce((a, i) => a + value(S, i), 0), liquid = (S, p) => S.pl[p].cash + mine(S, p).reduce((a, i) => a + sellPrice(S, i), 0);
  const live = S => S.pl.filter(p => !p.out);
  // ---- how much a computer player wants a place ----
  const want = (S, p, i) => { const c = CELLS[i], d = DIFF[S.pl[p].ai] || DIFF[0]; if (c.t === 'air') { const n = AIR.filter(j => S.own[j] === p).length; return c.p * (.9 + n * .22) * d.greed; } const g = groupOf(i).filter(j => j !== i), a = g.filter(j => S.own[j] === p).length, foe = g.some((j, k) => S.own[j] !== undefined && S.own[j] !== p), block = g.length === 2 && S.own[g[0]] !== undefined && S.own[g[0]] === S.own[g[1]] && S.own[g[0]] !== p; return value(S, i) * (1 + a * .4 + (block ? .5 : 0) - (foe && !block ? .08 : 0)) * d.greed; };
  const danger = (S, p) => { let m = 0; for (let k = 2; k <= 12; k++) { const i = (S.pl[p].pos + k) % 40; if (S.own[i] !== undefined && S.own[i] !== p) m = Math.max(m, rent(S, i)); } return m; };
  const spare = (S, p) => { const d = DIFF[S.pl[p].ai] || DIFF[0]; return S.pl[p].cash - Math.max(d.keep, Math.min(danger(S, p) * .55, 6000)); };
  const AI = {
    buy: (S, p, i) => S.pl[p].cash >= CELLS[i].p && want(S, p, i) >= CELLS[i].p * .9 && S.pl[p].cash - CELLS[i].p >= (want(S, p, i) > CELLS[i].p * 1.35 ? 0 : (DIFF[S.pl[p].ai] || DIFF[0]).keep * .5),
    build: (S, p, i) => spare(S, p) >= build(i),
    menu: (S, p) => { const o = mine(S, p).filter(i => CELLS[i].t === 'land' && full(S, i) && (S.lvl[i] || 0) < 4 && spare(S, p) >= build(i)).sort((a, b) => (S.lvl[a] || 0) - (S.lvl[b] || 0) || CELLS[b].p - CELLS[a].p); return o.length ? o[0] : null; },
    bid: (S, p, i, cur) => { const lim = Math.min(S.pl[p].cash - 300, want(S, p, i) * (DIFF[S.pl[p].ai] || DIFF[0]).bid), nx = cur + (cur < 1000 ? 100 : 200); return nx <= lim ? nx : 0; },
    island: (S, p) => { const P = S.pl[p]; if (S.round > 25 && danger(S, p) > P.cash * .4) return 'stay'; return P.free ? 'free' : P.cash > 2500 ? 'pay' : 'roll'; },
    travel: (S, p) => { let b = 0, bv = PAY * .9; CELLS.forEach((c, i) => { if (i === 30) return; let v = -1e9; if (c.p && S.own[i] === undefined && S.pl[p].cash >= c.p) v = want(S, p, i) - c.p * .55; else if (S.own[i] === p && c.t === 'land' && (S.lvl[i] || 0) < 4 && S.pl[p].cash > build(i) + 500) v = c.p * (.55 + (full(S, i) ? .5 : 0)); else if (c.t === 'start') v = PAY * .9; if (v > bv) { bv = v; b = i; } }); return b; },
    fest: (S, p) => mine(S, p).filter(i => CELLS[i].t === 'land').sort((a, b) => CELLS[b].p * MUL[S.lvl[b] || 0] - CELLS[a].p * MUL[S.lvl[a] || 0])[0] ?? -1,
    sell: (S, p) => mine(S, p).sort((a, b) => (full(S, a) - full(S, b)) || (S.lvl[a] || 0) - (S.lvl[b] || 0) || CELLS[a].p - CELLS[b].p)[0],
    // fair value of a trade for player p: gets land g and cash, gives land h
    fair: (S, p, get, give, cash) => { const v = a => a.reduce((s, i) => { const g = CELLS[i].t === 'land' ? groupOf(i).filter(j => j !== i) : [], k = g.filter(j => S.own[j] === p || get.includes(j)).length; return s + value(S, i) * (1 + k * .45); }, 0); let x = v(get) + cash - v(give); for (const i of give) if (CELLS[i].t === 'land') { const o = groupOf(i).filter(j => j !== i), q = S.own[o[0]]; if (o.every(j => S.own[j] === q) && q !== undefined && q !== p) x -= CELLS[i].p * 1.6; } return x; },
    accept: (S, p, t) => AI.fair(S, p, t.give, t.get, t.cash) > value(S, t.get[0] ?? t.give[0]) * ((DIFF[S.pl[p].ai] || DIFF[0]).trade - 1), // t is written from the offering side
    offer: (S, p) => { const P = S.pl[p]; for (const i of shuffle(LAND.slice())) { const o = S.own[i]; if (o === undefined || o === p || S.lvl[i]) continue; const g = groupOf(i).filter(j => j !== i); if (!g.every(j => S.own[j] === p)) continue; const cash = Math.round(CELLS[i].p * 1.9 / 100) * 100, sw = mine(S, p).filter(j => CELLS[j].t === 'land' && !S.lvl[j] && !g.includes(j) && !full(S, j) && groupOf(j).some(k => k !== j && S.own[k] === o)); if (sw.length && P.cash > 1500) { const c2 = Math.max(0, Math.round((CELLS[i].p * 1.5 - CELLS[sw[0]].p) / 100) * 100); if (P.cash > c2 + 800) return { from: p, to: o, get: [i], give: [sw[0]], cash: c2 }; } if (P.cash > cash + 1000) return { from: p, to: o, get: [i], give: [], cash }; } return null; }
  };
  /* one game. ui.ev(kind, data) draws, ui.ask(kind, player, data) returns a human choice */
  async function play(S, ui) {
    const ev = ui.ev || (async () => {}), ask = async (k, p, d) => S.pl[p].ai < 0 && ui.ask ? ui.ask(k, p, d) : AIask(k, p, d);
    const AIask = (k, p, d) => ({ buy: () => AI.buy(S, p, d.i), build: () => AI.build(S, p, d.i), menu: () => { const i = AI.menu(S, p); return i === null ? null : { build: i }; }, bid: () => AI.bid(S, p, d.i, d.cur), island: () => AI.island(S, p), travel: () => AI.travel(S, p), fest: () => AI.fest(S, p), sell: () => AI.sell(S, p), trade: () => AI.accept(S, p, d) }[k] || (() => null))();
    const money = async (p, n, why, to) => { S.pl[p].cash += n; if (to !== undefined) S.pl[to].cash -= n; await ev('money', { p, n, why, to }); };
    const give = (i, p) => { if (p === undefined) { delete S.own[i]; delete S.lvl[i]; if (S.fest === i) S.fest = -1; } else S.own[i] = p; };
    async function pay(p, n, why, to) { const P = S.pl[p]; if (n <= 0) return true;
      while (P.cash < n && mine(S, p).length && liquid(S, p) >= n) { const i = await ask('sell', p, { need: n - P.cash }); const j = S.own[i] === p ? i : AI.sell(S, p), v = sellPrice(S, j); give(j); P.cash += v; await ev('sold', { p, i: j, v }); }
      if (P.cash >= n) { P.st.rent += to === undefined ? 0 : n; P.cash -= n; if (to !== undefined) { S.pl[to].cash += n; S.pl[to].st.got += n; } await ev('pay', { p, n, why, to }); return true; }
      const all = mine(S, p); if (to !== undefined) { S.pl[to].cash += P.cash; S.pl[to].st.got += P.cash; } P.cash = 0; P.out = S.round || 1; all.forEach(i => { if (to !== undefined) S.own[i] = to; else give(i); }); await ev('bankrupt', { p, to, lands: all }); return false; }
    async function auction(i, no) { let cur = 0, top = -1; const ring = S.order.filter(p => !S.pl[p].out); let act = new Set(ring), k = 0, idle = 0; await ev('auction', { i }); while (act.size > (top < 0 ? 0 : 1) && idle < 40) { const p = ring[k++ % ring.length]; idle++; if (!act.has(p) || p === top) continue; const b = await ask('bid', p, { i, cur, top }); if (b && b > cur && b <= S.pl[p].cash) { cur = b; top = p; await ev('bid', { p, i, b }); } else { act.delete(p); await ev('pass', { p, i }); } } if (top >= 0) { S.pl[top].cash -= cur; S.own[i] = top; } await ev('auctionEnd', { i, p: top, b: cur }); }
    async function walk(p, n) { const P = S.pl[p], from = P.pos, to = ((from + n) % 40 + 40) % 40; const lap = n > 0 && from + n >= 40; P.pos = to; await ev('walk', { p, from, n, to }); if (lap) { P.st.laps++; await money(p, PAY, 'start'); } }
    async function jump(p, i, lap) { const P = S.pl[p], from = P.pos; P.pos = i; await ev('fly', { p, from, to: i }); if (lap && i < from) { P.st.laps++; await money(p, PAY, 'start'); } }
    async function toIsland(p) { S.pl[p].pos = 10; S.pl[p].jail = 1; await ev('island', { p }); }
    async function event(p) { if (!S.deck.length) S.deck = shuffle(DECK.map((_, i) => i)); const k = S.deck.pop(), [t, v] = DECK[k], P = S.pl[p]; await ev('card', { p, k, t, v });
      if (t === 'cash') return v > 0 ? (await money(p, v, 'card'), true) : pay(p, -v, 'card'); if (t === 'each') { for (const q of live(S)) if (q.i !== p) { if (v > 0) { const a = Math.min(v, q.cash); if (a) await money(p, a, 'card', q.i); } else if (!await pay(p, -v, 'card', q.i)) return false; } return true; }
      if (t === 'goto') { await jump(p, v, true); return land(p); } if (t === 'island') { await toIsland(p); return true; } if (t === 'free') { P.free++; return true; } if (t === 'move') { await walk(p, v); return land(p); }
      if (t === 'repair') { const n = mine(S, p).reduce((a, i) => a + (S.lvl[i] || 0), 0) * v; return n ? pay(p, n, 'repair') : true; } if (t === 'air') { const i = AIR.find(j => j > P.pos) ?? 5; await jump(p, i, true); return land(p); } if (t === 'discount') { P.off = 1; return true; }
      if (t === 'bonus') { const n = mine(S, p).filter(i => CELLS[i].t === 'land').length * 200; if (n) await money(p, n, 'card'); return true; } if (t === 'storm') { const c = Object.keys(S.own).map(Number).filter(i => S.lvl[i] && !S.storm[i]); if (c.length) { const i = c[rnd(c.length)]; S.storm[i] = S.round + 3; await ev('storm', { i }); } return true; } return true; }
    async function land(p) { const P = S.pl[p], i = P.pos, c = CELLS[i]; await ev('land', { p, i });
      if (c.p) { const o = S.own[i]; if (o === undefined) { const cost = P.off ? r100(c.p * .5) : c.p; if (P.cash >= cost && await ask('buy', p, { i, cost })) { P.cash -= cost; P.off = 0; S.own[i] = p; await ev('buy', { p, i, cost }); } else await auction(i); return true; }
        if (o === p) { if (c.t === 'land' && (S.lvl[i] || 0) < 4 && P.cash >= build(i) && await ask('build', p, { i })) await raise(p, i); return true; }
        if (S.pl[o].jail && S.pl[o].jail > 0 && S.round < 0) return true; return pay(p, rent(S, i), 'rent', o); }
      if (c.t === 'ev') return event(p); if (c.t === 'tax') return pay(p, Math.max(500, r100(Math.min(worth(S, p) * (i > 20 ? .06 : .04), 4000))), 'tax'); if (c.t === 'island') { await toIsland(p); return true; }
      if (c.t === 'fest') { const f = await ask('fest', p, {}); if (f >= 0 && S.own[f] === p) { S.fest = f; await ev('fest', { p, i: f }); } return true; } if (c.t === 'travel') { P.trip = 1; await ev('trip', { p }); return true; } return true; }
    async function raise(p, i) { const c = build(i); if (S.pl[p].cash < c || (S.lvl[i] || 0) > 3) return; S.pl[p].cash -= c; S.lvl[i] = (S.lvl[i] || 0) + 1; await ev('build', { p, i, l: S.lvl[i], cost: c }); }
    async function trade(t) { const a = S.pl[t.from], b = S.pl[t.to]; if (t.cash > 0 && a.cash < t.cash || t.cash < 0 && b.cash < -t.cash || t.get.some(i => S.own[i] !== t.to || S.lvl[i]) || t.give.some(i => S.own[i] !== t.from || S.lvl[i])) return false; a.cash -= t.cash; b.cash += t.cash; t.get.forEach(i => S.own[i] = t.from); t.give.forEach(i => S.own[i] = t.to); await ev('trade', t); return true; }
    while (!S.done) {
      const p = S.order[S.turn], P = S.pl[p];
      if (!P.out) { for (const i in S.storm) if (S.storm[i] <= S.round) delete S.storm[i]; await ev('turn', { p }); if (ui.save) ui.save(S); let dbl = 0, again = true, built = 0;
        // before the dice: build in a full region, or trade
        for (let g = 0; g < 12; g++) { const m = await ask('menu', p, { built }); if (!m) break; if (m.build !== undefined && !built && S.own[m.build] === p && full(S, m.build)) { await raise(p, m.build); built = 1; if (P.ai >= 0) break; } else if (m.trade) { const t = m.trade; t.from = p; const ok = await ask('trade', t.to, t); if (ok) await trade(t); await ev('traded', { t, ok }); } }
        if (P.ai >= 0 && S.round > 4 && rnd(3) === 0) { const t = AI.offer(S, p); if (t && !(S.last && S.last[p + '_' + t.get[0]] > S.round - 8)) { (S.last = S.last || {})[p + '_' + t.get[0]] = S.round; const ok = await ask('trade', t.to, t); const did = ok && await trade(t); await ev('traded', { t, ok: did }); } }
        while (again && !P.out) { again = false;
          if (P.trip) { P.trip = 0; const i = await ask('travel', p, {}); if (i >= 0 && i < 40 && i !== 30 && P.cash >= FEE) { await pay(p, FEE, 'travel'); await jump(p, i, true); await land(p); break; } }
          let paid = false; if (P.jail) { const c = await ask('island', p, {}); if (c === 'free' && P.free) { P.free--; P.jail = 0; await ev('leave', { p, c }); } else if (c === 'pay' && P.cash >= OUT) { await pay(p, OUT, 'island'); P.jail = 0; await ev('leave', { p, c }); } paid = !P.jail; }
          if (P.ai < 0 && ui.roll) await ui.roll(p); const d = [rnd(6) + 1, rnd(6) + 1]; await ev('dice', { p, d }); const same = d[0] === d[1];
          if (P.jail) { if (same) { P.jail = 0; await ev('leave', { p, c: 'double' }); } else if (++P.jail > 3) { P.jail = 0; await ev('leave', { p, c: 'time' }); } else { await ev('stay', { p }); break; } } else if (same && !paid) { if (++dbl === 3) { await ev('three', { p }); await toIsland(p); break; } again = true; }
          await walk(p, d[0] + d[1]); if (!await land(p)) break; if (P.jail || P.trip) again = false; }
      }
      const L = live(S); if (L.length < 2 || P.out && P.ai < 0 && !S.watch) { S.done = 1; break; }
      if (++S.turn >= S.order.length) { S.turn = 0; S.round++; if (S.round > S.max) { S.round = S.max; S.done = 1; break; } await ev('round', { r: S.round }); } }
    const rank = S.pl.map(p => ({ p: p.i, w: p.out ? -1e9 + p.out : worth(S, p.i) })).sort((a, b) => b.w - a.w); S.rank = rank.map(x => x.p); await ev('end', { rank }); if (ui.save) ui.save(S); return S;
  }
  return { rnd, shuffle, REG, COL, CELLS, LAND, AIR, DECK, MUL, START, PAY, OUT, FEE, groupOf, build, create, mine, full, rent, value, sellPrice, worth, liquid, live, want, AI, play };
})();
if (typeof module !== 'undefined') module.exports = AT;

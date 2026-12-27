'use strict';
/* rules only: no drawing here, so the odds can be checked by simulation */
const LG = (() => {
  // fair random numbers from the browser's crypto generator
  const buf = new Uint32Array(1024); let bi = 1024;
  const u32 = () => { if (bi >= 1024) { crypto.getRandomValues(buf); bi = 0; } return buf[bi++]; };
  const rnd = n => { const lim = 4294967296 - 4294967296 % n; let x; do x = u32(); while (x >= lim); return x % n; };
  const shuffle = a => { for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const deck = (n = 1) => { const d = []; for (let k = 0; k < n; k++) for (let i = 0; i < 52; i++) d.push(i); return shuffle(d); };
  const rank = c => c % 13, suit = c => c / 13 | 0; // rank 0=2 … 8=10, 9=J, 10=Q, 11=K, 12=A

  // ---- blackjack: 6 decks shuffled every round, dealer stands on all 17s, blackjack pays 3 to 2 ----
  const bjv = c => { const r = rank(c); return r === 12 ? 11 : r >= 8 ? 10 : r + 2; };
  const bjs = h => { let s = 0, a = 0; for (const c of h) { const v = bjv(c); s += v; if (v === 11) a++; } while (s > 21 && a) { s -= 10; a--; } return { s, soft: a > 0 }; };
  const isBJ = h => h.length === 2 && bjs(h).s === 21;
  class Blackjack {
    constructor(bet) { this.d = deck(6); this.dealer = [this.d.pop(), this.d.pop()]; this.hands = [{ c: [this.d.pop(), this.d.pop()], bet, done: false }]; this.i = 0; this.split = false; this.pbj = isBJ(this.hands[0].c); this.dbj = isBJ(this.dealer); this.over = this.pbj || this.dbj; if (this.over) this.hands[0].done = true; }
    get h() { return this.hands[this.i]; }
    can() { const h = this.h; if (this.over || !h || h.done) return {}; return { hit: 1, stand: 1, double: h.c.length === 2 && !h.aces, split: !this.split && h.c.length === 2 && bjv(h.c[0]) === bjv(h.c[1]) }; }
    next() { while (this.i < this.hands.length && this.hands[this.i].done) this.i++; if (this.i >= this.hands.length) this.over = true; }
    hit() { const h = this.h, c = this.d.pop(); h.c.push(c); if (bjs(h.c).s >= 21) h.done = true; return c; }
    double() { const h = this.h; h.bet *= 2; const c = this.d.pop(); h.c.push(c); h.done = true; return c; }
    stand() { this.h.done = true; }
    doSplit() { const h = this.h, c = h.c.pop(), ac = rank(c) === 12; this.split = true; const n = { c: [c], bet: h.bet, done: false }; this.hands.push(n); h.c.push(this.d.pop()); n.c.push(this.d.pop()); for (const x of [h, n]) { x.aces = ac; if (ac || bjs(x.c).s === 21) x.done = true; } }
    play() { const out = []; if (!this.pbj && !this.dbj && this.hands.some(h => bjs(h.c).s <= 21)) while (bjs(this.dealer).s < 17) { const c = this.d.pop(); this.dealer.push(c); out.push(c); } return out; }
    settle() { const D = bjs(this.dealer).s; return this.hands.map(h => { const s = bjs(h.c).s; if (this.pbj || this.dbj) return this.pbj && this.dbj ? { r: 'push', pay: h.bet } : this.pbj ? { r: 'bj', pay: Math.floor(h.bet * 2.5) } : { r: 'lose', pay: 0 }; if (s > 21) return { r: 'bust', pay: 0 }; if (D > 21 || s > D) return { r: 'win', pay: h.bet * 2 }; return s === D ? { r: 'push', pay: h.bet } : { r: 'lose', pay: 0 }; }); }
  }

  // ---- roulette: one zero ----
  const WHEEL = [0, 32, 15, 19, 4, 21, 2, 25, 17, 34, 6, 27, 13, 36, 11, 30, 8, 23, 10, 5, 24, 16, 33, 1, 20, 14, 31, 9, 22, 18, 29, 7, 28, 12, 35, 3, 26];
  const RED = new Set([1, 3, 5, 7, 9, 12, 14, 16, 18, 19, 21, 23, 25, 27, 30, 32, 34, 36]);
  const rlHit = (k, n) => k[0] === 'n' ? +k.slice(1) === n : n > 0 && ({ red: RED.has(n), black: !RED.has(n), odd: n % 2 === 1, even: n % 2 === 0, low: n < 19, high: n > 18, d1: n < 13, d2: n > 12 && n < 25, d3: n > 24, c1: n % 3 === 1, c2: n % 3 === 2, c3: n % 3 === 0 })[k];
  const rlPay = k => k[0] === 'n' ? 36 : k[0] === 'd' || k[0] === 'c' ? 3 : 2;
  const roulette = bets => { const n = WHEEL[rnd(37)]; let pay = 0; const hit = []; for (const k in bets) if (rlHit(k, n)) { pay += bets[k] * rlPay(k); hit.push(k); } return { n, pay, hit }; };

  // ---- slots: 5 reels, 3 rows, 10 lines ----
  // W wild, S scatter, 7 seven, Q coin, D diamond, B bell, T star, C clover, H cherry
  const STRIPS = ['HCQTHBCSHDTCH7BCHTQHCDTHBCHT', 'CHTWBHCDTHSCQHTBC7HTCDHWTBCQ', 'THCBWTHQCHSTDCHB7TCHQTWHCBDT', 'HTCDHBWTCHQTSHCB7HTCDBHTCWHQ', 'CTHBCDHTQCHTS7HCBTHDCTQHBCHT'].map(s => [...s]);
  const PAYS = { 7: [80, 350, 2000], Q: [30, 110, 450], D: [25, 75, 250], B: [16, 45, 140], T: [8, 25, 75], C: [5, 16, 50], H: [4, 12, 40], W: [80, 350, 2000] };
  const LINES = [[1, 1, 1, 1, 1], [0, 0, 0, 0, 0], [2, 2, 2, 2, 2], [0, 1, 2, 1, 0], [2, 1, 0, 1, 2], [0, 0, 1, 2, 2], [2, 2, 1, 0, 0], [1, 0, 1, 2, 1], [1, 2, 1, 0, 1], [0, 1, 1, 1, 0]];
  const FREE = 8, FMUL = 2, SPAY = { 3: 2, 4: 10, 5: 50 };
  const lineWin = syms => { let s = null, n = 0; for (const x of syms) { if (x === 'S') break; if (x === 'W') { n++; continue; } if (s === null) s = x; if (x !== s) break; n++; } let w = 0; while (w < 5 && syms[w] === 'W') w++; const a = s && n >= 3 ? PAYS[s][n - 3] : 0, b = w >= 3 ? PAYS.W[w - 3] : 0; return b > a ? { pay: b, n: w, s: 'W' } : { pay: a, n, s: s || 'W' }; };
  const evalSlots = (stops, line) => { const g = STRIPS.map((s, i) => [0, 1, 2].map(r => s[(stops[i] + r) % s.length])); let pay = 0; const wins = []; LINES.forEach((L, k) => { const w = lineWin(L.map((r, i) => g[i][r])); if (w.pay) { pay += w.pay * line; wins.push({ k, n: w.n, s: w.s, pay: w.pay * line }); } }); const sc = g.flat().filter(x => x === 'S').length; if (sc >= 3) pay += SPAY[sc] * line * 10; return { g, stops, pay, wins, sc, free: sc >= 3 ? FREE : 0 }; };
  const spin = line => evalSlots(STRIPS.map(s => rnd(s.length)), line);
  const slotRTP = () => { const P = STRIPS.map(s => { const o = {}; for (const x of s) o[x] = (o[x] || 0) + 1 / s.length; return o; }); let e = 0; const rec = (i, a, p) => { if (i === 5) { e += p * lineWin(a).pay; return; } for (const x in P[i]) rec(i + 1, [...a, x], p * P[i][x]); }; rec(0, [], 1); let d = [1, 0, 0, 0, 0, 0]; for (const s of STRIPS) { const q = 3 * s.filter(x => x === 'S').length / s.length; d = d.map((v, k) => v * (1 - q) + (k ? d[k - 1] * q : 0)); } const sp = [3, 4, 5].reduce((a, k) => a + d[k] * SPAY[k], 0), f = d[3] + d[4] + d[5], base = e + sp; return { line: e, scatter: sp, freeChance: f, rtp: base * (1 + f * FREE * FMUL) }; };

  // ---- poker: texas hold'em, everyone starts each hand with the same stack, so there are never side pots ----
  const best = cs => { // 5-7 cards → comparable number
    const cnt = new Array(13).fill(0), su = [0, 0, 0, 0]; let mask = 0; const sm = [0, 0, 0, 0]; for (const c of cs) { const r = rank(c), s = suit(c); cnt[r]++; su[s]++; mask |= 1 << r; sm[s] |= 1 << r; }
    const str = m => { for (let h = 12; h >= 4; h--) if ((m >> (h - 4) & 31) === 31) return h; return (m & 0x100F) === 0x100F ? 3 : -1; };
    const val = (t, a) => { let v = t; for (let i = 0; i < 5; i++) v = v * 13 + (a[i] || 0); return v; };
    const hi = (m, n, ex = []) => { const o = []; for (let r = 12; r >= 0 && o.length < n; r--) if (m >> r & 1 && !ex.includes(r)) o.push(r); return o; };
    const f = su.findIndex(n => n >= 5); if (f >= 0) { const s = str(sm[f]); if (s >= 0) return val(s === 12 ? 9 : 8, [s]); }
    const q = [], tr = [], pr = []; for (let r = 12; r >= 0; r--) { if (cnt[r] === 4) q.push(r); else if (cnt[r] === 3) tr.push(r); else if (cnt[r] === 2) pr.push(r); }
    if (q.length) return val(7, [q[0], ...hi(mask, 1, [q[0]])]); if (tr.length && (tr.length > 1 || pr.length)) return val(6, [tr[0], Math.max(tr[1] ?? -1, pr[0] ?? -1)]); if (f >= 0) return val(5, hi(sm[f], 5));
    const s = str(mask); if (s >= 0) return val(4, [s]); if (tr.length) return val(3, [tr[0], ...hi(mask, 2, [tr[0]])]); if (pr.length > 1) return val(2, [pr[0], pr[1], ...hi(mask, 1, [pr[0], pr[1]])]); if (pr.length) return val(1, [pr[0], ...hi(mask, 3, [pr[0]])]); return val(0, hi(mask, 5));
  };
  const cat = v => Math.floor(v / 371293);
  const equity = (hole, board, opp, n = 160) => { const used = new Set([...hole, ...board]), rest = []; for (let i = 0; i < 52; i++) if (!used.has(i)) rest.push(i); let w = 0; const need = 5 - board.length, k = need + opp * 2; for (let t = 0; t < n; t++) { for (let i = 0; i < k; i++) { const j = i + Math.floor(Math.random() * (rest.length - i)); [rest[i], rest[j]] = [rest[j], rest[i]]; } const b = [...board, ...rest.slice(0, need)], me = best([...hole, ...b]); let tie = 1, lose = false; for (let o = 0; o < opp; o++) { const v = best([rest[need + o * 2], rest[need + o * 2 + 1], ...b]); if (v > me) { lose = true; break; } if (v === me) tie++; } if (!lose) w += 1 / tie; } return w / n; };
  // each rival only looks at its own cards and the board
  const MIND = [null, { tight: .02, agg: .45, bluff: .10 }, { tight: .07, agg: .3, bluff: .04 }, { tight: -.05, agg: .6, bluff: .16 }];
  const think = (S, i) => { const m = MIND[i] || MIND[1], opp = S.fold.filter(f => !f).length - 1, call = S.cur - S.bet[i], pot = S.pot, e = equity(S.hole[i], S.board, opp), fair = 1 / (opp + 1), odds = call / (pot + call || 1), r = Math.random(), room = S.stack - S.put[i]; const to = f => Math.round((S.cur + Math.max(S.min, pot * f)) / S.unit) * S.unit;
    if (e > fair + .22 && r < m.agg + (e - fair) * .5) return { a: 'raise', to: to(e > .8 && r < .25 ? 1.2 : .6) }; if (!call) return r < m.bluff ? { a: 'raise', to: to(.5) } : { a: 'call' }; if (e < odds + .04 + m.tight + (call > room * .5 ? .08 : 0)) return { a: 'fold' }; return { a: 'call' }; };
  async function holdem({ stack, bb, button, act, ev = async () => {} }) {
    const N = 4, d = deck(), S = { stack, unit: Math.max(1, bb / 2), hole: [0, 1, 2, 3].map(() => [d.pop(), d.pop()]), board: [], put: [0, 0, 0, 0], bet: [0, 0, 0, 0], fold: [false, false, false, false], pot: 0, cur: 0, min: bb, button, street: 0 };
    const pay = (i, to) => { to = Math.min(to, S.bet[i] + stack - S.put[i]); const x = to - S.bet[i]; S.bet[i] = to; S.put[i] += x; S.pot += x; return x; }, live = () => S.fold.filter(f => !f).length, canAct = i => !S.fold[i] && S.put[i] < stack;
    await ev('deal', S); const sb = (button + 1) % N, bbp = (button + 2) % N; pay(sb, bb / 2); pay(bbp, bb); S.cur = bb; await ev('blinds', S, sb, bbp);
    for (S.street = 0; S.street < 4; S.street++) {
      if (S.street) { S.bet = [0, 0, 0, 0]; S.cur = 0; S.min = bb; const n = S.street === 1 ? 3 : 1; d.pop(); for (let k = 0; k < n; k++) S.board.push(d.pop()); await ev('board', S, n); }
      const acted = [false, false, false, false]; let i = S.street ? sb : (bbp + 1) % N;
      for (let guard = 0; guard < 200 && live() > 1; guard++, i = (i + 1) % N) {
        if (![0, 1, 2, 3].some(k => canAct(k) && (!acted[k] || S.bet[k] < S.cur))) break;
        if (!canAct(i) || acted[i] && S.bet[i] >= S.cur) continue;
        if ([0, 1, 2, 3].filter(canAct).length === 1 && S.bet[i] >= S.cur) break; // everybody else is all-in
        const a = await act(i, S); acted[i] = true; const call = S.cur - S.bet[i]; let kind = a.a, x = 0;
        if (kind === 'fold' && !call) kind = 'call';
        if (kind === 'raise') { const max = S.bet[i] + stack - S.put[i], to = Math.min(max, Math.max(a.to | 0, S.cur + S.min)); if (to <= S.cur) kind = 'call'; else { S.min = Math.max(S.min, to - S.cur); x = pay(i, to); S.cur = to; for (let k = 0; k < N; k++) if (k !== i) acted[k] = false; } }
        if (kind === 'fold') S.fold[i] = true; else if (kind === 'call') x = pay(i, S.cur);
        await ev('act', S, i, kind === 'call' && !call ? 'check' : kind === 'raise' && S.put[i] >= stack ? 'allin' : kind, x);
      }
      if (live() === 1) break;
    }
    const alive = [0, 1, 2, 3].filter(k => !S.fold[k]); let win = alive, vals = null; if (alive.length > 1) { vals = [0, 1, 2, 3].map(k => S.fold[k] ? -1 : best([...S.hole[k], ...S.board])); const m = Math.max(...vals); win = alive.filter(k => vals[k] === m); }
    const get = [0, 0, 0, 0], sh = Math.floor(S.pot / win.length); win.forEach(k => get[k] = sh); get[win[0]] += S.pot - sh * win.length; await ev('end', S, win, vals, get); return { S, win, vals, get, net: get.map((g, k) => g - S.put[k]) };
  }
  // ---- baccarat: 8 decks shuffled every round, standard third-card rules, banker pays 0.95, tie pays 9 to 1 ----
  const bcv = c => { const r = rank(c); return r === 12 ? 1 : r > 7 ? 0 : r + 2; }, bcs = h => h.reduce((a, c) => a + bcv(c), 0) % 10;
  const baccarat = () => { const d = deck(8), P = [d.pop()], B = [d.pop()]; P.push(d.pop()); B.push(d.pop()); if (bcs(P) < 8 && bcs(B) < 8) { let t = null; if (bcs(P) < 6) P.push(d.pop()), t = bcv(P[2]); const b = bcs(B); if (t === null ? b < 6 : b < 3 || b === 3 && t !== 8 || b === 4 && t > 1 && t < 8 || b === 5 && t > 3 && t < 8 || b === 6 && t > 5 && t < 8) B.push(d.pop()); } const p = bcs(P), b = bcs(B); return { P, B, p, b, w: p > b ? 'p' : b > p ? 'b' : 't' }; };
  const bcPay = (bets, w) => w === 't' ? (bets.t || 0) * 10 + (bets.p || 0) + (bets.b || 0) : w === 'p' ? (bets.p || 0) * 2 : Math.floor((bets.b || 0) * 1.95);

  // ---- video poker: jacks or better ----
  const VPAY = [0, 1, 2, 3, 4, 6, 9, 25, 50, 800]; // by hand category; the pair must be jacks or higher
  const vpCat = h => { const v = best(h), t = cat(v); return t === 1 && Math.floor(v % 371293 / 28561) < 9 ? 0 : t; };

  // ---- the two other slot machines ----
  // HOT 777: 3 reels, 5 lines, every wild in a winning line doubles it
  const HOT = { n: 3, strips: ['H7CBHDCQHWCBHDCHQCHBDC', 'C7HBCDHQCWHBCDHCQHCBDH', 'HB7CDHQCHBWCDHCQHCBDCH'].map(s => [...s]), lines: [[1, 1, 1], [0, 0, 0], [2, 2, 2], [0, 1, 2], [2, 1, 0]], pays: { 7: 140, Q: 26, B: 13, D: 7.5, C: 3.2, H: 2 },
    win(a) { let s = null, w = 0; for (const x of a) { if (x === 'W') { w++; continue; } if (s === null) s = x; else if (s !== x) return { pay: 0 }; } s = s || '7'; return { pay: this.pays[s] * 2 ** w, s, n: 3 }; },
    eval(st, line) { const g = this.strips.map((s, i) => [0, 1, 2].map(r => s[(st[i] + r) % s.length])); let pay = 0; const wins = []; this.lines.forEach((L, k) => { const w = this.win(L.map((r, i) => g[i][r])); if (w.pay) { const v = Math.round(w.pay * line); pay += v; wins.push({ k, ...w, pay: v }); } }); return { g, stops: st, pay, wins }; },
    rtp() { const P = this.strips.map(s => { const o = {}; for (const x of s) o[x] = (o[x] || 0) + 1 / s.length; return o; }); let e = 0; for (const a in P[0]) for (const b in P[1]) for (const c in P[2]) e += P[0][a] * P[1][b] * P[2][c] * this.win([a, b, c]).pay; return e; } };
  // LUCKY STAR: 5 reels, 10 lines. A star on reel 2, 3 or 4 fills that reel, counts as every symbol and gives a free respin
  const STAR = { n: 5, strips: ['HCDHBCQHCD7HCBDHCQBHCDHC', 'CHDCBHCQDHCB7HCDHBCTHDCHBCQHDC', 'HCBDHCQHDCBHTCDHC7BHCDHCHBDCHQ', 'DCHBCHDQCHBCDH7CHBCTDHCHCDBHCQ', 'CHBDCHQCHDB7CHCDHBCHQDCH'].map(s => [...s]), lines: LINES, pays: { 7: [15, 55, 360], Q: [7.5, 22, 100], B: [3.6, 11, 42], D: [2.3, 7.5, 26], C: [1.3, 3.7, 12], H: [.9, 2.8, 9] },
    win(a) { let s = null, n = 0; for (const x of a) { if (x === 'T') { n++; continue; } if (s === null) s = x; if (x !== s) break; n++; } return n > 2 ? { pay: this.pays[s || '7'][n - 3], n, s: s || '7' } : { pay: 0 }; },
    eval(st, line, ex = [0, 0, 0, 0, 0]) { const g = this.strips.map((s, i) => ex[i] ? ['T', 'T', 'T'] : [0, 1, 2].map(r => s[(st[i] + r) % s.length])), e2 = ex.slice(); let fresh = 0; g.forEach((c, i) => { if (!ex[i] && c.includes('T')) { e2[i] = 1; fresh = 1; } }); const f = g.map((c, i) => e2[i] ? ['T', 'T', 'T'] : c); let pay = 0; const wins = []; this.lines.forEach((L, k) => { const w = this.win(L.map((r, i) => f[i][r])); if (w.pay) { const v = Math.round(w.pay * line); pay += v; wins.push({ k, ...w, pay: v }); } }); return { g, stops: st, ex: e2, fresh, pay, wins }; } };
  const spinM = (m, line, ex) => m.eval(m.strips.map(s => rnd(s.length)), line, ex);

  return { bcv, bcs, baccarat, bcPay, VPAY, vpCat, HOT, STAR, spinM, rnd, shuffle, deck, rank, suit, bjv, bjs, isBJ, Blackjack, WHEEL, RED, rlHit, rlPay, roulette, STRIPS, PAYS, LINES, FREE, FMUL, SPAY, lineWin, evalSlots, spin, slotRTP, best, cat, equity, think, holdem };
})();
if (typeof module !== 'undefined') module.exports = LG;

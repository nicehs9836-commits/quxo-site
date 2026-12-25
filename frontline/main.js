'use strict';
(() => {
const $ = id => document.getElementById(id);
const SAVE = 'fl_save1';
let S = null;          // campaign state
let preMission = null; // snapshot for retry
let toastT = 0, hitT = 0, hdT = 0;

function show(id) { document.querySelectorAll('.scr').forEach(e => e.classList.toggle('on', e.id === id)); }
let curN = null;
function save() { if (S && S.mode) return; try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch (e) {} }
function load() { try { return JSON.parse(localStorage.getItem(SAVE)); } catch (e) { return null; } }

// ---------- UI api for engine ----------
const UI = {
  start(m) { $('hud').classList.add('on'); $('endmsg').style.display = 'none'; document.body.classList.add('playing'); if (ENG.mobile) $('touch').classList.add('on'); $('bUse').style.display = m.type === 'rescue' || m.type === 'demo' ? 'flex' : 'none'; $('bUse').textContent = tr(m.type === 'demo' ? 'bPlant' : 'bUse'); UI.boost(null); aimHint(); show('none'); },
  hud(P, M, obj, arr, nd) {
    $('hpb').firstChild.style.width = (P.hp / P.maxHp * 100) + '%';
    $('hpb').firstChild.style.background = P.hp < 35 ? '#e0574a' : '#cfd8c0';
    $('hpt').textContent = tr('hp', Math.ceil(P.hp)) + (P.healT > 0 ? tr('healing') : '') + (P.crouch ? tr('crouched') : '');
    $('wn').textContent = wName(P.W[P.wi].id) + ' · ' + wType(P.W[P.wi].id);
    if (P.D.melee) { $('am').textContent = '∞'; $('ar').textContent = ''; } else { $('am').textContent = P.reload > 0 ? '…' : P.mag; $('ar').textContent = '/ ' + P.ammo; }
    $('inv').textContent = tr(ENG.mobile ? 'invM' : 'invPC', P.nades, P.band);
    $('obj').textContent = obj; $('xh').className = P.ads > 0.6 ? 'ads' : '';
    $('arrow').style.transform = `rotate(${arr.ang}rad)`; $('arrow').querySelector('span').textContent = arr.dist + 'm';
    $('arrow').querySelector('span').style.transform = `rotate(${-arr.ang}rad)`;
    $('vig').style.boxShadow = `inset 0 0 160px 60px rgba(140,0,0,${Math.max(P.hurtT * 0.6, P.hp < 35 ? 0.35 : 0)})`;
    $('drn').style.display = nd ? 'block' : 'none';
    const t = performance.now();
    if (t > toastT) $('toast').style.opacity = 0;
    if (t > hitT) $('hit').style.opacity = 0;
    if (t > hdT) $('hd').style.opacity = 0;
  },
  toast(s, sec = 2) { $('toast').textContent = s; $('toast').style.opacity = 1; toastT = performance.now() + sec * 1000; },
  hitmark(kill) { $('hit').className = kill ? 'kill' : ''; $('hit').style.opacity = 1; hitT = performance.now() + 140; },
  hitDir(a) { $('hd').style.transform = `rotate(${a}rad)`; $('hd').style.opacity = 1; hdT = performance.now() + 600; },
  prompt(s) { $('prompt').textContent = s; },
  progress(v) { $('prog').style.opacity = v > 0 ? 1 : 0; $('prog').firstChild.style.width = (v * 100) + '%'; },
  end(win, why) { const e = $('endmsg'); e.textContent = win ? tr('mDone') : why === 'kia' ? tr('kia') : tr('mFail'); e.style.color = win ? '#e8f0d0' : '#ff6a5a'; e.style.display = 'flex'; },
  nadePower(v) { const b = $('npow'); if (v < 0) { b.style.opacity = 0; return; } b.style.opacity = 1; b.firstChild.style.width = (v * 100) + '%'; b.lastChild.textContent = v >= 1 ? tr('powMax') : tr('powUp'); },
  boost(c) { const b = $('boost'); b.classList.toggle('on', !!c); if (!c) return; b.innerHTML = '<h3></h3><div class="bc"></div><p></p>'; b.children[0].textContent = tr('boostT'); b.children[2].textContent = ENG.mobile ? '' : tr('boostK'); c.forEach((k, i) => { const x = document.createElement('button'); x.innerHTML = '<i>' + (i + 1) + '</i><b></b>'; x.lastChild.textContent = tr('b_' + k); x.onclick = e => { e.stopPropagation(); E.pickBoost(i); }; b.children[1].appendChild(x); }); },
  pause(v) { E.setPaused(v); show(v ? 'pause' : 'none'); },
  scope(kind, breath, hold) { const sc = $('scope'); if (!kind) { if (sc.className) sc.className = ''; return; } const c = 'on ' + kind + (hold ? ' hold' : ''); if (sc.className !== c) sc.className = c; $('brb').firstChild.style.width = (breath * 100) + '%'; },
};
const ENG = E.init($('cv'), UI, A);
const assetsReady = E.loadAssets('tex/');
if (ENG.mobile) document.body.classList.add('touchui');

// ---------- campaign ----------
function guideHtml(short) {
  const pc = !ENG.mobile;
  const rows = pc ? [
    ['gMove', 'gMoveD'], ['gAim', 'gAimD'], ['gRel', 'R'], ['gWep', 'gWepD'], ['gScope', 'gScopeD'], ['gKnife', 'gKnifeD'], ['gApc', 'gApcD'], ['gNade', 'gNadeD'], ['gBand', 'gBandD'], ['gCrouch', 'gCrouchD'], ['gPick', 'gPickD'], ['gPause', 'gPauseD'] ] : [
    ['gMoveT', 'gMoveTD'], ['gLook', 'gLookD'], ['gFireT', 'gFireTD'], ['gWep', 'gWepTD'], ['gScope', 'gScopeTD'], ['gKnife', 'gKnifeD'], ['gApc', 'gApcD'], ['gNade', 'gNadeTD'], ['gBand', 'gBandTD'], ['gCrouch', 'gCrouchTD'], ['gPick', 'gPickTD'], ['gSens', 'gSensD'] ];
  const list = short ? rows.filter(r => /gWep|gNade|gBand|gPick|gApc/.test(r[0])) : rows;
  return '<div class="gtab">' + list.map(r => `<div><b>${tr(r[0])}</b><span>${tr(r[1])}</span></div>`).join('') + '</div>' + (short && pc ? `<div class="gnote">${tr('lockNote')}</div>` : '');
}
const AMMO_MAX = 300;
function nT(n) { const l = LOC[LANG] && LOC[LANG][n.id]; return l ? l : [n.place, n.date, n.title, n.text, null]; }
function eT(id) { const l = LOCE[LANG] && LOCE[LANG][id]; return l ? l : [ENDINGS[id].title, ENDINGS[id].text]; }
function langBar() { const b = $('langs'); if (!b) return; b.innerHTML = ''; for (const [c, n] of LANGS) { const x = document.createElement('button'); x.textContent = n; x.className = c === LANG ? 'on' : ''; x.onclick = () => setLang(c); b.appendChild(x); } }
function newState(side) { return { hard: SET.hard || 0, load: Object.assign({}, W_DEFAULT), loadCh: 0, side, node: side === 'ua' ? 'u1_0' : 'r1_0', mor: 5, ammo: 150, band: 2, nades: 2, squad: SQUAD[side].slice(), wounded: [], flags: {}, missions: 0, kills: 0, seen: 0, inter: [] }; }
function applyFx(f) {
  if (!f) return;
  if (f.mor) S.mor = Math.max(0, Math.min(10, S.mor + f.mor));
  if (f.ammo) S.ammo = Math.max(0, Math.min(AMMO_MAX, S.ammo + f.ammo));
  if (f.band) S.band = Math.max(0, Math.min(6, S.band + f.band));
  if (f.nades) S.nades = Math.max(0, Math.min(5, S.nades + f.nades));
  if (f.flag) S.flags[f.flag] = 1;
  if (f.del) { S.squad = S.squad.filter(n => n !== f.del); S.wounded = S.wounded.filter(n => n !== f.del); }
  if (f.add && !S.squad.includes(f.add)) S.squad.push(f.add);
}
function loadTxt() { const L = S.load || W_DEFAULT; return [L.p, L.s, L.h].filter(x => x !== 'none').map(wName).join(' · '); }
function statsHtml() {
  const sq = S.squad.map(n => S.wounded.includes(n) ? tr('evac', nm(n)) : nm(n)).join(', ') || '—';
  return `<span>${tr('sMor')} <b>${S.mor}/10</b></span><span>${tr('sAmmo')} <b>${S.ammo}/${AMMO_MAX}</b></span><span>${tr('sBand')} <b>${S.band}</b></span><span>${tr('sNade')} <b>${S.nades}</b></span><span>${tr('sSquad')} <b>${sq}</b></span><span>${tr('sMis')} <b>${S.missions}</b></span><span>${tr('sLoad')} <b>${loadTxt()}</b></span>` + (S.hard ? `<span>${tr('hardT')} <b>${tr('hard' + S.hard)}</b></span>` : '');
}
function renderNode(id) {
  if (ENDINGS[id]) return renderEnding(id);
  const n = STORY[id]; if (!n) { console.error('missing node', id); return; }
  S.node = id; save();
  const t = nT(n); const cc = (LOCC[LANG] && LOCC[LANG][S.side]) || CHAPTERS[S.side];
  $('sChap').textContent = cc[n.ch] || ''; $('sMeta').textContent = `${t[0]} · ${t[1]}`; $('sTitle').textContent = t[2];
  $('sStats').innerHTML = statsHtml(); $('sText').textContent = t[3];
  const o = $('sOpts'); o.innerHTML = '';
  if (n.m) {
    const b = document.createElement('button'); b.className = 'go'; b.textContent = tr('deploy'); b.onclick = () => startMission(n); o.appendChild(b);
    const tip = document.createElement('div'); tip.className = 'note'; tip.style.marginTop = '6px';
    tip.innerHTML = guideHtml(true); o.appendChild(tip);
  } else { const ok = r => !r || ((r.minMor === undefined || S.mor >= r.minMor) && (r.maxMor === undefined || S.mor <= r.maxMor) && (!r.flag || S.flags[r.flag]) && (!r.noFlag || !S.flags[r.noFlag]) && (!r.squad || S.squad.includes(r.squad)));
    n.opts.map((op, j) => [op, j]).filter(([op]) => ok(op[3])).forEach(([[label, next, fx], j]) => { label = (t[4] && t[4][j]) || label; const b = document.createElement('button'); b.textContent = label; b.onclick = () => { applyFx(fx); go(next); }; o.appendChild(b); }); }
  show('story'); $('story').scrollTop = 0;
}
function go(next) {
  const cur = STORY[S.node];
  if (cur && cur.chEnd) { S.wounded = []; }  // evacuated comrades return between chapters
  renderNode(next);
}
function renderEnding(id) {
  S.node = id; save();
  $('sChap').textContent = ''; $('sMeta').textContent = '';
  $('sTitle').textContent = eT(id)[0]; $('sStats').innerHTML = statsHtml();
  $('sText').textContent = eT(id)[1] + '\n\n' + tr('endSum', S.missions, S.kills, S.mor, Object.keys(ENDINGS).filter(k => k.startsWith(S.side === 'ua' ? 'END_UA' : 'END_RU')).length);
  const o = $('sOpts'); o.innerHTML = '';
  const b1 = document.createElement('button'); b1.textContent = tr('otherSide'); b1.onclick = () => { S = newState(S.side === 'ua' ? 'ru' : 'ua'); renderNode(S.node); }; o.appendChild(b1);
  const b2 = document.createElement('button'); b2.textContent = tr('toMenu'); b2.onclick = toTitle; o.appendChild(b2);
  show('story');
}
function maybeInterlude(next) {
  if (Math.random() > 0.45) return go(next);
  const pool = INTERLUDES.map((x, i) => i).filter(i => !S.inter.includes(i)); if (!pool.length) return go(next);
  const i = pool[Math.floor(Math.random() * pool.length)]; S.inter.push(i); const it = INTERLUDES[i];
  const li = (LOCI[LANG] || [])[i]; $('sChap').textContent = tr('interlude'); $('sMeta').textContent = ''; $('sTitle').textContent = li ? li[0] : it.t; $('sStats').innerHTML = statsHtml(); $('sText').textContent = li ? li[S.side === 'ua' ? 1 : 2] : it[S.side];
  const o = $('sOpts'); o.innerHTML = '';
  it.o.forEach(([l, fx], j) => { if (li && li[3][j]) l = li[3][j]; const b = document.createElement('button'); b.textContent = l; b.onclick = () => { applyFx(fx); go(next); }; o.appendChild(b); });
  show('story');
}
let skipLoad = false;
function showLoadout(n) {
  const L = Object.assign({}, S.load || W_DEFAULT);
  const cc = (LOCC[LANG] && LOCC[LANG][S.side]) || CHAPTERS[S.side]; $('loCh').textContent = n.head || cc[n.ch] || ''; $('loadout').querySelector('.lsub').textContent = tr(n.mode || n.m.relo ? 'loSubO' : 'loSub');
  const bars = v => '<i>' + '<b></b>'.repeat(v) + '<u></u>'.repeat(5 - v) + '</i>';
  const draw = () => {
    [['p', 0], ['s', 1], ['h', 2]].forEach(([k, slot]) => { const box = $('lo' + k.toUpperCase()); box.innerHTML = '';
      for (const id of W_ORDER[slot]) { const D = WEAPONS[id]; const c = document.createElement('button'); c.className = 'lc' + (L[k] === id ? ' on' : '');
        const ammo = D.melee || D.kind === 'none' ? '' : D.fixed ? tr('loAmmo', (D.mag || 0) + D.res) : tr('loAmmo', Math.min(D.res, Math.floor(S.ammo / D.cost)) + D.mag);
        c.innerHTML = `<div class="ln"><b>${wName(id)}</b><span>${wType(id)}</span></div><p>${wDesc(id)}</p>` + (D.kind === 'none' ? '' : `<div class="ls"><label>${tr('stPow')}</label>${bars(D.st[0])}<label>${tr('stRate')}</label>${bars(D.st[1])}<label>${tr('stRange')}</label>${bars(D.st[2])}<label>${tr('stMob')}</label>${bars(D.st[3])}</div>`) + `<div class="lk">${D.kg} kg${ammo ? ' · ' + ammo : ''}</div>`;
        c.onclick = () => { L[k] = id; A.click && A.click(); draw(); }; box.appendChild(c); } });
    const kg = WEAPONS[L.p].kg + WEAPONS[L.s].kg + WEAPONS[L.h].kg;
    $('loKg').innerHTML = tr('loKg', kg.toFixed(1), Math.round(wSpeed(kg) * 100)) + '<br><small>' + tr('loGear', S.nades, S.band) + '</small>';
  };
  draw();
  $('loGo').onclick = () => { fsOptOut = false; goFull(); S.load = L; S.loadCh = n.m.relo ? n.id : n.ch; save(); skipLoad = true; startMission(n); };
  $('loBack').onclick = () => n.back ? n.back() : renderNode(S.node);
  show('loadout'); $('loadout').scrollTop = 0; requestAnimationFrame(() => { $('loadout').scrollTop = 0; });
}
function startMission(n) {
  if (!fsOptOut) goFull();
  A.unlock();
  if (!window.__assetsOk) { $('sOpts').querySelector('.go') && ($('sOpts').querySelector('.go').textContent = tr('loading')); return assetsReady.then(() => { window.__assetsOk = 1; startMission(n); }); }
  if (!S.load) S.load = Object.assign({}, W_DEFAULT);
  if (S.loadCh !== (n.m.relo ? n.id : n.ch) && !skipLoad) return showLoadout(n);
  skipLoad = false;
  preMission = JSON.stringify(S); curN = n; const H = S.hard || 0;
  const allies = n.mode ? S.squad.slice(0, n.m.allies || 0) : (n.m.allies || []).filter(a => S.squad.includes(a) && !S.wounded.includes(a));
  const m = Object.assign({}, n.m, { allies, seed: (Math.random() * 1e9) | 0, diff: (n.mode ? 1 : 0.85 + Math.min(S.missions, 12) * 0.02) * [1, 1.3, 1.65][H], enemyMul: [1, 1.2, 1.45][H], loot: [0, 0.85, 0.6][H], noRegen: H === 2 });
  m.enemies = Math.round((n.m.enemies || 8) * m.enemyMul); const load = n.m.type === 'hunt' && S.load.h === 'none' ? Object.assign({}, S.load, { h: 'rl7' }) : S.load;
  m.apc = n.m.apc ?? (n.ch >= 2 && (n.m.type === 'assault' || n.m.type === 'defend') ? (n.ch >= 6 ? 2 : 1) : 0);
  E.start(m, { side: S.side, ammo: S.ammo, band: S.band, nades: S.nades, load }, res => onMissionEnd(n, res));
}
function onMissionEnd(n, r) {
  $('hud').classList.remove('on'); $('touch').classList.remove('on'); document.body.classList.remove('playing');
  UI.boost(null); if (n.mode === 'op') return opEnd(n, r); if (n.mode === 'surv') return survEnd(n, r);
  if (!r.win) return showFail(n, r);
  S.missions++; S.kills += r.kills; applyFx(n.fx); S.ammo = Math.min(AMMO_MAX, r.ammo); S.band = Math.min(6, r.band); S.nades = Math.min(5, r.nades);
  r.alliesLost.forEach(a => { if (!S.wounded.includes(a)) S.wounded.push(a); });
  S.mor = Math.max(0, Math.min(10, S.mor + (r.alliesLost.length ? -1 : 1)));
  // resupply after each mission
  S.ammo = Math.min(AMMO_MAX, Math.max(S.ammo, 90)); S.band = Math.max(S.band, 1);
  save();
  const t = nT(n); $('sChap').textContent = tr('result'); $('sMeta').textContent = `${t[0]} · ${t[1]}`; $('sTitle').textContent = tr('survived');
  $('sStats').innerHTML = statsHtml();
  $('sText').textContent = tr('resLine', Math.floor(r.time / 60), r.time % 60, r.kills, r.hp) + '\n\n' + (r.alliesLost.length ? tr('resLost', r.alliesLost.map(nm).join(', ')) : tr('resSafe')) + '\n\n' + tr('resupply');
  const o = $('sOpts'); o.innerHTML = ''; const b = document.createElement('button'); b.className = 'go'; b.textContent = tr('next'); b.onclick = () => maybeInterlude(n.win); o.appendChild(b);
  show('story');
}
function showFail(n, r) {
  const t = nT(n); $('sChap').textContent = tr('kia'); $('sMeta').textContent = `${t[0]} · ${t[1]}`; $('sTitle').textContent = r.why === 'kia' ? tr('notEnd') : tr('mFail');
  $('sStats').innerHTML = statsHtml();
  $('sText').textContent = (r.why === 'truck' || r.why === 'escape' ? tr('f_' + r.why) + '\n\n' : '') + tr('failText');
  const o = $('sOpts'); o.innerHTML = '';
  const b = document.createElement('button'); b.className = 'go'; b.textContent = tr('retry'); b.onclick = () => { S = JSON.parse(preMission); startMission(n); }; o.appendChild(b);
  if (S.hard) { const b3 = document.createElement('button'); b3.textContent = tr('lower') + ' (' + tr('hard' + (S.hard - 1)) + ')'; b3.onclick = () => { S = JSON.parse(preMission); S.hard--; save(); startMission(n); }; o.appendChild(b3); }
  const b2 = document.createElement('button'); b2.textContent = tr('toMenu'); b2.onclick = () => { S = JSON.parse(preMission); save(); toTitle(); }; o.appendChild(b2);
  show('story');
}
// ---------- special operations and survival ----------
const LS = (k, v) => { try { if (v !== undefined) localStorage.setItem(k, JSON.stringify(v)); else return JSON.parse(localStorage.getItem(k)) || {}; } catch (e) { return {}; } };
const X = a => a[LI[LANG]] ?? a[1];
const mmss = t => Math.floor(t / 60) + ':' + String(Math.round(t % 60)).padStart(2, '0');
const starStr = n => '★'.repeat(n) + '<u>' + '★'.repeat(3 - n) + '</u>';
function modeState(side, extra) { return Object.assign(newState(side), { mode: 1, loadCh: -99, ammo: 240, band: 3, nades: 3 }, extra); }
function pills(box, list, cur, cb) { box.innerHTML = ''; list.forEach(([v, t]) => { const b = document.createElement('button'); b.className = 'pill' + (v === cur ? ' on' : ''); b.textContent = t; b.onclick = () => cb(v); box.appendChild(b); }); }
function drawPicks() { document.querySelectorAll('.pkS').forEach(b => pills(b, [['ua', tr('uaS')], ['ru', tr('ruS')]], SET.side || 'ua', v => { SET.side = v; applySet(); drawPicks(); }));
  document.querySelectorAll('.pkH').forEach(b => pills(b, [0, 1, 2].map(i => [i, tr('hard' + i)]), SET.hard || 0, v => { SET.hard = v; applySet(); drawPicks(); })); document.querySelectorAll('.pkHd').forEach(b => { b.textContent = tr('hd' + (SET.hard || 0)); }); }
function showOps() { E.quit(); drawPicks(); const st = LS('fl_ops1'), g = $('opGrid'); g.innerHTML = ''; let open = 0; while (open < OPS.length && (st[open] || window.TEST_MODE)) open++;
  OPS.forEach((o, i) => { const lock = i > open, b = document.createElement('button'); b.className = 'opc map-' + o.m.map + (lock ? ' lock' : ''); b.innerHTML = `<em></em><b></b><span></span><strong>${lock ? '' : starStr(st[i] || 0)}</strong>`; b.children[0].textContent = tr('opNo', i + 1); b.children[1].textContent = lock ? tr('locked') : X(o.t); b.children[2].textContent = tr('m_' + o.m.map) + ' · ' + tr('t_' + o.m.type); b.disabled = lock; b.onclick = () => { A.unlock(); opBrief(i); }; g.appendChild(b); }); show('ops'); }
function opNode(i) { const o = OPS[i]; return { id: 'op' + i, mode: 'op', op: i, ch: -1, m: o.m, head: tr('opNo', i + 1) + ' · ' + X(o.t), back: () => opBrief(i) }; }
function stars3(o) { return [tr('st1'), tr(o.m.type === 'convoy' ? 'st2t' : 'st2'), tr('st3', mmss(o.par))]; }
function opBrief(i) { const o = OPS[i], n = opNode(i); S = modeState(SET.side || 'ua', { load: Object.assign({}, W_DEFAULT, SET.opLoad || {}, o.load || {}) });
  $('sChap').textContent = tr('opNo', i + 1); $('sMeta').textContent = tr('m_' + o.m.map) + ' · ' + tr('t_' + o.m.type); $('sTitle').textContent = X(o.t); $('sStats').innerHTML = `<span>${tr('hardT')} <b>${tr('hard' + S.hard)}</b></span>`; $('sText').textContent = X(o.d) + '\n\n' + stars3(o).map(t => '★ ' + t).join('\n');
  const q = $('sOpts'); q.innerHTML = ''; btnAdd(q, tr('deploy'), () => startMission(n), 'go'); btnAdd(q, tr('opList'), showOps); if (o.m.type === 'demo') { const g = document.createElement('div'); g.className = 'note'; g.textContent = tr('gHoldT') + ': ' + tr('gHoldD'); q.appendChild(g); } show('story'); $('story').scrollTop = 0; }
function btnAdd(q, t, f, c) { const b = document.createElement('button'); if (c) b.className = c; b.textContent = t; b.onclick = f; q.appendChild(b); return b; }
function opEnd(n, r) { const o = OPS[n.op], q = $('sOpts'); q.innerHTML = ''; const L = S.load; if (!o.load) { SET.opLoad = L; applySet(); } $('sChap').textContent = n.head; $('sMeta').textContent = ''; $('sStats').innerHTML = `<span>${tr('hardT')} <b>${tr('hard' + S.hard)}</b></span>`;
  if (!r.win) { $('sTitle').textContent = r.why === 'kia' ? tr('kia') : tr('mFail'); $('sText').textContent = (r.why === 'truck' || r.why === 'escape' ? tr('f_' + r.why) + '\n\n' : '') + tr('opFail'); btnAdd(q, tr('retry'), () => { S = JSON.parse(preMission); startMission(n); }, 'go'); btnAdd(q, tr('loTitle'), () => { S = JSON.parse(preMission); showLoadout(n); }); btnAdd(q, tr('opList'), showOps); return show('story'); }
  const ok = [true, (o.m.type === 'convoy' ? r.truck : r.hp) >= 50, r.time <= o.par], st = LS('fl_ops1'), num = ok.filter(Boolean).length; st[n.op] = Math.max(st[n.op] || 0, num); LS('fl_ops1', st);
  $('sTitle').innerHTML = `<span class="bigst">${starStr(num)}</span>`; $('sText').textContent = tr('resLine', Math.floor(r.time / 60), r.time % 60, r.kills, r.hp) + '\n\n' + stars3(o).map((t, i) => (ok[i] ? '★ ' : '☆ ') + t).join('\n') + (n.op === OPS.length - 1 ? '\n\n' + tr('opAll') : '');
  if (n.op < OPS.length - 1) btnAdd(q, tr('opNext'), () => opBrief(n.op + 1), 'go'); btnAdd(q, tr('again'), () => { S = JSON.parse(preMission); startMission(n); }); btnAdd(q, tr('opList'), showOps); show('story'); $('story').scrollTop = 0; }
function showSurv() { E.quit(); drawPicks(); const rec = LS('fl_surv1'), g = $('svGrid'); g.innerHTML = ''; SURV_MAPS.forEach(([m, t]) => { const b = document.createElement('button'); b.className = 'opc map-' + m; const k = rec[m]; b.innerHTML = '<em></em><b></b><span></span>'; b.children[1].textContent = tr('m_' + m); b.children[2].textContent = k ? tr('best', k.w, k.s) : tr('noBest'); b.onclick = () => { A.unlock(); S = modeState(SET.side || 'ua', { load: Object.assign({}, W_DEFAULT, SET.opLoad || {}) }); startMission({ id: 'sv', mode: 'surv', ch: -1, m: { type: 'survive', map: m, time: t, enemies: 6, allies: 2 }, head: tr('bSurv') + ' · ' + tr('m_' + m), back: showSurv }); }; g.appendChild(b); }); show('surv'); }
function survEnd(n, r) { SET.opLoad = S.load; applySet(); const rec = LS('fl_surv1'), k = rec[n.m.map], nw = r.score > 0 && (!k || r.score > k.s); if (nw) { rec[n.m.map] = { w: r.wave, s: r.score, h: S.hard }; LS('fl_surv1', rec); }
  $('sChap').textContent = n.head; $('sMeta').textContent = ''; $('sTitle').textContent = tr('survEnd', r.wave || 1); $('sStats').innerHTML = `<span>${tr('hardT')} <b>${tr('hard' + S.hard)}</b></span>`; $('sText').textContent = (nw ? tr('newRec') + '\n\n' : '') + tr('survLine', r.score || 0, r.kills || 0, Math.floor((r.time || 0) / 60), Math.round(r.time || 0) % 60);
  const q = $('sOpts'); q.innerHTML = ''; btnAdd(q, tr('again'), () => { S = JSON.parse(preMission); startMission(n); }, 'go'); btnAdd(q, tr('loTitle'), () => { S = JSON.parse(preMission); showLoadout(n); }); btnAdd(q, tr('pickMap'), showSurv); btnAdd(q, tr('toMenu'), toTitle); show('story'); $('story').scrollTop = 0; }
function toTitle() { E.quit(); UI.boost(null); if (S && S.mode) S = null; preMission = S ? preMission : null; $('hud').classList.remove('on'); $('touch').classList.remove('on'); document.body.classList.remove('playing'); $('bCont').style.display = load() ? 'inline-block' : 'none'; show('title'); }

// ---------- menus ----------
$('bNew').onclick = () => { A.unlock(); drawPicks(); show('side'); }; $('bOps').onclick = () => { A.unlock(); showOps(); }; $('bSurv').onclick = () => { A.unlock(); showSurv(); }; $('bOpsBack').onclick = $('bSurvBack').onclick = () => toTitle();
$('bBack').onclick = () => show('title');
$('bCont').onclick = () => { A.unlock(); S = load(); renderNode(S.node); };
document.querySelectorAll('.card').forEach(c => c.onclick = () => { S = newState(c.dataset.s); save(); renderNode(S.node); });
$('pbtn').onclick = () => UI.pause(true);
// settings: sensitivity
const SETK = 'fl_settings1';
let SET = { hard: 0, side: 'ua', mouse: 1, touch: 1, turn: true, gfx: 'auto' }; try { Object.assign(SET, JSON.parse(localStorage.getItem(SETK)) || {}); } catch (e) {}
function applySet() { E.setSens(SET.mouse, SET.touch, SET.turn); document.querySelectorAll('.turnT').forEach(i => i.checked = SET.turn); document.querySelectorAll('.sensM').forEach(i => { i.value = SET.mouse; i.nextElementSibling.textContent = SET.mouse.toFixed(1); }); document.querySelectorAll('.sensT').forEach(i => { i.value = SET.touch; i.nextElementSibling.textContent = SET.touch.toFixed(1); }); try { localStorage.setItem(SETK, JSON.stringify(SET)); } catch (e) {} }
document.querySelectorAll('.sensM').forEach(i => i.oninput = () => { SET.mouse = +i.value; applySet(); });
document.querySelectorAll('.sensT').forEach(i => i.oninput = () => { SET.touch = +i.value; applySet(); });
document.querySelectorAll('.turnT').forEach(i => i.onchange = () => { SET.turn = i.checked; applySet(); });
document.querySelectorAll('.gfxQ').forEach(i => { i.value = SET.gfx; i.onchange = () => { SET.gfx = i.value; document.querySelectorAll('.gfxQ').forEach(j => { j.value = SET.gfx; }); applySet(); E.setGfx(SET.gfx); }; });
E.setGfx(SET.gfx);
applySet();
document.querySelectorAll('.guide').forEach(g => g.innerHTML = guideHtml(false));
$('bHelp').onclick = () => show('help'); $('bHelpBack').onclick = () => show('title');
$('bResume').onclick = () => UI.pause(false);
$('bSound').onclick = () => { A.muted = !A.muted; $('bSound').textContent = A.muted ? tr('soundOn') : tr('soundOff'); if (A.muted) A.droneOff(); };
$('bRetreat').onclick = () => { E.quit(); const n = curN; if (n.mode === 'surv') { const d = E._dbg(); show('none'); return onMissionEnd(n, { win: false, why: 'retreat', wave: d.M.wave, score: d.M.score || 0, kills: d.P.kills, time: d.M.t }); } S = JSON.parse(preMission); show('none'); onMissionEnd(n, { win: false, why: 'retreat' }); };
$('bMenu').onclick = () => { if (preMission) S = JSON.parse(preMission); save(); toTitle(); };
addEventListener('keydown', e => { if (e.code === 'Escape' && E.running && !(E.M && E.M.choose)) UI.pause(!$('pause').classList.contains('on')); if (e.code === 'KeyP' && E.running) UI.pause(true); });
if (load()) $('bCont').style.display = 'inline-block';

// ---------- first-time aiming hint on phones ----------
let hintOn = false, hintD = 0, hintT = 0;
function endHint() { if (!hintOn) return; hintOn = false; clearTimeout(hintT); $('aimHint').classList.remove('on'); SET.aimSeen = 1; applySet(); }
function aimHint() { clearTimeout(hintT); if (!ENG.mobile || SET.aimSeen) { hintOn = false; $('aimHint').classList.remove('on'); return; } hintOn = true; hintD = 0; $('aimHint').classList.add('on'); hintT = setTimeout(endHint, 14000); }

// ---------- touch controls ----------
const T = E.touch; let stickId = null, lookId = null, lx = 0, ly = 0, sc = null;
const stick = $('stick'), knob = $('knob');
function stickMove(t) { const r = stick.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2; let [dx, dy] = FLV.dmap(t.clientX - cx, t.clientY - cy); const L = Math.hypot(dx, dy), m = 60; if (L > m) { dx *= m / L; dy *= m / L; } knob.style.transform = `translate(${dx}px,${dy}px)`; T.mx = dx / 55; T.my = dy / 55; }
const btn = (id, down, up) => { const el = $(id); el.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); el.classList.add('on'); down(); }, { passive: false });
  el.addEventListener('touchend', e => { e.preventDefault(); el.classList.remove('on'); up && up(); }, { passive: false }); };
btn('bFire', () => T.fire = true, () => T.fire = false);
btn('bAds', () => T.ads = !T.ads, () => { if (!T.ads) $('bAds').classList.remove('on'); else $('bAds').classList.add('on'); });
btn('bRel', () => E.startReload()); btn('bNade', () => E.beginNade(), () => E.releaseNade()); btn('bBand', () => E.bandage()); btn('bCrouch', () => E.crouch());
btn('bUse', () => T.use = true, () => T.use = false);
btn('bWep', () => E.nextWeapon()); btn('bJump', () => { E.keys.Space = true; }, () => { E.keys.Space = false; });
const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
const standalone = matchMedia('(display-mode: fullscreen)').matches || matchMedia('(display-mode: standalone)').matches || navigator.standalone;
let fsOptOut = false;
function goFull() { if (!ENG.mobile || isFull() || standalone) return; const d = document.documentElement, f = d.requestFullscreen || d.webkitRequestFullscreen; if (!f) return;
  try { const p = f.call(d, { navigationUI: 'hide' }); const lock = () => { try { screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {}); } catch (e) {} setTimeout(() => { FLV.layout(); dispatchEvent(new Event('resize')); }, 300); };
    if (p && p.then) p.then(lock).catch(() => {}); else lock(); } catch (e) {} }
document.addEventListener('fullscreenchange', () => { if (!isFull()) fsOptOut = true; setTimeout(() => { FLV.layout(); dispatchEvent(new Event('resize')); }, 200); });
// first touch after turning sideways (or any touch while the game is drawn sideways) goes full screen
addEventListener('touchend', () => { if (fsOptOut) return; if (innerWidth > innerHeight || FLV.rot()) goFull(); }, { capture: true, passive: true });
$('bFull').onclick = () => { fsOptOut = false; goFull(); };
const isIOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
if (isIOS && !standalone) $('iosTip').style.display = 'block';
if (isIOS) $('bFull').style.display = 'none';
if (!ENG.mobile) { $('bFull').style.display = 'none'; $('bFlip').style.display = 'none'; $('bFlip2').style.display = 'none'; }
const flip = () => { FLV.flip = !FLV.flip; try { localStorage.setItem('fl_flip', FLV.flip ? '1' : '0'); } catch (e) {} FLV.layout(); dispatchEvent(new Event('resize')); };
$('bFlip').onclick = flip; $('bFlip2').onclick = flip;
const tz = $('touch');
// stick + look use pointer events (more reliable inside in-app browsers); buttons keep their own touch handlers
const LOOK_GAIN = 1.25;
tz.addEventListener('pointerdown', e => {
  if (e.pointerType === 'mouse') return; const tb = e.target.closest && e.target.closest('.tb');
  if (tb && tb.id !== 'bFire') return;
  const [ax] = FLV.map(e.clientX, e.clientY);
  if (!tb && ax < FLV.w() * 0.38 && stickId === null) { stickId = e.pointerId; stickMove(e); }
  else if (lookId === null || lookId === 'stale') { lookId = e.pointerId; lx = e.clientX; ly = e.clientY; }
  try { tz.setPointerCapture(e.pointerId); } catch (er) {}
}, { passive: false });
tz.addEventListener('pointermove', e => {
  if (hintOn && e.pointerId === lookId) { hintD += Math.abs(e.clientX - lx) + Math.abs(e.clientY - ly); if (hintD > 140) endHint(); }
  if (e.pointerId === stickId) stickMove(e);
  else if (e.pointerId === lookId) { const [dx, dy] = FLV.dmap(e.clientX - lx, e.clientY - ly); const k = (T.ads ? 0.55 : 1) * LOOK_GAIN; T.lookX += dx * k; T.lookY += dy * k; lx = e.clientX; ly = e.clientY; }
}, { passive: false });
const endP = e => { if (e.pointerId === stickId) { stickId = null; T.mx = T.my = 0; knob.style.transform = ''; } if (e.pointerId === lookId) lookId = null; };
tz.addEventListener('pointerup', endP); tz.addEventListener('pointercancel', endP); tz.addEventListener('lostpointercapture', endP);
tz.addEventListener('touchstart', e => { if (!(e.target.closest && e.target.closest('.tb'))) e.preventDefault(); }, { passive: false });
tz.addEventListener('touchmove', e => e.preventDefault(), { passive: false });

window.__FL = { get S() { return S; }, renderNode, startMission: id => startMission(STORY[id]), STORY, showOps, opBrief, showSurv, get SET() { return SET; } };
applyStatic(); langBar();
window.onLangChange = () => { const sm = $('title').querySelector('h1 small'); if (sm) sm.style.display = LANG === 'en' ? 'none' : ''; if (window.TEST_MODE) $('title').querySelector('.sub').textContent += tr('testSuffix'); document.querySelectorAll('.guide').forEach(g => g.innerHTML = guideHtml(false)); $('bSound').textContent = A.muted ? tr('soundOn') : tr('soundOff'); langBar(); };
window.onLangChange();
})();

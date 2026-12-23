'use strict';
(() => {
const $ = id => document.getElementById(id);
const SAVE = 'fl_save1';
let S = null;          // campaign state
let preMission = null; // snapshot for retry
let toastT = 0, hitT = 0, hdT = 0;

function show(id) { document.querySelectorAll('.scr').forEach(e => e.classList.toggle('on', e.id === id)); }
function save() { try { localStorage.setItem(SAVE, JSON.stringify(S)); } catch (e) {} }
function load() { try { return JSON.parse(localStorage.getItem(SAVE)); } catch (e) { return null; } }

// ---------- UI api for engine ----------
const UI = {
  start(m) { $('hud').classList.add('on'); $('endmsg').style.display = 'none'; document.body.classList.add('playing'); if (ENG.mobile) $('touch').classList.add('on'); $('bUse').style.display = m.type === 'rescue' ? 'flex' : 'none'; show('none'); },
  hud(P, M, obj, arr, nd) {
    $('hpb').firstChild.style.width = (P.hp / P.maxHp * 100) + '%';
    $('hpb').firstChild.style.background = P.hp < 35 ? '#e0574a' : '#cfd8c0';
    $('hpt').textContent = tr('hp', Math.ceil(P.hp)) + (P.healT > 0 ? tr('healing') : '') + (P.crouch ? tr('crouched') : '');
    $('am').textContent = P.reload > 0 ? '…' : P.mag; $('ar').textContent = '/ ' + P.ammo;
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
  pause(v) { E.setPaused(v); show(v ? 'pause' : 'none'); },
};
const ENG = E.init($('cv'), UI, A);
const assetsReady = E.loadAssets('tex/');
if (ENG.mobile) document.body.classList.add('touchui');

// ---------- campaign ----------
function guideHtml(short) {
  const pc = !ENG.mobile;
  const rows = pc ? [
    ['gMove', 'gMoveD'], ['gAim', 'gAimD'], ['gRel', 'R'], ['gNade', 'gNadeD'], ['gBand', 'gBandD'], ['gCrouch', 'gCrouchD'], ['gPick', 'gPickD'], ['gPause', 'gPauseD'] ] : [
    ['gMoveT', 'gMoveTD'], ['gLook', 'gLookD'], ['gFireT', 'gFireTD'], ['gNade', 'gNadeTD'], ['gBand', 'gBandTD'], ['gCrouch', 'gCrouchTD'], ['gPick', 'gPickTD'], ['gSens', 'gSensD'] ];
  const list = short ? rows.filter(r => /gNade|gBand|gPick/.test(r[0])) : rows;
  return '<div class="gtab">' + list.map(r => `<div><b>${tr(r[0])}</b><span>${tr(r[1])}</span></div>`).join('') + '</div>' + (short && pc ? `<div class="gnote">${tr('lockNote')}</div>` : '');
}
const AMMO_MAX = 300;
function nT(n) { const l = LOC[LANG] && LOC[LANG][n.id]; return l ? l : [n.place, n.date, n.title, n.text, null]; }
function eT(id) { const l = LOCE[LANG] && LOCE[LANG][id]; return l ? l : [ENDINGS[id].title, ENDINGS[id].text]; }
function langBar() { const b = $('langs'); if (!b) return; b.innerHTML = ''; for (const [c, n] of LANGS) { const x = document.createElement('button'); x.textContent = n; x.className = c === LANG ? 'on' : ''; x.onclick = () => setLang(c); b.appendChild(x); } }
function newState(side) { return { side, node: side === 'ua' ? 'u1_0' : 'r1_0', mor: 5, ammo: 150, band: 2, nades: 2, squad: SQUAD[side].slice(), wounded: [], flags: {}, missions: 0, kills: 0, seen: 0, inter: [] }; }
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
function statsHtml() {
  const sq = S.squad.map(n => S.wounded.includes(n) ? tr('evac', nm(n)) : nm(n)).join(', ') || '—';
  return `<span>${tr('sMor')} <b>${S.mor}/10</b></span><span>${tr('sAmmo')} <b>${S.ammo}/${AMMO_MAX}</b></span><span>${tr('sBand')} <b>${S.band}</b></span><span>${tr('sNade')} <b>${S.nades}</b></span><span>${tr('sSquad')} <b>${sq}</b></span><span>${tr('sMis')} <b>${S.missions}</b></span>`;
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
function startMission(n) {
  A.unlock();
  if (!window.__assetsOk) { $('sOpts').querySelector('.go') && ($('sOpts').querySelector('.go').textContent = tr('loading')); return assetsReady.then(() => { window.__assetsOk = 1; startMission(n); }); }
  preMission = JSON.stringify(S);
  const allies = (n.m.allies || []).filter(a => S.squad.includes(a) && !S.wounded.includes(a));
  const m = Object.assign({}, n.m, { allies, seed: (Math.random() * 1e9) | 0, diff: 0.85 + Math.min(S.missions, 12) * 0.02 });
  E.start(m, { side: S.side, ammo: S.ammo, band: S.band, nades: S.nades }, res => onMissionEnd(n, res));
}
function onMissionEnd(n, r) {
  $('hud').classList.remove('on'); $('touch').classList.remove('on'); document.body.classList.remove('playing');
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
  $('sText').textContent = tr('failText');
  const o = $('sOpts'); o.innerHTML = '';
  const b = document.createElement('button'); b.className = 'go'; b.textContent = tr('retry'); b.onclick = () => { S = JSON.parse(preMission); startMission(n); }; o.appendChild(b);
  const b2 = document.createElement('button'); b2.textContent = tr('toMenu'); b2.onclick = () => { S = JSON.parse(preMission); save(); toTitle(); }; o.appendChild(b2);
  show('story');
}
function toTitle() { E.quit(); $('hud').classList.remove('on'); $('touch').classList.remove('on'); document.body.classList.remove('playing'); $('bCont').style.display = load() ? 'inline-block' : 'none'; show('title'); }

// ---------- menus ----------
$('bNew').onclick = () => { A.unlock(); show('side'); };
$('bBack').onclick = () => show('title');
$('bCont').onclick = () => { A.unlock(); S = load(); renderNode(S.node); };
document.querySelectorAll('.card').forEach(c => c.onclick = () => { S = newState(c.dataset.s); save(); renderNode(S.node); });
$('pbtn').onclick = () => UI.pause(true);
// settings: sensitivity
const SETK = 'fl_settings1';
let SET = { mouse: 1, touch: 1 }; try { Object.assign(SET, JSON.parse(localStorage.getItem(SETK)) || {}); } catch (e) {}
function applySet() { E.setSens(SET.mouse, SET.touch); document.querySelectorAll('.sensM').forEach(i => { i.value = SET.mouse; i.nextElementSibling.textContent = SET.mouse.toFixed(1); }); document.querySelectorAll('.sensT').forEach(i => { i.value = SET.touch; i.nextElementSibling.textContent = SET.touch.toFixed(1); }); try { localStorage.setItem(SETK, JSON.stringify(SET)); } catch (e) {} }
document.querySelectorAll('.sensM').forEach(i => i.oninput = () => { SET.mouse = +i.value; applySet(); });
document.querySelectorAll('.sensT').forEach(i => i.oninput = () => { SET.touch = +i.value; applySet(); });
applySet();
document.querySelectorAll('.guide').forEach(g => g.innerHTML = guideHtml(false));
$('bHelp').onclick = () => show('help'); $('bHelpBack').onclick = () => show('title');
$('bResume').onclick = () => UI.pause(false);
$('bSound').onclick = () => { A.muted = !A.muted; $('bSound').textContent = A.muted ? tr('soundOn') : tr('soundOff'); if (A.muted) A.droneOff(); };
$('bRetreat').onclick = () => { E.quit(); const n = STORY[S.node]; S = JSON.parse(preMission); show('none'); onMissionEnd(n, { win: false, why: 'retreat' }); };
$('bMenu').onclick = () => { if (preMission) S = JSON.parse(preMission); save(); toTitle(); };
addEventListener('keydown', e => { if (e.code === 'Escape' && E.running) UI.pause(!$('pause').classList.contains('on')); if (e.code === 'KeyP' && E.running) UI.pause(true); });
if (load()) $('bCont').style.display = 'inline-block';

// ---------- touch controls ----------
const T = E.touch; let stickId = null, lookId = null, lx = 0, ly = 0, sc = null;
const stick = $('stick'), knob = $('knob');
function stickMove(t) { const r = stick.getBoundingClientRect(); const cx = r.left + r.width / 2, cy = r.top + r.height / 2; let dx = t.clientX - cx, dy = t.clientY - cy; const L = Math.hypot(dx, dy), m = 60; if (L > m) { dx *= m / L; dy *= m / L; } knob.style.transform = `translate(${dx}px,${dy}px)`; T.mx = dx / 55; T.my = dy / 55; }
const btn = (id, down, up) => { const el = $(id); el.addEventListener('touchstart', e => { e.preventDefault(); e.stopPropagation(); el.classList.add('on'); down(); for (const t of e.changedTouches) if (id === 'bFire' && lookId === null) { lookId = t.identifier; lx = t.clientX; ly = t.clientY; } }, { passive: false });
  el.addEventListener('touchend', e => { e.preventDefault(); el.classList.remove('on'); up && up(); for (const t of e.changedTouches) if (t.identifier === lookId) lookId = null; }, { passive: false }); };
btn('bFire', () => T.fire = true, () => T.fire = false);
btn('bAds', () => T.ads = !T.ads, () => { if (!T.ads) $('bAds').classList.remove('on'); else $('bAds').classList.add('on'); });
btn('bRel', () => E.startReload()); btn('bNade', () => E.beginNade(), () => E.releaseNade()); btn('bBand', () => E.bandage()); btn('bCrouch', () => E.crouch());
btn('bUse', () => T.use = true, () => T.use = false);
const tz = $('touch');
tz.addEventListener('touchstart', e => { e.preventDefault(); for (const t of e.changedTouches) {
  if (t.clientX < innerWidth * 0.4 && stickId === null) { stickId = t.identifier; stickMove(t); }
  else if (lookId === null) { lookId = t.identifier; lx = t.clientX; ly = t.clientY; } } }, { passive: false });
addEventListener('touchmove', e => { for (const t of e.changedTouches) {
  if (t.identifier === stickId) stickMove(t);
  else if (t.identifier === lookId) { T.lookX += (t.clientX - lx) * (T.ads ? 0.55 : 1); T.lookY += (t.clientY - ly) * (T.ads ? 0.55 : 1); lx = t.clientX; ly = t.clientY; } } }, { passive: false });
const endT = e => { for (const t of e.changedTouches) { if (t.identifier === stickId) { stickId = null; T.mx = T.my = 0; knob.style.transform = ''; } if (t.identifier === lookId) lookId = null; } };
addEventListener('touchend', endT); addEventListener('touchcancel', endT);

window.__FL = { get S() { return S; }, renderNode, startMission: id => startMission(STORY[id]), STORY };
applyStatic(); langBar();
window.onLangChange = () => { const sm = $('title').querySelector('h1 small'); if (sm) sm.style.display = LANG === 'en' ? 'none' : ''; if (window.TEST_MODE) $('title').querySelector('.sub').textContent += tr('testSuffix'); document.querySelectorAll('.guide').forEach(g => g.innerHTML = guideHtml(false)); $('bSound').textContent = A.muted ? tr('soundOn') : tr('soundOff'); langBar(); };
window.onLangChange();
})();

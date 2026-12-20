// NEON OUTLAWS · UI: language, input, HUD, minimap, sound, menus, boot
'use strict';
let LANG = 'ko'; try { LANG = (localStorage.getItem('quxo-lang') || navigator.language || 'ko').startsWith('ko') ? 'ko' : 'en'; } catch {}
const STR = {
  ko: { start: '게임 시작', cont: '이어하기', newGame: '처음부터', howto: '조작법', beta: '테스트 중', tagline: '네온 도시를 질주하라. 미션을 깨고, 경찰을 따돌리고, 차를 모아라.',
    enterHint: '탑승: E / 🚗 버튼', wreckedHint: '차가 망가졌어요. 내리려면 E / 🚪', tooFast: '너무 빨라요! 멈춘 뒤에 내리세요', rareFound: n => `⭐ 희귀차 「${n}」 발견! 차고(🔧)에 보관하면 컬렉션에 추가돼요`,
    wantedUp: '수배!', escaped: '경찰을 따돌렸다!', busted: 'BUSTED', bustedSub: n => `경찰서에서 풀려났어요 · 벌금 -$${n}`, bustedFail: '경찰에 잡혔어요', wrecked: '차가 망가졌어요!',
    passed: '미션 성공!', failed: '미션 실패', taxiLate: '손님이 화가 나서 내렸어요', timeUp: '시간 초과', leftCar: '차를 너무 오래 비웠어요', needCar: '차를 타고 와야 시작할 수 있어요', loseCopsFirst: '먼저 경찰을 따돌리세요',
    taxiPick: n => `🚕 손님 ${n}/5 · 노란 표시로 가서 멈추세요`, taxiDrop: '🚕 목적지까지 모셔다 드리세요', fare: n => `🚕 요금 +$${n}`, taxiAll: '손님 5명 완료 보너스',
    delivTo: n => `📦 배달 ${n}/3 · 표시된 곳에 멈추세요`, delivAll: '배달 3곳 완료', getawayGo: '💰 경찰을 피해 안전가옥(🏠)으로!', safeHome: '안전가옥 도착, 수배 해제',
    raceReady: '🏁 출발 준비!', raceStat: (a, b, p) => `🏁 체크포인트 ${a}/${b} · 현재 ${p}위`, race1: '1위!', race2: '2위', race3: '3위로 들어왔어요',
    offer: { taxi: ['🚕 택시 미션', '손님 5명을 제시간에 태워다 주세요'], deliv: ['📦 배달 미션', '3곳에 시간 안에 배달하세요'], race: ['🏁 길거리 레이스', '라이벌 2명과 체크포인트 레이스. 1위 $900'], getaway: ['💰 도주 미션', '★★★ 수배 상태로 안전가옥까지 도망치세요'] },
    go: '시작', later: '나중에', noCops: '경찰차는 보관할 수 없어요', alreadyOwned: '이미 내 차예요', garageFull: '차고가 꽉 찼어요 (12대)', rareStored: '⭐ 희귀차 컬렉션 추가! 보너스 +$500', stored: '차고에 보관했어요',
    noCash: '돈이 부족해요', bought: n => `${n} 구입!`, storeFirst: '먼저 이 차를 차고에 보관(내 차로 등록)하세요', noDamage: '수리할 곳이 없어요',
    owned: '내 차', notOwned: '내 차 아님', store: '이 차 보관하기', repair: '수리', myCars: '내 차고', takeOut: '꺼내서 타기', spd: '속도', acc: '가속',
    up_eng: '엔진', up_grip: '핸들링', up_nos: '니트로', up_arm: '차체 강화', paintCost: '도색 1회 $150', colNote: '도시 곳곳에 숨은 희귀차를 찾아 차고에 보관하세요', hidden: '어딘가에 숨어 있어요',
    gMain: '차고', gShop: '구입', gTune: '튜닝', gPaint: '도색', gCol: '컬렉션', close: '나가기', pause: '일시정지', resume: '계속하기', title: '타이틀로', sound: '소리',
    help: '<b>PC</b> · 걷기/운전 WASD·방향키 · 탑승/하차 E · 드리프트 Space · 니트로/달리기 Shift · 일시정지 Esc<br><b>휴대폰</b> · 왼쪽 조이스틱을 가고 싶은 방향으로 · 🚗 탑승/하차 · 🛞 드리프트 · ⚡ 니트로 · ✋ 브레이크',
    note: '게임 속 돈($)은 게임 안에서만 쓰여요. QUXO 코인과는 관계없어요.' },
  en: { start: 'Start', cont: 'Continue', newGame: 'New game', howto: 'Controls', beta: 'Beta', tagline: 'Rule the neon city. Run missions, lose the cops, collect rare rides.',
    enterHint: 'Enter: E / 🚗', wreckedHint: 'Car is wrecked. Exit with E / 🚪', tooFast: 'Too fast! Stop before getting out', rareFound: n => `⭐ Rare car "${n}" found! Store it at the garage (🔧) to collect it`,
    wantedUp: 'Wanted!', escaped: 'You lost the cops!', busted: 'BUSTED', bustedSub: n => `Released from the station · fine -$${n}`, bustedFail: 'You got busted', wrecked: 'Your car is wrecked!',
    passed: 'Mission passed!', failed: 'Mission failed', taxiLate: 'The passenger got out angry', timeUp: 'Out of time', leftCar: 'You left the car too long', needCar: 'Arrive in a car to start', loseCopsFirst: 'Lose the cops first',
    taxiPick: n => `🚕 Fare ${n}/5 · stop at the yellow marker`, taxiDrop: '🚕 Drive the passenger to the drop-off', fare: n => `🚕 Fare +$${n}`, taxiAll: '5-fare bonus',
    delivTo: n => `📦 Drop ${n}/3 · stop at the marker`, delivAll: 'All 3 delivered', getawayGo: '💰 Escape to the safehouse (🏠)!', safeHome: 'Safehouse reached, wanted level cleared',
    raceReady: '🏁 Get ready!', raceStat: (a, b, p) => `🏁 Checkpoint ${a}/${b} · Position ${p}`, race1: '1st place!', race2: '2nd place', race3: 'You finished 3rd',
    offer: { taxi: ['🚕 Taxi', 'Pick up and drop off 5 passengers in time'], deliv: ['📦 Delivery', 'Deliver to 3 places before time runs out'], race: ['🏁 Street race', 'Checkpoint race vs 2 rivals. 1st pays $900'], getaway: ['💰 Getaway', 'Start at ★★★ and escape to the safehouse'] },
    go: 'Start', later: 'Later', noCops: 'You can’t store police cars', alreadyOwned: 'Already yours', garageFull: 'Garage is full (12)', rareStored: '⭐ Rare car collected! Bonus +$500', stored: 'Stored in your garage',
    noCash: 'Not enough cash', bought: n => `Bought ${n}!`, storeFirst: 'Store this car first to make it yours', noDamage: 'Nothing to repair',
    owned: 'Yours', notOwned: 'Not yours', store: 'Store this car', repair: 'Repair', myCars: 'My garage', takeOut: 'Drive it', spd: 'Speed', acc: 'Accel',
    up_eng: 'Engine', up_grip: 'Handling', up_nos: 'Nitro', up_arm: 'Armor', paintCost: 'Paint job $150', colNote: 'Find rare cars hidden around the city and store them', hidden: 'Hidden somewhere',
    gMain: 'Garage', gShop: 'Buy', gTune: 'Tune', gPaint: 'Paint', gCol: 'Collection', close: 'Leave', pause: 'Paused', resume: 'Resume', title: 'Title', sound: 'Sound',
    help: '<b>PC</b> · Move/drive WASD·arrows · Enter/exit E · Drift Space · Nitro/run Shift · Pause Esc<br><b>Phone</b> · Push the left stick where you want to go · 🚗 enter/exit · 🛞 drift · ⚡ nitro · ✋ brake',
    note: 'In-game cash ($) only works inside the game. It has nothing to do with QUXO tokens.' } };
function L(k, ...a) { const v = (STR[LANG] || STR.en)[k]; return typeof v === 'function' ? v(...a) : (v ?? k); }
const $ = id => document.getElementById(id);

// ---------- input ----------
const keys = {}; let actQ = false;
addEventListener('keydown', e => { if (e.repeat) return; keys[e.code] = true; if (e.code === 'KeyE' || e.code === 'Enter') actQ = true; if (e.code === 'Escape') togglePause(); if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault(); });
addEventListener('keyup', e => { keys[e.code] = false; });
const joy = { on: false, id: null, cx: 0, cy: 0, x: 0, y: 0 }, tb = { hand: 0, boost: 0, brake: 0 };
const input = { read() {
  const k = c => keys[c] ? 1 : 0;
  const kx = k('KeyD') + k('ArrowRight') - k('KeyA') - k('ArrowLeft'), ky = k('KeyS') + k('ArrowDown') - k('KeyW') - k('ArrowUp');
  const a = actQ; actQ = false;
  if (joy.on || tb.hand || tb.boost || tb.brake) return { joy: true, mx: joy.x, my: joy.y, hand: tb.hand, boost: tb.boost, brake: tb.brake, actionPressed: a };
  const m = Math.hypot(kx, ky) || 1;
  return { joy: false, mx: kx / m, my: ky / m, steer: kx, gas: ky < 0, rev: ky > 0, hand: k('Space'), boost: k('ShiftLeft') || k('ShiftRight'), actionPressed: a };
} };
function setupTouch() {
  const pad = $('stick'), knob = $('knob');
  const R = 56;
  const move = (t) => { let dx = t.clientX - joy.cx, dy = t.clientY - joy.cy; const d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d; } joy.x = dx / R; joy.y = dy / R; knob.style.transform = `translate(${dx}px,${dy}px)`; };
  pad.addEventListener('touchstart', e => { const t = e.changedTouches[0]; const r = pad.getBoundingClientRect(); joy.on = true; joy.id = t.identifier; joy.cx = r.left + r.width / 2; joy.cy = r.top + r.height / 2; move(t); e.preventDefault(); }, { passive: false });
  pad.addEventListener('touchmove', e => { for (const t of e.changedTouches) if (t.identifier === joy.id) move(t); e.preventDefault(); }, { passive: false });
  const end = e => { for (const t of e.changedTouches) if (t.identifier === joy.id) { joy.on = false; joy.x = joy.y = 0; knob.style.transform = ''; } };
  pad.addEventListener('touchend', end); pad.addEventListener('touchcancel', end);
  const hold = (id, key) => { const b = $(id); b.addEventListener('touchstart', e => { tb[key] = 1; b.classList.add('on'); e.preventDefault(); }, { passive: false }); const up = () => { tb[key] = 0; b.classList.remove('on'); }; b.addEventListener('touchend', up); b.addEventListener('touchcancel', up); };
  hold('bHand', 'hand'); hold('bBoost', 'boost'); hold('bBrake', 'brake');
  $('bAct').addEventListener('touchstart', e => { actQ = true; e.preventDefault(); }, { passive: false });
  $('bAct').addEventListener('click', () => { actQ = true; });
}
const isTouch = matchMedia('(pointer:coarse)').matches;
addEventListener('touchstart', () => document.body.classList.add('touch'), { once: true, passive: true });

// ---------- HUD ----------
let toastT = 0, bigT = 0, hintTxt = '';
function toast(t, ms = 1800) { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), ms); }
function bigMsg(t, sub, col, ms = 2400) { const el = $('big'); el.innerHTML = `<b style="color:${col}">${t}</b>${sub ? `<span>${sub}</span>` : ''}`; el.classList.add('on'); clearTimeout(bigT); bigT = setTimeout(() => el.classList.remove('on'), ms); }
function hint(t) { if (t === hintTxt) return; hintTxt = t; $('hint').textContent = t; $('hint').classList.toggle('on', !!t); }
function setMissionText(t) { $('mtext').textContent = t; $('mission').classList.toggle('on', !!t); }
function showOffer(m) {
  if (m.type === 'garage') return;
  const [t, d] = L('offer')[m.type]; $('oTitle').textContent = t; $('oDesc').textContent = d; $('offer').classList.add('on');
  $('oGo').onclick = () => startMission(m.type); $('oNo').onclick = () => { hideOffer(); offerCool = 6; };
}
function hideOffer() { $('offer').classList.remove('on'); }
addEventListener('keydown', e => { if (e.code === 'Enter' && $('offer').classList.contains('on') && offer) startMission(offer.type); });
const mini = $('mini'), mctx = mini.getContext('2d');
function drawHUD(dt) {
  if (paused && !$('title').hidden) return;
  $('cash').textContent = '$' + save.cash.toLocaleString();
  const st = $('stars'); const s = '★'.repeat(wanted.stars) + '☆'.repeat(5 - wanted.stars);
  if (st.textContent !== s) st.textContent = s;
  st.classList.toggle('hot', wanted.stars > 0 && Math.floor(time * 3) % 2 === 0 && time - wanted.lastSeen > 3);
  const c = player.car;
  $('dash').classList.toggle('on', !!c);
  if (c) { $('spd').textContent = Math.round(c.speed / 9.2); $('hpbar').style.width = c.hp + '%'; $('nosbar').style.width = c.nitroFuel * 100 + '%'; $('hpbar').style.background = c.hp < 35 ? '#ff3b5c' : '#3bff9b'; }
  if (mission && mission.timer !== undefined) { $('mtimer').textContent = Math.max(0, Math.ceil(mission.timer)) + 's'; $('mtimer').hidden = false; } else $('mtimer').hidden = true;
  // minimap
  const Z = 2, sz = mini.width, p = me(), span = 70;
  mctx.setTransform(1, 0, 0, 1, 0, 0); mctx.fillStyle = '#0b2a4a'; mctx.fillRect(0, 0, sz, sz);
  const sc = sz / (span * Z);
  mctx.setTransform(sc, 0, 0, sc, sz / 2 - p.x / T * Z * sc, sz / 2 - p.y / T * Z * sc);
  mctx.drawImage(MINI, 0, 0);
  const dot = (o, col, r) => { mctx.fillStyle = col; mctx.beginPath(); mctx.arc(o.x / T * Z, o.y / T * Z, r / sc, 0, 7); mctx.fill(); };
  for (const m of activeMarkers()) dot(m, (MK[m.type] || MK.target)[1], 5);
  if (!mission) dot(GARAGE, '#36f1ff', 4);
  for (const o of cars) if (o.role === 'cop') dot(o, Math.floor(time * 6) % 2 ? '#ff2a3a' : '#2a6bff', 3.5); else if (o.role === 'racer') dot(o, o.color, 3);
  mctx.setTransform(1, 0, 0, 1, 0, 0);
  mctx.save(); mctx.translate(sz / 2, sz / 2); mctx.rotate(player.onFoot ? player.a : c.a);
  mctx.fillStyle = '#fff'; mctx.beginPath(); mctx.moveTo(0, -7); mctx.lineTo(5, 5); mctx.lineTo(-5, 5); mctx.closePath(); mctx.fill(); mctx.restore();
  // off-screen target arrow
  const arr = $('arrow'), tg = mission && mission.target;
  if (tg && !onScreen(tg, -40)) {
    const s2 = toScreen(tg), ang = Math.atan2(s2.y - VH / 2, s2.x - VW / 2), r = Math.min(VW, VH) * .38;
    arr.style.transform = `translate(${VW / 2 + Math.cos(ang) * r - 22}px,${VH / 2 + Math.sin(ang) * r - 22}px) rotate(${ang}rad)`;
    arr.querySelector('span').textContent = Math.round(dist(me(), tg) / T * 4) + 'm'; arr.querySelector('span').style.transform = `rotate(${-ang}rad)`;
    arr.hidden = false;
  } else arr.hidden = true;
}

// ---------- sound (tiny Web Audio synth) ----------
let AC = null, eng = null, muted = false; try { muted = localStorage.getItem('neonOutlaws.mute') === '1'; } catch {}
function audio() { if (AC) return; try { AC = new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), f = AC.createBiquadFilter(), g = AC.createGain(); o.type = 'sawtooth'; f.type = 'lowpass'; f.frequency.value = 500; g.gain.value = 0; o.connect(f); f.connect(g); g.connect(AC.destination); o.start(); eng = { o, f, g }; const s = AC.createOscillator(), sg = AC.createGain(); s.type = 'sine'; sg.gain.value = 0; s.connect(sg); sg.connect(AC.destination); s.start(); eng.s = s; eng.sg = sg; } catch {} }
function engineSound() {
  if (!AC || !eng) return;
  const c = player.car, t = AC.currentTime;
  const on = !muted && c && c.hp > 0 && !paused;
  eng.o.frequency.setTargetAtTime(on ? 38 + c.speed / 7 + (c.throttle > 0 ? 12 : 0) : 30, t, .08);
  eng.g.gain.setTargetAtTime(on ? .035 + Math.min(.04, c.speed / 20000) : 0, t, .1);
  const cop = !muted && !paused && wanted.stars > 0 && cars.some(o => o.role === 'cop' && dist(o, me()) < 700);
  eng.s.frequency.setTargetAtTime(Math.floor(time * 1.6) % 2 ? 960 : 720, t, .05);
  eng.sg.gain.setTargetAtTime(cop ? .025 : 0, t, .15);
}
function sfx(name, v = 1) {
  if (!AC || muted) return;
  const t = AC.currentTime, o = AC.createOscillator(), g = AC.createGain(); o.connect(g); g.connect(AC.destination);
  const P = { door: [180, 120, .08, 'square', .05], crash: [90, 40, .25, 'sawtooth', Math.min(.2, v / 1500)], cash: [880, 1320, .18, 'sine', .07], fail: [300, 120, .5, 'triangle', .08], start: [520, 780, .2, 'sine', .07], cp: [700, 1100, .12, 'sine', .07], beep: [600, 600, .15, 'square', .05], go: [900, 900, .35, 'square', .06], alert: [500, 900, .3, 'square', .05], busted: [200, 90, .7, 'sawtooth', .07] }[name];
  if (!P) return; o.type = P[3]; o.frequency.setValueAtTime(P[0], t); o.frequency.exponentialRampToValueAtTime(P[1], t + P[2]);
  g.gain.setValueAtTime(P[4], t); g.gain.exponentialRampToValueAtTime(.0001, t + P[2] + .05); o.start(t); o.stop(t + P[2] + .1);
}

// ---------- menus & boot ----------
function togglePause() {
  if (!$('title').hidden || !$('garage').hidden) return;
  paused = !paused; $('pause').hidden = !paused; last = performance.now();
}
function applyLang() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-l]').forEach(e => e.innerHTML = L(e.dataset.l));
}
function begin(fresh) {
  audio();
  if (fresh) { try { localStorage.removeItem(SAVE_KEY); } catch {} location.reload(); return; }
  $('title').hidden = true; paused = false; last = performance.now();
  if (!player.car && player.onFoot && player.x === 0) {
    const e = save.owned[0];
    const c = makeCar(e.kind, GARAGE.x, GARAGE.y + 30, Math.PI, { color: e.color, up: e.up, entry: e, role: 'parked', rare: e.rare });
    cars.push(c); player.x = GARAGE.x + 60; player.y = GARAGE.y + 30; camX = player.x; camY = player.y;
    if (!save.tut) { save.tut = 1; persist(); setTimeout(() => bigMsg('NEON OUTLAWS', L('enterHint'), '#36f1ff', 3200), 400); }
  }
}
function boot() {
  buildTextures(); buildMinimap(); applyLang(); setupTouch();
  document.body.classList.toggle('touch', isTouch);
  const has = (() => { try { return !!localStorage.getItem(SAVE_KEY); } catch { return false; } })();
  $('tStart').textContent = has ? L('cont') : L('start');
  $('tNew').hidden = !has;
  $('tStart').onclick = () => begin(false); $('tNew').onclick = () => { if (confirm(LANG === 'ko' ? '진행 상황을 지우고 처음부터 할까요?' : 'Erase progress and start over?')) begin(true); };
  $('lang').value = LANG; $('lang').onchange = e => { LANG = e.target.value; try { localStorage.setItem('quxo-lang', LANG); } catch {} applyLang(); $('tStart').textContent = has ? L('cont') : L('start'); };
  $('bPause').onclick = togglePause; $('pResume').onclick = togglePause;
  $('pTitle').onclick = () => { persist(); location.reload(); };
  $('pSound').onclick = () => { muted = !muted; try { localStorage.setItem('neonOutlaws.mute', muted ? '1' : '0'); } catch {} $('pSound').textContent = (muted ? '🔇 ' : '🔊 ') + L('sound'); };
  $('pSound').textContent = (muted ? '🔇 ' : '🔊 ') + L('sound');
  $('gClose').onclick = closeGarage;
  document.querySelectorAll('#garage [data-tab]').forEach(b => b.onclick = () => renderGarage(b.dataset.tab));
  // idle camera drift behind the title
  camX = (S * 4 + 1) * T; camY = (S * 4 + 1) * T; zoom = .8;
  requestAnimationFrame(frame);
}
boot();

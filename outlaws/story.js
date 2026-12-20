// NEON OUTLAWS · progression: levels, story chapters, daily challenges, achievements, drift scoring
'use strict';
// ---------- levels ----------
const xpNeed = lv => 120 * lv + 40 * lv * lv;
const LV_REQ = { hatch: 1, sedan: 1, van: 1, taxi: 2, pickup: 3, suv: 4, roadster: 6, muscle: 7, drift: 9, sports: 11, super: 14 };
function addXP(n) {
  if (!save.lv) { save.lv = 1; save.xp = 0; }
  save.xp += n;
  while (save.xp >= xpNeed(save.lv)) {
    save.xp -= xpNeed(save.lv); save.lv++;
    const bonus = 100 * save.lv; save.cash += bonus;
    setTimeout(() => bigMsg('LEVEL ' + save.lv, L('lvUp', bonus), '#ffd23b', 2600), 2500);
    sfx('cash'); ev('level', save.lv);
  }
}

// ---------- story ----------
// each mission: type + params; brief text is what LUNA says before it starts
const STORY = [
  { d: 0, title: { ko: '1장 · 다운타운의 신입', en: 'Ch.1 · New in Downtown' }, unlock: 1, ms: [
    { t: 'deliv', p: { n: 2, mul: 1.5 }, pay: 300, xp: 120, ko: ['첫 배달', '환영해, 신입. 나는 루나. 이 도시에선 운전 실력이 곧 이름값이야. 소포 두 개부터 배달해 봐.'], en: ['First run', 'Welcome, rookie. I’m Luna. In this city your driving is your name. Start with two packages.'] },
    { t: 'taxi', p: { n: 3 }, pay: 350, xp: 150, ko: ['밤의 택시', '손님 세 명을 제시간에 모셔. 팁은 네 거야.'], en: ['Night cab', 'Get three passengers where they’re going on time. Keep the tips.'] },
    { t: 'race', p: { cps: 6, rivals: [['hatch', '#ffd23b'], ['sedan', '#ff3b5c']], skill: .82 }, pay: 500, xp: 200, ko: ['첫 레이스', '길거리 레이서들이 신입을 깔보고 있어. 이겨서 조용하게 만들어.'], en: ['First race', 'The street racers think you’re a joke. Beat them.'] },
    { t: 'escape', p: { stars: 2 }, pay: 450, xp: 200, ko: ['열기 식히기', '경찰이 너를 눈여겨보기 시작했어. ★★ 수배를 따돌려 봐.'], en: ['Cool off', 'The cops have noticed you. Shake off a ★★ wanted level.'] },
    { t: 'steal', p: { kind: 'roadster', color: '#2f6bff', stars: 1 }, pay: 800, xp: 300, ko: ['수집가의 클래식', '부자 수집가가 아끼는 클래식카가 시내에 세워져 있대. 차고까지 몰고 와. 차가 망가지면 안 돼.'], en: ['The collector', 'A rich collector’s classic is parked downtown. Bring it to the garage in one piece.'] }] },
  { d: 1, title: { ko: '2장 · 네온 하이츠', en: 'Ch.2 · Neon Heights' }, unlock: 2, ms: [
    { t: 'drift', p: { score: 3000, time: 70 }, pay: 600, xp: 250, ko: ['드리프트 쇼', '하이츠 사람들은 쇼를 좋아해. 70초 안에 드리프트 3,000점! (🛞 / Space)'], en: ['Drift show', 'Heights folks love a show. 3,000 drift points in 70s! (🛞 / Space)'] },
    { t: 'follow', p: { time: 45, cruise: 330 }, pay: 650, xp: 260, ko: ['미행', '검은 세단을 따라가. 너무 멀어지면 놓쳐. 45초만 버텨.'], en: ['Tail', 'Follow the black sedan. Don’t lose it for 45 seconds.'] },
    { t: 'trial', p: { cps: 7 }, pay: 600, xp: 250, ko: ['타임 어택', '체크포인트 7개, 혼자 달리는 시간 싸움이야.'], en: ['Time attack', 'Seven checkpoints, just you and the clock.'] },
    { t: 'deliv', p: { n: 4, mul: 1.1 }, pay: 700, xp: 280, ko: ['배달 러시', '오늘 밤은 주문이 밀렸어. 네 곳, 서둘러.'], en: ['Delivery rush', 'Orders are piling up. Four drops, hurry.'] },
    { t: 'takedown', p: { kind: 'muscle', color: '#ff7a1a', time: 75 }, pay: 900, xp: 320, ko: ['라이벌 사냥', '주황색 머슬카가 우리 구역을 휘젓고 다녀. 들이받아서 멈춰 세워!'], en: ['Rival hunt', 'An orange muscle car is wrecking our turf. Ram it until it stops!'] },
    { t: 'race', p: { cps: 9, rivals: [['sports', '#36f1ff'], ['muscle', '#ff3b5c']], skill: .94 }, pay: 1200, xp: 400, ko: ['하이츠 그랑프리', '하이츠 최고의 레이서 둘과 붙는 진짜 레이스야. 이기면 하버로 가는 길이 열려.'], en: ['Heights Grand Prix', 'The two best racers in the Heights. Win and the road to the Harbor opens.'] }] },
  { d: 2, title: { ko: '3장 · 하버', en: 'Ch.3 · Harbor' }, unlock: 3, ms: [
    { t: 'deliv', p: { n: 3, mul: 1, stars: 1 }, pay: 800, xp: 320, ko: ['급송 화물', '항구 급송 화물 세 개. 경찰이 냄새를 맡았으니 조심해.'], en: ['Hot cargo', 'Three urgent harbor drops. The cops are sniffing around.'] },
    { t: 'escape', p: { stars: 3 }, pay: 900, xp: 350, ko: ['경찰의 덫', '함정이었어! ★★★ 추격을 따돌려.'], en: ['The trap', 'It was a setup! Lose the ★★★ chase.'] },
    { t: 'taxi', p: { n: 5 }, pay: 900, xp: 360, ko: ['택시 마라톤', '부두 노동자들 퇴근 시간이야. 다섯 명 모셔.'], en: ['Cab marathon', 'Shift change at the docks. Five fares.'] },
    { t: 'follow', p: { time: 60, cruise: 420 }, pay: 1000, xp: 380, ko: ['미행 2', '이번 목표는 빨라. 60초 동안 놓치지 마.'], en: ['Tail 2', 'This one’s fast. Stay on it for 60 seconds.'] },
    { t: 'drift', p: { score: 6000, time: 75 }, pay: 1000, xp: 380, ko: ['부두 드리프트', '컨테이너 사이로 드리프트 6,000점.'], en: ['Dock drift', '6,000 drift points between the containers.'] },
    { t: 'getaway', p: { stars: 4 }, pay: 1500, xp: 500, ko: ['하버 탈출', '★★★★ 상태로 은신처까지 도망쳐. 성공하면 선셋 비치가 열려.'], en: ['Harbor breakout', 'Escape to the hideout at ★★★★. Make it and Sunset Beach opens.'] }] },
  { d: 3, title: { ko: '4장 · 선셋 비치', en: 'Ch.4 · Sunset Beach' }, unlock: -1, ms: [
    { t: 'trial', p: { cps: 9 }, pay: 1100, xp: 420, ko: ['해변 타임어택', '해안도로를 따라 체크포인트 9개.'], en: ['Beach time attack', 'Nine checkpoints along the coast.'] },
    { t: 'steal', p: { kind: 'super', color: '#ffffff', stars: 2 }, pay: 2000, xp: 550, ko: ['하얀 슈퍼카', '비치 클럽 앞의 하얀 슈퍼카. 차고까지. 경찰이 바로 붙을 거야.'], en: ['White supercar', 'The white supercar by the beach club. Garage. Cops will be on you.'] },
    { t: 'takedown', p: { kind: 'sports', color: '#ffd23b', time: 80 }, pay: 1600, xp: 520, ko: ['테이크다운', '노란 스포츠카가 루나를 배신했어. 멈춰 세워.'], en: ['Takedown', 'The yellow sports car betrayed Luna. Stop it.'] },
    { t: 'race', p: { cps: 10, rivals: [['super', '#9b4bff'], ['sports', '#3bff7a']], skill: .98 }, pay: 2200, xp: 650, ko: ['비치 레이스', '슈퍼카들과의 해변 레이스.'], en: ['Beach race', 'A beach race against supercars.'] },
    { t: 'escape', p: { stars: 5 }, pay: 2500, xp: 800, ko: ['최후의 도주', '도시 전체가 너를 쫓아. ★★★★★를 살아남아.'], en: ['Last run', 'The whole city is after you. Survive ★★★★★.'] }] },
  { d: 0, title: { ko: '5장 · 도시의 전설', en: 'Ch.5 · City Legend' }, unlock: -1, ms: [
    { t: 'deliv', p: { n: 5, mul: 1.05 }, pay: 2000, xp: 700, ko: ['루나의 부탁', '마지막으로 부탁할게. 도시 끝에서 끝까지 다섯 곳.'], en: ['Luna’s favor', 'One last favor. Five drops across the whole city.'] },
    { t: 'race', p: { cps: 12, rivals: [['super', '#ffd23b'], ['super', '#ff3fa4']], skill: 1.02 }, pay: 5000, xp: 1500, ko: ['킹 오브 네온', '도시 최강자 둘과 마지막 레이스. 이기면 넌 이 도시의 전설이야.'], en: ['King of Neon', 'The final race against the city’s best. Win and you’re a legend.'] }] },
];
const STORY_TOTAL = STORY.reduce((a, c) => a + c.ms.length, 0);
function storyPos() { if (!save.story) save.story = { ch: 0, m: 0 }; return save.story; }
function storyCur() { const s = storyPos(); const ch = STORY[s.ch]; return ch ? { ch, m: ch.ms[s.m], s } : null; }
function storyDoneCount() { const s = storyPos(); let n = 0; for (let i = 0; i < s.ch; i++) n += STORY[i].ms.length; return n + (STORY[s.ch] ? s.m : 0); }
let STORY_SPOT = null;
function storySpot() { // Luna waits at a fixed spot in the chapter's district
  const cur = storyCur(); if (!cur) return null;
  const key = storyPos().ch;
  if (STORY_SPOT && STORY_SPOT.key === key) return STORY_SPOT;
  const centers = [[2, 2], [7, 2], [2, 7], [8, 8]];
  const [ci, cj] = centers[cur.ch.d];
  const p = nodePos(ci, cj), o = laneOffset(1);
  STORY_SPOT = { key, x: p.x + T * 3, y: p.y + o[1], type: 'story' };
  return STORY_SPOT;
}
function storyAdvance() {
  const s = storyPos(), ch = STORY[s.ch];
  s.m++;
  if (s.m >= ch.ms.length) {
    if (ch.unlock > 0) { unlockDistrict(ch.unlock); }
    s.ch++; s.m = 0; STORY_SPOT = null;
    if (!STORY[s.ch]) { setTimeout(() => bigMsg(L('legend'), L('legendSub'), '#ffd23b', 4200), 2600); ev('storyDone', 1); }
    else setTimeout(() => bigMsg(STORY[s.ch].title[LANG] || STORY[s.ch].title.en, L('newChapter'), '#ff3fa4', 3600), 2600);
  }
  persist();
}
function unlockDistrict(d) {
  if (unlocked[d]) return;
  unlocked[d] = true; save.unlocked = unlocked.slice();
  applyFences(); buildMinimap(); placeDistrictMarkers(d);
  setTimeout(() => bigMsg(L('opened'), DISTRICTS[d][LANG] || DISTRICTS[d].en, DISTRICTS[d].col, 3400), 1200);
}
if (Array.isArray(save.unlocked)) { save.unlocked.forEach((v, i) => unlocked[i] = !!v || i === 0); applyFences(); }

// ---------- daily challenges ----------
const DAILY_POOL = [
  { id: 'fare5', ev: 'fare', n: 5, cash: 400, xp: 150, ko: '택시 손님 5명 태우기', en: 'Drive 5 taxi fares' },
  { id: 'deliv6', ev: 'drop', n: 6, cash: 400, xp: 150, ko: '배달 6곳 완료', en: 'Complete 6 deliveries' },
  { id: 'win1', ev: 'raceWin', n: 1, cash: 500, xp: 180, ko: '레이스 1승', en: 'Win a race' },
  { id: 'drift5k', ev: 'drift', n: 5000, cash: 400, xp: 160, ko: '드리프트 누적 5,000점', en: 'Score 5,000 drift points' },
  { id: 'esc3', ev: 'escape3', n: 1, cash: 600, xp: 200, ko: '★★★ 이상에서 경찰 따돌리기', en: 'Escape a ★★★+ chase' },
  { id: 'nos30', ev: 'nitro', n: 30, cash: 300, xp: 120, ko: '니트로 30초 사용', en: 'Use nitro for 30s' },
  { id: 'km10', ev: 'km', n: 10, cash: 300, xp: 120, ko: '10km 주행', en: 'Drive 10 km' },
  { id: 'miss3', ev: 'mission', n: 3, cash: 500, xp: 180, ko: '아무 미션 3개 성공', en: 'Pass any 3 missions' },
  { id: 'near', ev: 'rareSpot', n: 1, cash: 400, xp: 150, ko: '희귀차 1대 찾아 타기', en: 'Find and drive a rare car' },
];
function today() { return new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10); }
function dailies() {
  const d = today();
  if (!save.daily || save.daily.date !== d) {
    let h = 0; for (const ch of d) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
    const pool = DAILY_POOL.slice(), ids = [];
    while (ids.length < 3) { h = (h * 1103515245 + 12345) >>> 0; ids.push(pool.splice(h % pool.length, 1)[0].id); }
    save.daily = { date: d, ids, prog: {}, done: [] };
  }
  return save.daily;
}
// ---------- achievements ----------
const ACH = [
  ['m1', '첫 미션', 'First mission', s => s.stats.missions >= 1], ['m25', '미션 25개', '25 missions', s => s.stats.missions >= 25], ['m100', '미션 100개', '100 missions', s => s.stats.missions >= 100],
  ['t25', '택시 기사', 'Cabbie (25 fares)', s => s.stats.taxi >= 25], ['w5', '레이서 (5승)', 'Racer (5 wins)', s => s.stats.wins >= 5], ['w25', '레이스 킹 (25승)', 'Race king (25 wins)', s => s.stats.wins >= 25],
  ['b1', '첫 체포', 'First bust', s => s.stats.busted >= 1], ['e5', '★5 탈출', 'Escape ★5', s => s.stats.esc5 >= 1], ['d10k', '드리프트 10,000 (한 번에)', '10,000 drift combo', s => s.stats.driftBest >= 10000],
  ['own5', '차 5대 보유', 'Own 5 cars', s => s.owned.length >= 5], ['own12', '차고 가득', 'Full garage', s => s.owned.length >= 12], ['maxup', '풀튜닝', 'Fully tuned car', s => s.owned.some(o => ['eng', 'grip', 'nos', 'arm'].every(k => (o.up[k] || 0) >= 3))],
  ['r4', '희귀차 4대', '4 rare cars', s => s.rares.length >= 4], ['r8', '희귀차 컬렉터', 'All rare cars', s => s.rares.length >= 8],
  ['lv10', '레벨 10', 'Level 10', s => (s.lv || 1) >= 10], ['lv25', '레벨 25', 'Level 25', s => (s.lv || 1) >= 25],
  ['km50', '50km 주행', 'Drive 50 km', s => (s.stats.km || 0) >= 50], ['km300', '300km 주행', 'Drive 300 km', s => (s.stats.km || 0) >= 300],
  ['ch2', '네온 하이츠 입성', 'Reach Neon Heights', s => (s.story || {}).ch >= 1], ['ch4', '선셋 비치 입성', 'Reach Sunset Beach', s => (s.story || {}).ch >= 3], ['legend', '도시의 전설', 'City legend', s => (s.story || {}).ch >= STORY.length],
  ['daily10', '도전과제 10개', '10 daily challenges', s => (s.stats.dailies || 0) >= 10], ['rich', '부자 ($50,000)', 'Rich ($50,000)', s => s.cash >= 50000],
];
function checkAch() {
  if (!save.ach) save.ach = [];
  for (const [id, ko, en, test] of ACH) if (!save.ach.includes(id) && test(save)) {
    save.ach.push(id); save.cash += 250; addXP(100);
    toast('🏆 ' + (LANG === 'ko' ? ko : en) + ' · +$250', 3000); sfx('cash');
  }
}
// ---------- events ----------
function ev(type, n = 1) {
  const D = dailies();
  for (const id of D.ids) {
    const c = DAILY_POOL.find(x => x.id === id);
    if (c.ev !== type || D.done.includes(id)) continue;
    D.prog[id] = (D.prog[id] || 0) + n;
    if (D.prog[id] >= c.n) { D.done.push(id); save.cash += c.cash; addXP(c.xp); save.stats.dailies = (save.stats.dailies || 0) + 1; toast('✅ ' + (LANG === 'ko' ? c.ko : c.en) + ' · +$' + c.cash, 3200); sfx('cash'); }
  }
  checkAch();
}
// ---------- drift scoring ----------
const drift = { combo: 0, idle: 0, mult: 1 };
function stepDrift(dt) {
  const c = player.car;
  if (!c || c.hp <= 0) { bankDrift(); return; }
  const sliding = c.slide > 95 && c.speed > 150;
  if (sliding) { drift.idle = 0; drift.combo += c.slide * dt * (c.speed / 320) * drift.mult; drift.mult = Math.min(5, drift.mult + dt * .35); }
  else if (drift.combo > 0) { drift.idle += dt; if (drift.idle > .8) bankDrift(); }
  const el = $('drift');
  if (drift.combo > 40) { el.textContent = `DRIFT ${Math.round(drift.combo).toLocaleString()}  ×${drift.mult.toFixed(1)}`; el.classList.add('on'); } else el.classList.remove('on');
}
function bankDrift(lost) {
  if (drift.combo < 40) { drift.combo = 0; drift.mult = 1; return; }
  const pts = Math.round(drift.combo);
  drift.combo = 0; drift.mult = 1; drift.idle = 0;
  if (lost) { toast(L('driftLost'), 1200); return; }
  save.stats.driftBest = Math.max(save.stats.driftBest || 0, pts);
  if (mission && mission.type === 'drift') mission.score += pts;
  const cash = Math.floor(pts / 50); if (cash > 0) { save.cash += cash; toast(`DRIFT +${pts.toLocaleString()} · +$${cash}`, 1400); }
  ev('drift', pts);
}

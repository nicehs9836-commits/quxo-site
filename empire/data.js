'use strict';
// Entangled Ages · PART 1 data: cultures, nations, units, buildings, research.
// Sprite keys: pNN = prehistoric image NN, bNN = bronze image NN (see art.json).

const CULTURES = [
  { id: 'korea',  name: ['한반도 신석기', 'Korean Neolithic'], spr: 1,  land: 'p78', bonus: { food: 0.15 }, txt: ['강가·바다에서 식량 +15%', 'Food gathering +15%'], next: 6 },
  { id: 'jomon',  name: ['조몬', 'Jōmon'],                   spr: 7,  land: 'p79', bonus: { wood: 0.20 }, txt: ['숲 채집 나무 +20%', 'Wood gathering +20%'], next: 6 },
  { id: 'yangshao', name: ['양사오 (황하)', 'Yangshao (Yellow River)'], spr: 13, land: 'p80', bonus: { farm: 0.20 }, txt: ['조·기장 농사 +20%', 'Farming +20%'], next: 4 },
  { id: 'hemudu', name: ['허무두 (장강)', 'Hemudu (Yangtze)'], spr: 19, land: 'p81', bonus: { farm: 0.15, farmCost: 0.3 }, txt: ['벼농사 +15%, 밭 비용 −30%', 'Farming +15%, farms −30% cost'], next: 5 },
  { id: 'mehrgarh', name: ['메르가르 (인더스 이전)', 'Mehrgarh (pre-Indus)'], spr: 25, land: 'p82', bonus: { stone: 0.20 }, txt: ['돌 채집 +20%', 'Stone gathering +20%'], next: 3 },
  { id: 'anatolia', name: ['서아시아 신석기', 'West Asian Neolithic'], spr: 31, land: 'p83', bonus: { eraCost: 0.2 }, txt: ['거석 신앙: 시대 발전 비용 −20%', 'Megalith faith: next age −20% cost'], next: 0 },
  { id: 'steppe', name: ['초원·동남아 수렵민', 'Steppe & SE Asian hunters'], spr: 37, land: 'p84', bonus: { hunt: 0.30, mil: 0.1 }, txt: ['사냥 +30%, 병사 이동 +10%', 'Hunting +30%, soldiers +10% speed'], next: 7 },
];
// Within a culture: spr+0 man, +1 woman, +2 chief, +3 shaman, +4 warrior, +5 house

const NATIONS = [
  { id: 'sumer',   name: ['수메르', 'Sumer'],             b: 1,  land: 'b78', bonus: { gather: 0.10 }, txt: ['쐐기문자: 모든 채집 +10%', 'Cuneiform: all gathering +10%'], uname: ['방패 창병', 'Shield spearman'] , next3: 0 },
  { id: 'babylon', name: ['바빌로니아', 'Babylonia'],     b: 8,  land: 'b79', bonus: { pop: 10 }, txt: ['함무라비 법전: 인구 한도 +10', 'Code of Hammurabi: +10 population cap'], uname: ['궁수', 'Archer'] , next3: 0 },
  { id: 'hittite', name: ['히타이트', 'Hittites'],        b: 15, land: 'b80', bonus: { atk: 0.10 }, txt: ['초기 철: 병사 공격력 +10%', 'Early iron: soldiers +10% attack'], uname: ['3인승 전차', 'Three-man chariot'] , next3: 1 },
  { id: 'indus',   name: ['인더스 문명', 'Indus'],        b: 22, land: 'b81', bonus: { bcost: 0.15 }, txt: ['계획 도시: 건물 비용 −15%', 'Planned cities: buildings −15% cost'], uname: ['시민 창병', 'Citizen spearman'] , next3: 3 },
  { id: 'shang',   name: ['상(은)', 'Shang'],             b: 29, land: 'b82', bonus: { bronze: 0.30 }, txt: ['청동 제기: 청동 채집 +30%', 'Bronze ritual vessels: bronze +30%'], uname: ['청동 극병', 'Bronze ge-halberdier'] , next3: 5 },
  { id: 'zhou',    name: ['서주', 'Western Zhou'],         b: 36, land: 'b83', bonus: { tax: 1.0 }, txt: ['봉건: 초당 식량 +1', 'Fiefs: +1 food per second'], uname: ['귀족 전차', 'Noble chariot'] , next3: 5 },
  { id: 'gojoseon', name: ['고조선', 'Gojoseon'],         b: 43, land: 'b84', bonus: { fort: 0.25 }, txt: ['산성: 탑·성벽 체력 +25%', 'Mountain forts: towers & walls +25% HP'], uname: ['비파형 동검 전사', 'Lute-dagger warrior'] , next3: 7 },
  { id: 'steppe2', name: ['초원 전차민', 'Steppe charioteers'], b: 50, land: 'b85', bonus: { mil: 0.15, chariot: 0.25 }, txt: ['말: 병사 이동 +15%, 전차 비용 −25%', 'Horses: soldiers +15% speed, chariots −25% cost'], uname: ['바퀴살 경전차', 'Spoked chariot'] , next3: 6 },
];
// Within a nation (b): +0 man, +1 woman, +2 king, +3 priest, +4 soldier, +5 house, +6 landmark
const CHARIOT_NATIONS = { hittite: 1, zhou: 1, steppe2: 1 };

const pad = n => String(n).padStart(2, '0');

// Unit types. h = on-screen height in px at zoom 1 (tile 128×64).
const UNITS = {
  worker:  { hp: 25, atk: 3, rng: 0.9, cd: 1.2, spd: 1.55, h: 86, cost: { f: 50 }, time: 12, worker: 1, name: ['일꾼', 'Villager'] },
  warrior: { hp: 60, atk: 7, rng: 0.9, cd: 1.3, spd: 1.45, h: 94, cost: { f: 55, w: 20 }, time: 16, mil: 1, name: ['전사', 'Warrior'] },
  slinger: { hp: 30, atk: 4, rng: 4.0, cd: 1.6, spd: 1.45, h: 90, cost: { f: 30, s: 25 }, time: 14, mil: 1, ranged: 'stone', name: ['투석병', 'Slinger'], spr: 'p17' },
  archer:  { hp: 32, atk: 5, rng: 5.0, cd: 1.7, spd: 1.45, h: 90, cost: { f: 40, w: 35 }, time: 16, mil: 1, ranged: 'arrow', name: ['궁수', 'Archer'], spr: 'p47' },
  elite:   { hp: 115, atk: 12, rng: 0.9, cd: 1.3, spd: 1.4, h: 100, cost: { f: 70, b: 35 }, time: 20, mil: 1, era: 2, name: ['나라 병사', 'National soldier'] },
  chariot: { hp: 150, atk: 9, rng: 4.0, cd: 1.5, spd: 2.5, h: 112, w: 1.5, cost: { f: 80, w: 60, b: 45 }, time: 26, mil: 1, era: 2, ranged: 'arrow', pop: 2, name: ['전차', 'Chariot'], spr: 'b54' },
};
// Animals (team -1)
const ANIMALS = {
  deer:    { spr: 'p56', hp: 20, atk: 0, spd: 1.9, h: 62, food: 140, flee: 1, name: ['꽃사슴', 'Sika deer'] },
  boar:    { spr: 'p57', hp: 45, atk: 5, rng: 0.9, cd: 1.4, spd: 1.6, h: 52, food: 220, name: ['멧돼지', 'Wild boar'] },
  aurochs: { spr: 'p58', hp: 80, atk: 7, rng: 0.9, cd: 1.6, spd: 1.4, h: 64, food: 320, name: ['오록스', 'Aurochs'] },
  mammoth: { spr: 'p59', hp: 260, atk: 15, rng: 1.1, cd: 2.0, spd: 1.1, h: 112, food: 700, name: ['털매머드', 'Woolly mammoth'] },
  wolf:    { spr: 'p60', hp: 35, atk: 6, rng: 0.9, cd: 1.2, spd: 2.0, h: 50, food: 0, hostile: 1, name: ['늑대', 'Wolf'] },
  tiger:   { spr: 'p66', hp: 110, atk: 12, rng: 0.9, cd: 1.3, spd: 2.0, h: 56, food: 0, hostile: 1, name: ['호랑이', 'Tiger'] },
  goat:    { spr: 'p63', hp: 20, atk: 0, spd: 1.8, h: 56, food: 120, flee: 1, name: ['야생 염소', 'Wild goat'] },
  pheasant:{ spr: 'p67', hp: 6, atk: 0, spd: 1.7, h: 34, food: 50, flee: 1, name: ['꿩', 'Pheasant'] },
};

// Buildings. s = footprint in tiles. drop = resources accepted.
const BUILDS = {
  tc:      { s: 3, hp: 1400, cost: {}, time: 0, drop: 'fwsb', pop: 5, trains: ['worker'], name: ['족장의 마을', 'Chief\'s village'], los: 7, shoot: { atk: 5, rng: 6, cd: 2 } },
  house:   { s: 2, hp: 300, cost: { w: 30 }, time: 18, pop: 20, name: ['집', 'House'] },
  pit:     { s: 2, hp: 320, cost: { w: 50 }, time: 20, drop: 'fwsb', name: ['저장 구덩이', 'Storage pit'], spr: 'p49' },
  farm:    { s: 2, hp: 120, cost: { w: 60 }, time: 14, farm: 1, flat: 1, name: ['밭', 'Field'], spr: 'b70' },
  kiln:    { s: 2, hp: 360, cost: { w: 80, s: 30 }, time: 26, research: ['pottery'], name: ['토기 가마', 'Pottery kiln'], spr: 'p50' },
  workshop:{ s: 2, hp: 420, cost: { w: 90 }, time: 28, trains: ['warrior', 'slinger'], research: ['polish'], name: ['석기 작업장', 'Stone workshop'], spr: 'p51' },
  lodge:   { s: 2, hp: 380, cost: { w: 100, s: 20 }, time: 28, trains: ['archer'], research: ['bow'], name: ['사냥 오두막', 'Hunting lodge'], spr: 'p52' },
  tower:   { s: 1, hp: 380, cost: { w: 70, s: 50 }, time: 30, fort: 1, name: ['나무 망루', 'Watchtower'], spr: 'p53', los: 8, shoot: { atk: 6, rng: 6, cd: 1.6 } },
  wall:    { s: 1, hp: 260, cost: { w: 6 }, time: 5, fort: 1, wall: 1, name: ['목책', 'Palisade'], spr: 'p54' },
  altar:   { s: 2, hp: 500, cost: { s: 150, w: 50 }, time: 40, aura: 0.08, name: ['거석 제단', 'Megalith altar'], spr: 'p55' },
  // Bronze age
  forge:   { s: 2, hp: 600, cost: { w: 150, s: 100 }, time: 34, era: 2, drop: 'b', research: ['bronzearms'], name: ['청동 공방', 'Bronze foundry'], spr: 'b57' },
  barracks:{ s: 2, hp: 700, cost: { w: 160, s: 60 }, time: 34, era: 2, trains: ['elite'], name: ['병영', 'Barracks'], spr: 'b60' },
  stable:  { s: 2, hp: 650, cost: { w: 180, b: 40 }, time: 36, era: 2, trains: ['chariot'], name: ['전차 마구간', 'Chariot stable'], spr: 'b61' },
  granary: { s: 2, hp: 550, cost: { w: 140, s: 60 }, time: 30, era: 2, drop: 'f', research: ['irrigation'], name: ['곡물 창고', 'Granary'], spr: 'b63' },
  market:  { s: 2, hp: 500, cost: { w: 180 }, time: 30, era: 2, market: 1, name: ['장터', 'Market'], spr: 'b62' },
  bwall:   { s: 1, hp: 700, cost: { s: 10 }, time: 7, era: 2, fort: 1, wall: 1, name: ['흙벽돌 성벽', 'Mud-brick wall'], spr: 'b59' },
  landmark:{ s: 3, hp: 2400, cost: { w: 400, s: 400, b: 200 }, time: 90, era: 2, landmark: 1, aura: 0.15, name: ['나라의 상징', 'National landmark'] },
};
const BUILD_ORDER = { 1: ['house', 'pit', 'farm', 'kiln', 'workshop', 'lodge', 'tower', 'wall', 'altar'], 2: ['house', 'pit', 'farm', 'granary', 'forge', 'barracks', 'stable', 'market', 'tower', 'bwall', 'landmark'] };

const RESEARCH = {
  pottery:    { cost: { f: 100, w: 60 }, time: 25, name: ['토기', 'Pottery'], txt: ['식량 채집·저장 +15%', 'Food +15%'] },
  polish:     { cost: { f: 90, s: 70 }, time: 25, name: ['간석기', 'Polished stone'], txt: ['근접 공격 +2', 'Melee attack +2'] },
  bow:        { cost: { f: 80, w: 90 }, time: 25, name: ['활 개량', 'Better bows'], txt: ['원거리 공격 +1, 사거리 +1', 'Ranged +1 attack, +1 range'] },
  bronzearms: { cost: { f: 120, b: 100 }, time: 35, era: 2, name: ['청동 무기', 'Bronze weapons'], txt: ['모든 병사 공격 +3', 'All soldiers +3 attack'] },
  irrigation: { cost: { w: 150, b: 60 }, time: 35, era: 2, name: ['관개 수로', 'Irrigation'], txt: ['밭 +30%, 밭 그림 변경', 'Farms +30%'] },
};
const ERA_COST = { f: 450, w: 280, s: 220 };
const ERA_NAMES = [null, ['선사시대', 'Prehistory'], ['청동기 시대', 'Bronze Age']];

// Map terrain: 0 grass 1 forest floor 2 sand 3 shallow 4 deep 5 loess
const TERRAIN_SPR = ['p68', 'p69', 'p70', 'p71', 'p72', 'p73'];
const NODES = {
  oak:    { spr: 'p74', res: 'w', amt: 120, h: 150 },
  bamboo: { spr: 'p75', res: 'w', amt: 90, h: 120 },
  palm:   { spr: 'b76', res: 'w', amt: 110, h: 150 },
  rock:   { spr: 'p76', res: 's', amt: 260, h: 86 },
  berry:  { spr: 'p77', res: 'f', amt: 140, h: 74 },
  copper: { spr: 'b74', res: 'b', amt: 320, h: 90, era: 2 },
  tin:    { spr: 'b75', res: 'b', amt: 320, h: 86, era: 2 },
};
const RES_NAMES = { f: ['식량', 'Food'], w: ['나무', 'Wood'], s: ['돌', 'Stone'], b: ['청동', 'Bronze'] };
const RES_ICON = { f: '🌾', w: '🪵', s: '🪨', b: '🔶' };


// ---- PART 2: Iron Age & ancient empires. Sprite keys iNNN = iron image NNN.
// Within an iron nation (i): +0 man, +1 woman, +2 king, +3 priest, +4 guard unit, +5 house, +6 landmark
const pad3 = n => String(n).padStart(3, '0');
const IRON = [
  { id: 'assyria', name: ['신아시리아', 'Neo-Assyria'], i: 1, land: 'i107', bonus: { siege: 0.5 }, txt: ['공성술: 건물 공격 +50%', 'Siegecraft: +50% damage to buildings'], uname: ['공성탑', 'Siege tower'], kind: 'siege' },
  { id: 'persia', name: ['아케메네스 페르시아', 'Achaemenid Persia'], i: 8, land: 'i107', bonus: { gather: 0.10, pop: 20 }, txt: ['왕의 길: 모든 채집 +10%, 인구 +20', 'Royal Road: all gathering +10%, +20 population'], uname: ['불사부대', 'Immortal'], kind: 'inf' },
  { id: 'parthia', name: ['파르티아·사산', 'Parthia & Sasanids'], i: 15, land: 'i107', bonus: { mil: 0.15 }, txt: ['기마 전통: 병사 이동 +15%', 'Horse culture: soldiers +15% speed'], uname: ['파르티안 사법 궁기병', 'Parthian-shot rider'], kind: 'harcher' },
  { id: 'maurya', name: ['마우리아', 'Maurya'], i: 22, land: 'i108', bonus: { food: 0.15, hp: 0.10 }, txt: ['갠지스 평야: 식량 +15%, 병사 체력 +10%', 'Ganges plain: food +15%, soldiers +10% HP'], uname: ['전투 코끼리', 'War elephant'], kind: 'eleph' },
  { id: 'kushan', name: ['쿠샨', 'Kushan'], i: 29, land: 'i108', bonus: { tradeup: 0.4 }, txt: ['비단길 교역: 장터 교환 +40%', 'Silk Road: market trades +40%'], uname: ['중장 창기병', 'Heavy lancer'], kind: 'hcav' },
  { id: 'qinhan', name: ['진·한', 'Qin & Han'], i: 36, land: 'i109', bonus: { bcost: 0.15, fort: 0.25 }, txt: ['중앙집권: 건물 −15%, 성벽·탑 체력 +25%', 'Centralised state: buildings −15%, walls & towers +25% HP'], uname: ['쇠뇌병', 'Crossbowman'], kind: 'xbow' },
  { id: 'xiongnu', name: ['흉노', 'Xiongnu'], i: 43, land: 'i110', bonus: { mil: 0.2, hunt: 0.3 }, txt: ['초원 기마: 병사 이동 +20%, 사냥 +30%', 'Steppe riders: soldiers +20% speed, hunting +30%'], uname: ['기마 궁수', 'Horse archer'], kind: 'harcher' },
  { id: 'goguryeo', name: ['고구려', 'Goguryeo'], i: 50, land: 'i111', bonus: { fort: 0.35, atk: 0.10 }, txt: ['산성과 개마무사: 성·탑 체력 +35%, 공격 +10%', 'Mountain forts: walls & towers +35% HP, attack +10%'], uname: ['개마무사', 'Armoured horseman'], kind: 'hcav' },
  { id: 'baekje', name: ['백제', 'Baekje'], i: 57, land: 'i112', bonus: { bcost: 0.10, food: 0.10 }, txt: ['해상 교류: 건물 −10%, 식량 +10%', 'Sea trade: buildings −10%, food +10%'], uname: ['수군 궁수 (물 위 이동)', 'Boat archer (crosses shallows)'], kind: 'boat' },
  { id: 'silla', name: ['신라', 'Silla'], i: 64, land: 'i112', bonus: { rsp: 0.25, gather: 0.08 }, txt: ['화랑도: 채집 +8%, 연구 빨라짐', 'Hwarang: gathering +8%, faster research'], uname: ['화랑', 'Hwarang'], kind: 'hwarang' },
  { id: 'gaya', name: ['가야', 'Gaya'], i: 71, land: 'i112', bonus: { bronze: 0.4 }, txt: ['철의 왕국: 금속 채집 +40%', 'Kingdom of iron: metal +40%'], uname: ['철갑 보병', 'Iron infantry'], kind: 'inf' },
  { id: 'wa', name: ['야요이·고분', 'Yayoi & Kofun'], i: 78, land: 'i112', bonus: { farm: 0.25 }, txt: ['논농사: 밭 +25%', 'Wet rice: farms +25%'], uname: ['판갑 보병', 'Tankō infantry'], kind: 'inf' },
  { id: 'funan', name: ['부남', 'Funan'], i: 85, land: 'i108', bonus: { tax: 1.5 }, txt: ['메콩 항구: 초당 식량 +1.5', 'Mekong port: +1.5 food per second'], uname: ['코끼리 창병', 'Elephant spearman'], kind: 'eleph' },
];
const GUARD = {
  inf:     { hp: 165, atk: 15, rng: 0.9, cd: 1.2, spd: 1.45, h: 104 },
  siege:   { hp: 480, atk: 16, rng: 1.0, cd: 2.0, spd: 0.9, h: 170, pop: 3, w: 1.6, siege: 3 },
  harcher: { hp: 130, atk: 10, rng: 5.0, cd: 1.4, spd: 2.7, h: 120, pop: 2, w: 1.5, ranged: 'arrow' },
  eleph:   { hp: 560, atk: 24, rng: 1.1, cd: 1.8, spd: 1.35, h: 165, pop: 3, w: 1.7, siege: 1.5 },
  hcav:    { hp: 280, atk: 19, rng: 1.0, cd: 1.4, spd: 2.4, h: 130, pop: 2, w: 1.5 },
  xbow:    { hp: 80, atk: 15, rng: 6.5, cd: 2.0, spd: 1.4, h: 100, ranged: 'arrow' },
  boat:    { hp: 150, atk: 11, rng: 5.5, cd: 1.5, spd: 1.8, h: 110, pop: 2, w: 1.5, ranged: 'arrow', amph: 1 },
  hwarang: { hp: 150, atk: 13, rng: 4.5, cd: 1.3, spd: 1.8, h: 104, ranged: 'arrow' },
};
UNITS.guard   = { hp: 160, atk: 14, rng: 0.9, cd: 1.2, spd: 1.45, h: 104, cost: { f: 90, w: 30, b: 60 }, time: 24, mil: 1, era: 3, name: ['제국 정예병', 'Imperial guard'] };
UNITS.cavalry = { hp: 210, atk: 15, rng: 1.0, cd: 1.3, spd: 2.5, h: 128, w: 1.5, cost: { f: 100, b: 70 }, time: 26, mil: 1, era: 3, pop: 2, name: ['철기 기병', 'Iron cavalry'], spr: 'i033' };
Object.assign(BUILDS, {
  smithy:  { s: 2, hp: 900, cost: { w: 200, s: 120 }, time: 38, era: 3, drop: 'b', research: ['ironarms', 'ironplow'], name: ['대장간', 'Iron smithy'], spr: 'i092' },
  academy: { s: 2, hp: 800, cost: { w: 220, s: 80, b: 40 }, time: 40, era: 3, research: ['writing', 'tactics'], name: ['학당', 'Academy'], spr: 'i093' },
  cstable: { s: 2, hp: 950, cost: { w: 220, b: 60 }, time: 40, era: 3, trains: ['cavalry', 'guard'], name: ['기병 마구간', 'Cavalry stable'], spr: 'i098' },
  pier:    { s: 2, hp: 700, cost: { w: 160 }, time: 30, era: 3, drop: 'f', income: 0.6, name: ['나루터', 'Pier'], spr: 'i095' },
  swall:   { s: 1, hp: 1500, cost: { s: 14 }, time: 8, era: 3, fort: 1, wall: 1, name: ['돌 성벽', 'Stone battlement'], spr: 'i097' },
});
BUILDS.barracks.trains = ['elite', 'guard'];
BUILD_ORDER[3] = ['house', 'pit', 'farm', 'granary', 'smithy', 'academy', 'cstable', 'pier', 'market', 'tower', 'swall', 'landmark'];
Object.assign(RESEARCH, {
  ironarms: { cost: { f: 200, b: 180 }, time: 45, era: 3, name: ['철제 무기', 'Iron weapons'], txt: ['모든 병사 공격 +4, 체력 +10%', 'All soldiers +4 attack, +10% HP'] },
  ironplow: { cost: { w: 200, b: 120 }, time: 40, era: 3, name: ['철제 농기구', 'Iron ploughs'], txt: ['밭 +30%, 나무 채집 +15%', 'Farms +30%, wood +15%'] },
  writing:  { cost: { f: 180, w: 180 }, time: 40, era: 3, name: ['문자와 기록', 'Writing'], txt: ['모든 채집 +10%', 'All gathering +10%'] },
  tactics:  { cost: { f: 220, b: 160 }, time: 45, era: 3, name: ['병법서', 'Art of war'], txt: ['병사 이동 +10%, 원거리 사거리 +1', 'Soldiers +10% speed, ranged +1 range'] },
});
const ERA3_COST = { f: 900, w: 600, s: 400, b: 300 };
ERA_NAMES[3] = ['철기·고대 제국', 'Iron Age & Empires'];
Object.assign(NODES, {
  ironore:  { spr: 'i103', res: 'b', amt: 420, h: 92, era: 3 },
  salt:     { spr: 'i104', res: 'f', amt: 300, h: 70, era: 3 },
  mulberry: { spr: 'i105', res: 'w', amt: 220, h: 150, era: 3 },
});
Object.assign(ANIMALS, {
  elephant: { spr: 'i100', hp: 320, atk: 16, rng: 1.1, cd: 2.0, spd: 1.2, h: 120, food: 850, name: ['코끼리', 'Elephant'] },
  camel:    { spr: 'i101', hp: 40, atk: 0, spd: 1.8, h: 96, food: 260, flee: 1, name: ['단봉낙타', 'Dromedary'] },
});

if (typeof module !== 'undefined') module.exports = { CULTURES, NATIONS, UNITS, ANIMALS, BUILDS, RESEARCH, ERA_COST, NODES };

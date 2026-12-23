// FRONTLINE weapons. Fictional designations; look and handling follow common real-world patterns.
// slot: 0 primary, 1 secondary, 2 heavy. cost = supply points per round (primary ammo comes from the story supply pool).
// dmg [min,max] body, head = head damage, rate = seconds between shots, semi = one shot per trigger pull,
// spread [hip, ads], fov = aim field of view, scope = draws a scope overlay, kg = weight.
const WEAPONS = {
  akr:  { slot: 0, kind: 'rifle',   mag: 30, res: 300, cost: 1, dmg: [34, 46], head: 110, rate: 0.1,  spread: [0.022, 0.004], recoil: 0.35, reload: 2.1, fov: 45, kg: 3.6, range: 4, st: [3, 4, 3, 3] },
  ksv:  { slot: 0, kind: 'smg',     mag: 35, res: 300, cost: 1, dmg: [24, 30], head: 75,  rate: 0.07, spread: [0.018, 0.007], recoil: 0.22, reload: 1.7, fov: 50, kg: 2.7, range: 2, fall: 20, st: [2, 5, 2, 5] },
  pkr:  { slot: 0, kind: 'lmg',     mag: 100, res: 300, cost: 1, dmg: [36, 46], head: 110, rate: 0.085, spread: [0.035, 0.008], recoil: 0.45, reload: 5.2, fov: 46, kg: 8.0, range: 4, st: [3, 4, 4, 1] },
  dm14: { slot: 0, kind: 'dmr',     mag: 10, res: 60, cost: 3, dmg: [62, 72], head: 180, rate: 0.24, semi: 1, spread: [0.03, 0.0012], recoil: 0.9, reload: 2.6, fov: 26, scope: 'dmr', kg: 4.6, range: 5, st: [4, 2, 5, 3] },
  sr338:{ slot: 0, kind: 'sniper',  mag: 5,  res: 40, cost: 5, dmg: [105, 125], head: 260, rate: 1.2, semi: 1, bolt: 1, spread: [0.06, 0.0003], recoil: 1.6, reload: 3.3, fov: 13, scope: 'sniper', kg: 6.6, range: 5, st: [5, 1, 5, 2] },
  sg12: { slot: 0, kind: 'shotgun', mag: 8,  res: 48, cost: 3, dmg: [14, 18], head: 34, pellets: 9, rate: 0.8, semi: 1, pump: 1, spread: [0.07, 0.05], recoil: 1.2, reload: 3.0, fov: 55, kg: 3.6, range: 1, fall: 14, st: [5, 2, 1, 4] },
  pm9:  { slot: 1, kind: 'pistol',  mag: 12, res: 48, fixed: 1, dmg: [26, 32], head: 85, rate: 0.14, semi: 1, spread: [0.02, 0.008], recoil: 0.5, reload: 1.4, fov: 58, kg: 0.9, range: 2, st: [2, 3, 2, 5] },
  knife:{ slot: 1, kind: 'knife',   melee: 1, kg: 0.3, st: [4, 3, 0, 5] },
  rl7:  { slot: 2, kind: 'launcher', mag: 1, res: 2, fixed: 1, rocket: { dmg: 65, blast: 110, r: 5, v: 70 }, rate: 0.6, reload: 3.4, spread: [0.02, 0.004], recoil: 2, fov: 50, kg: 6.8, st: [5, 1, 4, 1] },
  pf60: { slot: 2, kind: 'launcher', mag: 1, res: 1, fixed: 1, oneShot: 1, rocket: { dmg: 130, blast: 130, r: 5.5, v: 55 }, rate: 0.6, reload: 2.4, spread: [0.02, 0.005], recoil: 2.2, fov: 50, kg: 4.2, st: [5, 1, 3, 2] },
  none: { slot: 2, kind: 'none', kg: 0, st: [0, 0, 0, 5] }
};
const W_ORDER = [['akr', 'ksv', 'pkr', 'dm14', 'sr338', 'sg12'], ['pm9', 'knife'], ['none', 'rl7', 'pf60']];
const W_DEFAULT = { p: 'akr', s: 'pm9', h: 'none' };
function wSpeed(kg) { return Math.max(0.72, Math.min(1.06, 1.1 - kg * 0.018)); }
// [ko, en, ja, zh, es, fr]
const WTXT = {
  akr:  { n: 'AKR-7', t: ['돌격소총', 'Assault rifle', 'アサルトライフル', '突击步枪', 'Fusil de asalto', 'Fusil d’assaut'],
          d: ['무엇이든 무난한 기본 소총. 연사와 위력의 균형이 좋아요.', 'The all-round standard rifle. Good balance of rate and power.', '何でもこなす標準ライフル。連射と威力のバランスが良い。', '万能的标准步枪，射速与威力平衡。', 'El fusil estándar para todo. Buen equilibrio entre cadencia y potencia.', 'Le fusil standard polyvalent. Bon équilibre cadence/puissance.'] },
  ksv:  { n: 'KSV-9', t: ['기관단총', 'SMG', 'サブマシンガン', '冲锋枪', 'Subfusil', 'Pistolet-mitrailleur'],
          d: ['가볍고 빠름. 근거리 실내전에 강하지만 멀면 위력이 떨어져요.', 'Light and fast. Strong up close and indoors, weak at range.', '軽くて速い。近距離・屋内に強いが遠距離では威力が落ちる。', '轻便快速，近距离与室内强势，远距离威力下降。', 'Ligero y rápido. Fuerte de cerca y en interiores, flojo a distancia.', 'Léger et rapide. Fort de près et en intérieur, faible à distance.'] },
  pkr:  { n: 'PKR-L', t: ['경기관총', 'Light machine gun', '軽機関銃', '轻机枪', 'Ametralladora ligera', 'Mitrailleuse légère'],
          d: ['100발 탄띠로 오래 쏨. 무거워서 느리고 재장전이 길어요. 방어 임무에 좋아요.', '100-round belt for long bursts. Heavy, slow, long reload. Great for defense.', '100発ベルトで撃ち続けられる。重く遅く、リロードが長い。防衛向き。', '100发弹链，持续火力。笨重、移动慢、换弹久，适合防守。', 'Cinta de 100 balas para ráfagas largas. Pesada y lenta, recarga larga. Ideal para defender.', 'Bande de 100 coups. Lourde, lente, longue à recharger. Idéale en défense.'] },
  dm14: { n: 'DM-14', t: ['지정사수소총', 'Marksman rifle', 'マークスマンライフル', '精确射手步枪', 'Fusil de tirador', 'Fusil de précision semi-auto'],
          d: ['3배 조준경 반자동 소총. 중거리에서 두세 발로 제압해요.', 'Semi-auto with a 3× scope. Two or three shots at mid range.', '3倍スコープ付きセミオート。中距離で2〜3発。', '3倍镜半自动步枪，中距离两三枪解决。', 'Semiautomático con mira 3×. Dos o tres disparos a media distancia.', 'Semi-auto avec lunette ×3. Deux ou trois tirs à moyenne portée.'] },
  sr338:{ n: 'SR-338', t: ['저격소총', 'Sniper rifle', 'スナイパーライフル', '狙击步枪', 'Fusil de francotirador', 'Fusil de sniper'],
          d: ['노리쇠식 5발. 거의 한 방이지만 한 발마다 장전이 느려요. Shift로 숨 참기.', 'Bolt-action, 5 rounds. Near one-shot but slow between shots. Hold Shift to steady.', 'ボルトアクション5発。ほぼ一撃だが次弾が遅い。Shiftで息止め。', '栓动5发，几乎一枪一个但拉栓慢。按住Shift屏息。', 'De cerrojo, 5 balas. Casi de un disparo, pero lento entre tiros. Mantén Shift para estabilizar.', 'À verrou, 5 coups. Presque un tir par cible mais lent. Maintenez Maj pour stabiliser.'] },
  sg12: { n: 'SG-12', t: ['산탄총', 'Shotgun', 'ショットガン', '霰弹枪', 'Escopeta', 'Fusil à pompe'],
          d: ['펌프식 8발. 가까이서는 한 방, 15m 넘으면 약해요.', 'Pump-action, 8 shells. One shot up close, weak past 15 m.', 'ポンプ式8発。近距離は一撃、15mを超えると弱い。', '泵动8发，近距离一枪，超过15米变弱。', 'De corredera, 8 cartuchos. Un disparo de cerca, flojo a más de 15 m.', 'À pompe, 8 cartouches. Un tir de près, faible au-delà de 15 m.'] },
  pm9:  { n: 'PM-9', t: ['권총', 'Pistol', '拳銃', '手枪', 'Pistola', 'Pistolet'],
          d: ['12발 반자동. 주무기 탄이 떨어졌을 때 믿을 만한 예비 총이에요.', '12-round semi-auto. A reliable backup when your main gun runs dry.', '12発セミオート。主武器の弾切れ時に頼れる予備。', '12发半自动，主武器没子弹时的可靠备用枪。', 'Semiautomática de 12 balas. Respaldo fiable si se acaba el arma principal.', 'Semi-auto 12 coups. Un appoint fiable quand l’arme principale est vide.'] },
  knife:{ n: 'NK-2', t: ['전투칼', 'Combat knife', 'コンバットナイフ', '战术刀', 'Cuchillo de combate', 'Couteau de combat'],
          d: ['소리 없이 공격. 눈치채지 못한 적은 한 번에 쓰러뜨려요. 가장 가벼움.', 'Silent. Takes down an unaware enemy in one strike. The lightest choice.', '無音で攻撃。気づいていない敵は一撃。最も軽い。', '无声攻击，未察觉的敌人一击倒地，最轻。', 'Silencioso. Derriba de un golpe a un enemigo desprevenido. Lo más ligero.', 'Silencieux. Neutralise d’un coup un ennemi qui ne vous a pas vu. Le plus léger.'] },
  rl7:  { n: 'RL-7', t: ['대전차 로켓', 'Anti-tank rocket', '対戦車ロケット', '反坦克火箭筒', 'Lanzacohetes antitanque', 'Lance-roquettes antichar'],
          d: ['재장전식, 로켓 3발. 장갑차는 2발이면 파괴. 무거워요.', 'Reloadable, 3 rockets. Two hits destroy an armored vehicle. Heavy.', '再装填式、ロケット3発。装甲車は2発で撃破。重い。', '可重复装填，3枚火箭弹。2发摧毁装甲车，很重。', 'Recargable, 3 cohetes. Dos impactos destruyen un blindado. Pesado.', 'Rechargeable, 3 roquettes. Deux coups détruisent un blindé. Lourd.'] },
  pf60: { n: 'PF-60', t: ['일회용 대전차 무기', 'Disposable anti-tank weapon', '使い捨て対戦車火器', '一次性反坦克武器', 'Arma antitanque desechable', 'Arme antichar jetable'],
          d: ['발사관 2개. 한 발로 장갑차를 파괴하지만 그걸로 끝. 더 가벼워요.', 'Two tubes. One hit destroys an armored vehicle, then it’s spent. Lighter.', '発射筒2本。1発で装甲車を撃破、使い切り。より軽い。', '两具发射管，一发摧毁装甲车，用完即弃，较轻。', 'Dos tubos. Un impacto destruye un blindado y se acaba. Más ligero.', 'Deux tubes. Un coup détruit un blindé, puis c’est fini. Plus léger.'] },
  none: { n: '—', t: ['중화기 없음', 'No heavy weapon', '重火器なし', '不带重武器', 'Sin arma pesada', 'Pas d’arme lourde'],
          d: ['가볍게 출발. 장갑차는 수류탄으로 상대해야 해요.', 'Travel light. You’ll have to fight vehicles with grenades.', '身軽に出発。装甲車は手榴弾で対処。', '轻装出发，只能用手雷对付装甲车。', 'Viaja ligero. Tendrás que enfrentarte a los blindados con granadas.', 'Partez léger. Les blindés devront être combattus à la grenade.'] }
};
function wName(id) { return WTXT[id].n; }
function wType(id) { return WTXT[id].t[LI[LANG] ?? 1]; }
function wDesc(id) { return WTXT[id].d[LI[LANG] ?? 1]; }

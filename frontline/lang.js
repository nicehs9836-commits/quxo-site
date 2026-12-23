// FRONTLINE · language selection and interface strings (6 languages)
'use strict';
const LANGS = [['en', 'English'], ['ko', '한국어'], ['ja', '日本語'], ['zh', '简体中文'], ['es', 'Español'], ['fr', 'Français']];
let LANG = (() => {
  const q = new URLSearchParams(location.search).get('lang'); const ok = l => LANGS.some(x => x[0] === l);
  if (ok(q)) return q; try { const s = localStorage.getItem('fl_lang'); if (ok(s)) return s; } catch (e) {}
  return window.DEFAULT_LANG || 'en';
})();
const UIS = {
  // key: [ko, en, ja, zh, es, fr]
  docTitle: ['최전선: 생존자 · QUXO', 'FRONTLINE: SURVIVOR · QUXO', '最前線：サバイバー · QUXO', '前线：幸存者 · QUXO', 'FRENTE: SUPERVIVIENTE · QUXO', 'FRONT : SURVIVANT · QUXO'],
  gameTitle: ['최전선: 생존자', 'FRONTLINE: SURVIVOR', '最前線：サバイバー', '前线：幸存者', 'FRENTE: SUPERVIVIENTE', 'FRONT : SURVIVANT'],
  sub: ['2022년 2월, 전쟁이 시작됐다. 너는 한 명의 병사다. 수많은 선택과 전투를 지나 끝까지 살아남아라.', 'February 2022. The war has begun. You are one soldier. Make your choices, fight your battles, and survive to the end.', '2022年2月、戦争が始まった。あなたは一人の兵士だ。数多くの選択と戦闘をくぐり抜け、最後まで生き延びろ。', '2022年2月，战争爆发。你只是一名士兵。穿过无数抉择与战斗，活到最后。', 'Febrero de 2022. La guerra ha comenzado. Eres un soldado. Toma decisiones, combate y sobrevive hasta el final.', 'Février 2022. La guerre a commencé. Vous êtes un soldat. Faites vos choix, menez vos combats et survivez jusqu’au bout.'],
  testSuffix: [' (테스트 버전)', ' (test build)', '（テスト版）', '（测试版）', ' (versión de prueba)', ' (version test)'],
  newGame: ['새로 시작', 'New game', 'はじめから', '新游戏', 'Nueva partida', 'Nouvelle partie'],
  cont: ['이어하기', 'Continue', 'つづきから', '继续', 'Continuar', 'Continuer'],
  helpBtn: ['조작법 · 설정', 'Controls · Settings', '操作方法・設定', '操作 · 设置', 'Controles · Ajustes', 'Commandes · Réglages'],
  fiction: ['실제 지역과 시기를 배경으로 한 가상의 이야기입니다. 등장인물과 부대는 모두 허구입니다.', 'A fictional story set in real places and times. All characters and units are fictional.', '実在の地域と時期を舞台にした架空の物語です。登場人物と部隊はすべて架空です。', '以真实地点和时期为背景的虚构故事。所有人物和部队均为虚构。', 'Una historia ficticia ambientada en lugares y fechas reales. Todos los personajes y unidades son ficticios.', 'Une histoire fictive située dans des lieux et des dates réels. Tous les personnages et unités sont fictifs.'],
  pickSide: ['누구의 이야기를 따라가시겠습니까?', 'Whose story will you follow?', '誰の物語をたどりますか？', '你要跟随谁的故事？', '¿La historia de quién seguirás?', 'Quelle histoire allez-vous suivre ?'],
  uaTitle: ['우크라이나군 지원병', 'Ukrainian volunteer', 'ウクライナ軍の志願兵', '乌克兰军志愿兵', 'Voluntario ucraniano', 'Volontaire ukrainien'],
  uaDesc: ['키이우에 사는 스물세 살 물류 창고 직원. 전쟁 첫날 지원병 접수처로 향한다. 수도 방어에서 시작해 동부와 남부 전선으로.', 'A 23-year-old warehouse worker from Kyiv who signs up on the first day of the war. From the defence of the capital to the eastern and southern fronts.', 'キーウに住む23歳の物流倉庫の作業員。開戦初日に志願兵の受付へ向かう。首都防衛から東部・南部の前線へ。', '住在基辅的23岁仓库工人，战争第一天就去志愿兵登记处报到。从保卫首都开始，转战东线和南线。', 'Un trabajador de almacén de 23 años de Kiev que se alista el primer día de la guerra. De la defensa de la capital a los frentes del este y del sur.', 'Un magasinier de 23 ans de Kyiv qui s’engage le premier jour de la guerre. De la défense de la capitale aux fronts de l’est et du sud.'],
  ruTitle: ['러시아군 계약병', 'Russian contract soldier', 'ロシア軍の契約兵', '俄军合同兵', 'Soldado ruso por contrato', 'Soldat russe sous contrat'],
  ruDesc: ['작은 마을 출신 스물한 살 계약병. 어머니 빚을 갚으려고 입대했다. "훈련"이라던 행군이 국경을 넘으면서 이야기가 시작된다.', 'A 21-year-old contract soldier from a small town who enlisted to pay off his mother’s debts. The story begins when a march called an “exercise” crosses the border.', '小さな町出身の21歳の契約兵。母の借金を返すために入隊した。「演習」だったはずの行軍が国境を越えたとき、物語が始まる。', '来自小镇的21岁合同兵，为了替母亲还债而参军。一场号称“演习”的行军越过边境时，故事开始了。', 'Un soldado por contrato de 21 años de un pueblo pequeño que se alistó para pagar las deudas de su madre. La historia empieza cuando una marcha llamada “ejercicio” cruza la frontera.', 'Un soldat sous contrat de 21 ans, venu d’une petite ville, engagé pour rembourser les dettes de sa mère. L’histoire commence quand une marche présentée comme un « exercice » franchit la frontière.'],
  back: ['뒤로', 'Back', '戻る', '返回', 'Atrás', 'Retour'],
  paused: ['일시정지', 'Paused', '一時停止', '暂停', 'En pausa', 'Pause'],
  sensM: ['마우스 감도', 'Mouse sensitivity', 'マウス感度', '鼠标灵敏度', 'Sensibilidad del ratón', 'Sensibilité souris'],
  sensT: ['터치 시점 감도', 'Touch look sensitivity', 'タッチ視点感度', '触屏视角灵敏度', 'Sensibilidad táctil', 'Sensibilité tactile'],
  resume: ['계속', 'Resume', '再開', '继续', 'Continuar', 'Reprendre'],
  soundOff: ['소리 끄기', 'Sound off', 'サウンドオフ', '关闭声音', 'Silenciar', 'Couper le son'],
  soundOn: ['소리 켜기', 'Sound on', 'サウンドオン', '打开声音', 'Activar sonido', 'Activer le son'],
  retreat: ['임무 포기 (다시 도전)', 'Abandon mission (retry)', '任務を放棄（再挑戦）', '放弃任务（重试）', 'Abandonar misión (reintentar)', 'Abandonner (réessayer)'],
  toMenu: ['메인으로', 'Main menu', 'タイトルへ', '主菜单', 'Menú principal', 'Menu principal'],
  backBtn: ['돌아가기', 'Back', '戻る', '返回', 'Volver', 'Retour'],
  rotate: ['휴대폰을 가로로 돌려 주세요 ↻', 'Please turn your phone sideways ↻', 'スマホを横向きにしてください ↻', '请将手机横过来 ↻', 'Gira el móvil en horizontal ↻', 'Tournez votre téléphone à l’horizontale ↻'],
  bFire: ['사격', 'Fire', '射撃', '射击', 'Disparar', 'Tirer'], bAds: ['조준', 'Aim', '照準', '瞄准', 'Apuntar', 'Viser'], bRel: ['재장전', 'Reload', 'リロード', '换弹', 'Recargar', 'Recharger'],
  bNade: ['수류탄', 'Grenade', '手榴弾', '手雷', 'Granada', 'Grenade'], bBand: ['붕대', 'Bandage', '包帯', '绷带', 'Venda', 'Bandage'], bCrouch: ['앉기', 'Crouch', 'しゃがむ', '蹲下', 'Agacharse', 'S’accroupir'], bUse: ['구조', 'Rescue', '救助', '救援', 'Rescatar', 'Secourir'],
  drone: ['⚠ 드론', '⚠ DRONE', '⚠ ドローン', '⚠ 无人机', '⚠ DRON', '⚠ DRONE'],
  // engine
  pAmmo: ['탄창 +30발', 'Magazine +30 rounds', '弾倉 +30発', '弹匣 +30发', 'Cargador +30 balas', 'Chargeur +30 balles'],
  pAmmobox: ['탄약 상자 +90발', 'Ammo box +90 rounds', '弾薬箱 +90発', '弹药箱 +90发', 'Caja de munición +90 balas', 'Caisse de munitions +90 balles'],
  pBand: ['붕대 +1', 'Bandage +1', '包帯 +1', '绷带 +1', 'Venda +1', 'Bandage +1'], pNade: ['수류탄 +1', 'Grenade +1', '手榴弾 +1', '手雷 +1', 'Granada +1', 'Grenade +1'],
  ammoFull: ['탄약이 가득 찼습니다 (최대 300발)', 'Ammo full (max 300 rounds)', '弾薬が満タンです（最大300発）', '弹药已满（最多300发）', 'Munición llena (máx. 300 balas)', 'Munitions au maximum (300 balles)'],
  got: ['획득: {0}', 'Picked up: {0}', '入手：{0}', '获得：{0}', 'Recogido: {0}', 'Ramassé : {0}'],
  down: ['{0} 쓰러짐', '{0} is down', '{0}が倒れた', '{0}倒下了', '{0} ha caído', '{0} est à terre'],
  comrade: ['전우', 'Comrade', '戦友', '战友', 'Compañero', 'Camarade'],
  droneWarn: ['⚠ FPV 드론 접근! 사격하거나 엄폐하세요', '⚠ FPV drone incoming! Shoot it or take cover', '⚠ FPVドローン接近！撃つか遮蔽物へ', '⚠ FPV无人机来袭！射击或寻找掩护', '⚠ ¡Dron FPV! Dispárale o ponte a cubierto', '⚠ Drone FPV en approche ! Tirez ou mettez-vous à couvert'],
  artWarn: ['💥 포격! 붉은 원 밖으로 피하세요', '💥 Artillery! Get out of the red circles', '💥 砲撃！赤い円の外へ逃げろ', '💥 炮击！快离开红圈', '💥 ¡Artillería! Sal de los círculos rojos', '💥 Artillerie ! Sortez des cercles rouges'],
  oAssault: ['목표 지점 확보 · 남은 적 {0}', 'Secure the objective · enemies left {0}', '目標地点を確保 · 残りの敵 {0}', '占领目标 · 剩余敌人 {0}', 'Asegura el objetivo · enemigos: {0}', 'Sécurisez l’objectif · ennemis restants {0}'],
  oDefend: ['진지 방어 · {0}/{1} 공격파 · 남은 적 {2}', 'Hold the position · wave {0}/{1} · enemies left {2}', '陣地防衛 · 第{0}/{1}波 · 残りの敵 {2}', '守住阵地 · 第{0}/{1}波 · 剩余敌人 {2}', 'Defiende la posición · oleada {0}/{1} · enemigos: {2}', 'Tenez la position · vague {0}/{1} · ennemis restants {2}'],
  oDefendDone: ['진지 방어 완료', 'Position held', '陣地防衛完了', '阵地守住了', 'Posición defendida', 'Position tenue'],
  oExtract: ['집결지까지 이동', 'Reach the rally point', '集結地点へ移動', '前往集结点', 'Llega al punto de reunión', 'Rejoignez le point de ralliement'],
  oGauntlet: ['개활지 돌파 · 집결지까지 이동', 'Cross the open ground · reach the rally point', '開けた土地を突破 · 集結地点へ', '穿越开阔地 · 前往集结点', 'Cruza el campo abierto · llega al punto de reunión', 'Traversez le terrain découvert · rejoignez le ralliement'],
  oCarry: ['부상자를 출발 지점으로 후송', 'Carry the wounded back to the start', '負傷者を出発地点へ搬送', '把伤员送回出发点', 'Lleva al herido al punto de partida', 'Ramenez le blessé au point de départ'],
  oRescue: ['부상자에게 가서 [E] 길게 눌러 구조', 'Reach the wounded and hold [E] to rescue', '負傷者のもとへ行き[E]長押しで救助', '前往伤员处，长按[E]救援', 'Llega al herido y mantén [E] para rescatarlo', 'Rejoignez le blessé et maintenez [E] pour le secourir'],
  oRecon: ['정찰 지점 {0}/3 · 발각되지 않게', 'Recon points {0}/3 · stay unseen', '偵察地点 {0}/3 · 見つかるな', '侦察点 {0}/3 · 别被发现', 'Puntos de reconocimiento {0}/3 · que no te vean', 'Points de reco {0}/3 · restez invisible'],
  holdE: ['[E] 길게 눌러 부상자 구조', 'Hold [E] to rescue the wounded', '[E]長押しで負傷者を救助', '长按[E]救援伤员', 'Mantén [E] para rescatar al herido', 'Maintenez [E] pour secourir le blessé'],
  holdBtn: ['구조 버튼을 길게 눌러 부상자 구조', 'Hold the Rescue button to rescue the wounded', '救助ボタン長押しで負傷者を救助', '长按救援按钮救援伤员', 'Mantén el botón Rescatar para rescatar al herido', 'Maintenez le bouton Secourir pour secourir le blessé'],
  carried: ['부상자를 업었습니다. 출발 지점으로!', 'You have the wounded. Back to the start!', '負傷者を背負った。出発地点へ！', '已背起伤员，返回出发点！', '¡Llevas al herido! ¡Vuelve al punto de partida!', 'Vous portez le blessé. Retour au départ !'],
  reconOk: ['정찰 완료: 적 위치 기록', 'Recon done: enemy position logged', '偵察完了：敵の位置を記録', '侦察完成：已记录敌方位置', 'Reconocimiento hecho: posición enemiga anotada', 'Reco terminée : position ennemie notée'],
  wave: ['적 {0}차 공격!', 'Enemy wave {0}!', '敵の第{0}波！', '敌人第{0}波进攻！', '¡Oleada enemiga {0}!', 'Vague ennemie {0} !'],
  spotted: ['발각되었습니다! 교전하며 임무를 계속하세요', 'You’ve been spotted! Keep fighting and finish the mission', '発見された！交戦しながら任務を続けろ', '你被发现了！边战斗边完成任务', '¡Te han visto! Sigue luchando y termina la misión', 'Vous êtes repéré ! Continuez le combat et la mission'],
  // HUD / story UI
  hp: ['체력 {0}', 'Health {0}', '体力 {0}', '生命 {0}', 'Salud {0}', 'Santé {0}'], healing: [' · 치료 중', ' · healing', ' · 治療中', ' · 治疗中', ' · curándose', ' · soins'], crouched: [' · 앉음', ' · crouched', ' · しゃがみ', ' · 蹲下', ' · agachado', ' · accroupi'],
  invM: ['수류탄 {0} · 붕대 {1}', 'Grenades {0} · Bandages {1}', '手榴弾 {0} · 包帯 {1}', '手雷 {0} · 绷带 {1}', 'Granadas {0} · Vendas {1}', 'Grenades {0} · Bandages {1}'],
  invPC: ['수류탄 {0} [G 꾹] · 붕대 {1} [Q]', 'Grenades {0} [hold G] · Bandages {1} [Q]', '手榴弾 {0} [G長押し] · 包帯 {1} [Q]', '手雷 {0} [按住G] · 绷带 {1} [Q]', 'Granadas {0} [mantén G] · Vendas {1} [Q]', 'Grenades {0} [maintenir G] · Bandages {1} [Q]'],
  mDone: ['임무 완료', 'MISSION COMPLETE', '任務完了', '任务完成', 'MISIÓN CUMPLIDA', 'MISSION ACCOMPLIE'], kia: ['전사', 'KILLED IN ACTION', '戦死', '阵亡', 'CAÍDO EN COMBATE', 'MORT AU COMBAT'], mFail: ['임무 실패', 'MISSION FAILED', '任務失敗', '任务失败', 'MISIÓN FALLIDA', 'MISSION ÉCHOUÉE'],
  powMax: ['최대 힘 · 떼면 던짐', 'Full power · release to throw', '最大パワー · 離すと投げる', '力量已满 · 松开投掷', 'Máxima fuerza · suelta para lanzar', 'Puissance max · relâchez pour lancer'],
  powUp: ['힘 모으는 중 · 떼면 던짐', 'Charging · release to throw', 'パワーをためている · 離すと投げる', '蓄力中 · 松开投掷', 'Cargando · suelta para lanzar', 'Chargement · relâchez pour lancer'],
  lockNote: ['화면을 클릭하면 마우스가 고정됩니다.', 'Click the screen to lock the mouse.', '画面をクリックするとマウスが固定されます。', '点击画面即可锁定鼠标。', 'Haz clic en la pantalla para fijar el ratón.', 'Cliquez sur l’écran pour verrouiller la souris.'],
  evac: ['{0}(후송)', '{0} (evacuated)', '{0}（搬送中）', '{0}（已后送）', '{0} (evacuado)', '{0} (évacué)'],
  sMor: ['사기', 'Morale', '士気', '士气', 'Moral', 'Moral'], sAmmo: ['탄약', 'Ammo', '弾薬', '弹药', 'Munición', 'Munitions'], sBand: ['붕대', 'Bandages', '包帯', '绷带', 'Vendas', 'Bandages'], sNade: ['수류탄', 'Grenades', '手榴弾', '手雷', 'Granadas', 'Grenades'], sSquad: ['전우', 'Squad', '戦友', '战友', 'Escuadra', 'Escouade'], sMis: ['임무', 'Missions', '任務', '任务', 'Misiones', 'Missions'],
  deploy: ['출격', 'Deploy', '出撃', '出击', 'Desplegar', 'Déployer'], loading: ['불러오는 중…', 'Loading…', '読み込み中…', '加载中…', 'Cargando…', 'Chargement…'],
  endSum: ['완료한 임무 {0} · 쓰러뜨린 적 {1} · 마지막 사기 {2}/10\n\n다른 선택을 하면 다른 결말을 볼 수 있다. (결말 {3}개)', 'Missions completed {0} · enemies downed {1} · final morale {2}/10\n\nDifferent choices lead to different endings. ({3} endings)', '完了した任務 {0} · 倒した敵 {1} · 最後の士気 {2}/10\n\n別の選択をすれば別の結末が見られる。（結末 {3}種）', '完成任务 {0} · 击倒敌人 {1} · 最终士气 {2}/10\n\n不同的选择会带来不同的结局。（共{3}个结局）', 'Misiones completadas {0} · enemigos abatidos {1} · moral final {2}/10\n\nOtras decisiones llevan a otros finales. ({3} finales)', 'Missions accomplies {0} · ennemis abattus {1} · moral final {2}/10\n\nD’autres choix mènent à d’autres fins. ({3} fins)'],
  otherSide: ['다른 진영으로 처음부터', 'Start over on the other side', '別の陣営で最初から', '换另一方从头开始', 'Empezar con el otro bando', 'Recommencer dans l’autre camp'],
  interlude: ['막간', 'Interlude', '幕間', '插曲', 'Interludio', 'Interlude'],
  result: ['임무 결과', 'Mission report', '任務結果', '任务结果', 'Informe de misión', 'Rapport de mission'], survived: ['살아남았다', 'You survived', '生き延びた', '你活下来了', 'Has sobrevivido', 'Vous avez survécu'],
  resLine: ['걸린 시간 {0}분 {1}초 · 쓰러뜨린 적 {2} · 남은 체력 {3}', 'Time {0} min {1} s · enemies downed {2} · health left {3}', '所要時間 {0}分{1}秒 · 倒した敵 {2} · 残り体力 {3}', '用时 {0}分{1}秒 · 击倒敌人 {2} · 剩余生命 {3}', 'Tiempo {0} min {1} s · enemigos abatidos {2} · salud restante {3}', 'Durée {0} min {1} s · ennemis abattus {2} · santé restante {3}'],
  resLost: ['{0} 부상 — 후송되었다. 다음 장에서 복귀한다.', '{0} wounded — evacuated. Back next chapter.', '{0}が負傷し搬送された。次の章で復帰する。', '{0}受伤，已后送。下一章回归。', '{0} herido: evacuado. Vuelve en el próximo capítulo.', '{0} blessé : évacué. De retour au prochain chapitre.'],
  resSafe: ['분대원 모두 무사하다.', 'The whole squad made it.', '分隊員は全員無事だ。', '全班安然无恙。', 'Toda la escuadra está a salvo.', 'Toute l’escouade s’en est sortie.'],
  resupply: ['후방에서 탄약과 붕대를 조금 보급받았다.', 'You got a little ammo and a few bandages from the rear.', '後方から弾薬と包帯を少し補給された。', '从后方补充了一些弹药和绷带。', 'Recibes algo de munición y vendas de la retaguardia.', 'Vous recevez un peu de munitions et de bandages de l’arrière.'],
  next: ['계속', 'Continue', '続ける', '继续', 'Continuar', 'Continuer'],
  notEnd: ['여기서 끝날 수는 없다', 'It can’t end here', 'ここで終わるわけにはいかない', '不能就这样结束', 'No puede acabar aquí', 'Ça ne peut pas finir ici'],
  failText: ['눈앞이 하얘진다. 하지만 이 이야기의 목표는 끝까지 살아남는 것이다.\n\n팁: 앉아서(C) 엄폐물 뒤에 있으면 맞을 확률이 크게 줄어든다. 붉은 원(포격)은 즉시 벗어나고, 드론 소리가 들리면 지붕이나 벽 밑으로 들어가라.', 'Everything goes white. But the goal of this story is to survive to the end.\n\nTip: crouch (C) behind cover and you’ll be hit far less. Leave red circles (artillery) at once, and when you hear a drone, get under a roof or next to a wall.', '目の前が真っ白になる。だがこの物語の目的は、最後まで生き延びることだ。\n\nヒント：遮蔽物の後ろでしゃがむ（C）と被弾率が大きく下がる。赤い円（砲撃）からはすぐ離れ、ドローンの音がしたら屋根や壁の下へ。', '眼前一片空白。但这个故事的目标是活到最后。\n\n提示：在掩体后蹲下（C）中弹率会大大降低。看到红圈（炮击）立刻离开，听到无人机声就躲到屋顶或墙下。', 'Todo se vuelve blanco. Pero el objetivo de esta historia es sobrevivir hasta el final.\n\nConsejo: agáchate (C) tras una cobertura y te darán mucho menos. Sal enseguida de los círculos rojos (artillería) y, si oyes un dron, métete bajo un techo o junto a un muro.', 'Tout devient blanc. Mais le but de cette histoire est de survivre jusqu’au bout.\n\nAstuce : accroupissez-vous (C) derrière un abri pour être beaucoup moins touché. Quittez tout de suite les cercles rouges (artillerie) et, si vous entendez un drone, mettez-vous sous un toit ou contre un mur.'],
  retry: ['다시 도전', 'Try again', '再挑戦', '再试一次', 'Reintentar', 'Réessayer'],
  // controls guide [label, desc]
  gMove: ['이동 / 달리기', 'Move / sprint', '移動 / ダッシュ', '移动 / 冲刺', 'Moverse / correr', 'Se déplacer / sprint'], gMoveD: ['W A S D · Shift', 'W A S D · Shift', 'W A S D · Shift', 'W A S D · Shift', 'W A S D · Shift', 'W A S D (Z Q S D) · Shift'],
  gAim: ['조준 / 사격', 'Aim / fire', '照準 / 射撃', '瞄准 / 射击', 'Apuntar / disparar', 'Viser / tirer'], gAimD: ['마우스 이동 · 왼쪽 클릭 (오른쪽 클릭 = 정조준)', 'Move the mouse · left click (right click = aim down sights)', 'マウス移動 · 左クリック（右クリック＝精密照準）', '移动鼠标 · 左键（右键 = 精确瞄准）', 'Mueve el ratón · clic izquierdo (clic derecho = mira)', 'Souris · clic gauche (clic droit = visée)'],
  gRel: ['재장전', 'Reload', 'リロード', '换弹', 'Recargar', 'Recharger'],
  gNade: ['수류탄', 'Grenade', '手榴弾', '手雷', 'Granada', 'Grenade'], gNadeD: ['G를 꾹 누르고 있으면 힘이 모이고 궤적이 보임 → 떼면 던짐 (1.3초면 최대 거리)', 'Hold G to charge and see the arc → release to throw (full range at 1.3 s)', 'Gを長押しするとパワーがたまり軌道が見える → 離すと投げる（1.3秒で最大距離）', '按住G蓄力并显示轨迹 → 松开投掷（1.3秒达到最远）', 'Mantén G para cargar y ver la trayectoria → suelta para lanzar (máx. a 1,3 s)', 'Maintenez G pour charger et voir la trajectoire → relâchez pour lancer (portée max à 1,3 s)'],
  gBand: ['붕대', 'Bandage', '包帯', '绷带', 'Venda', 'Bandage'], gBandD: ['Q 한 번 → 3초 동안 체력 회복 (치료 중에는 사격 불가)', 'Press Q once → heal over 3 s (you can’t shoot while healing)', 'Qを1回 → 3秒かけて回復（治療中は射撃不可）', '按一次Q → 3秒内回复生命（治疗时无法射击）', 'Pulsa Q una vez → te curas en 3 s (no puedes disparar mientras)', 'Appuyez une fois sur Q → soin sur 3 s (impossible de tirer pendant)'],
  gCrouch: ['앉기', 'Crouch', 'しゃがむ', '蹲下', 'Agacharse', 'S’accroupir'], gCrouchD: ['C (맞을 확률이 줄어듦)', 'C (you get hit less)', 'C（被弾しにくくなる）', 'C（更不容易中弹）', 'C (te dan menos)', 'C (vous êtes moins touché)'],
  gPick: ['줍기', 'Pick up', '拾う', '拾取', 'Recoger', 'Ramasser'], gPickD: ['바닥의 빛나는 탄창·붕대·수류탄 위로 걸어가면 자동으로 주움', 'Walk over glowing magazines, bandages and grenades to pick them up', '床で光る弾倉・包帯・手榴弾の上を歩くと自動で拾う', '走到地上发光的弹匣、绷带、手雷上即可自动拾取', 'Pasa sobre los cargadores, vendas y granadas brillantes para recogerlos', 'Passez sur les chargeurs, bandages et grenades lumineux pour les ramasser'],
  gPause: ['일시정지', 'Pause', '一時停止', '暂停', 'Pausa', 'Pause'], gPauseD: ['ESC (마우스 감도 조절)', 'ESC (adjust mouse sensitivity)', 'ESC（マウス感度の調整）', 'ESC（调整鼠标灵敏度）', 'ESC (ajustar sensibilidad)', 'Échap (régler la sensibilité)'],
  gMoveT: ['이동', 'Move', '移動', '移动', 'Moverse', 'Se déplacer'], gMoveTD: ['왼쪽 원을 끌기 (끝까지 밀면 달리기)', 'Drag the left circle (push to the edge to sprint)', '左の円をドラッグ（端まで押すとダッシュ）', '拖动左侧圆圈（推到边缘即冲刺）', 'Arrastra el círculo izquierdo (hasta el borde para correr)', 'Faites glisser le cercle gauche (jusqu’au bord pour sprinter)'],
  gLook: ['시점', 'Look', '視点', '视角', 'Mirar', 'Regarder'], gLookD: ['화면 오른쪽을 손가락으로 끌기', 'Drag on the right side of the screen', '画面右側を指でドラッグ', '在屏幕右侧拖动手指', 'Arrastra el dedo por la parte derecha', 'Faites glisser le doigt à droite de l’écran'],
  gFireT: ['사격 / 조준', 'Fire / aim', '射撃 / 照準', '射击 / 瞄准', 'Disparar / apuntar', 'Tirer / viser'], gFireTD: ['사격 버튼 누르고 있기 · 조준 버튼으로 정조준 켜고 끄기', 'Hold Fire · tap Aim to toggle aiming down sights', '射撃ボタンを押し続ける · 照準ボタンで精密照準オン/オフ', '按住射击按钮 · 点击瞄准按钮开关精确瞄准', 'Mantén Disparar · toca Apuntar para activar la mira', 'Maintenez Tirer · touchez Viser pour la visée'],
  gNadeTD: ['수류탄 버튼을 꾹 누르고 있으면 힘이 모이고 궤적이 보임 → 손을 떼면 던짐', 'Hold the Grenade button to charge and see the arc → let go to throw', '手榴弾ボタンを長押しするとパワーがたまり軌道が見える → 指を離すと投げる', '按住手雷按钮蓄力并显示轨迹 → 松手投掷', 'Mantén el botón Granada para cargar y ver la trayectoria → suelta para lanzar', 'Maintenez le bouton Grenade pour charger et voir la trajectoire → relâchez pour lancer'],
  gBandTD: ['붕대 버튼 한 번 → 3초 동안 체력 회복', 'Tap Bandage once → heal over 3 s', '包帯ボタンを1回 → 3秒かけて回復', '点一次绷带按钮 → 3秒内回复生命', 'Toca Venda una vez → te curas en 3 s', 'Touchez Bandage une fois → soin sur 3 s'],
  gCrouchTD: ['앉기 버튼', 'Crouch button', 'しゃがむボタン', '蹲下按钮', 'Botón Agacharse', 'Bouton S’accroupir'],
  gPickTD: ['바닥의 빛나는 탄창·붕대·수류탄 위로 가면 자동으로 주움', 'Move over glowing magazines, bandages and grenades to pick them up', '床で光る弾倉・包帯・手榴弾の上に行くと自動で拾う', '移动到地上发光的弹匣、绷带、手雷上即可自动拾取', 'Pasa sobre los objetos brillantes para recogerlos', 'Passez sur les objets lumineux pour les ramasser'],
  gSens: ['감도', 'Sensitivity', '感度', '灵敏度', 'Sensibilidad', 'Sensibilité'], gSensD: ['오른쪽 위 ❚❚ 버튼 → 시점 감도', 'Top-right ❚❚ button → look sensitivity', '右上の❚❚ボタン → 視点感度', '右上角❚❚按钮 → 视角灵敏度', 'Botón ❚❚ arriba a la derecha → sensibilidad', 'Bouton ❚❚ en haut à droite → sensibilité'],
  lang: ['언어', 'Language', '言語', '语言', 'Idioma', 'Langue'],
};
const LI = { ko: 0, en: 1, ja: 2, zh: 3, es: 4, fr: 5 };
function tr(k, ...a) { const r = UIS[k]; let s = r ? (r[LI[LANG]] ?? r[1]) : k; a.forEach((v, i) => { s = s.split('{' + i + '}').join(v); }); return s; }
const NAMES = {
  en: { 사샤: 'Sasha', 미콜라: 'Mykola', 이라: 'Ira', 세르게이: 'Sergei', 디마: 'Dima', 안톤: 'Anton' },
  ja: { 사샤: 'サーシャ', 미콜라: 'ミコラ', 이라: 'イラ', 세르게이: 'セルゲイ', 디마: 'ジーマ', 안톤: 'アントン' },
  zh: { 사샤: '萨沙', 미콜라: '米科拉', 이라: '伊拉', 세르게이: '谢尔盖', 디마: '季马', 안톤: '安东' },
  es: { 사샤: 'Sasha', 미콜라: 'Mykola', 이라: 'Ira', 세르게이: 'Serguéi', 디마: 'Dima', 안톤: 'Antón' },
  fr: { 사샤: 'Sacha', 미콜라: 'Mykola', 이라: 'Ira', 세르게이: 'Sergueï', 디마: 'Dima', 안톤: 'Anton' },
};
function nm(n) { return (NAMES[LANG] && NAMES[LANG][n]) || n; }
const LOC = {};   // LOC[lang][nodeId] = [place, date, title, text, [option labels]]
const LOCC = {};  // chapter names: LOCC[lang] = { ua: [...], ru: [...] }
const LOCI = {};  // interludes: LOCI[lang] = [[title, uaText, ruText, [option labels]], ...]
const LOCE = {};  // endings: LOCE[lang][id] = [title, text]
function applyStatic() {
  document.documentElement.lang = LANG === 'zh' ? 'zh-Hans' : LANG;
  document.title = tr('docTitle');
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = tr(e.dataset.t); });
}
function setLang(l) { LANG = l; try { localStorage.setItem('fl_lang', l); } catch (e) {} applyStatic(); window.onLangChange && window.onLangChange(); }

// FRONTLINE update: eight new story missions woven into the existing chapters
(() => {
  const L6 = ['ko', 'en', 'ja', 'zh', 'es', 'fr'];
  // rows: ko/en/ja/zh/es/fr = [place, date, title, text]
  const add = (id, side, ch, m, win, rows) => { const k = rows[0]; STORY[id] = { id, side, ch, place: k[0], date: k[1], title: k[2], text: k[3], m, win }; L6.forEach((l, i) => { if (i) (LOC[l] || (LOC[l] = {}))[id] = rows[i]; }); };
  const redir = (id, from, to) => { const n = STORY[id]; if (n.win === from) n.win = to; if (n.opts) n.opts.forEach(o => { if (o[1] === from) o[1] = to; }); };

  add('u2_4b', 'ua', 2, { type: 'assault', map: 'rail', time: 'day', enemies: 10, allies: ['사샤', '미콜라'], drones: 0.4 }, 'u2_5', [
    ['쿠피얀스크 · 철도 기지', '2022년 9월 10일', '선로 위의 기지', '이 지역의 모든 보급은 철길을 타고 온다. 역을 되찾으면 적의 전선이 말라붙는다. 줄지어 선 화차 사이로 총소리가 울린다.\n\n임무: 역 앞을 점령하라'],
    ['Kupiansk · Rail yard', '10 September 2022', 'The Yard on the Rails', 'Everything in this region moves by rail. Take back the station and the enemy front dries up. Gunfire echoes between the rows of wagons.\n\nMission: secure the ground before the station'],
    ['クピャンスク · 鉄道基地', '2022年9月10日', '線路の上の基地', 'この地域の補給はすべて鉄道で運ばれる。駅を取り戻せば敵の戦線は干上がる。並んだ貨車の間に銃声が響く。\n\n任務：駅前を制圧せよ'],
    ['库皮扬斯克 · 铁路编组站', '2022年9月10日', '铁轨上的基地', '这一带的补给全靠铁路。夺回车站，敌人的战线就会枯竭。枪声在成排的车厢间回荡。\n\n任务：占领车站前方'],
    ['Kúpiansk · Estación de trenes', '10 de septiembre de 2022', 'La base sobre los raíles', 'En esta región todo llega por tren. Si recuperamos la estación, el frente enemigo se quedará seco. Los disparos resuenan entre las filas de vagones.\n\nMisión: asegura la zona frente a la estación'],
    ['Koupiansk · Gare de triage', '10 septembre 2022', 'La base sur les rails', 'Ici, tout arrive par le rail. Si l’on reprend la gare, le front ennemi s’assèche. Les tirs résonnent entre les rangées de wagons.\n\nMission : prenez le terrain devant la gare']]);
  redir('u2_4', 'u2_5', 'u2_4b');

  add('u4_5b', 'ua', 4, { type: 'snipe', map: 'city', time: 'snow', enemies: 7, targets: 3, limit: 90, allies: [], relo: 1 }, 'u4_6', [
    ['바흐무트 시내', '2023년 2월 말', '창문 너머', '드론 화면에 같은 얼굴이 사흘째 잡힌다. 이 구역의 공격을 지휘하는 장교 세 명이다. 눈이 발소리를 감춰 줄 것이다.\n\n임무: 적 지휘관 3명을 제거하고 출발 지점으로 돌아오라 (들키면 90초)'],
    ['Central Bakhmut', 'Late February 2023', 'Beyond the Window', 'The same faces have shown up on the drone feed for three days: the three officers running the attacks on this sector. The snow will hide your footsteps.\n\nMission: take out 3 officers and return to the start (90 seconds once spotted)'],
    ['バフムト市内', '2023年2月末', '窓の向こう', 'ドローンの画面に3日続けて同じ顔が映る。この区域の攻撃を指揮する将校3人だ。雪が足音を隠してくれるだろう。\n\n任務：指揮官3人を排除し出発地点へ戻れ（発見されたら90秒）'],
    ['巴赫穆特市区', '2023年2月底', '窗的那一边', '无人机画面里连续三天出现同样的面孔：指挥这一区进攻的三名军官。雪会掩盖你的脚步声。\n\n任务：清除3名指挥官并返回出发点（暴露后90秒）'],
    ['Centro de Bajmut', 'Finales de febrero de 2023', 'Al otro lado de la ventana', 'Llevan tres días apareciendo las mismas caras en la pantalla del dron: los tres oficiales que dirigen los ataques en este sector. La nieve ocultará tus pasos.\n\nMisión: elimina a 3 oficiales y vuelve al inicio (90 segundos si te ven)'],
    ['Centre de Bakhmout', 'Fin février 2023', 'De l’autre côté de la vitre', 'Depuis trois jours, les mêmes visages apparaissent sur l’écran du drone : les trois officiers qui dirigent les attaques du secteur. La neige couvrira vos pas.\n\nMission : éliminez 3 officiers et retournez au départ (90 secondes une fois repéré)']]);
  redir('u4_5', 'u4_6', 'u4_5b');

  add('u6_3c', 'ua', 6, { type: 'convoy', map: 'city', time: 'snow', enemies: 6, allies: ['이라', '사샤'], drones: 0.4 }, 'u6_4', [
    ['아우디이우카 서쪽 도시', '2024년 2월 18일 새벽', '마지막 트럭', '부상자를 가득 실은 트럭 한 대가 남았다. 이라가 짐칸에서 손을 흔든다. "우리가 마지막이야. 천천히 가도 되니까, 같이 가자."\n\n임무: 트럭을 큰길 끝까지 호송하라'],
    ['Town west of Avdiivka', 'Before dawn, 18 February 2024', 'The Last Truck', 'One truck is left, packed with wounded. Ira waves from the back. “We’re the last ones. It’s fine to go slowly, as long as we go together.”\n\nMission: escort the truck to the end of the avenue'],
    ['アウディーイウカ西の街', '2024年2月18日 未明', '最後のトラック', '負傷者を満載したトラックが1台残っている。荷台からイラが手を振る。「私たちが最後よ。ゆっくりでいいから、一緒に行こう」\n\n任務：大通りの終わりまでトラックを護送せよ'],
    ['阿夫迪夫卡以西的城镇', '2024年2月18日 凌晨', '最后一辆卡车', '只剩一辆载满伤员的卡车。伊拉在车厢里挥手："我们是最后一批了。慢一点没关系，一起走。"\n\n任务：护送卡车到大街尽头'],
    ['Ciudad al oeste de Avdíivka', 'Madrugada del 18 de febrero de 2024', 'El último camión', 'Queda un camión lleno de heridos. Ira saluda desde la caja. «Somos los últimos. No importa ir despacio, pero vamos juntos».\n\nMisión: escolta el camión hasta el final de la avenida'],
    ['Ville à l’ouest d’Avdiïvka', 'Avant l’aube, 18 février 2024', 'Le dernier camion', 'Il reste un camion, plein de blessés. Ira fait signe depuis l’arrière. « On est les derniers. Tant pis si on va lentement, du moment qu’on y va ensemble. »\n\nMission : escortez le camion jusqu’au bout de l’avenue']]);
  redir('u6_3a', 'u6_4', 'u6_3c'); redir('u6_3b', 'u6_4', 'u6_3c');

  add('u8_1b', 'ua', 8, { type: 'demo', map: 'air', time: 'night', enemies: 10, allies: ['사샤'], drones: 0.6 }, 'u8_2', [
    ['포크로우스크 남동쪽 · 버려진 비행장', '2025년 5월 말 밤', '드론의 둥지', '매일 날아오는 드론은 모두 이곳에서 뜬다. 사샤가 배낭을 내려놓으며 웃는다. "하늘을 조용하게 만들어 주자."\n\n임무: 세 곳에 폭약을 설치하고 50초 안에 빠져나와라'],
    ['Southeast of Pokrovsk · Abandoned airfield', 'Night, late May 2025', 'The Drones’ Nest', 'The drones that come every day all take off from here. Sasha sets down his pack and smiles. “Let’s make the sky quiet.”\n\nMission: plant charges at three points and get out within 50 seconds'],
    ['ポクロウシク南東 · 廃飛行場', '2025年5月末 夜', 'ドローンの巣', '毎日飛んでくるドローンは、すべてここから飛び立つ。サーシャがリュックを下ろして笑う。「空を静かにしてやろう」\n\n任務：3か所に爆薬を設置し、50秒以内に脱出せよ'],
    ['波克罗夫斯克东南 · 废弃机场', '2025年5月底 夜', '无人机的巢穴', '每天飞来的无人机都从这里起飞。萨沙放下背包笑了："让天空安静下来吧。"\n\n任务：在三处安放炸药，并在50秒内撤离'],
    ['Sudeste de Pokrovsk · Aeródromo abandonado', 'Noche, finales de mayo de 2025', 'El nido de los drones', 'Los drones que vienen cada día despegan todos de aquí. Sasha deja la mochila y sonríe. «Vamos a dejar el cielo en silencio».\n\nMisión: coloca cargas en tres puntos y sal en 50 segundos'],
    ['Sud-est de Pokrovsk · Aérodrome abandonné', 'Nuit, fin mai 2025', 'Le nid des drones', 'Les drones qui viennent chaque jour décollent tous d’ici. Sacha pose son sac et sourit. « Rendons le ciel silencieux. »\n\nMission : posez des charges en trois points et sortez en 50 secondes']]);
  redir('u8_1', 'u8_2', 'u8_1b');

  add('r2_3c', 'ru', 2, { type: 'defend', map: 'rail', time: 'dusk', enemies: 6, waves: 3, allies: ['세르게이', '디마'], drones: 0.4 }, 'r2_4', [
    ['쿠피얀스크 · 철도 기지', '2022년 9월 10일 저녁', '떠나는 열차', '부상자를 실은 열차가 아직 떠나지 못했다. 기관사는 20분이 필요하다고 한다. 세르게이가 담배를 비벼 끈다. "20분이면 할 수 있어."\n\n임무: 역 앞 방어 (적 공격 3회)'],
    ['Kupiansk · Rail yard', 'Evening, 10 September 2022', 'The Departing Train', 'The train carrying the wounded hasn’t left yet. The driver says he needs twenty minutes. Sergei stubs out his cigarette. “Twenty minutes we can do.”\n\nMission: hold the station front (3 enemy waves)'],
    ['クピャンスク · 鉄道基地', '2022年9月10日 夕方', '去りゆく列車', '負傷者を乗せた列車がまだ出発できない。運転士は20分必要だと言う。セルゲイが煙草をもみ消す。「20分ならやれる」\n\n任務：駅前の防衛（敵の攻撃3回）'],
    ['库皮扬斯克 · 铁路编组站', '2022年9月10日 傍晚', '离站的列车', '载着伤员的列车还没能出发。司机说需要二十分钟。谢尔盖掐灭了烟："二十分钟，做得到。"\n\n任务：守住车站前方（敌人进攻3次）'],
    ['Kúpiansk · Estación de trenes', 'Tarde del 10 de septiembre de 2022', 'El tren que parte', 'El tren de los heridos aún no ha salido. El maquinista necesita veinte minutos. Serguéi apaga el cigarrillo. «Veinte minutos podemos aguantar».\n\nMisión: defiende la estación (3 oleadas enemigas)'],
    ['Koupiansk · Gare de triage', 'Soir du 10 septembre 2022', 'Le train qui part', 'Le train des blessés n’est pas encore parti. Le conducteur demande vingt minutes. Sergueï écrase sa cigarette. « Vingt minutes, on peut le faire. »\n\nMission : défendez l’avant de la gare (3 vagues ennemies)']]);
  redir('r2_3a', 'r2_4', 'r2_3c'); redir('r2_3b', 'r2_4', 'r2_3c');

  add('r4_4c', 'ru', 4, { type: 'snipe', map: 'city', time: 'snow', enemies: 7, targets: 3, limit: 90, allies: [], relo: 1 }, 'r4_5', [
    ['바흐무트 외곽', '2023년 2월', '눈 위의 발자국', '아파트 단지에서 매일 같은 시간에 무전이 울린다. 방어를 지휘하는 장교들이 그곳에 있다. 안톤이 하얀 천을 건넨다. "눈에 띄지 마."\n\n임무: 적 지휘관 3명을 제거하고 출발 지점으로 돌아오라 (들키면 90초)'],
    ['Outskirts of Bakhmut', 'February 2023', 'Footprints in the Snow', 'Every day at the same hour, a radio crackles in the apartment blocks. The officers running the defence are there. Anton hands you a white sheet. “Don’t be seen.”\n\nMission: take out 3 officers and return to the start (90 seconds once spotted)'],
    ['バフムト郊外', '2023年2月', '雪の上の足跡', '団地から毎日同じ時刻に無線が鳴る。防衛を指揮する将校たちがそこにいる。アントンが白い布を渡す。「見つかるなよ」\n\n任務：指揮官3人を排除し出発地点へ戻れ（発見されたら90秒）'],
    ['巴赫穆特郊外', '2023年2月', '雪上的脚印', '每天同一时刻，居民楼里都会响起无线电。指挥防御的军官就在那里。安东递来一块白布："别被看见。"\n\n任务：清除3名指挥官并返回出发点（暴露后90秒）'],
    ['Afueras de Bajmut', 'Febrero de 2023', 'Huellas en la nieve', 'Cada día, a la misma hora, suena una radio en los bloques de pisos. Allí están los oficiales que dirigen la defensa. Antón te da una tela blanca. «Que no te vean».\n\nMisión: elimina a 3 oficiales y vuelve al inicio (90 segundos si te ven)'],
    ['Abords de Bakhmout', 'Février 2023', 'Traces dans la neige', 'Chaque jour, à la même heure, une radio grésille dans les immeubles. Les officiers qui dirigent la défense sont là. Anton vous tend un drap blanc. « Ne te fais pas voir. »\n\nMission : éliminez 3 officiers et retournez au départ (90 secondes une fois repéré)']]);
  redir('r4_4a', 'r4_5', 'r4_4c'); redir('r4_4b', 'r4_5', 'r4_4c');

  add('r6_3c', 'ru', 6, { type: 'hunt', map: 'field', time: 'snow', enemies: 6, armor: 2, allies: ['안톤'], relo: 1 }, 'r6_4', [
    ['아우디이우카 북쪽 들판', '2024년 2월 14일', '눈밭의 강철', '장갑차 두 대가 하나뿐인 길을 막고 있다. 저것들이 있는 한 부상자를 뒤로 보낼 수 없다. 안톤이 로켓을 어깨에 메어 준다.\n\n임무: 적 장갑차 2대를 파괴하라 (대전차 로켓을 챙길 것)'],
    ['Fields north of Avdiivka', '14 February 2024', 'Steel in the Snow', 'Two armored vehicles block the only road. As long as they’re there, no wounded can go to the rear. Anton settles a rocket launcher on your shoulder.\n\nMission: destroy 2 enemy armored vehicles (bring anti-tank rockets)'],
    ['アウディーイウカ北の平原', '2024年2月14日', '雪原の鋼鉄', '装甲車2台が唯一の道をふさいでいる。あれがいる限り負傷者を後方へ送れない。アントンがロケットを肩に担がせてくれる。\n\n任務：敵装甲車2台を破壊せよ（対戦車ロケットを持つこと）'],
    ['阿夫迪夫卡以北的旷野', '2024年2月14日', '雪地里的钢铁', '两辆装甲车堵住了唯一的路。只要它们还在，伤员就无法后送。安东把火箭筒架到你肩上。\n\n任务：摧毁2辆敌方装甲车（记得携带反坦克火箭筒）'],
    ['Campos al norte de Avdíivka', '14 de febrero de 2024', 'Acero en la nieve', 'Dos blindados cortan el único camino. Mientras sigan ahí, no se puede evacuar a los heridos. Antón te coloca el lanzacohetes en el hombro.\n\nMisión: destruye 2 blindados enemigos (lleva cohetes antitanque)'],
    ['Plaine au nord d’Avdiïvka', '14 février 2024', 'De l’acier dans la neige', 'Deux blindés bloquent la seule route. Tant qu’ils sont là, impossible d’évacuer les blessés. Anton vous cale un lance-roquettes sur l’épaule.\n\nMission : détruisez 2 blindés ennemis (prenez des roquettes antichar)']]);
  redir('r6_3a', 'r6_4', 'r6_3c'); redir('r6_3b', 'r6_4', 'r6_3c');

  add('r8_1b', 'ru', 8, { type: 'convoy', map: 'air', time: 'mud', enemies: 6, allies: ['안톤'], drones: 0.6 }, 'r8_2', [
    ['포크로우스크 동쪽 · 버려진 비행장', '2025년 5월 말', '빗속의 물차', '물과 약이 사흘째 끊겼다. 겨우 트럭 한 대가 도착했지만 길은 활주로를 가로지르는 것뿐이다. "트럭이 멈추면 우리도 끝이야." 안톤이 말한다.\n\n임무: 트럭을 활주로 너머까지 호송하라'],
    ['East of Pokrovsk · Abandoned airfield', 'Late May 2025', 'The Water Truck in the Rain', 'No water or medicine for three days. One truck finally made it, but the only way is straight across the runway. “If the truck stops, so do we,” says Anton.\n\nMission: escort the truck past the runway'],
    ['ポクロウシク東 · 廃飛行場', '2025年5月末', '雨の中の給水車', '水も薬も3日途絶えている。ようやくトラックが1台届いたが、道は滑走路を横切るしかない。「トラックが止まれば俺たちも終わりだ」とアントンが言う。\n\n任務：滑走路の先までトラックを護送せよ'],
    ['波克罗夫斯克以东 · 废弃机场', '2025年5月底', '雨中的水车', '断水断药已经三天。总算来了一辆卡车，但唯一的路要横穿跑道。"卡车一停，我们也完了。"安东说。\n\n任务：护送卡车越过跑道'],
    ['Este de Pokrovsk · Aeródromo abandonado', 'Finales de mayo de 2025', 'El camión del agua bajo la lluvia', 'Tres días sin agua ni medicinas. Por fin ha llegado un camión, pero solo se puede pasar cruzando la pista. «Si se para el camión, se acabó para nosotros», dice Antón.\n\nMisión: escolta el camión al otro lado de la pista'],
    ['Est de Pokrovsk · Aérodrome abandonné', 'Fin mai 2025', 'Le camion d’eau sous la pluie', 'Trois jours sans eau ni médicaments. Un camion est enfin arrivé, mais il faut traverser la piste. « Si le camion s’arrête, nous aussi », dit Anton.\n\nMission : escortez le camion au-delà de la piste']]);
  redir('r8_1', 'r8_2', 'r8_1b');
})();

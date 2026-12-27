const LX=['en','ko','ja','zh-Hans','es','fr'];
const UI={
title:['Rankings','게임 순위','ランキング','游戏排行榜','Clasificación','Classement'],
lead:['Best scores and records from every QUXO game.','모든 QUXO 게임의 최고 점수와 기록이에요.','すべてのQUXOゲームのベストスコアと記録です。','所有 QUXO 游戏的最高分与纪录。','Las mejores puntuaciones y récords de todos los juegos de QUXO.','Les meilleurs scores et records de tous les jeux QUXO.'],
my:['My records','내 기록','自分の記録','我的纪录','Mis récords','Mes records'],
join:['Choose a nickname to join the rankings','별명을 정하면 순위에 참가해요','ニックネームを決めてランキングに参加','设置昵称，加入排行榜','Elige un apodo para entrar en la clasificación','Choisissez un pseudo pour entrer au classement'],
hint:['Everyone can see your nickname and records. Please do not use your real name. No wallet is needed.','별명과 기록은 모두에게 보여요. 실명은 쓰지 마세요. 지갑은 필요 없어요.','ニックネームと記録は全員に公開されます。本名は使わないでください。ウォレットは不要です。','所有人都能看到您的昵称和纪录。请勿使用真实姓名。无需钱包。','Todos pueden ver tu apodo y tus récords. No uses tu nombre real. No necesitas billetera.','Tout le monde peut voir votre pseudo et vos records. N’utilisez pas votre vrai nom. Aucun portefeuille requis.'],
nick:['Nickname (2–14 characters)','별명 (2~14자)','ニックネーム（2〜14文字）','昵称（2–14 个字符）','Apodo (2–14 caracteres)','Pseudo (2 à 14 caractères)'],
go:['Join','참가','参加','加入','Entrar','Participer'],save:['Save','저장','保存','保存','Guardar','Enregistrer'],
edit:['Change nickname','별명 바꾸기','ニックネーム変更','修改昵称','Cambiar apodo','Changer de pseudo'],
del:['Delete my records','내 기록 삭제','自分の記録を削除','删除我的纪录','Borrar mis récords','Supprimer mes records'],
del2:['Tap again to delete','한 번 더 누르면 삭제','もう一度押すと削除','再次点击即删除','Pulsa otra vez para borrar','Appuyez encore pour supprimer'],
none:['No records in this browser yet. Play a game first!','이 브라우저에는 아직 기록이 없어요. 먼저 게임을 해 보세요!','このブラウザにはまだ記録がありません。まずはゲームで遊びましょう！','此浏览器中还没有纪录，先去玩一局吧！','Aún no hay récords en este navegador. ¡Juega primero!','Aucun record dans ce navigateur. Jouez d’abord !'],
empty:['No records yet. Be the first!','아직 기록이 없어요. 첫 번째가 되어 보세요!','まだ記録がありません。最初の一人になりましょう！','还没有纪录，来当第一名吧！','Aún no hay récords. ¡Sé el primero!','Aucun record pour le moment. Soyez le premier !'],
play:['Play','플레이','プレイ','开始游戏','Jugar','Jouer'],you:['You','나','自分','我','Tú','Vous'],
load:['Loading…','불러오는 중…','読み込み中…','加载中…','Cargando…','Chargement…'],
fail:['Could not load. Please try again.','불러오지 못했어요. 다시 시도해 주세요.','読み込めませんでした。もう一度お試しください。','加载失败，请重试。','No se pudo cargar. Inténtalo de nuevo.','Chargement impossible. Réessayez.'],
name:['Please use 2–14 letters or numbers. Some words are not allowed.','2~14자의 글자나 숫자로 적어 주세요. 쓸 수 없는 말이 있어요.','2〜14文字の文字か数字で入力してください。使えない言葉もあります。','请使用 2–14 个文字或数字，部分词语不可用。','Usa de 2 a 14 letras o números. Algunas palabras no están permitidas.','Utilisez 2 à 14 lettres ou chiffres. Certains mots sont interdits.'],
used:['That nickname is already taken.','이미 쓰고 있는 별명이에요.','そのニックネームは使用中です。','该昵称已被使用。','Ese apodo ya está en uso.','Ce pseudo est déjà pris.'],
wait:['Please try again in a few minutes.','몇 분 뒤에 다시 시도해 주세요.','数分後にもう一度お試しください。','请几分钟后再试。','Inténtalo de nuevo en unos minutos.','Réessayez dans quelques minutes.'],
note:['Records are kept separately in each browser, so your phone and PC count separately. Clearing browser data also removes your access to them. Rankings are just for fun: there are no coin or cash rewards. Records that look manipulated may be removed.','기록은 브라우저마다 따로 저장돼서 휴대폰과 PC 기록은 합쳐지지 않아요. 브라우저 데이터를 지우면 내 기록을 더는 관리할 수 없어요. 순위는 재미로 즐기는 것이고 코인이나 현금 보상은 없어요. 조작이 의심되는 기록은 지울 수 있어요.','記録はブラウザごとに保存されるため、スマホとPCの記録は合算されません。ブラウザのデータを消すと、自分の記録を管理できなくなります。ランキングは楽しむためのもので、コインや現金の報酬はありません。不正が疑われる記録は削除することがあります。','纪录按浏览器分别保存，手机与电脑的纪录不会合并。清除浏览器数据后，您将无法再管理自己的纪录。排行榜仅供娱乐，没有代币或现金奖励。疑似作弊的纪录可能会被删除。','Los récords se guardan por navegador, así que el móvil y el PC cuentan por separado. Si borras los datos del navegador, dejarás de poder gestionarlos. La clasificación es solo por diversión: no hay recompensas en monedas ni en dinero. Los récords sospechosos pueden eliminarse.','Les records sont enregistrés par navigateur : téléphone et PC comptent séparément. Si vous effacez les données du navigateur, vous ne pourrez plus les gérer. Le classement est juste pour le plaisir : aucune récompense en jetons ou en argent. Les records suspects peuvent être supprimés.'],
demo:['Test version: the players and scores below are samples.','시험판: 아래 플레이어와 점수는 예시예요.','テスト版：以下のプレイヤーとスコアはサンプルです。','测试版：以下玩家和分数均为示例。','Versión de prueba: los jugadores y las puntuaciones son ejemplos.','Version de test : les joueurs et les scores sont des exemples.'],
close:['Close','닫기','閉じる','关闭','Cerrar','Fermer'],since:['Joined {0}','{0} 참가','{0} 参加','{0} 加入','Desde el {0}','Inscrit le {0}'],
rank:['#{0} of {1}','{1}명 중 {0}위','{1}人中 {0}位','{1} 人中第 {0} 名','{0}.º de {1}','{0}e sur {1}'],
upd:['Your records are up to date.','내 기록이 최신이에요.','記録は最新です。','您的纪录已是最新。','Tus récords están al día.','Vos records sont à jour.']
};
const V={ // how a value is shown
t:null,
pt:['{0} pts','{0}점','{0}点','{0} 分','{0} pts','{0} pts'],w:['Wave {0}','웨이브 {0}','ウェーブ {0}','第 {0} 波','Oleada {0}','Vague {0}'],
st:['{0} stars','별 {0}개','星 {0}個','{0} 颗星','{0} estrellas','{0} étoiles'],n:['{0} nights','밤 {0}개','{0}夜','{0} 夜','{0} noches','{0} nuits'],
e:['{0} of 6 endings','결말 {0}/6','エンディング {0}/6','结局 {0}/6','{0} de 6 finales','{0} fins sur 6'],lv:['Level {0}','레벨 {0}','レベル {0}','等级 {0}','Nivel {0}','Niveau {0}'],
win:['{0} wins','{0}승','{0}勝','{0} 胜','{0} victorias','{0} victoires'],sg:['Stage {0}','{0}단계','ステージ {0}','第 {0} 关','Fase {0}','Étape {0}'],k:['{0} kills','{0} 처치','{0} 撃破','击败 {0}','{0} derribos','{0} éliminations'],
f:['Floor {0}','{0}층','{0}階','第 {0} 层','Piso {0}','Étage {0}'],a:[['','Stone Age','Bronze Age','Iron Age'],['','선사 시대','청동기 시대','철기 시대'],['','石器時代','青銅器時代','鉄器時代'],['','石器时代','青铜时代','铁器时代'],['','Edad de Piedra','Edad del Bronce','Edad del Hierro'],['','Âge de pierre','Âge du bronze','Âge du fer']]
};
const TR={city:['Neon City','네온 시티','ネオンシティ','霓虹城市','Ciudad de neón','Cité néon'],coast:['Sunset Coast','선셋 코스트','サンセットコースト','落日海岸','Costa del atardecer','Côte du couchant'],snow:['Winter Pass','윈터 패스','ウィンターパス','冬季山道','Paso invernal','Col d’hiver'],ring:['Grand Prix Circuit','그랑프리 서킷','グランプリサーキット','大奖赛赛道','Circuito Gran Premio','Circuit Grand Prix']};
const REV=[' · reverse',' · 역방향',' · 逆走',' · 反向',' · inverso',' · inversé'];
const MP={city:['Snowbound city','눈 덮인 도시','雪の街','雪城','Ciudad nevada','Ville enneigée'],rail:['Rail yard','철도 기지','鉄道基地','铁路编组站','Estación de trenes','Gare de triage'],air:['Airfield','비행장','飛行場','机场','Aeródromo','Aérodrome'],village:['Village','마을','村','村庄','Aldea','Village'],ruins:['Ruins','폐허','廃墟','废墟','Ruinas','Ruines']};
const NG=[['Nightmare Night · Story','악몽의 밤 · 이야기','悪夢の夜 · ストーリー','噩梦之夜 · 剧情','Noche de pesadilla · Historia','Nuit de cauchemar · Histoire'],['Nightmare Night · Normal','악몽의 밤 · 보통','悪夢の夜 · ふつう','噩梦之夜 · 普通','Noche de pesadilla · Normal','Nuit de cauchemar · Normal'],['Nightmare Night · Nightmare','악몽의 밤 · 악몽','悪夢の夜 · 悪夢','噩梦之夜 · 噩梦','Noche de pesadilla · Pesadilla','Nuit de cauchemar · Cauchemar']];
const j=(a,b)=>a.map((x,i)=>x+b[i]);
// game: [folder, title, card, boards: [id, label, unit, sub unit]]
const GAMES=[
['burnline','BURNLINE','burnline-card.webp',[...['city','coast','snow','ring'].flatMap(t=>[['lap_'+t+'_0',TR[t],'t'],['lap_'+t+'_1',j(TR[t],REV),'t']]),['career',['Career stars','커리어 별','キャリアの星','生涯星数','Estrellas de carrera','Étoiles de carrière'],'st']]],
['breathe',"DON'T BREATHE A WORD",'breathe-card.webp',[...[1,2,0].map(d=>['night_'+d,NG[d],'n']),['ends',['Endings found','발견한 결말','見つけた結末','已发现的结局','Finales vistos','Fins découvertes'],'e']]],
['frontline','FRONTLINE: SURVIVOR','frontline-card.webp',[...Object.keys(MP).map(m=>['surv_'+m,MP[m],'pt','w']),['ops',['Special ops stars','특수작전 별','特殊作戦の星','特种作战星数','Estrellas de operaciones','Étoiles des opérations'],'st']]],
['empire','EMPIRE CHRONICLES','empire-card.webp',[['age',['Best age','도달한 시대','到達した時代','到达的时代','Edad alcanzada','Âge atteint'],'a','k']]],
['rooftop','ROOFTOP DEFENSE','rooftop-card.webp',[['wave',['Best wave','최고 웨이브','最高ウェーブ','最高波数','Mejor oleada','Meilleure vague'],'w']]],
['outlaws','NEON OUTLAWS','outlaws-card.webp',[['lv',['Level','레벨','レベル','等级','Nivel','Niveau'],'lv'],['wins',['Race wins','경주 우승','レース勝利','比赛胜场','Carreras ganadas','Courses gagnées'],'win']]],
['defense','STRIKE FORCE Q','defense-card.webp',[['stage',['Missions cleared','깬 단계','クリアした作戦','已通关任务','Misiones superadas','Missions réussies'],'sg'],['kills',['Total kills','총 처치','総撃破数','总击败数','Derribos totales','Éliminations'],'k']]],
['realms','Entangled Realms','realms.webp',[['tower',['Tower of Trials','시련의 탑','試練の塔','试炼之塔','Torre de Pruebas','Tour des Épreuves'],'f'],['stage',['Stage','단계','ステージ','关卡','Fase','Étape'],'sg'],['lv',['Hero level','영웅 레벨','ヒーローレベル','英雄等级','Nivel del héroe','Niveau du héros'],'lv']]],
['pop','Entangled Pop','pop.webp',[['stage',['Stage','단계','ステージ','关卡','Fase','Étape'],'sg'],['stars',['Total stars','모은 별','集めた星','总星数','Estrellas totales','Étoiles totales'],'st']]]
];

// Arcade profile: 60 achievements. Order of names: en, ko, ja, zh-Hans, es, fr
// t = tier (1 bronze, 2 silver, 3 gold) · b = record board, n = value to reach · k = own description (KD) with its own progress function
const XP=[0,50,100,200],F_CITY=['city','coast','snow','ring'],F_SURV=['city','rail','air','village','ruins'];
const lap=(R,t)=>R['burnline.lap_'+t+'_0']||R['burnline.lap_'+t+'_1']?1:0,surv=R=>F_SURV.filter(m=>R['frontline.surv_'+m]).length,kills=R=>(R['empire.age']||[0,0])[1];
const ACH={
skyline:[
{t:1,b:'worth',n:3e6,N:['Street hustle','거리의 장사꾼','路上の商売人','街头生意人','Vendedor callejero','Commerce de rue']},
{t:1,b:'worth',n:6e6,N:['First million','첫 백만장자','初めての百万長者','第一个百万','El primer millón','Premier million']},
{t:2,b:'worth',n:9e6,N:['Beachfront billions','해변의 억만장자','ビーチの億万長者','海滨亿万富翁','Miles de millones','Milliardaire en bord de mer']},
{t:2,b:'worth',n:12e6,N:['Neon trillionaire','네온 조만장자','ネオンの兆万長者','霓虹万亿富豪','Billones de neón','Fortune de néon']},
{t:3,b:'worth',n:18e6,N:['City owner','도시의 주인','街のオーナー','城市之主','Dueño de la ciudad','Maître de la ville']}],
atlas:[
{t:1,b:'win',n:1,N:['Lucky roll','행운의 주사위','幸運のサイコロ','幸运骰子','Dado de la suerte','Coup de dés']},
{t:1,b:'worth',n:20000,N:['Land baron','땅부자','大地主','大地主','Terrateniente','Grand propriétaire']},
{t:2,b:'win',n:5,N:['World traveler','세계 여행가','世界の旅人','环球旅行家','Trotamundos','Globe-trotteur']},
{t:2,b:'worth',n:50000,N:['Landmark collector','랜드마크 수집가','ランドマーク収集家','地标收藏家','Coleccionista de monumentos','Collectionneur de monuments']},
{t:3,b:'win',n:20,N:['World tour','세계 정복','世界制覇','称霸世界','Gira mundial','Tour du monde']}],
burnline:[
{t:1,k:'lap',f:R=>[Math.max(...F_CITY.map(t=>lap(R,t))),1],N:['Rolling start','첫 질주','初走行','首次飞驰','Primera vuelta','Premier départ']},
{t:1,b:'career',n:10,N:['Open road','열린 도로','ひらけた道','一路畅行','Carretera abierta','Route ouverte']},
{t:2,k:'laps',f:R=>[F_CITY.reduce((a,t)=>a+lap(R,t),0),4],N:['Four corners','코스 마스터','全コース走破','四大赛道','Los cuatro circuitos','Les quatre circuits']},
{t:2,b:'career',n:60,N:['Cold blood','얼음 심장','氷の心臓','冷静车手','Sangre fría','Sang-froid']},
{t:3,b:'career',n:120,N:['Burn the line','한계 돌파','限界突破','突破极限','Más allá del límite','Au-delà des limites']}],
breathe:[
{t:1,b:'ends',n:1,N:['Way out','출구','出口','出口','La salida','La sortie']},
{t:1,k:'night1',f:R=>[Math.max(...[0,1,2].map(d=>(R['breathe.night_'+d]||[0])[0])),1],N:['First night','첫 번째 밤','最初の夜','第一夜','Primera noche','Première nuit']},
{t:2,b:'ends',n:3,N:['Class dismissed','수업 끝','授業終了','放学了','Fin de la clase','Fin des cours']},
{t:2,b:'night_1',n:5,N:['Silent nights','숨죽인 밤','息をひそめた夜','屏息之夜','Noches en silencio','Nuits silencieuses']},
{t:3,b:'ends',n:6,N:['Every truth','모든 진실','すべての真実','全部真相','Toda la verdad','Toute la vérité']}],
frontline:[
{t:1,k:'surv1',f:R=>[Math.min(1,surv(R)),1],N:['Boots on the ground','첫 전장','初陣','初上战场','Primer combate','Premier combat']},
{t:1,b:'ops',n:3,N:['First orders','첫 임무','最初の任務','首个任务','Primeras órdenes','Premiers ordres']},
{t:2,k:'surv5',f:R=>[surv(R),5],N:['Every front','모든 전선','全戦線','全线作战','Todos los frentes','Tous les fronts']},
{t:2,b:'ops',n:18,N:['Special forces','특수부대','特殊部隊','特种部队','Fuerzas especiales','Forces spéciales']},
{t:3,b:'ops',n:36,N:['Survivor','생존자','生存者','幸存者','Superviviente','Survivant']}],
empire:[
{t:1,b:'age',n:2,N:['New age','새 시대','新しい時代','新时代','Nueva era','Nouvel âge']},
{t:1,k:'kill',f:R=>[kills(R),50],N:['Village guard','마을 지킴이','村の守り手','村庄守卫','Guardián de la aldea','Garde du village']},
{t:2,k:'kill',f:R=>[kills(R),300],N:['Bronze shield','청동 방패','青銅の盾','青铜之盾','Escudo de bronce','Bouclier de bronze']},
{t:2,b:'age',n:3,N:['Iron will','철의 의지','鉄の意志','钢铁意志','Voluntad de hierro','Volonté de fer']},
{t:3,k:'kill',f:R=>[kills(R),1000],N:['Empire builder','제국의 건설자','帝国の建設者','帝国缔造者','Constructor de imperios','Bâtisseur d’empire']}],
rooftop:[
{t:1,b:'wave',n:5,N:['Hold the roof','옥상 사수','屋上を守れ','坚守屋顶','Defiende la azotea','Tenir le toit']},
{t:1,b:'wave',n:10,N:['Double digits','두 자릿수','2桁突入','突破两位数','Dos cifras','Deux chiffres']},
{t:2,b:'wave',n:20,N:['Tower crew','포탑 부대','タワー部隊','炮塔小队','Equipo de torres','L’équipe des tours']},
{t:2,b:'wave',n:30,N:['Boss breaker','보스 사냥꾼','ボスハンター','首领猎手','Cazajefes','Tueur de boss']},
{t:3,b:'wave',n:50,N:['Last ones standing','최후의 생존자들','最後の生き残り','最后的幸存者','Los últimos en pie','Derniers debout']}],
outlaws:[
{t:1,b:'lv',n:5,N:['New in town','새 얼굴','新顔','初来乍到','Recién llegado','Nouveau en ville']},
{t:1,b:'wins',n:1,N:['Prize money','첫 상금','初賞金','首笔奖金','Primer premio','Première prime']},
{t:2,b:'wins',n:25,N:['Street racer','거리의 레이서','ストリートレーサー','街头车手','Corredor callejero','Pilote de rue']},
{t:2,b:'lv',n:15,N:['Most wanted','지명수배자','指名手配','头号通缉','El más buscado','Le plus recherché']},
{t:3,b:'lv',n:40,N:['Neon legend','네온의 전설','ネオンの伝説','霓虹传奇','Leyenda de neón','Légende de néon']}],
defense:[
{t:1,b:'stage',n:10,N:['Clear skies','맑은 하늘','晴れた空','晴空','Cielo despejado','Ciel dégagé']},
{t:1,b:'stage',n:50,N:['Air superiority','제공권 장악','制空権','制空权','Superioridad aérea','Maîtrise du ciel']},
{t:2,b:'kills',n:5000,N:['Heavy armor','중장갑','重装甲','重型装甲','Blindaje pesado','Blindage lourd']},
{t:2,b:'stage',n:200,N:['Iron dome','철벽 방어','鉄壁の守り','铜墙铁壁','Muro de acero','Mur d’acier']},
{t:3,b:'stage',n:1000,N:['Commander Q','사령관 Q','司令官Q','指挥官 Q','Comandante Q','Commandant Q']}],
realms:[
{t:1,b:'stage',n:5,N:['First steps','첫걸음','はじめの一歩','第一步','Primeros pasos','Premiers pas']},
{t:1,b:'lv',n:10,N:['Rising hero','떠오르는 영웅','新進気鋭の英雄','新星英雄','Héroe en ascenso','Héros en devenir']},
{t:2,b:'tower',n:20,N:['Tower climber','탑을 오르는 자','塔を登る者','登塔者','Escalador de la torre','Grimpeur de la tour']},
{t:2,b:'stage',n:50,N:['Deep realms','깊은 세계','深き世界','深境','Reinos profundos','Royaumes profonds']},
{t:3,b:'stage',n:100,N:['Realm champion','세계의 수호자','世界の守護者','领域冠军','Campeón de los reinos','Champion des royaumes']}],
pop:[
{t:1,b:'stage',n:10,N:['Sweet start','달콤한 시작','甘いスタート','甜蜜开局','Dulce comienzo','Doux départ']},
{t:1,b:'stars',n:60,N:['Star picker','별 줍기','星ひろい','摘星星','Recogedor de estrellas','Cueilleur d’étoiles']},
{t:2,b:'stage',n:100,N:['Hundred up','100단계 돌파','100ステージ突破','百关达成','Cien fases','Cent étapes']},
{t:2,b:'stars',n:500,N:['Animal friends','동물 친구들','どうぶつの友だち','动物好友','Amigos animales','Amis des animaux']},
{t:3,b:'stage',n:500,N:['Northern lights','오로라','オーロラ','北极光','Aurora boreal','Aurore boréale']}],
royale:[
{t:1,b:'bj',n:3,N:['Hot hand','뜨거운 손','好調','手气正旺','Buena mano','Main chaude']},
{t:1,b:'win',n:1000,N:['Nice spin','멋진 한 판','ナイススピン','漂亮一局','Buena tirada','Beau tirage']},
{t:2,b:'bj',n:7,N:['Lucky seven','행운의 7','ラッキーセブン','幸运七','Siete de la suerte','Sept porte-bonheur']},
{t:2,b:'profit',n:10000,N:['High roller','하이 롤러','ハイローラー','豪客','Gran apostador','Gros joueur']},
{t:3,b:'win',n:50000,N:['Jackpot night','잭팟의 밤','ジャックポットの夜','头奖之夜','Noche de jackpot','Nuit du jackpot']}]
};
const KD={lap:['Finish a lap on any course','아무 코스나 한 바퀴 완주','いずれかのコースを1周完走','在任意赛道完成一圈','Completa una vuelta en cualquier circuito','Terminez un tour sur un circuit'],
laps:['Finish a lap on all four courses','네 코스를 모두 완주','4つのコースをすべて完走','在四条赛道各完成一圈','Completa una vuelta en los cuatro circuitos','Terminez un tour sur les quatre circuits'],
night1:['Survive one Nightmare Night','악몽의 밤을 한 번 버티기','悪夢の夜を1回生き延びる','熬过一次噩梦之夜','Sobrevive a una Noche de pesadilla','Survivez à une Nuit de cauchemar'],
surv1:['Set a record in survival mode','생존 모드 기록 세우기','サバイバルモードで記録を残す','在生存模式中留下纪录','Consigue un récord en supervivencia','Établissez un record en survie'],
surv5:['Set a survival record on all five maps','다섯 전장 모두 생존 기록 세우기','5つのマップすべてでサバイバル記録を残す','在五张地图都留下生存纪录','Récord de supervivencia en los cinco mapas','Un record de survie sur les cinq cartes'],
kill:['Defeat {0} enemies in your best game','최고 기록 게임에서 적 {0} 처치','最高記録のゲームで敵を{0}体倒す','在最佳纪录局中击败 {0} 名敌人','Derrota a {0} enemigos en tu mejor partida','Battez {0} ennemis dans votre meilleure partie']};
const TX={
title:['My profile','내 프로필','マイプロフィール','我的主页','Mi perfil','Mon profil'],guest:['Guest','게스트','ゲスト','访客','Invitado','Invité'],
login:['Log in','로그인','ログイン','登录','Entrar','Connexion'],logw:['Log in with wallet','지갑으로 로그인','ウォレットでログイン','用钱包登录','Entrar con billetera','Se connecter avec un portefeuille'],
why:['Log in to bring your phone and PC records together and join the rankings. It takes one free signature.','로그인하면 휴대폰과 PC 기록이 합쳐지고 순위에도 올라가요. 무료 서명 한 번이면 돼요.','ログインするとスマホとPCの記録が合算され、ランキングにも載ります。無料の署名を1回するだけです。','登录后可合并手机和电脑的纪录并进入排行榜。只需一次免费签名。','Entra para unir tus récords del móvil y el PC y aparecer en la clasificación. Basta una firma gratuita.','Connectez-vous pour réunir vos records du téléphone et du PC et entrer au classement. Une signature gratuite suffit.'],
safe:['A signature is not a transaction and costs nothing. We never ask for your recovery phrase.','서명은 거래가 아니라서 비용이 없어요. 복구 문구는 절대 묻지 않아요.','署名は取引ではなく、費用はかかりません。リカバリーフレーズをお聞きすることはありません。','签名不是交易，不收取任何费用。我们绝不会索要您的助记词。','Firmar no es una transacción y no cuesta nada. Nunca pedimos tu frase de recuperación.','Signer n’est pas une transaction et ne coûte rien. Nous ne demandons jamais votre phrase de récupération.'],
out:['Log out','로그아웃','ログアウト','退出登录','Salir','Se déconnecter'],outn:['Your records stay saved in your wallet account.','기록은 지갑 계정에 그대로 남아요.','記録はウォレットのアカウントに残ります。','纪录仍保存在您的钱包账户中。','Tus récords siguen guardados en tu cuenta.','Vos records restent enregistrés dans votre compte.'],
cover:['Change cover','배경 바꾸기','背景を変更','更换背景','Cambiar portada','Changer le fond'],pic:['Choose a picture','사진 고르기','画像を選ぶ','选择头像','Elige una imagen','Choisir une image'],ttl:['Choose a title','칭호 고르기','称号を選ぶ','选择称号','Elige un título','Choisir un titre'],
picn:['Unlock achievements to get more pictures.','업적을 얻으면 고를 수 있는 사진이 늘어나요.','実績を解除すると選べる画像が増えます。','解锁成就可获得更多头像。','Desbloquea logros para tener más imágenes.','Débloquez des succès pour obtenir plus d’images.'],ttln:['Every achievement you unlock becomes a title.','얻은 업적의 이름을 칭호로 쓸 수 있어요.','解除した実績の名前を称号にできます。','解锁的成就名称可作为称号使用。','Cada logro que desbloqueas se convierte en un título.','Chaque succès débloqué devient un titre.'],
none:['No title','칭호 없음','称号なし','无称号','Sin título','Sans titre'],lv:['Level {0}','레벨 {0}','レベル {0}','等级 {0}','Nivel {0}','Niveau {0}'],next:['{0} XP to next level','다음 레벨까지 {0}점','次のレベルまで{0} XP','距下一级还需 {0} 经验','{0} XP para el siguiente nivel','{0} XP avant le niveau suivant'],max:['Top level','최고 레벨','最高レベル','最高等级','Nivel máximo','Niveau maximum'],
played:['Games played','즐긴 게임','遊んだゲーム','玩过的游戏','Juegos jugados','Jeux joués'],ach:['Achievements','업적','実績','成就','Logros','Succès'],best:['Best rank','최고 순위','最高順位','最高排名','Mejor puesto','Meilleur rang'],
keep:['Keep playing','이어서 하기','続きから遊ぶ','继续游戏','Seguir jugando','Reprendre'],go:['Continue','계속하기','続ける','继续','Continuar','Continuer'],play:['Play','플레이','プレイ','开始游戏','Jugar','Jouer'],start:['Pick your first game','첫 게임을 골라보세요','最初のゲームを選ぼう','选择您的第一款游戏','Elige tu primer juego','Choisissez votre premier jeu'],
startn:['Play any game and your first badges appear here.','아무 게임이나 하면 첫 배지가 여기에 생겨요.','どのゲームでも遊べば、最初のバッジがここに現れます。','玩任意一款游戏，首批徽章就会出现在这里。','Juega a cualquiera y tus primeras insignias aparecerán aquí.','Jouez à n’importe quel jeu et vos premiers badges apparaîtront ici.'],
show:['Showcase','자랑하는 업적','ショーケース','成就展示','Vitrina','Vitrine'],mine:['My games','내 게임','マイゲーム','我的游戏','Mis juegos','Mes jeux'],more:['Not played yet','아직 안 해본 게임','まだ遊んでいないゲーム','尚未玩过','Aún sin jugar','Pas encore joués'],
pin:['Show on my profile','프로필에 자랑하기','プロフィールに飾る','展示在主页','Mostrar en mi perfil','Afficher sur mon profil'],unpin:['Remove from showcase','자랑에서 빼기','ショーケースから外す','从展示中移除','Quitar de la vitrina','Retirer de la vitrine'],got:['Unlocked','달성','解除済み','已解锁','Desbloqueado','Débloqué'],xp:['+{0} XP','+{0}점','+{0} XP','+{0} 经验','+{0} XP','+{0} XP'],
fresh:['New achievements: {0}','새 업적 {0}개를 얻었어요!','新しい実績：{0}個','新成就：{0} 个','Logros nuevos: {0}','Nouveaux succès : {0}'],rank:['#{0} overall','전체 {0}위','全体{0}位','总排名第 {0}','Puesto {0}','{0}e au classement'],
note:['Levels and badges are for fun, with no coin or cash rewards. Your picture, cover and title are saved in this browser. Game progress also stays in each browser.','레벨과 배지는 재미를 위한 것이고 코인이나 현금 보상은 없어요. 사진, 배경, 칭호는 이 브라우저에 저장돼요. 게임 진행 상황도 브라우저마다 따로 남아요.','レベルとバッジは楽しむためのもので、コインや現金の報酬はありません。画像、背景、称号はこのブラウザに保存されます。ゲームの進行状況もブラウザごとに残ります。','等级和徽章仅供娱乐，没有代币或现金奖励。头像、背景和称号保存在此浏览器中，游戏进度也分别保存在各浏览器。','Los niveles e insignias son por diversión, sin premios en monedas ni dinero. Tu imagen, portada y título se guardan en este navegador. El progreso de los juegos también queda en cada navegador.','Les niveaux et badges sont pour le plaisir, sans récompense en jetons ni en argent. Votre image, votre fond et votre titre sont enregistrés dans ce navigateur. La progression des jeux reste aussi dans chaque navigateur.'],
rk:['Rankings','게임 순위','ランキング','排行榜','Clasificación','Classement'],
cancel:['Login was cancelled.','로그인을 취소했어요.','ログインをキャンセルしました。','已取消登录。','Has cancelado el inicio de sesión.','Connexion annulée.'],signm:['Approve the message in your wallet to log in…','지갑에서 메시지를 승인하면 로그인돼요…','ウォレットでメッセージを承認するとログインできます…','请在钱包中批准消息以登录…','Aprueba el mensaje en tu billetera para entrar…','Approuvez le message dans votre portefeuille pour vous connecter…'],
opened:['Finish logging in inside the wallet app, then come back here. Check code: {0}','지갑 앱에서 로그인을 마치고 이 화면으로 돌아오세요. 확인 코드: {0}','ウォレットアプリでログインを完了し、この画面に戻ってください。確認コード：{0}','请在钱包应用中完成登录，然后返回此页面。确认码：{0}','Termina de entrar en la app de tu billetera y vuelve aquí. Código: {0}','Terminez la connexion dans l’application du portefeuille, puis revenez ici. Code : {0}'],
from:['Log in here to log in the browser you came from too. Check code: {0}. If you did not open this yourself, close this page.','여기서 로그인하면 방금 열었던 브라우저도 함께 로그인돼요. 확인 코드: {0}. 직접 연 화면이 아니라면 닫아 주세요.','ここでログインすると、元のブラウザも一緒にログインされます。確認コード：{0}。自分で開いた画面でなければ閉じてください。','在此登录后，您来时的浏览器也会一并登录。确认码：{0}。如果不是您本人打开的，请关闭此页面。','Al entrar aquí, también entrará el navegador del que vienes. Código: {0}. Si no abriste esto tú, cierra la página.','Se connecter ici connecte aussi le navigateur d’où vous venez. Code : {0}. Si vous n’avez pas ouvert cette page, fermez-la.'],
done:['Logged in. Go back to the browser you play in.','로그인됐어요. 게임하던 브라우저로 돌아가면 돼요.','ログインしました。いつも遊ぶブラウザに戻ってください。','已登录。请返回您玩游戏的浏览器。','Has entrado. Vuelve al navegador donde juegas.','Connecté. Revenez au navigateur où vous jouez.'],
dm:['Test version','시험판','テスト版','测试版','Versión de prueba','Version de test'],d1:['Sample player','예시 플레이어','サンプル','示例玩家','Jugador de ejemplo','Joueur exemple'],d2:['First visit','처음 온 사람','はじめての方','首次访问','Primera visita','Première visite']};

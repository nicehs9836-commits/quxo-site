// NEON OUTLAWS · UI: language, input, HUD, minimap, sound, menus, boot
'use strict';
let LANG = 'en'; try { const l = new URLSearchParams(location.search).get('lang') || localStorage.getItem('quxo-lang') || navigator.language || 'en'; LANG = ['ko', 'ja', 'es', 'fr'].find(x => l.toLowerCase().startsWith(x)) || (/^zh/i.test(l) ? 'zh-Hans' : 'en'); } catch {}
const STR = {
  ko: { bailUsed: n => `🪪 보석 카드로 바로 풀려났어요 · 남은 카드 ${n}장`, bailHave: n => `가진 카드 ${n}장`, priceUp: p => `1월 1일부터 ${p} QUXO`, bustedTip: '💡 보석 카드가 있으면 벌금 없이 풀려나요 (NEON MART › QUXO)', start: '게임 시작', cont: '이어하기', newGame: '처음부터', howto: '조작법', beta: '테스트 중', tagline: '네온 도시를 질주하라. 미션을 깨고, 경찰을 따돌리고, 차를 모아라.',
    enterHint: '「타기」 버튼(PC: E)을 누르면 차에 타요', wreckedHint: '차가 망가졌어요. E / 「내리기」 버튼으로 내리세요',
    btn: { ride: '타기', exit: '내리기', punch: '주먹', bat: '방망이', baton: '전기봉', run: '달리기', nitro: '부스터', drift: '드리프트', brake: '브레이크' }, tooFast: '너무 빨라요! 멈춘 뒤에 내리세요', rareFound: n => `⭐ 희귀차 「${n}」 발견! 차고(🔧)에 보관하면 컬렉션에 추가돼요`,
    wantedUp: '수배!', escaped: '경찰을 따돌렸다!', busted: 'BUSTED', bustedSub: n => `경찰서에서 풀려났어요 · 벌금 -$${n}`, bustedFail: '경찰에 잡혔어요', wrecked: '차가 망가졌어요!',
    passed: '미션 성공!', failed: '미션 실패', taxiLate: '손님이 화가 나서 내렸어요', timeUp: '시간 초과', leftCar: '차를 너무 오래 비웠어요', needCar: '차를 타고 와야 시작할 수 있어요', loseCopsFirst: '먼저 경찰을 따돌리세요',
    taxiPick: (n, N) => `🚕 손님 ${n}/${N} · 노란 표시로 가서 멈추세요`, taxiDrop: '🚕 목적지까지 모셔다 드리세요', fare: n => `🚕 요금 +$${n}`, taxiAll: '손님 모두 완료',
    delivTo: (n, N) => `📦 배달 ${n}/${N} · 표시된 곳에 멈추세요`, delivAll: '배달 3곳 완료', getawayGo: '💰 경찰을 피해 안전가옥(🏠)으로!', safeHome: '안전가옥 도착, 수배 해제',
    raceReady: '🏁 출발 준비!', raceStat: (a, b, p) => `🏁 체크포인트 ${a}/${b} · 현재 ${p}위`, race1: '1위!', race2: '2위', race3: '3위로 들어왔어요',
    offer: { taxi: ['🚕 택시 미션', '손님 5명을 제시간에 태워다 주세요'], deliv: ['📦 배달 미션', '3곳에 시간 안에 배달하세요'], race: ['🏁 길거리 레이스', '라이벌 2명과 체크포인트 레이스. 1위 $900'], getaway: ['💰 도주 미션', '★★★ 수배 상태로 은신처까지 도망치세요'], drift: ['🛞 드리프트 챌린지', '60초 안에 드리프트 4,000점 (「드리프트」 버튼 / Space)'], trial: ['⏱ 타임 어택', '시간 안에 체크포인트를 모두 통과하세요'] },
    escapeGo: s => `🚨 ${s} 경찰을 따돌리세요! (시야에서 벗어나기)`, stealGet: '🚗 표시된 차에 타세요', stealBring: '🚗 차고(🔧)까지 몰고 오세요 · 망가지면 실패', stealBack: '🚗 목표 차로 다시 돌아가세요', carWrecked: '목표 차가 망가졌어요', delivered: '배달 완료',
    driftGo: (a, b) => `🛞 드리프트 ${a.toLocaleString()} / ${b.toLocaleString()}`, driftDone: '드리프트 목표 달성', driftLost: '💥 드리프트 콤보 끊김',
    trialStat: (a, b) => `⏱ 체크포인트 ${a}/${b}`, trialDone: '타임 어택 성공',
    followFind: '🕵️ 검은 세단을 찾아 가까이 가세요', followStat: n => `🕵️ 미행 중 · ${n}초 남음 · 너무 붙으면 들켜요`, followClose: n => `🕵️ 놓치겠어요! ${n}초 안에 따라잡으세요`, lostHim: '목표를 놓쳤어요', spotted: '너무 가까이 붙어서 들켰어요', followDone: '미행 성공',
    takedownStat: n => `💥 목표 차량 내구도 ${n}% · 들이받으세요`, takenDown: '목표 정지',
    race2need1: '스토리 레이스는 1위를 해야 해요', retry: '루나(⭐)에게 다시 가면 재도전', legend: '도시의 전설', legendSub: '스토리 완료! 이제 도시는 네 거야', newChapter: '새 챕터 시작 · 지도의 ⭐로 가세요', opened: '새 지역 개방',
    lvUp: n => `레벨 업! 보너스 +$${n}`, needLv: n => `레벨 ${n}부터 살 수 있어요`, notNow: '지금은 할 수 없어요', sell: '팔기', sellQ: n => `이 차를 $${n}에 팔까요?`, hiddenIn: d => `${d} 어딘가`,
    story: '스토리', daily: '오늘의 도전과제', ach: '업적', stats: '기록', lv: '레벨', storyProg: (a, b) => `스토리 ${a}/${b}`, storyNext: '다음 미션', storyEnd: '스토리를 모두 끝냈어요!',
    stMiss: '미션 성공', stWins: '레이스 우승', stTaxi: '택시 손님', stKm: '주행 거리', stBust: '체포', stDrift: '최고 드리프트', reset: '매일 자정(한국 시간)에 바뀌어요',
    go: '시작', later: '나중에', noCops: '경찰차는 보관할 수 없어요', alreadyOwned: '이미 내 차예요', garageFull: '차고가 꽉 찼어요 (12대)', rareStored: '⭐ 희귀차 컬렉션 추가! 보너스 +$500', stored: '차고에 보관했어요',
    noCash: '돈이 부족해요', bought: n => `${n} 구입!`, storeFirst: '먼저 이 차를 차고에 보관(내 차로 등록)하세요', noDamage: '수리할 곳이 없어요',
    owned: '내 차', notOwned: '내 차 아님', store: '이 차 보관하기', repair: '수리', myCars: '내 차고', takeOut: '꺼내서 타기', spd: '속도', acc: '가속',
    up_eng: '엔진', up_grip: '핸들링', up_nos: '니트로', up_arm: '차체 강화', paintCost: '도색 1회 $150', colNote: '도시 곳곳에 숨은 희귀차를 찾아 차고에 보관하세요', hidden: '어딘가에 숨어 있어요',
    gMain: '차고', gShop: '구입', gTune: '튜닝', gPaint: '도색', gCol: '컬렉션', close: '나가기', pause: '일시정지', resume: '계속하기', title: '타이틀로', sound: '소리', music: '음악',
    bag: '가방', tabInv: '🎒 가방', tabShop: '🛒 상점', tabStyle: '🎨 꾸미기', itUse: '아이템', itUseBtn: '사용', itWeapon: '무기', itEquip: '들기', itEquipped: '들고 있음', itOwned: '보유 중', itConsum: '소모품', itMax: n => `종류마다 최대 ${n}개`, itFistNote: '기본 무기 · 세 번 때리면 K.O.',
    itBoxNote: '🎁 표시는 길에서 줍는 선물상자에서만 나와요.', itBoxOnly: '선물상자(🎁)에서만 얻을 수 있어요', itNeedCar: '차에 타고 있을 때 쓸 수 있어요', itNoCops: '지금은 수배 중이 아니에요', itBribed: '💵 뇌물이 통했어요! 수배 해제',
    itFixed: '차 수리 +40%', itFull: '부스터 가득!', itStarDown: '수배 별이 곧 하나 내려가요', itRare: '희귀 꾸미기 아이템 획득!',
    shItems: '🧰 소모품', shWeap: '🏏 무기', shStyle: '🎨 꾸미기', shLeave: '가게 나가기', shDeal: '오늘의 특가', shDealNote: '매일 자정(한국 시간)에 바뀌어요', shFull: '가득 참', shWeapNote: '산 무기는 가방(🎒)에서 바꿔 들 수 있어요.', shStyleNote: '산 건 바로 장착돼요. 🎁 표시는 길에서 줍는 선물상자에서만 나와요.',
    itStyleNote: '🛒 표시는 NEON MART에서, 🎁 표시는 선물상자에서 얻을 수 있어요.', itAtShop: '지도의 🛒 NEON MART에서 살 수 있어요', shopHint: '🛒 NEON MART · 멈추면 가게에 들어가요',
    qxTitle: 'QUXO 상점', qxSub: 'QUXO 코인으로 사는 한정 아이템이에요', qxDemo: '시험판이에요. 시험용 지갑으로 눌러볼 수 있고 실제 코인은 나가지 않아요.', qxConnected: w => `${w} 지갑으로 연결됐어요.`, qxDisconnect: '연결 끊기', qxRefresh: '새로 불러오기',
    qxConnectNote: '지갑을 연결하면 QUXO로 살 수 있어요. 게임은 지갑 없이도 무료예요.', qxTestWallet: '시험용 지갑 연결', qxLoading: '불러오는 중…', qxOdds: '확률', qxOddsCos: s => `희귀 꾸미기 8종: ${s}. 이미 가진 게 나오면 $3,000로 바뀌어요.`,
    qxFeeNote: '네트워크 수수료로 SOL이 아주 조금 나가요.', qxPay: n => `${n} QUXO 결제`, qxRules: '산 아이템은 지갑에 기록돼서 다른 기기에서도 같은 지갑을 연결하면 다시 받아요. 묶음(게임 머니·스타터 팩·선물상자)은 한 번만 게임에 들어가요. 되팔거나 환불할 수 없고, 대금은 QUXO 판매 지갑으로 들어가요. 게임 속 $는 QUXO로 바꿀 수 없어요.',
    qxCheckWallet: '지갑에서 확인해 주세요.', qxSign: '지갑에서 서명해 주세요. 돈은 나가지 않아요.', qxSignCancel: '서명을 취소했어요.', qxConnFail: '연결하지 못했어요. 잠시 뒤 다시 시도해 주세요.', qxNoWallet: '이 지갑이 설치되어 있지 않아요.', qxRelogin: '지갑을 다시 연결해 주세요.',
    qxConnectFirst: '먼저 지갑을 연결해 주세요.', qxOtherWallet: '로그인한 지갑과 달라요. 연결을 끊고 다시 연결해 주세요.', qxPreparing: '결제를 준비하고 있어요.', qxApprove: '지갑에서 승인해 주세요.', qxCancelled: '결제를 취소했어요.', qxWalletChanged: '지갑이 바뀌어서 멈췄어요. 돈은 나가지 않았어요.',
    qxConfirming: '결제를 확인하고 있어요.', qxBought: '구매 완료!', qxSlow: '확인이 늦어지고 있어요. 다시 결제하지 말고 잠시 뒤 상점을 다시 열어 주세요.', qxFail: '결제하지 못했어요. 돈은 나가지 않았어요.',
    qxErrQuxo: 'QUXO가 부족해요.', qxErrSol: '수수료로 낼 SOL이 조금 필요해요. 0.005 SOL 정도 넣어 주세요.', qxErrPending: '앞선 결제를 확인하고 있어요. 잠시 뒤 다시 열어 주세요.', qxErrClosed: '지금은 QUXO 상점이 쉬는 중이에요.', qxErrSlow: '잠시 뒤 다시 시도해 주세요.', qxErrOrder: '시간이 지났어요. 다시 눌러 주세요.', qxErrRejected: '결제가 처리되지 않았어요. 돈은 빠져나가지 않았어요.', qxErrOwned: '이미 가지고 있어요.',
    qxInGarage: '차고에 들어왔어요', qxDup: '이미 있어서 $3,000로 바뀜', qxOnly: 'NEON MART의 💎 QUXO 탭에서 살 수 있어요',
    talk: '루나 ⭐', tutSub: '지도의 ⭐(루나)를 찾아가면 스토리가 시작돼요',
    help: '<b>PC</b> · 걷기/운전 WASD·방향키 · 타기/내리기 E · 주먹(걸을 때) F 또는 Space · 드리프트 Space · 부스터/달리기 Shift · 일시정지 Esc<br><b>휴대폰</b> · 왼쪽 동그라미를 가고 싶은 방향으로 끌기 · 오른쪽 버튼은 이름 그대로예요 (걸을 때: 타기·주먹·달리기 / 운전할 때: 내리기·브레이크·부스터·드리프트)<br>사람을 때리면 쓰러졌다가 일어나서 도망가요. 경찰이 보면 수배가 올라가고, 가끔 맞서 싸우는 사람(💢)도 있어요.',
    note: '게임은 무료예요. 게임 속 돈($)은 게임 안에서만 쓰이고 QUXO로 바꿀 수 없어요. NEON MART의 💎 탭에서 QUXO로 한정 아이템을 살 수 있어요.' },
  en: { bailUsed: n => `🪪 Bail card used: you walk free · ${n} left`, bailHave: n => `You have ${n}`, priceUp: p => `From Jan 1: ${p} QUXO`, bustedTip: '💡 A bail card lets you walk free with no fine (NEON MART › QUXO)', start: 'Start', cont: 'Continue', newGame: 'New game', howto: 'Controls', beta: 'Beta', tagline: 'Rule the neon city. Run missions, lose the cops, collect rare rides.',
    enterHint: 'Press “Get in” (PC: E) to take the car', wreckedHint: 'Car is wrecked. Get out with E / “Get out”',
    btn: { ride: 'Get in', exit: 'Get out', punch: 'Punch', bat: 'Bat', baton: 'Baton', run: 'Run', nitro: 'Boost', drift: 'Drift', brake: 'Brake' }, tooFast: 'Too fast! Stop before getting out', rareFound: n => `⭐ Rare car "${n}" found! Store it at the garage (🔧) to collect it`,
    wantedUp: 'Wanted!', escaped: 'You lost the cops!', busted: 'BUSTED', bustedSub: n => `Released from the station · fine -$${n}`, bustedFail: 'You got busted', wrecked: 'Your car is wrecked!',
    passed: 'Mission passed!', failed: 'Mission failed', taxiLate: 'The passenger got out angry', timeUp: 'Out of time', leftCar: 'You left the car too long', needCar: 'Arrive in a car to start', loseCopsFirst: 'Lose the cops first',
    taxiPick: (n, N) => `🚕 Fare ${n}/${N} · stop at the yellow marker`, taxiDrop: '🚕 Drive the passenger to the drop-off', fare: n => `🚕 Fare +$${n}`, taxiAll: 'All fares done',
    delivTo: (n, N) => `📦 Drop ${n}/${N} · stop at the marker`, delivAll: 'All 3 delivered', getawayGo: '💰 Escape to the safehouse (🏠)!', safeHome: 'Safehouse reached, wanted level cleared',
    raceReady: '🏁 Get ready!', raceStat: (a, b, p) => `🏁 Checkpoint ${a}/${b} · Position ${p}`, race1: '1st place!', race2: '2nd place', race3: 'You finished 3rd',
    offer: { taxi: ['🚕 Taxi', 'Pick up and drop off 5 passengers in time'], deliv: ['📦 Delivery', 'Deliver to 3 places before time runs out'], race: ['🏁 Street race', 'Checkpoint race vs 2 rivals. 1st pays $900'], getaway: ['💰 Getaway', 'Start at ★★★ and escape to the hideout'], drift: ['🛞 Drift challenge', '4,000 drift points in 60s (“Drift” button / Space)'], trial: ['⏱ Time attack', 'Hit every checkpoint before time runs out'] },
    escapeGo: s => `🚨 ${s} Lose the cops! (get out of sight)`, stealGet: '🚗 Get in the marked car', stealBring: '🚗 Bring it to the garage (🔧) · don’t wreck it', stealBack: '🚗 Get back in the target car', carWrecked: 'The target car got wrecked', delivered: 'Delivered',
    driftGo: (a, b) => `🛞 Drift ${a.toLocaleString()} / ${b.toLocaleString()}`, driftDone: 'Drift goal reached', driftLost: '💥 Drift combo lost',
    trialStat: (a, b) => `⏱ Checkpoint ${a}/${b}`, trialDone: 'Time attack cleared',
    followFind: '🕵️ Find the black sedan and get close', followStat: n => `🕵️ Tailing · ${n}s left · don’t get too close`, followClose: n => `🕵️ Losing it! Catch up in ${n}s`, lostHim: 'You lost the target', spotted: 'Too close, you were spotted', followDone: 'Tail complete',
    takedownStat: n => `💥 Target health ${n}% · ram it`, takenDown: 'Target stopped',
    race2need1: 'Story races need 1st place', retry: 'Go back to Luna (⭐) to retry', legend: 'CITY LEGEND', legendSub: 'Story complete! The city is yours', newChapter: 'New chapter · head to the ⭐ on the map', opened: 'New district open',
    lvUp: n => `Level up! Bonus +$${n}`, needLv: n => `Unlocks at level ${n}`, notNow: 'Not right now', sell: 'Sell', sellQ: n => `Sell this car for $${n}?`, hiddenIn: d => `Somewhere in ${d}`,
    story: 'Story', daily: 'Daily challenges', ach: 'Achievements', stats: 'Stats', lv: 'Level', storyProg: (a, b) => `Story ${a}/${b}`, storyNext: 'Next mission', storyEnd: 'You finished the story!',
    stMiss: 'Missions passed', stWins: 'Race wins', stTaxi: 'Taxi fares', stKm: 'Distance', stBust: 'Busted', stDrift: 'Best drift', reset: 'Resets daily at 15:00 UTC',
    go: 'Start', later: 'Later', noCops: 'You can’t store police cars', alreadyOwned: 'Already yours', garageFull: 'Garage is full (12)', rareStored: '⭐ Rare car collected! Bonus +$500', stored: 'Stored in your garage',
    noCash: 'Not enough cash', bought: n => `Bought ${n}!`, storeFirst: 'Store this car first to make it yours', noDamage: 'Nothing to repair',
    owned: 'Yours', notOwned: 'Not yours', store: 'Store this car', repair: 'Repair', myCars: 'My garage', takeOut: 'Drive it', spd: 'Speed', acc: 'Accel',
    up_eng: 'Engine', up_grip: 'Handling', up_nos: 'Nitro', up_arm: 'Armor', paintCost: 'Paint job $150', colNote: 'Find rare cars hidden around the city and store them', hidden: 'Hidden somewhere',
    gMain: 'Garage', gShop: 'Buy', gTune: 'Tune', gPaint: 'Paint', gCol: 'Collection', close: 'Leave', pause: 'Paused', resume: 'Resume', title: 'Title', sound: 'Sound', music: 'Music',
    bag: 'Bag', tabInv: '🎒 Bag', tabShop: '🛒 Shop', tabStyle: '🎨 Style', itUse: 'Items', itUseBtn: 'Use', itWeapon: 'Weapons', itEquip: 'Equip', itEquipped: 'Equipped', itOwned: 'Owned', itConsum: 'Consumables', itMax: n => `Max ${n} of each`, itFistNote: 'Default · 3 hits for a K.O.',
    itBoxNote: '🎁 items only come from gift boxes found on the street.', itBoxOnly: 'Only from gift boxes (🎁)', itNeedCar: 'Use it while driving', itNoCops: 'You are not wanted right now', itBribed: '💵 The bribe worked! Wanted cleared',
    itFixed: 'Car repaired +40%', itFull: 'Boost full!', itStarDown: 'A wanted star will drop soon', itRare: 'Rare style item!',
    shItems: '🧰 Supplies', shWeap: '🏏 Weapons', shStyle: '🎨 Style', shLeave: 'Leave shop', shDeal: 'TODAY’S DEAL', shDealNote: 'changes daily at 15:00 UTC', shFull: 'Full', shWeapNote: 'Switch weapons from your bag (🎒).', shStyleNote: 'Purchases are equipped right away. 🎁 styles only come from gift boxes.',
    itStyleNote: '🛒 items are sold at NEON MART, 🎁 items come from gift boxes.', itAtShop: 'Buy it at a NEON MART (🛒 on the map)', shopHint: '🛒 NEON MART · stop to go in',
    qxTitle: 'QUXO Shop', qxSub: 'Limited items you buy with QUXO', qxDemo: 'Test build: try it with a test wallet, no real coins are spent.', qxConnected: w => `Connected: ${w}`, qxDisconnect: 'Disconnect', qxRefresh: 'Refresh',
    qxConnectNote: 'Connect a wallet to buy with QUXO. The game itself is free without a wallet.', qxTestWallet: 'Connect test wallet', qxLoading: 'Loading…', qxOdds: 'Odds', qxOddsCos: s => `8 rare styles: ${s}. A duplicate turns into $3,000.`,
    qxFeeNote: 'A tiny SOL network fee applies.', qxPay: n => `Pay ${n} QUXO`, qxRules: 'Purchases are recorded on your wallet, so connecting the same wallet on another device restores them. Bundles (cash, starter pack, gift boxes) go into the game once. No resale or refunds; payment goes to the QUXO sale wallet. In-game $ cannot be turned into QUXO.',
    qxCheckWallet: 'Check your wallet.', qxSign: 'Sign in your wallet. No money is spent.', qxSignCancel: 'Signing cancelled.', qxConnFail: 'Could not connect. Try again shortly.', qxNoWallet: 'That wallet is not installed.', qxRelogin: 'Please connect your wallet again.',
    qxConnectFirst: 'Connect your wallet first.', qxOtherWallet: 'Not the wallet you signed in with. Disconnect and connect again.', qxPreparing: 'Preparing payment…', qxApprove: 'Approve it in your wallet.', qxCancelled: 'Payment cancelled.', qxWalletChanged: 'Wallet changed, stopped. No money was spent.',
    qxConfirming: 'Confirming payment…', qxBought: 'Purchased!', qxSlow: 'Confirmation is slow. Don’t pay again; reopen the shop shortly.', qxFail: 'Payment failed. No money was spent.',
    qxErrQuxo: 'Not enough QUXO.', qxErrSol: 'You need a little SOL for fees (about 0.005 SOL).', qxErrPending: 'Checking an earlier payment. Reopen shortly.', qxErrClosed: 'The QUXO shop is closed right now.', qxErrSlow: 'Please try again shortly.', qxErrOrder: 'Timed out. Tap again.', qxErrRejected: 'Payment did not go through. No money was spent.', qxErrOwned: 'You already own it.',
    qxInGarage: 'added to your garage', qxDup: 'duplicate, turned into $3,000', qxOnly: 'Sold in NEON MART’s 💎 QUXO tab',
    talk: 'Luna ⭐', tutSub: 'Find the ⭐ (Luna) on the map to start the story',
    help: '<b>PC</b> · Move/drive WASD·arrows · Get in/out E · Punch (on foot) F or Space · Drift Space · Boost/run Shift · Pause Esc<br><b>Phone</b> · Drag the left circle where you want to go · Right buttons say what they do (on foot: Get in·Punch·Run / driving: Get out·Brake·Boost·Drift)<br>Punched people fall, get up and run. Cops who see it raise your wanted level, and some tough guys (💢) fight back.',
    note: 'The game is free. In-game cash ($) stays in the game and cannot be turned into QUXO. NEON MART’s 💎 tab sells limited items for QUXO.' } };
function L(k, ...a) { const n = lxi(); if (n >= 0) { if (LX_O[k]) return LX_O[k][n]; if (LX_S[k]) return LX_S[k][n].replace(/\{(\d)\}/g, (m, i) => typeof a[i] === 'number' ? a[i].toLocaleString('en-US') : a[i]); } const v = (STR[LANG] || STR.en)[k]; return typeof v === 'function' ? v(...a) : (v ?? k); }
const $ = id => document.getElementById(id);

// ---------- input ----------
const keys = {}; let actQ = false;
let punchQ = false;
addEventListener('keydown', e => { if (e.repeat) return; keys[e.code] = true; if (e.code === 'KeyE' || e.code === 'Enter') actQ = true; if (e.code === 'KeyF' || e.code === 'Space') punchQ = true; if ((e.code === 'KeyI' || e.code === 'KeyB') && $('pause').hidden && $('shop').hidden) { $('bag').hidden ? openBag() : closeBag(); } if (e.code === 'Escape') togglePause(); if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space'].includes(e.code)) e.preventDefault(); });
addEventListener('keyup', e => { keys[e.code] = false; });
const joy = { on: false, id: null, cx: 0, cy: 0, x: 0, y: 0 }, tb = { hand: 0, boost: 0, brake: 0 };
const input = { read() {
  const k = c => keys[c] ? 1 : 0;
  const kx = k('KeyD') + k('ArrowRight') - k('KeyA') - k('ArrowLeft'), ky = k('KeyS') + k('ArrowDown') - k('KeyW') - k('ArrowUp');
  const a = actQ; actQ = false; const pu = punchQ; punchQ = false;
  if (joy.on || tb.hand || tb.boost || tb.brake) return { joy: true, mx: joy.x, my: joy.y, hand: tb.hand, boost: tb.boost, brake: tb.brake, actionPressed: a, punch: pu };
  const m = Math.hypot(kx, ky) || 1;
  return { joy: false, mx: kx / m, my: ky / m, steer: kx, gas: ky < 0, rev: ky > 0, hand: k('Space'), boost: k('ShiftLeft') || k('ShiftRight'), actionPressed: a, punch: pu };
} };
function setupTouch() {
  const pad = $('stick'), knob = $('knob');
  const R = 56;
  const move = (t) => { let dx = t.clientX - joy.cx, dy = t.clientY - joy.cy; const d = Math.hypot(dx, dy); if (d > R) { dx *= R / d; dy *= R / d; } joy.x = dx / R; joy.y = dy / R; knob.style.transform = `translate(${dx}px,${dy}px)`; };
  pad.addEventListener('touchstart', e => { const t = e.changedTouches[0]; const r = pad.getBoundingClientRect(); joy.on = true; joy.id = t.identifier; joy.cx = r.left + r.width / 2; joy.cy = r.top + r.height / 2; move(t); e.preventDefault(); }, { passive: false });
  pad.addEventListener('touchmove', e => { for (const t of e.changedTouches) if (t.identifier === joy.id) move(t); e.preventDefault(); }, { passive: false });
  const end = e => { for (const t of e.changedTouches) if (t.identifier === joy.id) { joy.on = false; joy.x = joy.y = 0; knob.style.transform = ''; } };
  pad.addEventListener('touchend', end); pad.addEventListener('touchcancel', end);
  const hold = (id, key) => { const b = $(id); b.addEventListener('touchstart', e => { if (key === 'brake' && player.onFoot) punchQ = true; tb[key] = 1; b.classList.add('on'); e.preventDefault(); }, { passive: false }); const up = () => { tb[key] = 0; b.classList.remove('on'); }; b.addEventListener('touchend', up); b.addEventListener('touchcancel', up); };
  hold('bHand', 'hand'); hold('bBoost', 'boost'); hold('bBrake', 'brake');
  $('bAct').addEventListener('touchstart', e => { actQ = true; e.preventDefault(); }, { passive: false });
  $('bAct').addEventListener('click', () => { actQ = true; });
  $('bBag').addEventListener('click', () => openBag());
}
const isTouch = matchMedia('(pointer:coarse)').matches;
addEventListener('touchstart', () => document.body.classList.add('touch'), { once: true, passive: true });

// ---------- HUD ----------
let toastT = 0, bigT = 0, hintTxt = '';
function toast(t, ms = 1800) { const el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), ms); }
function bigMsg(t, sub, col, ms = 2400) { const el = $('big'); el.innerHTML = `<b style="color:${col}">${t}</b>${sub ? `<span>${sub}</span>` : ''}`; el.classList.add('on'); clearTimeout(bigT); bigT = setTimeout(() => el.classList.remove('on'), ms); }
let btnMode = '';
function hint(t) { if (t === hintTxt) return; hintTxt = t; $('hint').textContent = t; $('hint').classList.toggle('on', !!t); }
function setMissionText(t) { $('mtext').textContent = t; $('mission').classList.toggle('on', !!t); }
function showOffer(m) {
  if (m.type === 'garage') return;
  let t, d;
  if (m.type === 'story') { const cur = storyCur(); if (!cur) return; const tx = T2(cur.m); t = '⭐ ' + T2(cur.ch.title) + ' · ' + tx[0]; d = '“' + tx[1] + '” · $' + cur.m.pay.toLocaleString(); }
  else [t, d] = L('offer')[m.type];
  $('oTitle').textContent = t; $('oDesc').textContent = d; $('offer').classList.add('on');
  $('oGo').onclick = () => startMission(m.type); $('oNo').onclick = () => { hideOffer(); offerCool = 6; };
}
function hideOffer() { $('offer').classList.remove('on'); }
addEventListener('keydown', e => { if (e.code === 'Enter' && $('offer').classList.contains('on') && offer) startMission(offer.type); });
const mini = $('mini'), mctx = mini.getContext('2d');
function drawHUD(dt) {
  if (paused && !$('title').hidden) return;
  $('cash').textContent = '$' + save.cash.toLocaleString();
  const B = L('btn'), foot = player.onFoot, near = foot && nearestCar(player, 75), md = (foot ? 'f' : 'c') + (near ? 1 : 0) + LANG + save.weapon;
  if (md !== btnMode) { btnMode = md;
    const set = (id, ic, tx) => { const b = $(id); b.innerHTML = `<i>${ic}</i><b>${tx}</b>`; };
    set('bAct', foot ? '🚗' : '🚪', foot ? B.ride : B.exit); $('bAct').classList.toggle('dim', foot && !near);
    set('bBrake', foot ? (weapon().img ? `<img src="art/${weapon().img}.webp?v=1" alt="">` : weapon().ico) : '🛑', foot ? B[save.weapon === 'fist' ? 'punch' : save.weapon] : B.brake);
    set('bBoost', foot ? '🏃' : '⚡', foot ? B.run : B.nitro);
    set('bHand', '🛞', B.drift); $('bHand').style.visibility = foot ? 'hidden' : '';
  }
  const lv = save.lv || 1, need = xpNeed(lv); $('lvl').textContent = 'Lv ' + lv; $('xpbar').style.width = Math.min(100, (save.xp || 0) / need * 100) + '%';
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
  for (let d = 0; d < 4; d++) if (!unlocked[d]) { mctx.fillStyle = 'rgba(0,0,0,.55)'; const x0 = d % 2 ? XF * Z : 0, y0 = d >= 2 ? YF * Z : 0; mctx.fillRect(x0, y0, d % 2 ? (W - XF) * Z : XF * Z, d >= 2 ? (H - YF) * Z : YF * Z); }
  const dot = (o, col, r) => { mctx.fillStyle = col; mctx.beginPath(); mctx.arc(o.x / T * Z, o.y / T * Z, r / sc, 0, 7); mctx.fill(); };
  for (const m of activeMarkers()) dot(m, (MK[m.type] || MK.target)[1], 5);
  for (const k of pickups) if (k.kind === 'box') dot(k, '#ffd23b', 2.5);
  if (!mission) for (const m of MARKERS) if (m.type === 'shop' && unlocked[m.d]) dot(m, '#3bff9b', 4);
  if (!mission) { dot(GARAGE, '#36f1ff', 4); const ss = storySpot(); if (ss) dot(ss, Math.floor(time * 3) % 2 ? '#c46bff' : '#fff', 6); }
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
  const P = { door: [180, 120, .08, 'square', .05], crash: [90, 40, .25, 'sawtooth', Math.min(.2, v / 1500)], cash: [880, 1320, .18, 'sine', .07], fail: [300, 120, .5, 'triangle', .08], start: [520, 780, .2, 'sine', .07], cp: [700, 1100, .12, 'sine', .07], beep: [600, 600, .15, 'square', .05], go: [900, 900, .35, 'square', .06], alert: [500, 900, .3, 'square', .05], busted: [200, 90, .7, 'sawtooth', .07], punch: [160, 60, .09, 'square', .09], whoosh: [400, 200, .08, 'sine', .03] }[name];
  if (!P) return; o.type = P[3]; o.frequency.setValueAtTime(P[0], t); o.frequency.exponentialRampToValueAtTime(P[1], t + P[2]);
  g.gain.setValueAtTime(P[4], t); g.gain.exponentialRampToValueAtTime(.0001, t + P[2] + .05); o.start(t); o.stop(t + P[2] + .1);
}

// ---------- menus & boot ----------
function togglePause() {
  if (!$('title').hidden || !$('garage').hidden) return;
  if (!$('bag').hidden) { closeBag(); return; }
  if (!$('shop').hidden) { closeShop(); return; }
  paused = !paused; $('pause').hidden = !paused; last = performance.now();
  if (paused) renderInfo();
}
function renderInfo() {
  const K = LANG === 'ko', lv = save.lv || 1, cur = storyCur(), D = dailies();
  let h = `<div class="ilv"><b>${L('lv')} ${lv}</b><div class="bar wide"><i style="width:${Math.min(100, (save.xp || 0) / xpNeed(lv) * 100)}%;background:#ffd23b"></i></div><small>${save.xp || 0} / ${xpNeed(lv)} XP</small></div>`;
  h += `<h4>⭐ ${L('story')} · ${L('storyProg', storyDoneCount(), STORY_TOTAL)}</h4><p class="gnote">${cur ? T2(cur.ch.title) + ' · ' + L('storyNext') + ': ' + T2(cur.m)[0] : L('storyEnd')}</p>`;
  h += `<p class="gnote">${DISTRICTS.map((d, i) => (unlocked[i] ? '🔓 ' : '🔒 ') + T2(d)).join(' · ')}</p>`;
  h += `<h4>📅 ${L('daily')}</h4>` + D.ids.map(id => { const c = DAILY_POOL.find(x => x.id === id), p = Math.min(c.n, Math.round(D.prog[id] || 0)), done = D.done.includes(id); return `<div class="dly ${done ? 'ok' : ''}"><span>${done ? '✅' : '⬜'} ${T2(c)}</span><small>${done ? 'DONE' : p.toLocaleString() + ' / ' + c.n.toLocaleString()} · $${c.cash}</small></div>`; }).join('') + `<p class="gnote">${L('reset')}</p>`;
  h += `<h4>🏆 ${L('ach')} (${(save.ach || []).length}/${ACH.length})</h4><div class="achs">` + ACH.map(([id, ko, en]) => `<span class="${(save.ach || []).includes(id) ? 'got' : ''}">${P2([ko, en])}</span>`).join('') + '</div>';
  const st = save.stats;
  h += `<h4>📊 ${L('stats')}</h4><div class="sts"><span>${L('stMiss')} <b>${st.missions || 0}</b></span><span>${L('stWins')} <b>${st.wins || 0}</b></span><span>${L('stTaxi')} <b>${st.taxi || 0}</b></span><span>${L('stKm')} <b>${(st.km || 0).toFixed(1)} km</b></span><span>${L('stDrift')} <b>${(st.driftBest || 0).toLocaleString()}</b></span><span>${L('stBust')} <b>${st.busted || 0}</b></span></div>`;
  $('info').innerHTML = h;
}
function applyLang() {
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-l]').forEach(e => e.innerHTML = L(e.dataset.l));
}
function begin(fresh) {
  audio();
  if (fresh) { try { localStorage.removeItem(SAVE_KEY); } catch {} location.reload(); return; }
  $('title').hidden = true; paused = false; last = performance.now();
  dailies(); checkAch();
  if (!player.car && player.onFoot && player.x === 0) {
    const e = save.owned[0];
    const c = makeCar(e.kind, GARAGE.x, GARAGE.y + 30, Math.PI, { color: e.color, up: e.up, entry: e, role: 'parked', rare: e.rare });
    cars.push(c); player.x = GARAGE.x + 60; player.y = GARAGE.y + 30; camX = player.x; camY = player.y;
    if (!save.tut) { save.tut = 1; persist(); setTimeout(() => bigMsg('NEON OUTLAWS', L('tutSub'), '#36f1ff', 3200), 400); }
  }
}
function boot() {
  buildTextures(); buildMinimap(); applyLang(); setupTouch(); loadArt();
  document.body.classList.toggle('touch', isTouch);
  const has = (() => { try { return !!localStorage.getItem(SAVE_KEY); } catch { return false; } })();
  $('tStart').textContent = has ? L('cont') : L('start');
  $('tNew').hidden = !has;
  $('tStart').onclick = () => begin(false); $('tNew').onclick = () => { if (confirm(P2(['진행 상황을 지우고 처음부터 할까요?', 'Erase progress and start over?']))) begin(true); };
  $('lang').value = LANG; $('lang').onchange = e => { LANG = e.target.value; try { localStorage.setItem('quxo-lang', LANG); } catch {} applyLang(); $('tStart').textContent = has ? L('cont') : L('start'); };
  $('bPause').onclick = togglePause; $('pResume').onclick = togglePause;
  $('pTitle').onclick = () => { persist(); location.reload(); };
  $('pSound').onclick = () => { muted = !muted; try { localStorage.setItem('neonOutlaws.mute', muted ? '1' : '0'); } catch {} $('pSound').textContent = (muted ? '🔇 ' : '🔊 ') + L('sound'); };
  $('pSound').textContent = (muted ? '🔇 ' : '🔊 ') + L('sound');
  const musLbl = () => { $('pMusic').textContent = (MUS.on ? '🎵 ' : '🚫 ') + L('music') + (MUS.on ? ' ON' : ' OFF'); };
  $('pMusic').onclick = () => { MUS.on = !MUS.on; try { localStorage.setItem('neonOutlaws.music', MUS.on ? '1' : '0'); } catch {} musLbl(); }; musLbl();
  $('gClose').onclick = closeGarage;
  document.querySelectorAll('#garage [data-tab]').forEach(b => b.onclick = () => renderGarage(b.dataset.tab));
  // idle camera drift behind the title
  camX = (S * 4 + 1) * T; camY = (S * 4 + 1) * T; zoom = .8;
  requestAnimationFrame(frame);
}
boot();

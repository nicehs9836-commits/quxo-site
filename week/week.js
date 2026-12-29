// "This week's challenge" panel and the shelf of weekly badges. Used by the homepage and by /me/. The rules live in rank.js (QXRank.week).
window.QXWeek=(()=>{
 const LX=['en','ko','ja','zh-Hans','es','fr'],BASE=new URL('.',document.currentScript.src).href,Q=()=>window.QXRank
 const T={
 h:['This week’s challenge','이번 주 도전','今週のチャレンジ','本周挑战','Reto de la semana','Défi de la semaine'],
 play:['Play','게임 시작','プレイ','开始游戏','Jugar','Jouer'],go:['Keep going','이어서 하기','続ける','继续挑战','Continuar','Continuer'],
 done:['Done! The badge is yours.','성공! 이번 주 배지를 얻었어요.','達成！バッジを獲得しました。','已完成！徽章归您了。','¡Superado! La insignia es tuya.','Réussi ! Le badge est à vous.'],
 see:['See my badge','내 배지 보기','バッジを見る','查看徽章','Ver mi insignia','Voir mon badge'],
 d:['{0} days left','{0}일 남음','残り{0}日','剩余 {0} 天','Quedan {0} días','{0} jours restants'],d1:['1 day left','1일 남음','残り1日','剩余 1 天','Queda 1 día','1 jour restant'],hr:['{0} h left','{0}시간 남음','残り{0}時間','剩余 {0} 小时','Quedan {0} h','{0} h restantes'],
 n:['{0} players did it','{0}명 성공','{0}人が達成','{0} 人已完成','{0} jugadores lo lograron','{0} joueurs ont réussi'],n1:['1 player did it','1명 성공','1人が達成','1 人已完成','1 jugador lo logró','1 joueur a réussi'],
 only:['Only this week can you win this badge.','이 배지는 이번 주에만 얻을 수 있어요.','このバッジは今週だけ獲得できます。','此徽章仅限本周获得。','Esta insignia solo se consigue esta semana.','Ce badge ne se gagne que cette semaine.'],
 shelf:['Weekly badges','주간 배지','週間バッジ','每周徽章','Insignias semanales','Badges de la semaine'],
 none:['Finish this week’s challenge to win your first one.','이번 주 도전에 성공하면 첫 배지가 여기에 생겨요.','今週のチャレンジを達成すると、最初のバッジがここに並びます。','完成本周挑战即可获得首枚徽章。','Supera el reto de esta semana para ganar la primera.','Réussissez le défi de la semaine pour gagner le premier.'],
 log:['Log in on your profile to keep your badges on every device.','로그인하면 어느 기기에서나 배지가 보여요.','ログインすると、どの端末でもバッジが表示されます。','登录后，徽章会在所有设备上显示。','Entra para ver tus insignias en todos tus dispositivos.','Connectez-vous pour retrouver vos badges sur tous vos appareils.']}
 // {0} = the target
 const GO={'skyline.worth':['Grow your net worth to {0}','순자산을 {0}까지 키우기','純資産を{0}まで増やす','将净资产提升至 {0}','Lleva tu patrimonio a {0}','Portez votre fortune à {0}'],
 'pop.stage':['Clear {0} new stages','새 단계 {0}개 깨기','新しいステージを{0}個クリア','通关 {0} 个新关卡','Supera {0} fases nuevas','Terminez {0} nouvelles étapes'],
 'outlaws.wins':['Win {0} street races','길거리 레이스 {0}번 이기기','ストリートレースで{0}勝する','赢得 {0} 场街头赛车','Gana {0} carreras callejeras','Gagnez {0} courses de rue'],
 'defense.kills':['Take down {0} enemies','적 {0} 처치하기','敵を{0}体倒す','击败 {0} 名敌人','Derriba {0} enemigos','Éliminez {0} ennemis'],
 'atlas.win':['Win {0} games','게임 {0}판 이기기','ゲームに{0}回勝つ','赢得 {0} 局游戏','Gana {0} partidas','Gagnez {0} parties'],
 'burnline.career':['Earn {0} new career stars','커리어 별 {0}개 새로 모으기','キャリアの星を新たに{0}個集める','获得 {0} 颗新生涯星','Consigue {0} estrellas de carrera nuevas','Gagnez {0} nouvelles étoiles de carrière'],
 'realms.stage':['Clear {0} new stages','새 단계 {0}개 깨기','新しいステージを{0}個クリア','通关 {0} 个新关卡','Supera {0} fases nuevas','Terminez {0} nouvelles étapes']}
 const NAME={skyline:'SKYLINE',pop:'Entangled Pop',outlaws:'NEON OUTLAWS',defense:'STRIKE FORCE Q',atlas:'GRAND ATLAS',burnline:'BURNLINE',realms:'Entangled Realms'}
 const MS=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc','Ud','Dd','Td'],money=s=>{s=s/1e6+1e-6;const e=Math.min(MS.length-1,Math.floor(s/3)),v=10**(s-e*3);return'$'+(e&&v<9.995?v.toFixed(2).replace(/\.?0+$/,''):e&&v<99.95?v.toFixed(1).replace(/\.0$/,''):Math.floor(v))+MS[e]}
 const L=()=>Math.max(0,LX.indexOf(document.documentElement.lang)),f=(s,...a)=>s.replace(/\{(\d)\}/g,(m,i)=>a[i]),num=n=>Number(n).toLocaleString('en-US'),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
 const gameOf=k=>Q().weekOf(k)[0].split('.')[0],date=k=>new Date((k*7+4)*864e5).toLocaleDateString(LX[L()],{year:'numeric',month:'short',day:'numeric',timeZone:'UTC'})
 const img=g=>`<img src="${BASE}b/${g}.webp?v=1" alt="" width="256" height="256">`
 const css=()=>{if(document.getElementById('qwcss'))return;document.head.insertAdjacentHTML('beforeend',`<style id="qwcss">.qw{display:grid;grid-template-columns:116px minmax(0,1fr) auto;gap:4px 22px;align-items:center;padding:18px 22px;border-radius:18px;background:#111a35;color:#eef3ff;margin:0 0 16px;line-height:1.35}.qw .ba{grid-row:1/3;width:116px;height:116px}.qw .ba img,.qws img{width:100%;height:auto;display:block}.qw .ba.off img{filter:grayscale(.85) brightness(.62)}
.qw h3{margin:0;font-size:21px;font-weight:800;line-height:1.2}.qw .k{display:flex;flex-wrap:wrap;gap:4px 14px;align-items:baseline;margin-bottom:5px;font-size:14.5px;color:#a9b8dc}.qw .k b{color:#ffc93c;font-size:15px}.qw .pr{display:flex;align-items:center;gap:14px;margin-top:12px;font-weight:700;font-size:14.5px;font-variant-numeric:tabular-nums;white-space:nowrap}.qw .pr i{flex:1;height:10px;border-radius:6px;background:#24305a;overflow:hidden}.qw .pr i:before{content:"";display:block;height:100%;width:var(--p);background:#ffc93c;border-radius:6px}.qw .s{margin:7px 0 0;font-size:14px;color:#a9b8dc}.qw.ok h3{color:#ffc93c}
.qw .bt{grid-column:3;grid-row:1/3;display:inline-flex;align-items:center;justify-content:center;min-height:48px;padding:6px 26px;border-radius:26px;background:#ffc93c;color:#1a1200;font-weight:800;font-size:16px;text-decoration:none;text-align:center}.qw .bt:focus-visible{outline:3px solid #fff;outline-offset:3px}
@media(max-width:700px){.qw{grid-template-columns:84px minmax(0,1fr);gap:14px;padding:15px}.qw .ba{grid-row:1;width:84px;height:84px}.qw h3{font-size:18px}.qw .bt{grid-column:1/3;grid-row:auto}}
.qws{display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));gap:16px 12px;list-style:none;margin:0;padding:0}.qws li{text-align:center;font-weight:700;font-size:13.5px;line-height:1.25}.qws small{display:block;font-weight:500;color:#a9b8dc;font-size:12.5px;margin-top:2px}.qws img{max-width:92px;margin:0 auto 6px}</style>`)}
 let N=null,asked=0
 const html=o=>{const w=Q().week(),l=L(),left=w.end-Date.now(),days=Math.floor(left/864e5),sky=w.b==='skyline.worth',goal=f(GO[w.b][l],sky?money(w.base+w.add):num(w.add)),pr=sky?`${money(w.base+w.got)} / ${money(w.base+w.add)}`:`${num(w.got)} / ${num(w.add)}`
  const time=days>1?f(T.d[l],days):days===1?T.d1[l]:f(T.hr[l],Math.max(1,Math.floor(left/36e5))),p=Math.max(w.got?3:0,w.got/w.add*100),me=Q().me()
  return`<section class="qw${w.done?' ok':''}" aria-label="${esc(T.h[l])}"><div class="ba${w.done?'':' off'}">${img(w.g)}</div><div><div class="k"><b>${esc(T.h[l])}</b><span>${esc(NAME[w.g])}</span><span>${esc(time)}</span></div><h3>${esc(w.done?T.done[l]:goal)}</h3>${w.done?'':`<div class="pr"><i style="--p:${p}%"></i><span>${esc(pr)}</span></div>`}<p class="s">${esc([w.done?(me&&me.id?'':T.log[l]):T.only[l],N?f(N>1?T.n[l]:T.n1[l],num(N)):''].filter(Boolean).join(' · '))}</p></div>${w.done&&o.home?`<a class="bt" href="${o.root}me/#weekly">${esc(T.see[l])}</a>`:w.done?'':`<a class="bt" href="${o.root}${w.g}/">${esc(T[w.got?'go':'play'][l])}</a>`}</section>`}
 const shelf=(won,mine)=>{css();const l=L();return won.length?`<ul class="qws">${won.map(k=>`<li>${img(gameOf(k))}${esc(NAME[gameOf(k)])}<small>${esc(date(k))}</small></li>`).join('')}</ul>`:mine?`<p style="color:#a9b8dc;margin:0">${esc(T.none[l])}</p>`:''}
 function mount(el,o){css();const p=()=>{try{el.innerHTML=html(o)}catch{el.innerHTML=''}};p();new MutationObserver(p).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});setInterval(()=>document.hidden||p(),6e4);addEventListener('pageshow',p)
  if(!asked){asked=1;Q().weekSave().catch(()=>{}).then(()=>Q().call('week')).then(d=>{N=d.n;p();o.then&&o.then()}).catch(()=>{})}return p}
 return{mount,shelf,title:()=>T.shelf[L()]}
})()

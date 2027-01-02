// Countdown to the reserve burn. After the burn, put the Solscan transaction id in TX: the card turns into the proof.
(()=>{
 const END=Date.UTC(2027,0,31,9),TX='',q=new URLSearchParams(location.search).get('burn') // ?burn=ended and ?burn=done preview the later states
 const facts=document.getElementById('facts');if(!facts)return
 const T={
  en:['5,000,000 QUXO will be burned','Right after the presale closes: January 31, 2027, 09:00 UTC','days','hours','min','sec','Total supply','Read the notice','The presale countdown has ended','The burn comes next. The transaction link will be posted here.','5,000,000 QUXO burned','Removed from the supply for good. Check it yourself on Solscan.','See the transaction','Unsold presale tokens are planned to be burned separately.'],
  ko:['500만 QUXO를 소각합니다','프리세일 종료 직후: 2027년 1월 31일 09:00 UTC','일','시간','분','초','총발행량','공지 보기','프리세일 카운트다운이 끝났습니다','이제 소각을 진행합니다. 거래 링크를 여기에 올리겠습니다.','500만 QUXO 소각 완료','발행량에서 영구히 사라졌습니다. Solscan에서 직접 확인하세요.','거래 기록 보기','안 팔린 프리세일 물량은 따로 소각할 계획입니다.'],
  ja:['500万QUXOをバーンします','プレセール終了直後：2027年1月31日 09:00 UTC','日','時間','分','秒','総供給量','お知らせを見る','プレセールのカウントダウンが終了しました','これからバーンを行います。取引リンクはここに掲載します。','500万QUXOのバーンが完了','供給量から永久に消えました。Solscanでご確認ください。','取引を見る','売れ残ったプレセール分は別途バーンする計画です。'],
  'zh-Hans':['将销毁 500 万枚 QUXO','预售结束后立即进行：2027年1月31日 09:00 UTC','天','时','分','秒','总供应量','查看公告','预售倒计时已结束','接下来将进行销毁，交易链接会发布在这里。','500 万枚 QUXO 已销毁','已永久退出供应。您可在 Solscan 上自行核实。','查看交易','未售出的预售代币计划另行销毁。'],
  es:['Quemaremos 5.000.000 QUXO','Justo al cerrar la preventa: 31 de enero de 2027, 09:00 UTC','días','horas','min','s','Suministro total','Leer el aviso','La cuenta atrás de la preventa ha terminado','Ahora toca la quema. Publicaremos aquí el enlace de la transacción.','5.000.000 QUXO quemados','Fuera del suministro para siempre. Compruébalo en Solscan.','Ver la transacción','Los tokens de preventa sin vender se quemarán aparte, según lo previsto.'],
  fr:['5 000 000 QUXO seront brûlés','Juste après la fin de la prévente : 31 janvier 2027, 09:00 UTC','jours','heures','min','s','Offre totale','Lire l’annonce','Le compte à rebours de la prévente est terminé','Place au burn. Le lien de la transaction sera publié ici.','5 000 000 QUXO brûlés','Retirés de l’offre pour toujours. Vérifiez-le sur Solscan.','Voir la transaction','Les tokens de prévente invendus seront brûlés séparément, comme prévu.']}
 const NUM={es:'es-ES',fr:'fr-FR',ko:'ko-KR',ja:'ja-JP','zh-Hans':'zh-CN'}
 const css=document.createElement('style')
 css.textContent=`
#rburn{width:min(1100px,calc(100% - 24px));margin:18px auto}
#rburn a{position:relative;display:block;min-height:318px;padding:30px 32px;box-sizing:border-box;border-radius:22px;overflow:hidden;background:#07061c;color:#fff;text-decoration:none;box-shadow:inset 0 0 0 1px #ff9a4a80}
#rburn a:hover{box-shadow:inset 0 0 0 2px #ffb066}#rburn a:focus-visible{outline:3px solid #fff;outline-offset:3px}
#rburn img,#rburn canvas{position:absolute;right:0;top:0;height:100%;width:46%;pointer-events:none}#rburn img{object-fit:cover;object-position:52% 50%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 34%);mask-image:linear-gradient(90deg,transparent,#000 34%)}
#rburn .c{position:relative;z-index:1;max-width:620px}
#rburn h2{margin:0;font-size:clamp(25px,3.2vw,38px);line-height:1.2;font-weight:800;letter-spacing:-.02em;text-wrap:balance}
#rburn p{margin:8px 0 0;font-size:16px;line-height:1.5;color:#ecdcf5;text-wrap:pretty}
#rburn .n{display:flex;gap:clamp(14px,2.4vw,28px);margin:20px 0 18px}
#rburn .n div{min-width:1.2em}#rburn .n b{display:block;font:800 clamp(42px,5.6vw,66px)/1 Arial,sans-serif;letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:#ffd977}#rburn .n small{display:block;margin-top:6px;font:400 15px/1.3 system-ui,-apple-system,sans-serif;letter-spacing:0;text-transform:none;color:#ecdcf5}
#rburn .f{display:flex;flex-wrap:wrap;align-items:center;gap:12px 22px;font-size:16px}#rburn .f s{color:#b9a9cf}#rburn .f b{font-variant-numeric:tabular-nums}
#rburn .go{display:inline-flex;align-items:center;min-height:46px;padding:0 20px;border-radius:14px;background:#ffb04d;color:#241003;font-weight:800}
#rburn .w{margin-top:22px}#rburn .u{margin-top:14px;font-size:15px}
@media(max-width:800px){#rburn a{padding:186px 20px 22px;min-height:0}#rburn img,#rburn canvas{width:100%;height:206px}#rburn img{object-position:50% 62%;-webkit-mask-image:linear-gradient(#000 74%,transparent);mask-image:linear-gradient(#000 74%,transparent)}#rburn .n{justify-content:space-between;max-width:330px}}
`
 document.head.append(css)
 const s=document.createElement('section');s.id='rburn'
 s.innerHTML='<a><img src="ads/burn.webp?v=1" width="900" height="750" alt=""><canvas aria-hidden="true"></canvas><div class="c"><h2></h2><p></p><div class="n" role="timer"><div><b></b><small></small></div><div><b></b><small></small></div><div><b></b><small></small></div><div><b></b><small></small></div></div><div class="f"><span><span class="l"></span> <s></s> → <b></b></span><span class="go"></span></div><p class="u"></p></div></a>'
 const $=x=>s.querySelector(x),a=$('a'),N=[...s.querySelectorAll('.n b')],U=[...s.querySelectorAll('.n small')]
 const state=()=>TX||q==='done'?2:Date.now()>=END||q==='ended'?1:0
 let st=-1,timer=0
 function paint(){
  const l=document.documentElement.lang,t=T[l]||T.en,f=n=>n.toLocaleString(NUM[l]||'en-US');st=state()
  $('h2').textContent=t[[0,8,10][st]];$('p').textContent=t[[1,9,11][st]];$('.n').hidden=st>0;$('.n').style.display=st?'none':'';$('.f').classList.toggle('w',st>0)
  U.forEach((e,i)=>{e.textContent=t[2+i]});$('.l').textContent=t[6];$('.f s').textContent=f(1e9);$('.f b').textContent=f(995e6);$('.go').textContent=t[st===2?12:7];$('.u').textContent=t[13]
  if(st===2&&TX){a.href='https://solscan.io/tx/'+TX;a.target='_blank';a.rel='noopener'}else a.href='news/?p=2027-01-02-reserve-burn'
  tick()
 }
 function tick(){
  if(state()!==st)return paint()
  if(st){clearInterval(timer);return}
  const d=Math.max(0,Math.ceil((END-Date.now())/1e3));[d/86400,d/3600%24,d/60%60,d%60].forEach((v,i)=>{const x=String(Math.floor(v)).padStart(i?2:1,'0');if(N[i].textContent!==x)N[i].textContent=x})
 }
 facts.before(s);paint();timer=setInterval(tick,1000)
 new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 // embers
 const c=$('canvas'),x=c.getContext('2d'),R=(m,n)=>m+Math.random()*(n-m);let W=0,H=0,P=[],last=0,seen=false,run=false
 const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}
 const born=y=>({x:W*R(.25,.85),y:y??H*R(.8,1),vx:R(-10,10),vy:-R(28,78),r:R(.8,2.2),l:0,d:R(2,5),p:R(0,6.3),g:R(130,215)|0})
 function frame(t){if(!seen||document.hidden){run=false;return}requestAnimationFrame(frame);const dt=Math.min(.05,(t-last)/1e3);last=t
  x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter'
  P.forEach((p,i)=>{p.l+=dt;if(p.l>p.d||p.y<-6){P[i]=born();return}p.x+=(p.vx+Math.sin(p.l*2.6+p.p)*16)*dt;p.y+=p.vy*dt;const o=Math.sin(Math.PI*Math.min(1,p.l/p.d));x.fillStyle=`rgba(255,${p.g},90,${o*.22})`;x.beginPath();x.arc(p.x,p.y,p.r*3.2,0,7);x.fill();x.fillStyle=`rgba(255,${p.g+30},150,${o})`;x.beginPath();x.arc(p.x,p.y,p.r,0,7);x.fill()})}
 const go=()=>{if(seen&&!run&&!document.hidden){run=true;last=performance.now();requestAnimationFrame(frame)}}
 size();P=Array.from({length:46},()=>born(H*Math.random()));new ResizeObserver(size).observe(c);new IntersectionObserver(e=>{seen=e[0].isIntersecting;go()}).observe(s);document.addEventListener('visibilitychange',go)
})()

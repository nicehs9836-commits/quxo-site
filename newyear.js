// New Year theme for the homepage. It turns itself off by date (UTC), so nothing has to be removed afterwards.
(()=>{
 const END='2027-01-10' // last day shown, inclusive (UTC)
 if(!new URLSearchParams(location.search).has('newyear')&&new Date().toISOString().slice(0,10)>END)return
 const main=document.querySelector('main'),home=document.getElementById('home');if(!main||!home)return
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 const T={en:['Thank you for being with us in 2026. Have a warm and healthy new year!','Close','ADIEU','HAPPY','NEW YEAR'],
  ko:['2026년을 함께해 주셔서 고맙습니다. 새해 복 많이 받으세요!','닫기','아듀','해피','뉴이어'],
  ja:['2026年はありがとうございました。新しい年もどうぞよろしくお願いします！','閉じる','さよなら','あけまして','おめでとう'],
  'zh-Hans':['感谢您在 2026 年的陪伴。祝您新年快乐，健康平安！','关闭','再见','新年','快乐'],
  es:['Gracias por acompañarnos en 2026. ¡Te deseamos un feliz y cálido año nuevo!','Cerrar','ADIÓS','FELIZ','AÑO NUEVO'],
  fr:['Merci de nous avoir accompagnés en 2026. Nous vous souhaitons une belle et heureuse année !','Fermer','ADIEU','BONNE','ANNÉE']}
 const css=document.createElement('style')
 css.textContent=`
#ny{--gold:linear-gradient(180deg,#fff6d0 8%,#ffd977 42%,#e39a2d 62%,#ffe9a6 92%);position:relative;z-index:3;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:clamp(14px,3vw,44px);padding:14px 6vw 16px;box-sizing:border-box;background:radial-gradient(60% 130% at 50% 120%,#4a2a6e 0,#1b1540 46%,transparent 78%),linear-gradient(180deg,#060a22,#0b0f30);border-bottom:1px solid #ffd97766;color:#fff;overflow:hidden}
#ny .a{justify-self:end;text-align:right;font:800 clamp(19px,2.3vw,31px)/1.12 Arial,sans-serif;color:#aeb9e6}
#ny .b{font:800 clamp(19px,2.3vw,31px)/1.12 Arial,sans-serif;color:#ffe9b0}
#ny .a s{text-decoration-thickness:2px;text-decoration-color:#aeb9e699}
#ny .y{display:flex;font:900 clamp(92px,10.6vw,138px)/1 Arial,sans-serif;letter-spacing:-.05em;filter:drop-shadow(0 0 26px #ffb84766)}
#ny .y b{display:block;background:var(--gold);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:900;padding-right:.05em}
#ny .r{display:block;height:1em;overflow:hidden}#ny .r i{display:block;font-style:normal;transform:translateY(-1em);animation:nyroll 2.6s cubic-bezier(.7,0,.2,1) .9s backwards}
#ny .r b{height:1em}
@keyframes nyroll{from{transform:none}}
#ny p{grid-column:1/-1;justify-self:center;margin:0;max-width:min(92vw,100ch);margin-top:-8px;text-align:center;text-wrap:balance;font-size:16px;line-height:1.5;color:#dfe6ff}
#ny p span{display:inline-block}
#ny button{position:absolute;right:8px;top:6px;z-index:2;width:44px;height:44px;padding:0;border:0;border-radius:50%;background:none;color:#cfd8ff;font-size:22px;line-height:1;cursor:pointer}#ny button:focus-visible{outline:3px solid #fff}
#ny canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
#ny .sky{position:absolute;left:0;right:0;bottom:0;height:64px;pointer-events:none;background:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1400 64' preserveAspectRatio='none'%3E%3Cpath d='M0 64V44h34V64zM34 64V44h22V64zM56 64V50h18V64zM74 64V22h22V64zM84 22v-9h2v9zM99 64V38h28V64zM127 64V22h40V64zM146 22v-9h2v9zM167 64V12h34V64zM183 12v-9h2v9zM201 64V44h22V64zM226 64V12h34V64zM242 12v-9h2v9zM263 64V30h40V64zM306 64V44h40V64zM349 64V12h34V64zM365 12v-9h2v9zM383 64V12h40V64zM402 12v-9h2v9zM423 64V12h40V64zM442 12v-9h2v9zM463 64V38h18V64zM481 64V12h40V64zM500 12v-9h2v9zM524 64V22h18V64zM532 22v-9h2v9zM542 64V44h18V64zM560 64V30h28V64zM588 64V12h28V64zM601 12v-9h2v9zM619 64V50h22V64zM641 64V38h22V64zM663 64V30h34V64zM697 64V44h18V64zM718 64V38h40V64zM758 64V30h34V64zM795 64V12h40V64zM814 12v-9h2v9zM838 64V44h34V64zM872 64V50h18V64zM890 64V22h40V64zM909 22v-9h2v9zM933 64V44h18V64zM951 64V12h18V64zM959 12v-9h2v9zM969 64V50h34V64zM1003 64V50h18V64zM1021 64V44h34V64zM1055 64V12h18V64zM1063 12v-9h2v9zM1076 64V38h40V64zM1116 64V30h18V64zM1137 64V38h18V64zM1155 64V44h34V64zM1189 64V30h34V64zM1226 64V38h22V64zM1248 64V12h34V64zM1264 12v-9h2v9zM1282 64V38h34V64zM1319 64V50h28V64zM1347 64V38h40V64zM1387 64V30h13V64z' fill='%23080b24'/%3E%3Cpath d='M5 58h2v3h-2zM12 58h2v3h-2zM26 50h2v3h-2zM26 58h2v3h-2zM39 50h2v3h-2zM46 58h2v3h-2zM79 36h2v3h-2zM79 44h2v3h-2zM79 52h2v3h-2zM86 44h2v3h-2zM104 44h2v3h-2zM132 44h2v3h-2zM132 52h2v3h-2zM139 36h2v3h-2zM146 52h2v3h-2zM153 36h2v3h-2zM160 44h2v3h-2zM172 42h2v3h-2zM172 50h2v3h-2zM172 58h2v3h-2zM179 26h2v3h-2zM193 34h2v3h-2zM193 42h2v3h-2zM231 50h2v3h-2zM231 58h2v3h-2zM238 18h2v3h-2zM238 26h2v3h-2zM238 50h2v3h-2zM238 58h2v3h-2zM252 34h2v3h-2zM268 44h2v3h-2zM275 36h2v3h-2zM275 44h2v3h-2zM275 52h2v3h-2zM282 36h2v3h-2zM282 52h2v3h-2zM289 36h2v3h-2zM289 44h2v3h-2zM289 52h2v3h-2zM296 44h2v3h-2zM325 50h2v3h-2zM339 58h2v3h-2zM354 18h2v3h-2zM354 34h2v3h-2zM354 42h2v3h-2zM361 18h2v3h-2zM361 34h2v3h-2zM368 26h2v3h-2zM368 42h2v3h-2zM375 34h2v3h-2zM388 26h2v3h-2zM395 26h2v3h-2zM402 34h2v3h-2zM402 42h2v3h-2zM409 42h2v3h-2zM416 34h2v3h-2zM416 58h2v3h-2zM435 26h2v3h-2zM435 34h2v3h-2zM435 42h2v3h-2zM442 18h2v3h-2zM449 18h2v3h-2zM449 26h2v3h-2zM456 42h2v3h-2zM456 50h2v3h-2zM456 58h2v3h-2zM468 44h2v3h-2zM475 44h2v3h-2zM493 26h2v3h-2zM493 42h2v3h-2zM493 50h2v3h-2zM500 18h2v3h-2zM507 34h2v3h-2zM507 50h2v3h-2zM507 58h2v3h-2zM547 58h2v3h-2zM554 50h2v3h-2zM565 36h2v3h-2zM572 44h2v3h-2zM579 44h2v3h-2zM593 58h2v3h-2zM600 42h2v3h-2zM607 18h2v3h-2zM607 42h2v3h-2zM646 44h2v3h-2zM653 44h2v3h-2zM668 36h2v3h-2zM675 44h2v3h-2zM675 52h2v3h-2zM682 52h2v3h-2zM702 50h2v3h-2zM723 52h2v3h-2zM737 52h2v3h-2zM744 44h2v3h-2zM763 44h2v3h-2zM770 36h2v3h-2zM770 44h2v3h-2zM770 52h2v3h-2zM777 52h2v3h-2zM784 52h2v3h-2zM814 18h2v3h-2zM814 26h2v3h-2zM814 34h2v3h-2zM814 50h2v3h-2zM814 58h2v3h-2zM821 18h2v3h-2zM821 50h2v3h-2zM821 58h2v3h-2zM828 18h2v3h-2zM828 34h2v3h-2zM828 50h2v3h-2zM843 50h2v3h-2zM850 50h2v3h-2zM850 58h2v3h-2zM857 58h2v3h-2zM864 50h2v3h-2zM877 56h2v3h-2zM895 28h2v3h-2zM895 36h2v3h-2zM895 52h2v3h-2zM916 36h2v3h-2zM923 28h2v3h-2zM956 34h2v3h-2zM956 42h2v3h-2zM956 50h2v3h-2zM963 18h2v3h-2zM981 56h2v3h-2zM1026 58h2v3h-2zM1060 26h2v3h-2zM1060 34h2v3h-2zM1060 42h2v3h-2zM1067 26h2v3h-2zM1067 34h2v3h-2zM1067 42h2v3h-2zM1081 52h2v3h-2zM1102 52h2v3h-2zM1109 52h2v3h-2zM1128 44h2v3h-2zM1128 52h2v3h-2zM1142 52h2v3h-2zM1167 58h2v3h-2zM1194 52h2v3h-2zM1201 52h2v3h-2zM1215 36h2v3h-2zM1238 52h2v3h-2zM1253 26h2v3h-2zM1253 34h2v3h-2zM1253 50h2v3h-2zM1267 34h2v3h-2zM1274 26h2v3h-2zM1274 34h2v3h-2zM1274 50h2v3h-2zM1287 44h2v3h-2zM1301 44h2v3h-2zM1308 52h2v3h-2zM1324 56h2v3h-2zM1359 44h2v3h-2zM1359 52h2v3h-2zM1366 44h2v3h-2zM1373 44h2v3h-2zM1373 52h2v3h-2zM1380 44h2v3h-2z' fill='%23ffd977' opacity='.75'/%3E%3C/svg%3E") center bottom/1400px 64px repeat-x;-webkit-mask-image:linear-gradient(90deg,#000 22%,transparent 33%,transparent 67%,#000 78%);mask-image:linear-gradient(90deg,#000 22%,transparent 33%,transparent 67%,#000 78%)}
#ny .a,#ny .b,#ny .y,#ny p{position:relative;z-index:1}
.brand{position:relative}.nyHat{position:absolute;left:3px;top:-11px;width:25px;height:auto;pointer-events:none;transform:rotate(-16deg)}
@media(max-width:800px){#ny{min-height:0;grid-template-columns:1fr;gap:2px;padding:18px 20px 40px;text-align:center}#ny .a,#ny .b{justify-self:center;text-align:center;font-size:19px}#ny .b{color:#ffe9b0;margin-top:2px}#ny .y{justify-self:center;font-size:96px}#ny .br{display:none}#ny.cj .b{word-spacing:-.3em}#ny p{margin-top:8px;font-size:15px}#ny .sky{height:30px;background-size:656px 30px;-webkit-mask-image:none;mask-image:none}.nyHat{width:17px;top:-9px;left:2px}}
@media(prefers-reduced-motion:reduce){#ny .r i{animation:none}}
`
 document.head.append(css)
 const brand=document.querySelector('.brand');if(brand)brand.insertAdjacentHTML('afterbegin','<svg class="nyHat" viewBox="0 0 40 46" aria-hidden="true"><path d="M20 5 36 40Q20 47 4 40Z" fill="#7b4dff"/><path d="M14.5 17 29 24.5l2.6 5.800L10 26.500zM7.600 32 34 36l2 4q-4 2.400-9 3.300L5.200 37.500z" fill="#ffd977"/><circle cx="20" cy="6" r="5" fill="#5dfaf6"/></svg>')
 let closed=false;try{closed=sessionStorage.getItem('quxoNy')==='1'}catch{}
 if(closed)return
 const n=document.createElement('section');n.id='ny'
 n.innerHTML='<canvas aria-hidden="true"></canvas><div class="sky" aria-hidden="true"></div><div class="a"><span></span> <br class="br"><s>2026</s></div><div class="y" aria-hidden="true"><b>2</b><b>0</b><b>2</b><span class="r"><i><b>6</b><b>7</b></i></span></div><div class="b"><span></span> <br class="br"><span></span></div><p></p><button type="button">×</button>'
 const paint=()=>{const t=T[document.documentElement.lang]||T.en;n.querySelector('p').replaceChildren(...t[0].split(/(?<=[.。]) ?/).flatMap(w=>{const e=document.createElement('span');e.textContent=w;return[e,' ']}));n.classList.toggle('cj',/^(ja|zh)/.test(document.documentElement.lang));n.querySelector('button').setAttribute('aria-label',t[1]);n.querySelector('.a span').textContent=t[2];n.querySelectorAll('.b span').forEach((e,i)=>{e.textContent=t[3+i]});n.setAttribute('aria-label',`${t[2]} 2026, ${t[3]} ${t[4]} 2027`)}
 paint();new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 home.before(n);let on=true
 n.querySelector('button').onclick=()=>{on=false;n.remove();try{sessionStorage.setItem('quxoNy','1')}catch{}}
 if(calm)return

 // fireworks behind the numbers
 const c=n.querySelector('canvas'),x=c.getContext('2d'),R=(a,b)=>a+Math.random()*(b-a),COL=['255,205,90','93,250,246','255,110,165','170,130,255','255,240,205','255,140,60']
 let W=0,H=0,S=[],P=[],next=.2,last=0,seen=true,side=0
 const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=n.clientWidth;H=n.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}
 size();new ResizeObserver(size).observe(n);new IntersectionObserver(e=>{seen=e[0].isIntersecting}).observe(n)
 function launch(){const wide=W>800;side=1-side;const tx=wide?(side?R(W*.05,W*.19):R(W*.84,W*.95)):(side?R(W*.04,W*.26):R(W*.74,W*.96)),ty=R(H*.16,H*.5);S.push({x:tx+R(-24,24),y:H,tx,ty,t:0,d:R(.6,.9),c:COL[Math.random()*COL.length|0]})}
 function burst(s){const big=W>800,k=big?84:54,v=(big?R(190,300):R(130,190)),ring=Math.random()<.2,c2=Math.random()<.6?'255,246,214':s.c
  for(let i=0;i<k;i++){const a=i/k*6.283+R(-.06,.06),q=ring?v:v*Math.sqrt(R(.03,1));P.push({x:s.tx,y:s.ty,vx:Math.cos(a)*q,vy:Math.sin(a)*q,T:[],l:0,d:R(1.2,2.2),c:i%3?s.c:c2,g:Math.random()<.4})}
  P.push({flash:1,x:s.tx,y:s.ty,l:0,d:.45,r:big?190:120,c:s.c})}
 function frame(t){if(!on)return;requestAnimationFrame(frame);const dt=Math.min(.04,(t-last)/1e3);last=t;if(!seen||document.hidden)return
  next-=dt;if(next<0&&P.length<430){launch();if(Math.random()<.4)launch();next=R(.55,1.25)}
  x.clearRect(0,0,W,H);x.globalCompositeOperation='lighter';x.lineCap='round'
  S=S.filter(s=>{s.t+=dt/s.d;const e=1-(1-Math.min(1,s.t))**2,X=s.x+(s.tx-s.x)*e,Y=s.y+(s.ty-s.y)*e,g=x.createLinearGradient(X,Y,X,Y+40);g.addColorStop(0,`rgba(${s.c},.95)`);g.addColorStop(1,`rgba(${s.c},0)`);x.strokeStyle=g;x.lineWidth=2.2;x.beginPath();x.moveTo(X,Y);x.lineTo(X,Y+40);x.stroke();if(s.t>=1){burst(s);return false}return true})
  P=P.filter(p=>{p.l+=dt;const k=p.l/p.d;if(k>=1)return false
   if(p.flash){const r=p.r*(.6+k*.6),g=x.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,`rgba(${p.c},${.42*(1-k)})`);g.addColorStop(1,`rgba(${p.c},0)`);x.fillStyle=g;x.fillRect(p.x-r,p.y-r,r*2,r*2);return true}
   p.T.push(p.x,p.y);if(p.T.length>22)p.T.splice(0,2)
   const f=Math.exp(-2.5*dt);p.vx*=f;p.vy=p.vy*f+58*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;let a=Math.min(1,(1-k)*1.5);if(p.g&&k>.5)a*=Math.random()
   x.strokeStyle=`rgba(${p.c},${a*.42})`;x.lineWidth=1.3;x.beginPath();x.moveTo(p.T[0],p.T[1]);for(let i=2;i<p.T.length;i+=2)x.lineTo(p.T[i],p.T[i+1]);x.lineTo(p.x,p.y);x.stroke()
   x.fillStyle=`rgba(${p.c},${a})`;x.beginPath();x.arc(p.x,p.y,1.7*(1-k*.45),0,7);x.fill();return true})
  x.globalCompositeOperation='source-over'}
 requestAnimationFrame(t=>{last=t;frame(t)})
})()

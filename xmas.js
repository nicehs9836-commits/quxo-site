// Christmas theme for the homepage. It turns itself on and off by date (Korea time),
// so nothing has to be removed afterwards. Change START/END to move the period.
(()=>{
 const START='2026-12-18',END='2026-12-26' // last day shown, inclusive (KST)
 const today=new Date(Date.now()+9*3600e3).toISOString().slice(0,10)
 if(new URLSearchParams(location.search).has('xmas')===false&&(today<START||today>END))return
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches
 const T={en:['Merry Christmas from QUXO!','Wishing you a warm and happy holiday season.','Close'],
  ko:['QUXO와 함께하는 메리 크리스마스!','따뜻하고 행복한 연말 보내세요.','닫기'],
  ja:['QUXOからメリークリスマス！','あたたかく楽しいホリデーシーズンをお過ごしください。','閉じる'],
  'zh-Hans':['QUXO 祝您圣诞快乐！','愿您度过温暖快乐的节日时光。','关闭'],
  es:['¡Feliz Navidad de parte de QUXO!','Te deseamos unas fiestas cálidas y felices.','Cerrar'],
  fr:['Joyeux Noël de la part de QUXO !','Nous vous souhaitons de belles et chaleureuses fêtes.','Fermer']}
 const css=document.createElement('style')
 css.textContent=`
#xmasBar{position:relative;z-index:5;display:flex;align-items:center;justify-content:center;gap:12px;padding:10px 48px 10px 16px;background:radial-gradient(circle at 20% 50%,#ffffff22 0 2px,transparent 3px) 0 0/38px 22px,radial-gradient(circle at 70% 30%,#ffffff18 0 1.5px,transparent 2.5px) 0 0/26px 18px,linear-gradient(90deg,#7a1424,#c0303f 50%,#7a1424);color:#fff;font:700 15px/1.4 system-ui,sans-serif;text-align:center;box-shadow:inset 0 -3px 0 #f2c14e}
#xmasBar span{font-weight:500;opacity:.92}
#xmasBar button{position:absolute;right:6px;top:50%;transform:translateY(-50%);width:44px;height:44px;border:0;background:none;color:#fff;font-size:22px;cursor:pointer;border-radius:50%}
#xmasBar button:focus-visible{outline:3px solid #fff}
#xmasBar i{font-style:normal;font-size:20px}
@media(max-width:600px){#xmasBar{flex-direction:column;gap:0;font-size:14px}}
.brand{position:relative}
.xmasHat{position:absolute;left:-6px;top:-15px;width:34px;height:auto;pointer-events:none;transform:rotate(-18deg)}
@media(max-width:900px){.xmasHat{width:26px;top:-12px;left:-6px}}
#xmasSnow{position:fixed;inset:0;pointer-events:none;z-index:50}
#arcade,#arcade2,#news{box-shadow:0 0 0 1px #f2c14e33,0 0 26px #c0303f22}
#home:before{background-image:url(hero-xmas.webp)!important}
@media(max-width:760px){#home:before{background-position:86% top!important}}
#xmasLights{position:relative;z-index:4;height:34px;margin-top:-6px;overflow:hidden;pointer-events:none}
#xmasLights svg{display:block;width:100%;height:34px}
#xmasLights .b{animation:xmasTw 2.4s ease-in-out infinite}
#xmasLights .b:nth-of-type(3n){animation-delay:.8s}#xmasLights .b:nth-of-type(3n+1){animation-delay:1.6s}
@keyframes xmasTw{0%,100%{opacity:1}50%{opacity:.35}}
#arcade,#arcade2,#news{position:relative;overflow:visible!important}
.xmasCap{position:absolute;left:8px;right:8px;top:-9px;height:26px;width:calc(100% - 16px);pointer-events:none;z-index:2;filter:drop-shadow(0 3px 3px #0005)}
@media (prefers-reduced-motion:reduce){#xmasLights .b{animation:none}}

`
 document.head.append(css)
 function lang(){const l=document.documentElement.lang;return T[l]?l:'en'}
 let closed=false;try{closed=sessionStorage.getItem('quxoXmasBar')==='1'}catch{}
 function bar(){if(closed)return;const b=document.createElement('div');b.id='xmasBar';b.setAttribute('role','note')
  const paint=()=>{const t=T[lang()];b.innerHTML=`<i aria-hidden="true">🎄🎁</i><b></b><span></span><button type="button">×</button>`;b.querySelector('b').textContent=t[0];b.querySelector('span').textContent=t[1];const x=b.querySelector('button');x.setAttribute('aria-label',t[2]);x.onclick=()=>{b.remove();closed=true;try{sessionStorage.setItem('quxoXmasBar','1')}catch{}}}
  paint();new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  document.body.prepend(b)}
 function hat(){const a=document.querySelector('.brand');if(!a)return;const s='<svg class="xmasHat" viewBox="0 0 64 56" aria-hidden="true"><path d="M8 44 C14 22 30 6 50 8 C44 16 46 26 52 34 Z" fill="#d42b3c"/><path d="M8 44 C14 22 30 6 50 8 C40 14 36 26 40 40 Z" fill="#ff4d5e" opacity=".5"/><rect x="2" y="40" width="54" height="12" rx="6" fill="#fff"/><circle cx="54" cy="34" r="7" fill="#fff"/></svg>';a.insertAdjacentHTML('afterbegin',s)}
 function lights(){const h=document.querySelector('header');if(!h)return;const w=1200,n=30,cols=['#ff4a5c','#ffd34a','#4ade80','#5cc8ff','#ff8fd0'];let p='',b='';for(let i=0;i<=n;i++){const x=i*w/n,y=4+Math.sin(i/n*Math.PI*6)*0+((i%5)/5)*((5-i%5)/5)*22;p+=(i?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);if(i%1===0&&i<n){const c=cols[i%cols.length],bx=x+w/n/2,by=4+(((i%5)+.5)/5)*((5-(i%5)-.5)/5)*22;b+=`<g class="b"><circle cx="${bx}" cy="${by+10}" r="11" fill="${c}" opacity=".35"/><rect x="${bx-2.5}" y="${by}" width="5" height="5" fill="#2b3a2e"/><ellipse cx="${bx}" cy="${by+10}" rx="4.5" ry="6.5" fill="${c}"/><ellipse cx="${bx-1.5}" cy="${by+8}" rx="1.5" ry="2.2" fill="#fff" opacity=".8"/></g>`}}
  const d=document.createElement('div');d.id='xmasLights';d.setAttribute('aria-hidden','true');d.innerHTML=`<svg viewBox="0 0 ${w} 34" preserveAspectRatio="none"><path d="${p}" fill="none" stroke="#1d2b20" stroke-width="2"/>${b}</svg>`;h.after(d)}
 function caps(){for(const id of['news','arcade','arcade2']){const e=document.getElementById(id);if(!e)continue;e.insertAdjacentHTML('afterbegin','<svg class="xmasCap" viewBox="0 0 400 30" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="xc" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dbe6f5"/></linearGradient></defs><path d="M4 20 Q4 6 22 6 C60 2 90 9 130 5 S220 8 260 4 S350 7 378 6 Q396 6 396 20 C384 24 374 16 360 22 S336 30 318 21 S282 14 262 23 S226 30 206 20 S168 14 148 23 S112 30 92 21 S56 14 38 22 S14 26 4 20Z" fill="url(#xc)"/></svg>')}}
 function snow(){if(calm)return;const c=document.createElement('canvas');c.id='xmasSnow';c.setAttribute('aria-hidden','true');document.body.append(c);const g=c.getContext('2d');let W=0,H=0,D=1,F=[]
  const size=()=>{D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;const n=Math.round(Math.min(90,W*H/14000));while(F.length<n)F.push(mk(true));F.length=n}
  const mk=top=>{const z=Math.random();return{x:Math.random()*W,y:top?Math.random()*H:-20,r:z<.12?4+z*30:1+z*2.2,v:16+z*46,w:Math.random()*6,a:z<.12?.5:.45+z*.5,f:z>.7&&z<.8,s:Math.random()*6}}
  let last=0;function f(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!document.hidden){g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);for(const p of F){p.y+=p.v*dt;p.x+=Math.sin(t/1000+p.w)*12*dt;if(p.y>H+10)Object.assign(p,mk(false));g.globalAlpha=p.a;if(p.f){g.save();g.translate(p.x,p.y);g.rotate(p.s+t/3000);g.strokeStyle='#fff';g.lineWidth=1.2;g.beginPath();for(let k=0;k<6;k++){const a=k*1.047;g.moveTo(0,0);g.lineTo(Math.cos(a)*p.r*2.2,Math.sin(a)*p.r*2.2)}g.stroke();g.restore()}else{if(p.r>4){const q=g.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);q.addColorStop(0,'rgba(255,255,255,.8)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q}else g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill()}}}requestAnimationFrame(f)}
  addEventListener('resize',size);size();requestAnimationFrame(f)}
 const go=()=>{bar();hat();lights();caps();snow()}
 document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go()
})()

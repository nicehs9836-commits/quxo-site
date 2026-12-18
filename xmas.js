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
#xmasBar{position:relative;z-index:5;display:flex;align-items:center;justify-content:center;gap:12px;padding:10px 48px 10px 16px;background:linear-gradient(90deg,#8e1b2c,#c0303f 50%,#8e1b2c);color:#fff;font:700 15px/1.4 system-ui,sans-serif;text-align:center;box-shadow:inset 0 -3px 0 #f2c14e}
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
`
 document.head.append(css)
 function lang(){const l=document.documentElement.lang;return T[l]?l:'en'}
 let closed=false;try{closed=sessionStorage.getItem('quxoXmasBar')==='1'}catch{}
 function bar(){if(closed)return;const b=document.createElement('div');b.id='xmasBar';b.setAttribute('role','note')
  const paint=()=>{const t=T[lang()];b.innerHTML=`<i aria-hidden="true">🎄</i><b></b><span></span><button type="button">×</button>`;b.querySelector('b').textContent=t[0];b.querySelector('span').textContent=t[1];const x=b.querySelector('button');x.setAttribute('aria-label',t[2]);x.onclick=()=>{b.remove();closed=true;try{sessionStorage.setItem('quxoXmasBar','1')}catch{}}}
  paint();new MutationObserver(paint).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
  document.body.prepend(b)}
 function hat(){const a=document.querySelector('.brand');if(!a)return;const s='<svg class="xmasHat" viewBox="0 0 64 56" aria-hidden="true"><path d="M8 44 C14 22 30 6 50 8 C44 16 46 26 52 34 Z" fill="#d42b3c"/><path d="M8 44 C14 22 30 6 50 8 C40 14 36 26 40 40 Z" fill="#ff4d5e" opacity=".5"/><rect x="2" y="40" width="54" height="12" rx="6" fill="#fff"/><circle cx="54" cy="34" r="7" fill="#fff"/></svg>';a.insertAdjacentHTML('afterbegin',s)}
 function snow(){if(calm)return;const c=document.createElement('canvas');c.id='xmasSnow';c.setAttribute('aria-hidden','true');document.body.append(c);const g=c.getContext('2d');let W=0,H=0,D=1,F=[]
  const size=()=>{D=Math.min(2,devicePixelRatio||1);W=innerWidth;H=innerHeight;c.width=W*D;c.height=H*D;const n=Math.round(Math.min(90,W*H/14000));while(F.length<n)F.push(mk(true));F.length=n}
  const mk=top=>({x:Math.random()*W,y:top?Math.random()*H:-10,r:1+Math.random()*2.6,v:18+Math.random()*40,w:Math.random()*6,a:.45+Math.random()*.5})
  let last=0;function f(t){const dt=Math.min(.05,(t-last)/1000||0);last=t;if(!document.hidden){g.setTransform(D,0,0,D,0,0);g.clearRect(0,0,W,H);for(const p of F){p.y+=p.v*dt;p.x+=Math.sin(t/1000+p.w)*12*dt;if(p.y>H+10)Object.assign(p,mk(false));g.globalAlpha=p.a;g.fillStyle='#fff';g.beginPath();g.arc(p.x,p.y,p.r,0,6.283);g.fill()}}requestAnimationFrame(f)}
  addEventListener('resize',size);size();requestAnimationFrame(f)}
 const go=()=>{bar();hat();snow()}
 document.readyState==='loading'?document.addEventListener('DOMContentLoaded',go):go()
})()

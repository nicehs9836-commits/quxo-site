// Homepage slideshow: four scenes that drift slowly closer and melt into the next one, over and over.
(()=>{
 const N=['arcade','worlds','rooftop','festival'],HOLD=7000,FADE=1900,box=document.getElementById('hs'),bar=document.getElementById('hc');if(!box||!bar)return
 const calm=matchMedia('(prefers-reduced-motion: reduce)').matches,small=matchMedia('(max-width:800px)'),src=n=>`hero/${n}${small.matches?'-m':''}.webp?v=1`
 const T={en:['Pause slideshow','Play slideshow','Scene'],ko:['장면 전환 멈추기','장면 전환 재생','장면'],ja:['スライドを停止','スライドを再生','シーン'],'zh-Hans':['暂停轮播','播放轮播','场景'],es:['Pausar escenas','Reproducir escenas','Escena'],fr:['Mettre en pause','Lancer le diaporama','Scène']}
 const P=box.querySelector('picture'),I=N.map((n,k)=>k?new Image():P.querySelector('img'));P.replaceWith(I[0]);I[0].src=src(N[0]);I.forEach((e,k)=>{e.alt='';if(k)box.append(e)})
 let cur=0,run=!calm,left=HOLD,last=0,seen=true,busy=0
 const ready=k=>{if(!I[k].src)I[k].src=src(N[k]);return I[k].decode?I[k].decode().catch(()=>{}):Promise.resolve()}
 async function go(k){if(k===cur||busy)return;busy=1;await ready(k);const a=I[cur],b=I[k];I.forEach(e=>e.style.zIndex=0);a.style.zIndex=1;b.style.zIndex=2;a.classList.remove('still');if(!calm&&a.classList.contains('on')){a.classList.add('was');a.classList.remove('on')}else a.classList.add('still')
  cur=k;left=HOLD;if(calm)b.classList.add('still');else{b.classList.remove('was','still');b.classList.add('on')}dots();setTimeout(()=>{a.classList.remove('was','still','on');busy=0;ready((cur+1)%N.length)},calm?0:FADE)}
 function dots(){const t=T[document.documentElement.lang]||T.en;bar.hidden=false;if(!bar.children.length){bar.innerHTML=N.map((n,k)=>`<button data-k="${k}"><i></i></button>`).join('')+'<button id="hp"></button>';bar.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='hp'){run=!run;box.classList.toggle('stop',!run);dots()}else go(+b.dataset.k)}}
  bar.querySelectorAll('[data-k]').forEach((b,k)=>{b.setAttribute('aria-current',k===cur);b.setAttribute('aria-label',`${t[2]} ${k+1} / ${N.length}`)});const p=bar.querySelector('#hp');p.setAttribute('aria-label',t[run?0:1]);p.innerHTML=run?'<svg viewBox="0 0 16 16"><path d="M3 2h4v12H3zM9 2h4v12H9z"/></svg>':'<svg viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z"/></svg>'}
 new MutationObserver(dots).observe(document.documentElement,{attributes:true,attributeFilter:['lang']})
 // light in the air: dust in the arcade and over the islands, rain on the rooftop, sparks at the festival
 const c=document.createElement('canvas'),x=c.getContext('2d');box.append(c);let W=0,H=0,M=[],kind=-1
 const size=()=>{const d=Math.min(2,devicePixelRatio||1);W=box.clientWidth;H=box.clientHeight;c.width=W*d;c.height=H*d;x.setTransform(d,0,0,d,0,0)}
 const R=(a,b)=>a+Math.random()*(b-a),born=(k,any)=>k===2?{x:R(W*.3,W*1.1),y:any?R(-H,H):R(-60,0),v:R(620,900),l:R(12,24),a:R(.1,.28)}:k===3?{x:R(W*.4,W),y:any?R(0,H):H+5,vx:R(-10,10),v:-R(18,55),r:R(.8,2.2),p:R(0,6),a:1}:{x:R(W*.35,W),y:R(0,H),vx:R(-6,6),v:-R(3,12),r:R(.7,2),p:R(0,6),a:.8}
 function air(dt,t){if(kind!==cur){kind=cur;M=Array.from({length:Math.round((cur===2?80:42)*(W<600?.55:1))},()=>born(cur,1))}
  x.clearRect(0,0,W,H);if(kind===2){x.lineWidth=1;for(const m of M){m.y+=m.v*dt;m.x-=m.v*.12*dt;if(m.y>H)Object.assign(m,born(2));x.strokeStyle=`rgba(200,220,255,${m.a})`;x.beginPath();x.moveTo(m.x,m.y);x.lineTo(m.x+m.l*.12,m.y-m.l);x.stroke()}return}
  for(const m of M){m.x+=m.vx*dt;m.y+=m.v*dt;if(m.y<-8)Object.assign(m,born(kind),{y:H+4});const a=m.a*(.35+.65*Math.abs(Math.sin(t/900+m.p)));x.fillStyle=kind===3?`rgba(255,196,110,${a})`:`rgba(255,226,170,${a*.75})`;x.beginPath();x.arc(m.x,m.y,m.r,0,7);x.fill()}}
 const loop=t=>{const ms=Math.min(1000,t-last),dt=Math.min(.05,ms/1000);last=t;if(seen&&!document.hidden&&run){left-=ms;if(left<=0)go((cur+1)%N.length);air(dt,t)}requestAnimationFrame(loop)}
 new IntersectionObserver(e=>seen=e[0].isIntersecting).observe(box);addEventListener('resize',size);size();dots()
 if(!calm){I[0].classList.remove('still');I[0].style.opacity='';I[0].classList.add('was');requestAnimationFrame(t=>{last=t;loop(t)})}
 addEventListener('load',()=>setTimeout(()=>ready(1),600))
})()

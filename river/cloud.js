// THE RIVER STILL FLOWS: best records for the rankings, and one city per era shared by every browser that is logged in with the same wallet
(()=>{
 const Q=()=>window.QXRank,me=()=>{const m=Q()&&Q().me();return m&&m.id?m:null},J=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},W=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}}
 const TX={
 login:['Log in to keep the same city on your phone and PC','로그인하면 휴대폰과 PC에서 같은 도시를 이어서 해요','ログインするとスマホとPCで同じ街を続けられます','登录后可在手机和电脑上继续同一座城市','Entra y sigue la misma ciudad en el móvil y el PC','Connectez-vous pour garder la même ville sur mobile et PC'],
 on:['Saved to your account','내 계정에 저장됨','アカウントに保存済み','已保存到您的账户','Guardada en tu cuenta','Enregistrée sur votre compte'],
 off:['Not saved to your account yet','아직 계정에 저장되지 않음','まだアカウントに保存されていません','尚未保存到账户','Aún no guardada en tu cuenta','Pas encore enregistrée sur votre compte'],
 rank:['Rankings','순위','ランキング','排行榜','Clasificación','Classement'],
 q:['Which city do you want to continue?','어느 도시를 이어서 할까요?','どちらの街を続けますか？','要继续哪座城市？','¿Qué ciudad quieres continuar?','Quelle ville voulez-vous continuer ?'],
 qd:['This browser and your account have different cities. The one you do not pick will be erased.','이 브라우저와 내 계정에 서로 다른 도시가 있어요. 고르지 않은 도시는 지워져요.','このブラウザとアカウントに別々の街があります。選ばなかった街は消えます。','此浏览器和您的账户中有不同的城市。未选择的城市将被删除。','Hay ciudades distintas en este navegador y en tu cuenta. La que no elijas se borrará.','Ce navigateur et votre compte ont des villes différentes. Celle que vous ne choisissez pas sera effacée.'],
 here:['This browser','이 브라우저','このブラウザ','此浏览器','Este navegador','Ce navigateur'],acc:['My account','내 계정','アカウント','我的账户','Mi cuenta','Mon compte'],
 ppl:['{0} people','주민 {0}명','住民{0}人','{0} 位居民','{0} habitantes','{0} habitants'],
 got:['Continued from your other device','다른 기기에서 하던 도시를 불러왔어요','別の端末の街を読み込みました','已载入其他设备上的城市','Ciudad cargada de tu otro dispositivo','Ville reprise depuis votre autre appareil']}
 const tt=(k,...a)=>TX[k][['en','ko','ja','zh','es','fr'].indexOf(L)].replace('{0}',a[0])
 const MK=e=>'quxo-river-sync-'+e,meta=e=>{const m=me(),d=J(MK(e));return m&&d&&d.id===m.id?d:{id:m?m.id:0,rev:0,dirty:1}},local=e=>{const s=J(SV(e));return s&&s.v===2?s:null}
 const ppl=s=>s.age.reduce((a,b)=>a+b,0),post=(p,b)=>{let t;return Promise.race([Q().call(p,{key:me().key,...b}),new Promise((_,n)=>t=setTimeout(()=>n(Error('slow')),9000))]).finally(()=>clearTimeout(t))}
 // gzip + base64; "r" marks plain text for browsers that cannot compress
 const b64=u=>{let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)},pipe=async(u,T)=>new Uint8Array(await new Response(new Blob([u]).stream().pipeThrough(T)).arrayBuffer())
 const zip=async s=>{const u=new TextEncoder().encode(s);return window.CompressionStream?'g'+b64(await pipe(u,new CompressionStream('gzip'))):'r'+b64(u)}
 const unzip=async d=>{const u=Uint8Array.from(atob(d.slice(1)),c=>c.charCodeAt(0));return new TextDecoder().decode(d[0]==='g'?await pipe(u,new DecompressionStream('gzip')):u)}
 let acts=0,chg=0,busy=0,hold=0,okAt=0,soon=0,asking=0,actAt=0
 const best=()=>{const b=J('quxo-river-best')||{p:{},g:0,y:0};b.p[ERA]=Math.max(b.p[ERA]||0,Math.floor(S.pk||0),pop());b.g=Math.max(b.g,S.gd.length);b.y=Math.max(b.y,Math.floor(S.t-S.t0));W('quxo-river-best',b)}
 const save0=save,begin0=begin,home0=home,menu0=menu
 save=function(quiet_){save0();if(!S||!play)return;best();chg=1;if(quiet_)return;acts++;actAt=Date.now();if(me()){const m=meta(ERA);if(!m.dirty){m.dirty=1;W(MK(ERA),m)}clearTimeout(soon);soon=setTimeout(()=>{if(play&&meta(ERA).dirty)up(ERA)},6000)}}
 async function up(e){
  if(!me()||busy||asking||Date.now()<hold)return;const raw=localStorage.getItem(SV(e)),s=local(e);if(!s)return;const m=meta(e),a=acts;busy=1;chg=0
  try{const r=await post('citysave',{e:+e,rev:m.rev,y:Math.floor(s.t),p:ppl(s),data:await zip(raw)});busy=0
   if(!r.conflict){okAt=Date.now();return W(MK(e),{id:r.id,rev:r.rev,dirty:acts===a?0:1})}
   if(play&&ERA===e)await clash(r)
  }catch(x){busy=0;chg=1;hold=Date.now()+30000}}
 async function fetch_(e){return(await post('city',{e:+e})).city}
 async function take(e,c){const s=await unzip(c.data),o=JSON.parse(s);if(o.v!==2)throw Error('bad');localStorage.setItem(SV(e),s);W(MK(e),{id:me().id,rev:c.rev,dirty:0})}
 const when=t=>new Intl.DateTimeFormat(document.documentElement.lang||'en',{dateStyle:'medium',timeStyle:'short'}).format(t)
 function ask(e,c){const s=local(e);asking=1;return new Promise(ok=>{let v=null
  open_(`<h2>${tt('q')}</h2><p>${tt('qd')}</p><div class="cs">${[['here',s.t,ppl(s),s.seen],['acc',c.y,c.p,c.at]].map(([k,y,p,a])=>`<button data-cs="${k}"><small>${tt(k)}</small><b>${Math.floor(y)}</b><span>${tt('ppl',fmt(p))}</span><small>${when(a)}</small></button>`).join('')}</div>`)
  for(const b of dl.querySelectorAll('[data-cs]'))b.onclick=ev=>{ev.stopPropagation();v=b.dataset.cs;dl.close()}
  dl.addEventListener('close',()=>{asking=0;ok(v)},{once:true})})}
 // another device saved a newer city while this one was open
 async function clash(c){const e=ERA,m=meta(e);if(dl.open)dl.close();wait.length=0
  if(m.dirty){const v=await ask(e,c);if(v===null){hold=Date.now()+120000;return}if(v==='here'){W(MK(e),{...m,rev:c.rev,dirty:1});return up(e)}}
  busy=1;try{const n=await fetch_(e);if(n&&play&&ERA===e){await take(e,n);play=false;begin0();toast(tt('got'))}}finally{busy=0}}
 let going=0
 begin=async function(again){
  if(!me()||again){begin0();if(again){acts++;const m=meta(ERA);if(me())W(MK(ERA),{...m,dirty:1});chg=1}return}
  if(going)return;going=1;const e=ERA,H=$('home');H.style.opacity='.55';H.style.pointerEvents='none'
  try{const c=await fetch_(e);if(c){const s=local(e),m=meta(e),same=J(MK(e))&&J(MK(e)).id===me().id
    if(!s)await take(e,c)
    else if(same&&(m.rev===c.rev||c.mine)){}
    else if(same&&!m.dirty)await take(e,c)
    else if(!s.gd.length&&s.t-s.t0<3)await take(e,c)
    else{const v=await ask(e,c);if(v===null)return;if(v==='acc')await take(e,c);else W(MK(e),{id:me().id,rev:c.rev,dirty:1})}}
  }catch{}finally{going=0;H.style.opacity=H.style.pointerEvents=''}
  ERA=e;begin0();chg=1}
 // start screen: rankings, login, and the years of cities kept in the account
 const show=l=>{for(const c of l){const b=document.querySelector(`[data-era="${c.e}"]`),m=meta(c.e);if(b&&(!local(c.e)||c.rev>m.rev&&!m.dirty)){let i=b.querySelector('i');if(!i){i=document.createElement('i');b.append(i)}i.textContent=c.y}}}
 home=function(){home0();const a=document.querySelector('#home .bk');if(!a||!Q())return;const m=me()
  a.outerHTML=`<div class="bkr">${a.outerHTML}<a class="bk" href="../ranking/#river">🏆 ${tt('rank')}</a></div>`
  document.querySelector('#home .hd').insertAdjacentHTML('afterend',m?`<p class="cl">☁ ${tt('on')} · ${esc(m.nk||m.name||'')}</p>`:`<a class="cl" href="../me/#login">☁ ${tt('login')}</a>`)
  if(m)post('city',{}).then(d=>{if(!play)show(d.list)}).catch(()=>{})}
 menu=function(){menu0();if(!Q())return;const m=me(),h=dl.querySelector('.mn');if(h)h.insertAdjacentHTML('beforeend',m?`<p class="cl">☁ ${tt(okAt?'on':'off')}</p>`:`<a class="cl" href="../me/#login">☁ ${tt('login')}</a>`)}
 document.head.insertAdjacentHTML('beforeend','<style>.bkr{display:flex;justify-content:space-between;gap:12px}.cl{display:inline-flex;align-items:center;min-height:44px;margin:0 0 10px;color:var(--ac);font-weight:600;font-size:15px;text-decoration:none}a.cl{text-decoration:underline;text-underline-offset:3px}.cs{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 0}.cs button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;gap:3px;padding:14px;border-radius:14px;background:#ffffff14}.cs button:hover,.cs button:focus-visible{outline:2px solid var(--gold)}.cs b{font-size:28px;line-height:1.1;color:var(--gold)}.cs small{color:var(--mut)}</style>')
 setInterval(()=>{if(play&&chg&&!document.hidden&&Date.now()-actAt<150000)up(ERA)},45000)
 addEventListener('visibilitychange',()=>{if(!play||!me())return;const e=ERA;if(document.hidden)return void up(e);if(busy||asking)return
  post('city',{}).then(d=>{const c=d.list.find(x=>x.e===+e);if(c&&play&&ERA===e&&!busy&&!asking&&!c.mine&&c.rev>meta(e).rev)return clash(c)}).catch(()=>{})})
 window.CLOUD={up,meta}
 if(!play)home()
})()

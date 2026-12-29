{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}}
let Q=window.QXRank,L=0;try{L=Math.max(0,LX.indexOf(new URLSearchParams(location.search).get('lang')||localStorage.getItem('quxo-lang')||window.DEFLANG||'en'))}catch{}
const t=(k,...a)=>TX[k][L].replace(/\{(\d)\}/g,(m,i)=>a[i]),num=n=>Number(n).toLocaleString('en-US')
const MS=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc','Ud','Dd','Td','Qad','Qid','Sxd','Spd','Ocd','Nod','Vg'],money=s=>{s=s/1e6+1e-6;const e=Math.min(MS.length-1,Math.floor(s/3)),v=10**(s-e*3);return'$'+(e&&v<9.995?v.toFixed(2).replace(/\.?0+$/,''):e&&v<99.95?v.toFixed(1).replace(/\.0$/,''):Math.floor(v))+MS[e]}
const show=(u,s)=>u==='mo'?money(s):u==='t'?Math.floor(s/60000)+':'+(s%60000/1000).toFixed(2).padStart(5,'0'):u==='a'?V.a[L][s]||s:u==='pc'?(s/100).toFixed(2)+'%':V[u][L].replace('{0}',num(s))
const game=g=>GAMES.find(x=>x[0]===g),board=(g,b)=>game(g)[3].find(x=>x[0]===b),IDS=GAMES.map(g=>g[0]).filter(g=>ACH[g])
const img=(g,i)=>`b/${g}${i}.webp`,cov=c=>`c/${c}.webp`
let P=LS.get('quxo-profile')||{},recs=null,S,fresh=[],info='',err='',busy=0,poll=0
const save=()=>LS.set('quxo-profile',P)
// everything on the page follows from the records of this browser and, after login, of the wallet
function state(){
 const R={...Q.read()};for(const r of recs||[])if(!R[r.b]||(Q.ASC(r.b)?r.s<R[r.b][0]:r.s>R[r.b][0]))R[r.b]=[r.s,r.u||0]
 const last=LS.get('quxo-played')||{},G={};let xp=0,n=0
 for(const g of IDS){
  const a=ACH[g].map((d,i)=>{const[v,m]=d.f?d.f(R):[(R[g+'.'+d.b]||[0])[0],d.n],on=v>=m;return{...d,g,i,id:g+i,v:Math.min(v,m),m,on}}),got=a.filter(x=>x.on)
  G[g]={a,got:got.length,played:!!last[g]||Object.keys(R).some(b=>b.startsWith(g+'.')),at:last[g]||0};if(G[g].played)xp+=20;for(const x of got)xp+=XP[x.t];n+=got.length
 }
 let lv=1,c=50,r=xp;while(r>=c){r-=c;lv++;c+=25}
 const rk=(recs||[]).filter(x=>x.r&&find(x.b)).sort((a,b)=>a.r-b.r)[0]
 S={R,G,n,lv,p:r/c,left:c-r,rk,all:IDS.flatMap(g=>G[g].a),played:IDS.filter(g=>G[g].played).sort((a,b)=>G[b].at-G[a].at||G[b].got-G[a].got)}
}
const find=id=>{const[g,b]=id.split('.');return game(g)&&board(g,b)}
const by=id=>S.all.find(x=>x.id===id),desc=x=>x.k?KD[x.k][L].replace('{0}',num(x.m)):`${board(x.g,x.b)[1][L]}: ${show(board(x.g,x.b)[2],x.n)}`
const prog=x=>x.on?t('xp',XP[x.t]):x.b&&['mo','a'].includes(board(x.g,x.b)[2])?(x.v?show(board(x.g,x.b)[2],x.v):''):`${num(x.v)} / ${num(x.m)}`
const hex=x=>`<span class="h" style="--i:url(${img(x.g,x.i)})"></span>`
function paint(){
 state();const me=Q.me(),nm=me&&me.id&&me.name;document.documentElement.lang=LX[L];$('lang').value=LX[L];document.title='QUXO · '+t('title')
 const cover=P.cover||(S.played[0]||'skyline');$('hero').style.backgroundImage=`url(${cov(cover)})`;$('cv').textContent=t('cover')
 const a=by(P.pic||'');$('av').style.backgroundImage=`url(${a&&a.on?img(a.g,a.i):'../logo.png'})`;$('av').setAttribute('aria-label',t('pic'))
 $('nm').textContent=nm||t('guest');const ti=by(P.title||'');$('tt').textContent=ti&&ti.on?ti.N[L]:t('ttl')
 $('lv').innerHTML=`<div><strong>${esc(t('lv',S.lv))}</strong><span>${esc(t('next',num(S.left)))}</span></div><div class="bar"><i style="width:${S.p*100}%"></i></div>`
 $('st').innerHTML=[[S.played.length,'played'],[S.n+'<small> / 60</small>','ach'],[S.rk?'#'+S.rk.r:'–','best']].map(([v,k])=>`<div><b>${v}</b><small>${esc(t(k))}</small></div>`).join('')
 $('log').hidden=!!nm&&!info&&!err;const say=(info?`<p class="say" role="status">${esc(info)}</p>`:'')+(err?`<p class="say e" role="alert">${esc(err)}</p>`:'')
 $('log').innerHTML=(nm?'':`<p>${esc(from?t('from',from.slice(0,4).toUpperCase()):t('why'))}</p><button class="b" id="li">${esc(t('logw'))}</button>`)+say;if($('li'))$('li').onclick=login
 $('of').hidden=!nm;$('of').textContent=t('out');$('nt').textContent=t('note')
 const k=S.played[0]||'skyline',r=(recs||[]).filter(x=>x.b.startsWith(k+'.')&&x.r).sort((a,b)=>a.r-b.r)[0],B=game(k)[3].find(b=>S.R[k+'.'+b[0]])
 $('keep').innerHTML=`<h2>${esc(t(S.played.length?'keep':'start'))}</h2><a href="../${k}/"><div class="p" style="background-image:url(${cov(k)})"></div><div class="c"><div><h3>${esc(game(k)[1])}</h3><p>${B?esc(`${B[1][L]}: ${show(B[2],S.R[k+'.'+B[0]][0])}`)+(r?' · '+esc(t('rank',r.r)):''):esc(S.played.length?'':t('startn'))}</p></div><span class="b">${esc(t(S.played.length?'go':'play'))}</span></div></a>`
 const pins=(P.pins||[]).map(by).filter(x=>x&&x.on),on=S.all.filter(x=>x.on&&!pins.includes(x)).sort((a,b)=>b.t-a.t),off=S.all.filter(x=>!x.on).sort((a,b)=>S.G[b.g].played-S.G[a.g].played||a.t-b.t||b.v/b.m-a.v/a.m||a.i-b.i)
 const had=pins.length+on.length,list=[...pins,...on].slice(0,had>=8?8:6);$('hs').textContent=t('show');$('bd').innerHTML=[...list,...off].slice(0,8).map(x=>`<button class="t${x.t} ${x.on?'':'off'} ${fresh.includes(x.id)?'new':''}" data-a="${x.id}">${hex(x)}${esc(x.N[L])}</button>`).join('')
 const open=new Set([...document.querySelectorAll('#gm details[open]')].map(d=>d.dataset.g));$('gsec').hidden=!S.played.length;$('hg').textContent=t('mine')
 $('gm').innerHTML=S.played.map(g=>`<details data-g="${g}"${open.has(g)?' open':''}><summary><u style="background-image:url(${cov(g)})"></u><span><b>${esc(game(g)[1])}</b><span class="bar" style="display:block"><i style="width:${S.G[g].got*20}%"></i></span></span><em>${S.G[g].got} / 5</em></summary><ul>${S.G[g].a.map(x=>`<li><button class="t${x.t} ${x.on?'on':'off'}" data-a="${x.id}">${hex(x)}<span><b>${esc(x.N[L])}</b><small>${esc(desc(x))}</small></span><em>${esc(prog(x))}</em></button></li>`).join('')}</ul></details>`).join('')
 const m=IDS.filter(g=>!S.G[g].played&&!(g===k));$('msec').hidden=!m.length;$('hm').textContent=t('more');$('more').innerHTML=m.map(g=>`<a href="../${g}/"><u style="background-image:url(${cov(g)})"></u>${esc(game(g)[1])}</a>`).join('')
 $('fr').hidden=!fresh.length;$('fr').textContent='🎉 '+t('fresh',fresh.length)
}
// achievements that were not there the last time this page was open
function news(){state();const on=S.all.filter(x=>x.on).map(x=>x.id),seen=P.seen||[];nw=on.filter(x=>!seen.includes(x));if(nw.length){fresh=[...new Set([...fresh,...nw])];P.seen=[...new Set([...seen,...on])];save()}}
const dlg=h=>{$('dg').innerHTML=h+`<button class="b alt" data-x>${esc(UI.close[L])}</button>`;if(!$('dg').open)$('dg').showModal();$('dg').scrollTop=0}
const pick=(sel,f)=>$('dg').querySelectorAll(sel).forEach(b=>b.onclick=()=>{f(b.dataset.v);save();$('dg').close();paint()})
$('dg').onclick=e=>{if(e.target===$('dg')||e.target.closest('[data-x]'))$('dg').close()}
$('cv').onclick=()=>{const c=['ny','mia','veg'].filter(()=>S.G.skyline.played),l=[...new Set(['skyline',...c,...S.played])],cur=P.cover||S.played[0]||'skyline';dlg(`<h2>${esc(t('cover'))}</h2><div class="pk c">${l.map(x=>`<button data-v="${x}" aria-pressed="${x===cur}" aria-label="${esc(game(x)?game(x)[1]:'SKYLINE '+x)}" style="background-image:url(${cov(x)})"></button>`).join('')}</div>`);pick('.pk button',v=>P.cover=v)}
$('av').onclick=()=>{const l=S.all.filter(x=>x.on);dlg(`<h2>${esc(t('pic'))}</h2><p>${esc(t('picn'))}</p><div class="pk"><button data-v="" aria-pressed="${!P.pic}" aria-label="QUXO" style="background-image:url(../logo.png)"></button>${l.map(x=>`<button data-v="${x.id}" aria-pressed="${P.pic===x.id}" aria-label="${esc(x.N[L])}" style="background-image:url(${img(x.g,x.i)})"></button>`).join('')}</div>`);pick('.pk button',v=>P.pic=v)}
$('tt').onclick=()=>{const l=S.all.filter(x=>x.on).sort((a,b)=>b.t-a.t);dlg(`<h2>${esc(t('ttl'))}</h2><p>${esc(t('ttln'))}</p><div class="li"><button data-v="" aria-pressed="${!P.title}">${esc(t('none'))}</button>${l.map(x=>`<button data-v="${x.id}" aria-pressed="${P.title===x.id}">${esc(x.N[L])}</button>`).join('')}</div>`);pick('.li button',v=>P.title=v)}
document.querySelector('main').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b)return;const x=by(b.dataset.a),pinned=(P.pins||[]).includes(x.id)
 dlg(`<div class="one t${x.t} ${x.on?'':'off'}">${hex(x)}<h2>${esc(x.N[L])}</h2><p>${esc(game(x.g)[1])}</p><p>${esc(desc(x))}</p><p><b style="color:${x.on?'#ffc93c':'#eef3ff'}">${esc(x.on?`${t('got')} · ${prog(x)}`:prog(x))}</b></p></div>${x.on?`<button class="b" id="pn">${esc(t(pinned?'unpin':'pin'))}</button>`:`<a class="b" href="../${x.g}/">${esc(t('play'))}</a>`}`)
 if($('pn'))$('pn').onclick=()=>{P.pins=(P.pins||[]).filter(i=>i!==x.id);if(!pinned)P.pins=[x.id,...P.pins].slice(0,8);save();$('dg').close();paint()}})
$('lang').onchange=e=>{L=LX.indexOf(e.target.value);try{localStorage.setItem('quxo-lang',LX[L])}catch{}paint()}
// log in: one free signature links this browser to the wallet (same account as the rankings)
const WN={p:'Phantom',s:'Solflare'},phone=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)
const wallets=()=>window.RANK_WALLETS||{p:window.phantom&&phantom.solana&&phantom.solana.isPhantom?phantom.solana:null,s:window.solflare&&solflare.isSolflare?solflare:null}
let from=(m=>m?m[1]:'')(/[?&]link=([0-9a-f]{64})/.exec(location.search))
function login(){dlg(`<h2>${esc(t('logw'))}</h2><p>${esc(t('safe'))}</p>${['p','s'].map(k=>`<button class="b" data-w="${k}"><img src="../wallets/${k==='p'?'phantom':'solflare'}.svg" alt="">${WN[k]}</button>`).join('')}`);$('dg').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{$('dg').close();connect(b.dataset.w)})}
async function connect(k){
 if(busy)return;err=info='';const w=wallets()[k]
 if(!w){if(!phone){err=UI.nowal[L].replace('{0}',WN[k]);return paint()}
  const h=await Q.hash(),u=location.origin+location.pathname+'?link='+h+'&lang='+LX[L];info=t('opened',h.slice(0,4).toUpperCase());paint();poll=150
  location.href=(k==='p'?'https://phantom.com/ul/browse/':'https://solflare.com/ul/v1/browse/')+encodeURIComponent(u)+'?ref='+encodeURIComponent(location.origin);return}
 busy=1;info=t('signm');paint()
 try{const c=await w.connect(),a=String(c&&c.publicKey||w.publicKey||'');if(!a)throw Error('cancel')
  await Q.link(a,async m=>{try{const x=await w.signMessage(m,'utf8');return x.signature||x}catch{throw Error('cancel')}},from)
  if(!window.ME_DEMO&&window.QXKeep)QXKeep.save(k);info=from?t('done'):'';if(from){from='';try{history.replaceState(null,'',location.pathname)}catch{}}await up(true)
 }catch(x){info='';err=x.message==='cancel'||x.code===4001?t('cancel'):x.message==='many'?UI.many[L]:UI.fail[L]}
 busy=0;paint()
}
const back=async()=>{if(document.hidden||busy||poll<1||(Q.me()||{}).id)return;poll--;try{if(await Q.check()){poll=0;info='';await up(true);paint()}}catch{}}
setInterval(back,3000);document.addEventListener('visibilitychange',back)
$('of').onclick=()=>{dlg(`<h2>${esc(t('out'))}</h2><p>${esc(t('outn'))}</p><button class="b" id="yo">${esc(t('out'))}</button>`);$('yo').onclick=async()=>{$('dg').close();try{await Q.unlink();recs=null}catch{err=UI.fail[L]}paint()}}
async function up(all){try{const d=await Q.sync(all);if(d)recs=d.recs}catch{}news()}
if(window.ME_DEMO){$('dm').hidden=false;const D=ME_DEMO,bar=()=>{$('dm').innerHTML=`${esc(t('dm'))} <button data-d="0" aria-pressed="${!D.empty}">${esc(t('d1'))}</button><button data-d="1" aria-pressed="${D.empty}">${esc(t('d2'))}</button>`;$('dm').querySelectorAll('button').forEach(b=>b.onclick=()=>{D.reset(b.dataset.d==='1');P=LS.get('quxo-profile')||{};recs=null;info=err='';news();paint();bar();up(true).then(paint)})};bar();$('lang').addEventListener('change',bar)}
news();paint();if(location.hash==='#login'&&!(Q.me()||{}).id||from)login();(async()=>{try{await Q.check()}catch{}await up(true);paint()})()
}

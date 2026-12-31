{
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch{}}}
let Q=window.QXRank,L=0;try{L=Math.max(0,LX.indexOf(new URLSearchParams(location.search).get('lang')||localStorage.getItem('quxo-lang')||window.DEFLANG||'en'))}catch{}
const t=(k,...a)=>TX[k][L].replace(/\{(\d)\}/g,(m,i)=>a[i]),num=n=>Number(n).toLocaleString('en-US')
const MS=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc','Ud','Dd','Td','Qad','Qid','Sxd','Spd','Ocd','Nod','Vg'],money=s=>{s=s/1e6+1e-6;const e=Math.min(MS.length-1,Math.floor(s/3)),v=10**(s-e*3);return'$'+(e&&v<9.995?v.toFixed(2).replace(/\.?0+$/,''):e&&v<99.95?v.toFixed(1).replace(/\.0$/,''):Math.floor(v))+MS[e]}
const show=(u,s)=>u==='mo'?money(s):u==='t'?Math.floor(s/60000)+':'+(s%60000/1000).toFixed(2).padStart(5,'0'):u==='a'?V.a[L][s]||s:u==='pc'?(s/100).toFixed(2)+'%':V[u][L].replace('{0}',num(s))
const game=g=>GAMES.find(x=>x[0]===g),board=(g,b)=>game(g)[3].find(x=>x[0]===b),IDS=GAMES.map(g=>g[0]).filter(g=>ACH[g])
const img=(g,i)=>`b/${g}${i}.webp`,cov=c=>`c/${c}.webp?v=2`
const VIEW=/^\d{1,9}$/.test(new URLSearchParams(location.search).get('id')||'')?+new URLSearchParams(location.search).get('id'):0;let WHO=null,FOL=false // ?id=12: another player's public profile
let P=VIEW?{}:LS.get('quxo-profile')||{},recs=null,acc=null,S,fresh=[],info='',err='',busy=0,poll=0
const save=()=>VIEW||LS.set('quxo-profile',P)
// the look (title, cover, picture badge, showcase) is kept in the wallet account after login, so every device and other players see it
const LK=()=>({t:P.title||'',c:P.cover||'',i:P.pic||'',p:(P.pins||[]).slice(0,8)}),lk=o=>JSON.stringify([o.t,o.c,o.i,o.p]);let lkT=0
const put=()=>{save();const m=Q.me();if(VIEW||!m||!m.id)return;P.dirty=1;save();clearTimeout(lkT);lkT=setTimeout(look,900)}
const wear=o=>{P.title=o.t;P.cover=o.c;P.pic=o.i;P.pins=o.p}
async function look(){const m=Q.me();if(!m||!m.id)return;try{const s=lk(LK()),r=await Q.call('look',{key:m.key,...LK()});if(acc)acc.look=r;if(lk(LK())===s){delete P.dirty;save()}}catch{}}
function same(){if(!acc)return;const o=acc.look,mine=LK();if(P.dirty||!o&&(mine.t||mine.c||mine.i||mine.p.length))return look();if(o&&lk(o)!==lk(mine)){wear(o);save()}}
// everything on the page follows from the records of this browser and, after login, of the wallet
function state(){
 const R=VIEW?{}:{...Q.read()};for(const r of recs||[])if(!R[r.b]||(Q.ASC(r.b)?r.s<R[r.b][0]:r.s>R[r.b][0]))R[r.b]=[r.s,r.u||0]
 const last=VIEW?{}:LS.get('quxo-played')||{},G={};let xp=0,n=0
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
 state();if(VIEW)return pub();const me=Q.me(),nm=me&&me.id&&me.name;document.documentElement.lang=LX[L];$('lang').value=LX[L];document.title='QUXO · '+t('title')
 const cover=P.cover||(S.played[0]||'skyline');$('hero').style.backgroundImage=`url(${cov(cover)})`;$('cv').textContent=t('cover')
 const a=by(P.pic||'');const my=nm&&acc&&(acc.wait||acc.pic);$('av').style.backgroundImage=`url(${P.pic==='up'&&my?Q.pic(my):a&&a.on?img(a.g,a.i):'../logo.png'})`;$('av').setAttribute('aria-label',t('pic'))
 const nk=nm&&(acc?acc.nk:me.nk);$('nm').textContent=nk||nm||t('guest');$('wa').hidden=!nk;$('wa').textContent=nm||'';$('nb').hidden=!nm;$('nb').textContent=t(nk?'nuse':'mk');const ti=by(P.title||'');$('tt').textContent=ti&&ti.on?ti.N[L]:t('ttl')
 $('lv').innerHTML=`<div><strong>${esc(t('lv',S.lv))}</strong><span>${esc(t('next',num(S.left)))}</span></div><div class="bar"><i style="width:${S.p*100}%"></i></div>`
 $('st').innerHTML=[[S.played.length,'played'],[S.n+'<small> / '+S.all.length+'</small>','ach'],[S.rk?'#'+S.rk.r:'–','best']].map(([v,k])=>`<div><b>${v}</b><small>${esc(t(k))}</small></div>`).join('')
 $('log').hidden=!!nm&&!info&&!err;const say=(info?`<p class="say" role="status">${esc(info)}</p>`:'')+(err?`<p class="say e" role="alert">${esc(err)}</p>`:'')
 $('log').innerHTML=(nm?'':`<p>${esc(from?t('from',from.slice(0,4).toUpperCase()):t('why'))}</p><button class="b" id="li">${esc(t('logw'))}</button>`)+say;if($('li'))$('li').onclick=login
 $('of').hidden=!nm;$('of').textContent=t('out');$('sh').hidden=!nm;$('sh').textContent=t('share');$('fd').hidden=false;$('fd').textContent=GX.feed[L];$('nt').textContent=t('note')
 const k=S.played[0]||'skyline',r=(recs||[]).filter(x=>x.b.startsWith(k+'.')&&x.r).sort((a,b)=>a.r-b.r)[0],B=game(k)[3].find(b=>S.R[k+'.'+b[0]])
 $('keep').innerHTML=`<h2>${esc(t(S.played.length?'keep':'start'))}</h2><a href="../${k}/"><div class="p" style="background-image:url(${cov(k)})"></div><div class="c"><div><h3>${esc(game(k)[1])}</h3><p>${B?esc(`${B[1][L]}: ${show(B[2],S.R[k+'.'+B[0]][0])}`)+(r?' · '+esc(t('rank',r.r)):''):esc(S.played.length?'':t('startn'))}</p></div><span class="b">${esc(t(S.played.length?'go':'play'))}</span></div></a>`+(S.played.length&&QXCard.has(k)?`<button class="b alt" id="qs" data-c="${k}">${esc(QXCard.label())}</button>`:'')
 lists('mine')
 const m=IDS.filter(g=>!S.G[g].played&&!(g===k));$('msec').hidden=!m.length;$('hm').textContent=t('more');$('more').innerHTML=m.map(g=>`<a href="../${g}/"><u style="background-image:url(${cov(g)})"></u>${esc(game(g)[1])}</a>`).join('')
 $('fr').hidden=!fresh.length;$('fr').textContent='🎉 '+t('fresh',fresh.length)
}
// badge wall and the list of games, for my own page and for another player's
// weekly badges: the ones of this browser and, after login, of the wallet
let WK=[];function weekly(){$('wh').textContent=QXWeek.title();const won=[...new Set([...(VIEW?[]:Q.week().won),...WK])].sort((a,b)=>b-a);$('ws').innerHTML=QXWeek.shelf(won,!VIEW);$('weekly').hidden=VIEW&&!won.length;$('wk').hidden=!!VIEW}
function lists(head){
 weekly()
 const pins=(P.pins||[]).map(by).filter(x=>x&&x.on),on=S.all.filter(x=>x.on&&!pins.includes(x)).sort((a,b)=>b.t-a.t),off=S.all.filter(x=>!x.on).sort((a,b)=>S.G[b.g].played-S.G[a.g].played||a.t-b.t||b.v/b.m-a.v/a.m||a.i-b.i)
 const had=pins.length+on.length,list=[...pins,...on].slice(0,VIEW||had>=8?8:6);$('hs').textContent=t(VIEW?'ach':'show');$('bd').innerHTML=(VIEW?list:[...list,...off]).slice(0,8).map(x=>`<button class="t${x.t} ${x.on?'':'off'} ${fresh.includes(x.id)?'new':''}" data-a="${x.id}">${hex(x)}${esc(x.N[L])}</button>`).join('')
 const open=new Set([...document.querySelectorAll('#gm details[open]')].map(d=>d.dataset.g));$('gsec').hidden=!S.played.length;$('hg').textContent=t(head)
 $('gm').innerHTML=S.played.map(g=>`<details data-g="${g}"${open.has(g)?' open':''}><summary><u style="background-image:url(${cov(g)})"></u><span><b>${esc(game(g)[1])}</b><span class="bar" style="display:block"><i style="width:${S.G[g].got*20}%"></i></span></span><em>${S.G[g].got} / 5</em></summary><ul>${S.G[g].a.map(x=>`<li><button class="t${x.t} ${x.on?'on':'off'}" data-a="${x.id}">${hex(x)}<span><b>${esc(x.N[L])}</b><small>${esc(desc(x))}</small></span><em>${esc(prog(x))}</em></button></li>`).join('')}${!VIEW&&QXCard.has(g)?`<li><button class="cd" data-c="${g}">${esc(QXCard.label())}</button></li>`:''}</ul></details>`).join('')
}
function pub(){
 document.documentElement.lang=LX[L];$('lang').value=LX[L];const w=WHO,nk=w&&(w.nk||w.name);document.title=nk?nk+' · QUXO':'QUXO'
 const ti=by(P.title||''),tn=ti&&ti.on?ti.N[L]:'',pb=by(P.pic||'');for(const i of['nb','log','msec','of','fr'])$(i).hidden=true;$('cv').textContent=t('title');$('cv').className='chip mine';$('av').disabled=true;$('tt').hidden=!tn;$('tt').textContent=tn;$('tt').disabled=true
 $('hero').style.backgroundImage=`url(${cov(P.cover||S.played[0]||'skyline')})`;$('av').style.backgroundImage=`url(${pb&&pb.on?img(pb.g,pb.i):w&&w.pic?Q.pic(w.pic):'../logo.png'})`
 $('nm').textContent=w===0?t('gone'):nk||'…';$('wa').hidden=!w;$('wa').textContent=w?[w.nk&&w.name,UI.since[L].replace('{0}',new Date(w.at).toLocaleDateString(LX[L],{year:'numeric',month:'short'}))].filter(Boolean).join(' · '):''
 $('sh').hidden=!w;$('sh').textContent=t('share2');{const m=Q.me(),self=m&&m.id===VIEW;$('fo').hidden=!w||self;$('fo').className='b'+(FOL?' alt':'');$('fo').textContent=GX[FOL?'foll':'follow'][L];$('fn').textContent=w&&w.fl?GX.fers[L].replace('{0}',num(w.fl)):''}$('cols').hidden=!w;$('nt').textContent=w?t('pubn'):'';if(!w)return
 $('lv').innerHTML=`<div><strong>${esc(t('lv',S.lv))}</strong></div><div class="bar"><i style="width:${S.p*100}%"></i></div>`
 $('st').innerHTML=[[S.played.length,'played'],[S.n+'<small> / '+S.all.length+'</small>','ach'],[S.rk?'#'+S.rk.r:'–','best']].map(([v,k])=>`<div><b>${v}</b><small>${esc(t(k))}</small></div>`).join('')
 const top=recs.filter(r=>r.r&&find(r.b)).sort((a,b)=>a.r-b.r||b.of-a.of).filter((r,i,l)=>l.findIndex(x=>x.b.split('.')[0]===r.b.split('.')[0])===i).slice(0,5);$('keep').innerHTML=`<h2>${esc(t('bestr'))}</h2>`+(top.length?`<ul class="tp">${top.map(r=>{const[g,b]=r.b.split('.'),B=board(g,b);return`<li><a href="../games/?g=${g}"><u style="background-image:url(${cov(g)})"></u><span><b>${esc(game(g)[1])}</b><small>${esc(B[1][L]+': '+show(B[2],r.s))}</small></span><em>#${r.r}</em></a></li>`}).join('')}</ul>`:`<p class="no">${esc(t('norec'))}</p>`)
 lists('played');$('hs').parentNode.hidden=!S.n
}
// achievements that were not there the last time this page was open
function news(){state();const on=S.all.filter(x=>x.on).map(x=>x.id),seen=P.seen||[];nw=on.filter(x=>!seen.includes(x));if(nw.length){fresh=[...new Set([...fresh,...nw])];P.seen=[...new Set([...seen,...on])];save()}}
const dlg=h=>{$('dg').innerHTML=h+`<button class="b alt" data-x>${esc(UI.close[L])}</button>`;if(!$('dg').open)$('dg').showModal();$('dg').scrollTop=0}
const pick=(sel,f)=>$('dg').querySelectorAll(sel).forEach(b=>b.onclick=()=>{f(b.dataset.v);put();$('dg').close();paint()})
$('dg').onclick=e=>{if(e.target===$('dg')||e.target.closest('[data-x]'))$('dg').close()}
$('cv').onclick=()=>{if(VIEW)return location.href='./'+(new URLSearchParams(location.search).get('lang')?'?lang='+LX[L]:'');const c=['ny','mia','veg'].filter(()=>S.G.skyline.played),l=[...new Set(['skyline',...c,...S.played])],cur=P.cover||S.played[0]||'skyline';dlg(`<h2>${esc(t('cover'))}</h2><div class="pk c">${l.map(x=>`<button data-v="${x}" aria-pressed="${x===cur}" aria-label="${esc(game(x)?game(x)[1]:'SKYLINE '+x)}" style="background-image:url(${cov(x)})"></button>`).join('')}</div>`);pick('.pk button',v=>P.cover=v)}
// ---- picture: badges, or the player's own photo (seen by others after approval) ----
$('av').onclick=()=>{const l=S.all.filter(x=>x.on),me=(Q.me()||{}).id,my=acc&&(acc.wait||acc.pic)
 dlg(`<h2>${esc(t('pic'))}</h2>${acc&&acc.ban?`<p>${esc(t('e_ban'))}</p>`:`<p>${esc(t('uprule'))}</p>${me?`<label class="b" id="ul">${esc(t('up'))}<input type="file" id="fi" accept="image/jpeg,image/png,image/webp"></label>`:`<button class="b" id="ul">${esc(t('logw'))}</button>`}`}${acc&&acc.wait?`<p class="say">${esc(t('wait'))}</p>`:acc&&acc.no?`<p class="say e">${esc(t('refu'))}</p>`:''}<p class="say e" id="pe" role="alert"></p>
 <h3>${esc(t('badges'))}</h3><p>${esc(t('picn'))}</p><div class="pk">${my?`<button data-v="up" aria-pressed="${P.pic==='up'}" aria-label="${esc(t('up'))}" style="background-image:url(${esc(Q.pic(my))})"></button>`:''}<button data-v="" aria-pressed="${!P.pic}" aria-label="QUXO" style="background-image:url(../logo.png)"></button>${l.map(x=>`<button data-v="${x.id}" aria-pressed="${P.pic===x.id}" aria-label="${esc(x.N[L])}" style="background-image:url(${img(x.g,x.i)})"></button>`).join('')}</div>${my?`<button class="b alt" id="pd">${esc(t('pdel'))}</button>`:''}`)
 pick('.pk button',v=>P.pic=v);if(!me&&$('ul'))$('ul').onclick=login
 if($('fi'))$('fi').onchange=e=>{const f=e.target.files[0];if(f)crop(f)}
 if($('pd'))$('pd').onclick=async()=>{try{acc=await Q.call('picdel',{key:Q.me().key});if(P.pic==='up'){P.pic='';put()}$('dg').close();paint()}catch(x){$('pe').textContent=say(x)}}}
const say=x=>TX['e_'+x.message]?t('e_'+x.message,(Q.me()||{}).name):UI.fail[L]
function crop(f){
 const u=URL.createObjectURL(f),im=new Image();im.onerror=()=>{URL.revokeObjectURL(u);$('pe').textContent=t('e_pic')}
 im.onload=()=>{const W=256,w=im.naturalWidth,h=im.naturalHeight,b=W/Math.min(w,h);let z=1,x=0,y=0,d=null;if(!w||!h)return im.onerror()
  dlg(`<h2>${esc(t('crop'))}</h2><canvas id="cr" width="${W}" height="${W}"></canvas><label class="zo">${esc(t('zoom'))}<input type="range" id="zr" min="1" max="4" step="0.01" value="1"></label><p class="say e" id="pe" role="alert"></p><button class="b" id="us">${esc(t('save'))}</button>`)
  const c=$('cr'),g=c.getContext('2d'),draw=()=>{const s=b*z,mx=(w*s-W)/2,my=(h*s-W)/2;x=Math.max(-mx,Math.min(mx,x));y=Math.max(-my,Math.min(my,y));g.fillStyle='#000';g.fillRect(0,0,W,W);g.imageSmoothingQuality='high';g.drawImage(im,(W-w*s)/2+x,(W-h*s)/2+y,w*s,h*s)};draw()
  $('zr').oninput=e=>{const n=+e.target.value;x*=n/z;y*=n/z;z=n;draw()}
  c.onpointerdown=e=>{d=[e.clientX-x*c.clientWidth/W,e.clientY-y*c.clientWidth/W];try{c.setPointerCapture(e.pointerId)}catch{}};c.onpointermove=e=>{if(d){x=(e.clientX-d[0])*W/c.clientWidth;y=(e.clientY-d[1])*W/c.clientWidth;draw()}};c.onpointerup=c.onpointercancel=()=>d=null
  $('us').onclick=async()=>{const B=$('us');B.disabled=true;let q=.88,s;do{s=c.toDataURL('image/jpeg',q).split(',')[1];q-=.1}while(s.length>58000&&q>.3)
   try{acc=await Q.call('pic',{key:Q.me().key,data:s});P.pic='up';put();URL.revokeObjectURL(u);$('dg').close();paint()}catch(x){$('pe').textContent=say(x);B.disabled=false}}}
 im.src=u
}
// ---- nickname: first one free, then 1,000 · 2,000 · 3,000 QUXO… paid from the wallet that is logged in ----
$('nb').onclick=()=>nick()
async function nick(){
 const me=Q.me();if(!me||!me.id)return login()
 try{acc=await Q.call('prof',{key:me.key})}catch{}if(!acc){err=UI.fail[L];return paint()}
 if(acc.ban)return dlg(`<h2>${esc(t('nick'))}</h2><p>${esc(t('e_ban'))}</p>`)
 const cost=acc.free||acc.ticket?0:acc.price
 dlg(`<h2>${esc(t('nick'))}</h2><p>${esc(t('nickn'))}</p><input id="ni" type="text" maxlength="24" autocomplete="off" spellcheck="false" aria-label="${esc(t('nick'))}" value="${esc(acc.nk||'')}"><p class="say" id="ne" role="alert"></p><p>${esc(acc.free?t('nfree'):acc.ticket?t('ntick'):t('npaid',num(cost),num(cost+1000)))}</p><button class="b" id="ns">${esc(acc.free?t('nset'):acc.ticket?t('nuse'):t('npay',num(cost)))}</button><div id="ap"></div>`)
 const E=(m,bad)=>{const e=$('ne');if(e){e.textContent=m;e.className='say'+(bad?' e':'')}},B=$('ns');$('ni').onkeydown=e=>{if(e.key==='Enter')B.click()}
 B.onclick=async()=>{if(busy)return;busy=1;B.disabled=true;const name=$('ni').value,key=me.key;E('')
  try{await Q.call('nick',{key,name,check:true});if(cost)await pay(cost,E);acc=await Q.call('nick',{key,name});await Q.check().catch(()=>{});$('dg').close();paint()}
  catch(x){if(x.message==='nowal'){E('');if(phone){$('ap').innerHTML=`<p class="say">${esc(t('p_app'))}</p>`+['p','s',...(/Android/i.test(navigator.userAgent)?['t']:[]),'m'].map(k=>`<a class="b alt" href="${QXKeep.app(k,location.origin+location.pathname+'?lang='+LX[L]+'#nickname')}">${esc(t('p_open',WN[k]))}</a>`).join('')}else E(UI.nowal[L].replace('{0}','Phantom / Solflare / Trust Wallet / MetaMask'),1)}else E(say(x),1)}
  busy=0;B.disabled=false}
}
const SAPI=window.ME_SHOP||'https://app.quxo.me/api/shop/'
async function shop(p,b){const r=await fetch(SAPI+p,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}),d=await r.json().catch(()=>({}));if(!r.ok||d.error)throw Error(d.error||'fail');return d}
async function pay(max,E){
 const me=Q.me(),ws=wallets();let p=ws[(()=>{try{return localStorage.getItem('quxo-wallet')}catch{}})()]||ws.p||ws.s||(ws.t&&!ws.t.wc?ws.t:null)||ws.m;if(!p)throw Error('nowal')
 let w;try{const c=await p.connect();w=String(c&&c.publicKey||p.publicKey||'')}catch{throw Error('cancel')}
 if(w.slice(0,5)+'…'+w.slice(-5)!==me.name)throw Error('other')
 const[lib,o]=await Promise.all([import(window.ME_PAY||'../pay.js'),shop('order',{wallet:w,item:'a_nick',pay:'quxo'})]);if(o.price!==max)throw Error('order')
 E(t('p_sign'));const tx=lib.parse(o.tx);let s;try{s=await p.signTransaction(tx)||tx}catch{throw Error('cancel')}
 E(t('p_conf'));try{await shop('submit',{id:o.id,tx:lib.encode(s)})}catch(e){if(['rejected','tx','order','closed','pending'].includes(e.message))throw e}
 for(let i=0;i<30;i++){await new Promise(r=>setTimeout(r,window.ME_SHOP?60:2000));const r=await shop('status',{id:o.id}).catch(()=>({}));if(r.status==='paid')return;if(r.status==='failed')throw Error('fail')}
 throw Error('late')
}
$('tt').onclick=()=>{const l=S.all.filter(x=>x.on).sort((a,b)=>b.t-a.t);dlg(`<h2>${esc(t('ttl'))}</h2><p>${esc(t('ttln'))}</p><div class="li"><button data-v="" aria-pressed="${!P.title}">${esc(t('none'))}</button>${l.map(x=>`<button data-v="${x.id}" aria-pressed="${P.title===x.id}">${esc(x.N[L])}</button>`).join('')}</div>`);pick('.li button',v=>P.title=v)}
document.querySelector('main').addEventListener('click',e=>{const c=e.target.closest('[data-c]');if(c)return QXCard.open(c.dataset.c);const b=e.target.closest('[data-a]');if(!b)return;const x=by(b.dataset.a),pinned=(P.pins||[]).includes(x.id)
 dlg(`<div class="one t${x.t} ${x.on?'':'off'}">${hex(x)}<h2>${esc(x.N[L])}</h2><p>${esc(game(x.g)[1])}</p><p>${esc(desc(x))}</p><p${VIEW&&!x.on?' hidden':''}><b style="color:${x.on?'#ffc93c':'#eef3ff'}">${esc(x.on?`${t('got')} · ${prog(x)}`:prog(x))}</b></p></div>${VIEW?'':x.on?`<button class="b" id="pn">${esc(t(pinned?'unpin':'pin'))}</button>`:`<a class="b" href="../${x.g}/">${esc(t('play'))}</a>`}`)
 if($('pn'))$('pn').onclick=()=>{P.pins=(P.pins||[]).filter(i=>i!==x.id);if(!pinned)P.pins=[x.id,...P.pins].slice(0,8);put();$('dg').close();paint()}})
$('fo').onclick=async()=>{const m=Q.me();if(!m||!m.id)return location.href='./#login';$('fo').disabled=true;try{const r=await Q.call('follow',{key:m.key,id:VIEW,on:!FOL});FOL=r.on;WHO.fl=r.fl;paint()}catch{$('fo').textContent=UI.fail[L]}$('fo').disabled=false}
$('sh').onclick=async()=>{const u=location.origin+location.pathname+'?id='+(VIEW||Q.me().id),d={title:$('nm').textContent+' · QUXO Arcade',url:u};try{if(phone&&navigator.share)return await navigator.share(d);await navigator.clipboard.writeText(u);$('sh').textContent=t('copied');setTimeout(()=>$('sh').textContent=t(VIEW?'share2':'share'),2000)}catch(e){if(e.name!=='AbortError')prompt('',u)}}
$('lang').onchange=e=>{L=LX.indexOf(e.target.value);try{localStorage.setItem('quxo-lang',LX[L])}catch{}paint()}
// log in: one free signature links this browser to the wallet (same account as the rankings)
const WN={p:'Phantom',s:'Solflare',t:'Trust Wallet',m:'MetaMask'},WI={p:'phantom',s:'solflare',t:'trust',m:'metamask'},phone=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)
const wallets=()=>window.RANK_WALLETS||{p:window.phantom&&phantom.solana&&phantom.solana.isPhantom?phantom.solana:null,s:window.solflare&&solflare.isSolflare?solflare:null,t:window.QXKeep&&QXKeep.trust&&QXKeep.trust(),m:window.QXKeep&&QXKeep.meta&&QXKeep.meta()}
let from=(m=>m?m[1]:'')(/[?&]link=([0-9a-f]{64})/.exec(location.search))
function login(){dlg(`<h2>${esc(t('logw'))}</h2><p>${esc(t('safe'))}</p>${['p','s','t','m'].map(k=>`<button class="b" data-w="${k}"><img src="../wallets/${WI[k]}.svg" alt="">${WN[k]}</button>`).join('')}`);$('dg').querySelectorAll('[data-w]').forEach(b=>b.onclick=()=>{$('dg').close();connect(b.dataset.w)})}
async function connect(k){
 if(busy)return;err=info='';const w=wallets()[k]
 if(!w){if(!phone){err=UI.nowal[L].replace('{0}',WN[k]);return paint()}
  if(err=QXKeep.ios(k))return paint()
  const h=await Q.hash(),u=location.origin+location.pathname+'?link='+h+'&lang='+LX[L];info=t('opened',h.slice(0,4).toUpperCase());paint();poll=150
  location.href=QXKeep.app(k,u);return}
 busy=1;info=t('signm');paint()
 try{const c=await w.connect(),a=String(c&&c.publicKey||w.publicKey||'');if(!a)throw Error('cancel')
  await Q.link(a,async m=>{try{const x=await w.signMessage(m,'utf8');return x.signature||x}catch{throw Error('cancel')}},from)
  if(!window.ME_DEMO&&window.QXKeep)QXKeep.save(k);info=from?t('done'):'';if(from){from='';try{history.replaceState(null,'',location.pathname)}catch{}}await up(true)
 }catch(x){info='';err=x.message==='cancel'||x.code===4001?t('cancel'):x.message==='many'?UI.many[L]:UI.fail[L]}
 busy=0;paint()
}
const back=async()=>{if(VIEW||document.hidden||busy||poll<1||(Q.me()||{}).id)return;poll--;try{if(await Q.check()){poll=0;info='';await up(true);paint()}}catch{}}
setInterval(back,3000);document.addEventListener('visibilitychange',back)
$('of').onclick=()=>{dlg(`<h2>${esc(t('out'))}</h2><p>${esc(t('outn'))}</p><button class="b" id="yo">${esc(t('out'))}</button>`);$('yo').onclick=async()=>{$('dg').close();try{await Q.unlink();recs=acc=null;WK=[]}catch{err=UI.fail[L]}paint()}}
async function up(all){try{const d=await Q.sync(all);if(d)recs=d.recs}catch{}const m=Q.me();if(m&&m.id){try{acc=await Q.call('prof',{key:m.key});same()}catch{}try{await Q.weekSave()}catch{}try{WK=(await Q.call('player?id='+m.id)).wk||[]}catch{}}else WK=[];news()}
if(window.ME_DEMO){$('dm').hidden=false;const D=ME_DEMO,bar=()=>{$('dm').innerHTML=`${esc(t('dm'))} <button data-d="0" aria-pressed="${!D.empty}">${esc(t('d1'))}</button><button data-d="1" aria-pressed="${D.empty}">${esc(t('d2'))}</button>`;$('dm').querySelectorAll('button').forEach(b=>b.onclick=()=>{D.reset(b.dataset.d==='1');P=LS.get('quxo-profile')||{};recs=acc=null;info=err='';news();paint();bar();up(true).then(paint)})};bar();$('lang').addEventListener('change',bar)}
if(!VIEW)QXWeek.mount($('wk'),{root:'../',then:()=>paint()});if(VIEW){paint();(async()=>{try{const d=await Q.call('player?id='+VIEW);WHO=d;recs=d.recs;WK=d.wk||[];if(d.look)wear(d.look)}catch{WHO=0}paint();const m=Q.me();if(WHO&&m&&m.id&&m.id!==VIEW)try{FOL=(await Q.call('home',{key:m.key})).fol.some(x=>x.id===VIEW);paint()}catch{}})()}else{news();paint();if(location.hash==='#login'&&!(Q.me()||{}).id||from)login();(async()=>{try{await Q.check()}catch{}await up(true);paint();if(location.hash==='#nickname')nick()})()}
}

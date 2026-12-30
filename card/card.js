// Share card: draws a player's best record of one game as a 1600x900 picture and hands it to the share sheet, X or Telegram.
// Everything happens in this browser. The wallet address is never drawn. NEON ROYALE (19+) has no card.
window.QXCard=(()=>{
 const T={
 btn:['Share my record','내 기록 자랑하기','記録をシェア','分享我的纪录','Compartir mi récord','Partager mon record'],
 pick:['Choose a record','자랑할 기록 고르기','シェアする記録を選ぶ','选择要分享的纪录','Elige un récord','Choisir un record'],
 none:['Play this game first, then share your record.','먼저 이 게임을 한 판 하면 기록을 자랑할 수 있어요.','まずこのゲームで遊ぶと、記録をシェアできます。','先玩一局，即可分享纪录。','Juega primero y podrás compartir tu récord.','Jouez d’abord, puis partagez votre record.'],
 send:['Share','공유하기','シェア','分享','Compartir','Partager'],save:['Save image','그림 저장','画像を保存','保存图片','Guardar imagen','Enregistrer l’image'],
 how:['Save the image, then add it to your post.','그림을 저장한 다음 글에 붙여 주세요.','画像を保存してから投稿に添付してください。','请先保存图片，再添加到您的帖子中。','Guarda la imagen y añádela a tu publicación.','Enregistrez l’image, puis ajoutez-la à votre message.'],
 long:['You can also press and hold the picture to save it.','그림을 길게 눌러 저장할 수도 있어요.','画像を長押しして保存することもできます。','也可以长按图片保存。','También puedes mantener pulsada la imagen para guardarla.','Vous pouvez aussi appuyer longuement sur l’image.'],
 lap:['Best lap · {0}','최고 기록 · {0}','ベストラップ · {0}','最快圈速 · {0}','Mejor vuelta · {0}','Meilleur tour · {0}'],
 beat:['Can you beat me?','나를 이길 수 있어?','私に勝てる？','你能超过我吗？','¿Me superas?','Tu peux me battre ?'],
 text:['My record in {0}: {1}. Can you beat it?','{0} 내 기록은 {1}! 이길 수 있어?','{0}の記録は{1}！超えられる？','我在 {0} 的纪录：{1}。你能超过吗？','Mi récord en {0}: {1}. ¿Lo superas?','Mon record sur {0} : {1}. Tu fais mieux ?'],
 player:['QUXO player','QUXO 플레이어','QUXOプレイヤー','QUXO 玩家','Jugador de QUXO','Joueur QUXO'],
 fail:['Could not make the picture. Please try again.','그림을 만들지 못했어요. 다시 시도해 주세요.','画像を作成できませんでした。もう一度お試しください。','无法生成图片，请重试。','No se pudo crear la imagen. Inténtalo de nuevo.','Impossible de créer l’image. Réessayez.']}
 const COL={river:'#ffd98a',skyline:'#ffd46b',atlas:'#ffc06a',burnline:'#ff6f5a',breathe:'#9be8b4',frontline:'#a9d2ff',empire:'#ffcf7d',rooftop:'#ffd24a',outlaws:'#d79bff',defense:'#ffb066',realms:'#c9a2ff',pop:'#aef3ff'}
 const BASE=new URL('.',document.currentScript.src).href,ROOT=new URL('..',BASE).href,F='A,"Apple SD Gothic Neo","Noto Sans KR","Malgun Gothic","Hiragino Sans","Noto Sans JP","PingFang SC","Noto Sans SC","Microsoft YaHei",system-ui,sans-serif'
 const get=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}},esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';')
 const lang=()=>Math.max(0,LX.indexOf(document.documentElement.lang)),num=n=>Number(n).toLocaleString('en-US')
 const MS=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc','Ud','Dd','Td','Qad','Qid','Sxd','Spd','Ocd','Nod','Vg'],money=s=>{s=s/1e6+1e-6;const e=Math.min(MS.length-1,Math.floor(s/3)),v=10**(s-e*3);return'$'+(e&&v<9.995?v.toFixed(2).replace(/\.?0+$/,''):e&&v<99.95?v.toFixed(1).replace(/\.0$/,''):Math.floor(v))+MS[e]}
 const show=(u,s,L)=>u==='mo'?money(s):u==='t'?Math.floor(s/60000)+':'+(s%60000/1000).toFixed(2).padStart(5,'0'):u==='a'?V.a[L][s]||String(s):V[u][L].replace('{0}',num(s))
 const has=g=>!!COL[g],Q=()=>window.QXRank
 // records of this browser joined with those of the wallet
 async function data(){
  const R={...Q().read()},m=Q().me(),W={};let acc=null
  if(m&&m.id){const wait=p=>Promise.race([p,new Promise((_,n)=>setTimeout(n,6000))]);await Promise.all([wait(Q().call('player?id='+m.id)).then(d=>{for(const r of d.recs||[])W[r.b]=r}).catch(()=>{}),wait(Q().call('prof',{key:m.key})).then(d=>acc=d).catch(()=>{})])}
  for(const b in W){const r=W[b];if(!R[b]||(Q().ASC(b)?r.s<R[b][0]:r.s>R[b][0]))R[b]=[r.s,r.u||0]}
  const last=get('quxo-played')||{},on=(g,i)=>{const d=ACH[g][i],[v,n]=d.f?d.f(R):[(R[g+'.'+d.b]||[0])[0],d.n];return v>=n};let xp=0
  for(const g in ACH){if(last[g]||Object.keys(R).some(b=>b.startsWith(g+'.')))xp+=20;ACH[g].forEach((d,i)=>{if(on(g,i))xp+=XP[d.t]})}
  let lv=1,c=50;while(xp>=c){xp-=c;lv++;c+=25}
  return{R,W,on,lv,nk:acc?acc.nk:m&&m.nk,pic:acc&&acc.pic}
 }
 const load=async(u,cors)=>{const r=await fetch(u,cors?{mode:'cors',credentials:'omit',cache:'reload'}:{});if(!r.ok)throw 0;return createImageBitmap(await r.blob())}
 async function draw(g,B,D,L){
  const W=1600,H=900,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d'),[id,nm,u]=B,G=GAMES.find(a=>a[0]===g),col=COL[g],s=D.R[g+'.'+id][0]
  try{await Promise.all(['500 30px A','800 40px A'].map(f=>document.fonts.load(f)))}catch{}
  x.drawImage(await load(BASE+g+'.webp?v=1'),0,0,W,H);x.textBaseline='alphabetic'
  const txt=(t,X,Y,size,w,color,max)=>{do{x.font=`${w} ${size}px ${F}`}while(x.measureText(t).width>max&&(size-=2)>18);x.fillStyle=color;x.fillText(t,X,Y);return x.measureText(t).width}
  const round=(im,X,Y,d,ring,rw)=>{x.save();x.beginPath();x.arc(X+d/2,Y+d/2,d/2,0,7);x.fillStyle='#0d1733';x.fill();x.clip();const k=Math.max(d/im.width,d/im.height);x.drawImage(im,X+(d-im.width*k)/2,Y+(d-im.height*k)/2,im.width*k,im.height*k);x.restore();x.beginPath();x.arc(X+d/2,Y+d/2,d/2+rw/2,0,7);x.lineWidth=rw;x.strokeStyle=ring;x.stroke()}
  try{const l=await load(ROOT+'quxo-200.png');x.save();x.beginPath();x.arc(109,91,29,0,7);x.clip();x.drawImage(l,80,62,58,58);x.restore()}catch{}
  txt('QUXO Arcade',154,103,31,800,'#fff',500)
  txt(G[1],80,232,52,800,col,760);txt(u==='t'?T.lap[L].replace('{0}',nm[L]):nm[L],80,284,35,600,'#e3eaff',700)
  x.save();x.shadowColor='#000b';x.shadowBlur=40;x.shadowOffsetY=6;const v=show(u,s,L),m=/^(\D*?)([\d.,:$]+)(\D*)$/.exec(v)
  // a big number with its unit smaller beside it; words alone (an age) fill the line
  if(m&&u!=='mo'&&u!=='t'){const a=m[1].trim(),b=m[3].trim();let n=210,w;const fit=()=>{x.font=`800 ${n*.38}px ${F}`;const wa=a?x.measureText(a).width+20:0,wb=b?x.measureText(b).width+18:0;x.font=`900 ${n}px ${F}`;return[wa,x.measureText(m[2]).width,wb]};do w=fit();while(w[0]+w[1]+w[2]>800&&(n-=6)>60)
   x.fillStyle='#fff';let X=76;x.font=`800 ${n*.38}px ${F}`;if(a){x.fillText(a,X+4,470);X+=w[0]}x.font=`900 ${n}px ${F}`;x.fillText(m[2],X,470);X+=w[1]+18;x.font=`800 ${n*.38}px ${F}`;if(b)x.fillText(b,X,470)}
  else txt(v,74,470,210,900,'#fff',800);x.restore()
  const best=ACH[g].map((d,i)=>[d,i]).filter(a=>D.on(g,a[1])).pop();if(best)try{round(await load(ROOT+`me/b/${g}${best[1]}.webp`),84,524,88,['','#d08a4e','#c9d4e6','#ffc93c'][best[0].t],5);txt(best[0].N[L],194,580,33,700,'#fff',560)}catch{}
  const P=get('quxo-profile')||{},pm=/^([a-z]+)(\d)$/.exec(P.pic||'');let av
  try{if(P.pic==='up'&&D.pic)av=await load(Q().pic(D.pic),1);else if(pm&&ACH[pm[1]]&&D.on(pm[1],+pm[2]))av=await load(ROOT+`me/b/${P.pic}.webp`)}catch{}
  if(!av)try{av=await load(ROOT+'logo.png')}catch{}if(av)round(av,82,718,100,col,5)
  txt(D.nk||T.player[L],206,766,42,800,'#fff',460);const rk=D.W[g+'.'+id];txt(TX.lv[L].replace('{0}',num(D.lv))+(rk&&rk.r&&rk.s===s?' · '+TX.rank[L].replace('{0}',num(rk.r)):''),206,806,27,600,'#cdd8f8',460)
  const a=T.beat[L],b='quxo.me/'+g;x.font=`800 33px ${F}`;const wa=x.measureText(a).width;x.font=`800 25px ${F}`;const wb=x.measureText(b).width,w=Math.max(300,Math.max(wa,wb)+88),X=W-70-w,Y=712,h=112;x.fillStyle='#5dfaf6';x.beginPath();x.roundRect(X,Y,w,h,h/2);x.fill();x.textAlign='center';x.fillStyle='#04121b';x.font=`800 33px ${F}`;x.fillText(a,X+w/2,Y+50);x.font=`800 25px ${F}`;x.fillText(b,X+w/2,Y+86)
  const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.92));if(!blob)throw 0;return{blob,v}
 }
 let css=0
 async function open(g,dg){
  if(!has(g))return;const L=lang(),t=k=>T[k][L],phone=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Mac/.test(navigator.platform)
  if(!css){css=1;document.head.insertAdjacentHTML('beforeend','<style>#qc{border:0;padding:0;background:#0d1530;color:#eef3ff;border-radius:18px;width:min(760px,calc(100vw - 24px));max-height:calc(100dvh - 24px);overflow:auto}#qc::backdrop{background:#02040ccc}#qc .in{padding:18px}#qc h2{margin:0 0 12px;font-size:21px}#qc .fr{aspect-ratio:16/9;background:#060a18;border-radius:12px;overflow:hidden;display:grid;place-items:center;color:#9fb0dc}#qc img{width:100%;display:block}#qc .ch{display:flex;flex-wrap:wrap;gap:8px;margin:14px 0 0}#qc .ch button{min-height:44px;padding:6px 15px;border-radius:22px;background:#1c274b;font-weight:700;font-size:14.5px}#qc .ch [aria-pressed=true]{background:#eef3ff;color:#04121b}#qc .ac{display:flex;flex-wrap:wrap;gap:10px;margin-top:16px}#qc .ac .b{flex:1 1 150px}#qc p{margin:12px 0 0;color:#b9c6ea;font-size:14.5px}</style>')}
  let d=document.getElementById('qc');if(!d){d=document.createElement('dialog');d.id='qc';document.body.append(d)}
  const close=()=>{d.close()},shell=h=>{d.innerHTML=`<div class="in"><h2>${esc(t('btn'))}</h2>${h}<div class="ac"><button class="b alt" data-x>${esc(UI.close[L])}</button></div></div>`;d.querySelector('[data-x]').onclick=close}
  d.onclick=e=>{if(e.target===d)close()};shell(`<div class="fr">${esc(UI.load[L])}</div>`);d.showModal()
  const D=await data(),list=GAMES.find(a=>a[0]===g)[3].filter(b=>D.R[g+'.'+b[0]]);if(!d.open)return;if(!list.length)return shell(`<p>${esc(t('none'))}</p>`)
  let cur=0,turn=0,url=''
  const go=async()=>{const my=++turn,B=list[cur]
   shell(`<div class="fr">${esc(UI.load[L])}</div>${list.length>1?`<div class="ch" role="group" aria-label="${esc(t('pick'))}">${list.map((b,i)=>`<button data-i="${i}" aria-pressed="${i===cur}">${esc(b[1][L])}</button>`).join('')}</div>`:''}`);d.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{cur=+b.dataset.i;go()})
   try{const{blob,v}=await draw(g,B,D,L);if(my!==turn)return;if(url)URL.revokeObjectURL(url);url=URL.createObjectURL(blob);const link='https://quxo.me/'+g+'/',msg=T.text[L].replace('{0}',GAMES.find(a=>a[0]===g)[1]).replace('{1}',v),file=new File([blob],`quxo-${g}.jpg`,{type:'image/jpeg'}),can=phone&&navigator.canShare&&navigator.canShare({files:[file]})
    d.querySelector('.fr').innerHTML=`<img src="${url}" alt="${esc(msg)}">`
    d.querySelector('.ac').innerHTML=(can?`<button class="b" data-s>${esc(t('send'))}</button>`:'')+`<a class="b${can?' alt':''}" href="${url}" download="quxo-${g}.jpg">${esc(t('save'))}</a>`+(can?'':`<a class="b alt" target="_blank" rel="noopener" href="https://x.com/intent/post?${new URLSearchParams({text:msg,url:link})}">X</a><a class="b alt" target="_blank" rel="noopener" href="https://t.me/share/url?${new URLSearchParams({url:link,text:msg})}">Telegram</a>`)+`<button class="b alt" data-x>${esc(UI.close[L])}</button>`
    d.querySelector('.ac').insertAdjacentHTML('afterend',`<p>${esc(t(phone?'long':'how'))}</p>`);d.querySelector('[data-x]').onclick=close
    if(can)d.querySelector('[data-s]').onclick=async()=>{try{await navigator.share({files:[file],text:msg+' '+link})}catch{}}
   }catch(e){if(my===turn)d.querySelector('.fr').textContent=t('fail')}}
  go()
 }
 return{open,has,label:()=>T.btn[lang()]}
})()

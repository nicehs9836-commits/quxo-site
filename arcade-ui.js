// shared by /games/ and /feed/: texts, number formats, players
const UIX=(()=>{
 const LS={get(k){try{return JSON.parse(localStorage.getItem(k))}catch{return null}}};let L=0;try{L=Math.max(0,LX.indexOf(new URLSearchParams(location.search).get('lang')||localStorage.getItem('quxo-lang')||window.DEFLANG||'en'))}catch{}
 const o={get L(){return L},Q:window.QXRank,esc:s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),num:n=>Number(n).toLocaleString('en-US'),$:i=>document.getElementById(i)},{esc,num,$}=o
 o.t=(k,...a)=>GX[k][L].replace(/\{(\d)\}/g,(m,i)=>a[i])
 const MS=['','K','M','B','T','Qa','Qi','Sx','Sp','Oc','No','Dc','Ud','Dd','Td','Qad','Qid','Sxd','Spd','Ocd','Nod','Vg'],money=s=>{s=s/1e6+1e-6;const e=Math.min(MS.length-1,Math.floor(s/3)),v=10**(s-e*3);return'$'+(e&&v<9.995?v.toFixed(2).replace(/\.?0+$/,''):e&&v<99.95?v.toFixed(1).replace(/\.0$/,''):Math.floor(v))+MS[e]}
 o.show=(u,s)=>u==='mo'?money(s):u==='t'?Math.floor(s/60000)+':'+(s%60000/1000).toFixed(2).padStart(5,'0'):u==='a'?V.a[L][s]||s:u==='pc'?(s/100).toFixed(2)+'%':V[u][L].replace('{0}',num(s))
 o.game=g=>GAMES.find(x=>x[0]===g);o.board=(g,b)=>o.game(g)[3].find(x=>x[0]===b);o.cov=g=>`url(../arcade-art/${g}.webp)`
 o.name=p=>p.nk||p.n;o.pic=p=>`<img class="pf" src="${p.pic?esc(o.Q.pic(p.pic)):'../logo.png'}" alt="" loading="lazy">`;o.link=p=>'../me/?id='+ +p.id
 o.stars=n=>'★★★★★'.slice(0,Math.round(n))+'☆☆☆☆☆'.slice(0,5-Math.round(n))
 o.hex=(g,i,off)=>{const x=ACH[g][i];return`<span class="t${x.t} ${off?'off':''}"><span class="h" style="--i:url(../me/b/${g}${i}.webp)"></span></span>`}
 o.ago=t=>{const s=(t-Date.now())/1e3,f=new Intl.RelativeTimeFormat(LX[L],{numeric:'auto'});for(const[u,n]of[['day',86400],['hour',3600],['minute',60]])if(Math.abs(s)>=n)return f.format(Math.round(s/n),u);return o.t('now')}
 o.me=()=>{const m=o.Q.me();return m&&m.id?m:null};o.post=(p,b)=>o.Q.call(p,{key:o.me().key,...b})
 // follow button used on the activity page and on profiles
 o.fbtn=(id,on)=>`<button class="b s ${on?'alt':''}" data-f="${+id}" data-on="${on?1:0}">${esc(o.t(on?'foll':'follow'))}</button>`
 o.follow=async(b,done)=>{if(!o.me()){location.href='../me/#login';return}const on=b.dataset.on!=='1';b.disabled=true;try{const r=await o.post('follow',{id:+b.dataset.f,on});b.dataset.on=on?1:0;b.className='b s '+(on?'alt':'');b.textContent=o.t(on?'foll':'follow');done&&done(on,r)}catch{b.textContent=UI.fail[L]}b.disabled=false}
 o.lang=f=>{const s=$('lang'),go=()=>{document.documentElement.lang=LX[L];s.value=LX[L];f()};s.innerHTML=['English','한국어','日本語','简体中文','Español','Français'].map((n,i)=>`<option value="${LX[i]}">${n}</option>`).join('');s.onchange=()=>{L=LX.indexOf(s.value);try{localStorage.setItem('quxo-lang',LX[L])}catch{}go()};go()}
 return o
})()

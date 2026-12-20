// QUXO Christmas music: public-domain carols, arranged and played live with Web Audio (no recordings).
(()=>{
if(window.__quxoMusic)return;window.__quxoMusic=1;
// 크리스마스까지만: 2026-12-25 23:59:59 UTC 가 지나면 버튼이 나타나지 않는다
if(Date.now()>=Date.UTC(2026,11,26,0,0,0))return;
const N=s=>{const m=/^([A-G])(#|b)?(\d)$/.exec(s),b={C:0,D:2,E:4,F:5,G:7,A:9,B:11}[m[1]]+(m[2]==='#'?1:m[2]==='b'?-1:0);return 12*(+m[3]+1)+b};
const P=str=>str.trim().split(/\s+/).map(t=>{const[n,d]=t.split(':');return[n==='r'?null:N(n),+d]});
const CH={C:['C3','E3','G3'],F:['F3','A3','C4'],G:['G2','B2','D3','F3'],D:['D3','F#3','A3','C4'],Am:['A2','C3','E3']};
const SONGS=[
{t:'Jingle Bells',bpm:150,bells:1,
 m:P(`G4:1 E5:1 D5:1 C5:1 G4:3 G4:.5 G4:.5 G4:1 E5:1 D5:1 C5:1 A4:4 A4:1 F5:1 E5:1 D5:1 B4:4 G5:1 G5:1 F5:1 D5:1 E5:4
 G4:1 E5:1 D5:1 C5:1 G4:4 G4:1 E5:1 D5:1 C5:1 A4:3 A4:1 A4:1 F5:1 E5:1 D5:1 G5:1 G5:1 G5:1 G5:1 A5:1 G5:1 F5:1 D5:1 C5:2 G5:2
 E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4 F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 E5:1 D5:1 D5:1 E5:1 D5:2 G5:2
 E5:1 E5:1 E5:2 E5:1 E5:1 E5:2 E5:1 G5:1 C5:1.5 D5:.5 E5:4 F5:1 F5:1 F5:1.5 F5:.5 F5:1 E5:1 E5:1 E5:.5 E5:.5 G5:1 G5:1 F5:1 D5:1 C5:4`),
 c:'C C C F F G G C C C C F F G G C C C C C F C D G C C C C F C G C',bar:4},
{t:'We Wish You a Merry Christmas',bpm:132,
 m:P(`G4:1 C5:1 C5:.5 D5:.5 C5:.5 B4:.5 A4:1 A4:1 A4:1 D5:1 D5:.5 E5:.5 D5:.5 C5:.5 B4:1 G4:1 G4:1 E5:1 E5:.5 F5:.5 E5:.5 D5:.5 C5:1 A4:1 G4:.5 G4:.5 A4:1 D5:1 B4:1 C5:3
 r:2 G4:1 C5:1 C5:.5 D5:.5 C5:.5 B4:.5 A4:1 A4:1 A4:1 D5:1 D5:.5 E5:.5 D5:.5 C5:.5 B4:1 G4:1 G4:1 E5:1 E5:.5 F5:.5 E5:.5 D5:.5 C5:1 A4:1 G4:.5 G4:.5 A4:1 D5:1 B4:1 C5:3`),
 c:'G C F D G C F G C C C F D G C F G C',bar:3,pick:1},
{t:'Deck the Halls',bpm:120,
 m:P(`G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5:1 B4:1 C5:2
 G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 D5:.5 E5:.5 F5:.5 D5:.5 E5:1.5 D5:.5 C5:1 B4:1 C5:2
 D5:1.5 E5:.5 F5:1 D5:1 E5:1.5 F5:.5 G5:1 D5:1 E5:.5 F#5:.5 G5:1 A5:.5 B5:.5 C6:1 B5:1 A5:1 G5:2
 G5:1.5 F5:.5 E5:1 D5:1 C5:1 D5:1 E5:1 C5:1 A5:.5 A5:.5 A5:.5 A5:.5 G5:1.5 F5:.5 E5:1 D5:1 C5:2`),
 c:'C C G C C C G C G C D G C C F C',bar:4},
{t:'Silent Night',bpm:150,soft:1,
 m:P(`G4:1.5 A4:.5 G4:1 E4:3 G4:1.5 A4:.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3
 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3 A4:2 A4:1 C5:1.5 B4:.5 A4:1 G4:1.5 A4:.5 G4:1 E4:3
 D5:2 D5:1 F5:1.5 D5:.5 B4:1 C5:3 E5:3 C5:1 G4:1 E4:1 G4:1.5 F4:.5 D4:1 C4:6`),
 c:'C C G C F C F C G C G C',bar:6}];
let ctx,master,verb,on=false,idx=0,timer=0,started=false,btn,toast;
const hz=m=>440*Math.pow(2,(m-69)/12);
function setup(){
 ctx=new (window.AudioContext||window.webkitAudioContext)();
 master=ctx.createGain();master.gain.value=.3;master.connect(ctx.destination);
 verb=ctx.createConvolver();const len=ctx.sampleRate*2.2,ir=ctx.createBuffer(2,len,ctx.sampleRate);
 for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/len,3)}
 verb.buffer=ir;const wet=ctx.createGain();wet.gain.value=.28;verb.connect(wet);wet.connect(master);
}
function out(g){g.connect(master);g.connect(verb)}
function bell(t,m,dur,vel){ // music-box / bell tone
 [[1,1,'sine'],[2,.28,'sine'],[3.01,.08,'triangle']].forEach(([r,a,w])=>{
  const o=ctx.createOscillator(),g=ctx.createGain();o.type=w;o.frequency.value=hz(m)*r;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vel*a,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+Math.max(.5,dur*1.6));
  o.connect(g);out(g);o.start(t);o.stop(t+Math.max(.6,dur*1.7))});
}
function pad(t,notes,dur,soft){
 notes.forEach((n,i)=>{const o=ctx.createOscillator(),f=ctx.createBiquadFilter(),g=ctx.createGain();o.type='triangle';o.frequency.value=hz(N(n));
  f.type='lowpass';f.frequency.value=soft?700:900;const v=(i===0?.16:.07)*(soft?.8:1);
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.12);g.gain.setValueAtTime(v,t+dur-.15);g.gain.linearRampToValueAtTime(0,t+dur);
  o.connect(f);f.connect(g);out(g);o.start(t);o.stop(t+dur+.05)});
}
let noise;function sleigh(t){
 if(!noise){noise=ctx.createBuffer(1,ctx.sampleRate*.3,ctx.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
 const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise;f.type='highpass';f.frequency.value=7000;
 g.gain.setValueAtTime(.05,t);g.gain.exponentialRampToValueAtTime(.0001,t+.12);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+.15);
}
function play(){
 const s=SONGS[idx%SONGS.length],b=60/s.bpm;let t=ctx.currentTime+.15,x=t;
 for(const[m,d]of s.m){if(m!==null)bell(x,m,d*b,s.soft?.22:.3);x+=d*b}
 const total=x-t;let y=t+(s.pick||0)*b;
 if(s.pick)pad(t,CH[s.c.split(' ')[0]],s.pick*b,s.soft);
 for(const c of s.c.split(' ').slice(s.pick?1:0)){if(y>=x-.01)break;pad(y,CH[c],Math.min(s.bar*b,x-y),s.soft);y+=s.bar*b}
 if(s.bells)for(let k=0;t+k*b<x;k++)sleigh(t+k*b+(k%2?b/2:0));
 show('♪ '+s.t);idx++;
 timer=setTimeout(()=>{if(on)play();else started=false},(total+2.2)*1000);
}
function show(txt){if(!toast)return;toast.textContent=txt;toast.style.opacity=1;clearTimeout(toast._t);toast._t=setTimeout(()=>toast.style.opacity=0,3500)}
function paint(){btn.textContent=on?'🎵':'🔇';btn.setAttribute('aria-pressed',on);btn.title=on?'Music on':'Music off';btn.classList.toggle('on',on)}
function start(){if(!ctx)setup();if(ctx.state==='suspended')ctx.resume();on=true;if(!started){started=true;play()}paint();try{localStorage.setItem('quxoMusic','1')}catch{}}
function stop(){on=false;if(ctx)ctx.suspend();paint();try{localStorage.setItem('quxoMusic','0')}catch{}}
function ui(){
 const st=document.createElement('style');st.textContent=`#qxMusic{position:fixed;left:14px;bottom:calc(14px + env(safe-area-inset-bottom));z-index:9999;width:48px;height:48px;border-radius:50%;border:1px solid #ffffff40;background:#121a3acc;color:#fff;font-size:22px;cursor:pointer;backdrop-filter:blur(6px);box-shadow:0 6px 18px #0008;display:grid;place-items:center;padding:0}
#qxMusic.on{background:linear-gradient(135deg,#b3121f,#0f6b3a);animation:qxm 2.4s ease-in-out infinite}
#qxMusic.wait{animation:qxw 1.6s ease-in-out infinite}
@keyframes qxm{50%{box-shadow:0 0 0 6px #ffffff18,0 6px 18px #0008}}@keyframes qxw{50%{transform:scale(1.08)}}
#qxToast{position:fixed;left:70px;bottom:calc(24px + env(safe-area-inset-bottom));z-index:9999;padding:6px 12px;border-radius:20px;background:#000b;color:#fff;font:600 13px system-ui,sans-serif;opacity:0;transition:opacity .4s;pointer-events:none}
@media (prefers-reduced-motion:reduce){#qxMusic{animation:none!important}}`;
 document.head.appendChild(st);
 btn=document.createElement('button');btn.id='qxMusic';btn.type='button';btn.setAttribute('aria-label','Christmas music');
 toast=document.createElement('div');toast.id='qxToast';toast.setAttribute('aria-hidden','true');
 document.body.append(btn,toast);paint();
 btn.onclick=e=>{e.stopPropagation();on?stop():start()};
 let want=false;try{want=localStorage.getItem('quxoMusic')==='1'}catch{}
 if(want){btn.classList.add('wait');const go=()=>{btn.classList.remove('wait');if(!on)start();removeEventListener('pointerdown',go,true);removeEventListener('keydown',go,true)};addEventListener('pointerdown',go,true);addEventListener('keydown',go,true)}
 document.addEventListener('visibilitychange',()=>{if(!ctx||!on)return;document.hidden?ctx.suspend():ctx.resume()});
}
document.readyState==='loading'?document.addEventListener('DOMContentLoaded',ui):ui();
})();

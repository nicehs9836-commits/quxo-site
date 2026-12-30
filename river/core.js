// 1200 YEARS: city simulation, no drawing here.
// The player lays streets, paints zones and places public buildings. People build the rest.
const N=64,END=3000,ERAS=[1800,1900,2000,2100,2200,2500,3000],CI=30,CJ=24,RJ=8;
const D={
// what people build: z zone, a..b the years it is in fashion
cottage:{n:1,z:1,home:6,a:1800,b:1885},town:{n:1,z:1,home:12,a:1818,b:1925},row:{n:1,z:1,home:20,a:1888,b:1990},house:{n:1,z:1,home:12,a:1948,b:2110},eco:{n:1,z:1,home:18,a:2085,b:2240},hover:{n:1,z:1,home:34,a:2200,b:9999},
apart:{n:2,z:1,home:90,a:1892,b:1985},condo:{n:2,z:1,home:190,a:1958,b:2115},terr:{n:2,z:1,home:300,a:2090,b:2240},crys:{n:2,z:1,home:640,a:2200,b:9999},
smith:{n:1,z:2,job:5,a:1800,b:1905},shop:{n:1,z:2,job:8,a:1880,b:9999},market:{n:2,z:2,job:14,a:1800,b:1895},inn:{n:2,z:2,job:14,a:1805,b:1910},dept:{n:2,z:2,job:75,a:1890,b:1985},super:{n:2,z:2,job:45,a:1955,b:2095},hotel:{n:2,z:2,job:70,a:1965,b:2130},office:{n:2,z:2,job:150,a:1960,b:2125},mall:{n:2,z:2,job:95,a:1982,b:2130},spire:{n:2,z:2,job:260,a:2090,b:2330},ring:{n:2,z:2,job:520,a:2250,b:9999},
field:{n:1,z:3,job:3,a:1800,b:1905,flat:1},logs:{n:1,z:3,job:5,a:1870,b:9999},farm:{n:2,z:3,job:12,a:1800,b:1900},saw:{n:2,z:3,job:12,a:1800,b:1895},ware:{n:2,z:3,job:14,a:1808,b:1900},mill:{n:1,z:3,job:5,a:1800,b:1890},fact:{n:2,z:3,job:80,a:1872,b:1975,smog:3},plant:{n:2,z:3,job:90,a:1955,b:2110,smog:1},robo:{n:2,z:3,job:120,a:2085,b:9999},vfarm:{n:2,z:3,job:90,a:2095,b:9999},
// what the city builds: c cost, g group, r reach
well:{n:1,c:30,g:'water',cap:45,y:1800,x:1935},wtow:{n:1,c:1500,g:'water',cap:1500,y:1890},
power:{n:2,c:3600,g:'power',cap:3200,y:1890,x:2110,smog:4,job:14},fusion:{n:2,c:66000,g:'power',cap:22000,y:2100,job:20},etree:{n:2,c:320000,g:'power',cap:90000,y:2230,job:10},
school:{n:2,c:210,g:'edu',r:9,y:1800,job:4,x:2100},lib:{n:2,c:2800,g:'edu',r:12,y:1895,job:6,x:2100},univ:{n:2,c:14000,g:'edu',r:16,y:1955,job:30},mlib:{n:2,c:9000,g:'edu',r:14,y:1998,job:12},light:{n:2,c:520000,g:'edu',r:99,y:2420,one:1,job:40},
hosp:{n:2,c:3400,g:'heal',r:12,y:1888,job:20,x:2060},gh:{n:2,c:16000,g:'heal',r:18,y:1985,job:50},med:{n:2,c:52000,g:'heal',r:28,y:2103,job:40},
fire:{n:2,c:2300,g:'safe',r:12,y:1895,job:10,x:2060},resc:{n:2,c:8500,g:'safe',r:19,y:1990,job:14},wthr:{n:2,c:260000,g:'safe',r:99,y:2210,one:1,job:20},
park:{n:1,c:22,g:'park',r:5,y:1800},sgard:{n:2,c:240000,g:'park',r:14,y:2300},
church:{n:2,c:300,g:'fun',r:12,y:1800,one:1},theat:{n:2,c:4800,g:'fun',r:14,y:1902,job:14},arena:{n:2,c:19000,g:'fun',r:20,y:1972,job:20},dome:{n:2,c:50000,g:'fun',r:24,y:2106,job:20},orb:{n:2,c:420000,g:'fun',r:30,y:2360,job:40},
station:{n:2,c:5200,g:'mark',y:1890,one:1,job:20},hall:{n:2,c:6400,g:'mark',y:1900,one:1,job:20},muse:{n:2,c:44000,g:'mark',y:2095,one:1,job:20},port:{n:2,c:72000,g:'mark',y:2108,one:1,job:60},forum:{n:2,c:60000,g:'mark',y:2110,one:1,job:20},obs:{n:2,c:58000,g:'mark',y:2112,one:1,job:20},lift:{n:2,c:12000000,g:'mark',y:2500,one:1,job:200},gate:{n:2,c:30000000,g:'mark',y:2600,one:1,job:160},shell:{n:2,c:20000000,g:'mark',y:2700,one:1,job:40},monu:{n:2,c:40000000,g:'mark',y:2900,one:1}};
const ZT=[0,1,2,3].map(z=>[1,2].map(n=>Object.keys(D).filter(k=>D[k].z===z&&D[k].n===n))),PUB=Object.keys(D).filter(k=>D[k].g);
const SUR=[['Ashford','애시퍼드'],['Bellamy','벨라미'],['Carver','카버'],['Dunmore','던모어'],['Elwood','엘우드'],['Fenwick','펜윅'],['Garrow','개로'],['Hollis','홀리스'],['Kestrel','케스트럴'],['Larkin','라킨']];
const GIV=[['Anna','애나'],['Thomas','토머스'],['Clara','클라라'],['Edwin','에드윈'],['Ruth','루스'],['Samuel','새뮤얼'],['Ida','아이다'],['Walter','월터'],['Nora','노라'],['George','조지'],['Alice','앨리스'],['Henry','헨리'],['Mabel','메이블'],['Arthur','아서'],['Lucy','루시'],['Frank','프랭크'],['Edith','이디스'],['Hugh','휴'],['Rose','로즈'],['Peter','피터']];

let S=null;const FS=()=>(S.t0||1800)+20;let rnd=Math.random;const HOOK={era(){},built(){},news(){},slow(){},end(){},done(){}};
const RIVS=RIV.map(a=>new Set(a)),wet=(i,j)=>i>=0&&i<N&&RIVS[i].has(j),key=(i,j)=>i*N+j,inn=(i,j)=>i>=0&&j>=0&&i<N&&j<N;
const lerp=(t,A)=>{if(t<=A[0][0])return A[0][1];for(let k=1;k<A.length;k++)if(t<A[k][0]){const[a,b]=A[k-1],[c,d]=A[k];return b+(d-b)*(t-a)/(c-a)}return A[A.length-1][1]};
const infl=()=>lerp(S.t,[[1800,1],[1880,2.2],[1900,6],[2000,22],[2100,60],[2200,170],[3000,260]]);
let OCC=new Map(),ROAD=new Set(),TREE=new Map(),ACC=new Uint8Array(N*N);const railOk=true;
function seedTrees(){const r=(a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296})(77),T=[];
 for(let i=0;i<N;i++)for(let j=0;j<N;j++){const e=Math.min(i,j,N-1-i,N-1-j),c=Math.hypot(i-CI,j-CJ),g=Math.sin(i*.42+1)*Math.cos(j*.37)+Math.sin((i+j)*.25),q=r(),z=r(),o=r(),v=r();
  if(wet(i,j)||j===RJ)continue;let p=e<2?.6:e<5?.3:.05;if(g>.85)p+=.45;if(c<9)p*=.12;if(q<p)T.push([i,j,z<.3?'p':'t',o,v,.82+r()*.5])}return T}
const BASE=seedTrees(),NB=[[1,0],[-1,0],[0,1],[0,-1]],SQ=[[0,0],[1,0],[0,1],[1,1]],CO4=[[0,0],[-1,0],[0,-1],[-1,-1]],shuf=a=>a.map(x=>[rnd(),x]).sort((p,q)=>p[0]-q[0]).map(x=>x[1]);
let DC=null,GV=null,LOT=null;const dirty=()=>{DC=GV=LOT=null};
function access(){ACC.fill(0);for(const r of ROAD){const i=Math.floor(r/N),j=r%N;for(let a=-2;a<3;a++)for(let b=-2;b<3;b++)if(Math.abs(a)+Math.abs(b)<=2&&inn(i+a,j+b))ACC[key(i+a,j+b)]=1}LOT=null}
function index(){dirty();OCC=new Map();ROAD=new Set(S.r);TREE=new Map();const cut=new Set(S.x);for(const t of BASE)if(!cut.has(key(t[0],t[1])))TREE.set(key(t[0],t[1]),t);for(const b of S.b){delete b.f;const n=D[b.k].n;for(let a=0;a<n;a++)for(let c=0;c<n;c++){const q=key(b.i+a,b.j+c);OCC.set(q,b);TREE.delete(q)}}for(const r of ROAD)TREE.delete(r);access()}
const NONE=[],TL=()=>{if(!DC){DC={d:{},c:{}};for(const b of S.b){DC.c[b.k]=(DC.c[b.k]||0)+1;if(!b.l)(DC.d[b.k]=DC.d[b.k]||[]).push(b)}}return DC},done=k=>TL().d[k]||NONE,cnt=k=>TL().c[k]||0;
const RAIL=()=>S.t>=1890||!!S.fl.rail,pop=()=>S.age.reduce((a,b)=>a+b,0);
const news=(k,v)=>{S.n.unshift({t:Math.floor(S.t),k,v});if(S.n.length>140)S.n.length=140;HOOK.news(k,v)};
// reach of public buildings, and smoke
const GRP=['edu','heal','safe','park','fun'];
function cover(){if(GV)return GV;GV={smog:new Float32Array(N*N)};for(const g of GRP)GV[g]=new Uint8Array(N*N);
 for(const b of S.b){if(b.l)continue;const d=D[b.k],sm=d.smog,r=sm?7:d.r;if(!r)continue;const ci=b.i+(d.n-1)/2,cj=b.j+(d.n-1)/2,G=sm?GV.smog:GV[d.g];if(r>=99){for(let q=0;q<N*N;q++)G[q]++;continue}
  for(let i=Math.max(0,Math.ceil(ci-r));i<=Math.min(N-1,ci+r);i++)for(let j=Math.max(0,Math.ceil(cj-r));j<=Math.min(N-1,cj+r);j++){const e=Math.hypot(i-ci,j-cj);if(e<=r)G[key(i,j)]+=sm?sm*(1-e/8):1}}return GV}
const WCAP=k=>k==='wtow'?(S.t>=2200?26000:S.t>=2100?9000:S.t>=1960?3500:1500):D[k].cap,PCAP=k=>k==='power'&&S.t>=1960?7000:D[k].cap;
const upkeep=k=>.15*Math.sqrt(D[k].c)*(k==='park'?.6:1);
let CK=1;const CAP=()=>CK*lerp(S.t,[[1800,90],[1820,1300],[1860,2400],[1900,4000],[1950,7000],[2000,13000],[2100,22000],[2200,34000],[2500,52000],[3000,70000]]);
function stat(){const P=pop(),ad=S.age.slice(15,66).reduce((a,b)=>a+b,0),G=cover(),t=S.t;let home=0,JC=0,JI=0,JS=0,up=S.r.length*.015*Math.sqrt(infl()),smog=0,wc=0,pc=0,her=0;const cv={edu:0,heal:0,safe:0,park:0,fun:0};
 for(const b of S.b){if(b.h)her++;if(b.l)continue;const d=D[b.k];if(d.home){home+=d.home;const q=key(b.i,b.j);for(const g of GRP)if(G[g][q])cv[g]+=d.home;smog+=Math.min(4,G.smog[q])*d.home}else if(d.z===2)JC+=d.job;else if(d.z===3)JI+=d.job;else{JS+=d.job||0;up+=upkeep(b.k);if(d.g==='water')wc+=WCAP(b.k);if(d.g==='power')pc+=PCAP(b.k)}}
 const W=ad*.92,J=JC+JI+JS,pw=t>=1900?Math.min(1,pc/Math.max(1,P)):1,wa=Math.min(1,(wc+20)/Math.max(1,P)),h1=Math.max(1,home);
 const need=[],add=(k,on,s,w)=>{if(on)need.push({k,s,w})};add('water',P>25,wa,2);add('power',t>=1900,pw,2.6);add('park',P>45,cv.park/h1,1);add('edu',P>70,cv.edu/h1,1.1);add('fun',P>120,cv.fun/h1,1);add('heal',t>=1895&&P>200,cv.heal/h1,1.2);add('safe',t>=1900&&P>250,cv.safe/h1,.9);
 const sw=need.reduce((a,n)=>a+n.w,0),sc=sw?need.reduce((a,n)=>a+n.w*n.s,0)/sw:1,un=ad?Math.max(0,(W-J)/Math.max(1,W)):0,mk=Object.keys(TL().d).filter(k=>D[k].one).length;
 const H=Math.max(5,Math.min(100,32+54*sc+Math.min(12,mk*1.6)+Math.min(5,her*.5)+S.mood-(S.tax-9)*2.3-Math.max(0,un-.12)*40-Math.min(12,smog/h1*5)));
 const sC=lerp(t,[[1800,.36],[1900,.42],[2000,.6],[2200,.74]]),sI=lerp(t,[[1800,.6],[1900,.54],[2000,.36],[2200,.22]]),cl=v=>Math.max(-1,Math.min(1,v)),wC=Math.max(5,W*sC),wI=Math.max(8,W*sI)*(done('station').length?1.06:1);
 const hf=Math.max(.1,Math.min(1.3,(S.hap-18)/56)),tgt=Math.min(CAP()*hf,J*1.95*Math.min(1,.55+S.hap/110)+36),dR=cl((tgt*1.08-home)/(home*.12+10)),dC=cl((wC*1.08-JC)/(wC*.2+6)),dI=cl((wI*1.08-JI)/(wI*.2+7));
 const g=lerp(t,[[1800,1],[1812,.9],[1824,.62],[1900,.8],[2000,.75],[2100,.95],[2200,1.4],[2500,1.7]]),inc=P*.115*g*(S.tax/9)*(.35+.65*pw)*(.55+.45*Math.min(1,W?J/W:1))*(done('hall').length?1.1:1)+done('lift').length*1500+done('gate').length*4000;
 return{P,ad,home,jobs:J,JC,JI,JS,W,un,need,H,pw,wa,dR,dC,dI,inc,up,tgt,smog:smog/h1}}
const draw=f=>{const n=Math.floor(f);return n+(rnd()<f-n?1:0)};
const MORT=a=>a<2?.055:a<6?.012:a<45?.0065:a<60?.017:a<70?.045:a<80?.1:.21;
function pick(lo,hi){let n=0;for(let a=lo;a<=hi;a++)n+=S.age[a];if(!n)return-1;let r=rnd()*n;for(let a=lo;a<=hi;a++){r-=S.age[a];if(r<0)return a}return-1}
// ---- people build on painted land
const free=(i,j,z)=>{const q=key(i,j);return inn(i,j)&&S.z[q]===z&&!OCC.has(q)&&!ROAD.has(q)};
function lots(){if(LOT)return LOT;LOT=[0,[],[],[]];for(let q=0;q<N*N;q++)if(S.z[q]&&ACC[q]&&!OCC.has(q)&&!ROAD.has(q))LOT[S.z[q]].push(q);return LOT}
function fashion(z,n){const L=[];let w=0;for(const k of ZT[z][n-1]){const d=D[k],t=S.t;if(t<d.a||t>d.b)continue;const v=Math.min(1,.15+(t-d.a)/18)*Math.min(1,.12+(d.b-t)/25);L.push([k,v]);w+=v}let r=rnd()*w;for(const[k,v]of L)if((r-=v)<=0)return k;return null}
const val=(i,j)=>{const G=cover(),q=key(i,j);return Math.min(3,G.park[q])*.6+Math.min(1,G.edu[q])*.7+Math.min(1,G.heal[q])*.5+Math.min(2,G.fun[q])*.6-G.smog[q]*1.4};
function put(k,i,j,l){const n=D[k].n,b={k,i,j,l,T:l,y:0};
 S.b.push(b);DC=LOT=null;if(D[k].g||D[k].smog)GV=null;for(let a=0;a<n;a++)for(let c=0;c<n;c++){const q=key(i+a,j+c);OCC.set(q,b);if(TREE.has(q)){TREE.delete(q);S.x.push(q)}}return b}
const DL=n=>n>1?5+Math.floor(rnd()*5):3+Math.floor(rnd()*3);
function build1(z){const L=lots()[z];if(!L.length)return 0;let best=null;for(let k=0;k<9;k++){const q=L[Math.floor(rnd()*L.length)],i=Math.floor(q/N),j=q%N;let v=val(i,j)*(z===1?1:z===2?.5:0)-Math.hypot(i-CI,j-CJ)*.13+rnd()*2;for(const[a,b]of NB)if(OCC.has(key(i+a,j+b)))v+=.35;if(!best||v>best[0])best=[v,i,j]}
 const[,i,j]=best,big=z===1?(S.t<1892?0:.3+Math.min(.55,pop()/9000)):z===2?.92:S.t<1872?.38:.92,fit=shuf(CO4).find(([a,b])=>SQ.every(([c,e])=>free(i+a+c,j+b+e,z)));
 if(fit&&rnd()<big){const k=fashion(z,2);if(k){put(k,i+fit[0],j+fit[1],DL(2));return D[k].home||D[k].job}}
 if(fit&&z>1&&S.t>=1890)return 0;const k=fashion(z,1);if(!k)return 0;put(k,i,j,DL(1));return D[k].home||D[k].job}
const demol=b=>{const x=S.b.indexOf(b);if(x<0)return;S.b.splice(x,1);const n=D[b.k].n;for(let a=0;a<n;a++)for(let c=0;c<n;c++)OCC.delete(key(b.i+a,b.j+c));DC=LOT=null;if(D[b.k].g||D[b.k].smog)GV=null};
// small or old buildings give way to bigger or newer ones
function renew(b){const d=D[b.k],z=d.z;if(!z||b.h||b.l)return 0;if(d.n===2){const k=fashion(z,2);if(!k||k===b.k)return 0;demol(b);put(k,b.i,b.j,DL(2));return 1}
 if(z>1||S.t>=1892)for(const[a,c]of shuf(CO4)){const x=b.i+a,y=b.j+c;if(!SQ.every(([u,v])=>{const q=key(x+u,y+v),o=OCC.get(q);return inn(x+u,y+v)&&S.z[q]===z&&!ROAD.has(q)&&(!o||D[o.k].n===1&&!o.h&&!o.l)}))continue;const k=fashion(z,2);if(!k)return 0;for(const[u,v]of SQ){const o=OCC.get(key(x+u,y+v));if(o)demol(o)}put(k,x,y,DL(2));return 1}
 const k=fashion(z,1);if(!k||k===b.k)return 0;demol(b);put(k,b.i,b.j,DL(1));return 1}
/** k steps of five seconds: money, building sites, new neighbours */
function step(k,mk=1){const s=stat();S.coin+=(s.inc-s.up)*k*mk;S.hap+=(s.H-S.hap)*Math.min(1,.05*k);
 for(const b of S.b)if(b.l){b.l=Math.max(0,b.l-k);if(!b.l){b.y=Math.floor(S.t);DC=null;if(D[b.k].g||D[b.k].smog)GV=null;S.fl.nb=(S.fl.nb||0)+1;if(D[b.k].g&&b.k!=='park')news('built',{b:b.k});HOOK.built(b)}}
 const sp=.55+Math.sqrt(S.b.length)*.11;for(const[z,d,have]of[[1,s.dR,s.home],[2,s.dC,s.JC],[3,s.dI,s.JI]]){if(d<=.02)continue;let pend=0;for(const b of S.b)if(b.l&&D[b.k].z===z)pend+=D[b.k].home||D[b.k].job;let gap=d*(have*.2+14)-pend,n=Math.min(k>1?40:4,draw(sp*(.35+.65*d)*.6*k));
  while(n-->0&&gap>0){let g=build1(z);if(!g&&lots()[z].length<2&&d>.2){const c=S.b.filter(b=>D[b.k].z===z&&!b.l&&!b.h&&(D[b.k].n===1||D[b.k].b<S.t));if(c.length&&renew(c[Math.floor(rnd()*c.length)]))g=30}if(!g)break;gap-=g}}
 const P=s.P,room=Math.min(s.home,Math.max(20,s.tgt*1.06))-P;if(room>0&&S.hap>30)for(let n=draw(Math.min(room,(room*.07+.25)*k));n>0;n--)S.age[Math.floor(rnd()<.25?rnd()*13:18+rnd()*24)]++;
 const over=Math.max(P-s.home*1.03-3,S.hap<28?P*.03:0,(P-s.tgt*1.25)*.3);if(over>0&&P>14)for(let n=draw(Math.min(over,over*.03*k));n>0;n--){const a=pick(16,64);if(a>=0)S.age[a]--}
 for(const n of[50,100,200,300,500,750,1000,1500,2000,3000,4000,5000,7000,10000,15000,20000,30000,40000,50000,60000])if(P>=n&&S.pk<n){S.pk=n;news('pop',{n})}goals()}
function month(){const P=pop();S.mood*=.97;const fert=S.age.slice(18,40).reduce((a,b)=>a+b,0);S.acc.b+=fert*.5*.0165*(.5+S.hap/110);if(S.acc.b>=1){const n=Math.floor(S.acc.b);S.age[0]+=n;S.acc.b-=n}
 const hl=S.t>=2200?.4:S.t>=2100?.5:S.t>=2000?.62:S.t>=1900?.76:1;for(let a=0;a<=100;a++)if(S.age[a]){let d=0;const p=(a===100?1:MORT(a)*(1.25-S.hap/200)*hl)/12;if(S.age[a]>60)d=draw(S.age[a]*p);else for(let k=0;k<S.age[a];k++)if(rnd()<p)d++;S.age[a]-=Math.min(S.age[a],d)}
 if(P<14&&rnd()<.5)S.age[18+Math.floor(rnd()*20)]++;
 for(const b of S.b.filter(b=>D[b.k].z&&D[b.k].b<S.t&&!b.h&&!b.l))if(rnd()<.0045)renew(b);
 S.mf++;if(S.mf%12===0)year()}
function year(){for(let a=100;a>0;a--)S.age[a]=(a===100?S.age[100]:0)+S.age[a-1];S.age[0]=0;const y=Math.floor(S.t+.01);
 if(T.ko['n_'+y])news(''+y);
 for(const f of S.f){const al=f.m.filter(p=>!p.d);if(!al.length)continue;
  for(const p of al){const a=y-p.b;if(rnd()<(a<3?.02:MORT(a)*.8)||a>94){p.d=y;if(a>12)news('die',{s:f.s,a:p.n,n:a})}
   else if(!p.sp&&a>=21&&a<=39&&(p.c||0)<3&&al.length<8&&rnd()<.17){p.c=(p.c||0)+1;const g=p.g+1,c={n:Math.floor(rnd()*GIV.length),b:y,g};f.m.push(c);if(g>f.g)f.g=g;news('born',{s:f.s,a:c.n})}
   else if(!S.fl.may&&a>38&&a<60&&P0()>70&&rnd()<.05){S.fl.may=y;p.r=1;news('mayor',{s:f.s,a:p.n})}}
  if(!f.m.some(p=>!p.d)){f.x=y;news('end',{s:f.s})}if(f.m.length>60)f.m=f.m.filter(p=>!p.d||p.g===1||p.r||y-p.d<60)}
 if(S.fl.may&&y-S.fl.may>18)S.fl.may=0;
 if(S.f.filter(f=>!f.x).length<4&&S.f.length<SUR.length&&P0()>30){const s=S.f.length,g=1;S.f.push({s,g,m:[{n:Math.floor(rnd()*20),b:y-24,g}]})}
 else if(S.f.length>=SUR.length&&S.f.filter(f=>!f.x).length<4){const f=S.f.filter(f=>f.x&&y-f.x>25).sort((a,b)=>b.g-a.g)[Math.floor(rnd()*4)];if(f){f.x=0;f.m.push({n:Math.floor(rnd()*GIV.length),b:y-24,g:f.g});news('back',{s:f.s})}}
 events()}

const P0=pop;
// events wait for the player; nothing bad happens while away
const EV=[['fam',1801,1890,()=>1,[{pop:20,food:-25},{food:-35,mood:3}]],['circ',1802,1895,()=>1,[{coin:-40,mood:12},{mood:-2}]],['doc',1804,1880,()=>pop()>30,[{coin:-90,mood:8,fl:'doc'},{}]],['flood',1806,1890,()=>1,[{wood:-45,mood:3},{mood:-8,coin:-20}]],['book',1809,1890,()=>1,[{mood:7,fl:'lib'},{coin:140,mood:-2}]],
['drou',1812,1895,()=>1,[{coin:-70},{fm:[.55,10]}]],['sick',1816,1890,()=>pop()>50,[{coin:-110,mood:2},{mood:-9,sick:6,coin:-30}]],['fire',1822,1895,()=>1,[{mood:5},{food:-90}]],['lamp',1836,1895,()=>pop()>80,[{coin:-220,mood:9,fl:'lamp'},{mood:2}]],['rail',1840,1895,()=>1,[{coin:320,mood:-2,fl:'rail'},{mood:5}]],['photo',1848,1895,()=>1,[{mood:8,fl:'photo'},{}]],['fact',1862,1895,()=>pop()>90,[{coin:400,mood:-9,fl:'fact'},{mood:6}]]];
EV.push(['radio',1922,1995,()=>1,[{coin:-300,mood:8,fl:'radio'},{mood:-1}]],['car',1908,1960,()=>1,[{coin:-350,mood:5,fl:'car'},{mood:2}]],['flu',1918,1990,()=>pop()>200,[{coin:-500,mood:3},{mood:-9,sick:14}]],['smog',1930,1992,()=>cnt('fact')+cnt('power')>1,[{coin:-450,mood:8},{coin:250,mood:-7}]],['old',1935,1998,()=>S.b.some(b=>!b.l&&S.t-b.y>90),[{coin:-400,mood:9},{coin:600,mood:-7}]],['tv',1953,1998,()=>pop()>200,[{coin:-300,mood:7},{mood:1}]],['road',1961,1998,()=>1,[{coin:700,mood:-8},{mood:7}]],['chr',1966,1998,()=>done('church').length,[{coin:-600,mood:11},{mood:-4}]],['river',1971,1999,()=>1,[{coin:-500,mood:10},{mood:-5}]],['comp',1982,1999,()=>1,[{coin:-600,mood:7,fl:'comp'},{mood:-1}]],['fest',1990,1999,()=>1,[{coin:-700,mood:13},{mood:-2}]],['net',2001,2030,()=>1,[{coin:-2500,mood:8},{mood:-3}]],['caps',2008,2095,()=>1,[{mood:12},{mood:5}]],['sol',2015,2070,()=>1,[{coin:-4000,mood:8,fl:'sol'},{coin:1500,mood:-4}]],['heat',2023,2098,()=>1,[{coin:-3500,mood:6},{mood:-8}]],['aged',2032,2090,()=>1,[{coin:-4000,mood:9},{coin:-500,mood:-4}]],['ai',2041,2096,()=>1,[{coin:3000,mood:-1},{mood:5}]],['coal',2052,2098,()=>cnt('power')>0,[{coin:-5000,mood:12},{coin:3000,mood:-7}]],['robot',2104,2198,()=>1,[{mood:8},{mood:-3}]],['dom',2112,2199,()=>cnt('church'),[{coin:-22000,mood:16,fl:'dom'},{mood:-3}]],['mars',2126,2199,()=>1,[{mood:12},{mood:4}]],['seed',2140,2199,()=>1,[{coin:-12000,mood:9},{coin:9000,mood:-5}]],['song',2158,2199,()=>1,[{coin:-5000,mood:12},{mood:3}]],['float',2204,2290,()=>1,[{coin:-60000,mood:10},{mood:3}]],['rain',2215,2400,()=>1,[{mood:10},{coin:90000,mood:-6}]],['whale',2235,2450,()=>1,[{coin:-50000,mood:12},{mood:4}]],['sleep',2270,2480,()=>1,[{pop:40,mood:6},{mood:-2}]],['last',2310,2500,()=>S.r.length>20,[{coin:-120000,mood:9},{mood:5}]],['twin',2340,2560,()=>1,[{mood:10},{coin:150000,mood:-5}]],['robo2',2390,2600,()=>1,[{mood:10},{mood:-8}]],['stair',2505,2640,()=>1,[{coin:-300000,mood:12},{coin:300000,mood:-5}]],['visit',2560,2700,()=>1,[{mood:14},{mood:-4}]],['door',2610,2760,()=>cnt('gate'),[{mood:12},{mood:4}]],['mem',2660,2820,()=>1,[{coin:-400000,mood:12},{mood:-3}]],['river2',2720,2880,()=>1,[{coin:-600000,mood:14},{mood:-6}]],['wheat',2800,2940,()=>1,[{mood:15},{mood:3}]],['quiet',2860,2970,()=>1,[{mood:12},{mood:5}]],['name',2940,2999,()=>1,[{mood:15},{mood:10}]],['m_fest',2200,2999,()=>1,[{coin:-80000,mood:8},{mood:-1}]],['m_ship',2200,2999,()=>1,[{pop:60,mood:3},{coin:120000,mood:-3}]],['m_art',2200,2999,()=>1,[{coin:-60000,mood:7},{mood:0}]],['m_storm',2200,2999,()=>1,[{coin:-150000,mood:3},{mood:-9}]],['m_school',2200,2999,()=>1,[{mood:6},{coin:60000}]],['m_star',2200,2999,()=>1,[{mood:8},{mood:3}]],['m_old',2200,2999,()=>S.b.some(b=>b.h),[{coin:-100000,mood:8},{mood:-5}]]);
function events(){if(S.t<S.et||S.ev.length>=2)return;let L=EV.filter(e=>!S.ev.includes(e[0])&&!(S.eu.slice(-6).includes(e[0]))&&S.t>=e[1]&&S.t<=e[2]&&!(S.fl[e[0]])&&e[3]());if(!L.length)return;const nu=L.filter(e=>!S.eu.includes(e[0]));if(nu.length)L=nu.slice(0,2);const e=L[Math.floor(rnd()*L.length)];S.ev.push(e[0]);S.et=S.t+(S.t<FS()?3.4:5+rnd()*3)}
function choose(k,c){const e=EV.find(x=>x[0]===k),f=e[4][c];S.ev=S.ev.filter(x=>x!==k);S.eu.push(k);const m=(f.coin||0)+(f.food||0)+(f.wood||0)*2;S.coin=m<0?Math.max(Math.min(0,S.coin),S.coin+m):S.coin+m;if(f.mood){S.mood+=f.mood*.8;S.hap=Math.max(5,Math.min(100,S.hap+f.mood*.4))}if(f.pop)for(let i=0;i<f.pop;i++)S.age[Math.floor(rnd()*46)]++;if(f.fl)S.fl[f.fl]=S.t;if(f.sick)for(let i=0;i<f.sick;i++){const a=pick(0,100);if(a>=0)S.age[a]--}
 S.n.unshift({t:Math.floor(S.t),k:'ev',v:{e:k,c}})}
// ---- goals: people, then the next public building the age has to offer
const GOAL=[60,'school','church',120,250,500,'wtow','power','hosp','fire',1000,'station','lib','theat','hall',2000,'arena','univ','resc','gh',4000,'mlib',7000,'fusion','med','dome','port','muse','forum','obs',10000,15000,'wthr','etree',20000,'sgard','orb','light',30000,'lift','gate','shell','monu'];
const gdone=g=>typeof g==='string'?done(g).length>0:S.pk>=g||pop()>=g,grew=g=>Math.round(typeof g==='string'?D[g].c*.4:g*2.2*Math.pow(infl(),.6)+80);
const active=()=>GOAL.filter(g=>!S.gd.includes(g)&&(typeof g!=='string'||S.t>=D[g].y&&!(D[g].x&&S.t>D[g].x))).slice(0,3);
function goals(){for(const g of active())if(gdone(g)){S.gd.push(g);const r=grew(g);S.coin+=r;S.mood+=1.5;HOOK.done(g,r)}}
// ---- the player's tools
const SZ=()=>1+Math.max(0,S.pk-150)/CAP()*4,RC=()=>Math.round(4*Math.pow(infl(),.72)*SZ()),ZC=()=>Math.round(3*Math.pow(infl(),.72)*SZ()),cost=k=>Math.round(SZ()**.6*D[k].c*(D[k].y<1890?infl():1)*(1+(D[k].one?0:.03*Math.min(20,cnt(k)))));
const okLand=(i,j)=>inn(i,j)&&!wet(i,j)&&j!==RJ;
function line_(i0,j0,i1,j1){const L=[],a=Math.sign(i1-i0),b=Math.sign(j1-j0);let i=i0,j=j0;L.push([i,j]);if(Math.abs(i1-i0)>=Math.abs(j1-j0)){while(i!==i1)L.push([i+=a,j]);while(j!==j1)L.push([i,j+=b])}else{while(j!==j1)L.push([i,j+=b]);while(i!==i1)L.push([i+=a,j])}
 const rail=L.filter(x=>x[1]===RJ).length>1;return L.filter(([i,j])=>inn(i,j)&&!ROAD.has(key(i,j))&&!OCC.has(key(i,j))&&!(rail&&j===RJ))}
const roadCost=L=>L.reduce((a,[i,j])=>a+RC()*(wet(i,j)?6:1),0);
function layL(L){const c=roadCost(L);if(c>S.coin)return'need';S.coin-=c;for(const[i,j]of L){const k=key(i,j);S.r.push(k);S.x.push(k);S.z[k]=0;ROAD.add(k);TREE.delete(k)}access();return''}
function rect(z,i0,j0,i1,j1){const L=[];for(let i=Math.min(i0,i1);i<=Math.max(i0,i1);i++)for(let j=Math.min(j0,j1);j<=Math.max(j0,j1);j++){if(!inn(i,j))continue;const q=key(i,j);if(z){if(okLand(i,j)&&!ROAD.has(q)&&!OCC.has(q)&&S.z[q]!==z)L.push([i,j])}else if(OCC.has(q)&&!OCC.get(q).h||ROAD.has(q)||S.z[q]&&!OCC.has(q)||TREE.has(q))L.push([i,j])}return L}
function zone(z,L){const c=ZC()*L.length;if(c>S.coin)return'need';S.coin-=c;for(const[i,j]of L)S.z[key(i,j)]=z;LOT=null;return''}
function doze(L){for(const[i,j]of L){const q=key(i,j),b=OCC.get(q);if(b&&!b.h)demol(b);if(!OCC.has(q))S.z[q]=0;ROAD.delete(q);if(TREE.has(q)){TREE.delete(q);S.x.push(q)}}S.r=S.r.filter(x=>ROAD.has(x));dirty();access()}
function can(k,i,j){const d=D[k];if(S.t<d.y)return'lock';if(d.one&&cnt(k))return'one';let rd=0;for(let a=0;a<d.n;a++)for(let c=0;c<d.n;c++){const x=i+a,y=j+c,q=key(x,y);if(!inn(x,y))return'taken';if(y===RJ)return'rail';if(wet(x,y)||ROAD.has(q))return'taken';const o=OCC.get(q);if(o&&(o.h||D[o.k].g))return'taken';if(ACC[q])rd=1}return rd?'':'noroad'}
/** public buildings may take over private lots */
function place(k,i,j){const e=can(k,i,j);if(e)return e;const c=cost(k);if(c>S.coin)return'need';S.coin-=c;const n=D[k].n;for(let a=0;a<n;a++)for(let b=0;b<n;b++){const q=key(i+a,j+b),o=OCC.get(q);if(o)demol(o);S.z[q]=0}put(k,i,j,k==='park'?1:n>1?6:3);return''}
const rate=()=>S.t<FS()?1/60:1/3600;
/** let `sec` real seconds pass; long gaps run month by month, with two hours of income at most */
function pass(sec,ov){const t0=S.t;if(ov||sec>40){const mk=Math.min(1,7200/sec);let left=sec;while(left>1e-6&&S.t<END){const s1=Math.min(left,1/12/rate());S.t+=s1*rate();left-=s1;const m=Math.floor((S.t-1800)*12+1e-6);while(S.mf<m)month();const k=Math.max(1,Math.round(s1/5));if(sec<60000&&k>12)for(let q=0;q<4;q++)step(Math.round(k/4),mk);else step(k,mk)}}
 else{S.t=Math.min(END,S.t+sec*rate());S.ac=(S.ac||0)+sec;const m=Math.floor((S.t-1800)*12+1e-6);while(S.mf<m)month();while(S.ac>=5){S.ac-=5;if(S.t<END)step(1)}}
 if(S.t>=FS()&&!S.slow){S.slow=1;HOOK.slow()}{let n=0;for(const e of ERAS.slice(1,-1))if(S.t>=e)n++;if(n>(S.era||0)){S.era=n;HOOK.era(n)}}if(S.t>=END-1e-6&&!S.end){S.end=1;S.t=END;HOOK.end()}return S.t-t0}
// every age begins the same way: a crossroads, a few homes and open land
const PURSE=[[1800,1100],[1900,30000],[2000,110000],[2100,420000],[2200,1800000],[2500,4200000]];
function fresh(y=1800){S={v:2,t0:y,t:y+.3,mf:0,coin:0,tax:9,hap:62,age:Array(101).fill(0),b:[],r:[],x:[],z:Array(N*N).fill(0),n:[],f:[],ev:[],eu:[],gd:[],et:y+2,mood:0,pk:0,fl:{},seen:Date.now(),slow:0,end:0,era:Math.max(0,ERAS.indexOf(y)),acc:{b:0}};S.mf=Math.floor((S.t-1800)*12);
 for(const a of[31,29,27,34,24,40,38,8,5,3,11,52,22,1,45,20])S.age[a]++;index();S.coin=1e9;layL(line_(CI,CJ-7,CI,CJ+9));layL(line_(CI-8,CJ,CI+8,CJ));
 zone(1,rect(1,CI+1,CJ+1,CI+2,CJ+4));zone(3,rect(3,CI-2,CJ-4,CI-1,CJ-1));zone(2,rect(2,CI+1,CJ-2,CI+2,CJ-1));
 const h=()=>y<1850?'cottage':fashion(1,1),L=[[h(),CI+1,CJ+1],[h(),CI+1,CJ+2],[h(),CI+2,CJ+1]];if(y<1850)L.push(['farm',CI-2,CJ-2],['field',CI-1,CJ-3],['field',CI-2,CJ-3],['well',CI-1,CJ+1]);else{const best=g=>PUB.filter(k=>D[k].g===g&&D[k].y<=y&&!(D[k].x&&y+20>D[k].x)).sort((a,b)=>D[b].y-D[a].y)[0];L.push(['wtow',CI-1,CJ+1],[best('power'),CI-7,CJ-2])}
 for(const[k,i,j]of L){const b=put(k,i,j,0);b.y=y}S.coin=lerp(y,PURSE);index();
 for(let k=0;k<4;k++){const f={s:k,g:1,m:[]};S.f.push(f);const a=24+k*4;f.m.push({n:k*3%20,b:y-a,g:1},{n:(k*3+7)%20,b:y-a+2,g:1,sp:1})}}

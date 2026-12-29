var Hd=Object.defineProperty;var Wd=(i,e)=>{for(var t in e)Hd(i,t,{get:e[t],enumerable:!0})};var El={};Wd(El,{ACH:()=>sa,BIZ:()=>wn,BY:()=>Tn,CITY:()=>jn,GOALS:()=>ta,LOTS:()=>ui,LUX:()=>Zr,MILE:()=>bl,RIV:()=>di,STK:()=>rs,UPG:()=>ss,allMul:()=>as,earn:()=>pi,fresh:()=>Ui,goalNow:()=>na,goalPay:()=>ia,market:()=>Tl,maxBuy:()=>Sl,mgrCost:()=>ls,mile:()=>Zs,nextMile:()=>Kr,of:()=>is,price:()=>jr,ps:()=>os,repGain:()=>ea,rev:()=>Fi,spd:()=>On,step:()=>wl,tier:()=>fi,worth:()=>Qr});var wn=[["cart",8,1.09,3,1.2],["coffee",90,1.12,22,3],["burger",1100,1.115,190,6],["pizza",14e3,1.11,1700,10],["market",18e4,1.105,15500,15],["diner",24e5,1.1,15e4,22],["theater",33e6,1.1,155e4,32],["bank",48e7,1.095,17e6,45],["hotel",75e8,1.095,21e7,64],["tower",14e10,1.09,32e8,90]].map(([i,e,t,n,s],r)=>({id:i,city:"ny",cost:e,g:t,rev:n*.42*.83**r,t:s,i:r,mgr:e*(r<1?60:r<3?14:9)})),jn={ny:{cost:0},mia:{cost:4e13*.4},veg:{cost:4e23*.4}},xh=(i,e,t,n,s)=>t.forEach((r,a)=>{let o=e*11**a,l=[2,4,7,11,16,24,34,48,66,90][a];wn.push({id:r,city:i,cost:o,g:[1.09,1.115,1.11,1.11,1.105,1.1,1.1,1.095,1.095,1.09][a],rev:o*l*n*s**a,t:l,i:a,mgr:o*10})});xh("mia",4e13,["cone","surf","habana","jet","marlin","coral","club","marina","resort","ocean"],6e-6,.84);xh("veg",4e23,["taco","gift","pawn","chapel","motel","buffet","magic","arena","wheel","ace"],4e-7,.84);var is=i=>wn.filter(e=>e.city===i),bl=[10,25,50,75,100,150,200,250,300,400,500],Tn=Object.fromEntries(wn.map(i=>[i.id,i])),ss=[["mustard","cart",600,3],["beans","coffee",4500,3],["grill","burger",52e3,3],["bun","cart",9e4,4],["oven","pizza",65e4,3],["card","all",25e5,1.5],["fridge","market",8e6,3],["latte","coffee",16e6,6],["jukebox","diner",95e6,3],["secret","burger",22e7,6],["ads","all",6e8,1.6],["screen","theater",13e8,3],["slice","pizza",4e9,6],["vault","bank",19e9,3],["night","market",5e10,6],["app","all",12e10,1.8],["suite","hotel",28e10,3],["pie","diner",7e11,6],["oscars","theater",5e12,6],["antenna","tower",9e12,3],["bond","bank",6e13,6],["brand","all",15e13,2],["waffle","cone",9e14,5],["wax","surf",9e15,5],["cortado","habana",11e16,5],["turbo","jet",12e17,5],["radio","all",5e18,2],["oyster","marlin",14e18,5],["neon","coral",16e19,5],["dj","club",18e20,5],["regatta","marina",2e22,5],["spa","resort",22e22,5],["helipad","ocean",24e23,5],["tv","all",8e24,2],["salsa","taco",9e24,5],["magnet","gift",9e25,5],["guitar","pawn",11e26,5],["limo","chapel",12e27,5],["pool","motel",14e28,5],["shrimp","buffet",16e29,5],["tiger","magic",18e30,5],["jumbo","arena",2e32,5],["gondola","wheel",22e32,5],["floor","ace",24e33,5],["legend","all",8e34,2.5]].map(([i,e,t,n])=>({id:i,b:e,cost:t,m:n})),ui=[["garage",1.08],["billboard",1.1],["warehouse",1.1],["brownstone",1.12],["rooftop",1.12],["pier",1.15],["gallery",1.15],["subway",1.18],["stadium",1.2],["island",1.25]].map(([i,e])=>({id:i,m:e})),di=[["pete",5e3],["gina",9e4],["moe",14e5],["vance",24e6],["duke",36e7],["lena",55e8],["roth",9e10],["ivy",16e11],["sterling",3e13],["augusta",6e14],["santos",4e16],["bianca",3e18],["captain",2e20],["ruby",6e25],["colonel",8e28],["house",5e32]].map(([i,e])=>({id:i,nw:e})),Zr=[["watch",6e7],["coupe",3e9],["art",7e10],["piano",15e11],["speed",9e13],["sport",6e15],["heli",2e18],["yacht",5e20],["pent",6e24],["jet",9e29]].map(([i,e])=>({id:i,cost:e})),rs=[["HTDG",12,.012],["BRKL",48,.016],["NEON",95,.024],["GOTH",210,.019],["MOON",4,.046]].map(([i,e,t])=>({id:i,p:e,v:t})),Ui=()=>({v:1,cash:10,life:0,best:0,rep:0,sold:0,lv:Object.fromEntries(wn.map(i=>[i.id,0])),mg:{},run:{},up:{},lots:{},riv:{},st:rs.map(i=>({p:i.p,h:[i.p],n:0,c:0})),goal:0,ach:{},own:{},city:"ny",open:{ny:1},cnt:{tap:0,ev:0,vip:0,bid:0,win:0,trade:0},boost:[],t:0,seen:Date.now(),tut:0}),Zs=i=>{let e=1;for(let t of bl)i>=t&&(e*=t===100?3:t===10||t===75?1.5:2);return e},Kr=i=>bl.find(e=>e>i)||0,fi=i=>i>=100?3:i>=25?2:i>=1?1:0;function as(i){let e=1+i.rep*.05;for(let t of ss)t.b==="all"&&i.up[t.id]&&(e*=t.m);for(let t of ui)i.lots[t.id]&&(e*=t.m);for(let t of di)i.riv[t.id]&&(e*=1.2);e*=1+Object.keys(i.ach).length*.02,i.own.yacht&&(e*=1.5),i.own.pent&&(e*=1.5);for(let t of i.boost)t.b==="all"&&(e*=t.m);return e}function Fi(i,e,t=as(i)){let n=Tn[e],s=i.lv[e],r=Zs(s)*t;for(let a of ss)a.b===e&&i.up[a.id]&&(r*=a.m);for(let a of i.boost)a.b===e&&(r*=a.m);return n.rev*s*r}var On=(i,e)=>Tn[e].t/((i.mg[e]?1+.25*(i.mg[e]-1):1)*(i.own.jet?1.25:1)),os=(i,e)=>{let t=as(i),n=0;for(let s of wn)i.lv[s.id]&&(i.mg[s.id]||e)&&(n+=Fi(i,s.id,t)/On(i,s.id));return n},jr=(i,e,t)=>i.cost*i.g**e*(i.g**t-1)/(i.g-1),Sl=(i,e,t)=>Math.max(0,Math.floor(Math.log(t*(i.g-1)/(i.cost*i.g**e)+1)/Math.log(i.g)+1e-9)),ls=(i,e)=>Tn[e].mgr*25**(i.mg[e]||0),Qr=i=>{let e=i.cash;for(let t of wn)e+=t.cost*(t.g**i.lv[t.id]-1)/(t.g-1)*.6;return i.st.forEach(t=>e+=t.p*t.n*t.u||0),e},ea=i=>Math.max(0,Math.floor(10*Math.log10(Math.max(1,i.life/1e9))**2));function pi(i,e){i.cash+=e,i.life+=e}function wl(i,e){let t=[];i.t+=e;for(let s of i.boost)s.t-=e;i.boost.some(s=>s.t<=0)&&(i.boost=i.boost.filter(s=>s.t>0));let n=0;for(let s of wn){let r=s.id;if(i.lv[r]&&(i.mg[r]&&i.run[r]==null&&(i.run[r]=0),i.run[r]!=null&&(i.run[r]+=e/On(i,r),i.run[r]>=1))){n=n||as(i);let a=Math.floor(i.run[r]),o=Fi(i,r,n)*(i.mg[r]?a:i.own.watch?3:1);pi(i,o),t.push([r,o]),i.run[r]=i.mg[r]?i.run[r]%1:null}}return t}var ta=[["lv","cart",5],["lv","cart",10],["lv","coffee",1],["mg","cart",1],["lv","coffee",10],["up","mustard",1],["lv","burger",1],["lv","cart",25],["cnt","ev",1],["mg","coffee",1],["lv","burger",10],["cnt","trade",1],["lv","pizza",1],["riv","",1],["mg","burger",1],["lv","coffee",25],["cnt","win",1],["lv","market",1],["lv","cart",50],["mg","pizza",1],["cnt","vip",3],["lv","diner",1],["riv","",3],["lv","cart",100],["mg","market",1],["lv","diner",10],["lv","theater",1],["cnt","ev",10],["mg","diner",1],["lv","coffee",100],["lv","bank",1],["riv","",5],["mg","theater",1],["lv","burger",100],["cnt","win",5],["lv","hotel",1],["mg","bank",1],["lv","hotel",10],["lv","tower",1],["riv","",8],["lv","tower",10],["own","",3],["city","mia",1],["lv","cone",10],["lv","habana",1],["mg","cone",1],["lv","coral",1],["lv","club",1],["lv","cone",100],["lv","marina",1],["riv","",12],["own","",6],["lv","resort",1],["lv","ocean",1],["sold","",1],["city","veg",1],["lv","taco",10],["lv","chapel",1],["mg","taco",1],["lv","motel",1],["lv","magic",1],["lv","arena",1],["riv","",16],["lv","wheel",1],["lv","ace",1],["own","",10],["lv","ace",100]],na=(i,e)=>e[0]==="lv"?i.lv[e[1]]:e[0]==="mg"?i.mg[e[1]]||0:e[0]==="up"?i.up[e[1]]?1:0:e[0]==="cnt"?i.cnt[e[1]]:e[0]==="own"?Object.keys(i.own).length:e[0]==="city"?i.open[e[1]]?1:0:e[0]==="riv"?Object.keys(i.riv).length:i.sold,ia=i=>Math.max(20,os(i,1)*12)*(i.own.art?2:1),sa=[["c1",i=>i.life>=1e3],["c2",i=>i.life>=1e6],["c3",i=>i.life>=1e9],["c4",i=>i.life>=1e12],["t1",i=>i.cnt.tap>=100],["t2",i=>i.cnt.tap>=1e3],["e1",i=>i.cnt.ev>=5],["e2",i=>i.cnt.ev>=25],["v1",i=>i.cnt.vip>=5],["w1",i=>i.cnt.win>=3],["m1",i=>Object.keys(i.mg).length>=5],["m2",i=>Object.keys(i.mg).length>=10],["s1",i=>i.cnt.trade>=10],["r1",i=>Object.keys(i.riv).length>=5],["l1",i=>wn.filter(e=>i.lv[e.id]>=25).length>=4],["l2",i=>is("ny").every(e=>i.lv[e.id]>0)],["y1",i=>i.open.mia],["y2",i=>i.open.veg],["l3",i=>is("mia").every(e=>i.lv[e.id]>0)],["l4",i=>is("veg").every(e=>i.lv[e.id]>0)],["k1",i=>Object.keys(i.own).length>=3],["k2",i=>Object.keys(i.own).length>=10],["d1",i=>i.sold>=1],["d2",i=>i.sold>=5]];function Tl(i,e){rs.forEach((t,n)=>{let s=i.st[n],r=Math.log(t.p/s.p)*.012,a=(Math.random()+Math.random()+Math.random()-1.5)*1.6*t.v+r;e&&e.i===n&&(a+=e.v),s.p=Math.max(t.p*.08,s.p*Math.exp(a)),s.h.push(+s.p.toFixed(3)),s.h.length>60&&s.h.shift()})}var Al={en:{demo:"Preview",tabs:{life:"Life",leg:"Legacy"},city:{ny:"New York",mia:"Miami",veg:"Las Vegas"},cityD:{ny:"Where it all starts",mia:"Sunsets, sea and neon",veg:"The city that never closes"},map:"Travel",here:"You are here",go:"Go",look:"Look around",openc:"Move in",opened:"Welcome to {0}",lockb:"Move in to do business here",also:"Other cities: {0} / sec",travel:"Flying to {0}",needMia:"Move in to Miami first",biz:{cone:"Ice Cream Cart",surf:"Wave Rider Surf Shop",habana:"Caf\xE9 Habana",jet:"Jet Ski Rentals",marlin:"Blue Marlin Grill",coral:"The Coral Hotel",club:"Club Mirage",marina:"Sunset Marina",resort:"Palm Royale Resort",ocean:"Ocean One Tower",taco:"Tacos El Rey",gift:"Souvenir Shop",pawn:"Lucky Pawn",chapel:"Lucky Hearts Chapel",motel:"Star Dune Motel",buffet:"Big Fork Buffet",magic:"Marlo Magic Theater",arena:"Desert Arena",wheel:"Giant Wheel",ace:"The Golden Ace"},mgr:{cone:["Luz Moreno","Sprinkles are free, once"],surf:["Kai Nakoa","Late whenever the waves are good"],habana:["Abuela Rosa","Will not let you leave hungry"],jet:["Dex Rivers","Has lost only two jet skis"],marlin:["Captain Sol","The fish gets bigger every time"],coral:["Vivienne Lark","Knows who stayed in room 12"],club:["DJ Mirage","Nobody has seen her in daylight"],marina:["Otto Lindqvist","Can park a yacht with one finger"],resort:["Isabel Fontaine","Folds towels into swans"],ocean:["Raf Delgado","Sells sunsets by the floor"],taco:["El Rey","The only king in town"],gift:["Doreen Pike","Sold 9,000 snow globes in a desert"],pawn:["Lenny Cruz","Every item has a sad story"],chapel:["Reverend Joy","Four minutes, both rings included"],motel:["Earl Dawson","Remembers every license plate"],buffet:["Big Tina","Has never seen anyone win"],magic:["The Great Marlo","Sawed his own budget in half"],arena:["Coach Bell","Sells out before the show is booked"],wheel:["June Park","Afraid of heights, tells no one"],ace:["Dominic Sterling","The house always smiles"]},up:{waffle:"Fresh waffle cones",wax:"Free board wax",cortado:"The five-cent story",turbo:"Faster jet skis",radio:"Your own radio show",oyster:"Oyster happy hour",neon:"Brighter pink neon",dj:"World-class DJ",regatta:"Annual regatta",spa:"Oceanfront spa",helipad:"Rooftop helipad",tv:"Prime-time TV show",salsa:"Ghost pepper salsa",magnet:"Limited-edition magnets",guitar:"A famous guitar",limo:"Pink limousine",pool:"Heart-shaped pool",shrimp:"Endless shrimp",tiger:"Vanishing tiger act",jumbo:"Wraparound screens",gondola:"Champagne cabins",floor:"High-limit floor",legend:"Living legend"},rivs:{santos:["Santos Vega","Owns every parking spot by the beach"],bianca:["Bianca Flores","Three nightclubs, zero sleep"],captain:["Captain Moreau","His yacht has a yacht"],ruby:["Ruby LaRue","Retired showgirl, active landlord"],colonel:["The Colonel","Nobody knows of what"],house:["The House","It always wins. Until now"]},goals:{city:"Move in to {0}",own:"Own {0} luxuries"},achs:{y1:"Moved in to Miami",y2:"Moved in to Las Vegas",l3:"Own the whole beach",l4:"Own the whole strip",k1:"Own 3 luxuries",k2:"Own every luxury",d1:"Sell the company",d2:"Sell the company 5 times"},life:"Your collection",lifeTip:"Treat yourself. Each one changes how you play, and you keep them when you sell the company.",lux:{watch:["Gold watch","Serving by hand pays \xD73"],coupe:["Red coupe","VIP tips \xD72"],art:["Abstract painting","Goal rewards \xD72"],piano:["Grand piano","+10% luck in city events"],speed:["Motor yacht","Full income while you are away"],sport:["Black sports car","VIP cabs come twice as often"],heli:["Helicopter","Auctions come twice as often"],yacht:["Superyacht","All income \xD71.5"],pent:["Penthouse","All income \xD71.5"],jet:["Private jet","Every business 25% faster"]},got:"It\u2019s yours: {0}",legTxt:"Cash out, start again from the cart and keep your reputation. Each point adds 5% to everything you earn, forever.",legSure2:"You keep your reputation, luxuries and achievements. Businesses, cities, staff, cash and shares start over.",ev:{storm:["Hurricane watch","The sky has gone green and the news anchor is wearing a raincoat.",[["Board up the windows","Costs {0}. Safe, and income \xD74 for 45s"],["Throw a hurricane party","{1}: income \xD77 for 40s. Otherwise you pay for the windows"]],"It turned out to sea. The party did not stop.","The palm tree came in through the front.","Everyone came to the only dry room on the beach."],spring:["Spring break","Four hundred students, one towel between them.",[["Open every door","Tap as fast as you can for 8 seconds"],["Hire a doorman","Costs {0}. Income \xD73 for 50s"]],"","","Orderly line. Nobody knows how he did it."],dolphin:["Dolphins in the bay","A whole family of them, right in front of your place.",[["Put out chairs and say nothing","{1}: income \xD75 for 40s"],["Sell boat tickets","Get {0} now"]],"They stayed until dark. So did the customers.","They left. So did the customers.","Everybody saw at least one fin."],whale:["A high roller lands","He tips the driver with a watch.",[["Give him the full treatment","Costs {0}. {1}: income \xD710 for 35s"],["Treat him politely","Income \xD72 for 45s"]],"He brought eleven friends.","He fell asleep in the lobby.","He said he liked how normal it was."],dust:["Dust storm","The desert is coming in for a visit.",[["Seal the doors","Costs {0}. Income \xD73 for 45s"],["Stay open","{1}: income \xD76 for 35s. Otherwise you pay for cleaning"]],"You were the only lights they could see.","There is sand in the piano. There is sand in everything.","Two hundred people waited it out inside."],king:["A convention of rock-and-roll kings","Three hundred men in white jumpsuits want lunch.",[["Let them sing for it","{1}: income \xD76 for 40s"],["Charge full price","Get {0} now"]],"Three hundred voices, one chorus. Traffic stopped.","They could not agree on a key.","Thank you very much."]}},ko:{demo:"\uC2DC\uD5D8\uD310",tabs:{life:"\uCEEC\uB809\uC158",leg:"\uC720\uC0B0"},city:{ny:"\uB274\uC695",mia:"\uB9C8\uC774\uC560\uBBF8",veg:"\uB77C\uC2A4\uBCA0\uC774\uAC70\uC2A4"},cityD:{ny:"\uBAA8\uB4E0 \uAC83\uC774 \uC2DC\uC791\uB41C \uACF3",mia:"\uB178\uC744\uACFC \uBC14\uB2E4\uC640 \uB124\uC628",veg:"\uBB38 \uB2EB\uC9C0 \uC54A\uB294 \uB3C4\uC2DC"},map:"\uC774\uB3D9",here:"\uC9C0\uAE08 \uC788\uB294 \uACF3",go:"\uAC00\uAE30",look:"\uAD6C\uACBD\uD558\uAE30",openc:"\uC9C4\uCD9C\uD558\uAE30",opened:"{0}\uC5D0 \uC9C4\uCD9C\uD588\uC5B4\uC694",lockb:"\uBA3C\uC800 \uC9C4\uCD9C\uD574\uC57C \uC0AC\uC5C5\uD560 \uC218 \uC788\uC5B4\uC694",also:"\uB2E4\uB978 \uB3C4\uC2DC \uC218\uC785: {0} / \uCD08",travel:"{0}(\uC73C)\uB85C \uAC00\uB294 \uC911",needMia:"\uB9C8\uC774\uC560\uBBF8\uC5D0 \uBA3C\uC800 \uC9C4\uCD9C\uD558\uC138\uC694",biz:{cone:"\uC544\uC774\uC2A4\uD06C\uB9BC \uB178\uC810",surf:"\uC6E8\uC774\uBE0C \uB77C\uC774\uB354 \uC11C\uD551\uC20D",habana:"\uCE74\uD398 \uD558\uBC14\uB098",jet:"\uC81C\uD2B8\uC2A4\uD0A4 \uB300\uC5EC\uC18C",marlin:"\uBE14\uB8E8 \uB9D0\uB9B0 \uADF8\uB9B4",coral:"\uCF54\uB7F4 \uD638\uD154",club:"\uD074\uB7FD \uBBF8\uB77C\uC9C0",marina:"\uC120\uC14B \uB9C8\uB9AC\uB098",resort:"\uD31C \uB85C\uC5F4 \uB9AC\uC870\uD2B8",ocean:"\uC624\uC158 \uC6D0 \uD0C0\uC6CC",taco:"\uD0C0\uCF54\uC2A4 \uC5D8 \uB808\uC774",gift:"\uAE30\uB150\uD488 \uAC00\uAC8C",pawn:"\uB7ED\uD0A4 \uC804\uB2F9\uD3EC",chapel:"\uB7EC\uD0A4 \uD558\uCE20 \uC608\uBC30\uB2F9",motel:"\uC2A4\uD0C0 \uB4C4 \uBAA8\uD154",buffet:"\uBE45 \uD3EC\uD06C \uBDD4\uD398",magic:"\uB9D0\uB85C \uB9C8\uC220 \uADF9\uC7A5",arena:"\uB370\uC800\uD2B8 \uC544\uB808\uB098",wheel:"\uB300\uAD00\uB78C\uCC28",ace:"\uACE8\uB4E0 \uC5D0\uC774\uC2A4"},mgr:{cone:["\uB8E8\uC2A4 \uBAA8\uB808\uB178","\uD1A0\uD551\uC740 \uACF5\uC9DC, \uD55C \uBC88\uB9CC"],surf:["\uCE74\uC774 \uB098\uCF54\uC544","\uD30C\uB3C4\uAC00 \uC88B\uC740 \uB0A0\uC5D4 \uC9C0\uAC01\uD574\uC694"],habana:["\uB85C\uC0AC \uD560\uBA38\uB2C8","\uBC30\uACE0\uD508 \uCC44\uB85C \uBABB \uB098\uAC00\uAC8C \uD574\uC694"],jet:["\uB371\uC2A4 \uB9AC\uBC84\uC2A4","\uC81C\uD2B8\uC2A4\uD0A4\uB97C \uB450 \uB300\uBC16\uC5D0 \uC548 \uC783\uC5B4\uBC84\uB838\uC5B4\uC694"],marlin:["\uC194 \uC120\uC7A5","\uBB3C\uACE0\uAE30\uAC00 \uB9D0\uD560 \uB54C\uB9C8\uB2E4 \uCEE4\uC838\uC694"],coral:["\uBE44\uBE44\uC548 \uB77C\uD06C","12\uD638\uC2E4\uC5D0 \uB204\uAC00 \uBB35\uC5C8\uB294\uC9C0 \uC54C\uC544\uC694"],club:["DJ \uBBF8\uB77C\uC9C0","\uB0AE\uC5D0 \uBCF8 \uC0AC\uB78C\uC774 \uC5C6\uC5B4\uC694"],marina:["\uC624\uD1A0 \uB9B0\uB4DC\uD06C\uBE44\uC2A4\uD2B8","\uC694\uD2B8\uB97C \uC190\uAC00\uB77D \uD558\uB098\uB85C \uB300\uC694"],resort:["\uC774\uC0AC\uBCA8 \uD3F0\uD14C\uC778","\uC218\uAC74\uC73C\uB85C \uBC31\uC870\uB97C \uC811\uC5B4\uC694"],ocean:["\uB77C\uD504 \uB378\uAC00\uB3C4","\uB178\uC744\uC744 \uCE35\uBCC4\uB85C \uD314\uC544\uC694"],taco:["\uC5D8 \uB808\uC774","\uC774 \uB3D9\uB124\uC758 \uC720\uC77C\uD55C \uC655"],gift:["\uB3C4\uB9B0 \uD30C\uC774\uD06C","\uC0AC\uB9C9\uC5D0\uC11C \uC2A4\uB178\uBCFC 9,000\uAC1C\uB97C \uD314\uC558\uC5B4\uC694"],pawn:["\uB808\uB2C8 \uD06C\uB8E8\uC988","\uBB3C\uAC74\uB9C8\uB2E4 \uC2AC\uD508 \uC0AC\uC5F0\uC774 \uC788\uC5B4\uC694"],chapel:["\uC870\uC774 \uBAA9\uC0AC","4\uBD84\uC774\uBA74 \uBC18\uC9C0\uAE4C\uC9C0 \uB05D"],motel:["\uC5BC \uB3C4\uC2A8","\uBAA8\uB4E0 \uCC28 \uBC88\uD638\uB97C \uAE30\uC5B5\uD574\uC694"],buffet:["\uBE45 \uD2F0\uB098","\uC774\uAE34 \uC190\uB2D8\uC744 \uBCF8 \uC801\uC774 \uC5C6\uC5B4\uC694"],magic:["\uC704\uB300\uD55C \uB9D0\uB85C","\uC608\uC0B0\uC744 \uBC18\uC73C\uB85C \uC798\uB790\uC5B4\uC694"],arena:["\uBCA8 \uCF54\uCE58","\uACF5\uC5F0\uC744 \uC7A1\uAE30\uB3C4 \uC804\uC5D0 \uB9E4\uC9C4\uC2DC\uCF1C\uC694"],wheel:["\uC900 \uD30C\uD06C","\uACE0\uC18C\uACF5\uD3EC\uC99D, \uBE44\uBC00\uC774\uC5D0\uC694"],ace:["\uB3C4\uBBF8\uB2C9 \uC2A4\uD138\uB9C1","\uD558\uC6B0\uC2A4\uB294 \uB298 \uC6C3\uC5B4\uC694"]},up:{waffle:"\uAC13 \uAD6C\uC6B4 \uC640\uD50C\uCF58",wax:"\uBCF4\uB4DC \uC641\uC2A4 \uBB34\uB8CC",cortado:"5\uC13C\uD2B8 \uCEE4\uD53C \uC774\uC57C\uAE30",turbo:"\uB354 \uBE60\uB978 \uC81C\uD2B8\uC2A4\uD0A4",radio:"\uB0B4 \uB77C\uB514\uC624 \uBC29\uC1A1",oyster:"\uAD74 \uD574\uD53C \uC544\uC6CC",neon:"\uB354 \uD658\uD55C \uBD84\uD64D \uB124\uC628",dj:"\uC138\uACC4\uC801\uC778 DJ",regatta:"\uC5F0\uB840 \uC694\uD2B8 \uB300\uD68C",spa:"\uBC14\uB2E4 \uC55E \uC2A4\uD30C",helipad:"\uC625\uC0C1 \uD5EC\uAE30\uC7A5",tv:"\uD669\uAE08 \uC2DC\uAC04\uB300 TV \uC1FC",salsa:"\uC720\uB839 \uACE0\uCD94 \uC0B4\uC0AC",magnet:"\uD55C\uC815\uD310 \uC790\uC11D",guitar:"\uC804\uC124\uC758 \uAE30\uD0C0",limo:"\uBD84\uD64D \uB9AC\uBB34\uC9C4",pool:"\uD558\uD2B8 \uBAA8\uC591 \uC218\uC601\uC7A5",shrimp:"\uBB34\uD55C \uC0C8\uC6B0",tiger:"\uC0AC\uB77C\uC9C0\uB294 \uD638\uB791\uC774",jumbo:"\uC0AC\uBC29\uC744 \uB450\uB978 \uC2A4\uD06C\uB9B0",gondola:"\uC0F4\uD398\uC778 \uAC1D\uC2E4",floor:"\uCD5C\uACE0\uC561 \uC804\uC6A9\uCE35",legend:"\uC0B4\uC544 \uC788\uB294 \uC804\uC124"},rivs:{santos:["\uC0B0\uD1A0\uC2A4 \uBCA0\uAC00","\uD574\uBCC0 \uC8FC\uCC28\uC7A5\uC740 \uC804\uBD80 \uADF8\uC758 \uAC83"],bianca:["\uBE44\uC559\uCE74 \uD50C\uB85C\uB808\uC2A4","\uD074\uB7FD \uC14B, \uC7A0\uC740 \uC5C6\uC74C"],captain:["\uBAA8\uB85C \uC120\uC7A5","\uC694\uD2B8\uC5D0 \uB538\uB9B0 \uC694\uD2B8\uAC00 \uC788\uC5B4\uC694"],ruby:["\uB8E8\uBE44 \uB77C\uB8E8","\uC740\uD1F4\uD55C \uC1FC\uAC78, \uD604\uC5ED \uAC74\uBB3C\uC8FC"],colonel:["\uB300\uB839","\uBB34\uC2A8 \uB300\uB839\uC778\uC9C0\uB294 \uC544\uBB34\uB3C4 \uBAB0\uB77C\uC694"],house:["\uB354 \uD558\uC6B0\uC2A4","\uB298 \uC774\uACA8\uC694. \uC9C0\uAE08\uAE4C\uC9C0\uB294"]},goals:{city:"{0} \uC9C4\uCD9C\uD558\uAE30",own:"\uCEEC\uB809\uC158 {0}\uAC1C \uBAA8\uC73C\uAE30"},achs:{y1:"\uB9C8\uC774\uC560\uBBF8 \uC9C4\uCD9C",y2:"\uB77C\uC2A4\uBCA0\uC774\uAC70\uC2A4 \uC9C4\uCD9C",l3:"\uD574\uBCC0 \uC804\uCCB4 \uC18C\uC720",l4:"\uC2A4\uD2B8\uB9BD \uC804\uCCB4 \uC18C\uC720",k1:"\uCEEC\uB809\uC158 3\uAC1C",k2:"\uCEEC\uB809\uC158 \uC804\uBD80",d1:"\uD68C\uC0AC \uB9E4\uAC01",d2:"\uD68C\uC0AC 5\uBC88 \uB9E4\uAC01"},life:"\uB098\uC758 \uCEEC\uB809\uC158",lifeTip:"\uB098\uC5D0\uAC8C \uC8FC\uB294 \uC120\uBB3C\uC774\uC5D0\uC694. \uD558\uB098\uB9C8\uB2E4 \uD2B9\uBCC4\uD55C \uD6A8\uACFC\uAC00 \uC788\uACE0, \uD68C\uC0AC\uB97C \uD314\uC544\uB3C4 \uADF8\uB300\uB85C \uB0A8\uC544\uC694.",lux:{watch:["\uAE08\uC2DC\uACC4","\uC9C1\uC811 \uD314 \uB54C \uC218\uC785 \xD73"],coupe:["\uBE68\uAC04 \uCFE0\uD398","VIP \uD301 \xD72"],art:["\uCD94\uC0C1\uD654","\uBAA9\uD45C \uBCF4\uC0C1 \xD72"],piano:["\uADF8\uB79C\uB4DC \uD53C\uC544\uB178","\uB3C4\uC2DC \uC0AC\uAC74 \uC131\uACF5 \uD655\uB960 +10%"],speed:["\uBAA8\uD130 \uC694\uD2B8","\uC790\uB9AC\uB97C \uBE44\uC6CC\uB3C4 \uC218\uC785 100%"],sport:["\uAC80\uC740 \uC2A4\uD3EC\uCE20\uCE74","VIP \uD0DD\uC2DC\uAC00 \uB450 \uBC30 \uC790\uC8FC \uC640\uC694"],heli:["\uD5EC\uB9AC\uCF65\uD130","\uACBD\uB9E4\uAC00 \uB450 \uBC30 \uC790\uC8FC \uC5F4\uB824\uC694"],yacht:["\uC288\uD37C\uC694\uD2B8","\uBAA8\uB4E0 \uC218\uC785 \xD71.5"],pent:["\uD39C\uD2B8\uD558\uC6B0\uC2A4","\uBAA8\uB4E0 \uC218\uC785 \xD71.5"],jet:["\uC804\uC6A9\uAE30","\uBAA8\uB4E0 \uC0AC\uC5C5 25% \uBE68\uB77C\uC9D0"]},got:"{0}\uC744(\uB97C) \uC190\uC5D0 \uB123\uC5C8\uC5B4\uC694",legSure2:"\uBA85\uC131, \uCEEC\uB809\uC158, \uC5C5\uC801\uC740 \uB0A8\uC544\uC694. \uC0AC\uC5C5, \uB3C4\uC2DC, \uC9C1\uC6D0, \uD604\uAE08, \uC8FC\uC2DD\uC740 \uCC98\uC74C\uC73C\uB85C \uB3CC\uC544\uAC00\uC694.",ev:{storm:["\uD5C8\uB9AC\uCF00\uC778 \uC8FC\uC758\uBCF4","\uD558\uB298\uC774 \uCD08\uB85D\uC0C9\uC774 \uB410\uACE0 \uC575\uCEE4\uB294 \uC6B0\uBE44\uB97C \uC785\uC5C8\uB2E4.",[["\uCC3D\uBB38\uC744 \uD310\uC790\uB85C \uB9C9\uB294\uB2E4","{0} \uC9C0\uCD9C. \uC548\uC804\uD558\uAC8C 45\uCD08\uAC04 \uC218\uC785 \xD74"],["\uD5C8\uB9AC\uCF00\uC778 \uD30C\uD2F0\uB97C \uC5F0\uB2E4","{1}: 40\uCD08\uAC04 \uC218\uC785 \xD77. \uC2E4\uD328\uD558\uBA74 \uCC3D\uBB38\uAC12\uC744 \uB0B8\uB2E4"]],"\uD0DC\uD48D\uC740 \uBC14\uB2E4\uB85C \uAEBE\uC600\uB2E4. \uD30C\uD2F0\uB294 \uACC4\uC18D\uB410\uB2E4.","\uC57C\uC790\uC218\uAC00 \uC815\uBB38\uC73C\uB85C \uB4E4\uC5B4\uC654\uB2E4.","\uD574\uBCC0\uC5D0\uC11C \uC720\uC77C\uD558\uAC8C \uB9C8\uB978 \uBC29\uC73C\uB85C \uBAA8\uB450 \uBAA8\uC600\uB2E4."],spring:["\uBD04\uBC29\uD559","\uB300\uD559\uC0DD \uC0AC\uBC31 \uBA85, \uC218\uAC74\uC740 \uD55C \uC7A5.",[["\uBB38\uC744 \uC804\uBD80 \uC5F0\uB2E4","8\uCD08 \uB3D9\uC548 \uB9C8\uAD6C \uB204\uB974\uC138\uC694"],["\uBB38\uC9C0\uAE30\uB97C \uACE0\uC6A9\uD55C\uB2E4","{0} \uC9C0\uCD9C. 50\uCD08\uAC04 \uC218\uC785 \xD73"]],"","","\uC904\uC774 \uBC18\uB4EF\uD558\uB2E4. \uBE44\uACB0\uC740 \uC544\uBB34\uB3C4 \uBAA8\uB978\uB2E4."],dolphin:["\uB3CC\uACE0\uB798\uAC00 \uB098\uD0C0\uB0AC\uB2E4","\uC628 \uAC00\uC871\uC774 \uAC00\uAC8C \uBC14\uB85C \uC55E\uAE4C\uC9C0 \uC654\uB2E4.",[["\uC758\uC790\uB9CC \uC870\uC6A9\uD788 \uB0B4\uB193\uB294\uB2E4","{1}: 40\uCD08\uAC04 \uC218\uC785 \xD75"],["\uBC30\uD45C\uB97C \uD310\uB2E4","\uBC14\uB85C {0} \uBC1B\uAE30"]],"\uC5B4\uB450\uC6CC\uC9C8 \uB54C\uAE4C\uC9C0 \uBA38\uBB3C\uB800\uB2E4. \uC190\uB2D8\uB3C4.","\uB5A0\uB0AC\uB2E4. \uC190\uB2D8\uB3C4.","\uB2E4\uB4E4 \uC9C0\uB290\uB7EC\uBBF8 \uD558\uB098\uCBE4\uC740 \uBD24\uB2E4."],whale:["\uD070\uC190\uC774 \uB3C4\uCC29\uD588\uB2E4","\uAE30\uC0AC\uC5D0\uAC8C \uD301\uC73C\uB85C \uC2DC\uACC4\uB97C \uC900\uB2E4.",[["\uCD5C\uACE0\uB85C \uBAA8\uC2E0\uB2E4","{0} \uC9C0\uCD9C. {1}: 35\uCD08\uAC04 \uC218\uC785 \xD710"],["\uC815\uC911\uD558\uAC8C \uB300\uD55C\uB2E4","45\uCD08\uAC04 \uC218\uC785 \xD72"]],"\uCE5C\uAD6C \uC5F4\uD55C \uBA85\uC744 \uB370\uB824\uC654\uB2E4.","\uB85C\uBE44\uC5D0\uC11C \uC7A0\uB4E4\uC5C8\uB2E4.","\uD3C9\uBC94\uD574\uC11C \uC88B\uC558\uB2E4\uACE0 \uD55C\uB2E4."],dust:["\uBAA8\uB798 \uD3ED\uD48D","\uC0AC\uB9C9\uC774 \uB180\uB7EC \uC628\uB2E4.",[["\uBB38\uC744 \uAF2D \uB2EB\uB294\uB2E4","{0} \uC9C0\uCD9C. 45\uCD08\uAC04 \uC218\uC785 \xD73"],["\uACC4\uC18D \uC601\uC5C5\uD55C\uB2E4","{1}: 35\uCD08\uAC04 \uC218\uC785 \xD76. \uC2E4\uD328\uD558\uBA74 \uCCAD\uC18C\uBE44\uB97C \uB0B8\uB2E4"]],"\uBCF4\uC774\uB294 \uBD88\uBE5B\uC774 \uC6B0\uB9AC \uAC00\uAC8C\uBFD0\uC774\uC5C8\uB2E4.","\uD53C\uC544\uB178\uC5D0 \uBAA8\uB798\uAC00 \uB4E4\uC5B4\uAC14\uB2E4. \uC5B4\uB514\uC5D0\uB098 \uB4E4\uC5B4\uAC14\uB2E4.","\uC774\uBC31 \uBA85\uC774 \uC548\uC5D0\uC11C \uD3ED\uD48D\uC744 \uAE30\uB2E4\uB838\uB2E4."],king:["\uB85C\uD070\uB864 \uC655\uB4E4\uC758 \uBAA8\uC784","\uD770 \uC810\uD504\uC288\uD2B8\uB97C \uC785\uC740 \uB0A8\uC790 \uC0BC\uBC31 \uBA85\uC774 \uC810\uC2EC\uC744 \uC6D0\uD55C\uB2E4.",[["\uB178\uB798\uB85C \uAC12\uC744 \uCE58\uB974\uAC8C \uD55C\uB2E4","{1}: 40\uCD08\uAC04 \uC218\uC785 \xD76"],["\uC815\uAC00\uB97C \uBC1B\uB294\uB2E4","\uBC14\uB85C {0} \uBC1B\uAE30"]],"\uC0BC\uBC31 \uBA85\uC758 \uD569\uCC3D. \uAC70\uB9AC\uAC00 \uBA48\uCDC4\uB2E4.","\uC74C\uC744 \uB05D\uB0B4 \uBABB \uB9DE\uCDC4\uB2E4.","\uB300\uB2E8\uD788 \uAC10\uC0AC\uD569\uB2C8\uB2E4."]}}};var Xd={title:"SKYLINE",sub:"\u30DB\u30C3\u30C8\u30C9\u30C3\u30B0\u306E\u5C4B\u53F0\u304B\u3089\u3001\u8857\u3092\u307E\u308B\u3054\u3068\u624B\u306B\u5165\u308C\u3088\u3046\u3002",play:"$10 \u3067\u59CB\u3081\u308B",cont:"\u7D9A\u3051\u308B",load:"\u8857\u3092\u8AAD\u307F\u8FBC\u307F\u4E2D",sec:"/ \u79D2",worth:"\u7D14\u8CC7\u7523",rank:"\u8857\u306E\u9806\u4F4D",demo:"\u4F53\u9A13\u7248",tabs:{biz:"\u4E8B\u696D",staff:"\u30B9\u30BF\u30C3\u30D5",up:"\u6539\u826F",deal:"\u53D6\u5F15",life:"\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3",leg:"\u30EC\u30AC\u30B7\u30FC"},city:{ny:"\u30CB\u30E5\u30FC\u30E8\u30FC\u30AF",mia:"\u30DE\u30A4\u30A2\u30DF",veg:"\u30E9\u30B9\u30D9\u30AC\u30B9"},cityD:{ny:"\u3059\u3079\u3066\u306E\u59CB\u307E\u308A",mia:"\u5915\u713C\u3051\u3068\u6D77\u3068\u30CD\u30AA\u30F3",veg:"\u7720\u3089\u306A\u3044\u8857"},map:"\u79FB\u52D5",here:"\u73FE\u5728\u5730",go:"\u884C\u304F",look:"\u898B\u3066\u56DE\u308B",openc:"\u9032\u51FA\u3059\u308B",opened:"{0}\u306B\u9032\u51FA\u3057\u307E\u3057\u305F",lockb:"\u5148\u306B\u9032\u51FA\u3059\u308B\u3068\u3001\u3053\u3053\u3067\u5546\u58F2\u3067\u304D\u307E\u3059",also:"\u307B\u304B\u306E\u8857\u306E\u53CE\u5165\uFF1A{0} / \u79D2",travel:"{0}\u3078\u79FB\u52D5\u4E2D",needMia:"\u5148\u306B\u30DE\u30A4\u30A2\u30DF\u3078\u9032\u51FA\u3057\u3088\u3046",buy:"\u8CFC\u5165",max:"\u6700\u5927",next:"\u6B21\u307E\u3067",lv:"Lv",forsale:"\u58F2\u308A\u51FA\u3057\u4E2D",open:"\u8CB7\u53CE",hire:"\u96C7\u3046",promote:"\u6607\u9032",full:"\u6700\u9AD8\u30E9\u30F3\u30AF",every:"\xB7 {0}\u79D2\u3054\u3068",at:"Lv {1} \u3067\u53CE\u5165 \xD7{0}",needBiz:"\u5148\u306B\u4E8B\u696D\u3092\u624B\u306B\u5165\u308C\u3088\u3046",newLook:"{0}\u304C\u30EA\u30CB\u30E5\u30FC\u30A2\u30EB",close:"\u9589\u3058\u308B",ok:"OK",claim:"\u53D7\u3051\u53D6\u308B",biz:{cart:"\u30DB\u30C3\u30C8\u30C9\u30C3\u30B0\u5C4B\u53F0",coffee:"\u30B3\u30FC\u30CA\u30FC\u30B3\u30FC\u30D2\u30FC",burger:"\u30D7\u30E9\u30A4\u30E0\u30D0\u30FC\u30AC\u30FC",pizza:"\u30C8\u30CB\u30FC\u30BA\u30D4\u30B6",market:"24\u6642\u9593\u30DE\u30FC\u30B1\u30C3\u30C8",diner:"\u30ED\u30FC\u30B8\u30FC\u30BA\u30C0\u30A4\u30CA\u30FC",theater:"\u30A8\u30F3\u30D1\u30A4\u30A2\u5287\u5834",bank:"\u30D5\u30A1\u30FC\u30B9\u30C8\u30E6\u30CB\u30AA\u30F3\u9280\u884C",hotel:"\u30EA\u30FC\u30B8\u30A7\u30F3\u30C8\u30DB\u30C6\u30EB",tower:"\u30B9\u30AB\u30A4\u30E9\u30A4\u30F3\u30BF\u30EF\u30FC",cone:"\u30A2\u30A4\u30B9\u30AF\u30EA\u30FC\u30E0\u5C4B\u53F0",surf:"\u30A6\u30A7\u30FC\u30D6\u30E9\u30A4\u30C0\u30FC",habana:"\u30AB\u30D5\u30A7\u30FB\u30CF\u30D0\u30CA",jet:"\u30B8\u30A7\u30C3\u30C8\u30B9\u30AD\u30FC\u8CB8\u51FA",marlin:"\u30D6\u30EB\u30FC\u30DE\u30FC\u30EA\u30F3\u30B0\u30EA\u30EB",coral:"\u30B3\u30FC\u30E9\u30EB\u30DB\u30C6\u30EB",club:"\u30AF\u30E9\u30D6\u30FB\u30DF\u30E9\u30FC\u30B8\u30E5",marina:"\u30B5\u30F3\u30BB\u30C3\u30C8\u30DE\u30EA\u30FC\u30CA",resort:"\u30D1\u30FC\u30E0\u30ED\u30A4\u30E4\u30EB\u30EA\u30BE\u30FC\u30C8",ocean:"\u30AA\u30FC\u30B7\u30E3\u30F3\u30EF\u30F3\u30BF\u30EF\u30FC",taco:"\u30BF\u30B3\u30B9\u30FB\u30A8\u30EB\u30FB\u30EC\u30A4",gift:"\u304A\u307F\u3084\u3052\u5E97",pawn:"\u30E9\u30C3\u30AD\u30FC\u8CEA\u5E97",chapel:"\u30E9\u30C3\u30AD\u30FC\u30CF\u30FC\u30C8\u6559\u4F1A",motel:"\u30B9\u30BF\u30FC\u30C7\u30E5\u30FC\u30F3\u30E2\u30FC\u30C6\u30EB",buffet:"\u30D3\u30C3\u30B0\u30D5\u30A9\u30FC\u30AF\u30D3\u30E5\u30C3\u30D5\u30A7",magic:"\u30DE\u30FC\u30ED\u9B54\u8853\u5287\u5834",arena:"\u30C7\u30B6\u30FC\u30C8\u30A2\u30EA\u30FC\u30CA",wheel:"\u5927\u89B3\u89A7\u8ECA",ace:"\u30B4\u30FC\u30EB\u30C7\u30F3\u30A8\u30FC\u30B9"},mgr:{cart:["\u30B5\u30EB\u30FB\u30ED\u30DE\u30FC\u30CE","\u30D1\u30F3\u3092\u7126\u304C\u3057\u305F\u3053\u3068\u304C\u306A\u3044"],coffee:["\u30DF\u30A2\u30FB\u30C1\u30A7\u30F3","\u5E38\u9023\u306E\u540D\u524D\u3092\u5168\u90E8\u899A\u3048\u3066\u3044\u308B"],burger:["\u30C7\u30A3\u30B7\u30E7\u30FC\u30F3\u30FB\u30AB\u30FC\u30BF\u30FC","\u30DF\u30C3\u30C9\u30BF\u30A6\u30F3\u6700\u901F\u306E\u30B0\u30EA\u30EB"],pizza:["\u30C8\u30CB\u30FC\u30FB\u30D3\u30A2\u30F3\u30AD2\u4E16","\u7236\u306E\u30EC\u30B7\u30D4\u3001\u81EA\u5206\u306E\u5024\u6BB5"],market:["\u30D7\u30EA\u30E4\u30FB\u30D1\u30C6\u30EB","2019\u5E74\u304B\u3089\u5BDD\u3066\u3044\u306A\u3044"],diner:["\u30ED\u30FC\u30B8\u30FC\u30FB\u30DE\u30ED\u30FC\u30F3","\u8AB0\u3067\u3082\u300C\u30CF\u30CB\u30FC\u300D\u3068\u547C\u3076"],theater:["\u30D3\u30AF\u30BF\u30FC\u30FB\u30D8\u30A4\u30EB","\u521D\u65E5\u306F\u3044\u3064\u3082\u6CE3\u304F"],bank:["\u30A8\u30EC\u30CE\u30A2\u30FB\u30A6\u30A3\u30C3\u30C8\u30ED\u30C3\u30AF","\u8A08\u7B97\u6A5F\u3088\u308A\u901F\u3044"],hotel:["\u30DE\u30EB\u30BB\u30EB\u30FB\u30C7\u30E5\u30DC\u30EF","\u3069\u306E\u5E97\u306E\u5E2D\u3082\u53D6\u308C\u308B"],tower:["\u30CA\u30AA\u30DF\u30FB\u30D6\u30EB\u30C3\u30AF\u30B9","\u672A\u6765\u306E\u30E9\u30A4\u30D0\u30EB"],cone:["\u30EB\u30B9\u30FB\u30E2\u30EC\u30CE","\u30C8\u30C3\u30D4\u30F3\u30B0\u306F\u4E00\u5EA6\u3060\u3051\u7121\u6599"],surf:["\u30AB\u30A4\u30FB\u30CA\u30B3\u30A2","\u3044\u3044\u6CE2\u306E\u65E5\u306F\u9045\u523B\u3059\u308B"],habana:["\u30ED\u30FC\u30B5\u304A\u3070\u3042\u3061\u3083\u3093","\u7A7A\u8179\u306E\u307E\u307E\u3067\u306F\u5E30\u3055\u306A\u3044"],jet:["\u30C7\u30C3\u30AF\u30B9\u30FB\u30EA\u30D0\u30FC\u30B9","\u306A\u304F\u3057\u305F\u306E\u306F2\u53F0\u3060\u3051"],marlin:["\u30BD\u30EB\u8239\u9577","\u8A71\u3059\u305F\u3073\u306B\u9B5A\u304C\u5927\u304D\u304F\u306A\u308B"],coral:["\u30D3\u30D3\u30A2\u30F3\u30FB\u30E9\u30FC\u30AF","12\u53F7\u5BA4\u306E\u5BA2\u3092\u77E5\u3063\u3066\u3044\u308B"],club:["DJ\u30DF\u30E9\u30FC\u30B8\u30E5","\u663C\u9593\u306B\u898B\u305F\u4EBA\u306F\u3044\u306A\u3044"],marina:["\u30AA\u30C3\u30C8\u30FC\u30FB\u30EA\u30F3\u30C9\u30AF\u30F4\u30A3\u30B9\u30C8","\u6307\u4E00\u672C\u3067\u30E8\u30C3\u30C8\u3092\u505C\u3081\u308B"],resort:["\u30A4\u30B6\u30D9\u30EB\u30FB\u30D5\u30A9\u30F3\u30C6\u30FC\u30CC","\u30BF\u30AA\u30EB\u3067\u767D\u9CE5\u3092\u6298\u308B"],ocean:["\u30E9\u30D5\u30FB\u30C7\u30EB\u30AC\u30C9","\u5915\u65E5\u3092\u968E\u3054\u3068\u306B\u58F2\u308B"],taco:["\u30A8\u30EB\u30FB\u30EC\u30A4","\u3053\u306E\u8857\u3067\u552F\u4E00\u306E\u738B"],gift:["\u30C9\u30EA\u30FC\u30F3\u30FB\u30D1\u30A4\u30AF","\u7802\u6F20\u3067\u30B9\u30CE\u30FC\u30C9\u30FC\u30E0\u30929,000\u500B\u58F2\u3063\u305F"],pawn:["\u30EC\u30CB\u30FC\u30FB\u30AF\u30EB\u30FC\u30BA","\u3069\u306E\u54C1\u306B\u3082\u60B2\u3057\u3044\u8A71\u304C\u3042\u308B"],chapel:["\u30B8\u30E7\u30A4\u7267\u5E2B","4\u5206\u3001\u6307\u8F2A\u8FBC\u307F"],motel:["\u30A2\u30FC\u30EB\u30FB\u30C9\u30FC\u30BD\u30F3","\u30CA\u30F3\u30D0\u30FC\u3092\u5168\u90E8\u899A\u3048\u3066\u3044\u308B"],buffet:["\u30D3\u30C3\u30B0\u30FB\u30C6\u30A3\u30CA","\u52DD\u3063\u305F\u5BA2\u3092\u898B\u305F\u3053\u3068\u304C\u306A\u3044"],magic:["\u5049\u5927\u306A\u308B\u30DE\u30FC\u30ED","\u4E88\u7B97\u3092\u771F\u3063\u4E8C\u3064\u306B\u5207\u3063\u305F"],arena:["\u30D9\u30EB\u30B3\u30FC\u30C1","\u516C\u6F14\u304C\u6C7A\u307E\u308B\u524D\u306B\u5B8C\u58F2\u3055\u305B\u308B"],wheel:["\u30B8\u30E5\u30FC\u30F3\u30FB\u30D1\u30FC\u30AF","\u9AD8\u6240\u6050\u6016\u75C7\u306A\u306E\u306F\u79D8\u5BC6"],ace:["\u30C9\u30DF\u30CB\u30AF\u30FB\u30B9\u30BF\u30FC\u30EA\u30F3\u30B0","\u30AB\u30B8\u30CE\u306F\u3044\u3064\u3082\u7B11\u9854"]},mtip:"\u30DE\u30CD\u30FC\u30B8\u30E3\u30FC\u306F\u7559\u5B88\u4E2D\u3082\u4EE3\u308F\u308A\u306B\u55B6\u696D\u3057\u307E\u3059\u3002\u6607\u9032\u3059\u308B\u305F\u3073\u306B25%\u901F\u304F\u306A\u308A\u307E\u3059\u3002",up:{mustard:"\u79D8\u4F1D\u306E\u30DE\u30B9\u30BF\u30FC\u30C9",beans:"\u7523\u5730\u9650\u5B9A\u306E\u8C46",grill:"\u92F3\u9244\u306E\u30B0\u30EA\u30EB",bun:"\u713C\u304D\u305F\u3066\u30D6\u30EA\u30AA\u30C3\u30B7\u30E5",oven:"\u77F3\u70AD\u7AAF",card:"\u8857\u3058\u3085\u3046\u306E\u30DD\u30A4\u30F3\u30C8\u30AB\u30FC\u30C9",fridge:"\u5927\u578B\u51B7\u8535\u5EAB",latte:"\u30E9\u30C6\u30A2\u30FC\u30C8\u5927\u4F1A",jukebox:"\u30D3\u30F3\u30C6\u30FC\u30B8\u306E\u30B8\u30E5\u30FC\u30AF\u30DC\u30C3\u30AF\u30B9",secret:"\u88CF\u30E1\u30CB\u30E5\u30FC",ads:"\u770B\u677F\u5E83\u544A",screen:"\u5DE8\u5927\u30B9\u30AF\u30EA\u30FC\u30F3",slice:"1\u30C9\u30EB\u30D4\u30B6\u306E\u591C",vault:"\u3082\u3063\u3068\u5927\u304D\u306A\u91D1\u5EAB",night:"\u6DF1\u591C\u914D\u9054",app:"\u30EF\u30F3\u30BF\u30C3\u30D7\u6CE8\u6587",suite:"\u30DA\u30F3\u30C8\u30CF\u30A6\u30B9\u5BA2\u5BA4",pie:"\u540D\u7269\u30C1\u30A7\u30EA\u30FC\u30D1\u30A4",oscars:"\u6388\u8CDE\u5F0F\u306E\u591C",antenna:"\u653E\u9001\u30A2\u30F3\u30C6\u30CA",bond:"\u5E02\u50B5\u306E\u7A93\u53E3",brand:"\u8AB0\u3082\u304C\u77E5\u308B\u540D\u524D",waffle:"\u713C\u304D\u305F\u3066\u30EF\u30C3\u30D5\u30EB\u30B3\u30FC\u30F3",wax:"\u30DC\u30FC\u30C9\u30EF\u30C3\u30AF\u30B9\u7121\u6599",cortado:"5\u30BB\u30F3\u30C8\u30B3\u30FC\u30D2\u30FC\u306E\u8A71",turbo:"\u901F\u3044\u30B8\u30A7\u30C3\u30C8\u30B9\u30AD\u30FC",radio:"\u81EA\u5206\u306E\u30E9\u30B8\u30AA\u756A\u7D44",oyster:"\u7261\u8823\u306E\u30CF\u30C3\u30D4\u30FC\u30A2\u30EF\u30FC",neon:"\u3082\u3063\u3068\u660E\u308B\u3044\u30D4\u30F3\u30AF\u30CD\u30AA\u30F3",dj:"\u4E16\u754C\u7684\u306ADJ",regatta:"\u6052\u4F8B\u30E8\u30C3\u30C8\u30EC\u30FC\u30B9",spa:"\u6D77\u8FBA\u306E\u30B9\u30D1",helipad:"\u5C4B\u4E0A\u30D8\u30EA\u30DD\u30FC\u30C8",tv:"\u30B4\u30FC\u30EB\u30C7\u30F3\u30BF\u30A4\u30E0\u306E\u756A\u7D44",salsa:"\u6FC0\u8F9B\u30B5\u30EB\u30B5",magnet:"\u9650\u5B9A\u30DE\u30B0\u30CD\u30C3\u30C8",guitar:"\u4F1D\u8AAC\u306E\u30AE\u30BF\u30FC",limo:"\u30D4\u30F3\u30AF\u306E\u30EA\u30E0\u30B8\u30F3",pool:"\u30CF\u30FC\u30C8\u5F62\u30D7\u30FC\u30EB",shrimp:"\u30A8\u30D3\u98DF\u3079\u653E\u984C",tiger:"\u6D88\u3048\u308B\u30C8\u30E9",jumbo:"360\u5EA6\u30B9\u30AF\u30EA\u30FC\u30F3",gondola:"\u30B7\u30E3\u30F3\u30D1\u30F3\u5BA2\u5BA4",floor:"\u9AD8\u984D\u30D5\u30ED\u30A2",legend:"\u751F\u3051\u308B\u4F1D\u8AAC"},allb:"\u5168\u4E8B\u696D \xD7{0}",oneb:"{0} \xD7{1}",noUp:"\u307E\u3060\u65B0\u3057\u3044\u3082\u306E\u306F\u3042\u308A\u307E\u305B\u3093\u3002\u4E8B\u696D\u3092\u5897\u3084\u3057\u307E\u3057\u3087\u3046\u3002",auc:"\u4E0D\u52D5\u7523\u30AA\u30FC\u30AF\u30B7\u30E7\u30F3",aucWait:"\u6B21\u306E\u30AA\u30FC\u30AF\u30B7\u30E7\u30F3\u307E\u3067 {0}",aucNow:"{0}\u304C\u51FA\u54C1\u4E2D",aucGo:"\u53C2\u52A0\u3059\u308B",lots:{garage:"\u7ACB\u4F53\u99D0\u8ECA\u5834",billboard:"\u89D2\u306E\u770B\u677F",warehouse:"\u30EC\u30C3\u30C9\u30D5\u30C3\u30AF\u306E\u5009\u5EAB",brownstone:"\u30D6\u30E9\u30A6\u30F3\u30B9\u30C8\u30FC\u30F3\u306E\u5BB6",rooftop:"\u30EB\u30FC\u30D5\u30C8\u30C3\u30D7\u30D0\u30FC",pier:"\u53E4\u3044\u30D5\u30A7\u30EA\u30FC\u685F\u6A4B",gallery:"\u30A2\u30FC\u30C8\u30AE\u30E3\u30E9\u30EA\u30FC",subway:"\u5730\u4E0B\u9244\u306E\u5546\u5E97\u8857",stadium:"\u30B9\u30BF\u30B8\u30A2\u30E0\u306E\u7279\u7B49\u5E2D",island:"\u30D7\u30E9\u30A4\u30D9\u30FC\u30C8\u30A2\u30A4\u30E9\u30F3\u30C9"},lotFx:"\u5168\u53CE\u5165 \xD7{0}\uFF08\u6C38\u4E45\uFF09",bid:"{0} \u3067\u5165\u672D",pass:"\u3084\u3081\u3066\u304A\u304F",lead:"\u3042\u306A\u305F\u304C\u6700\u9AD8\u984D\u3067\u3059",other:"{0}\uFF1A{1}",once:"\u307B\u304B\u306B\u3044\u307E\u305B\u3093\u304B\u2026",twice:"\u3088\u308D\u3057\u3044\u3067\u3059\u306D\u2026",sold:"\u843D\u672D\uFF01",won:"{0}\u3092\u624B\u306B\u5165\u308C\u307E\u3057\u305F",lost:"{0}\u304C {1} \u3067\u843D\u672D",allLots:"\u8857\u306E\u7269\u4EF6\u3092\u3059\u3079\u3066\u624B\u306B\u5165\u308C\u307E\u3057\u305F\u3002",riv:"\u30E9\u30A4\u30D0\u30EB\u3092\u8CB7\u53CE",rivs:{pete:["\u5C4B\u53F0\u306E\u30D4\u30FC\u30C8","\u96E8\u306E\u65E5\u306F\u5098\u3092\u58F2\u308B"],gina:["\u30B8\u30FC\u30CA\u30FB\u30EB\u30C3\u30BD","\u30B3\u30A4\u30F3\u30E9\u30F3\u30C9\u30EA\u30FC3\u8ED2\u3001\u4E21\u66FF\u306A\u3057"],moe:["\u30E2\u30FC\u30FB\u30D5\u30A7\u30EB\u30C9\u30DE\u30F3","\u30AF\u30A4\u30FC\u30F3\u30BA\u306E\u30DE\u30C3\u30C8\u30EC\u30B9\u738B"],vance:["\u30F4\u30A1\u30F3\u30B9\u30FB\u30DD\u30FC\u30BF\u30FC","\u8ECA\u3092\u505C\u3081\u3001\u8ECA\u3092\u96C6\u3081\u308B"],duke:["\u30C7\u30E5\u30FC\u30AF\u30FB\u30AD\u30E3\u30E9\u30CF\u30F3","\u6CE2\u6B62\u5834\u306E\u4E3B\u3068\u3044\u3046\u5642"],lena:["\u30EC\u30CA\u30FB\u30F4\u30A9\u30B9","\u30D3\u30EB\u3092\u8857\u533A\u3054\u3068\u8CB7\u3046"],roth:["\u30ED\u30B9\u5144\u5F1F","\u53E3\u3092\u304D\u304B\u306A\u3044\u4EF2"],ivy:["\u30A2\u30A4\u30D3\u30FC\u30FB\u30B1\u30F3\u30B8\u30F3\u30C8\u30F3","\u53E4\u3044\u8CA1\u7523\u3001\u3082\u3063\u3068\u53E4\u3044\u6068\u307F"],sterling:["\u30B9\u30BF\u30FC\u30EA\u30F3\u30B0\u30FB\u30B0\u30EB\u30FC\u30D7","\u5F01\u8B77\u58EB40\u4EBA\u3001\u8A08\u753B\u306F1\u3064"],augusta:["\u30AA\u30FC\u30AC\u30B9\u30BF\u30FB\u30AF\u30EC\u30FC\u30F3","\u3053\u306E\u666F\u8272\u306E\u534A\u5206\u3092\u5EFA\u3066\u305F"],santos:["\u30B5\u30F3\u30C8\u30B9\u30FB\u30D9\u30AC","\u6D77\u8FBA\u306E\u99D0\u8ECA\u5834\u306F\u5168\u90E8\u5F7C\u306E\u3082\u306E"],bianca:["\u30D3\u30A2\u30F3\u30AB\u30FB\u30D5\u30ED\u30FC\u30EC\u30B9","\u30AF\u30E9\u30D63\u8ED2\u3001\u7761\u7720\u30BC\u30ED"],captain:["\u30E2\u30ED\u30FC\u8239\u9577","\u30E8\u30C3\u30C8\u304C\u30E8\u30C3\u30C8\u3092\u6301\u3063\u3066\u3044\u308B"],ruby:["\u30EB\u30D3\u30FC\u30FB\u30E9\u30EB\u30FC","\u5143\u30B7\u30E7\u30FC\u30AC\u30FC\u30EB\u3001\u73FE\u5F79\u5927\u5BB6"],colonel:["\u5927\u4F50","\u4F55\u306E\u5927\u4F50\u304B\u306F\u8AB0\u3082\u77E5\u3089\u306A\u3044"],house:["\u30B6\u30FB\u30CF\u30A6\u30B9","\u3044\u3064\u3082\u52DD\u3064\u3002\u4ECA\u307E\u3067\u306F"]},rivNeed:"\u5148\u306B\u7D14\u8CC7\u7523 {0} \u3092\u8D85\u3048\u3088\u3046",rivBuy:"\u8CB7\u53CE",rivFx:"\u5168\u53CE\u5165 \xD71.2",rivDone:"{0}\u3092\u8CB7\u53CE\u3057\u307E\u3057\u305F",stk:"\u682A\u5F0F\u5E02\u5834",stks:{HTDG:"\u30DB\u30C3\u30C8\u30C7\u30A3\u30AE\u30C6\u30A3\u98DF\u54C1",BRKL:"\u30D6\u30EB\u30C3\u30AF\u30EA\u30F3\u30FB\u30D6\u30EA\u30C3\u30AF\u30B9",NEON:"\u30CD\u30AA\u30F3\u30E1\u30C7\u30A3\u30A2",GOTH:"\u30B4\u30C3\u30B5\u30E0\u9244\u9053",MOON:"\u30E0\u30FC\u30F3\u30B7\u30E7\u30C3\u30C8\u7814\u7A76\u6240"},stkNote:"\u67B6\u7A7A\u306E\u4F1A\u793E\u3068\u30B2\u30FC\u30E0\u5185\u306E\u304A\u91D1\u3067\u3059\u3002\u4FA1\u683C\u306F\u30E9\u30F3\u30C0\u30E0\u306B\u52D5\u304D\u307E\u3059\u3002",sell:"\u58F2\u308B",hold:"\u4FDD\u6709 {0}",noHold:"\u4FDD\u6709\u306A\u3057",news:[["{0}\u3001\u4E88\u60F3\u3092\u5927\u304D\u304F\u4E0A\u56DE\u308B",1],["{0}\u3001\u5927\u578B\u5951\u7D04\u3092\u7DE0\u7D50",1],["{0}\u3001\u4EBA\u6C17\u5546\u54C1\u3092\u56DE\u53CE",-1],["{0}\u306E\u793E\u9577\u3001\u751F\u653E\u9001\u3067\u8F9E\u4EFB",-1],["\u5642\uFF1A\u8AB0\u304B\u304C{0}\u3092\u8CB7\u3044\u96C6\u3081\u3066\u3044\u308B",1],["{0}\u306E\u5009\u5EAB\u304C\u6D78\u6C34",-1]],goals:{lv1:"{0}\u3092\u958B\u304F",lv:"{0}\u3092 Lv {1} \u306B\u3059\u308B",mg:"{0}\u306E\u30DE\u30CD\u30FC\u30B8\u30E3\u30FC\u3092\u96C7\u3046",up:"\u300C{0}\u300D\u3092\u8CB7\u3046",ev:"\u8857\u306E\u51FA\u6765\u4E8B\u3092{0}\u56DE\u3055\u3070\u304F",trade:"\u682A\u3092\u58F2\u8CB7\u3059\u308B",win:"\u30AA\u30FC\u30AF\u30B7\u30E7\u30F3\u3067{0}\u56DE\u52DD\u3064",win1:"\u30AA\u30FC\u30AF\u30B7\u30E7\u30F3\u3067\u52DD\u3064",vip:"VIP\u30BF\u30AF\u30B7\u30FC\u3092{0}\u56DE\u3064\u304B\u307E\u3048\u308B",riv:"\u30E9\u30A4\u30D0\u30EB\u3092{0}\u4EBA\u8CB7\u53CE\u3059\u308B",riv1:"\u30E9\u30A4\u30D0\u30EB\u30921\u4EBA\u8CB7\u53CE\u3059\u308B",sold:"\u4F1A\u793E\u3092\u58F2\u5374\u3059\u308B",city:"{0}\u306B\u9032\u51FA\u3059\u308B",own:"\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3\u3092{0}\u500B\u96C6\u3081\u308B"},leg:"\u4F1A\u793E\u3092\u58F2\u5374",legTxt:"\u4F1A\u793E\u3092\u58F2\u308A\u3001\u5C4B\u53F0\u304B\u3089\u3084\u308A\u76F4\u3057\u307E\u3059\u3002\u540D\u58F0\u306F\u6B8B\u308A\u30011\u30DD\u30A4\u30F3\u30C8\u3054\u3068\u306B\u5168\u53CE\u5165\u304C\u6C38\u4E45\u306B5%\u5897\u3048\u307E\u3059\u3002",legHave:"\u540D\u58F0 {0}",legGain:"\u4ECA\u58F2\u308B\u3068\u540D\u58F0 +{0}",legNo:"\u3082\u3046\u5C11\u3057\u7A3C\u3050\u3068\u8CB7\u3044\u624B\u304C\u73FE\u308C\u307E\u3059\u3002",legSure:"\u3059\u3079\u3066\u58F2\u308A\u307E\u3059\u304B\uFF1F",legSure2:"\u540D\u58F0\u3001\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3\u3001\u5B9F\u7E3E\u306F\u6B8B\u308A\u307E\u3059\u3002\u4E8B\u696D\u3001\u8857\u3001\u30B9\u30BF\u30C3\u30D5\u3001\u73FE\u91D1\u3001\u682A\u306F\u6700\u521D\u306B\u623B\u308A\u307E\u3059\u3002",legYes:"\u3059\u3079\u3066\u58F2\u308B",cancel:"\u307E\u3060",ach:"\u5B9F\u7E3E",achFx:"1\u3064\u3054\u3068\u306B\u53CE\u5165 +2%",life:"\u30DE\u30A4\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3",lifeTip:"\u81EA\u5206\u3078\u306E\u3054\u307B\u3046\u3073\u3002\u305D\u308C\u305E\u308C\u306B\u52B9\u679C\u304C\u3042\u308A\u3001\u4F1A\u793E\u3092\u58F2\u3063\u3066\u3082\u6B8B\u308A\u307E\u3059\u3002",lux:{watch:["\u91D1\u306E\u8155\u6642\u8A08","\u624B\u58F2\u308A\u306E\u53CE\u5165 \xD73"],coupe:["\u8D64\u3044\u30AF\u30FC\u30DA","VIP\u30C1\u30C3\u30D7 \xD72"],art:["\u62BD\u8C61\u753B","\u76EE\u6A19\u306E\u5831\u916C \xD72"],piano:["\u30B0\u30E9\u30F3\u30C9\u30D4\u30A2\u30CE","\u51FA\u6765\u4E8B\u306E\u6210\u529F\u7387 +10%"],speed:["\u30E2\u30FC\u30BF\u30FC\u30E8\u30C3\u30C8","\u7559\u5B88\u4E2D\u3082\u53CE\u5165100%"],sport:["\u9ED2\u3044\u30B9\u30DD\u30FC\u30C4\u30AB\u30FC","VIP\u30BF\u30AF\u30B7\u30FC\u304C2\u500D\u6765\u308B"],heli:["\u30D8\u30EA\u30B3\u30D7\u30BF\u30FC","\u30AA\u30FC\u30AF\u30B7\u30E7\u30F3\u304C2\u500D\u958B\u304B\u308C\u308B"],yacht:["\u30B9\u30FC\u30D1\u30FC\u30E8\u30C3\u30C8","\u5168\u53CE\u5165 \xD71.5"],pent:["\u30DA\u30F3\u30C8\u30CF\u30A6\u30B9","\u5168\u53CE\u5165 \xD71.5"],jet:["\u30D7\u30E9\u30A4\u30D9\u30FC\u30C8\u30B8\u30A7\u30C3\u30C8","\u5168\u4E8B\u696D\u304C25%\u901F\u304F\u306A\u308B"]},got:"{0}\u3092\u624B\u306B\u5165\u308C\u307E\u3057\u305F",achs:{c1:"\u6700\u521D\u306E1,000\u30C9\u30EB",c2:"\u30DF\u30EA\u30AA\u30CD\u30A2",c3:"\u30D3\u30EA\u30AA\u30CD\u30A2",c4:"\u30C8\u30EA\u30EA\u30AA\u30CD\u30A2",t1:"\u624B\u58F2\u308A100\u56DE",t2:"\u624B\u58F2\u308A1,000\u56DE",e1:"\u51FA\u6765\u4E8B\u30925\u56DE\u3055\u3070\u304F",e2:"\u51FA\u6765\u4E8B\u309225\u56DE\u3055\u3070\u304F",v1:"VIP\u30925\u56DE\u3064\u304B\u307E\u3048\u308B",w1:"\u30AA\u30FC\u30AF\u30B7\u30E7\u30F33\u52DD",m1:"\u30DE\u30CD\u30FC\u30B8\u30E3\u30FC5\u4EBA",m2:"\u30DE\u30CD\u30FC\u30B8\u30E3\u30FC10\u4EBA",s1:"\u682A\u53D6\u5F1510\u56DE",r1:"\u30E9\u30A4\u30D0\u30EB5\u4EBA\u8CB7\u53CE",l1:"Lv 25 \u306E\u4E8B\u696D4\u3064",l2:"\u8857\u533A\u3092\u5168\u90E8\u6240\u6709",y1:"\u30DE\u30A4\u30A2\u30DF\u9032\u51FA",y2:"\u30E9\u30B9\u30D9\u30AC\u30B9\u9032\u51FA",l3:"\u30D3\u30FC\u30C1\u3092\u5168\u90E8\u6240\u6709",l4:"\u30B9\u30C8\u30EA\u30C3\u30D7\u3092\u5168\u90E8\u6240\u6709",k1:"\u30B3\u30EC\u30AF\u30B7\u30E7\u30F33\u500B",k2:"\u30B3\u30EC\u30AF\u30B7\u30E7\u30F3\u5B8C\u6210",d1:"\u4F1A\u793E\u3092\u58F2\u5374",d2:"\u4F1A\u793E\u30925\u56DE\u58F2\u5374"},achGot:"\u5B9F\u7E3E\uFF1A{0}",back:"\u304A\u7559\u5B88\u306E\u9593\u306B",backTxt:"\u30DE\u30CD\u30FC\u30B8\u30E3\u30FC\u305F\u3061\u304C {0} \u55B6\u696D\u3057\u307E\u3057\u305F\u3002",h:"\u6642\u9593",m:"\u5206",s:"\u79D2",set:"\u8A2D\u5B9A",snd:"\u52B9\u679C\u97F3",mus:"\u97F3\u697D",gfx:"\u753B\u8CEA",hi:"\u9AD8",lo:"\u8EFD\u3044",on:"\u30AA\u30F3",off:"\u30AA\u30D5",lang:"\u8A00\u8A9E",wipe:"\u30C7\u30FC\u30BF\u3092\u524A\u9664",wipe2:"\u30C7\u30FC\u30BF\u3092\u6D88\u3057\u3066\u6700\u521D\u304B\u3089\u59CB\u3081\u307E\u3059\u304B\uFF1F",vip:"VIP\u30BF\u30AF\u30B7\u30FC",vipGot:"VIP\u304C\u30C1\u30C3\u30D7 {0} \u3092\u304F\u308C\u307E\u3057\u305F",tut:["\u6700\u521D\u306E\u5C4B\u53F0\u3092\u8CB7\u304A\u3046","\u5C4B\u53F0\u3092\u30BF\u30C3\u30D7\u3057\u3066\u304A\u5BA2\u3055\u3093\u306B\u58F2\u308D\u3046","\u5C4B\u53F0\u3092\u5897\u3084\u3057\u3066\u53CE\u5165\u30A2\u30C3\u30D7"],note:"\u30B2\u30FC\u30E0\u5185\u306E\u304A\u91D1\u3067\u3059\u3002\u73FE\u91D1\u306E\u4FA1\u5024\u306F\u3042\u308A\u307E\u305B\u3093\u3002",luck:"\u78BA\u7387 {0}%",reset:"\u65B0\u305F\u306A\u30B9\u30BF\u30FC\u30C8\u3002\u540D\u58F0 {0}",ev:{critic:["\u6599\u7406\u8A55\u8AD6\u5BB6\u304C\u7740\u5E2D\u3057\u305F","\u307E\u3060\u7B11\u3063\u3066\u3044\u306A\u3044\u3002\u4F55\u304B\u66F8\u3044\u3066\u3044\u308B\u3002",[["\u770B\u677F\u6599\u7406\u3092\u51FA\u3059","{0} \u652F\u6255\u3044\u3002{1}\uFF1A40\u79D2\u9593 \u53CE\u5165 \xD76"],["\u666E\u901A\u306B\u63A5\u5BA2\u3059\u308B","30\u79D2\u9593 \u53CE\u5165 \xD72"]],"\u56DB\u3064\u661F\u3002\u884C\u5217\u304C\u8857\u533A\u3092\u4E00\u5468\u3057\u305F\u3002","\u9AEA\u306E\u6BDB\u304C\u5165\u3063\u3066\u3044\u305F\u3002\u672C\u4EBA\u306E\u3082\u306E\u3060\u3063\u305F\u304C\u3002","\u666E\u901A\u306E\u30C1\u30C3\u30D7\u3068\u666E\u901A\u306E\u8A55\u4FA1\u3092\u6B8B\u3057\u305F\u3002"],health:["\u885B\u751F\u691C\u67FB\u5B98","\u767D\u3044\u624B\u888B\u3067\u30AB\u30A6\u30F3\u30BF\u30FC\u3092\u306A\u3067\u308B\u3002",[["\u4ECA\u3059\u3050\u5168\u90E8\u6383\u9664\u3059\u308B","{0} \u652F\u6255\u3044\u3002\u5FC5\u305A\u5408\u683C\uFF1A45\u79D2\u9593 \u53CE\u5165 \xD72"],["\u7121\u6599\u306E\u6599\u7406\u3067\u3054\u307E\u304B\u3059","{1}\uFF1A40\u79D2\u9593 \u53CE\u5165 \xD74\u3002\u5931\u6557\u3059\u308B\u3068\u7F70\u91D1"]],"\u5408\u683C\u3002\u5B50\u3069\u3082\u306B\u3068\u30B9\u30C6\u30C3\u30AB\u30FC\u3082\u6301\u3061\u5E30\u3063\u305F\u3002","\u52E4\u52D9\u4E2D\u306F\u98DF\u3079\u306A\u3044\u305D\u3046\u3060\u3002\u7F70\u91D1\u3092\u6255\u3063\u305F\u3002","\u3061\u308A\u4E00\u3064\u306A\u3044\u3002\u304A\u5BA2\u3055\u3093\u3082\u6C17\u3065\u304F\u3002"],black:["\u8857\u304C\u771F\u3063\u6697\u306B","\u901A\u308A\u306E\u534A\u5206\u304C\u505C\u96FB\u3002\u30C1\u30E3\u30F3\u30B9\u3068\u6EB6\u3051\u308B\u30A2\u30A4\u30B9\u306E\u5302\u3044\u304C\u3059\u308B\u3002",[["\u767A\u96FB\u6A5F\u3092\u501F\u308A\u308B","{0} \u652F\u6255\u3044\u3002\u552F\u4E00\u306E\u660E\u304B\u308A\uFF1A35\u79D2\u9593 \u53CE\u5165 \xD75"],["\u308D\u3046\u305D\u304F\u3092\u914D\u308B","{1}\uFF1A40\u79D2\u9593 \u53CE\u5165 \xD73"]],"200\u4EBA\u306E\u30AD\u30E3\u30F3\u30C9\u30EB\u30C7\u30A3\u30CA\u30FC\u306B\u306A\u3063\u305F\u3002","\u8AB0\u304B\u304C\u30E1\u30CB\u30E5\u30FC\u3092\u71C3\u3084\u3057\u305F\u3002\u9759\u304B\u306A\u591C\u3060\u3063\u305F\u3002","\u5145\u96FB\u306B\u6765\u305F\u4EBA\u304C\u305D\u306E\u307E\u307E\u5C45\u3064\u3044\u305F\u3002"],celeb:["\u3042\u306E\u4EBA\u3001\u307E\u3055\u304B\uFF1F","\u591C\u306B\u30B5\u30F3\u30B0\u30E9\u30B9\u3001\u3068\u3066\u3082\u5C0F\u3055\u306A\u72AC\u3001\u8B77\u885B\u304C2\u4EBA\u3002",[["\u30AB\u30E1\u30E9\u30DE\u30F3\u3092\u547C\u3076","{1}\uFF1A25\u79D2\u9593 \u53CE\u5165 \xD78"],["\u9759\u304B\u306A\u5E2D\u3092\u7528\u610F\u3059\u308B","40\u79D2\u9593 \u53CE\u5165 \xD73"]],"\u8857\u3058\u3085\u3046\u306E\u30B9\u30DE\u30DB\u306B\u8F09\u3063\u305F\u3002","\u72AC\u304C\u30AB\u30E1\u30E9\u30DE\u30F3\u3092\u565B\u3093\u3060\u3002\u5E30\u3063\u3066\u3057\u307E\u3063\u305F\u3002","\u307E\u305F\u6765\u308B\u3060\u308D\u3046\u3002\u30C1\u30C3\u30D7\u3082\u306F\u305A\u3080\u3002"],film:["\u64AE\u5F71\u968A\u304C\u6765\u305F","6\u6642\u306B\u306F\u7D42\u308F\u308B\u3068\u3044\u3046\u3002\u7D42\u308F\u3063\u305F\u305F\u3081\u3057\u306F\u306A\u3044\u3002",[["\u5834\u6240\u3092\u8CB8\u3059","\u4ECA\u3059\u3050 {0} \u3082\u3089\u3046"],["\u30BB\u30EA\u30D5\u30921\u3064\u983C\u3080","{1}\uFF1A45\u79D2\u9593 \u53CE\u5165 \xD75"]],"\u305D\u306E\u3072\u3068\u8A00\u304C\u4E88\u544A\u7DE8\u306B\u4F7F\u308F\u308C\u305F\u3002","\u5168\u90E8\u30AB\u30C3\u30C8\u3055\u308C\u305F\u3002","\u6DF1\u591C\u306B\u5E30\u3063\u305F\u3002\u5165\u91D1\u306F\u78BA\u8A8D\u3067\u304D\u305F\u3002"],bus:["\u89B3\u5149\u30D0\u30B9\u304C\u6545\u969C\u3057\u305F","\u304A\u8179\u3092\u3059\u304B\u305B\u305F52\u4EBA\u304C\u5E97\u306E\u524D\u306B\u964D\u308A\u305F\u3002",[["\u5168\u54E1\u306B\u58F2\u308B","8\u79D2\u9593\u3001\u9023\u6253\u3057\u3088\u3046"],["\u5730\u56F3\u3092\u58F2\u308B","\u4ECA\u3059\u3050 {0} \u3082\u3089\u3046"]],"","","\u8AB0\u3082\u5FC5\u8981\u306A\u304B\u3063\u305F\u304C\u3001\u307F\u3093\u306A\u8CB7\u3063\u305F\u3002"],rival:["\u5024\u4E0B\u3052\u7AF6\u4E89","\u5411\u304B\u3044\u306E\u5E97\u304C\u534A\u984D\u306B\u3057\u305F\u3002",[["\u5408\u308F\u305B\u3066\u4E0B\u3052\u308B","{0} \u652F\u6255\u3044\u3002{1}\uFF1A50\u79D2\u9593 \u53CE\u5165 \xD75"],["\u9006\u306B\u4E0A\u3052\u308B","40\u79D2\u9593 \u53CE\u5165 \xD72"]],"\u5411\u3053\u3046\u306F\u65E9\u3058\u307E\u3044\u3002\u3053\u3061\u3089\u306F\u55B6\u696D\u4E2D\u3002","\u4E21\u65B9\u640D\u3092\u3057\u305F\u3002\u5F7C\u304C\u624B\u3092\u632F\u3063\u305F\u3002","\u9AD8\u3044\u3082\u306E\u306F\u826F\u3044\u3082\u306E\u3060\u3068\u601D\u308F\u308C\u308B\u3002"],pipe:["\u6C34\u9053\u7BA1\u304C\u7834\u88C2\u3057\u305F","\u53A8\u623F\u304C\u3042\u3063\u305F\u5834\u6240\u306B\u5674\u6C34\u304C\u3067\u304D\u305F\u3002",[["\u8155\u306E\u3044\u3044\u696D\u8005\u3092\u547C\u3076","{0} \u652F\u6255\u3044\u3002\u4FEE\u7406\u3057\u306640\u79D2\u9593 \u53CE\u5165 \xD72"],["\u30C6\u30FC\u30D7\u3067\u3075\u3055\u3050","{1}\uFF1A\u7121\u6599\u3002\u5931\u6557\u3059\u308B\u30683\u500D\u6255\u3046"]],"\u30C6\u30FC\u30D7\u306F\u6301\u3061\u3053\u305F\u3048\u305F\u3002\u7D76\u5BFE\u306B\u89E6\u3089\u306A\u3044\u3053\u3068\u3002","\u30C6\u30FC\u30D7\u306F\u6301\u305F\u306A\u304B\u3063\u305F\u3002","40\u5206\u3001\u8ACB\u6C42\u66F81\u679A\u3001\u8CEA\u554F\u306A\u3057\u3002"],wed:["\u7A81\u7136\u306E\u7D50\u5A5A\u5F0F","\u5F0F\u5834\u304C\u4E8C\u91CD\u4E88\u7D04\u3002\u6B63\u88C5\u306E\u307E\u307E\u5916\u306B\u7ACB\u3063\u3066\u3044\u308B\u3002",[["\u7121\u6599\u3067\u958B\u304F","{1}\uFF1A30\u79D2\u9593 \u53CE\u5165 \xD77"],["\u5024\u6BB5\u3092\u3064\u3051\u308B","\u4ECA\u3059\u3050 {0} \u3082\u3089\u3046"]],"\u82B1\u5AC1\u306E\u3044\u3068\u3053\u306F\u65C5\u756A\u7D44\u306E\u53F8\u4F1A\u8005\u3060\u3063\u305F\u3002","\u3059\u3066\u304D\u306A\u591C\u3060\u3063\u305F\u3002\u304A\u3058\u3055\u3093\u304C\u6905\u5B50\u3092\u58CA\u3057\u305F\u3002","\u5168\u984D\u6255\u3063\u30662\u6642\u307E\u3067\u8E0A\u3063\u305F\u3002"],art:["\u58C1\u306B\u7D75\u3092\u63CF\u304B\u308C\u305F","\u738B\u51A0\u3092\u304B\u3076\u3063\u305F12\u30E1\u30FC\u30C8\u30EB\u306E\u30CF\u30C8\u3002\u306A\u304B\u306A\u304B\u4E0A\u624B\u3044\u3002",[["\u305D\u306E\u307E\u307E\u6B8B\u3059","{1}\uFF1A45\u79D2\u9593 \u53CE\u5165 \xD75"],["\u58C1\u3054\u3068\u753B\u5ECA\u306B\u58F2\u308B","\u4ECA\u3059\u3050 {0} \u3082\u3089\u3046"]],"\u4ECA\u3067\u306F\u30CF\u30C8\u3092\u898B\u306B\u65C5\u4EBA\u304C\u6765\u308B\u3002","\u30B5\u30A4\u30F3\u5165\u308A\u3060\u3063\u305F\u3002\u507D\u7269\u3060\u3063\u305F\u3002","4\u4EBA\u306E\u7537\u304C\u58C1\u3092\u904B\u3093\u3067\u3044\u3063\u305F\u3002"],storm:["\u30CF\u30EA\u30B1\u30FC\u30F3\u6CE8\u610F\u5831","\u7A7A\u306F\u7DD1\u8272\u3001\u30AD\u30E3\u30B9\u30BF\u30FC\u306F\u30EC\u30A4\u30F3\u30B3\u30FC\u30C8\u59FF\u3002",[["\u7A93\u306B\u677F\u3092\u6253\u3064","{0} \u652F\u6255\u3044\u3002\u5B89\u5168\u306B45\u79D2\u9593 \u53CE\u5165 \xD74"],["\u30CF\u30EA\u30B1\u30FC\u30F3\u30D1\u30FC\u30C6\u30A3\u30FC\u3092\u958B\u304F","{1}\uFF1A40\u79D2\u9593 \u53CE\u5165 \xD77\u3002\u5931\u6557\u3059\u308B\u3068\u7A93\u4EE3\u3092\u6255\u3046"]],"\u5D50\u306F\u6D77\u3078\u305D\u308C\u305F\u3002\u30D1\u30FC\u30C6\u30A3\u30FC\u306F\u7D9A\u3044\u305F\u3002","\u30E4\u30B7\u306E\u6728\u304C\u6B63\u9762\u304B\u3089\u5165\u3063\u3066\u304D\u305F\u3002","\u6D77\u8FBA\u3067\u552F\u4E00\u4E7E\u3044\u305F\u90E8\u5C4B\u306B\u5168\u54E1\u96C6\u307E\u3063\u305F\u3002"],spring:["\u6625\u4F11\u307F","\u5B66\u751F400\u4EBA\u3001\u30BF\u30AA\u30EB\u306F1\u679A\u3002",[["\u6249\u3092\u5168\u90E8\u958B\u3051\u308B","8\u79D2\u9593\u3001\u9023\u6253\u3057\u3088\u3046"],["\u30C9\u30A2\u30DE\u30F3\u3092\u96C7\u3046","{0} \u652F\u6255\u3044\u300250\u79D2\u9593 \u53CE\u5165 \xD73"]],"","","\u6574\u7136\u3068\u3057\u305F\u5217\u3002\u3084\u308A\u65B9\u306F\u8AB0\u3082\u77E5\u3089\u306A\u3044\u3002"],dolphin:["\u30A4\u30EB\u30AB\u304C\u6765\u305F","\u5E97\u306E\u76EE\u306E\u524D\u306B\u3001\u5BB6\u65CF\u305D\u308D\u3063\u3066\u3002",[["\u9ED9\u3063\u3066\u6905\u5B50\u3092\u4E26\u3079\u308B","{1}\uFF1A40\u79D2\u9593 \u53CE\u5165 \xD75"],["\u8239\u306E\u5207\u7B26\u3092\u58F2\u308B","\u4ECA\u3059\u3050 {0} \u3082\u3089\u3046"]],"\u65E5\u66AE\u308C\u307E\u3067\u3044\u305F\u3002\u304A\u5BA2\u3055\u3093\u3082\u3002","\u5E30\u3063\u3066\u3057\u307E\u3063\u305F\u3002\u304A\u5BA2\u3055\u3093\u3082\u3002","\u307F\u3093\u306A\u80CC\u3073\u308C\u304F\u3089\u3044\u306F\u898B\u305F\u3002"],whale:["\u5927\u53E3\u306E\u5BA2\u304C\u5230\u7740","\u904B\u8EE2\u624B\u306B\u8155\u6642\u8A08\u3092\u30C1\u30C3\u30D7\u3067\u6E21\u3059\u3002",[["\u6700\u9AD8\u306E\u3082\u3066\u306A\u3057\u3092\u3059\u308B","{0} \u652F\u6255\u3044\u3002{1}\uFF1A35\u79D2\u9593 \u53CE\u5165 \xD710"],["\u4E01\u5BE7\u306B\u63A5\u3059\u308B","45\u79D2\u9593 \u53CE\u5165 \xD72"]],"\u53CB\u4EBA\u309211\u4EBA\u9023\u308C\u3066\u304D\u305F\u3002","\u30ED\u30D3\u30FC\u3067\u7720\u3063\u3066\u3057\u307E\u3063\u305F\u3002","\u666E\u901A\u306A\u3068\u3053\u308D\u304C\u6C17\u306B\u5165\u3063\u305F\u3089\u3057\u3044\u3002"],dust:["\u7802\u5D50","\u7802\u6F20\u304C\u904A\u3073\u306B\u6765\u308B\u3002",[["\u6249\u3092\u5BC6\u9589\u3059\u308B","{0} \u652F\u6255\u3044\u300245\u79D2\u9593 \u53CE\u5165 \xD73"],["\u55B6\u696D\u3092\u7D9A\u3051\u308B","{1}\uFF1A35\u79D2\u9593 \u53CE\u5165 \xD76\u3002\u5931\u6557\u3059\u308B\u3068\u6E05\u6383\u4EE3\u3092\u6255\u3046"]],"\u898B\u3048\u308B\u660E\u304B\u308A\u306F\u3046\u3061\u3060\u3051\u3060\u3063\u305F\u3002","\u30D4\u30A2\u30CE\u306B\u7802\u304C\u5165\u3063\u305F\u3002\u5168\u90E8\u306B\u5165\u3063\u305F\u3002","200\u4EBA\u304C\u4E2D\u3067\u5D50\u3092\u3084\u308A\u904E\u3054\u3057\u305F\u3002"],king:["\u30ED\u30C3\u30AF\u30F3\u30ED\u30FC\u30EB\u738B\u306E\u96C6\u4F1A","\u767D\u3044\u30B8\u30E3\u30F3\u30D7\u30B9\u30FC\u30C4\u306E\u7537300\u4EBA\u304C\u663C\u98DF\u3092\u6C42\u3081\u3066\u3044\u308B\u3002",[["\u6B4C\u3067\u6255\u3063\u3066\u3082\u3089\u3046","{1}\uFF1A40\u79D2\u9593 \u53CE\u5165 \xD76"],["\u5B9A\u4FA1\u3092\u3082\u3089\u3046","\u4ECA\u3059\u3050 {0} \u3082\u3089\u3046"]],"300\u4EBA\u306E\u5927\u5408\u5531\u3002\u8ECA\u304C\u6B62\u307E\u3063\u305F\u3002","\u30AD\u30FC\u304C\u5408\u308F\u306A\u304B\u3063\u305F\u3002","\u3069\u3046\u3082\u3042\u308A\u304C\u3068\u3046\u3002"]}},qd={title:"SKYLINE",sub:"\u4ECE\u4E00\u8F86\u70ED\u72D7\u8F66\u5F00\u59CB\uFF0C\u4E70\u4E0B\u6574\u5EA7\u57CE\u5E02\u3002",play:"\u5E26\u7740 $10 \u5F00\u59CB",cont:"\u7EE7\u7EED",load:"\u6B63\u5728\u8F7D\u5165\u57CE\u5E02",sec:"/ \u79D2",worth:"\u603B\u8D44\u4EA7",rank:"\u57CE\u5E02\u6392\u540D",demo:"\u8BD5\u73A9\u7248",tabs:{biz:"\u751F\u610F",staff:"\u5458\u5DE5",up:"\u5347\u7EA7",deal:"\u4EA4\u6613",life:"\u6536\u85CF",leg:"\u4F20\u627F"},city:{ny:"\u7EBD\u7EA6",mia:"\u8FC8\u963F\u5BC6",veg:"\u62C9\u65AF\u7EF4\u52A0\u65AF"},cityD:{ny:"\u4E00\u5207\u5F00\u59CB\u7684\u5730\u65B9",mia:"\u843D\u65E5\u3001\u5927\u6D77\u4E0E\u9713\u8679",veg:"\u6C38\u4E0D\u6253\u70CA\u7684\u57CE\u5E02"},map:"\u51FA\u884C",here:"\u5F53\u524D\u4F4D\u7F6E",go:"\u524D\u5F80",look:"\u901B\u4E00\u901B",openc:"\u8FDB\u9A7B",opened:"\u5DF2\u8FDB\u9A7B{0}",lockb:"\u5148\u8FDB\u9A7B\u624D\u80FD\u5728\u8FD9\u91CC\u505A\u751F\u610F",also:"\u5176\u4ED6\u57CE\u5E02\u6536\u5165\uFF1A{0} / \u79D2",travel:"\u6B63\u5728\u98DE\u5F80{0}",needMia:"\u8BF7\u5148\u8FDB\u9A7B\u8FC8\u963F\u5BC6",buy:"\u8D2D\u4E70",max:"\u6700\u591A",next:"\u4E0B\u4E00\u7EA7",lv:"Lv",forsale:"\u5F85\u552E",open:"\u6536\u8D2D",hire:"\u8058\u7528",promote:"\u664B\u5347",full:"\u6700\u9AD8\u7EA7\u522B",every:"\xB7 \u6BCF {0} \u79D2",at:"Lv {1} \u65F6\u6536\u5165 \xD7{0}",needBiz:"\u8BF7\u5148\u62E5\u6709\u8FD9\u95E8\u751F\u610F",newLook:"{0}\u7115\u7136\u4E00\u65B0",close:"\u5173\u95ED",ok:"\u597D",claim:"\u9886\u53D6",biz:{cart:"\u70ED\u72D7\u8F66",coffee:"\u8857\u89D2\u5496\u5561",burger:"\u81F3\u5C0A\u6C49\u5821",pizza:"\u6258\u5C3C\u62AB\u8428",market:"24\u5C0F\u65F6\u8D85\u5E02",diner:"\u7F57\u897F\u9910\u9986",theater:"\u5E1D\u56FD\u5267\u9662",bank:"\u7B2C\u4E00\u8054\u5408\u94F6\u884C",hotel:"\u4E3D\u6676\u9152\u5E97",tower:"\u5929\u9645\u5927\u53A6",cone:"\u51B0\u6DC7\u6DCB\u8F66",surf:"\u9010\u6D6A\u51B2\u6D6A\u5E97",habana:"\u54C8\u74E6\u90A3\u5496\u5561\u9986",jet:"\u6469\u6258\u8247\u79DF\u8D41",marlin:"\u84DD\u67AA\u9C7C\u70E7\u70E4",coral:"\u73CA\u745A\u9152\u5E97",club:"\u5E7B\u5F71\u591C\u5E97",marina:"\u843D\u65E5\u7801\u5934",resort:"\u68D5\u6988\u7687\u5BB6\u5EA6\u5047\u6751",ocean:"\u6D77\u6D0B\u4E00\u53F7\u5927\u53A6",taco:"\u56FD\u738B\u5854\u53EF",gift:"\u7EAA\u5FF5\u54C1\u5E97",pawn:"\u5E78\u8FD0\u5F53\u94FA",chapel:"\u5E78\u8FD0\u4E4B\u5FC3\u6559\u5802",motel:"\u661F\u4E18\u6C7D\u8F66\u65C5\u9986",buffet:"\u5927\u53C9\u5B50\u81EA\u52A9\u9910",magic:"\u9A6C\u6D1B\u9B54\u672F\u5267\u9662",arena:"\u6C99\u6F20\u4F53\u80B2\u9986",wheel:"\u6469\u5929\u8F6E",ace:"\u91D1\u738B\u724C"},mgr:{cart:["\u8428\u5C14\xB7\u7F57\u9A6C\u8BFA","\u4ECE\u6CA1\u70E4\u7126\u8FC7\u9762\u5305"],coffee:["\u7C73\u5A05\xB7\u9648","\u8BB0\u5F97\u6BCF\u4F4D\u719F\u5BA2\u7684\u540D\u5B57"],burger:["\u5FB7\u8096\u6069\xB7\u5361\u7279","\u4E2D\u57CE\u6700\u5FEB\u7684\u70E4\u67B6"],pizza:["\u5C0F\u6258\u5C3C\xB7\u6BD4\u5B89\u5947","\u7238\u7238\u7684\u914D\u65B9\uFF0C\u81EA\u5DF1\u7684\u4EF7\u94B1"],market:["\u666E\u91CC\u5A05\xB7\u5E15\u7279\u5C14","2019\u5E74\u4EE5\u6765\u6CA1\u7761\u8FC7\u89C9"],diner:["\u7F57\u897F\xB7\u9A6C\u9686",'\u89C1\u8C01\u90FD\u53EB"\u4EB2\u7231\u7684"'],theater:["\u7EF4\u514B\u591A\xB7\u9ED1\u5C14","\u6BCF\u573A\u9996\u6620\u90FD\u4F1A\u54ED"],bank:["\u57C3\u8389\u8BFA\xB7\u60E0\u7279\u6D1B\u514B","\u6570\u94B1\u6BD4\u673A\u5668\u5FEB"],hotel:["\u9A6C\u585E\u5C14\xB7\u675C\u6CE2\u4F9D\u65AF","\u54EA\u5BB6\u9910\u5385\u90FD\u80FD\u8BA2\u5230\u4F4D"],tower:["\u5A1C\u5965\u7C73\xB7\u5E03\u9C81\u514B\u65AF","\u4F60\u672A\u6765\u7684\u5BF9\u624B"],cone:["\u9732\u4E1D\xB7\u83AB\u96F7\u8BFA","\u7CD6\u7C92\u514D\u8D39\uFF0C\u4EC5\u9650\u4E00\u6B21"],surf:["\u51EF\xB7\u7EB3\u79D1\u4E9A","\u6D6A\u597D\u7684\u65E5\u5B50\u603B\u8FDF\u5230"],habana:["\u7F57\u838E\u5976\u5976","\u7EDD\u4E0D\u8BA9\u4F60\u997F\u7740\u8D70"],jet:["\u5FB7\u514B\u65AF\xB7\u91CC\u5F17\u65AF","\u53EA\u5F04\u4E22\u8FC7\u4E24\u8258\u6469\u6258\u8247"],marlin:["\u7D22\u5C14\u8239\u957F","\u6BCF\u8BB2\u4E00\u6B21\u9C7C\u5C31\u5927\u4E00\u70B9"],coral:["\u8587\u8587\u5B89\xB7\u62C9\u514B","\u77E5\u9053\u8C01\u4F4F\u8FC712\u53F7\u623F"],club:["DJ \u5E7B\u5F71","\u6CA1\u4EBA\u5728\u767D\u5929\u89C1\u8FC7\u5979"],marina:["\u5965\u6258\xB7\u6797\u5FB7\u594E\u65AF\u7279","\u4E00\u6839\u624B\u6307\u5C31\u80FD\u505C\u597D\u6E38\u8247"],resort:["\u4F0A\u838E\u8D1D\u5C14\xB7\u65B9\u4E39","\u628A\u6BDB\u5DFE\u6298\u6210\u5929\u9E45"],ocean:["\u62C9\u592B\xB7\u5FB7\u5C14\u52A0\u591A","\u6309\u697C\u5C42\u5356\u843D\u65E5"],taco:["\u56FD\u738B\u5148\u751F","\u57CE\u91CC\u552F\u4E00\u7684\u56FD\u738B"],gift:["\u591A\u7433\xB7\u6D3E\u514B","\u5728\u6C99\u6F20\u91CC\u5356\u4E869000\u4E2A\u96EA\u82B1\u7403"],pawn:["\u4F26\u5C3C\xB7\u514B\u9C81\u5179","\u6BCF\u4EF6\u4E1C\u897F\u90FD\u6709\u4F24\u5FC3\u4E8B"],chapel:["\u4E54\u4F0A\u7267\u5E08","\u56DB\u5206\u949F\uFF0C\u6212\u6307\u5168\u5305"],motel:["\u5384\u5C14\xB7\u9053\u68EE","\u8BB0\u5F97\u6BCF\u5757\u8F66\u724C"],buffet:["\u5927\u8482\u5A1C","\u4ECE\u6CA1\u89C1\u8C01\u5403\u56DE\u672C"],magic:["\u4F1F\u5927\u7684\u9A6C\u6D1B","\u628A\u81EA\u5DF1\u7684\u9884\u7B97\u952F\u6210\u4E24\u534A"],arena:["\u8D1D\u5C14\u6559\u7EC3","\u6F14\u51FA\u6CA1\u5B9A\u5C31\u5148\u5356\u5149"],wheel:["\u743C\xB7\u5E15\u514B","\u6050\u9AD8\uFF0C\u4F46\u6CA1\u544A\u8BC9\u522B\u4EBA"],ace:["\u591A\u7C73\u5C3C\u514B\xB7\u65AF\u7279\u6797","\u5E84\u5BB6\u6C38\u8FDC\u5FAE\u7B11"]},mtip:"\u4F60\u4E0D\u5728\u65F6\uFF0C\u7ECF\u7406\u4F1A\u66FF\u4F60\u8425\u4E1A\u3002\u6BCF\u6B21\u664B\u5347\u5FEB 25%\u3002",up:{mustard:"\u79D8\u5236\u82A5\u672B",beans:"\u5355\u4E00\u4EA7\u5730\u5496\u5561\u8C46",grill:"\u94F8\u94C1\u70E4\u67B6",bun:"\u70E4\u5E03\u91CC\u6B27\u9762\u5305",oven:"\u7164\u706B\u70E4\u7089",card:"\u5168\u57CE\u4F1A\u5458\u5361",fridge:"\u5927\u578B\u51B7\u5E93",latte:"\u62C9\u82B1\u5927\u8D5B",jukebox:"\u590D\u53E4\u70B9\u5531\u673A",secret:"\u9690\u85CF\u83DC\u5355",ads:"\u5E7F\u544A\u724C\u5BA3\u4F20",screen:"\u5DE8\u5E55",slice:"\u4E00\u5143\u62AB\u8428\u591C",vault:"\u66F4\u5927\u7684\u91D1\u5E93",night:"\u5348\u591C\u5916\u9001",app:"\u4E00\u952E\u4E0B\u5355",suite:"\u9876\u5C42\u5957\u623F",pie:"\u62DB\u724C\u6A31\u6843\u6D3E",oscars:"\u9881\u5956\u4E4B\u591C",antenna:"\u5E7F\u64AD\u5929\u7EBF",bond:"\u5E02\u653F\u503A\u5238\u67DC\u53F0",brand:"\u5BB6\u55BB\u6237\u6653",waffle:"\u73B0\u70E4\u534E\u592B\u7B52",wax:"\u514D\u8D39\u677F\u8721",cortado:"\u4E94\u5206\u94B1\u5496\u5561\u7684\u6545\u4E8B",turbo:"\u66F4\u5FEB\u7684\u6469\u6258\u8247",radio:"\u81EA\u5DF1\u7684\u7535\u53F0\u8282\u76EE",oyster:"\u751F\u869D\u6B22\u4E50\u65F6\u5149",neon:"\u66F4\u4EAE\u7684\u7C89\u8272\u9713\u8679",dj:"\u4E16\u754C\u7EA7 DJ",regatta:"\u5E74\u5EA6\u5E06\u8239\u8D5B",spa:"\u6D77\u666F\u6C34\u7597",helipad:"\u697C\u9876\u505C\u673A\u576A",tv:"\u9EC4\u91D1\u6863\u7535\u89C6\u8282\u76EE",salsa:"\u9B54\u9B3C\u6912\u838E\u838E\u9171",magnet:"\u9650\u91CF\u51B0\u7BB1\u8D34",guitar:"\u4F20\u5947\u5409\u4ED6",limo:"\u7C89\u8272\u52A0\u957F\u8F7F\u8F66",pool:"\u5FC3\u5F62\u6CF3\u6C60",shrimp:"\u65E0\u9650\u7545\u5403\u867E",tiger:"\u6D88\u5931\u7684\u8001\u864E",jumbo:"\u73AF\u7ED5\u5927\u5C4F",gondola:"\u9999\u69DF\u5EA7\u8231",floor:"\u9AD8\u989D\u4E13\u533A",legend:"\u6D3B\u7740\u7684\u4F20\u5947"},allb:"\u6240\u6709\u751F\u610F \xD7{0}",oneb:"{0} \xD7{1}",noUp:"\u6682\u65F6\u6CA1\u6709\u65B0\u9879\u76EE\uFF0C\u591A\u5F00\u51E0\u5BB6\u751F\u610F\u5427\u3002",auc:"\u5730\u4EA7\u62CD\u5356",aucWait:"\u8DDD\u4E0B\u6B21\u62CD\u5356 {0}",aucNow:"{0}\u6B63\u5728\u62CD\u5356",aucGo:"\u5165\u573A",lots:{garage:"\u505C\u8F66\u697C",billboard:"\u8857\u89D2\u5E7F\u544A\u724C",warehouse:"\u7EA2\u94A9\u4ED3\u5E93",brownstone:"\u8910\u77F3\u5C0F\u697C",rooftop:"\u5C4B\u9876\u9152\u5427",pier:"\u65E7\u6E21\u8F6E\u7801\u5934",gallery:"\u827A\u672F\u753B\u5ECA",subway:"\u5730\u94C1\u5546\u573A",stadium:"\u7403\u573A\u5305\u53A2",island:"\u79C1\u4EBA\u5C9B\u5C7F"},lotFx:"\u6240\u6709\u6536\u5165 \xD7{0}\uFF08\u6C38\u4E45\uFF09",bid:"\u51FA\u4EF7 {0}",pass:"\u653E\u5F03",lead:"\u4F60\u7684\u51FA\u4EF7\u6700\u9AD8",other:"{0}\uFF1A{1}",once:"\u7B2C\u4E00\u6B21\u2026",twice:"\u7B2C\u4E8C\u6B21\u2026",sold:"\u6210\u4EA4\uFF01",won:"{0}\u5F52\u4F60\u4E86",lost:"{0}\u4EE5 {1} \u62CD\u4E0B",allLots:"\u57CE\u91CC\u7684\u5730\u4EA7\u90FD\u662F\u4F60\u7684\u4E86\u3002",riv:"\u6536\u8D2D\u5BF9\u624B",rivs:{pete:["\u63A8\u8F66\u76AE\u7279","\u4E0B\u96E8\u5929\u5C31\u5356\u4F1E"],gina:["\u5409\u5A1C\xB7\u9C81\u7D22","\u4E09\u5BB6\u6D17\u8863\u5E97\uFF0C\u4E0D\u6362\u96F6\u94B1"],moe:["\u83AB\xB7\u8D39\u5C14\u5FB7\u66FC","\u7687\u540E\u533A\u5E8A\u57AB\u5927\u738B"],vance:["\u4E07\u65AF\xB7\u6CE2\u7279","\u65E2\u505C\u8F66\uFF0C\u4E5F\u85CF\u8F66"],duke:["\u675C\u514B\xB7\u5361\u62C9\u6C49","\u636E\u8BF4\u7801\u5934\u662F\u4ED6\u7684"],lena:["\u8389\u5A1C\xB7\u6C83\u65AF","\u4E70\u697C\u6309\u8857\u533A\u4E70"],roth:["\u7F57\u65AF\u5144\u5F1F","\u4E92\u76F8\u4E0D\u8BF4\u8BDD"],ivy:["\u827E\u8587\xB7\u80AF\u8F9B\u987F","\u8001\u94B1\uFF0C\u66F4\u8001\u7684\u4EC7"],sterling:["\u65AF\u7279\u6797\u96C6\u56E2","\u56DB\u5341\u4E2A\u5F8B\u5E08\uFF0C\u4E00\u4E2A\u8BA1\u5212"],augusta:["\u5965\u53E4\u65AF\u5854\xB7\u514B\u5170","\u534A\u6761\u5929\u9645\u7EBF\u662F\u5979\u5EFA\u7684"],santos:["\u6851\u6258\u65AF\xB7\u7EF4\u52A0","\u6D77\u8FB9\u8F66\u4F4D\u5168\u662F\u4ED6\u7684"],bianca:["\u6BD4\u5B89\u5361\xB7\u5F17\u6D1B\u96F7\u65AF","\u4E09\u5BB6\u591C\u5E97\uFF0C\u96F6\u7761\u7720"],captain:["\u83AB\u7F57\u8239\u957F","\u4ED6\u7684\u6E38\u8247\u4E5F\u6709\u6E38\u8247"],ruby:["\u9732\u6BD4\xB7\u62C9\u9C81","\u9000\u4F11\u821E\u5A18\uFF0C\u5728\u804C\u623F\u4E1C"],colonel:["\u4E0A\u6821","\u6CA1\u4EBA\u77E5\u9053\u662F\u54EA\u95E8\u5B50\u4E0A\u6821"],house:["\u5E84\u5BB6","\u603B\u662F\u8D62\u3002\u76F4\u5230\u73B0\u5728"]},rivNeed:"\u603B\u8D44\u4EA7\u5148\u8D85\u8FC7 {0}",rivBuy:"\u6536\u8D2D",rivFx:"\u6240\u6709\u6536\u5165 \xD71.2",rivDone:"\u4F60\u6536\u8D2D\u4E86{0}",stk:"\u80A1\u7968\u5E02\u573A",stks:{HTDG:"\u70ED\u72D7\u98DF\u54C1",BRKL:"\u5E03\u9C81\u514B\u6797\u7816\u4E1A",NEON:"\u9713\u8679\u4F20\u5A92",GOTH:"\u54E5\u8C2D\u94C1\u8DEF",MOON:"\u767B\u6708\u5B9E\u9A8C\u5BA4"},stkNote:"\u516C\u53F8\u662F\u865A\u6784\u7684\uFF0C\u7528\u7684\u662F\u6E38\u620F\u5E01\uFF0C\u4EF7\u683C\u968F\u673A\u6CE2\u52A8\u3002",sell:"\u5356\u51FA",hold:"\u6301\u6709 {0}",noHold:"\u672A\u6301\u6709",news:[["{0}\u4E1A\u7EE9\u8FDC\u8D85\u9884\u671F",1],["{0}\u7B7E\u4E0B\u5DE8\u989D\u5408\u540C",1],["{0}\u53EC\u56DE\u7545\u9500\u4EA7\u54C1",-1],["{0}\u8001\u677F\u5728\u76F4\u64AD\u4E2D\u8F9E\u804C",-1],["\u4F20\u95FB\uFF1A\u6709\u4EBA\u5728\u5927\u91CF\u4E70\u5165{0}",1],["{0}\u4ED3\u5E93\u88AB\u6DF9",-1]],goals:{lv1:"\u5F00\u8BBE{0}",lv:"{0}\u8FBE\u5230 Lv {1}",mg:"\u4E3A{0}\u8058\u8BF7\u7ECF\u7406",up:'\u8D2D\u4E70"{0}"',ev:"\u5904\u7406 {0} \u6B21\u57CE\u5E02\u4E8B\u4EF6",trade:"\u4EA4\u6613\u4E00\u6B21\u80A1\u7968",win:"\u8D62\u5F97 {0} \u6B21\u62CD\u5356",win1:"\u8D62\u5F97\u4E00\u6B21\u62CD\u5356",vip:"\u62E6\u4E0B {0} \u8F86 VIP \u51FA\u79DF\u8F66",riv:"\u6536\u8D2D {0} \u4E2A\u5BF9\u624B",riv1:"\u6536\u8D2D\u4E00\u4E2A\u5BF9\u624B",sold:"\u51FA\u552E\u516C\u53F8",city:"\u8FDB\u9A7B{0}",own:"\u62E5\u6709 {0} \u4EF6\u6536\u85CF"},leg:"\u51FA\u552E\u516C\u53F8",legTxt:"\u5356\u6389\u516C\u53F8\uFF0C\u4ECE\u70ED\u72D7\u8F66\u91CD\u65B0\u5F00\u59CB\u3002\u58F0\u671B\u4F1A\u4FDD\u7559\uFF0C\u6BCF\u70B9\u58F0\u671B\u8BA9\u6240\u6709\u6536\u5165\u6C38\u4E45\u589E\u52A0 5%\u3002",legHave:"\u58F0\u671B {0}",legGain:"\u73B0\u5728\u51FA\u552E\u53EF\u5F97\u58F0\u671B +{0}",legNo:"\u518D\u591A\u8D5A\u4E00\u70B9\u624D\u4F1A\u6709\u4E70\u5BB6\u3002",legSure:"\u5168\u90E8\u5356\u6389\uFF1F",legSure2:"\u58F0\u671B\u3001\u6536\u85CF\u548C\u6210\u5C31\u4F1A\u4FDD\u7559\u3002\u751F\u610F\u3001\u57CE\u5E02\u3001\u5458\u5DE5\u3001\u73B0\u91D1\u548C\u80A1\u7968\u5C06\u91CD\u65B0\u5F00\u59CB\u3002",legYes:"\u5168\u90E8\u5356\u6389",cancel:"\u518D\u7B49\u7B49",ach:"\u6210\u5C31",achFx:"\u6BCF\u4E2A\u6210\u5C31\u589E\u52A0 2% \u6536\u5165",life:"\u6211\u7684\u6536\u85CF",lifeTip:"\u7292\u52B3\u4E00\u4E0B\u81EA\u5DF1\u3002\u6BCF\u4EF6\u90FD\u6709\u7279\u522B\u6548\u679C\uFF0C\u5356\u6389\u516C\u53F8\u4E5F\u4F1A\u4FDD\u7559\u3002",lux:{watch:["\u91D1\u8868","\u4EB2\u624B\u552E\u5356\u6536\u5165 \xD73"],coupe:["\u7EA2\u8272\u8F7F\u8DD1","VIP \u5C0F\u8D39 \xD72"],art:["\u62BD\u8C61\u753B","\u76EE\u6807\u5956\u52B1 \xD72"],piano:["\u4E09\u89D2\u94A2\u7434","\u57CE\u5E02\u4E8B\u4EF6\u6210\u529F\u7387 +10%"],speed:["\u673A\u52A8\u6E38\u8247","\u79BB\u5F00\u65F6\u6536\u5165 100%"],sport:["\u9ED1\u8272\u8DD1\u8F66","VIP \u51FA\u79DF\u8F66\u52A0\u500D\u51FA\u73B0"],heli:["\u76F4\u5347\u673A","\u62CD\u5356\u52A0\u500D\u9891\u7E41"],yacht:["\u8D85\u7EA7\u6E38\u8247","\u6240\u6709\u6536\u5165 \xD71.5"],pent:["\u9876\u5C42\u516C\u5BD3","\u6240\u6709\u6536\u5165 \xD71.5"],jet:["\u79C1\u4EBA\u98DE\u673A","\u6240\u6709\u751F\u610F\u5FEB 25%"]},got:"{0}\u5F52\u4F60\u4E86",achs:{c1:"\u7B2C\u4E00\u4E2A $1,000",c2:"\u767E\u4E07\u5BCC\u7FC1",c3:"\u5341\u4EBF\u5BCC\u7FC1",c4:"\u4E07\u4EBF\u5BCC\u7FC1",t1:"\u4EB2\u624B\u552E\u5356 100 \u6B21",t2:"\u4EB2\u624B\u552E\u5356 1000 \u6B21",e1:"\u5904\u7406 5 \u6B21\u4E8B\u4EF6",e2:"\u5904\u7406 25 \u6B21\u4E8B\u4EF6",v1:"\u62E6\u4E0B 5 \u8F86 VIP",w1:"\u8D62\u5F97 3 \u6B21\u62CD\u5356",m1:"\u8058\u8BF7 5 \u4F4D\u7ECF\u7406",m2:"\u8058\u8BF7 10 \u4F4D\u7ECF\u7406",s1:"\u4EA4\u6613 10 \u6B21\u80A1\u7968",r1:"\u6536\u8D2D 5 \u4E2A\u5BF9\u624B",l1:"4 \u95E8\u751F\u610F\u8FBE Lv 25",l2:"\u62E5\u6709\u6574\u4E2A\u8857\u533A",y1:"\u8FDB\u9A7B\u8FC8\u963F\u5BC6",y2:"\u8FDB\u9A7B\u62C9\u65AF\u7EF4\u52A0\u65AF",l3:"\u62E5\u6709\u6574\u7247\u6D77\u6EE9",l4:"\u62E5\u6709\u6574\u6761\u5927\u9053",k1:"\u62E5\u6709 3 \u4EF6\u6536\u85CF",k2:"\u96C6\u9F50\u6536\u85CF",d1:"\u51FA\u552E\u516C\u53F8",d2:"\u51FA\u552E\u516C\u53F8 5 \u6B21"},achGot:"\u6210\u5C31\uFF1A{0}",back:"\u4F60\u4E0D\u5728\u7684\u65F6\u5019",backTxt:"\u7ECF\u7406\u4EEC\u8425\u4E1A\u4E86 {0}\u3002",h:"\u5C0F\u65F6",m:"\u5206",s:"\u79D2",set:"\u8BBE\u7F6E",snd:"\u97F3\u6548",mus:"\u97F3\u4E50",gfx:"\u753B\u8D28",hi:"\u9AD8",lo:"\u6D41\u7545",on:"\u5F00",off:"\u5173",lang:"\u8BED\u8A00",wipe:"\u5220\u9664\u5B58\u6863",wipe2:"\u5220\u9664\u5B58\u6863\u5E76\u91CD\u65B0\u5F00\u59CB\uFF1F",vip:"VIP \u51FA\u79DF\u8F66",vipGot:"VIP \u7ED9\u4E86\u4F60 {0} \u5C0F\u8D39",tut:["\u4E70\u4E0B\u4F60\u7684\u7B2C\u4E00\u8F86\u70ED\u72D7\u8F66","\u70B9\u70ED\u72D7\u8F66\u62DB\u5F85\u5BA2\u4EBA","\u591A\u4E70\u51E0\u8F86\uFF0C\u8D5A\u5F97\u66F4\u591A"],note:"\u4EC5\u4E3A\u6E38\u620F\u5E01\uFF0C\u6CA1\u6709\u73B0\u91D1\u4EF7\u503C\u3002",luck:"{0}% \u6982\u7387",reset:"\u91CD\u65B0\u51FA\u53D1\u3002\u58F0\u671B {0}",ev:{critic:["\u7F8E\u98DF\u8BC4\u8BBA\u5BB6\u5750\u4E0B\u4E86","\u5979\u8FD8\u6CA1\u7B11\uFF0C\u6B63\u5728\u5199\u7740\u4EC0\u4E48\u3002",[["\u7AEF\u4E0A\u62DB\u724C\u83DC","\u82B1\u8D39 {0}\u3002{1}\uFF1A40 \u79D2\u6536\u5165 \xD76"],["\u4E00\u89C6\u540C\u4EC1","30 \u79D2\u6536\u5165 \xD72"]],"\u56DB\u9897\u661F\uFF0C\u961F\u4F0D\u7ED5\u4E86\u4E00\u5708\u8857\u533A\u3002","\u5979\u5403\u5230\u4E00\u6839\u5934\u53D1\u3002\u867D\u7136\u662F\u5979\u81EA\u5DF1\u7684\u3002","\u5979\u7559\u4E0B\u666E\u901A\u7684\u5C0F\u8D39\u548C\u666E\u901A\u7684\u8BC4\u4EF7\u3002"],health:["\u536B\u751F\u68C0\u67E5\u5458","\u4ED6\u7528\u767D\u624B\u5957\u62B9\u8FC7\u67DC\u53F0\u3002",[["\u9A6C\u4E0A\u5168\u90E8\u6253\u626B","\u82B1\u8D39 {0}\u3002\u5FC5\u5B9A\u901A\u8FC7\uFF1A45 \u79D2\u6536\u5165 \xD72"],["\u8BF7\u4ED6\u5403\u514D\u8D39\u9910","{1}\uFF1A40 \u79D2\u6536\u5165 \xD74\u3002\u5931\u8D25\u8981\u4EA4\u7F5A\u6B3E"]],"\u901A\u8FC7\u4E86\uFF0C\u8FD8\u7ED9\u5B69\u5B50\u62FF\u4E86\u5F20\u8D34\u7EB8\u3002","\u4ED6\u4E0A\u73ED\u65F6\u4E0D\u5403\u4E1C\u897F\u3002\u4EA4\u4E86\u7F5A\u6B3E\u3002","\u4E00\u5C18\u4E0D\u67D3\uFF0C\u5927\u5BB6\u90FD\u6CE8\u610F\u5230\u4E86\u3002"],black:["\u6574\u6761\u8857\u505C\u7535\u4E86","\u534A\u6761\u5927\u9053\u4E00\u7247\u6F06\u9ED1\u3002\u4F60\u95FB\u5230\u4E86\u5546\u673A\uFF0C\u8FD8\u6709\u878D\u5316\u7684\u51B0\u6DC7\u6DCB\u3002",[["\u79DF\u4E00\u53F0\u53D1\u7535\u673A","\u82B1\u8D39 {0}\u3002\u8857\u4E0A\u552F\u4E00\u7684\u706F\uFF1A35 \u79D2\u6536\u5165 \xD75"],["\u5206\u53D1\u8721\u70DB","{1}\uFF1A40 \u79D2\u6536\u5165 \xD73"]],"\u53D8\u6210\u4E86\u4E24\u767E\u4EBA\u7684\u70DB\u5149\u665A\u9910\u3002","\u6709\u4EBA\u628A\u83DC\u5355\u70B9\u7740\u4E86\u3002\u5B89\u9759\u7684\u4E00\u665A\u3002","\u5927\u5BB6\u6765\u5145\u7535\uFF0C\u5C31\u7559\u4E0B\u6765\u4E86\u3002"],celeb:["\u90A3\u4E0D\u4F1A\u662F\u2026\u2026\uFF1F","\u665A\u4E0A\u6234\u58A8\u955C\uFF0C\u4E00\u53EA\u5F88\u5C0F\u7684\u72D7\uFF0C\u4E24\u4E2A\u4FDD\u9556\u3002",[["\u53EB\u6444\u5F71\u5E08\u6765","{1}\uFF1A25 \u79D2\u6536\u5165 \xD78"],["\u5B89\u6392\u5B89\u9759\u7684\u5EA7\u4F4D","40 \u79D2\u6536\u5165 \xD73"]],"\u5168\u57CE\u7684\u624B\u673A\u4E0A\u90FD\u662F\u3002","\u72D7\u54AC\u4E86\u6444\u5F71\u5E08\uFF0C\u4ED6\u4EEC\u8D70\u4E86\u3002","\u4ED6\u4EEC\u8FD8\u4F1A\u518D\u6765\uFF0C\u5C0F\u8D39\u4E5F\u5927\u65B9\u3002"],film:["\u5267\u7EC4\u770B\u4E2D\u4E86\u4F60\u7684\u8857\u89D2","\u4ED6\u4EEC\u4FDD\u8BC1\u516D\u70B9\u524D\u7ED3\u675F\u3002\u4ECE\u6765\u6CA1\u6709\u4EBA\u516D\u70B9\u524D\u7ED3\u675F\u8FC7\u3002",[["\u79DF\u7ED9\u4ED6\u4EEC","\u7ACB\u5373\u83B7\u5F97 {0}"],["\u8981\u4E00\u53E5\u53F0\u8BCD","{1}\uFF1A45 \u79D2\u6536\u5165 \xD75"]],"\u4F60\u7684\u90A3\u53E5\u53F0\u8BCD\u8FDB\u4E86\u9884\u544A\u7247\u3002","\u4F60\u88AB\u526A\u5149\u4E86\u3002","\u4ED6\u4EEC\u534A\u591C\u624D\u8D70\uFF0C\u94B1\u5012\u662F\u5230\u8D26\u4E86\u3002"],bus:["\u65C5\u6E38\u5927\u5DF4\u629B\u951A\u4E86","\u4E94\u5341\u4E8C\u4E2A\u997F\u7740\u809A\u5B50\u7684\u6E38\u5BA2\u7AD9\u5728\u4F60\u95E8\u53E3\u3002",[["\u5168\u90E8\u62DB\u5F85","8 \u79D2\u5185\u62FC\u547D\u70B9\u51FB"],["\u5356\u5730\u56FE\u7ED9\u4ED6\u4EEC","\u7ACB\u5373\u83B7\u5F97 {0}"]],"","","\u6CA1\u4EBA\u9700\u8981\u5730\u56FE\uFF0C\u4F46\u90FD\u4E70\u4E86\u3002"],rival:["\u4EF7\u683C\u6218","\u5BF9\u9762\u7684\u5E97\u6253\u4E86\u4E94\u6298\u3002",[["\u8DDF\u7740\u964D\u4EF7","\u82B1\u8D39 {0}\u3002{1}\uFF1A50 \u79D2\u6536\u5165 \xD75"],["\u53CD\u800C\u6DA8\u4EF7","40 \u79D2\u6536\u5165 \xD72"]],"\u4ED6\u4EEC\u63D0\u65E9\u5173\u95E8\uFF0C\u4F60\u6CA1\u6709\u3002","\u4E24\u5BB6\u90FD\u4E8F\u4E86\u3002\u4ED6\u5411\u4F60\u6325\u624B\u3002","\u4EBA\u4EEC\u89C9\u5F97\u8D35\u7684\u5C31\u662F\u597D\u7684\u3002"],pipe:["\u6C34\u7BA1\u7206\u4E86","\u539F\u6765\u7684\u53A8\u623F\u53D8\u6210\u4E86\u55B7\u6CC9\u3002",[["\u8BF7\u597D\u7684\u6C34\u7BA1\u5DE5","\u82B1\u8D39 {0}\u3002\u4FEE\u597D\uFF0C\u4E14 40 \u79D2\u6536\u5165 \xD72"],["\u7528\u80F6\u5E26\u7F20\u4E0A","{1}\uFF1A\u514D\u8D39\u3002\u5931\u8D25\u5219\u82B1\u4E09\u500D"]],"\u80F6\u5E26\u6491\u4F4F\u4E86\uFF0C\u5343\u4E07\u522B\u78B0\u3002","\u80F6\u5E26\u6CA1\u6491\u4F4F\u3002","\u56DB\u5341\u5206\u949F\uFF0C\u4E00\u5F20\u53D1\u7968\uFF0C\u6CA1\u6709\u95EE\u9898\u3002"],wed:["\u7A81\u5982\u5176\u6765\u7684\u5A5A\u793C","\u573A\u5730\u91CD\u590D\u9884\u8BA2\uFF0C\u4ED6\u4EEC\u7A7F\u7740\u793C\u670D\u7AD9\u5728\u5916\u9762\u3002",[["\u514D\u8D39\u627F\u529E","{1}\uFF1A30 \u79D2\u6536\u5165 \xD77"],["\u5F00\u4E2A\u4EF7","\u7ACB\u5373\u83B7\u5F97 {0}"]],"\u65B0\u5A18\u7684\u8868\u54E5\u4E3B\u6301\u65C5\u6E38\u8282\u76EE\u3002","\u7F8E\u597D\u7684\u591C\u665A\uFF0C\u53D4\u53D4\u5750\u574F\u4E86\u4E00\u628A\u6905\u5B50\u3002","\u4ED6\u4EEC\u4ED8\u4E86\u5168\u6B3E\uFF0C\u8DF3\u821E\u5230\u4E24\u70B9\u3002"],art:["\u6709\u4EBA\u5728\u4F60\u5899\u4E0A\u753B\u753B","\u4E00\u53EA\u6234\u7687\u51A0\u7684\u5341\u4E8C\u7C73\u9E3D\u5B50\uFF0C\u753B\u5F97\u8FD8\u4E0D\u9519\u3002",[["\u7559\u7740\u5B83","{1}\uFF1A45 \u79D2\u6536\u5165 \xD75"],["\u628A\u5899\u5356\u7ED9\u753B\u5ECA","\u7ACB\u5373\u83B7\u5F97 {0}"]],"\u73B0\u5728\u6709\u4EBA\u4E13\u7A0B\u6765\u770B\u4F60\u7684\u9E3D\u5B50\u3002","\u9E3D\u5B50\u6709\u7B7E\u540D\uFF0C\u662F\u5047\u7684\u3002","\u56DB\u4E2A\u4EBA\u628A\u4F60\u7684\u5899\u62AC\u8D70\u4E86\u3002"],storm:["\u98D3\u98CE\u8B66\u62A5","\u5929\u7A7A\u53D1\u7EFF\uFF0C\u4E3B\u64AD\u7A7F\u7740\u96E8\u8863\u3002",[["\u7528\u6728\u677F\u5C01\u7A97","\u82B1\u8D39 {0}\u3002\u5B89\u5168\uFF0C45 \u79D2\u6536\u5165 \xD74"],["\u529E\u4E00\u573A\u98D3\u98CE\u6D3E\u5BF9","{1}\uFF1A40 \u79D2\u6536\u5165 \xD77\u3002\u5931\u8D25\u8981\u8D54\u7A97\u6237"]],"\u98D3\u98CE\u8F6C\u5411\u5927\u6D77\uFF0C\u6D3E\u5BF9\u6CA1\u505C\u3002","\u68D5\u6988\u6811\u4ECE\u6B63\u95E8\u8FDB\u6765\u4E86\u3002","\u5927\u5BB6\u90FD\u6765\u5230\u6D77\u6EE9\u4E0A\u552F\u4E00\u5E72\u71E5\u7684\u623F\u95F4\u3002"],spring:["\u6625\u5047","\u56DB\u767E\u4E2A\u5B66\u751F\uFF0C\u4E00\u6761\u6BDB\u5DFE\u3002",[["\u628A\u95E8\u5168\u6253\u5F00","8 \u79D2\u5185\u62FC\u547D\u70B9\u51FB"],["\u8BF7\u4E00\u4F4D\u95E8\u536B","\u82B1\u8D39 {0}\u300250 \u79D2\u6536\u5165 \xD73"]],"","","\u961F\u4F0D\u6574\u6574\u9F50\u9F50\uFF0C\u6CA1\u4EBA\u77E5\u9053\u4ED6\u600E\u4E48\u505A\u5230\u7684\u3002"],dolphin:["\u6D77\u6E7E\u6765\u4E86\u6D77\u8C5A","\u4E00\u6574\u5BB6\u5B50\uFF0C\u5C31\u5728\u4F60\u95E8\u524D\u3002",[["\u6446\u597D\u6905\u5B50\uFF0C\u4E0D\u51FA\u58F0","{1}\uFF1A40 \u79D2\u6536\u5165 \xD75"],["\u5356\u8239\u7968","\u7ACB\u5373\u83B7\u5F97 {0}"]],"\u5B83\u4EEC\u5F85\u5230\u5929\u9ED1\uFF0C\u5BA2\u4EBA\u4E5F\u662F\u3002","\u5B83\u4EEC\u8D70\u4E86\uFF0C\u5BA2\u4EBA\u4E5F\u8D70\u4E86\u3002","\u6BCF\u4E2A\u4EBA\u81F3\u5C11\u770B\u5230\u4E86\u4E00\u7247\u9CCD\u3002"],whale:["\u8C6A\u5BA2\u5230\u4E86","\u4ED6\u7528\u624B\u8868\u7ED9\u53F8\u673A\u5F53\u5C0F\u8D39\u3002",[["\u7ED9\u4ED6\u6700\u9AD8\u793C\u9047","\u82B1\u8D39 {0}\u3002{1}\uFF1A35 \u79D2\u6536\u5165 \xD710"],["\u793C\u8C8C\u63A5\u5F85","45 \u79D2\u6536\u5165 \xD72"]],"\u4ED6\u5E26\u6765\u4E86\u5341\u4E00\u4E2A\u670B\u53CB\u3002","\u4ED6\u5728\u5927\u5802\u7761\u7740\u4E86\u3002","\u4ED6\u8BF4\u559C\u6B22\u8FD9\u91CC\u7684\u5E73\u5E38\u3002"],dust:["\u6C99\u5C18\u66B4","\u6C99\u6F20\u6765\u505A\u5BA2\u4E86\u3002",[["\u5C01\u597D\u95E8\u7A97","\u82B1\u8D39 {0}\u300245 \u79D2\u6536\u5165 \xD73"],["\u7EE7\u7EED\u8425\u4E1A","{1}\uFF1A35 \u79D2\u6536\u5165 \xD76\u3002\u5931\u8D25\u8981\u4ED8\u6E05\u6D01\u8D39"]],"\u4ED6\u4EEC\u53EA\u770B\u5F97\u89C1\u4F60\u5BB6\u7684\u706F\u3002","\u94A2\u7434\u91CC\u6709\u6C99\u5B50\u3002\u5230\u5904\u90FD\u6709\u6C99\u5B50\u3002","\u4E24\u767E\u4EBA\u5728\u5C4B\u91CC\u7B49\u98CE\u505C\u3002"],king:["\u6447\u6EDA\u4E4B\u738B\u5927\u4F1A","\u4E09\u767E\u4E2A\u7A7F\u767D\u8272\u8FDE\u4F53\u8863\u7684\u7537\u4EBA\u8981\u5403\u5348\u996D\u3002",[["\u8BA9\u4ED6\u4EEC\u7528\u5531\u6B4C\u6765\u4ED8","{1}\uFF1A40 \u79D2\u6536\u5165 \xD76"],["\u7167\u539F\u4EF7\u6536","\u7ACB\u5373\u83B7\u5F97 {0}"]],"\u4E09\u767E\u4EBA\u5927\u5408\u5531\uFF0C\u4EA4\u901A\u90FD\u505C\u4E86\u3002","\u4ED6\u4EEC\u6CA1\u80FD\u7EDF\u4E00\u8C03\u5B50\u3002","\u975E\u5E38\u611F\u8C22\u5404\u4F4D\u3002"]}},Yd={title:"SKYLINE",sub:"Compra un carrito de hot dogs. Qu\xE9date con la ciudad.",play:"Empezar con $10",cont:"Continuar",load:"Cargando la ciudad",sec:"/ s",worth:"Patrimonio",rank:"Puesto",demo:"Versi\xF3n de prueba",tabs:{biz:"Negocios",staff:"Equipo",up:"Mejoras",deal:"Tratos",life:"Lujos",leg:"Legado"},city:{ny:"Nueva York",mia:"Miami",veg:"Las Vegas"},cityD:{ny:"Donde empieza todo",mia:"Atardeceres, mar y ne\xF3n",veg:"La ciudad que nunca cierra"},map:"Viajar",here:"Est\xE1s aqu\xED",go:"Ir",look:"Dar una vuelta",openc:"Instalarse",opened:"Ya est\xE1s en {0}",lockb:"Inst\xE1late para hacer negocios aqu\xED",also:"Otras ciudades: {0} / s",travel:"Volando a {0}",needMia:"Primero inst\xE1late en Miami",buy:"Comprar",max:"M\xE1x.",next:"Pr\xF3x.",lv:"Nv.",forsale:"En venta",open:"Comprar",hire:"Contratar",promote:"Ascender",full:"Rango m\xE1ximo",every:"cada {0} s",at:"Ingresos \xD7{0} en Nv. {1}",needBiz:"Primero compra el negocio",newLook:"{0} estrena imagen",close:"Cerrar",ok:"Vale",claim:"Cobrar",biz:{cart:"Carrito de hot dogs",coffee:"Caf\xE9 de la Esquina",burger:"Prime Burger",pizza:"Pizza de Tony",market:"Mercado 24 h",diner:"Cafeter\xEDa de Rosie",theater:"Teatro Empire",bank:"Banco First Union",hotel:"Hotel The Regent",tower:"Torre Skyline",cone:"Carrito de helados",surf:"Surf Wave Rider",habana:"Caf\xE9 Habana",jet:"Motos de agua",marlin:"Blue Marlin Grill",coral:"Hotel The Coral",club:"Club Mirage",marina:"Marina Sunset",resort:"Resort Palm Royale",ocean:"Torre Ocean One",taco:"Tacos El Rey",gift:"Tienda de recuerdos",pawn:"Empe\xF1os Lucky",chapel:"Capilla Lucky Hearts",motel:"Motel Star Dune",buffet:"Buf\xE9 Big Fork",magic:"Teatro m\xE1gico Marlo",arena:"Desert Arena",wheel:"Noria gigante",ace:"The Golden Ace"},mgr:{cart:["Sal Romano","Nunca ha quemado un pan"],coffee:["Mia Chen","Sabe el nombre de cada cliente"],burger:["Deshawn Carter","La plancha m\xE1s r\xE1pida de Midtown"],pizza:["Tony Bianchi Jr.","Receta de pap\xE1, precios suyos"],market:["Priya Patel","No duerme desde 2019"],diner:["Rosie Malone","Llama \xABcari\xF1o\xBB a todo el mundo"],theater:["Victor Hale","Llora en cada estreno"],bank:["Eleanor Whitlock","Cuenta m\xE1s r\xE1pido que la m\xE1quina"],hotel:["Marcel Dubois","Te consigue mesa donde sea"],tower:["Naomi Brooks","Tu futura competencia"],cone:["Luz Moreno","Las chispas son gratis, una vez"],surf:["Kai Nakoa","Llega tarde si hay buenas olas"],habana:["Abuela Rosa","No te deja irte con hambre"],jet:["Dex Rivers","Solo ha perdido dos motos"],marlin:["Capit\xE1n Sol","El pez crece cada vez que lo cuenta"],coral:["Vivienne Lark","Sabe qui\xE9n durmi\xF3 en la 12"],club:["DJ Mirage","Nadie la ha visto de d\xEDa"],marina:["Otto Lindqvist","Aparca un yate con un dedo"],resort:["Isabel Fontaine","Hace cisnes con las toallas"],ocean:["Raf Delgado","Vende atardeceres por planta"],taco:["El Rey","El \xFAnico rey de la ciudad"],gift:["Doreen Pike","Vendi\xF3 9000 bolas de nieve en el desierto"],pawn:["Lenny Cruz","Cada objeto tiene su historia triste"],chapel:["Reverenda Joy","Cuatro minutos, anillos incluidos"],motel:["Earl Dawson","Recuerda todas las matr\xEDculas"],buffet:["Big Tina","Nunca ha visto ganar a nadie"],magic:["El Gran Marlo","Serr\xF3 su presupuesto por la mitad"],arena:["Coach Bell","Agota entradas antes de tener concierto"],wheel:["June Park","Tiene v\xE9rtigo y no lo cuenta"],ace:["Dominic Sterling","La casa siempre sonr\xEDe"]},mtip:"Los encargados atienden por ti, incluso cuando no est\xE1s. Con cada ascenso van un 25 % m\xE1s r\xE1pido.",up:{mustard:"Mostaza secreta",beans:"Caf\xE9 de origen \xFAnico",grill:"Plancha de hierro",bun:"Pan brioche tostado",oven:"Horno de carb\xF3n",card:"Tarjeta de puntos",fridge:"C\xE1mara frigor\xEDfica",latte:"Concurso de latte art",jukebox:"Gramola antigua",secret:"Men\xFA secreto",ads:"Campa\xF1a de vallas",screen:"Pantalla gigante",slice:"Porci\xF3n a un d\xF3lar",vault:"C\xE1mara m\xE1s grande",night:"Reparto de medianoche",app:"App de un toque",suite:"Suites en el \xE1tico",pie:"Famosa tarta de cerezas",oscars:"Noche de premios",antenna:"Antena de emisi\xF3n",bond:"Bonos municipales",brand:"Un nombre conocido",waffle:"Barquillos reci\xE9n hechos",wax:"Cera gratis",cortado:"La historia del caf\xE9 a cinco centavos",turbo:"Motos m\xE1s r\xE1pidas",radio:"Tu programa de radio",oyster:"Hora feliz de ostras",neon:"Ne\xF3n rosa m\xE1s brillante",dj:"DJ de fama mundial",regatta:"Regata anual",spa:"Spa frente al mar",helipad:"Helipuerto en la azotea",tv:"Programa en horario estelar",salsa:"Salsa de chile fantasma",magnet:"Imanes de edici\xF3n limitada",guitar:"Una guitarra famosa",limo:"Limusina rosa",pool:"Piscina en forma de coraz\xF3n",shrimp:"Gambas sin fin",tiger:"El tigre que desaparece",jumbo:"Pantallas envolventes",gondola:"Cabinas con champ\xE1n",floor:"Sala de grandes apuestas",legend:"Leyenda viva"},allb:"Todos los negocios \xD7{0}",oneb:"{0} \xD7{1}",noUp:"Nada nuevo por ahora. Abre m\xE1s negocios.",auc:"Subasta de propiedades",aucWait:"Pr\xF3xima subasta en {0}",aucNow:"Se subasta: {0}",aucGo:"Entrar",lots:{garage:"Aparcamiento",billboard:"Valla en la esquina",warehouse:"Almac\xE9n en Red Hook",brownstone:"Casa brownstone",rooftop:"Bar en la azotea",pier:"Viejo muelle",gallery:"Galer\xEDa de arte",subway:"Galer\xEDa del metro",stadium:"Palco del estadio",island:"Isla privada"},lotFx:"Todos los ingresos \xD7{0}, para siempre",bid:"Ofrecer {0}",pass:"Retirarse",lead:"Tu oferta es la m\xE1s alta",other:"{0} ofrece {1}",once:"A la una\u2026",twice:"A las dos\u2026",sold:"\xA1Vendido!",won:"Es tuyo: {0}",lost:"Se lo lleva {0} por {1}",allLots:"Todas las propiedades son tuyas.",riv:"Compra a tus rivales",rivs:{pete:["Pete el del carrito","Vende paraguas cuando llueve"],gina:["Gina Russo","Tres lavander\xEDas, sin cambio"],moe:["Moe Feldman","El rey del colch\xF3n de Queens"],vance:["Vance Porter","Aparca coches y los colecciona"],duke:["Duke Callahan","Dicen que los muelles son suyos"],lena:["Lena Voss","Compra edificios por manzanas"],roth:["Los hermanos Roth","No se hablan"],ivy:["Ivy Kensington","Dinero viejo, rencores m\xE1s viejos"],sterling:["Grupo Sterling","Cuarenta abogados, un plan"],augusta:["Augusta Crane","Levant\xF3 media ciudad"],santos:["Santos Vega","Due\xF1o de cada plaza junto a la playa"],bianca:["Bianca Flores","Tres clubes, cero sue\xF1o"],captain:["Capit\xE1n Moreau","Su yate tiene un yate"],ruby:["Ruby LaRue","Corista retirada, casera en activo"],colonel:["El Coronel","Nadie sabe de qu\xE9"],house:["La Casa","Siempre gana. Hasta ahora"]},rivNeed:"Primero supera {0} de patrimonio",rivBuy:"Comprar",rivFx:"Todos los ingresos \xD71,2",rivDone:"Has comprado a {0}",stk:"Bolsa",stks:{HTDG:"Hot Diggity Foods",BRKL:"Brooklyn Bricks",NEON:"Neon Media",GOTH:"Gotham Rail",MOON:"Moonshot Labs"},stkNote:"Empresas inventadas y dinero de juego. Los precios son aleatorios.",sell:"Vender",hold:"Tienes {0}",noHold:"Sin acciones",news:[["{0} supera todas las previsiones",1],["{0} firma un contrato gigante",1],["{0} retira su producto estrella",-1],["El jefe de {0} dimite en directo",-1],["Rumor: alguien est\xE1 comprando {0}",1],["Se inunda el almac\xE9n de {0}",-1]],goals:{lv1:"Abre {0}",lv:"Lleva {0} al Nv. {1}",mg:"Contrata un encargado: {0}",up:"Compra la mejora \xAB{0}\xBB",ev:"Resuelve {0} sucesos",trade:"Compra o vende acciones",win:"Gana {0} subastas",win1:"Gana una subasta",vip:"Atrapa {0} taxis VIP",riv:"Compra a {0} rivales",riv1:"Compra a un rival",sold:"Vende la empresa",city:"Inst\xE1late en {0}",own:"Consigue {0} lujos"},leg:"Vender la empresa",legTxt:"V\xE9ndelo todo, vuelve al carrito y conserva tu reputaci\xF3n. Cada punto suma un 5 % a todo lo que ganes, para siempre.",legHave:"Reputaci\xF3n {0}",legGain:"Vende ahora: +{0} de reputaci\xF3n",legNo:"Gana m\xE1s para que alguien quiera comprar.",legSure:"\xBFVenderlo todo?",legSure2:"Conservas reputaci\xF3n, lujos y logros. Negocios, ciudades, equipo, dinero y acciones empiezan de cero.",legYes:"Venderlo todo",cancel:"Todav\xEDa no",ach:"Logros",achFx:"Cada uno suma un 2 % de ingresos",life:"Tu colecci\xF3n",lifeTip:"Date un capricho. Cada uno cambia tu partida y lo conservas al vender la empresa.",lux:{watch:["Reloj de oro","Atender a mano paga \xD73"],coupe:["Cup\xE9 rojo","Propinas VIP \xD72"],art:["Cuadro abstracto","Premios de objetivos \xD72"],piano:["Piano de cola","+10 % de suerte en sucesos"],speed:["Yate a motor","Ingresos completos en tu ausencia"],sport:["Deportivo negro","El doble de taxis VIP"],heli:["Helic\xF3ptero","El doble de subastas"],yacht:["Superyate","Todos los ingresos \xD71,5"],pent:["\xC1tico","Todos los ingresos \xD71,5"],jet:["Jet privado","Todos los negocios un 25 % m\xE1s r\xE1pidos"]},got:"Es tuyo: {0}",achs:{c1:"Primeros $1.000",c2:"Millonario",c3:"Milmillonario",c4:"Billonario",t1:"Atiende a mano 100 veces",t2:"Atiende a mano 1000 veces",e1:"Resuelve 5 sucesos",e2:"Resuelve 25 sucesos",v1:"Atrapa 5 taxis VIP",w1:"Gana 3 subastas",m1:"Contrata a 5 encargados",m2:"Contrata a 10 encargados",s1:"Haz 10 operaciones",r1:"Compra a 5 rivales",l1:"4 negocios en Nv. 25",l2:"La manzana es tuya",y1:"Instalado en Miami",y2:"Instalado en Las Vegas",l3:"La playa es tuya",l4:"La avenida es tuya",k1:"Ten 3 lujos",k2:"Ten todos los lujos",d1:"Vende la empresa",d2:"V\xE9ndela 5 veces"},achGot:"Logro: {0}",back:"Mientras no estabas",backTxt:"Tus encargados trabajaron {0}.",h:" h",m:" min",s:" s",set:"Ajustes",snd:"Sonido",mus:"M\xFAsica",gfx:"Gr\xE1ficos",hi:"Altos",lo:"Ligeros",on:"S\xED",off:"No",lang:"Idioma",wipe:"Borrar partida",wipe2:"\xBFBorrar la partida y empezar de nuevo?",vip:"Taxi VIP",vipGot:"El VIP te dej\xF3 {0}",tut:["Compra tu primer carrito","Toca el carrito para atender","Compra m\xE1s carritos y gana m\xE1s"],note:"Solo dinero de juego. No tiene valor real.",luck:"{0} % de suerte",reset:"Empiezas de nuevo. Reputaci\xF3n {0}",ev:{critic:["Se sienta una cr\xEDtica gastron\xF3mica","A\xFAn no ha sonre\xEDdo. Est\xE1 escribiendo algo.",[["Servir la especialidad","Cuesta {0}. {1}: ingresos \xD76 durante 40 s"],["Tratarla como a todos","Ingresos \xD72 durante 30 s"]],"Cuatro estrellas. La cola da la vuelta a la manzana.","Encontr\xF3 un pelo. Era suyo, pero aun as\xED.","Dej\xF3 una propina normal y una rese\xF1a normal."],health:["Inspector de sanidad","Pasa un guante blanco por el mostrador.",[["Limpiarlo todo ya","Cuesta {0}. Seguro: ingresos \xD72 durante 45 s"],["Ofrecerle comida gratis","{1}: ingresos \xD74 durante 40 s. Si no, pagas multa"]],"Aprobado. Se llev\xF3 una pegatina para su hijo.","No come en horas de trabajo. Multa pagada.","Impecable. La gente se da cuenta."],black:["La calle se queda a oscuras","Media avenida sin luz. Huele a oportunidad y a helado derretido.",[["Alquilar un generador","Cuesta {0}. La \xFAnica luz: ingresos \xD75 durante 35 s"],["Repartir velas","{1}: ingresos \xD73 durante 40 s"]],"Cena con velas para doscientos.","Alguien prendi\xF3 fuego a un men\xFA. Noche tranquila.","Vinieron a cargar el m\xF3vil y se quedaron."],celeb:["\xBFEs quien creo que es?","Gafas de sol de noche, un perro diminuto, dos escoltas.",[["Llamar a los fot\xF3grafos","{1}: ingresos \xD78 durante 25 s"],["Ofrecer una mesa discreta","Ingresos \xD73 durante 40 s"]],"Est\xE1 en todos los m\xF3viles de la ciudad.","El perro mordi\xF3 a un fot\xF3grafo. Se fueron.","Volver\xE1n, y dan buena propina."],film:["Un rodaje quiere tu esquina","Prometen acabar a las seis. Nadie ha acabado nunca a las seis.",[["Alquil\xE1rsela","Recibe {0} ahora"],["Pedir una frase","{1}: ingresos \xD75 durante 45 s"]],"Tu frase sali\xF3 en el tr\xE1iler.","Te cortaron entero.","Se fueron a medianoche. El pago lleg\xF3."],bus:["Se aver\xEDa un autob\xFAs tur\xEDstico","Cincuenta y dos turistas hambrientos bajan en tu acera.",[["Atenderlos a todos","Toca lo m\xE1s r\xE1pido que puedas durante 8 s"],["Venderles mapas","Recibe {0} ahora"]],"","","Nadie necesitaba un mapa. Los compraron igual."],rival:["Guerra de precios","La tienda de enfrente vende a mitad de precio.",[["Igualarlos","Cuesta {0}. {1}: ingresos \xD75 durante 50 s"],["Subir los tuyos","Ingresos \xD72 durante 40 s"]],"Ellos cerraron pronto. T\xFA no.","Los dos perdisteis dinero. Te salud\xF3.","La gente cree que lo caro es bueno."],pipe:["Se rompe una tuber\xEDa","Hay una fuente donde estaba la cocina.",[["Llamar al buen fontanero","Cuesta {0}. Arreglado, e ingresos \xD72 durante 40 s"],["Ponerle cinta","{1}: gratis. Si no, cuesta el triple"]],"La cinta aguanta. No toques la cinta.","La cinta no aguant\xF3.","Cuarenta minutos, una factura, ninguna pregunta."],wed:["Una boda de \xFAltima hora","Su local ten\xEDa doble reserva. Esperan fuera vestidos de gala.",[["Celebrarla gratis","{1}: ingresos \xD77 durante 30 s"],["Poner precio","Recibe {0} ahora"]],"El primo de la novia presenta un programa de viajes.","Noche preciosa. El t\xEDo rompi\xF3 una silla.","Pagaron todo y bailaron hasta las dos."],art:["Han pintado tu pared","Una paloma de doce metros con corona. Es bastante buena.",[["Dejarla","{1}: ingresos \xD75 durante 45 s"],["Vender la pared a una galer\xEDa","Recibe {0} ahora"]],"Ahora viajan para ver tu paloma.","La paloma estaba firmada. Era falsa.","Cuatro hombres se llevaron tu pared."],storm:["Alerta de hurac\xE1n","El cielo est\xE1 verde y la presentadora lleva impermeable.",[["Tapiar las ventanas","Cuesta {0}. Seguro, ingresos \xD74 durante 45 s"],["Montar una fiesta","{1}: ingresos \xD77 durante 40 s. Si no, pagas las ventanas"]],"Se desvi\xF3 al mar. La fiesta sigui\xF3.","La palmera entr\xF3 por la puerta principal.","Todos vinieron al \xFAnico sitio seco de la playa."],spring:["Vacaciones de primavera","Cuatrocientos estudiantes, una toalla.",[["Abrir todas las puertas","Toca lo m\xE1s r\xE1pido que puedas durante 8 s"],["Contratar un portero","Cuesta {0}. Ingresos \xD73 durante 50 s"]],"","","Fila ordenada. Nadie sabe c\xF3mo lo hizo."],dolphin:["Delfines en la bah\xEDa","Una familia entera, justo delante de tu local.",[["Sacar sillas sin decir nada","{1}: ingresos \xD75 durante 40 s"],["Vender billetes de barco","Recibe {0} ahora"]],"Se quedaron hasta la noche. Los clientes tambi\xE9n.","Se fueron. Los clientes tambi\xE9n.","Todos vieron al menos una aleta."],whale:["Llega un gran apostador","Le da un reloj de propina al ch\xF3fer.",[["Trato de lujo","Cuesta {0}. {1}: ingresos \xD710 durante 35 s"],["Trato amable","Ingresos \xD72 durante 45 s"]],"Trajo a once amigos.","Se durmi\xF3 en el vest\xEDbulo.","Dijo que le gust\xF3 lo normal que era."],dust:["Tormenta de arena","El desierto viene de visita.",[["Sellar las puertas","Cuesta {0}. Ingresos \xD73 durante 45 s"],["Seguir abiertos","{1}: ingresos \xD76 durante 35 s. Si no, pagas la limpieza"]],"Eras la \xFAnica luz que ve\xEDan.","Hay arena en el piano. Hay arena en todo.","Doscientas personas esperaron dentro."],king:["Convenci\xF3n de reyes del rock","Trescientos hombres de mono blanco quieren comer.",[["Que paguen cantando","{1}: ingresos \xD76 durante 40 s"],["Cobrar precio completo","Recibe {0} ahora"]],"Trescientas voces, un estribillo. Se par\xF3 el tr\xE1fico.","No se pusieron de acuerdo en el tono.","Muchas, muchas gracias."]}},$d={title:"SKYLINE",sub:"Achetez un chariot \xE0 hot-dogs. Emparez-vous de la ville.",play:"Commencer avec 10 $",cont:"Continuer",load:"Chargement de la ville",sec:"/ s",worth:"Fortune",rank:"Rang",demo:"Version d\u2019essai",tabs:{biz:"Affaires",staff:"\xC9quipe",up:"Am\xE9liorer",deal:"March\xE9s",life:"Luxe",leg:"H\xE9ritage"},city:{ny:"New York",mia:"Miami",veg:"Las Vegas"},cityD:{ny:"L\xE0 o\xF9 tout commence",mia:"Couchers de soleil, mer et n\xE9ons",veg:"La ville qui ne ferme jamais"},map:"Voyager",here:"Vous \xEAtes ici",go:"Y aller",look:"Visiter",openc:"S\u2019installer",opened:"Bienvenue \xE0 {0}",lockb:"Installez-vous pour faire des affaires ici",also:"Autres villes : {0} / s",travel:"Vol vers {0}",needMia:"Installez-vous d\u2019abord \xE0 Miami",buy:"Acheter",max:"Max",next:"Palier",lv:"Nv",forsale:"\xC0 vendre",open:"Acheter",hire:"Engager",promote:"Promouvoir",full:"Rang max",every:"toutes les {0} s",at:"Revenus \xD7{0} au Nv {1}",needBiz:"Achetez d\u2019abord l\u2019affaire",newLook:"{0} fait peau neuve",close:"Fermer",ok:"OK",claim:"Encaisser",biz:{cart:"Chariot \xE0 hot-dogs",coffee:"Caf\xE9 du coin",burger:"Prime Burger",pizza:"Pizza de Tony",market:"\xC9picerie 24 h",diner:"Diner de Rosie",theater:"Th\xE9\xE2tre Empire",bank:"Banque First Union",hotel:"H\xF4tel The Regent",tower:"Tour Skyline",cone:"Chariot de glaces",surf:"Surf Wave Rider",habana:"Caf\xE9 Habana",jet:"Location de jet-skis",marlin:"Blue Marlin Grill",coral:"H\xF4tel The Coral",club:"Club Mirage",marina:"Marina Sunset",resort:"Palm Royale Resort",ocean:"Tour Ocean One",taco:"Tacos El Rey",gift:"Boutique de souvenirs",pawn:"Pr\xEAteur Lucky",chapel:"Chapelle Lucky Hearts",motel:"Motel Star Dune",buffet:"Buffet Big Fork",magic:"Th\xE9\xE2tre magique Marlo",arena:"Desert Arena",wheel:"Grande roue",ace:"The Golden Ace"},mgr:{cart:["Sal Romano","N\u2019a jamais br\xFBl\xE9 un pain"],coffee:["Mia Chen","Conna\xEEt tous les habitu\xE9s"],burger:["Deshawn Carter","Le gril le plus rapide de Midtown"],pizza:["Tony Bianchi Jr.","Recette de papa, prix \xE0 lui"],market:["Priya Patel","N\u2019a pas dormi depuis 2019"],diner:["Rosie Malone","Appelle tout le monde \xAB mon chou \xBB"],theater:["Victor Hale","Pleure \xE0 chaque premi\xE8re"],bank:["Eleanor Whitlock","Compte plus vite que la machine"],hotel:["Marcel Dubois","Vous trouve une table partout"],tower:["Naomi Brooks","Votre future concurrente"],cone:["Luz Moreno","Vermicelles offerts, une fois"],surf:["Kai Nakoa","En retard quand les vagues sont belles"],habana:["Abuela Rosa","Ne vous laisse pas partir le ventre vide"],jet:["Dex Rivers","N\u2019a perdu que deux jet-skis"],marlin:["Capitaine Sol","Le poisson grandit \xE0 chaque r\xE9cit"],coral:["Vivienne Lark","Sait qui a dormi chambre 12"],club:["DJ Mirage","Personne ne l\u2019a vue en plein jour"],marina:["Otto Lindqvist","Gare un yacht d\u2019un doigt"],resort:["Isabel Fontaine","Plie les serviettes en cygnes"],ocean:["Raf Delgado","Vend le coucher de soleil par \xE9tage"],taco:["El Rey","Le seul roi de la ville"],gift:["Doreen Pike","9 000 boules \xE0 neige vendues en plein d\xE9sert"],pawn:["Lenny Cruz","Chaque objet a son histoire triste"],chapel:["R\xE9v\xE9rende Joy","Quatre minutes, alliances comprises"],motel:["Earl Dawson","Retient toutes les plaques"],buffet:["Big Tina","N\u2019a jamais vu personne gagner"],magic:["Le Grand Marlo","A sci\xE9 son budget en deux"],arena:["Coach Bell","Complet avant m\xEAme d\u2019avoir un concert"],wheel:["June Park","A le vertige, n\u2019en parle pas"],ace:["Dominic Sterling","La maison sourit toujours"]},mtip:"Les g\xE9rants travaillent pour vous, m\xEAme en votre absence. Chaque promotion les rend 25 % plus rapides.",up:{mustard:"Moutarde secr\xE8te",beans:"Grains d\u2019origine unique",grill:"Gril en fonte",bun:"Pains brioch\xE9s grill\xE9s",oven:"Four \xE0 charbon",card:"Carte de fid\xE9lit\xE9",fridge:"Chambre froide",latte:"Concours de latte art",jukebox:"Juke-box d\u2019\xE9poque",secret:"Menu secret",ads:"Campagne d\u2019affichage",screen:"\xC9cran g\xE9ant",slice:"Part \xE0 un dollar",vault:"Coffre plus grand",night:"Livraison de minuit",app:"Commande en un geste",suite:"Suites au dernier \xE9tage",pie:"C\xE9l\xE8bre tarte aux cerises",oscars:"Soir\xE9e des prix",antenna:"Antenne de diffusion",bond:"Obligations de la ville",brand:"Un nom connu de tous",waffle:"Cornets frais",wax:"Wax offerte",cortado:"L\u2019histoire du caf\xE9 \xE0 cinq cents",turbo:"Jet-skis plus rapides",radio:"Votre \xE9mission de radio",oyster:"Happy hour aux hu\xEEtres",neon:"N\xE9on rose plus vif",dj:"DJ de renomm\xE9e mondiale",regatta:"R\xE9gate annuelle",spa:"Spa face \xE0 la mer",helipad:"H\xE9liport sur le toit",tv:"\xC9mission en prime time",salsa:"Salsa au piment fant\xF4me",magnet:"Aimants en \xE9dition limit\xE9e",guitar:"Une guitare c\xE9l\xE8bre",limo:"Limousine rose",pool:"Piscine en c\u0153ur",shrimp:"Crevettes \xE0 volont\xE9",tiger:"Le tigre qui dispara\xEEt",jumbo:"\xC9crans panoramiques",gondola:"Cabines au champagne",floor:"Salon des grosses mises",legend:"L\xE9gende vivante"},allb:"Toutes les affaires \xD7{0}",oneb:"{0} \xD7{1}",noUp:"Rien de neuf. Ouvrez d\u2019autres affaires.",auc:"Vente aux ench\xE8res",aucWait:"Prochaine vente dans {0}",aucNow:"Aux ench\xE8res : {0}",aucGo:"Participer",lots:{garage:"Parking",billboard:"Panneau d\u2019angle",warehouse:"Entrep\xF4t de Red Hook",brownstone:"Maison brownstone",rooftop:"Bar sur le toit",pier:"Vieil embarcad\xE8re",gallery:"Galerie d\u2019art",subway:"Galerie du m\xE9tro",stadium:"Loge du stade",island:"\xCEle priv\xE9e"},lotFx:"Tous les revenus \xD7{0}, pour toujours",bid:"Miser {0}",pass:"Renoncer",lead:"Votre offre est la plus haute",other:"{0} mise {1}",once:"Une fois\u2026",twice:"Deux fois\u2026",sold:"Adjug\xE9 !",won:"C\u2019est \xE0 vous : {0}",lost:"{0} l\u2019emporte pour {1}",allLots:"Tous les biens de la ville sont \xE0 vous.",riv:"Racheter vos rivaux",rivs:{pete:["Pete au chariot","Vend des parapluies quand il pleut"],gina:["Gina Russo","Trois laveries, pas de monnaie"],moe:["Moe Feldman","Le roi du matelas du Queens"],vance:["Vance Porter","Gare des voitures, les collectionne"],duke:["Duke Callahan","Les quais seraient \xE0 lui"],lena:["Lena Voss","Ach\xE8te des immeubles par p\xE2t\xE9s"],roth:["Les fr\xE8res Roth","Ne se parlent plus"],ivy:["Ivy Kensington","Vieil argent, rancunes plus vieilles"],sterling:["Groupe Sterling","Quarante avocats, un plan"],augusta:["Augusta Crane","A b\xE2ti la moiti\xE9 de la ville"],santos:["Santos Vega","Poss\xE8de chaque place pr\xE8s de la plage"],bianca:["Bianca Flores","Trois clubs, z\xE9ro sommeil"],captain:["Capitaine Moreau","Son yacht a un yacht"],ruby:["Ruby LaRue","Danseuse retrait\xE9e, propri\xE9taire active"],colonel:["Le Colonel","De quoi, nul ne sait"],house:["La Maison","Elle gagne toujours. Jusqu\u2019ici"]},rivNeed:"D\xE9passez d\u2019abord {0} de fortune",rivBuy:"Racheter",rivFx:"Tous les revenus \xD71,2",rivDone:"Vous avez rachet\xE9 {0}",stk:"Bourse",stks:{HTDG:"Hot Diggity Foods",BRKL:"Brooklyn Bricks",NEON:"Neon Media",GOTH:"Gotham Rail",MOON:"Moonshot Labs"},stkNote:"Soci\xE9t\xE9s invent\xE9es et argent fictif. Les prix sont al\xE9atoires.",sell:"Vendre",hold:"Vous avez {0}",noHold:"Aucune action",news:[["{0} d\xE9passe toutes les pr\xE9visions",1],["{0} signe un contrat g\xE9ant",1],["{0} rappelle son produit phare",-1],["Le patron de {0} d\xE9missionne en direct",-1],["Rumeur : quelqu\u2019un rach\xE8te {0}",1],["L\u2019entrep\xF4t de {0} inond\xE9",-1]],goals:{lv1:"Ouvrir : {0}",lv:"{0} au Nv {1}",mg:"Engager un g\xE9rant : {0}",up:"Acheter \xAB {0} \xBB",ev:"G\xE9rer {0} \xE9v\xE9nements",trade:"Acheter ou vendre une action",win:"Gagner {0} ench\xE8res",win1:"Gagner une ench\xE8re",vip:"Attraper {0} taxis VIP",riv:"Racheter {0} rivaux",riv1:"Racheter un rival",sold:"Vendre la soci\xE9t\xE9",city:"S\u2019installer \xE0 {0}",own:"Poss\xE9der {0} objets de luxe"},leg:"Vendre la soci\xE9t\xE9",legTxt:"Vendez tout, repartez du chariot et gardez votre r\xE9putation. Chaque point ajoute 5 % \xE0 tous vos gains, pour toujours.",legHave:"R\xE9putation {0}",legGain:"Vendre maintenant : +{0} de r\xE9putation",legNo:"Gagnez davantage pour trouver un acheteur.",legSure:"Tout vendre ?",legSure2:"Vous gardez r\xE9putation, luxe et succ\xE8s. Affaires, villes, \xE9quipe, argent et actions repartent de z\xE9ro.",legYes:"Tout vendre",cancel:"Pas encore",ach:"Succ\xE8s",achFx:"Chacun ajoute 2 % de revenus",life:"Votre collection",lifeTip:"Faites-vous plaisir. Chaque objet change votre partie, et vous les gardez en vendant la soci\xE9t\xE9.",lux:{watch:["Montre en or","Service \xE0 la main pay\xE9 \xD73"],coupe:["Coup\xE9 rouge","Pourboires VIP \xD72"],art:["Tableau abstrait","Primes d\u2019objectifs \xD72"],piano:["Piano \xE0 queue","+10 % de chance aux \xE9v\xE9nements"],speed:["Yacht \xE0 moteur","Revenus complets en votre absence"],sport:["Voiture de sport noire","Deux fois plus de taxis VIP"],heli:["H\xE9licopt\xE8re","Deux fois plus d\u2019ench\xE8res"],yacht:["Superyacht","Tous les revenus \xD71,5"],pent:["Penthouse","Tous les revenus \xD71,5"],jet:["Jet priv\xE9","Toutes les affaires 25 % plus rapides"]},got:"C\u2019est \xE0 vous : {0}",achs:{c1:"Premiers 1 000 $",c2:"Millionnaire",c3:"Milliardaire",c4:"Mille milliards",t1:"Servir 100 fois \xE0 la main",t2:"Servir 1 000 fois \xE0 la main",e1:"G\xE9rer 5 \xE9v\xE9nements",e2:"G\xE9rer 25 \xE9v\xE9nements",v1:"Attraper 5 taxis VIP",w1:"Gagner 3 ench\xE8res",m1:"Engager 5 g\xE9rants",m2:"Engager 10 g\xE9rants",s1:"Faire 10 op\xE9rations",r1:"Racheter 5 rivaux",l1:"4 affaires au Nv 25",l2:"Tout le p\xE2t\xE9 est \xE0 vous",y1:"Install\xE9 \xE0 Miami",y2:"Install\xE9 \xE0 Las Vegas",l3:"Toute la plage est \xE0 vous",l4:"Tout le Strip est \xE0 vous",k1:"3 objets de luxe",k2:"Toute la collection",d1:"Vendre la soci\xE9t\xE9",d2:"La vendre 5 fois"},achGot:"Succ\xE8s : {0}",back:"Pendant votre absence",backTxt:"Vos g\xE9rants ont travaill\xE9 {0}.",h:" h",m:" min",s:" s",set:"R\xE9glages",snd:"Sons",mus:"Musique",gfx:"Graphismes",hi:"\xC9lev\xE9s",lo:"L\xE9gers",on:"Oui",off:"Non",lang:"Langue",wipe:"Supprimer la partie",wipe2:"Supprimer la partie et recommencer ?",vip:"Taxi VIP",vipGot:"Le VIP vous laisse {0}",tut:["Achetez votre premier chariot","Touchez le chariot pour servir","Achetez d\u2019autres chariots pour gagner plus"],note:"Argent fictif, sans valeur r\xE9elle.",luck:"{0} % de chance",reset:"Nouveau d\xE9part. R\xE9putation {0}",ev:{critic:["Une critique culinaire s\u2019installe","Elle n\u2019a pas encore souri. Elle \xE9crit quelque chose.",[["Servir la sp\xE9cialit\xE9","Co\xFBte {0}. {1} : revenus \xD76 pendant 40 s"],["La traiter comme tout le monde","Revenus \xD72 pendant 30 s"]],"Quatre \xE9toiles. La file fait le tour du p\xE2t\xE9.","Elle a trouv\xE9 un cheveu. Le sien, mais quand m\xEAme.","Pourboire normal, critique normale."],health:["Inspecteur de l\u2019hygi\xE8ne","Il passe un gant blanc sur le comptoir.",[["Tout nettoyer, maintenant","Co\xFBte {0}. R\xE9ussite assur\xE9e : revenus \xD72 pendant 45 s"],["Lui offrir \xE0 manger","{1} : revenus \xD74 pendant 40 s. Sinon, amende"]],"Valid\xE9. Il a pris un autocollant pour son fils.","Il ne mange pas en service. Amende pay\xE9e.","Impeccable. Les gens le remarquent."],black:["Panne de courant","La moiti\xE9 de l\u2019avenue est dans le noir. \xC7a sent l\u2019occasion et la glace fondue.",[["Louer un g\xE9n\xE9rateur","Co\xFBte {0}. Seule lumi\xE8re de la rue : revenus \xD75 pendant 35 s"],["Distribuer des bougies","{1} : revenus \xD73 pendant 40 s"]],"D\xEEner aux chandelles pour deux cents.","Quelqu\u2019un a br\xFBl\xE9 un menu. Soir\xE9e calme.","Venus charger leur t\xE9l\xE9phone, ils sont rest\xE9s."],celeb:["Est-ce bien elle ?","Lunettes noires la nuit, un tout petit chien, deux gardes.",[["Appeler les photographes","{1} : revenus \xD78 pendant 25 s"],["Proposer une table discr\xE8te","Revenus \xD73 pendant 40 s"]],"C\u2019est sur tous les t\xE9l\xE9phones de la ville.","Le chien a mordu un photographe. Ils sont partis.","Ils reviendront, et les pourboires sont bons."],film:["Un tournage veut votre coin de rue","Ils promettent de finir \xE0 six heures. Personne n\u2019a jamais fini \xE0 six heures.",[["Leur louer","Recevez {0} maintenant"],["Demander une r\xE9plique","{1} : revenus \xD75 pendant 45 s"]],"Votre r\xE9plique est dans la bande-annonce.","Vous avez \xE9t\xE9 coup\xE9 au montage.","Partis \xE0 minuit. Le ch\xE8que est pass\xE9."],bus:["Un car de touristes en panne","Cinquante-deux touristes affam\xE9s sur votre trottoir.",[["Servir tout le monde","Touchez le plus vite possible pendant 8 s"],["Leur vendre des plans","Recevez {0} maintenant"]],"","","Personne n\u2019avait besoin d\u2019un plan. Tous en ont achet\xE9."],rival:["Guerre des prix","Le magasin d\u2019en face a divis\xE9 ses prix par deux.",[["S\u2019aligner","Co\xFBte {0}. {1} : revenus \xD75 pendant 50 s"],["Augmenter les v\xF4tres","Revenus \xD72 pendant 40 s"]],"Ils ont ferm\xE9 t\xF4t. Pas vous.","Vous avez tous deux perdu. Il a fait coucou.","On croit que ce qui est cher est bon."],pipe:["Canalisation \xE9clat\xE9e","Il y a une fontaine \xE0 la place de la cuisine.",[["Appeler le bon plombier","Co\xFBte {0}. R\xE9par\xE9, revenus \xD72 pendant 40 s"],["Mettre du ruban adh\xE9sif","{1} : gratuit. Sinon, le triple"]],"Le ruban tient. Ne touchez pas au ruban.","Le ruban n\u2019a pas tenu.","Quarante minutes, une facture, aucune question."],wed:["Un mariage de derni\xE8re minute","Leur salle \xE9tait r\xE9serv\xE9e deux fois. Ils attendent dehors en tenue.",[["Les accueillir gratis","{1} : revenus \xD77 pendant 30 s"],["Fixer votre prix","Recevez {0} maintenant"]],"Le cousin de la mari\xE9e anime une \xE9mission de voyage.","Belle soir\xE9e. L\u2019oncle a cass\xE9 une chaise.","Ils ont tout pay\xE9 et dans\xE9 jusqu\u2019\xE0 deux heures."],art:["On a peint votre mur","Un pigeon couronn\xE9 de douze m\xE8tres. Plut\xF4t r\xE9ussi.",[["Le garder","{1} : revenus \xD75 pendant 45 s"],["Vendre le mur \xE0 une galerie","Recevez {0} maintenant"]],"On vient de loin voir votre pigeon.","Le pigeon \xE9tait sign\xE9. C\u2019\xE9tait un faux.","Quatre hommes ont emport\xE9 votre mur."],storm:["Alerte ouragan","Le ciel est vert et la pr\xE9sentatrice porte un cir\xE9.",[["Barricader les fen\xEAtres","Co\xFBte {0}. S\xFBr, revenus \xD74 pendant 45 s"],["Faire une f\xEAte d\u2019ouragan","{1} : revenus \xD77 pendant 40 s. Sinon, vous payez les vitres"]],"Il a fil\xE9 vers le large. La f\xEAte a continu\xE9.","Le palmier est entr\xE9 par la porte.","Tous sont venus dans la seule pi\xE8ce s\xE8che de la plage."],spring:["Vacances de printemps","Quatre cents \xE9tudiants, une serviette.",[["Ouvrir toutes les portes","Touchez le plus vite possible pendant 8 s"],["Engager un portier","Co\xFBte {0}. Revenus \xD73 pendant 50 s"]],"","","File impeccable. Nul ne sait comment il a fait."],dolphin:["Des dauphins dans la baie","Toute une famille, juste devant chez vous.",[["Sortir des chaises en silence","{1} : revenus \xD75 pendant 40 s"],["Vendre des billets de bateau","Recevez {0} maintenant"]],"Ils sont rest\xE9s jusqu\u2019au soir. Les clients aussi.","Ils sont partis. Les clients aussi.","Tout le monde a vu au moins un aileron."],whale:["Un gros joueur arrive","Il donne sa montre en pourboire au chauffeur.",[["Sortir le grand jeu","Co\xFBte {0}. {1} : revenus \xD710 pendant 35 s"],["Rester poli","Revenus \xD72 pendant 45 s"]],"Il a amen\xE9 onze amis.","Il s\u2019est endormi dans le hall.","Il a aim\xE9 que ce soit si normal."],dust:["Temp\xEAte de sable","Le d\xE9sert vient en visite.",[["Fermer herm\xE9tiquement","Co\xFBte {0}. Revenus \xD73 pendant 45 s"],["Rester ouvert","{1} : revenus \xD76 pendant 35 s. Sinon, vous payez le m\xE9nage"]],"Vous \xE9tiez la seule lumi\xE8re visible.","Il y a du sable dans le piano. Il y en a partout.","Deux cents personnes ont attendu \xE0 l\u2019abri."],king:["Congr\xE8s de rois du rock","Trois cents hommes en combinaison blanche veulent d\xE9jeuner.",[["Les laisser payer en chantant","{1} : revenus \xD76 pendant 40 s"],["Faire payer plein tarif","Recevez {0} maintenant"]],"Trois cents voix, un refrain. La circulation s\u2019est arr\xEAt\xE9e.","Impossible de s\u2019accorder sur la tonalit\xE9.","Merci beaucoup."]}},yh={ja:Xd,zh:qd,es:Yd,fr:$d};var Mh={title:"SKYLINE",sub:"Buy a hot dog cart. Own the city.",play:"Start with $10",cont:"Continue",load:"Loading the city",sec:"/ sec",worth:"Net worth",rank:"City rank",demo:"New York preview",tabs:{biz:"Business",staff:"Staff",up:"Upgrades",deal:"Deals",leg:"Legacy"},buy:"Buy",max:"Max",next:"Next",lv:"Lv",forsale:"For sale",open:"Buy",hire:"Hire",promote:"Promote",full:"Top rank",run:"Serve",auto:"Runs itself",every:"every {0}s",at:"Income \xD7{0} at Lv {1}",needBiz:"Own the business first",newLook:"{0} just got a makeover",close:"Close",ok:"OK",claim:"Collect",goal:"Goal",biz:{cart:"Hot Dog Cart",coffee:"Corner Coffee",burger:"Prime Burger",pizza:"Tony\u2019s Pizza",market:"24 Hr Market",diner:"Rosie\u2019s Diner",theater:"Empire Theater",bank:"First Union Trust",hotel:"The Regent Hotel",tower:"Skyline Tower"},mgr:{cart:["Sal Romano","Never burned a bun"],coffee:["Mia Chen","Knows every regular by name"],burger:["Deshawn Carter","Fastest grill in Midtown"],pizza:["Tony Bianchi Jr.","Dad\u2019s recipe, his own prices"],market:["Priya Patel","Has not slept since 2019"],diner:["Rosie Malone","Calls everyone \u201Chon\u201D"],theater:["Victor Hale","Cries at every premiere"],bank:["Eleanor Whitlock","Counts faster than the machine"],hotel:["Marcel Dubois","Can get you any table in town"],tower:["Naomi Brooks","Your future competitor"]},mtip:"Managers serve customers for you, even while you are away. Each promotion makes them 25% faster.",up:{mustard:"Secret mustard",beans:"Single-origin beans",grill:"Cast-iron grill",bun:"Toasted brioche buns",oven:"Coal-fired oven",card:"Citywide loyalty card",fridge:"Walk-in fridge",latte:"Latte art contest",jukebox:"Vintage jukebox",secret:"Secret menu",ads:"Billboard campaign",screen:"Giant screen",slice:"Dollar slice night",vault:"Bigger vault",night:"Midnight delivery",app:"One-tap app",suite:"Penthouse suites",pie:"Famous cherry pie",oscars:"Awards night",antenna:"Broadcast antenna",bond:"City bonds desk",brand:"Household name"},allb:"All businesses \xD7{0}",oneb:"{0} \xD7{1}",noUp:"Nothing new yet. Open more businesses.",auc:"Property auction",aucWait:"Next auction in {0}",aucNow:"{0} is on the block",aucGo:"Take a seat",lots:{garage:"Parking garage",billboard:"Corner billboard",warehouse:"Red Hook warehouse",brownstone:"Brownstone",rooftop:"Rooftop bar",pier:"Old ferry pier",gallery:"Art gallery",subway:"Subway arcade",stadium:"Stadium box",island:"Private island"},lotFx:"All income \xD7{0}, for good",bid:"Bid {0}",pass:"Walk away",lead:"You have the top bid",other:"{0} bids {1}",once:"Going once\u2026",twice:"Going twice\u2026",sold:"Sold!",won:"It\u2019s yours: {0}",lost:"{0} wins it for {1}",owned:"Owned",allLots:"You own every lot in town.",riv:"Buy out your rivals",rivs:{pete:["Pushcart Pete","Sells umbrellas when it rains"],gina:["Gina Russo","Three laundromats, no change"],moe:["Moe Feldman","Mattress king of Queens"],vance:["Vance Porter","Parks cars, collects cars"],duke:["Duke Callahan","Owns the docks, allegedly"],lena:["Lena Voss","Buys buildings by the block"],roth:["The Roth Brothers","Not on speaking terms"],ivy:["Ivy Kensington","Old money, older grudges"],sterling:["Sterling Group","Forty lawyers, one plan"],augusta:["Augusta Crane","Built half this skyline"]},rivNeed:"Pass {0} net worth first",rivBuy:"Buy out",rivFx:"All income \xD71.2",rivDone:"You bought out {0}",stk:"Stock market",stks:{HTDG:"Hot Diggity Foods",BRKL:"Brooklyn Bricks",NEON:"Neon Media",GOTH:"Gotham Rail",MOON:"Moonshot Labs"},stkNote:"Made-up companies and play money. Prices are random.",sell:"Sell",hold:"Holding {0}",noHold:"No shares",news:[["{0} beats every forecast",1],["{0} signs a giant contract",1],["{0} recalls its best seller",-1],["{0} boss quits on live TV",-1],["Rumor: someone is buying up {0}",1],["{0} warehouse flooded",-1]],goals:{lv1:"Open {0}",lv:"Get {0} to Lv {1}",mg:"Hire a manager for {0}",up:"Buy the upgrade \u201C{0}\u201D",ev:"Handle {0} city events",trade:"Trade a stock",win:"Win {0} auctions",win1:"Win an auction",vip:"Catch {0} VIP cabs",riv:"Buy out {0} rivals",riv1:"Buy out a rival",sold:"Sell the company",done:"Every goal done. The city is yours."},leg:"Sell the company",legTxt:"Cash out, start again from the cart and keep your reputation. Each point adds 5% to everything you earn, forever.",legHave:"Reputation {0}",legGain:"Sell now for +{0} reputation",legNo:"Earn more before anyone will buy.",legSure:"Sell everything?",legSure2:"You keep your reputation and achievements. Businesses, staff, cash and shares start over.",legYes:"Sell it all",cancel:"Not yet",ach:"Achievements",achFx:"Each one adds 2% income",achs:{c1:"First $1,000",c2:"Millionaire",c3:"Billionaire",c4:"Trillionaire",t1:"Serve 100 customers by hand",t2:"Serve 1,000 by hand",e1:"Handle 5 events",e2:"Handle 25 events",v1:"Catch 5 VIP cabs",w1:"Win 3 auctions",m1:"Hire 5 managers",m2:"Hire all 10 managers",s1:"Make 10 trades",r1:"Buy out 5 rivals",l1:"4 businesses at Lv 25",l2:"Own the whole block"},achGot:"Achievement: {0}",back:"While you were away",backTxt:"Your managers kept the lights on for {0}.",h:"h",m:"m",s:"s",set:"Settings",snd:"Sound",mus:"Music",gfx:"Graphics",hi:"High",lo:"Light",on:"On",off:"Off",lang:"Language",wipe:"Delete save",wipe2:"Delete this save and start over?",vip:"VIP cab",vipGot:"The VIP tipped you {0}",tut:["Buy your first hot dog cart","Tap the cart to serve a customer","Buy more carts to earn more"],note:"Play money only. It has no cash value.",evT:"left",luck:"{0}% chance",reset:"Fresh start. Reputation {0}",ev:{critic:["A food critic sits down","She has not smiled yet. She is writing something.",[["Send out the house special","Costs {0}. {1}: income \xD76 for 40s"],["Treat her like anyone else","Income \xD72 for 30s"]],"Four stars. The line is around the block.","She found a hair. It was her own, but still.","She left a normal tip and a normal review."],health:["Health inspector","He runs one white glove along the counter.",[["Clean everything, right now","Costs {0}. Passes for sure: income \xD72 for 45s"],["Hope he likes free food","{1}: income \xD74 for 40s. Otherwise you pay a fine"]],"Passed. He took a sticker for his kid.","He does not eat on the job. Fine paid.","Spotless. People notice."],black:["The block goes dark","Half the avenue has lost power. You smell opportunity and ice cream melting.",[["Rent a generator","Costs {0}. Only lights on the street: income \xD75 for 35s"],["Hand out candles","{1}: income \xD73 for 40s"]],"Candlelit dinner for two hundred.","Someone lit a menu on fire. Quiet night.","Everyone came to charge their phones and stayed."],celeb:["Is that who I think it is?","Sunglasses at night, a very small dog, two bodyguards.",[["Call the photographers","{1}: income \xD78 for 25s"],["Offer a quiet table","Income \xD73 for 40s"]],"It is on every phone in the city.","The dog bit a photographer. They left.","They will be back, and they tip well."],film:["A film crew wants your corner","They promise to be out by six. Nobody has ever been out by six.",[["Rent it to them","Get {0} now"],["Ask for a speaking part","{1}: income \xD75 for 45s"]],"Your one line made the trailer.","You ended up on the cutting room floor.","They left at midnight. The check cleared."],bus:["A tour bus breaks down","Fifty-two hungry tourists step onto your sidewalk.",[["Serve them all","Tap as fast as you can for 8 seconds"],["Sell them maps","Get {0} now"]],"","","Nobody needed a map. They bought them anyway."],rival:["Price war","The shop across the street cut its prices in half.",[["Match them","Costs {0}. {1}: income \xD75 for 50s"],["Raise yours","Income \xD72 for 40s"]],"They closed early. You did not.","You both lost money. He waved.","People assume expensive means good."],pipe:["Burst pipe","There is a fountain where the kitchen used to be.",[["Call the good plumber","Costs {0}. Fixed, and income \xD72 for 40s"],["Fix it with tape","{1}: free. Otherwise it costs triple"]],"The tape holds. Do not touch the tape.","The tape did not hold.","Forty minutes, one invoice, no questions."],wed:["A last-minute wedding","Their venue double-booked. They are standing outside in full dress.",[["Host it on the house","{1}: income \xD77 for 30s"],["Name your price","Get {0} now"]],"The bride\u2019s cousin runs a travel show.","Lovely night. The uncle broke a chair.","They paid in full and danced till two."],art:["Someone painted your wall","A forty-foot pigeon in a crown. It is rather good.",[["Keep it","{1}: income \xD75 for 45s"],["Sell the wall to a gallery","Get {0} now"]],"People now travel to see your pigeon.","The pigeon was signed. It was a fake.","Four men carried your wall away."]}},bh={title:"SKYLINE",sub:"\uD56B\uB3C4\uADF8 \uB178\uC810 \uD558\uB098\uB85C \uC2DC\uC791\uD574 \uB3C4\uC2DC\uB97C \uD1B5\uC9F8\uB85C \uAC00\uC9C0\uC138\uC694.",play:"10\uB2EC\uB7EC\uB85C \uC2DC\uC791",cont:"\uC774\uC5B4\uD558\uAE30",load:"\uB3C4\uC2DC\uB97C \uBD88\uB7EC\uC624\uB294 \uC911",sec:"/ \uCD08",worth:"\uCD1D\uC7AC\uC0B0",rank:"\uB3C4\uC2DC \uC21C\uC704",demo:"\uB274\uC695 \uB9DB\uBCF4\uAE30",tabs:{biz:"\uC0AC\uC5C5",staff:"\uC9C1\uC6D0",up:"\uAC1C\uC120",deal:"\uAC70\uB798",leg:"\uC720\uC0B0"},buy:"\uAD6C\uB9E4",max:"\uCD5C\uB300",next:"\uB2E4\uC74C",lv:"Lv",forsale:"\uB9E4\uBB3C",open:"\uC778\uC218",hire:"\uACE0\uC6A9",promote:"\uC2B9\uC9C4",full:"\uCD5C\uACE0 \uC9C1\uAE09",run:"\uD314\uAE30",auto:"\uC790\uB3D9 \uC601\uC5C5",every:"\xB7 {0}\uCD08\uB9C8\uB2E4",at:"Lv {1}\uC5D0 \uC218\uC785 \xD7{0}",needBiz:"\uC0AC\uC5C5\uC744 \uBA3C\uC800 \uC778\uC218\uD558\uC138\uC694",newLook:"{0}\uC774(\uAC00) \uC0C8 \uB2E8\uC7A5\uC744 \uB9C8\uCCE4\uC5B4\uC694",close:"\uB2EB\uAE30",ok:"\uD655\uC778",claim:"\uBC1B\uAE30",goal:"\uBAA9\uD45C",biz:{cart:"\uD56B\uB3C4\uADF8 \uB178\uC810",coffee:"\uCF54\uB108 \uCEE4\uD53C",burger:"\uD504\uB77C\uC784 \uBC84\uAC70",pizza:"\uD1A0\uB2C8\uC2A4 \uD53C\uC790",market:"24\uC2DC \uB9C8\uCF13",diner:"\uB85C\uC9C0\uC2A4 \uB2E4\uC774\uB108",theater:"\uC5E0\uD30C\uC774\uC5B4 \uADF9\uC7A5",bank:"\uD37C\uC2A4\uD2B8 \uC720\uB2C8\uC5B8 \uC740\uD589",hotel:"\uB9AC\uC820\uD2B8 \uD638\uD154",tower:"\uC2A4\uCE74\uC774\uB77C\uC778 \uD0C0\uC6CC"},mgr:{cart:["\uC0B4 \uB85C\uB9C8\uB178","\uBE75\uC744 \uD0DC\uC6CC \uBCF8 \uC801\uC774 \uC5C6\uC5B4\uC694"],coffee:["\uBBF8\uC544 \uCCB8","\uB2E8\uACE8 \uC774\uB984\uC744 \uC804\uBD80 \uC678\uC6CC\uC694"],burger:["\uB514\uC200 \uCE74\uD130","\uB9E8\uD574\uD2BC\uC5D0\uC11C \uC81C\uC77C \uBE60\uB978 \uADF8\uB9B4"],pizza:["\uD1A0\uB2C8 \uBE44\uC559\uD0A4 2\uC138","\uC544\uBC84\uC9C0 \uB808\uC2DC\uD53C, \uC790\uAE30 \uAC00\uACA9"],market:["\uD504\uB9AC\uC57C \uD30C\uD154","2019\uB144\uBD80\uD130 \uC7A0\uC744 \uC548 \uC7A4\uC5B4\uC694"],diner:["\uB85C\uC9C0 \uB9D0\uB860",'\uB204\uAD6C\uC5D0\uAC8C\uB098 "\uC790\uAE30\uC57C"\uB77C\uACE0 \uD574\uC694'],theater:["\uBE45\uD130 \uD5E4\uC77C","\uAC1C\uBD09\uC77C\uB9C8\uB2E4 \uC6B8\uC5B4\uC694"],bank:["\uC5D8\uB9AC\uB108 \uD718\uD2C0\uB85D","\uACC4\uC218\uAE30\uBCF4\uB2E4 \uBE68\uB77C\uC694"],hotel:["\uB9C8\uB974\uC140 \uB4A4\uBD80\uC544","\uC5B4\uB290 \uC2DD\uB2F9\uC774\uB4E0 \uC790\uB9AC\uB97C \uC7A1\uC544 \uC918\uC694"],tower:["\uB098\uC624\uBBF8 \uBE0C\uB8E9\uC2A4","\uBBF8\uB798\uC758 \uACBD\uC7C1\uC790"]},mtip:"\uB9E4\uB2C8\uC800\uB294 \uC790\uB9AC\uB97C \uBE44\uC6B4 \uB3D9\uC548\uC5D0\uB3C4 \uB300\uC2E0 \uC7A5\uC0AC\uD574\uC694. \uC2B9\uC9C4\uD560 \uB54C\uB9C8\uB2E4 25% \uBE68\uB77C\uC838\uC694.",up:{mustard:"\uBE44\uBC95 \uBA38\uC2A4\uD130\uB4DC",beans:"\uB2E8\uC77C \uC6D0\uC0B0\uC9C0 \uC6D0\uB450",grill:"\uBB34\uC1E0 \uADF8\uB9B4",bun:"\uAD6C\uC6B4 \uBE0C\uB9AC\uC624\uC288 \uBE75",oven:"\uC11D\uD0C4 \uD654\uB355",card:"\uB3C4\uC2DC \uD1B5\uD569 \uC801\uB9BD \uCE74\uB4DC",fridge:"\uB300\uD615 \uB0C9\uC7A5\uACE0",latte:"\uB77C\uD14C \uC544\uD2B8 \uB300\uD68C",jukebox:"\uBE48\uD2F0\uC9C0 \uC8FC\uD06C\uBC15\uC2A4",secret:"\uBE44\uBC00 \uBA54\uB274",ads:"\uC804\uAD11\uD310 \uAD11\uACE0",screen:"\uCD08\uB300\uD615 \uC2A4\uD06C\uB9B0",slice:"1\uB2EC\uB7EC \uC870\uAC01 \uD53C\uC790",vault:"\uB354 \uD070 \uAE08\uACE0",night:"\uC2EC\uC57C \uBC30\uB2EC",app:"\uD55C \uBC88\uC5D0 \uC8FC\uBB38 \uC571",suite:"\uD39C\uD2B8\uD558\uC6B0\uC2A4 \uAC1D\uC2E4",pie:"\uC18C\uBB38\uB09C \uCCB4\uB9AC \uD30C\uC774",oscars:"\uC2DC\uC0C1\uC2DD\uC758 \uBC24",antenna:"\uBC29\uC1A1 \uC548\uD14C\uB098",bond:"\uC2DC \uCC44\uAD8C \uCC3D\uAD6C",brand:"\uBAA8\uB450\uAC00 \uC544\uB294 \uC774\uB984"},allb:"\uBAA8\uB4E0 \uC0AC\uC5C5 \xD7{0}",oneb:"{0} \xD7{1}",noUp:"\uC544\uC9C1 \uC0C8\uB85C\uC6B4 \uAC8C \uC5C6\uC5B4\uC694. \uC0AC\uC5C5\uC744 \uB354 \uC5F4\uC5B4 \uBCF4\uC138\uC694.",auc:"\uBD80\uB3D9\uC0B0 \uACBD\uB9E4",aucWait:"\uB2E4\uC74C \uACBD\uB9E4\uAE4C\uC9C0 {0}",aucNow:"{0} \uACBD\uB9E4 \uC911",aucGo:"\uCC38\uAC00\uD558\uAE30",lots:{garage:"\uC8FC\uCC28 \uBE4C\uB529",billboard:"\uBAA8\uD241\uC774 \uAD11\uACE0\uD310",warehouse:"\uB808\uB4DC\uD6C5 \uCC3D\uACE0",brownstone:"\uBE0C\uB77C\uC6B4\uC2A4\uD1A4 \uC8FC\uD0DD",rooftop:"\uB8E8\uD504\uD1B1 \uBC14",pier:"\uC61B \uC5EC\uAC1D\uC120 \uBD80\uB450",gallery:"\uBBF8\uC220 \uAC24\uB7EC\uB9AC",subway:"\uC9C0\uD558\uCCA0 \uC0C1\uAC00",stadium:"\uACBD\uAE30\uC7A5 \uD2B9\uBCC4\uC11D",island:"\uAC1C\uC778 \uC12C"},lotFx:"\uBAA8\uB4E0 \uC218\uC785 \xD7{0} (\uC601\uAD6C)",bid:"{0} \uBD80\uB974\uAE30",pass:"\uD3EC\uAE30\uD558\uAE30",lead:"\uB0B4\uAC00 \uCD5C\uACE0\uAC00\uC608\uC694",other:"{0}: {1}",once:"\uC5C6\uC73C\uC2ED\uB2C8\uAE4C? \uD558\uB098\u2026",twice:"\uB458\u2026",sold:"\uB099\uCC30!",won:"{0}\uC744(\uB97C) \uC190\uC5D0 \uB123\uC5C8\uC5B4\uC694",lost:"{0}\uC774(\uAC00) {1}\uC5D0 \uAC00\uC838\uAC14\uC5B4\uC694",owned:"\uBCF4\uC720",allLots:"\uB3C4\uC2DC\uC758 \uBAA8\uB4E0 \uB9E4\uBB3C\uC744 \uAC00\uC84C\uC5B4\uC694.",riv:"\uACBD\uC7C1\uC790 \uC778\uC218",rivs:{pete:["\uC190\uC218\uB808 \uD53C\uD2B8","\uBE44 \uC624\uB294 \uB0A0 \uC6B0\uC0B0\uC744 \uD314\uC544\uC694"],gina:["\uC9C0\uB098 \uB8E8\uC18C","\uBE68\uB798\uBC29 \uC14B, \uC794\uB3C8\uC740 \uC5C6\uC74C"],moe:["\uBAA8 \uD3A0\uB4DC\uBA3C","\uD038\uC2A4\uC758 \uB9E4\uD2B8\uB9AC\uC2A4 \uC655"],vance:["\uBC34\uC2A4 \uD3EC\uD130","\uC8FC\uCC28\uB3C4 \uD558\uACE0 \uCC28\uB3C4 \uBAA8\uC544\uC694"],duke:["\uB4C0\uD06C \uCE98\uB7EC\uD578","\uBD80\uB450 \uC8FC\uC778\uC774\uB77C\uB294 \uC18C\uBB38"],lena:["\uB808\uB098 \uBCF4\uC2A4","\uAC74\uBB3C\uC744 \uBE14\uB85D\uC9F8\uB85C \uC0AC\uC694"],roth:["\uB85C\uC2A4 \uD615\uC81C","\uC11C\uB85C \uB9D0\uC744 \uC548 \uD574\uC694"],ivy:["\uC544\uC774\uBE44 \uCF04\uC9D5\uD134","\uC624\uB798\uB41C \uB3C8, \uB354 \uC624\uB798\uB41C \uC6D0\uD55C"],sterling:["\uC2A4\uD138\uB9C1 \uADF8\uB8F9","\uBCC0\uD638\uC0AC \uB9C8\uD754 \uBA85, \uACC4\uD68D\uC740 \uD558\uB098"],augusta:["\uC624\uAC70\uC2A4\uD0C0 \uD06C\uB808\uC778","\uC774 \uC2A4\uCE74\uC774\uB77C\uC778\uC758 \uC808\uBC18\uC744 \uC9C0\uC5C8\uC5B4\uC694"]},rivNeed:"\uCD1D\uC7AC\uC0B0 {0}\uC744 \uBA3C\uC800 \uB118\uAE30\uC138\uC694",rivBuy:"\uC778\uC218",rivFx:"\uBAA8\uB4E0 \uC218\uC785 \xD71.2",rivDone:"{0}\uC744(\uB97C) \uC778\uC218\uD588\uC5B4\uC694",stk:"\uC8FC\uC2DD \uC2DC\uC7A5",stks:{HTDG:"\uD56B\uB514\uAE30\uD2F0 \uD478\uB4DC",BRKL:"\uBE0C\uB8E8\uD074\uB9B0 \uBE0C\uB9AD\uC2A4",NEON:"\uB124\uC628 \uBBF8\uB514\uC5B4",GOTH:"\uACE0\uB2F4 \uB808\uC77C",MOON:"\uBB38\uC0F7 \uC5F0\uAD6C\uC18C"},stkNote:"\uC9C0\uC5B4\uB0B8 \uD68C\uC0AC\uC774\uACE0 \uAC8C\uC784 \uB3C8\uC774\uC5D0\uC694. \uAC00\uACA9\uC740 \uBB34\uC791\uC704\uB85C \uC6C0\uC9C1\uC5EC\uC694.",sell:"\uD314\uAE30",hold:"\uBCF4\uC720 {0}",noHold:"\uBCF4\uC720 \uC5C6\uC74C",news:[["{0}, \uC608\uC0C1\uC744 \uB6F0\uC5B4\uB118\uB294 \uC2E4\uC801",1],["{0}, \uCD08\uB300\uD615 \uACC4\uC57D \uCCB4\uACB0",1],["{0}, \uC778\uAE30 \uC0C1\uD488 \uB9AC\uCF5C",-1],["{0} \uB300\uD45C, \uC0DD\uBC29\uC1A1 \uC911 \uC0AC\uC784",-1],["\uC18C\uBB38: \uB204\uAD70\uAC00 {0}\uC744 \uC0AC \uBAA8\uC740\uB2E4",1],["{0} \uCC3D\uACE0 \uCE68\uC218",-1]],goals:{lv1:"{0} \uC5F4\uAE30",lv:"{0} Lv {1} \uB9CC\uB4E4\uAE30",mg:"{0} \uB9E4\uB2C8\uC800 \uACE0\uC6A9\uD558\uAE30",up:'"{0}" \uAC1C\uC120\uD558\uAE30',ev:"\uB3C4\uC2DC \uC0AC\uAC74 {0}\uBC88 \uD574\uACB0\uD558\uAE30",trade:"\uC8FC\uC2DD \uC0AC\uAC70\uB098 \uD314\uAE30",win:"\uACBD\uB9E4 {0}\uBC88 \uC774\uAE30\uAE30",win1:"\uACBD\uB9E4\uC5D0\uC11C \uC774\uAE30\uAE30",vip:"VIP \uD0DD\uC2DC {0}\uBC88 \uC7A1\uAE30",riv:"\uACBD\uC7C1\uC790 {0}\uBA85 \uC778\uC218\uD558\uAE30",riv1:"\uACBD\uC7C1\uC790 1\uBA85 \uC778\uC218\uD558\uAE30",sold:"\uD68C\uC0AC \uB9E4\uAC01\uD558\uAE30",done:"\uBAA8\uB4E0 \uBAA9\uD45C\uB97C \uC774\uB918\uC5B4\uC694. \uB3C4\uC2DC\uB294 \uB2F9\uC2E0 \uAC83\uC774\uC5D0\uC694."},leg:"\uD68C\uC0AC \uB9E4\uAC01",legTxt:"\uD68C\uC0AC\uB97C \uD314\uACE0 \uB178\uC810\uBD80\uD130 \uB2E4\uC2DC \uC2DC\uC791\uD574\uC694. \uBA85\uC131\uC740 \uB0A8\uACE0, 1\uC810\uB9C8\uB2E4 \uBAA8\uB4E0 \uC218\uC785\uC774 \uC601\uC6D0\uD788 5% \uB298\uC5B4\uC694.",legHave:"\uBA85\uC131 {0}",legGain:"\uC9C0\uAE08 \uD314\uBA74 \uBA85\uC131 +{0}",legNo:"\uC870\uAE08 \uB354 \uBC8C\uC5B4\uC57C \uC0AC\uACA0\uB2E4\uB294 \uC0AC\uB78C\uC774 \uB098\uD0C0\uB098\uC694.",legSure:"\uC804\uBD80 \uD314\uAE4C\uC694?",legSure2:"\uBA85\uC131\uACFC \uC5C5\uC801\uC740 \uB0A8\uC544\uC694. \uC0AC\uC5C5, \uC9C1\uC6D0, \uD604\uAE08, \uC8FC\uC2DD\uC740 \uCC98\uC74C\uC73C\uB85C \uB3CC\uC544\uAC00\uC694.",legYes:"\uC804\uBD80 \uD314\uAE30",cancel:"\uC544\uC9C1",ach:"\uC5C5\uC801",achFx:"\uD558\uB098\uB9C8\uB2E4 \uC218\uC785 2% \uC99D\uAC00",achs:{c1:"\uCCAB 1,000\uB2EC\uB7EC",c2:"\uBC31\uB9CC\uC7A5\uC790",c3:"\uC5B5\uB9CC\uC7A5\uC790",c4:"\uC870\uB9CC\uC7A5\uC790",t1:"\uC9C1\uC811 100\uBC88 \uD314\uAE30",t2:"\uC9C1\uC811 1,000\uBC88 \uD314\uAE30",e1:"\uC0AC\uAC74 5\uBC88 \uD574\uACB0",e2:"\uC0AC\uAC74 25\uBC88 \uD574\uACB0",v1:"VIP \uD0DD\uC2DC 5\uBC88 \uC7A1\uAE30",w1:"\uACBD\uB9E4 3\uBC88 \uC2B9\uB9AC",m1:"\uB9E4\uB2C8\uC800 5\uBA85 \uACE0\uC6A9",m2:"\uB9E4\uB2C8\uC800 10\uBA85 \uC804\uC6D0 \uACE0\uC6A9",s1:"\uC8FC\uC2DD \uAC70\uB798 10\uBC88",r1:"\uACBD\uC7C1\uC790 5\uBA85 \uC778\uC218",l1:"\uC0AC\uC5C5 4\uACF3 Lv 25",l2:"\uBE14\uB85D \uC804\uCCB4 \uC18C\uC720"},achGot:"\uC5C5\uC801: {0}",back:"\uC790\uB9AC\uB97C \uBE44\uC6B4 \uB3D9\uC548",backTxt:"\uB9E4\uB2C8\uC800\uB4E4\uC774 {0} \uB3D9\uC548 \uC7A5\uC0AC\uD588\uC5B4\uC694.",h:"\uC2DC\uAC04",m:"\uBD84",s:"\uCD08",set:"\uC124\uC815",snd:"\uD6A8\uACFC\uC74C",mus:"\uC74C\uC545",gfx:"\uADF8\uB798\uD53D",hi:"\uB192\uC74C",lo:"\uAC00\uBCCD\uAC8C",on:"\uCF1C\uC9D0",off:"\uAEBC\uC9D0",lang:"\uC5B8\uC5B4",wipe:"\uC800\uC7A5 \uC0AD\uC81C",wipe2:"\uC800\uC7A5\uC744 \uC9C0\uC6B0\uACE0 \uCC98\uC74C\uBD80\uD130 \uD560\uAE4C\uC694?",vip:"VIP \uD0DD\uC2DC",vipGot:"VIP\uAC00 \uD301 {0}\uC744 \uC92C\uC5B4\uC694",tut:["\uCCAB \uD56B\uB3C4\uADF8 \uB178\uC810\uC744 \uC778\uC218\uD558\uC138\uC694","\uB178\uC810\uC744 \uB20C\uB7EC \uC190\uB2D8\uC744 \uBC1B\uC73C\uC138\uC694","\uB178\uC810\uC744 \uB354 \uC0AC\uC11C \uC218\uC785\uC744 \uB298\uB9AC\uC138\uC694"],note:"\uAC8C\uC784 \uB3C8\uC774\uBA70 \uD604\uAE08 \uAC00\uCE58\uAC00 \uC5C6\uC5B4\uC694.",evT:"\uB0A8\uC74C",luck:"\uD655\uB960 {0}%",reset:"\uC0C8\uB85C\uC6B4 \uC2DC\uC791. \uBA85\uC131 {0}",ev:{critic:["\uC74C\uC2DD \uD3C9\uB860\uAC00\uAC00 \uC549\uC558\uB2E4","\uC544\uC9C1 \uC6C3\uC9C0 \uC54A\uC558\uB2E4. \uBB54\uAC00\uB97C \uC801\uACE0 \uC788\uB2E4.",[["\uB300\uD45C \uBA54\uB274\uB97C \uB300\uC811\uD55C\uB2E4","{0} \uC9C0\uCD9C. {1}: 40\uCD08\uAC04 \uC218\uC785 \xD76"],["\uB2E4\uB978 \uC190\uB2D8\uCC98\uB7FC \uB300\uD55C\uB2E4","30\uCD08\uAC04 \uC218\uC785 \xD72"]],"\uBCC4 \uB137. \uC904\uC774 \uBE14\uB85D\uC744 \uD55C \uBC14\uD034 \uB3CC\uC558\uB2E4.","\uBA38\uB9AC\uCE74\uB77D\uC774 \uB098\uC654\uB2E4. \uBCF8\uC778 \uAC83\uC774\uC5C8\uC9C0\uB9CC.","\uD3C9\uBC94\uD55C \uD301\uACFC \uD3C9\uBC94\uD55C \uD3C9\uAC00\uB97C \uB0A8\uACBC\uB2E4."],health:["\uC704\uC0DD \uC810\uAC80\uAD00","\uD558\uC580 \uC7A5\uAC11\uC73C\uB85C \uCE74\uC6B4\uD130\uB97C \uC4F1 \uD6D1\uB294\uB2E4.",[["\uC9C0\uAE08 \uB2F9\uC7A5 \uC2F9 \uCE58\uC6B4\uB2E4","{0} \uC9C0\uCD9C. \uBB34\uC870\uAC74 \uD1B5\uACFC: 45\uCD08\uAC04 \uC218\uC785 \xD72"],["\uACF5\uC9DC \uC74C\uC2DD\uC73C\uB85C \uB2EC\uB79C\uB2E4","{1}: 40\uCD08\uAC04 \uC218\uC785 \xD74. \uC2E4\uD328\uD558\uBA74 \uBC8C\uAE08"]],"\uD1B5\uACFC. \uC544\uC774 \uC900\uB2E4\uBA70 \uC2A4\uD2F0\uCEE4\uB3C4 \uAC00\uC838\uAC14\uB2E4.","\uADFC\uBB34 \uC911\uC5D0\uB294 \uC548 \uBA39\uB294\uB2E8\uB2E4. \uBC8C\uAE08\uC744 \uB0C8\uB2E4.","\uBA3C\uC9C0 \uD558\uB098 \uC5C6\uB2E4. \uC190\uB2D8\uB4E4\uC774 \uC54C\uC544\uBCF8\uB2E4."],black:["\uAC70\uB9AC\uAC00 \uCE84\uCE84\uD574\uC84C\uB2E4","\uB300\uB85C \uC808\uBC18\uC774 \uC815\uC804\uC774\uB2E4. \uAE30\uD68C\uC758 \uB0C4\uC0C8\uC640 \uB179\uB294 \uC544\uC774\uC2A4\uD06C\uB9BC \uB0C4\uC0C8\uAC00 \uB09C\uB2E4.",[["\uBC1C\uC804\uAE30\uB97C \uBE4C\uB9B0\uB2E4","{0} \uC9C0\uCD9C. \uAC70\uB9AC\uC758 \uC720\uC77C\uD55C \uBD88\uBE5B: 35\uCD08\uAC04 \uC218\uC785 \xD75"],["\uCD1B\uBD88\uC744 \uB098\uB220 \uC900\uB2E4","{1}: 40\uCD08\uAC04 \uC218\uC785 \xD73"]],"\uC774\uBC31 \uBA85\uC758 \uCD1B\uBD88 \uB9CC\uCC2C\uC774 \uB410\uB2E4.","\uB204\uAC00 \uBA54\uB274\uD310\uC5D0 \uBD88\uC744 \uBD99\uC600\uB2E4. \uC870\uC6A9\uD55C \uBC24\uC774\uC5C8\uB2E4.","\uD734\uB300\uD3F0\uC744 \uCDA9\uC804\uD558\uB7EC \uC654\uB2E4\uAC00 \uB2E4\uB4E4 \uB20C\uB7EC\uC549\uC558\uB2E4."],celeb:["\uC800 \uC0AC\uB78C, \uC124\uB9C8?","\uBC24\uC5D0 \uC120\uAE00\uB77C\uC2A4, \uC544\uC8FC \uC791\uC740 \uAC1C, \uACBD\uD638\uC6D0 \uB458.",[["\uC0AC\uC9C4\uAE30\uC790\uB97C \uBD80\uB978\uB2E4","{1}: 25\uCD08\uAC04 \uC218\uC785 \xD78"],["\uC870\uC6A9\uD55C \uC790\uB9AC\uB97C \uB0B4\uC900\uB2E4","40\uCD08\uAC04 \uC218\uC785 \xD73"]],"\uB3C4\uC2DC\uC758 \uBAA8\uB4E0 \uD734\uB300\uD3F0\uC5D0 \uB5B4\uB2E4.","\uAC1C\uAC00 \uAE30\uC790\uB97C \uBB3C\uC5C8\uB2E4. \uADF8\uB4E4\uC740 \uB5A0\uB0AC\uB2E4.","\uB610 \uC62C \uAC70\uB2E4. \uD301\uB3C4 \uD6C4\uD558\uB2E4."],film:["\uC601\uD654 \uCD2C\uC601\uD300\uC774 \uCC3E\uC544\uC654\uB2E4","\uC5EC\uC12F \uC2DC\uAE4C\uC9C0 \uB05D\uB0B8\uB2E4\uACE0 \uD55C\uB2E4. \uADF8\uB7F0 \uC801\uC740 \uC5ED\uC0AC\uC0C1 \uC5C6\uC5C8\uB2E4.",[["\uC7A5\uC18C\uB97C \uBE4C\uB824\uC900\uB2E4","\uBC14\uB85C {0} \uBC1B\uAE30"],["\uB300\uC0AC \uD55C \uC904\uC744 \uB2EC\uB77C\uACE0 \uD55C\uB2E4","{1}: 45\uCD08\uAC04 \uC218\uC785 \xD75"]],"\uB0B4 \uD55C \uC904\uC774 \uC608\uACE0\uD3B8\uC5D0 \uB098\uC654\uB2E4.","\uD1B5\uC9F8\uB85C \uD3B8\uC9D1\uB2F9\uD588\uB2E4.","\uC790\uC815\uC5D0 \uB5A0\uB0AC\uB2E4. \uB3C8\uC740 \uC798 \uB4E4\uC5B4\uC654\uB2E4."],bus:["\uAD00\uAD11\uBC84\uC2A4\uAC00 \uACE0\uC7A5 \uB0AC\uB2E4","\uBC30\uACE0\uD508 \uAD00\uAD11\uAC1D \uC270\uB450 \uBA85\uC774 \uAC00\uAC8C \uC55E\uC5D0 \uB0B4\uB838\uB2E4.",[["\uC804\uBD80 \uBC1B\uB294\uB2E4","8\uCD08 \uB3D9\uC548 \uB9C8\uAD6C \uB204\uB974\uC138\uC694"],["\uC9C0\uB3C4\uB97C \uD310\uB2E4","\uBC14\uB85C {0} \uBC1B\uAE30"]],"","","\uC544\uBB34\uB3C4 \uD544\uC694 \uC5C6\uB294\uB370 \uB2E4\uB4E4 \uC0C0\uB2E4."],rival:["\uAC00\uACA9 \uC804\uC7C1","\uAC74\uB108\uD3B8 \uAC00\uAC8C\uAC00 \uAC12\uC744 \uBC18\uC73C\uB85C \uB0B4\uB838\uB2E4.",[["\uB611\uAC19\uC774 \uB0B4\uB9B0\uB2E4","{0} \uC9C0\uCD9C. {1}: 50\uCD08\uAC04 \uC218\uC785 \xD75"],["\uC624\uD788\uB824 \uC62C\uB9B0\uB2E4","40\uCD08\uAC04 \uC218\uC785 \xD72"]],"\uADF8\uCABD\uC740 \uC77C\uCC0D \uBB38\uC744 \uB2EB\uC558\uB2E4. \uC6B0\uB9AC\uB294 \uC544\uB2C8\uB2E4.","\uB458 \uB2E4 \uC190\uD574\uB97C \uBD24\uB2E4. \uADF8\uAC00 \uC190\uC744 \uD754\uB4E4\uC5C8\uB2E4.","\uBE44\uC2F8\uBA74 \uC88B\uC740 \uC904 \uC548\uB2E4."],pipe:["\uBC30\uAD00\uC774 \uD130\uC84C\uB2E4","\uC8FC\uBC29\uC774 \uC788\uB358 \uC790\uB9AC\uC5D0 \uBD84\uC218\uAC00 \uC0DD\uACBC\uB2E4.",[["\uC2E4\uB825 \uC788\uB294 \uBC30\uAD00\uACF5\uC744 \uBD80\uB978\uB2E4","{0} \uC9C0\uCD9C. \uC218\uB9AC\uD558\uACE0 40\uCD08\uAC04 \uC218\uC785 \xD72"],["\uD14C\uC774\uD504\uB85C \uB9C9\uB294\uB2E4","{1}: \uACF5\uC9DC. \uC2E4\uD328\uD558\uBA74 \uC138 \uBC30 \uC9C0\uCD9C"]],"\uD14C\uC774\uD504\uAC00 \uBC84\uD2F4\uB2E4. \uC808\uB300 \uAC74\uB4DC\uB9AC\uC9C0 \uB9D0 \uAC83.","\uD14C\uC774\uD504\uB294 \uBC84\uD2F0\uC9C0 \uBABB\uD588\uB2E4.","\uC0AC\uC2ED \uBD84, \uC601\uC218\uC99D \uD55C \uC7A5, \uC9C8\uBB38\uC740 \uC5C6\uC5C8\uB2E4."],wed:["\uAC11\uC791\uC2A4\uB7EC\uC6B4 \uACB0\uD63C\uC2DD","\uC608\uC2DD\uC7A5\uC774 \uACB9\uCCD0 \uC7A1\uD614\uB2E4. \uC608\uBCF5\uC744 \uC785\uC740 \uCC44 \uBC16\uC5D0 \uC11C \uC788\uB2E4.",[["\uACF5\uC9DC\uB85C \uC5F4\uC5B4 \uC900\uB2E4","{1}: 30\uCD08\uAC04 \uC218\uC785 \xD77"],["\uAC12\uC744 \uBD80\uB978\uB2E4","\uBC14\uB85C {0} \uBC1B\uAE30"]],"\uC2E0\uBD80 \uC0AC\uCD0C\uC774 \uC5EC\uD589 \uBC29\uC1A1 \uC9C4\uD589\uC790\uC600\uB2E4.","\uC544\uB984\uB2E4\uC6B4 \uBC24\uC774\uC5C8\uB2E4. \uC0BC\uCD0C\uC774 \uC758\uC790\uB97C \uBD80\uC248\uB2E4.","\uC804\uC561\uC744 \uB0B4\uACE0 \uC0C8\uBCBD \uB450 \uC2DC\uAE4C\uC9C0 \uCDA4\uCDC4\uB2E4."],art:["\uB204\uAC00 \uBCBD\uC5D0 \uADF8\uB9BC\uC744 \uADF8\uB838\uB2E4","\uC655\uAD00\uC744 \uC4F4 12\uBBF8\uD130 \uBE44\uB458\uAE30\uB2E4. \uAF64 \uC798 \uADF8\uB838\uB2E4.",[["\uADF8\uB300\uB85C \uB454\uB2E4","{1}: 45\uCD08\uAC04 \uC218\uC785 \xD75"],["\uBCBD\uC744 \uAC24\uB7EC\uB9AC\uC5D0 \uD310\uB2E4","\uBC14\uB85C {0} \uBC1B\uAE30"]],"\uC774\uC81C \uBE44\uB458\uAE30\uB97C \uBCF4\uB7EC \uC5EC\uD589\uC744 \uC628\uB2E4.","\uC11C\uBA85\uC774 \uC788\uC5C8\uB2E4. \uAC00\uC9DC\uC600\uB2E4.","\uB124 \uC0AC\uB78C\uC774 \uBCBD\uC744 \uB4E4\uACE0 \uAC14\uB2E4."]}},Cl={critic:[{c:25,p:.65,w:[6,40]},{w:[2,30]}],health:[{c:20,w:[2,45]},{p:.55,w:[4,40],l:40}],black:[{c:30,w:[5,35]},{p:.7,w:[3,40]}],celeb:[{p:.55,w:[8,25]},{w:[3,40]}],film:[{cash:70},{p:.5,w:[5,45]}],bus:[{tap:1},{cash:60}],rival:[{c:30,p:.65,w:[5,50]},{w:[2,40]}],pipe:[{c:25,w:[2,40]},{p:.5,l:75}],wed:[{p:.6,w:[7,30]},{cash:65}],art:[{p:.6,w:[5,45]},{cash:60}],storm:[{c:30,w:[4,45]},{p:.5,w:[7,40],l:45}],spring:[{tap:1},{c:15,w:[3,50]}],dolphin:[{p:.7,w:[5,40]},{cash:55}],whale:[{c:40,p:.5,w:[10,35]},{w:[2,45]}],dust:[{c:25,w:[3,45]},{p:.5,w:[6,35],l:45}],king:[{p:.65,w:[6,40]},{cash:65}]},ra={storm:"mia",spring:"mia",dolphin:"mia",whale:"veg",dust:"veg",king:"veg"},Rl=(i,e)=>{for(let t in e)i[t]&&typeof i[t]=="object"&&!Array.isArray(i[t])?Rl(i[t],e[t]):i[t]=e[t];return i};Rl(Mh,Al.en);Rl(bh,Al.ko);var Ks={en:Mh,ko:bh,...yh},js={en:"English",es:"Espa\xF1ol",fr:"Fran\xE7ais",ko:"\uD55C\uAD6D\uC5B4",ja:"\u65E5\u672C\u8A9E",zh:"\u7B80\u4F53\u4E2D\u6587"};var eu=0,oc=1,tu=2;var Rr=1,nu=2,Fs=3,Ti=0,Ot=1,qn=2,Xi=0,Os=1,Ir=2,lc=3,cc=4,iu=5;var qi=100,su=101,ru=102,au=103,ou=104,lu=200,cu=201,hu=202,uu=203,hc=204,uc=205,du=206,fu=207,pu=208,mu=209,gu=210,vu=211,_u=212,xu=213,yu=214,Ba=0,ka=1,za=2,As=3,Va=4,Ga=5,Ha=6,Wa=7,dc=0,Mu=1,bu=2,vn=0,fc=1,pc=2,mc=3,gc=4,vc=5,_c=6,xc=7;var yc=300,ci=301,Ei=302,Yi=303,Pr=304,Xa=1e3,fn=1001,qa=1002,gt=1003,xo=1004;var Mc=1005;var Ut=1006,Su=1007;var $i=1008;var an=1009,bc=1010,Sc=1011,Bs=1012,yo=1013,Pn=1014,jt=1015,Ln=1016,Mo=1017,bo=1018,Ji=1020,wc=35902,Tc=35899,Ec=1021,Ac=1022,on=1023,Vn=1026,Yn=1027,Cc=1028,So=1029,Ai=1030,wo=1031;var To=1033,Lr=33776,Dr=33777,Nr=33778,Ur=33779,Eo=35840,Ao=35841,Co=35842,Ro=35843,Io=36196,Po=37492,Lo=37496,Do=37488,No=37489,Fr=37490,Uo=37491,Fo=37808,Oo=37809,Bo=37810,ko=37811,zo=37812,Vo=37813,Go=37814,Ho=37815,Wo=37816,Xo=37817,qo=37818,Yo=37819,$o=37820,Jo=37821,Zo=36492,Ko=36494,jo=36495,Qo=36283,el=36284,Or=36285,tl=36286;var or=2300,Ya=2301,Fa=2302,tc=2303,nc=2400,ic=2401,sc=2402;var wu=3200;var nl=0,Tu=1,Dn="",Dt="srgb",lr="srgb-linear",cr="linear",nt="srgb";var Oa=7680;var Eu=519,Au=512,Cu=513,Ru=514,Rc=515,Iu=516,Pu=517,Ic=518,Pc=519,Lc=35044;var Br="300 es",pn=2e3,hr=2001;function Jd(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var Zd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Zd.Float16Array=Float16Array);function Kd(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Lu(){let i=ur("canvas");return i.style.display="block",i}var Sh={},Cs=null;function dr(...i){let e="THREE."+i.shift();Cs?Cs("log",e,...i):console.log(e,...i)}function Du(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Pe(...i){i=Du(i);let e="THREE."+i.shift();if(Cs)Cs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ie(...i){i=Du(i);let e="THREE."+i.shift();if(Cs)Cs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function zn(...i){let e=i.join(" ");e in Sh||(Sh[e]=!0,Pe(...i))}function Nu(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Uu={[Ba]:Ba,[za]:Ha,[Va]:Va,[As]:Ga,[ka]:ka,[Ha]:za,[Wa]:Wa,[Ga]:As},Gn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Gt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Il=Math.PI/180,$a=180/Math.PI;function Zi(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gt[i&255]+Gt[i>>8&255]+Gt[i>>16&255]+Gt[i>>24&255]+"-"+Gt[e&255]+Gt[e>>8&255]+"-"+Gt[e>>16&15|64]+Gt[e>>24&255]+"-"+Gt[t&63|128]+Gt[t>>8&255]+"-"+Gt[t>>16&255]+Gt[t>>24&255]+Gt[n&255]+Gt[n>>8&255]+Gt[n>>16&255]+Gt[n>>24&255]).toLowerCase()}function Ke(i,e,t){return Math.max(e,Math.min(t,i))}function jd(i,e){return(i%e+e)%e}function Pl(i,e,t){return(1-t)*i+t*e}function il(i){return Math.pow(2,Math.floor(Math.log2(i)))}function sl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fu(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ou(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=sl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ze=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],f=n[s+3],u=r[a+0],g=r[a+1],v=r[a+2],y=r[a+3];if(f!==y||l!==u||c!==g||h!==v){let p=l*u+c*g+h*v+f*y;p<0&&(u=-u,g=-g,v=-v,y=-y,p=-p);let d=1-o;if(p<.9995){let M=Math.acos(p),C=Math.sin(M);d=Math.sin(d*M)/C,o=Math.sin(o*M)/C,l=l*d+u*o,c=c*d+g*o,h=h*d+v*o,f=f*d+y*o}else{l=l*d+u*o,c=c*d+g*o,h=h*d+v*o,f=f*d+y*o;let M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],f=r[a],u=r[a+1],g=r[a+2],v=r[a+3];return e[t]=o*v+h*f+l*g-c*u,e[t+1]=l*v+h*u+c*f-o*g,e[t+2]=c*v+h*g+o*u-l*f,e[t+3]=h*v-o*f-l*u-c*g,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),f=o(r/2),u=l(n/2),g=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*g*v,this._y=c*g*f-u*h*v,this._z=c*h*v+u*g*f,this._w=c*h*f-u*g*v;break;case"YXZ":this._x=u*h*f+c*g*v,this._y=c*g*f-u*h*v,this._z=c*h*v-u*g*f,this._w=c*h*f+u*g*v;break;case"ZXY":this._x=u*h*f-c*g*v,this._y=c*g*f+u*h*v,this._z=c*h*v+u*g*f,this._w=c*h*f-u*g*v;break;case"ZYX":this._x=u*h*f-c*g*v,this._y=c*g*f+u*h*v,this._z=c*h*v-u*g*f,this._w=c*h*f+u*g*v;break;case"YZX":this._x=u*h*f+c*g*v,this._y=c*g*f+u*h*v,this._z=c*h*v-u*g*f,this._w=c*h*f-u*g*v;break;case"XZY":this._x=u*h*f-c*g*v,this._y=c*g*f-u*h*v,this._z=c*h*v+u*g*f,this._w=c*h*f+u*g*v;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],f=t[10],u=n+o+f;if(u>0){let g=.5/Math.sqrt(u+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-s)*g}else if(n>o&&n>f){let g=2*Math.sqrt(1+n-o-f);this._w=(h-l)/g,this._x=.25*g,this._y=(s+a)/g,this._z=(r+c)/g}else if(o>f){let g=2*Math.sqrt(1+o-n-f);this._w=(r-c)/g,this._x=(s+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+f-n-o);this._w=(a-s)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(wh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(wh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),f=2*(r*n-a*t);return this.x=t+l*c+a*f-o*h,this.y=n+l*h+o*c-r*f,this.z=s+l*f+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ll.copy(this).projectOnVector(e),this.sub(Ll)}reflect(e){return this.sub(Ll.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ke(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ll=new B,wh=new Hn,Oe=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],f=n[7],u=n[2],g=n[5],v=n[8],y=s[0],p=s[3],d=s[6],M=s[1],C=s[4],T=s[7],A=s[2],S=s[5],m=s[8];return r[0]=a*y+o*M+l*A,r[3]=a*p+o*C+l*S,r[6]=a*d+o*T+l*m,r[1]=c*y+h*M+f*A,r[4]=c*p+h*C+f*S,r[7]=c*d+h*T+f*m,r[2]=u*y+g*M+v*A,r[5]=u*p+g*C+v*S,r[8]=u*d+g*T+v*m,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=h*a-o*c,u=o*l-h*r,g=c*r-a*l,v=t*f+n*u+s*g;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/v;return e[0]=f*y,e[1]=(s*c-h*n)*y,e[2]=(o*n-s*a)*y,e[3]=u*y,e[4]=(h*t-s*l)*y,e[5]=(s*r-o*t)*y,e[6]=g*y,e[7]=(n*l-c*t)*y,e[8]=(a*t-n*r)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Dl.makeScale(e,t)),this}rotate(e){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Dl.makeRotation(-e)),this}translate(e,t){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Dl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Dl=new Oe,Th=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eh=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qd(){let i={enabled:!0,workingColorSpace:lr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===nt&&(s.r=si(s.r),s.g=si(s.g),s.b=si(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===nt&&(s.r=Es(s.r),s.g=Es(s.g),s.b=Es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?cr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[lr]:{primaries:e,whitePoint:n,transfer:cr,toXYZ:Th,fromXYZ:Eh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Dt},outputColorSpaceConfig:{drawingBufferColorSpace:Dt}},[Dt]:{primaries:e,whitePoint:n,transfer:nt,toXYZ:Th,fromXYZ:Eh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Dt}}}),i}var Ze=Qd();function si(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Es(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var cs,Ja=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{cs===void 0&&(cs=ur("canvas")),cs.width=e.width,cs.height=e.height;let s=cs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=cs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=si(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(si(t[n]/255)*255):t[n]=si(t[n]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},ef=0,Rs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ef++}),this.uuid=Zi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Nl(s[a].image)):r.push(Nl(s[a]))}else r=Nl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Nl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ja.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}var tf=0,Ul=new B,Ft=class i extends Gn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=fn,s=fn,r=Ut,a=$i,o=on,l=an,c=i.DEFAULT_ANISOTROPY,h=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:tf++}),this.uuid=Zi(),this.name="",this.source=new Rs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ul).x}get height(){return this.source.getSize(Ul).y}get depth(){return this.source.getSize(Ul).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==yc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Xa:e.x=e.x-Math.floor(e.x);break;case fn:e.x=e.x<0?0:1;break;case qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Xa:e.y=e.y-Math.floor(e.y);break;case fn:e.y=e.y<0?0:1;break;case qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Ft.DEFAULT_IMAGE=null;Ft.DEFAULT_MAPPING=yc;Ft.DEFAULT_ANISOTROPY=1;var ot=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Ke(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],f=l[8],u=l[1],g=l[5],v=l[9],y=l[2],p=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(v-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(v+p)<.1&&Math.abs(c+g+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let C=(c+1)/2,T=(g+1)/2,A=(d+1)/2,S=(h+u)/4,m=(f+y)/4,w=(v+p)/4;return C>T&&C>A?C<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(C),s=S/n,r=m/n):T>A?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=S/s,r=w/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=m/r,s=w/r),this.set(n,s,r,t),this}let M=Math.sqrt((p-v)*(p-v)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(p-v)/M,this.y=(f-y)/M,this.z=(u-h)/M,this.w=Math.acos((c+g+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ke(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Za=class extends Gn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ut,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Ft({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Ut,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Rs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Za{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ka=class extends Ft{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=gt,this.minFilter=gt,this.wrapR=fn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var at=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,a,o,l,c,h,f,u,g,v,y,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,f,u,g,v,y,p)}set(e,t,n,s,r,a,o,l,c,h,f,u,g,v,y,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=g,d[7]=v,d[11]=y,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/hs.setFromMatrixColumn(e,0).length(),r=1/hs.setFromMatrixColumn(e,1).length(),a=1/hs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let u=a*h,g=a*f,v=o*h,y=o*f;t[0]=l*h,t[4]=-l*f,t[8]=c,t[1]=g+v*c,t[5]=u-y*c,t[9]=-o*l,t[2]=y-u*c,t[6]=v+g*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,g=l*f,v=c*h,y=c*f;t[0]=u+y*o,t[4]=v*o-g,t[8]=a*c,t[1]=a*f,t[5]=a*h,t[9]=-o,t[2]=g*o-v,t[6]=y+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,g=l*f,v=c*h,y=c*f;t[0]=u-y*o,t[4]=-a*f,t[8]=v+g*o,t[1]=g+v*o,t[5]=a*h,t[9]=y-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,g=a*f,v=o*h,y=o*f;t[0]=l*h,t[4]=v*c-g,t[8]=u*c+y,t[1]=l*f,t[5]=y*c+u,t[9]=g*c-v,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,g=a*c,v=o*l,y=o*c;t[0]=l*h,t[4]=y-u*f,t[8]=v*f+g,t[1]=f,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=g*f+v,t[10]=u-y*f}else if(e.order==="XZY"){let u=a*l,g=a*c,v=o*l,y=o*c;t[0]=l*h,t[4]=-f,t[8]=c*h,t[1]=u*f+y,t[5]=a*h,t[9]=g*f-v,t[2]=v*f-g,t[6]=o*h,t[10]=y*f+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(nf,e,sf)}lookAt(e,t,n){let s=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),mi.crossVectors(n,tn),mi.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),mi.crossVectors(n,tn)),mi.normalize(),aa.crossVectors(tn,mi),s[0]=mi.x,s[4]=aa.x,s[8]=tn.x,s[1]=mi.y,s[5]=aa.y,s[9]=tn.y,s[2]=mi.z,s[6]=aa.z,s[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],f=n[5],u=n[9],g=n[13],v=n[2],y=n[6],p=n[10],d=n[14],M=n[3],C=n[7],T=n[11],A=n[15],S=s[0],m=s[4],w=s[8],N=s[12],R=s[1],O=s[5],W=s[9],D=s[13],V=s[2],X=s[6],j=s[10],H=s[14],Q=s[3],q=s[7],ee=s[11],xe=s[15];return r[0]=a*S+o*R+l*V+c*Q,r[4]=a*m+o*O+l*X+c*q,r[8]=a*w+o*W+l*j+c*ee,r[12]=a*N+o*D+l*H+c*xe,r[1]=h*S+f*R+u*V+g*Q,r[5]=h*m+f*O+u*X+g*q,r[9]=h*w+f*W+u*j+g*ee,r[13]=h*N+f*D+u*H+g*xe,r[2]=v*S+y*R+p*V+d*Q,r[6]=v*m+y*O+p*X+d*q,r[10]=v*w+y*W+p*j+d*ee,r[14]=v*N+y*D+p*H+d*xe,r[3]=M*S+C*R+T*V+A*Q,r[7]=M*m+C*O+T*X+A*q,r[11]=M*w+C*W+T*j+A*ee,r[15]=M*N+C*D+T*H+A*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],f=e[6],u=e[10],g=e[14],v=e[3],y=e[7],p=e[11],d=e[15],M=l*g-c*u,C=o*g-c*f,T=o*u-l*f,A=a*g-c*h,S=a*u-l*h,m=a*f-o*h;return t*(y*M-p*C+d*T)-n*(v*M-p*A+d*S)+s*(v*C-y*A+d*m)-r*(v*T-y*S+p*m)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],f=e[9],u=e[10],g=e[11],v=e[12],y=e[13],p=e[14],d=e[15],M=t*o-n*a,C=t*l-s*a,T=t*c-r*a,A=n*l-s*o,S=n*c-r*o,m=s*c-r*l,w=h*y-f*v,N=h*p-u*v,R=h*d-g*v,O=f*p-u*y,W=f*d-g*y,D=u*d-g*p,V=M*D-C*W+T*O+A*R-S*N+m*w;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/V;return e[0]=(o*D-l*W+c*O)*X,e[1]=(s*W-n*D-r*O)*X,e[2]=(y*m-p*S+d*A)*X,e[3]=(u*S-f*m-g*A)*X,e[4]=(l*R-a*D-c*N)*X,e[5]=(t*D-s*R+r*N)*X,e[6]=(p*T-v*m-d*C)*X,e[7]=(h*m-u*T+g*C)*X,e[8]=(a*W-o*R+c*w)*X,e[9]=(n*R-t*W-r*w)*X,e[10]=(v*S-y*T+d*M)*X,e[11]=(f*T-h*S-g*M)*X,e[12]=(o*N-a*O-l*w)*X,e[13]=(t*O-n*N+s*w)*X,e[14]=(y*C-v*A-p*M)*X,e[15]=(h*A-f*C+u*M)*X,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,f=o+o,u=r*c,g=r*h,v=r*f,y=a*h,p=a*f,d=o*f,M=l*c,C=l*h,T=l*f,A=n.x,S=n.y,m=n.z;return s[0]=(1-(y+d))*A,s[1]=(g+T)*A,s[2]=(v-C)*A,s[3]=0,s[4]=(g-T)*S,s[5]=(1-(u+d))*S,s[6]=(p+M)*S,s[7]=0,s[8]=(v+C)*m,s[9]=(p-M)*m,s[10]=(1-(u+y))*m,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=hs.set(s[0],s[1],s[2]).length(),o=hs.set(s[4],s[5],s[6]).length(),l=hs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),En.copy(this);let c=1/a,h=1/o,f=1/l;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=h,En.elements[5]*=h,En.elements[6]*=h,En.elements[8]*=f,En.elements[9]*=f,En.elements[10]*=f,t.setFromRotationMatrix(En),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2*r/(t-e),f=2*r/(n-s),u=(t+e)/(t-e),g=(n+s)/(n-s),v,y;if(l)v=r/(a-r),y=a*r/(a-r);else if(o===pn)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===hr)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=pn,l=!1){let c=this.elements,h=2/(t-e),f=2/(n-s),u=-(t+e)/(t-e),g=-(n+s)/(n-s),v,y;if(l)v=1/(a-r),y=a/(a-r);else if(o===pn)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===hr)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},hs=new B,En=new at,nf=new B(0,0,0),sf=new B(1,1,1),mi=new B,aa=new B,tn=new B,Ah=new at,Ch=new Hn,ri=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],g=s[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ke(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ah.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ah,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ch.setFromEuler(this),this.setFromQuaternion(Ch,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ri.DEFAULT_ORDER="XYZ";var pr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},rf=0,Rh=new B,us=new Hn,Qn=new at,oa=new B,Qs=new B,af=new B,of=new Hn,Ih=new B(1,0,0),Ph=new B(0,1,0),Lh=new B(0,0,1),Dh={type:"added"},lf={type:"removed"},ds={type:"childadded",child:null},Fl={type:"childremoved",child:null},Ol=!0,Bl=!0,gn=class i extends Gn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rf++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new B,t=new ri,n=new Hn,s=new B(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new at},normalMatrix:{value:new Oe}}),this.matrix=new at,this.matrixWorld=new at,this.matrixAutoUpdate=Ol,this.matrixWorldAutoUpdate=Bl,this.matrixWorldNeedsUpdate=!1,this.layers=new pr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.multiply(us),this}rotateOnWorldAxis(e,t){return us.setFromAxisAngle(e,t),this.quaternion.premultiply(us),this}rotateX(e){return this.rotateOnAxis(Ih,e)}rotateY(e){return this.rotateOnAxis(Ph,e)}rotateZ(e){return this.rotateOnAxis(Lh,e)}translateOnAxis(e,t){return Rh.copy(e).applyQuaternion(this.quaternion),this.position.add(Rh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ih,e)}translateY(e){return this.translateOnAxis(Ph,e)}translateZ(e){return this.translateOnAxis(Lh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Qn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qn.lookAt(Qs,oa,this.up):Qn.lookAt(oa,Qs,this.up),this.quaternion.setFromRotationMatrix(Qn),s&&(Qn.extractRotation(s.matrixWorld),us.setFromRotationMatrix(Qn),this.quaternion.premultiply(us.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ie("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dh),ds.child=e,this.dispatchEvent(ds),ds.child=null):Ie("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lf),Fl.child=e,this.dispatchEvent(Fl),Fl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Qn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Qn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Qn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dh),ds.child=e,this.dispatchEvent(ds),ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,e,af),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,of,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(e.shapes,f)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),f=a(e.shapes),u=a(e.skeletons),g=a(e.animations),v=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),f.length>0&&(n.shapes=f),u.length>0&&(n.skeletons=u),g.length>0&&(n.animations=g),v.length>0&&(n.nodes=v)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol}static set DEFAULT_MATRIX_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Ol=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Bl=e}};gn.DEFAULT_UP=new B(0,1,0);var mn=class extends gn{constructor(){super(),this.isGroup=!0,this.type="Group"}},cf={type:"move"},Is=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let y of e.hand.values()){let p=t.getJointPose(y,n),d=this._getHandJoint(c,y);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),g=.02,v=.005;c.inputState.pinching&&u>g+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=g-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(cf)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},An={h:0,s:0,l:0},Oi={h:0,s:0,l:0};function kl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ye=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Dt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=n,Ze.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Ze.workingColorSpace){if(e=jd(e,1),t=Ke(t,0,1),n=Ke(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=kl(a,r,e+1/3),this.g=kl(a,r,e),this.b=kl(a,r,e-1/3)}return Ze.colorSpaceToWorking(this,s),this}setStyle(e,t=Dt){function n(r){r!==void 0&&parseFloat(r)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Dt){let n=Bu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=si(e.r),this.g=si(e.g),this.b=si(e.b),this}copyLinearToSRGB(e){return this.r=Es(e.r),this.g=Es(e.g),this.b=Es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Dt){return Ze.workingToColorSpace(Ht.copy(this),e),Math.round(Ke(Ht.r*255,0,255))*65536+Math.round(Ke(Ht.g*255,0,255))*256+Math.round(Ke(Ht.b*255,0,255))}getHexString(e=Dt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Ht.copy(this),t);let n=Ht.r,s=Ht.g,r=Ht.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Ht.copy(this),t),e.r=Ht.r,e.g=Ht.g,e.b=Ht.b,e}getStyle(e=Dt){Ze.workingToColorSpace(Ht.copy(this),e);let t=Ht.r,n=Ht.g,s=Ht.b;return e!==Dt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(An),this.setHSL(An.h+e,An.s+t,An.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(An),e.getHSL(Oi),An.s===0&&(An.h=Oi.h),Oi.s===0&&(Oi.h=An.h);let n=Pl(An.h,Oi.h,t),s=Pl(An.s,Oi.s,t),r=Pl(An.l,Oi.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ht=new Ye;Ye.NAMES=Bu;var Gi=class extends gn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ri,this.environmentIntensity=1,this.environmentRotation=new ri,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Cn=new B,ei=new B,zl=new B,ti=new B,fs=new B,ps=new B,Nh=new B,Vl=new B,Gl=new B,Hl=new B,Wl=new ot,Xl=new ot,ql=new ot,Ps=class i{constructor(e=new B,t=new B,n=new B){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Cn.subVectors(e,t),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Cn.subVectors(s,t),ei.subVectors(n,t),zl.subVectors(e,t);let a=Cn.dot(Cn),o=Cn.dot(ei),l=Cn.dot(zl),c=ei.dot(ei),h=ei.dot(zl),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,g=(c*l-o*h)*u,v=(a*h-o*l)*u;return r.set(1-g-v,v,g)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ti)===null?!1:ti.x>=0&&ti.y>=0&&ti.x+ti.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,ti)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ti.x),l.addScaledVector(a,ti.y),l.addScaledVector(o,ti.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return Wl.setScalar(0),Xl.setScalar(0),ql.setScalar(0),Wl.fromBufferAttribute(e,t),Xl.fromBufferAttribute(e,n),ql.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Wl,r.x),a.addScaledVector(Xl,r.y),a.addScaledVector(ql,r.z),a}static isFrontFacing(e,t,n,s){return Cn.subVectors(n,t),ei.subVectors(e,t),Cn.cross(ei).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Cn.subVectors(this.c,this.b),ei.subVectors(this.a,this.b),Cn.cross(ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;fs.subVectors(s,n),ps.subVectors(r,n),Vl.subVectors(e,n);let l=fs.dot(Vl),c=ps.dot(Vl);if(l<=0&&c<=0)return t.copy(n);Gl.subVectors(e,s);let h=fs.dot(Gl),f=ps.dot(Gl);if(h>=0&&f<=h)return t.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(fs,a);Hl.subVectors(e,r);let g=fs.dot(Hl),v=ps.dot(Hl);if(v>=0&&g<=v)return t.copy(r);let y=g*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(ps,o);let p=h*v-g*f;if(p<=0&&f-h>=0&&g-v>=0)return Nh.subVectors(r,s),o=(f-h)/(f-h+(g-v)),t.copy(s).addScaledVector(Nh,o);let d=1/(p+y+u);return a=y*d,o=u*d,t.copy(n).addScaledVector(fs,a).addScaledVector(ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xi=class{constructor(e=new B(1/0,1/0,1/0),t=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Rn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Rn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Rn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Rn):Rn.fromBufferAttribute(r,a),Rn.applyMatrix4(e.matrixWorld),this.expandByPoint(Rn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),la.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),la.copy(n.boundingBox)),la.applyMatrix4(e.matrixWorld),this.union(la)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Rn),Rn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(er),ca.subVectors(this.max,er),ms.subVectors(e.a,er),gs.subVectors(e.b,er),vs.subVectors(e.c,er),!Yl(hf,ms,gs,vs,ca)))return!1;gi.subVectors(gs,ms),vi.subVectors(vs,gs),Bi.subVectors(ms,vs);let t=[0,-gi.z,gi.y,0,-vi.z,vi.y,0,-Bi.z,Bi.y,gi.z,0,-gi.x,vi.z,0,-vi.x,Bi.z,0,-Bi.x,-gi.y,gi.x,0,-vi.y,vi.x,0,-Bi.y,Bi.x,0];return Yl(t,ms,gs,vs,ca)?(ha.crossVectors(gi,vi),t=[ha.x,ha.y,ha.z],Yl(t,ms,gs,vs,ca)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Rn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Rn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ni=[new B,new B,new B,new B,new B,new B,new B,new B],Rn=new B,la=new xi,ms=new B,gs=new B,vs=new B,gi=new B,vi=new B,Bi=new B,er=new B,ca=new B,ha=new B,ki=new B,hf=[1,0,0,0,1,0,0,0,1];function Yl(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ki.fromArray(i,r);let o=s.x*Math.abs(ki.x)+s.y*Math.abs(ki.y)+s.z*Math.abs(ki.z),l=e.dot(ki),c=t.dot(ki),h=n.dot(ki);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var St=new B,ua=new ze,uf=0,yt=class extends Gn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:uf++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Lc,this.updateRanges=[],this.gpuType=jt,this.version=0,this._normalizationScale=e!==void 0?sl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)ua.fromBufferAttribute(this,t),ua.applyMatrix3(e),this.setXY(t,ua.x,ua.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fu(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ou(e,this.array)}};var mr=class extends yt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var gr=class extends yt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Nt=class extends yt{constructor(e,t,n){super(new Float32Array(e),t,n)}},df=new xi,tr=new B,$l=new B,Hi=class{constructor(e=new B,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):df.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;tr.subVectors(e,this.center);let t=tr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(tr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($l.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(tr.copy(e.center).add($l)),this.expandByPoint(tr.copy(e.center).sub($l))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ff=0,dn=new at,Jl=new gn,_s=new B,nn=new xi,nr=new xi,Bn=new B,da=new B,fa=new B,Wt=class i extends Gn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ff++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Jd(e)?gr:mr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return dn.makeRotationFromQuaternion(e),this.applyMatrix4(dn),this}rotateX(e){return dn.makeRotationX(e),this.applyMatrix4(dn),this}rotateY(e){return dn.makeRotationY(e),this.applyMatrix4(dn),this}rotateZ(e){return dn.makeRotationZ(e),this.applyMatrix4(dn),this}translate(e,t,n){return dn.makeTranslation(e,t,n),this.applyMatrix4(dn),this}scale(e,t,n){return dn.makeScale(e,t,n),this.applyMatrix4(dn),this}lookAt(e){return Jl.lookAt(e),Jl.updateMatrix(),this.applyMatrix4(Jl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_s).negate(),this.translate(_s.x,_s.y,_s.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Nt(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(da.addVectors(this.boundingBox.min,nn.min),fa.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(da),this.boundingBox.expandByPoint(fa)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ie('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ie("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];nr.setFromBufferAttribute(o),this.morphTargetsRelative?(da.addVectors(nn.min,nr.min),fa.addVectors(nn.max,nr.max),nn.expandByPoint(da),nn.expandByPoint(fa)):(nn.expandByPoint(nr.min),nn.expandByPoint(nr.max))}nn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Bn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Bn));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Bn.fromBufferAttribute(o,c),l&&(_s.fromBufferAttribute(e,c),Bn.add(_s)),s=Math.max(s,n.distanceToSquared(Bn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ie('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ie("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new yt(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new B,l[N]=new B;let h=new B,f=new B,u=new B,g=new ze,v=new ze,y=new ze,p=new B,d=new B;function M(N,R,O){c[N]=c[R]=c[O]=1,h.fromBufferAttribute(n,N),f.fromBufferAttribute(n,R),u.fromBufferAttribute(n,O),g.fromBufferAttribute(r,N),v.fromBufferAttribute(r,R),y.fromBufferAttribute(r,O),f.sub(h),u.sub(h),v.sub(g),y.sub(g);let W=1/(v.x*y.y-y.x*v.y);isFinite(W)&&(p.copy(f).multiplyScalar(y.y).addScaledVector(u,-v.y).multiplyScalar(W),d.copy(u).multiplyScalar(v.x).addScaledVector(f,-y.x).multiplyScalar(W),o[N].add(p),o[R].add(p),o[O].add(p),l[N].add(d),l[R].add(d),l[O].add(d))}let C=this.groups;C.length===0&&(C=[{start:0,count:e.count}]);for(let N=0,R=C.length;N<R;++N){let O=C[N],W=O.start,D=O.count;for(let V=W,X=Math.min(e.count,W+D);V<X;V+=3)M(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let T=new B,A=new B,S=new B,m=new B;function w(N){S.fromBufferAttribute(s,N),m.copy(S);let R=o[N];T.copy(R),T.sub(S.multiplyScalar(S.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(m.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(m,T).normalize()),A.crossVectors(m,R);let W=A.dot(l[N])<0?-1:1;a.setXYZW(N,T.x,T.y,T.z,W)}for(let N=0,R=n.count;N<R;++N)c[N]&&w(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new yt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,g=n.count;u<g;u++)n.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,f=new B;if(e)for(let u=0,g=e.count;u<g;u+=3){let v=e.getX(u+0),y=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,v),r.fromBufferAttribute(t,y),a.fromBufferAttribute(t,p),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,g=t.count;u<g;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Bn.fromBufferAttribute(e,t),Bn.normalize(),e.setXYZ(t,Bn.x,Bn.y,Bn.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),g=0,v=0;for(let y=0,p=l.length;y<p;y++){o.isInterleavedBufferAttribute?g=l[y]*o.data.stride+o.offset:g=l[y]*h;for(let d=0;d<h;d++)u[v++]=c[g++]}return new yt(u,h,f)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],g=e(u,n);l.push(g)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let g=c[f];h.push(g.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,g=f.length;u<g;u++)h.push(f[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ja=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Lc,this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Uh(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Uh(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Zi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var $t=new B,vr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?sl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){dr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new yt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){dr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fu(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ou(e,this.data.array)}},Zl=new B,pf=new B,mf=new Oe,In=class{constructor(e=new B(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Zl.subVectors(n,t).cross(pf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Zl),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||mf.getNormalMatrix(e),s=this.coplanarPoint(Zl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gf=0,Wn=class extends Gn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gf++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=Os,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=hc,this.blendDst=uc,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ye(0,0,0),this.blendAlpha=0,this.depthFunc=As,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Eu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oa,this.stencilZFail=Oa,this.stencilZPass=Oa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ye().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new In().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ze().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ze().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yi=class extends Wn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ye(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xs,ir=new B,ys=new B,Ms=new B,bs=new ze,sr=new ze,ku=new at,pa=new B,rr=new B,ma=new B,Fh=new ze,Kl=new ze,Oh=new ze,ai=class extends gn{constructor(e=new yi){if(super(),this.isSprite=!0,this.type="Sprite",xs===void 0){xs=new Wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ja(t,5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute("position",new vr(n,3,0,!1)),xs.setAttribute("uv",new vr(n,2,3,!1))}this.geometry=xs,this.material=e,this.center=new ze(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ie('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ys.setFromMatrixScale(this.matrixWorld),ku.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ms.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ys.multiplyScalar(-Ms.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ga(pa.set(-.5,-.5,0),Ms,a,ys,s,r),ga(rr.set(.5,-.5,0),Ms,a,ys,s,r),ga(ma.set(.5,.5,0),Ms,a,ys,s,r),Fh.set(0,0),Kl.set(1,0),Oh.set(1,1);let o=e.ray.intersectTriangle(pa,rr,ma,!1,ir);if(o===null&&(ga(rr.set(-.5,.5,0),Ms,a,ys,s,r),Kl.set(0,1),o=e.ray.intersectTriangle(pa,ma,rr,!1,ir),o===null))return;let l=e.ray.origin.distanceTo(ir);l<e.near||l>e.far||t.push({distance:l,point:ir.clone(),uv:Ps.getInterpolation(ir,pa,rr,ma,Fh,Kl,Oh,new ze),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function ga(i,e,t,n,s,r){bs.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(sr.x=r*bs.x-s*bs.y,sr.y=s*bs.x+r*bs.y):sr.copy(bs),i.copy(e),i.x+=sr.x,i.y+=sr.y,i.applyMatrix4(ku)}var ii=new B,jl=new B,va=new B,_a=new B,_r=class{constructor(e=new B,t=new B(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ii.copy(this.origin).addScaledVector(this.direction,t),ii.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){jl.copy(e).add(t).multiplyScalar(.5),va.copy(t).sub(e).normalize(),_a.copy(this.origin).sub(jl);let r=e.distanceTo(t)*.5,a=-this.direction.dot(va),o=_a.dot(this.direction),l=-_a.dot(va),c=_a.lengthSq(),h=Math.abs(1-a*a),f,u,g,v;if(h>0)if(f=a*l-o,u=a*o-l,v=r*h,f>=0)if(u>=-v)if(u<=v){let y=1/h;f*=y,u*=y,g=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+c;else u<=-v?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+c):u<=v?(f=0,u=Math.min(Math.max(-r,-l),r),g=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),g=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),g=-f*f+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(jl).addScaledVector(va,u),g}intersectSphere(e,t){if(e.radius<0)return null;ii.subVectors(e.center,this.origin);let n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(e.min.z-u.z)*f,l=(e.max.z-u.z)*f):(o=(e.max.z-u.z)*f,l=(e.min.z-u.z)*f),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,ii)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,f=e.x-a.x,u=e.y-a.y,g=e.z-a.z,v=t.x-a.x,y=t.y-a.y,p=t.z-a.z,d=n.x-a.x,M=n.y-a.y,C=n.z-a.z,T=Math.abs(l),A=Math.abs(c),S=Math.abs(h),m,w,N,R,O,W,D,V,X,j,H,Q;if(T>=A&&T>=S?(N=l,W=f,X=v,Q=d,l>=0?(m=c,w=h,R=u,O=g,D=y,V=p,j=M,H=C):(m=h,w=c,R=g,O=u,D=p,V=y,j=C,H=M)):A>=S?(N=c,W=u,X=y,Q=M,c>=0?(m=h,w=l,R=g,O=f,D=p,V=v,j=C,H=d):(m=l,w=h,R=f,O=g,D=v,V=p,j=d,H=C)):(N=h,W=g,X=p,Q=C,h>=0?(m=l,w=c,R=f,O=u,D=v,V=y,j=d,H=M):(m=c,w=l,R=u,O=f,D=y,V=v,j=M,H=d)),N===0)return null;let q=m/N,ee=w/N,xe=1/N,ye=R-q*W,qe=O-ee*W,Z=D-q*X,ge=V-ee*X,be=j-q*Q,Re=H-ee*Q,ve=be*ge-Re*Z,ke=ye*Re-qe*be,Mt=Z*qe-ge*ye;if(s){if(ve<0||ke<0||Mt<0)return null}else if((ve<0||ke<0||Mt<0)&&(ve>0||ke>0||Mt>0))return null;let Le=ve+ke+Mt;if(Le===0)return null;let st=xe*(ve*W+ke*X+Mt*Q);return(Le>0?st<0:st>0)?null:this.at(st/Le,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Xn=class extends Wn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ye(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.combine=dc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Bh=new at,zi=new _r,xa=new Hi,kh=new B,ya=new B,Ma=new B,ba=new B,zh=new B,Vh=new B,Gh=new B,Sa=new ze,wa=new ze,Ta=new ze,Ql=new ot,Ea=new ot,Hh=new B,Aa=new B,Et=class extends gn{constructor(e=new Wt,t=new Xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Ea.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=l[c];f!==0&&(Ql.fromBufferAttribute(a[c],t),o?Ea.addScaledVector(Ql,f):Ea.addScaledVector(Ql.sub(n),f))}n.add(Ea)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xa.copy(n.boundingSphere),xa.applyMatrix4(r),zi.copy(e.ray).recast(e.near),!(xa.containsPoint(zi.origin)===!1&&(zi.intersectSphere(xa,kh)===null||zi.origin.distanceToSquared(kh)>(e.far-e.near)**2))&&(Bh.copy(r).invert(),zi.copy(e.ray).applyMatrix4(Bh),!(n.boundingBox!==null&&zi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,zi)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=u.length;v<y;v++){let p=u[v],d=a[p.materialIndex],M=Math.max(p.start,g.start),C=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let T=M,A=C;T<A;T+=3){let S=o.getX(T),m=o.getX(T+1),w=o.getX(T+2);s=Ca(this,d,e,n,c,h,f,S,m,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,g.start),y=Math.min(o.count,g.start+g.count);for(let p=v,d=y;p<d;p+=3){let M=o.getX(p),C=o.getX(p+1),T=o.getX(p+2);s=Ca(this,a,e,n,c,h,f,M,C,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=u.length;v<y;v++){let p=u[v],d=a[p.materialIndex],M=Math.max(p.start,g.start),C=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let T=M,A=C;T<A;T+=3){let S=T,m=T+1,w=T+2;s=Ca(this,d,e,n,c,h,f,S,m,w),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,g.start),y=Math.min(l.count,g.start+g.count);for(let p=v,d=y;p<d;p+=3){let M=p,C=p+1,T=p+2;s=Ca(this,a,e,n,c,h,f,M,C,T),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function vf(i,e,t,n,s,r,a,o){let l;if(e.side===Ot?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===Ti,o),l===null)return null;Aa.copy(o),Aa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Aa);return c<t.near||c>t.far?null:{distance:c,point:Aa.clone(),object:i}}function Ca(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ya),i.getVertexAttribute("position",l,Ma),i.getVertexAttribute("position",c,ba);let h=vf(i,e,t,n,ya,Ma,ba,Hh);if(h){let f=new B;Ps.getBarycoord(Hh,ya,Ma,ba,f),s&&(i.getVertexAttribute("uv",o,Sa),i.getVertexAttribute("uv",l,wa),i.getVertexAttribute("uv",c,Ta),h.uv=new ze().addScaledVector(Sa,f.x).addScaledVector(wa,f.y).addScaledVector(Ta,f.z)),r&&(i.getVertexAttribute("uv1",o,Sa),i.getVertexAttribute("uv1",l,wa),i.getVertexAttribute("uv1",c,Ta),h.uv1=new ze().addScaledVector(Sa,f.x).addScaledVector(wa,f.y).addScaledVector(Ta,f.z)),a&&(i.getVertexAttribute("normal",o,zh),i.getVertexAttribute("normal",l,Vh),i.getVertexAttribute("normal",c,Gh),h.normal=new B().addScaledVector(zh,f.x).addScaledVector(Vh,f.y).addScaledVector(Gh,f.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};Ps.getNormal(ya,Ma,ba,u.normal),h.face=u,h.barycoord=f}return h}var Ls=class extends Ft{constructor(e=null,t=1,n=1,s,r,a,o,l,c=gt,h=gt,f,u){super(null,a,o,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ds=class extends yt{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}};var Vi=new Hi,_f=new ze(.5,.5),Ra=new B,Wi=class{constructor(e=new In,t=new In,n=new In,s=new In,r=new In,a=new In){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],g=r[7],v=r[8],y=r[9],p=r[10],d=r[11],M=r[12],C=r[13],T=r[14],A=r[15];if(s[0].setComponents(c-a,g-h,d-v,A-M).normalize(),s[1].setComponents(c+a,g+h,d+v,A+M).normalize(),s[2].setComponents(c+o,g+f,d+y,A+C).normalize(),s[3].setComponents(c-o,g-f,d-y,A-C).normalize(),n)s[4].setComponents(l,u,p,T).normalize(),s[5].setComponents(c-l,g-u,d-p,A-T).normalize();else if(s[4].setComponents(c-l,g-u,d-p,A-T).normalize(),t===pn)s[5].setComponents(c+l,g+u,d+p,A+T).normalize();else if(t===hr)s[5].setComponents(l,u,p,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vi)}intersectsSprite(e){Vi.center.set(0,0,0);let t=_f.distanceTo(e.center);return Vi.radius=.7071067811865476+t,Vi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vi)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ra.x=s.normal.x>0?e.max.x:e.min.x,Ra.y=s.normal.y>0?e.max.y:e.min.y,Ra.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ra)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wh=new at,Qa=class i{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Wh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Wi),n[s].setFromProjectionMatrix(Wh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Wi),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var eo=class extends Wn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ye(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},to=new B,no=new B,Xh=new at,ar=new _r,Ia=new Hi,ec=new B,qh=new B,io=class extends gn{constructor(e=new Wt,t=new eo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)to.fromBufferAttribute(t,s-1),no.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=to.distanceTo(no);e.setAttribute("lineDistance",new Nt(n,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ia.copy(n.boundingSphere),Ia.applyMatrix4(s),Ia.radius+=r,e.ray.intersectsSphere(Ia)===!1)return;Xh.copy(s).invert(),ar.copy(e.ray).applyMatrix4(Xh);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=this.isLineSegments?2:1,h=n.index,u=n.attributes.position;if(h!==null){let g=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let y=g,p=v-1;y<p;y+=c){let d=h.getX(y),M=h.getX(y+1),C=Pa(this,e,ar,l,d,M,y);C&&t.push(C)}if(this.isLineLoop){let y=h.getX(v-1),p=h.getX(g),d=Pa(this,e,ar,l,y,p,v-1);d&&t.push(d)}}else{let g=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let y=g,p=v-1;y<p;y+=c){let d=Pa(this,e,ar,l,y,y+1,y);d&&t.push(d)}if(this.isLineLoop){let y=Pa(this,e,ar,l,v-1,g,v-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Pa(i,e,t,n,s,r,a){let o=i.geometry.attributes.position;if(to.fromBufferAttribute(o,s),no.fromBufferAttribute(o,r),t.distanceSqToSegment(to,no,ec,qh)>n)return;ec.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ec);if(!(c<e.near||c>e.far))return{distance:c,point:qh.clone().applyMatrix4(i.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:i}}var Yh=new B,$h=new B,xr=class extends io{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Yh.fromBufferAttribute(t,s),$h.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Yh.distanceTo($h);e.setAttribute("lineDistance",new Nt(n,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var yr=class extends Ft{constructor(e=[],t=ci,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Mr=class extends Ft{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var oi=class extends Ft{constructor(e,t,n=Pn,s,r,a,o=gt,l=gt,c,h=Vn,f=1){if(h!==Vn&&h!==Yn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:f};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Rs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},br=class extends oi{constructor(e,t=Pn,n=ci,s,r,a=gt,o=gt,l,c=Vn){let h={width:e,height:e,depth:1},f=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Sr=class extends Ft{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Mi=class i extends Wt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,g=0;v("z","y","x",-1,-1,n,t,e,a,r,0),v("z","y","x",1,-1,n,t,-e,a,r,1),v("x","z","y",1,1,e,n,t,s,a,2),v("x","z","y",1,-1,e,n,-t,s,a,3),v("x","y","z",1,-1,e,t,n,s,r,4),v("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Nt(c,3)),this.setAttribute("normal",new Nt(h,3)),this.setAttribute("uv",new Nt(f,2));function v(y,p,d,M,C,T,A,S,m,w,N){let R=T/m,O=A/w,W=T/2,D=A/2,V=S/2,X=m+1,j=w+1,H=0,Q=0,q=new B;for(let ee=0;ee<j;ee++){let xe=ee*O-D;for(let ye=0;ye<X;ye++){let qe=ye*R-W;q[y]=qe*M,q[p]=xe*C,q[d]=V,c.push(q.x,q.y,q.z),q[y]=0,q[p]=0,q[d]=S>0?1:-1,h.push(q.x,q.y,q.z),f.push(ye/m),f.push(1-ee/w),H+=1}}for(let ee=0;ee<w;ee++)for(let xe=0;xe<m;xe++){let ye=u+xe+X*ee,qe=u+xe+X*(ee+1),Z=u+(xe+1)+X*(ee+1),ge=u+(xe+1)+X*ee;l.push(ye,qe,ge),l.push(qe,Z,ge),Q+=6}o.addGroup(g,Q,N),g+=Q,u+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var li=class i extends Wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,f=e/o,u=t/l,g=[],v=[],y=[],p=[];for(let d=0;d<h;d++){let M=d*u-a;for(let C=0;C<c;C++){let T=C*f-r;v.push(T,-M,0),y.push(0,0,1),p.push(C/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let M=0;M<o;M++){let C=M+c*d,T=M+c*(d+1),A=M+1+c*(d+1),S=M+1+c*d;g.push(C,T,S),g.push(T,A,S)}this.setIndex(g),this.setAttribute("position",new Nt(v,3)),this.setAttribute("normal",new Nt(y,3)),this.setAttribute("uv",new Nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var wr=class i extends Wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new B,u=new B,g=[],v=[],y=[],p=[];for(let d=0;d<=n;d++){let M=[],C=d/n,T=a+C*o,A=e*Math.cos(T),S=Math.sqrt(e*e-A*A),m=0;d===0&&a===0?m=.5/t:d===n&&l===Math.PI&&(m=-.5/t);for(let w=0;w<=t;w++){let N=w/t,R=s+N*r;f.x=-S*Math.cos(R),f.y=A,f.z=S*Math.sin(R),v.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),p.push(N+m,1-C),M.push(c++)}h.push(M)}for(let d=0;d<n;d++)for(let M=0;M<t;M++){let C=h[d][M+1],T=h[d][M],A=h[d+1][M],S=h[d+1][M+1];(d!==0||a>0)&&g.push(C,T,S),(d!==n-1||l<Math.PI)&&g.push(T,A,S)}this.setIndex(g),this.setAttribute("position",new Nt(v,3)),this.setAttribute("normal",new Nt(y,3)),this.setAttribute("uv",new Nt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};function Ki(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Jh(s))s.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Jh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Xt(i){let e={};for(let t=0;t<i.length;t++){let n=Ki(i[t]);for(let s in n)e[s]=n[s]}return e}function Jh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function xf(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Dc(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}var zu={clone:Ki,merge:Xt},yf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Wn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=yf,this.fragmentShader=Mf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ki(e.uniforms),this.uniformsGroups=xf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ye().setHex(s.value);break;case"v2":this.uniforms[n].value=new ze().fromArray(s.value);break;case"v3":this.uniforms[n].value=new B().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ot().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new at().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},so=class extends Kt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Tr=class extends Wn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ye(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ye(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nl,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ri,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var ro=class extends Wn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=wu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ao=class extends Wn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ss(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function La(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var bi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},oo=class extends bi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nc,endingEnd:nc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ic:r=e,o=2*t-n;break;case sc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ic:a=e,l=2*n-t;break;case sc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,g=this._weightNext,v=(n-t)/(s-t),y=v*v,p=y*v,d=-u*p+2*u*y-u*v,M=(1+u)*p+(-1.5-2*u)*y+(-.5+u)*v+1,C=(-1-g)*p+(1.5+g)*y+.5*v,T=g*p-g*y;for(let A=0;A!==o;++A)r[A]=d*a[h+A]+M*a[c+A]+C*a[l+A]+T*a[f+A];return r}},lo=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},co=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},ho=class extends bi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,f=this.outTangents;if(!h||!f){let v=(n-t)/(s-t),y=1-v;for(let p=0;p!==o;++p)r[p]=a[c+p]*y+a[l+p]*v;return r}let u=o*2,g=e-1;for(let v=0;v!==o;++v){let y=a[c+v],p=a[l+v],d=g*u+v*2,M=f[d],C=f[d+1],T=e*u+v*2,A=h[T],S=h[T+1],m=Sf(n,t,M,A,s);r[v]=Vu(m,y,C,S,p)}return r}};function Vu(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function bf(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Sf(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Vu(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=bf(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var rn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ss(t,this.TimeBufferType),this.values=Ss(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ss(e.times,Array),values:Ss(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),La(e.settings)&&(n.settings={inTangents:Ss(e.settings.inTangents,Array),outTangents:Ss(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new co(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ho(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case or:t=this.InterpolantFactoryMethodDiscrete;break;case Ya:t=this.InterpolantFactoryMethodLinear;break;case Fa:t=this.InterpolantFactoryMethodSmooth;break;case tc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Pe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return or;case this.InterpolantFactoryMethodLinear:return Ya;case this.InterpolantFactoryMethodSmooth:return Fa;case this.InterpolantFactoryMethodBezier:return tc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;La(this.settings)&&(Zh(this.settings.inTangents,e),Zh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;La(this.settings)&&(Kh(this.settings.inTangents,e),Kh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ie("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ie("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ie("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Ie("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Kd(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ie("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Fa,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let f=o*n,u=f-n,g=f+n;for(let v=0;v!==n;++v){let y=t[f+v];if(y!==t[u+v]||y!==t[g+v]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let f=o*n,u=a*n;for(let g=0;g!==n;++g)t[u+g]=t[f+g]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,La(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Zh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Kh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}rn.prototype.ValueTypeName="";rn.prototype.TimeBufferType=Float32Array;rn.prototype.ValueBufferType=Float32Array;rn.prototype.DefaultInterpolation=Ya;var Si=class extends rn{constructor(e,t,n){super(e,t,n)}};Si.prototype.ValueTypeName="bool";Si.prototype.ValueBufferType=Array;Si.prototype.DefaultInterpolation=or;Si.prototype.InterpolantFactoryMethodLinear=void 0;Si.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends rn{constructor(e,t,n,s){super(e,t,n,s)}};uo.prototype.ValueTypeName="color";var fo=class extends rn{constructor(e,t,n,s){super(e,t,n,s)}};fo.prototype.ValueTypeName="number";var po=class extends bi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Hn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Er=class extends rn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}};Er.prototype.ValueTypeName="quaternion";Er.prototype.InterpolantFactoryMethodSmooth=void 0;var wi=class extends rn{constructor(e,t,n){super(e,t,n)}};wi.prototype.ValueTypeName="string";wi.prototype.ValueBufferType=Array;wi.prototype.DefaultInterpolation=or;wi.prototype.InterpolantFactoryMethodLinear=void 0;wi.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends rn{constructor(e,t,n,s){super(e,t,n,s)}};mo.prototype.ValueTypeName="vector";var go=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let g=c[f],v=c[f+1];if(g.global&&(g.lastIndex=0),g.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Gu=new go,vo=class{constructor(e){this.manager=e!==void 0?e:Gu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};vo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Da=new B,Na=new Hn,kn=new B,Ar=class extends gn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new at,this.projectionMatrix=new at,this.projectionMatrixInverse=new at,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Da,Na,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,kn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Da,Na,kn),kn.x===1&&kn.y===1&&kn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Da,Na,kn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},_i=new B,jh=new ze,Qh=new ze,Jt=class extends Ar{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=$a*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Il*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $a*2*Math.atan(Math.tan(Il*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(_i.x,_i.y).multiplyScalar(-e/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(_i.x,_i.y).multiplyScalar(-e/_i.z)}getViewSize(e,t){return this.getViewBounds(e,jh,Qh),t.subVectors(Qh,jh)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Il*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ns=class extends Ar{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Cr=class extends Wt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ws=-90,Ts=1,Us=class extends gn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Jt(ws,Ts,e,t);s.layers=this.layers,this.add(s);let r=new Jt(ws,Ts,e,t);r.layers=this.layers,this.add(r);let a=new Jt(ws,Ts,e,t);a.layers=this.layers,this.add(a);let o=new Jt(ws,Ts,e,t);o.layers=this.layers,this.add(o);let l=new Jt(ws,Ts,e,t);l.layers=this.layers,this.add(l);let c=new Jt(ws,Ts,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===pn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=e.getRenderTarget(),u=e.getActiveCubeFace(),g=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=y,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(f,u,g),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},_o=class extends Jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Nc="\\[\\]\\.:\\/",wf=new RegExp("["+Nc+"]","g"),Uc="[^"+Nc+"]",Tf="[^"+Nc.replace("\\.","")+"]",Ef=/((?:WC+[\/:])*)/.source.replace("WC",Uc),Af=/(WCOD+)?/.source.replace("WCOD",Tf),Cf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uc),Rf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uc),If=new RegExp("^"+Ef+Af+Cf+Rf+"$"),Pf=["material","materials","bones","map"],Ua=["__proto__","constructor","prototype"],rc=class{constructor(e,t,n){let s=n||ut.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ut=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wf,"")}static parseTrackName(e){let t=If.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Pf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Pe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ua.includes(n)||Ua.includes(t.objectIndex)||Ua.includes(s)||Ua.includes(r)){Ie("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ie("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ie("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ie("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ie("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ie("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){Ie("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;Ie("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ie("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){Ie("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ut.Composite=rc;ut.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ut.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ut.prototype.GetterByBindingType=[ut.prototype._getValue_direct,ut.prototype._getValue_array,ut.prototype._getValue_arrayElement,ut.prototype._getValue_toArray];ut.prototype.SetterByBindingTypeAndVersioning=[[ut.prototype._setValue_direct,ut.prototype._setValue_direct_setNeedsUpdate,ut.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_array,ut.prototype._setValue_array_setNeedsUpdate,ut.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_arrayElement,ut.prototype._setValue_arrayElement_setNeedsUpdate,ut.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ut.prototype._setValue_fromArray,ut.prototype._setValue_fromArray_setNeedsUpdate,ut.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var r_=new Float32Array(1);var ac=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Fc(i,e,t,n){let s=Lf(n);switch(t){case Ec:return i*e;case Cc:return i*e/s.components*s.byteLength;case So:return i*e/s.components*s.byteLength;case Ai:return i*e*2/s.components*s.byteLength;case wo:return i*e*2/s.components*s.byteLength;case Ac:return i*e*3/s.components*s.byteLength;case on:return i*e*4/s.components*s.byteLength;case To:return i*e*4/s.components*s.byteLength;case Lr:case Dr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ao:case Ro:return Math.max(i,16)*Math.max(e,8)/4;case Eo:case Co:return Math.max(i,8)*Math.max(e,8)/2;case Io:case Po:case Do:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Lo:case Fr:case Uo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Bo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Jo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Zo:case Ko:case jo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Qo:case el:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Or:case tl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Lf(i){switch(i){case an:case bc:return{byteLength:1,components:1};case Bs:case Sc:case Ln:return{byteLength:2,components:1};case Mo:case bo:return{byteLength:2,components:4};case Pn:case yo:case jt:return{byteLength:4,components:1};case wc:case Tc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function hd(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Nf(i){let e=new WeakMap;function t(l,c){let h=l.array,f=l.usage,u=h.byteLength,g=i.createBuffer();i.bindBuffer(c,g),i.bufferData(c,h,f),l.onUploadCallback();let v;if(h instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)v=i.HALF_FLOAT;else if(h instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=i.SHORT;else if(h instanceof Uint32Array)v=i.UNSIGNED_INT;else if(h instanceof Int32Array)v=i.INT;else if(h instanceof Int8Array)v=i.BYTE;else if(h instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let f=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,f);else{u.sort(s);let g=0;for(let v=1;v<u.length;v++){let y=u[g],p=u[v];p.start<=y.start+y.count+1?y.count=Math.max(y.count,p.start+p.count-y.start):(++g,u[g]=p)}u.length=g+1;for(let v=0,y=u.length;v<y;v++){let p=u[v];i.bufferSubData(h,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let f=e.get(l);(!f||f.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ff=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Vf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Gf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Hf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Wf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Yf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$f=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Jf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Zf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Kf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,np=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,ip=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,sp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,rp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,ap=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,op=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hp="gl_FragColor = linearToOutputTexel( gl_FragColor );",up=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,dp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,fp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,pp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,mp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,_p=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Mp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,bp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wp=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,Ep=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ip=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Lp=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,Dp=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Np=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Up=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,Op=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Vp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Gp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Hp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Wp=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$p=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Jp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Kp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Qp=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,em=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,nm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,im=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,sm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,am=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,om=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,hm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gm=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,_m=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,xm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mm=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,bm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sm=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,wm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Em=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Am=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Cm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Rm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Dm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Um=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Om=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Vm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Gm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Hm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Wm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Ym=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$m=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Jm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Km=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,jm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Qm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,eg=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,tg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ng=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ig=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,rg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ag=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,og=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lg=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,cg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,hg=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ug=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dg=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,fg=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,We={alphahash_fragment:Uf,alphahash_pars_fragment:Ff,alphamap_fragment:Of,alphamap_pars_fragment:Bf,alphatest_fragment:kf,alphatest_pars_fragment:zf,aomap_fragment:Vf,aomap_pars_fragment:Gf,batching_pars_vertex:Hf,batching_vertex:Wf,begin_vertex:Xf,beginnormal_vertex:qf,bsdfs:Yf,iridescence_fragment:$f,bumpmap_pars_fragment:Jf,clipping_planes_fragment:Zf,clipping_planes_pars_fragment:Kf,clipping_planes_pars_vertex:jf,clipping_planes_vertex:Qf,color_fragment:ep,color_pars_fragment:tp,color_pars_vertex:np,color_vertex:ip,common:sp,defaultnormal_vertex:rp,displacementmap_pars_vertex:ap,displacementmap_vertex:op,emissivemap_fragment:lp,emissivemap_pars_fragment:cp,colorspace_fragment:hp,colorspace_pars_fragment:up,envmap_fragment:dp,envmap_common_pars_fragment:fp,envmap_pars_fragment:pp,envmap_pars_vertex:mp,envmap_physical_pars_fragment:Ep,envmap_vertex:gp,fog_vertex:vp,fog_pars_vertex:_p,fog_fragment:xp,fog_pars_fragment:yp,gradientmap_pars_fragment:Mp,lightmap_pars_fragment:bp,lights_lambert_fragment:Sp,lights_lambert_pars_fragment:wp,lights_pars_begin:Tp,lights_toon_fragment:Ap,lights_toon_pars_fragment:Cp,lights_phong_fragment:Rp,lights_phong_pars_fragment:Ip,lights_physical_fragment:Pp,lights_physical_pars_fragment:Lp,lights_fragment_begin:Dp,lights_fragment_maps:Np,lights_fragment_end:Up,lightprobes_pars_fragment:Fp,logdepthbuf_fragment:Op,logdepthbuf_pars_fragment:Bp,logdepthbuf_pars_vertex:kp,logdepthbuf_vertex:zp,map_fragment:Vp,map_pars_fragment:Gp,map_particle_fragment:Hp,map_particle_pars_fragment:Wp,metalnessmap_fragment:Xp,metalnessmap_pars_fragment:qp,morphinstance_vertex:Yp,morphcolor_vertex:$p,morphnormal_vertex:Jp,morphtarget_pars_vertex:Zp,morphtarget_vertex:Kp,normal_fragment_begin:jp,normal_fragment_maps:Qp,normal_pars_fragment:em,normal_pars_vertex:tm,normal_vertex:nm,normalmap_pars_fragment:im,clearcoat_normal_fragment_begin:sm,clearcoat_normal_fragment_maps:rm,clearcoat_pars_fragment:am,iridescence_pars_fragment:om,opaque_fragment:lm,packing:cm,premultiplied_alpha_fragment:hm,project_vertex:um,dithering_fragment:dm,dithering_pars_fragment:fm,roughnessmap_fragment:pm,roughnessmap_pars_fragment:mm,shadowmap_pars_fragment:gm,shadowmap_pars_vertex:vm,shadowmap_vertex:_m,shadowmask_pars_fragment:xm,skinbase_vertex:ym,skinning_pars_vertex:Mm,skinning_vertex:bm,skinnormal_vertex:Sm,specularmap_fragment:wm,specularmap_pars_fragment:Tm,tonemapping_fragment:Em,tonemapping_pars_fragment:Am,transmission_fragment:Cm,transmission_pars_fragment:Rm,uv_pars_fragment:Im,uv_pars_vertex:Pm,uv_vertex:Lm,worldpos_vertex:Dm,background_vert:Nm,background_frag:Um,backgroundCube_vert:Fm,backgroundCube_frag:Om,cube_vert:Bm,cube_frag:km,depth_vert:zm,depth_frag:Vm,distance_vert:Gm,distance_frag:Hm,equirect_vert:Wm,equirect_frag:Xm,linedashed_vert:qm,linedashed_frag:Ym,meshbasic_vert:$m,meshbasic_frag:Jm,meshlambert_vert:Zm,meshlambert_frag:Km,meshmatcap_vert:jm,meshmatcap_frag:Qm,meshnormal_vert:eg,meshnormal_frag:tg,meshphong_vert:ng,meshphong_frag:ig,meshphysical_vert:sg,meshphysical_frag:rg,meshtoon_vert:ag,meshtoon_frag:og,points_vert:lg,points_frag:cg,shadow_vert:hg,shadow_frag:ug,sprite_vert:dg,sprite_frag:fg},Vr=class extends sn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new yr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Mi(5,5,5),r=new Kt({name:"CubemapFromEquirect",uniforms:Ki(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ot,blending:Xi});r.uniforms.tEquirect.value=t;let a=new Et(s,r),o=t.minFilter;return t.minFilter===$i&&(t.minFilter=Ut),new Us(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},ol=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Us(1,10,null),this._boxMesh=new Et(new Mi(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ci||e.mapping===Ei?(this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Wu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ll(i,e,t){return new Vr(i,{minFilter:$i,generateMipmaps:e,type:Ln,colorSpace:lr,depthBuffer:t})}function Vs(i,e,t){return new Kt({name:i,uniforms:e,vertexShader:We.cube_vert,fragmentShader:t,side:Ot,blending:Xi,depthTest:!1,depthWrite:!1})}function Hu(i){return Vs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Wu(i){return Vs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var pg=256,Xu=256,mg=512,kc=class{constructor(e){this._cubeMapGenerator=new ol(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(il(6/r),16),pg),o=Math.min(2*a,Xu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=ll(a,!1,!1),n.texture.minFilter=Ut);let f=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=gg());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ci||e.mapping===Ei?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(il(s),Xu),mg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ll(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function gg(){return Vs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var me={common:{diffuse:{value:new Ye(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ye(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ye(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new Ye(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},Jn={basic:{uniforms:Xt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Xt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ye(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Xt([me.common,me.specularmap,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.fog,me.lights,{emissive:{value:new Ye(0)},specular:{value:new Ye(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Xt([me.common,me.envmap,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.roughnessmap,me.metalnessmap,me.fog,me.lights,{emissive:{value:new Ye(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Xt([me.common,me.aomap,me.lightmap,me.emissivemap,me.bumpmap,me.normalmap,me.displacementmap,me.gradientmap,me.fog,me.lights,{emissive:{value:new Ye(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Xt([me.common,me.bumpmap,me.normalmap,me.displacementmap,me.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Xt([me.points,me.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Xt([me.common,me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Xt([me.common,me.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Xt([me.common,me.bumpmap,me.normalmap,me.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Xt([me.sprite,me.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Xt([me.common,me.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Xt([me.lights,me.fog,{color:{value:new Ye(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Jn.physical={uniforms:Xt([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new Ye(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new Ye(0)},specularColor:{value:new Ye(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var rl={r:0,b:0,g:0},vg=new at,ud=new Oe;ud.set(-1,0,0,0,1,0,0,0,1);function _g(i,e,t,n,s,r){let a=new Ye(0),o=s===!0?0:1,l,c,h=null,f=0,u=null,g=new WeakMap,v=null;function y(A){let S=A.isScene===!0?A.background:null;if(S&&S.isTexture){let m=S.mapping;(m===ci||m===Ei||m===Yi||m===Pr)&&A.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(A):S=e.get(S)}return S}function p(A){let S=A.background,m=g.get(A);m===void 0&&(m={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){m.texture.removeEventListener("dispose",m.onTextureDispose),m.texture=null,m.renderTarget.dispose(),m.renderTarget=null}},g.set(A,m));let w=A.backgroundBlurriness;if(m.texture!==S||m.version!==S.pmremVersion||m.blurriness!==w){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;v===null&&(v=new kc(i)),m.renderTarget=v.fromTexture(S,w,m.renderTarget),m.texture!==S&&(m.texture!==null&&m.texture.removeEventListener("dispose",m.onTextureDispose),S.addEventListener("dispose",m.onTextureDispose),m.texture=S),m.version=S.pmremVersion,m.blurriness=w}return m.renderTarget.texture}function d(A){let S=!1,m=y(A);m===null?C(a,o):m&&m.isColor&&(C(m,1),S=!0);let w=i.xr.getEnvironmentBlendMode();w==="additive"?t.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function M(A,S){let m=y(S);m&&m.isCubeTexture?(c===void 0&&(c=new Et(new Mi(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:Ki(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:Ot,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,N,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=m,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(vg.makeRotationFromEuler(S.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(ud),c.material.toneMapped=Ze.getTransfer(m.colorSpace)!==nt,(h!==m||f!==m.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):m&&m.isTexture&&(l===void 0&&(l=new Et(new li(2,2),new Kt({name:"BackgroundMaterial",uniforms:Ki(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=m,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(m.colorSpace)!==nt,m.matrixAutoUpdate===!0&&m.updateMatrix(),l.material.uniforms.uvTransform.value.copy(m.matrix),(h!==m||f!==m.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=m,f=m.version,u=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function C(A,S){A.getRGB(rl,Dc(i)),t.buffers.color.setClear(rl.r,rl.g,rl.b,S,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return a},setClearColor:function(A,S=1){a.set(A),o=S,C(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,C(a,o)},render:d,addToRenderList:M,dispose:T}}function xg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(O,W,D,V,X){let j=!1,H=f(O,V,D,W);r!==H&&(r=H,c(r.object)),j=g(O,V,D,X),j&&v(O,V,D,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,T(O,W,D,V),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function l(){return i.createVertexArray()}function c(O){return i.bindVertexArray(O)}function h(O){return i.deleteVertexArray(O)}function f(O,W,D,V){let X=V.wireframe===!0,j=n[W.id];j===void 0&&(j={},n[W.id]=j);let H=O.isInstancedMesh===!0?O.id:0,Q=j[H];Q===void 0&&(Q={},j[H]=Q);let q=Q[D.id];q===void 0&&(q={},Q[D.id]=q);let ee=q[X];return ee===void 0&&(ee=u(l()),q[X]=ee),ee}function u(O){let W=[],D=[],V=[];for(let X=0;X<t;X++)W[X]=0,D[X]=0,V[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:D,attributeDivisors:V,object:O,attributes:{},index:null}}function g(O,W,D,V){let X=r.attributes,j=W.attributes,H=0,Q=D.getAttributes();for(let q in Q)if(Q[q].location>=0){let xe=X[q],ye=j[q];if(ye===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(ye=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(ye=O.instanceColor)),xe===void 0||xe.attribute!==ye||ye&&xe.data!==ye.data)return!0;H++}return r.attributesNum!==H||r.index!==V}function v(O,W,D,V){let X={},j=W.attributes,H=0,Q=D.getAttributes();for(let q in Q)if(Q[q].location>=0){let xe=j[q];xe===void 0&&(q==="instanceMatrix"&&O.instanceMatrix&&(xe=O.instanceMatrix),q==="instanceColor"&&O.instanceColor&&(xe=O.instanceColor));let ye={};ye.attribute=xe,xe&&xe.data&&(ye.data=xe.data),X[q]=ye,H++}r.attributes=X,r.attributesNum=H,r.index=V}function y(){let O=r.newAttributes;for(let W=0,D=O.length;W<D;W++)O[W]=0}function p(O){d(O,0)}function d(O,W){let D=r.newAttributes,V=r.enabledAttributes,X=r.attributeDivisors;D[O]=1,V[O]===0&&(i.enableVertexAttribArray(O),V[O]=1),X[O]!==W&&(i.vertexAttribDivisor(O,W),X[O]=W)}function M(){let O=r.newAttributes,W=r.enabledAttributes;for(let D=0,V=W.length;D<V;D++)W[D]!==O[D]&&(i.disableVertexAttribArray(D),W[D]=0)}function C(O,W,D,V,X,j,H){H===!0?i.vertexAttribIPointer(O,W,D,X,j):i.vertexAttribPointer(O,W,D,V,X,j)}function T(O,W,D,V){y();let X=V.attributes,j=D.getAttributes(),H=W.defaultAttributeValues;for(let Q in j){let q=j[Q];if(q.location>=0){let ee=X[Q];if(ee===void 0&&(Q==="instanceMatrix"&&O.instanceMatrix&&(ee=O.instanceMatrix),Q==="instanceColor"&&O.instanceColor&&(ee=O.instanceColor)),ee!==void 0){let xe=ee.normalized,ye=ee.itemSize,qe=e.get(ee);if(qe===void 0)continue;let Z=qe.buffer,ge=qe.type,be=qe.bytesPerElement,Re=ge===i.INT||ge===i.UNSIGNED_INT||ee.gpuType===yo;if(ee.isInterleavedBufferAttribute){let ve=ee.data,ke=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,Mt=ee.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Le=0;Le<q.locationSize;Le++)d(q.location+Le,ve.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Le=0;Le<q.locationSize;Le++)p(q.location+Le);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Le=0;Le<q.locationSize;Le++)C(q.location+Le,ye/q.locationSize,ge,xe,ke*be,(Mt+ye/q.locationSize*Le)*be,Re)}else{if(ee.isInstancedBufferAttribute){for(let ve=0;ve<q.locationSize;ve++)d(q.location+ve,ee.meshPerAttribute);O.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let ve=0;ve<q.locationSize;ve++)p(q.location+ve);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let ve=0;ve<q.locationSize;ve++)C(q.location+ve,ye/q.locationSize,ge,xe,ye*be,ye/q.locationSize*ve*be,Re)}}else if(H!==void 0){let xe=H[Q];if(xe!==void 0)switch(xe.length){case 2:i.vertexAttrib2fv(q.location,xe);break;case 3:i.vertexAttrib3fv(q.location,xe);break;case 4:i.vertexAttrib4fv(q.location,xe);break;default:i.vertexAttrib1fv(q.location,xe)}}}}M()}function A(){N();for(let O in n){let W=n[O];for(let D in W){let V=W[D];for(let X in V){let j=V[X];for(let H in j)h(j[H].object),delete j[H];delete V[X]}}delete n[O]}}function S(O){if(n[O.id]===void 0)return;let W=n[O.id];for(let D in W){let V=W[D];for(let X in V){let j=V[X];for(let H in j)h(j[H].object),delete j[H];delete V[X]}}delete n[O.id]}function m(O){for(let W in n){let D=n[W];for(let V in D){let X=D[V];if(X[O.id]===void 0)continue;let j=X[O.id];for(let H in j)h(j[H].object),delete j[H];delete X[O.id]}}}function w(O){for(let W in n){let D=n[W],V=O.isInstancedMesh===!0?O.id:0,X=D[V];if(X!==void 0){for(let j in X){let H=X[j];for(let Q in H)h(H[Q].object),delete H[Q];delete X[j]}delete D[V],Object.keys(D).length===0&&delete n[W]}}}function N(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:m,initAttributes:y,enableAttribute:p,disableUnusedAttributes:M}}function yg(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let g=0;g<h;g++)u+=c[g];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Mg(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let m=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(m){return!(m!==on&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(m){let w=m===Ln&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(m!==an&&m!==jt&&!w&&n.convert(m)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(m){if(m==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Pe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&f===!1;t.reversedDepthBuffer===!0&&f===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&f===!0&&Pe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),C=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:g,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:M,maxVaryings:C,maxFragmentUniforms:T,maxSamples:A,samples:S}}function bg(i){let e=this,t=null,n=0,s=!1,r=!1,a=new In,o=new Oe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let g=f.length!==0||u||n!==0||s;return s=u,n=f.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){t=h(f,u,0)},this.setState=function(f,u,g){let v=f.clippingPlanes,y=f.clipIntersection,p=f.clipShadows,d=i.get(f);if(!s||v===null||v.length===0||r&&!p)r?h(null):c();else{let M=r?0:n,C=M*4,T=d.clippingState||null;l.value=T,T=h(v,u,C,g);for(let A=0;A!==C;++A)T[A]=t[A];d.clippingState=T,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(f,u,g,v){let y=f!==null?f.length:0,p=null;if(y!==0){if(p=l.value,v!==!0||p===null){let d=g+y*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<d)&&(p=new Float32Array(d));for(let C=0,T=g;C!==y;++C,T+=4)a.copy(f[C]).applyMatrix4(M,o),a.normal.toArray(p,T),p[T+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,p}}var qu=256,Sg=3,wg=20,dd=256,fd=16,Tg=3,Eg=new B,Ag=new Ye,zs=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ol(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Eg}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,g=l.autoClearDepth,v=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(Ag));let p=new Us(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=g,l.autoClearStencil=v,e.background=y,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(qu,il(e))}_fromTexture(e,t){e.mapping===ci||e.mapping===Ei?this._setSize(e.image.length===0?qu:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=ll(e,!1,!1),n=Math.log2(e)-Sg;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=ll(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Cg(),this._integrationMaterial=Rg());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/fd);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Tg)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(dd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Ig());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Cg(){return Vs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${dd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Rg(){return Vs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ig(){return Vs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${wg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Pg(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,g=!1){return u==null?null:g?a(u):r(u)}function r(u){if(u&&u.isTexture){let g=u.mapping;if(g===Yi||g===Pr)if(e.has(u)){let v=e.get(u).texture;return o(v,u.mapping)}else{let v=u.image;if(v&&v.height>0){let y=new Vr(v.height);return y.fromEquirectangularTexture(i,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let g=u.mapping,v=g===Yi||g===Pr,y=g===ci||g===Ei;if(v||y){let p=t.get(u),d=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==d)return n===null&&(n=new zs(i)),p=v?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return v&&M&&M.height>0||y&&M&&l(M)?(n===null&&(n=new zs(i)),p=v?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,g){return g===Yi?u.mapping=ci:g===Pr&&(u.mapping=Ei),u}function l(u){let g=0,v=6;for(let y=0;y<v;y++)u[y]!==void 0&&g++;return g===v}function c(u){let g=u.target;g.removeEventListener("dispose",c);let v=e.get(g);v!==void 0&&(e.delete(g),v.dispose())}function h(u){let g=u.target;g.removeEventListener("dispose",h);let v=t.get(g);v!==void 0&&(t.delete(g),v.dispose())}function f(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:f}}function Lg(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function Dg(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);let y=r.get(v);y&&(e.remove(y),r.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),t.memory.geometries++),y}function h(v){let y=v.attributes;for(let p in y)e.update(y[p],i.ARRAY_BUFFER)}function f(v){let y=v.index,p=v.attributes.position,d=0;if(p===void 0)return;let M=y!==null?y.count:p.count-1,C=p.count>=65535?gr:mr,T=new C(Math.ceil(M/3)*6,1),A=T.array;if(y!==null){let m=y.array;d=y.version;for(let w=0,N=0;w<M;w+=3){let R=m[w+0],O=m[w+1],W=m[w+2];A[N++]=R,A[N++]=O,A[N++]=O,A[N++]=W,A[N++]=W,A[N++]=R}}else{d=p.version;for(let m=0,w=0;m<M;m+=3){let N=m+0,R=m+1,O=m+2;A[w++]=N,A[w++]=R,A[w++]=R,A[w++]=O,A[w++]=O,A[w++]=N}}T.version=d;let S=r.get(v);S&&e.remove(S),r.set(v,T)}function u(v){let y=r.get(v);if(y){let p=v.index;p!==null&&y.version<p.version&&f(v)}else f(v);return r.get(v)}function g(){for(let v in s){let y=s[v].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:g}}function Ng(i,e,t){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,u){i.drawElements(n,u,r,f*a),t.update(u,n,1)}function c(f,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,f*a,g),t.update(u,n,g))}function h(f,u,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,f,0,g);let y=0;for(let p=0;p<g;p++)y+=u[p];t.update(y,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function Ug(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:Ie("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Fg(i,e,t){let n=new WeakMap,s=new ot;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==f){let N=function(){m.dispose(),n.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],C=0;g===!0&&(C=1),v===!0&&(C=2),y===!0&&(C=3);let T=o.attributes.position.count*C,A=1;T>e.maxTextureSize&&(A=Math.ceil(T/e.maxTextureSize),T=e.maxTextureSize);let S=new Float32Array(T*A*4*f),m=new fr(S,T,A,f);m.type=jt,m.needsUpdate=!0;let w=C*4;for(let R=0;R<f;R++){let O=p[R],W=d[R],D=M[R],V=T*A*4*R;for(let X=0;X<O.count;X++){let j=X*w;g===!0&&(s.fromBufferAttribute(O,X),S[V+j+0]=s.x,S[V+j+1]=s.y,S[V+j+2]=s.z,S[V+j+3]=0),v===!0&&(s.fromBufferAttribute(W,X),S[V+j+4]=s.x,S[V+j+5]=s.y,S[V+j+6]=s.z,S[V+j+7]=0),y===!0&&(s.fromBufferAttribute(D,X),S[V+j+8]=s.x,S[V+j+9]=s.y,S[V+j+10]=s.z,S[V+j+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:m,size:new ze(T,A)},n.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let g=0;for(let y=0;y<c.length;y++)g+=c[y];let v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Og(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=e.get(c,f);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var Bg={[fc]:"LINEAR_TONE_MAPPING",[pc]:"REINHARD_TONE_MAPPING",[mc]:"CINEON_TONE_MAPPING",[gc]:"ACES_FILMIC_TONE_MAPPING",[_c]:"AGX_TONE_MAPPING",[xc]:"NEUTRAL_TONE_MAPPING",[vc]:"CUSTOM_TONE_MAPPING"};function kg(i,e,t,n,s,r){let a=new sn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Wt;h.setAttribute("position",new Nt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Nt([0,2,0,0,2,0],2));let f=new so({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Et(h,f),g=new Ns(-1,1,1,-1,0,1),v=null,y=null,p=!1,d,M=null,C=[],T=!1,A=performance.now();this.setSize=function(S,m){a.setSize(S,m),o!==null&&o.setSize(S,m),l!==null&&l.setSize(S,m);for(let w=0;w<C.length;w++){let N=C[w];N.setSize&&N.setSize(S,m)}},this.setEffects=function(S){C=S,T=C.length>0&&C[0].isRenderPass===!0;let m=a.width,w=a.height;C.length>0&&o===null&&(o=new sn(m,w,{type:Ln,depthBuffer:!1,stencilBuffer:!1}),l=new sn(m,w,{type:Ln,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&C.some(R=>R.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new oi(m,w),r===!0&&(c.format=Yn,c.type=Ji)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let R=0;R<C.length;R++){let O=C[R];O.setSize&&O.setSize(m,w),N&&O.needsDepthTexture===!0&&O.setDepthTexture&&O.setDepthTexture(c)}},this.begin=function(S,m){if(p||S.toneMapping===vn&&C.length===0)return!1;if(M=m,m!==null){let w=m.width,N=m.height;(a.width!==w||a.height!==N)&&this.setSize(w,N)}return T===!1&&S.setRenderTarget(a),d=S.toneMapping,S.toneMapping=vn,!0},this.hasRenderPass=function(){return T},this.end=function(S){S.toneMapping=d,p=!0;let m=performance.now(),w=(m-A)/1e3;A=m;let N=a,R=o;for(let O=0;O<C.length;O++){let W=C[O];W.enabled!==!1&&(W.render(S,R,N,w),W.needsSwap!==!1&&(N=R,R=R===o?l:o))}if(v!==S.outputColorSpace||y!==S.toneMapping){v=S.outputColorSpace,y=S.toneMapping,f.defines={},Ze.getTransfer(v)===nt&&(f.defines.SRGB_TRANSFER="");let O=Bg[y];O&&(f.defines[O]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(M),S.render(u,g),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var pd=new Ft,md=new oi(1,1),gd=new br(1),vd=new fr,_d=new Ka,xd=new yr,Yu=[],$u=[],Ju=new Float32Array(16),Zu=new Float32Array(9),Ku=new Float32Array(4);function Gs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Yu[s];if(r===void 0&&(r=new Float32Array(s),Yu[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function At(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ct(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function hl(i,e){let t=$u[e];t===void 0&&(t=new Int32Array(e),$u[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function zg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Vg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2fv(this.addr,e),Ct(t,e)}}function Gg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(At(t,e))return;i.uniform3fv(this.addr,e),Ct(t,e)}}function Hg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4fv(this.addr,e),Ct(t,e)}}function Wg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;Ku.set(n),i.uniformMatrix2fv(this.addr,!1,Ku),Ct(t,n)}}function Xg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;Zu.set(n),i.uniformMatrix3fv(this.addr,!1,Zu),Ct(t,n)}}function qg(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(At(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(At(t,n))return;Ju.set(n),i.uniformMatrix4fv(this.addr,!1,Ju),Ct(t,n)}}function Yg(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $g(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2iv(this.addr,e),Ct(t,e)}}function Jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3iv(this.addr,e),Ct(t,e)}}function Zg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4iv(this.addr,e),Ct(t,e)}}function Kg(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function jg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(At(t,e))return;i.uniform2uiv(this.addr,e),Ct(t,e)}}function Qg(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(At(t,e))return;i.uniform3uiv(this.addr,e),Ct(t,e)}}function e0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(At(t,e))return;i.uniform4uiv(this.addr,e),Ct(t,e)}}function ul(i){return i.version===0&&(i.compareFunction=Pc,i.needsUpdate=!0),i}function t0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=ul(md):r=pd,t.setTexture2D(e||r,s)}function n0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||_d,s)}function i0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=ul(gd):r=xd,t.setTextureCube(e||r,s)}function s0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||vd,s)}function r0(i){switch(i){case 5126:return zg;case 35664:return Vg;case 35665:return Gg;case 35666:return Hg;case 35674:return Wg;case 35675:return Xg;case 35676:return qg;case 5124:case 35670:return Yg;case 35667:case 35671:return $g;case 35668:case 35672:return Jg;case 35669:case 35673:return Zg;case 5125:return Kg;case 36294:return jg;case 36295:return Qg;case 36296:return e0;case 35678:case 36198:case 36298:case 36306:case 35682:return t0;case 35679:case 36299:case 36307:return n0;case 35680:case 36300:case 36308:case 36293:return i0;case 36289:case 36303:case 36311:case 36292:return s0}}function a0(i,e){i.uniform1fv(this.addr,e)}function o0(i,e){let t=Gs(e,this.size,2);i.uniform2fv(this.addr,t)}function l0(i,e){let t=Gs(e,this.size,3);i.uniform3fv(this.addr,t)}function c0(i,e){let t=Gs(e,this.size,4);i.uniform4fv(this.addr,t)}function h0(i,e){let t=Gs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function u0(i,e){let t=Gs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function d0(i,e){let t=Gs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function f0(i,e){i.uniform1iv(this.addr,e)}function p0(i,e){i.uniform2iv(this.addr,e)}function m0(i,e){i.uniform3iv(this.addr,e)}function g0(i,e){i.uniform4iv(this.addr,e)}function v0(i,e){i.uniform1uiv(this.addr,e)}function _0(i,e){i.uniform2uiv(this.addr,e)}function x0(i,e){i.uniform3uiv(this.addr,e)}function y0(i,e){i.uniform4uiv(this.addr,e)}function M0(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=ul(md):a=pd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function b0(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||_d,r[a])}function S0(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=ul(gd):a=xd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function w0(i,e,t){let n=this.cache,s=e.length,r=hl(t,s);At(n,r)||(i.uniform1iv(this.addr,r),Ct(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||vd,r[a])}function T0(i){switch(i){case 5126:return a0;case 35664:return o0;case 35665:return l0;case 35666:return c0;case 35674:return h0;case 35675:return u0;case 35676:return d0;case 5124:case 35670:return f0;case 35667:case 35671:return p0;case 35668:case 35672:return m0;case 35669:case 35673:return g0;case 5125:return v0;case 36294:return _0;case 36295:return x0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return b0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return w0}}var zc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=r0(t.type)}},Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=T0(t.type)}},Gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Oc=/(\w+)(\])?(\[|\.)?/g;function ju(i,e){i.seq.push(e),i.map[e.id]=e}function E0(i,e,t){let n=i.name,s=n.length;for(Oc.lastIndex=0;;){let r=Oc.exec(n),a=Oc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){ju(t,c===void 0?new zc(o,i,e):new Vc(o,i,e));break}else{let f=t.map[o];f===void 0&&(f=new Gc(o),ju(t,f)),t=f}}}var ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);E0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Qu(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var A0=37297,C0=0;function R0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var ed=new Oe;function I0(i){Ze._getMatrix(ed,Ze.workingColorSpace,i);let e=`mat3( ${ed.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(i)){case cr:return[e,"LinearTransferOETF"];case nt:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function td(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+R0(i.getShaderSource(e),o)}else return r}function P0(i,e){let t=I0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var L0={[fc]:"Linear",[pc]:"Reinhard",[mc]:"Cineon",[gc]:"ACESFilmic",[_c]:"AgX",[xc]:"Neutral",[vc]:"Custom"};function D0(i,e){let t=L0[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var al=new B;function N0(){Ze.getLuminanceCoefficients(al);let i=al.x.toFixed(4),e=al.y.toFixed(4),t=al.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function U0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function F0(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function O0(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function zr(i){return i!==""}function nd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function id(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var B0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(i){return i.replace(B0,k0)}function k0(i,e){let t=We[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Hc(t)}var z0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sd(i){return i.replace(z0,V0)}function V0(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rd(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var G0={[Rr]:"SHADOWMAP_TYPE_PCF",[Fs]:"SHADOWMAP_TYPE_VSM"};function H0(i){return G0[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var W0={[Ei]:"ENVMAP_MODE_REFRACTION"};function X0(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":W0[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var q0={[dc]:"ENVMAP_BLENDING_MULTIPLY",[Mu]:"ENVMAP_BLENDING_MIX",[bu]:"ENVMAP_BLENDING_ADD"};function Y0(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":q0[i.combine]||"ENVMAP_BLENDING_NONE"}function $0(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=H0(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=X0(t),f=Y0(t),u=U0(t),g=F0(r),v=s.createProgram(),y,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(y=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),y.length>0&&(y+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(zr).join(`
`),p.length>0&&(p+=`
`)):(y=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),p=[rd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+f:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vn?"#define TONE_MAPPING":"",t.toneMapping!==vn?We.tonemapping_pars_fragment:"",t.toneMapping!==vn?D0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,P0("linearToOutputTexel",t.outputColorSpace),N0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),a=Hc(a),a=nd(a,t),a=id(a,t),o=Hc(o),o=nd(o,t),o=id(o,t),a=sd(a),o=sd(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,p=["#define varying in",t.glslVersion===Br?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Br?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=d+y+a,C=d+p+o,T=Qu(s,s.VERTEX_SHADER,M),A=Qu(s,s.FRAGMENT_SHADER,C);s.attachShader(v,T),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function S(R){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(v)||"",W=s.getShaderInfoLog(T)||"",D=s.getShaderInfoLog(A)||"",V=O.trim(),X=W.trim(),j=D.trim(),H=!0,Q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(H=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,T,A);else{let q=td(s,T,"vertex"),ee=td(s,A,"fragment");Ie("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+q+`
`+ee)}else V!==""?Pe("WebGLProgram: Program Info Log:",V):(X===""||j==="")&&(Q=!1);Q&&(R.diagnostics={runnable:H,programLog:V,vertexShader:{log:X,prefix:y},fragmentShader:{log:j,prefix:p}})}s.deleteShader(T),s.deleteShader(A),m=new ks(s,v),w=O0(s,v)}let m;this.getUniforms=function(){return m===void 0&&S(this),m};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(v,A0)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=C0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=T,this.fragmentShader=A,this}var J0=0,Wc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xc(e),t.set(e,n)),n}},Xc=class{constructor(e){this.id=J0++,this.code=e,this.usedTimes=0}};function Z0(i){return i===Ai||i===Fr||i===Or}function K0(i,e,t,n,s,r){let a=new pr,o=new Wc,l=new Set,c=[],h=new Map,f=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(m){return l.add(m),m===0?"uv":`uv${m}`}function v(m,w,N,R,O,W){let D=R.fog,V=O.geometry,X=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?R.environment:null,j=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,H=e.get(m.envMap||X,j),Q=u[m.type],q=n.precision;m.precision!==null&&(q=n.getMaxPrecision(m.precision),q!==m.precision&&Pe("WebGLProgram.getParameters:",m.precision,"not supported, using",q,"instead."));let ee=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xe=ee!==void 0?ee.length:0,ye=0;V.morphAttributes.position!==void 0&&(ye=1),V.morphAttributes.normal!==void 0&&(ye=2),V.morphAttributes.color!==void 0&&(ye=3);let qe,Z,ge,be;if(Q){let pe=Jn[Q];qe=pe.vertexShader,Z=pe.fragmentShader}else{qe=m.vertexShader,Z=m.fragmentShader;let pe=o.getVertexShaderStage(m),He=o.getFragmentShaderStage(m);o.update(m,pe,He),ge=pe.id,be=He.id}let Re=i.getRenderTarget(),ve=i.state.buffers.depth.getReversed(),ke=O.isInstancedMesh===!0,Mt=O.isBatchedMesh===!0,Le=!!m.map,st=!!m.matcap,dt=!!H,$e=dt&&H.isPMREMTexture===!0,Pt=!!m.aoMap,_t=!!m.lightMap,ln=!!m.bumpMap&&m.wireframe===!1,ft=!!m.normalMap,Mn=!!m.displacementMap,Lt=!!m.emissiveMap,en=!!m.metalnessMap,cn=!!m.roughnessMap,hn=m.anisotropy>0,L=m.clearcoat>0,un=m.diffuseRoughness>0,pt=m.dispersion>0,mt=m.retroreflectivity>0,le=m.iridescence>0,wt=m.sheen>0,De=m.transmission>0,Be=hn&&!!m.anisotropyMap,b=L&&!!m.clearcoatMap,_=L&&!!m.clearcoatNormalMap,U=L&&!!m.clearcoatRoughnessMap,te=un&&!!m.diffuseRoughnessMap,K=le&&!!m.iridescenceMap,ae=le&&!!m.iridescenceThicknessMap,ce=wt&&!!m.sheenColorMap,$=wt&&!!m.sheenRoughnessMap,J=!!m.specularMap,oe=!!m.specularColorMap,Me=!!m.specularIntensityMap,E=De&&!!m.transmissionMap,Y=De&&!!m.thicknessMap,ne=!!m.gradientMap,re=!!m.alphaMap,de=m.alphaTest>0,fe=!!m.alphaHash,Ne=!!m.extensions,ie=vn;m.toneMapped&&(Re===null||Re.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Ge=$e?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,Ee={shaderID:Q,shaderType:m.type,shaderName:m.name,vertexShader:qe,fragmentShader:Z,defines:m.defines,customVertexShaderID:ge,customFragmentShaderID:be,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:q,batching:Mt,batchingColor:Mt&&O._colorsTexture!==null,instancing:ke,instancingColor:ke&&O.instanceColor!==null,instancingMorph:ke&&O.morphTexture!==null,outputColorSpace:Re===null?i.outputColorSpace:Re.isXRRenderTarget===!0?Re.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Le,matcap:st,envMap:dt,envMapMode:dt&&H.mapping,envMapPMREM:$e,envMapMaxLod:$e?Ge.length-1:null,envMapSize:$e?Ge[0].width:null,aoMap:Pt,lightMap:_t,bumpMap:ln,normalMap:ft,displacementMap:Mn,emissiveMap:Lt,normalMapObjectSpace:ft&&m.normalMapType===Tu,normalMapTangentSpace:ft&&m.normalMapType===nl,packedNormalMap:ft&&m.normalMapType===nl&&Z0(m.normalMap.format),metalnessMap:en,roughnessMap:cn,anisotropy:hn,anisotropyMap:Be,clearcoat:L,clearcoatMap:b,clearcoatNormalMap:_,clearcoatRoughnessMap:U,diffuseRoughness:un,diffuseRoughnessMap:te,dispersion:pt,retroreflection:mt,iridescence:le,iridescenceMap:K,iridescenceThicknessMap:ae,sheen:wt,sheenColorMap:ce,sheenRoughnessMap:$,specularMap:J,specularColorMap:oe,specularIntensityMap:Me,transmission:De,transmissionMap:E,thicknessMap:Y,gradientMap:ne,opaque:m.transparent===!1&&m.blending===Os&&m.alphaToCoverage===!1,alphaMap:re,alphaTest:de,alphaHash:fe,combine:m.combine,mapUv:Le&&g(m.map.channel),aoMapUv:Pt&&g(m.aoMap.channel),lightMapUv:_t&&g(m.lightMap.channel),bumpMapUv:ln&&g(m.bumpMap.channel),normalMapUv:ft&&g(m.normalMap.channel),displacementMapUv:Mn&&g(m.displacementMap.channel),emissiveMapUv:Lt&&g(m.emissiveMap.channel),metalnessMapUv:en&&g(m.metalnessMap.channel),roughnessMapUv:cn&&g(m.roughnessMap.channel),anisotropyMapUv:Be&&g(m.anisotropyMap.channel),clearcoatMapUv:b&&g(m.clearcoatMap.channel),clearcoatNormalMapUv:_&&g(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&g(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:te&&g(m.diffuseRoughnessMap.channel),iridescenceMapUv:K&&g(m.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&g(m.iridescenceThicknessMap.channel),sheenColorMapUv:ce&&g(m.sheenColorMap.channel),sheenRoughnessMapUv:$&&g(m.sheenRoughnessMap.channel),specularMapUv:J&&g(m.specularMap.channel),specularColorMapUv:oe&&g(m.specularColorMap.channel),specularIntensityMapUv:Me&&g(m.specularIntensityMap.channel),transmissionMapUv:E&&g(m.transmissionMap.channel),thicknessMapUv:Y&&g(m.thicknessMap.channel),alphaMapUv:re&&g(m.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ft||hn),vertexNormals:!!V.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!V.attributes.uv&&(Le||re),fog:!!D,useFog:m.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||V.attributes.normal===void 0&&ft===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ve,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:ye,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:m.dithering,shadowMapEnabled:i.shadowMap.enabled&&N.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Le&&m.map.isVideoTexture===!0&&Ze.getTransfer(m.map.colorSpace)===nt,decodeVideoTextureEmissive:Lt&&m.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(m.emissiveMap.colorSpace)===nt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===qn,flipSided:m.side===Ot,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:Ne&&m.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ne&&m.extensions.multiDraw===!0||Mt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return Ee.vertexUv1s=l.has(1),Ee.vertexUv2s=l.has(2),Ee.vertexUv3s=l.has(3),l.clear(),Ee}function y(m){let w=[];if(m.shaderID?w.push(m.shaderID):(w.push(m.customVertexShaderID),w.push(m.customFragmentShaderID)),m.defines!==void 0)for(let N in m.defines)w.push(N),w.push(m.defines[N]);return m.isRawShaderMaterial===!1&&(p(w,m),d(w,m)),w.push(m.customProgramCacheKey),w.join()}function p(m,w){m.push(w.precision),m.push(w.outputColorSpace),m.push(w.envMapMode),m.push(w.envMapPMREM),m.push(w.envMapMaxLod),m.push(w.envMapSize),m.push(w.mapUv),m.push(w.alphaMapUv),m.push(w.lightMapUv),m.push(w.aoMapUv),m.push(w.bumpMapUv),m.push(w.normalMapUv),m.push(w.displacementMapUv),m.push(w.emissiveMapUv),m.push(w.metalnessMapUv),m.push(w.roughnessMapUv),m.push(w.anisotropyMapUv),m.push(w.clearcoatMapUv),m.push(w.clearcoatNormalMapUv),m.push(w.clearcoatRoughnessMapUv),m.push(w.diffuseRoughnessMapUv),m.push(w.iridescenceMapUv),m.push(w.iridescenceThicknessMapUv),m.push(w.sheenColorMapUv),m.push(w.sheenRoughnessMapUv),m.push(w.specularMapUv),m.push(w.specularColorMapUv),m.push(w.specularIntensityMapUv),m.push(w.transmissionMapUv),m.push(w.thicknessMapUv),m.push(w.combine),m.push(w.fogExp2),m.push(w.sizeAttenuation),m.push(w.morphTargetsCount),m.push(w.numSunLights),m.push(w.numDirLights),m.push(w.numPointLights),m.push(w.numSpotLights),m.push(w.numSpotLightMaps),m.push(w.numHemiLights),m.push(w.numRectAreaLights),m.push(w.numSunLightShadows),m.push(w.numDirLightShadows),m.push(w.numPointLightShadows),m.push(w.numSpotLightShadows),m.push(w.numSpotLightShadowsWithMaps),m.push(w.numLightProbeGrids),m.push(w.shadowMapType),m.push(w.toneMapping),m.push(w.numClippingPlanes),m.push(w.numClipIntersection),m.push(w.depthPacking)}function d(m,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),m.push(a.mask)}function M(m){let w=u[m.type],N;if(w){let R=Jn[w];N=zu.clone(R.uniforms)}else N=m.uniforms;return N}function C(m,w){let N=h.get(w);return N!==void 0?++N.usedTimes:(N=new $0(i,w,m,s),c.push(N),h.set(w,N)),N}function T(m){if(--m.usedTimes===0){let w=c.indexOf(m);c[w]=c[c.length-1],c.pop(),h.delete(m.cacheKey),m.destroy()}}function A(m){o.remove(m)}function S(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:M,acquireProgram:C,releaseProgram:T,releaseShaderCache:A,programs:c,dispose:S}}function j0(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Q0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ad(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function od(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let g=0;return u.isInstancedMesh&&(g+=2),u.isSkinnedMesh&&(g+=1),g}function o(u,g,v,y,p,d){let M=i[e];return M===void 0?(M={id:u.id,object:u,geometry:g,material:v,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:p,group:d},i[e]=M):(M.id=u.id,M.object=u,M.geometry=g,M.material=v,M.materialVariant=a(u),M.groupOrder=y,M.renderOrder=u.renderOrder,M.z=p,M.group=d),e++,M}function l(u,g,v,y,p,d,M){M.reversedDepth===!0&&(p=-p);let C=o(u,g,v,y,p,d);v.transmission>0?n.push(C):v.transparent===!0?s.push(C):t.push(C)}function c(u,g,v,y,p,d){let M=o(u,g,v,y,p,d);v.transmission>0?n.unshift(M):v.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,g){t.length>1&&t.sort(u||Q0),n.length>1&&n.sort(g||ad),s.length>1&&s.sort(g||ad)}function f(){for(let u=e,g=i.length;u<g;u++){let v=i[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function ev(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new od,i.set(n,[a])):s>=r.length?(a=new od,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function tv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new B,color:new Ye};break;case"SpotLight":t={position:new B,direction:new B,color:new Ye,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new B,color:new Ye,distance:0,decay:0};break;case"HemisphereLight":t={direction:new B,skyColor:new Ye,groundColor:new Ye};break;case"RectAreaLight":t={color:new Ye,position:new B,halfWidth:new B,halfHeight:new B};break}return i[e.id]=t,t}}}function nv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var iv=0;function sv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function rv(i){let e=new tv,t=nv(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new B,r=new at,a=new at;function o(c){let h=0,f=0,u=0,g=0,v=0,y=0,p=0,d=0,M=0,C=0,T=0,A=0,S=0,m=0,w=0,N=0;c.sort(sv);for(let O=0,W=c.length;O<W;O++){let D=c[O],V=D.color,X=D.intensity,j=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ai?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*X,f+=V.g*X,u+=V.b*X;else if(D.isSunLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[v]=ee,n.sunShadowMap[v]=H;let xe=q.getViewportCount();for(let ye=0;ye<xe;ye++)n.sunShadowMatrix[y+ye]=q.getMatrix(ye),n.sunShadowCascade[y+ye]=q._cascadeData[ye];y+=xe,v++}n.sun[g]=Q,g++}else if(D.isDirectionalLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.directionalShadow[p]=ee,n.directionalShadowMap[p]=H,n.directionalShadowMatrix[p]=D.shadow.matrix,A++}n.directional[p]=Q,p++}else if(D.isSpotLight){let Q=e.get(D);Q.position.setFromMatrixPosition(D.matrixWorld),Q.color.copy(V).multiplyScalar(X),Q.distance=j,Q.coneCos=Math.cos(D.angle),Q.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),Q.decay=D.decay,n.spot[M]=Q;let q=D.shadow;if(D.map&&(n.spotLightMap[w]=D.map,w++,q.updateMatrices(D),D.castShadow&&N++),n.spotLightMatrix[M]=q.matrix,D.castShadow){let ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,n.spotShadow[M]=ee,n.spotShadowMap[M]=H,m++}M++}else if(D.isRectAreaLight){let Q=e.get(D);Q.color.copy(V).multiplyScalar(X),Q.halfWidth.set(D.width*.5,0,0),Q.halfHeight.set(0,D.height*.5,0),n.rectArea[C]=Q,C++}else if(D.isPointLight){let Q=e.get(D);if(Q.color.copy(D.color).multiplyScalar(D.intensity),Q.distance=D.distance,Q.decay=D.decay,D.castShadow){let q=D.shadow,ee=t.get(D);ee.shadowIntensity=q.intensity,ee.shadowBias=q.bias,ee.shadowNormalBias=q.normalBias,ee.shadowRadius=q.radius,ee.shadowMapSize=q.mapSize,ee.shadowCameraNear=q.camera.near,ee.shadowCameraFar=q.camera.far,n.pointShadow[d]=ee,n.pointShadowMap[d]=H,n.pointShadowMatrix[d]=D.shadow.matrix,S++}n.point[d]=Q,d++}else if(D.isHemisphereLight){let Q=e.get(D);Q.skyColor.copy(D.color).multiplyScalar(X),Q.groundColor.copy(D.groundColor).multiplyScalar(X),n.hemi[T]=Q,T++}}C>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=me.LTC_FLOAT_1,n.rectAreaLTC2=me.LTC_FLOAT_2):(n.rectAreaLTC1=me.LTC_HALF_1,n.rectAreaLTC2=me.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=f,n.ambient[2]=u;let R=n.hash;(R.sunLength!==g||R.directionalLength!==p||R.pointLength!==d||R.spotLength!==M||R.rectAreaLength!==C||R.hemiLength!==T||R.numSunShadows!==v||R.numDirectionalShadows!==A||R.numPointShadows!==S||R.numSpotShadows!==m||R.numSpotMaps!==w)&&(n.sun.length=g,n.directional.length=p,n.spot.length=M,n.rectArea.length=C,n.point.length=d,n.hemi.length=T,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=y,n.sunShadowCascade.length=y,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=m,n.spotShadowMap.length=m,n.spotLightMatrix.length=m+w-N,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=N,R.sunLength=g,R.directionalLength=p,R.pointLength=d,R.spotLength=M,R.rectAreaLength=C,R.hemiLength=T,R.numSunShadows=v,R.numDirectionalShadows=A,R.numPointShadows=S,R.numSpotShadows=m,R.numSpotMaps=w,n.version=iv++)}function l(c,h){let f=0,u=0,g=0,v=0,y=0,p=0,d=h.matrixWorldInverse;for(let M=0,C=c.length;M<C;M++){let T=c[M];if(T.isSunLight){let A=n.sun[f];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(d),f++}else if(T.isDirectionalLight){let A=n.directional[u];A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),u++}else if(T.isSpotLight){let A=n.spot[v];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),v++}else if(T.isRectAreaLight){let A=n.rectArea[y];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(d),a.identity(),r.copy(T.matrixWorld),r.premultiply(d),a.extractRotation(r),A.halfWidth.set(T.width*.5,0,0),A.halfHeight.set(0,T.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(T.isPointLight){let A=n.point[g];A.position.setFromMatrixPosition(T.matrixWorld),A.position.applyMatrix4(d),g++}else if(T.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(T.matrixWorld),A.direction.transformDirection(d),p++}}}return{setup:o,setupView:l,state:n}}function ld(i){let e=new rv(i),t=[],n=[],s=[];function r(f){h.camera=f,t.length=0,n.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):t.push(f)}function o(f){n.push(f)}function l(){e.setup(t),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){e.setupView(t,f)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function av(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new ld(i),e.set(s,[o])):r>=a.length?(o=new ld(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var ov=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cv=[new B(1,0,0),new B(-1,0,0),new B(0,1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1)],hv=[new B(0,-1,0),new B(0,-1,0),new B(0,0,1),new B(0,0,-1),new B(0,-1,0),new B(0,-1,0)],cd=new at,kr=new B,Bc=new B;function uv(i,e,t){let n=new Wi,s=new ze,r=new ze,a=new ot,o=new ro,l=new ao,c={},h=t.maxTextureSize,f={[Ti]:Ot,[Ot]:Ti,[qn]:qn},u=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:ov,fragmentShader:lv}),g=u.clone();g.defines.HORIZONTAL_PASS=1;let v=new Wt;v.setAttribute("position",new yt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new Et(v,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rr;let d=this.type;this.render=function(S,m,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===nu&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Rr);let N=i.getRenderTarget(),R=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Xi),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let D=d!==this.type;D&&m.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(X=>X.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,X=S.length;V<X;V++){let j=S[V],H=j.shadow;if(H===void 0){Pe("WebGLShadowMap:",j,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y));let q=i.state.buffers.depth.getReversed();if(H.camera._reversedDepth=q,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Fs){if(j.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new sn(s.x,s.y,{format:Ai,type:Ln,minFilter:Ut,magFilter:Ut,generateMipmaps:!1}),H.map.texture.name=j.name+".shadowMap",H.map.depthTexture=new oi(s.x,s.y,jt),H.map.depthTexture.name=j.name+".shadowMapDepth",H.map.depthTexture.format=Vn,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=gt,H.map.depthTexture.magFilter=gt}else j.isPointLight?(H.map=new Vr(s.x),H.map.depthTexture=new br(s.x,Pn)):(H.map=new sn(s.x,s.y),H.map.depthTexture=new oi(s.x,s.y,Pn)),H.map.depthTexture.name=j.name+".shadowMap",H.map.depthTexture.format=Vn,this.type===Rr?(H.map.depthTexture.compareFunction=q?Ic:Rc,H.map.depthTexture.minFilter=Ut,H.map.depthTexture.magFilter=Ut):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=gt,H.map.depthTexture.magFilter=gt);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let ee=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();j.isPointLight!==!0&&H.updateMatrices(j,w);let xe=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:w.layers;for(let ye=0;ye<ee;ye++){let qe=H.getCamera(ye);if(j.isPointLight){let Z=H.camera,ge=H.matrix,be=j.distance||Z.far;be!==Z.far&&(Z.far=be,Z.updateProjectionMatrix()),kr.setFromMatrixPosition(j.matrixWorld),Z.position.copy(kr),Bc.copy(Z.position),Bc.add(cv[ye]),Z.up.copy(hv[ye]),Z.lookAt(Bc),Z.updateMatrixWorld(),ge.makeTranslation(-kr.x,-kr.y,-kr.z),cd.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H._frustum.setFromProjectionMatrix(cd,Z.coordinateSystem,Z.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)i.setRenderTarget(H.map,ye),i.clear();else{ye===0&&(i.setRenderTarget(H.map),i.clear());let Z=H.getViewport(ye);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),W.viewport(a)}n=H.getFrustum(ye),T(m,w,qe,j,xe,this.type)}H.isPointLightShadow!==!0&&this.type===Fs&&M(H,w),H.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(N,R,O)};function M(S,m){let w=e.update(y);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,g.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,g.needsUpdate=!0),S.mapPass===null?S.mapPass=new sn(s.x,s.y,{format:Ai,type:Ln}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(m,null,w,u,y,null),g.uniforms.shadow_pass.value=S.mapPass.texture,g.uniforms.resolution.value.set(S.map.width,S.map.height),g.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(m,null,w,g,y,null)}function C(S,m,w,N){let R=null,O=w.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(O!==void 0)R=O;else if(R=w.isPointLight===!0?l:o,i.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){let W=R.uuid,D=m.uuid,V=c[W];V===void 0&&(V={},c[W]=V);let X=V[D];X===void 0&&(X=R.clone(),V[D]=X,m.addEventListener("dispose",A)),R=X}if(R.visible=m.visible,R.wireframe=m.wireframe,N===Fs?R.side=m.shadowSide!==null?m.shadowSide:m.side:R.side=m.shadowSide!==null?m.shadowSide:f[m.side],R.alphaMap=m.alphaMap,R.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,R.map=m.map,R.clipShadows=m.clipShadows,R.clippingPlanes=m.clippingPlanes,R.clipIntersection=m.clipIntersection,R.displacementMap=m.displacementMap,R.displacementScale=m.displacementScale,R.displacementBias=m.displacementBias,R.wireframeLinewidth=m.wireframeLinewidth,R.linewidth=m.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let W=i.properties.get(R);W.light=w}return R}function T(S,m,w,N,R,O){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&O===Fs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,S.matrixWorld);let V=e.update(S),X=S.material;if(Array.isArray(X)){let j=V.groups;for(let H=0,Q=j.length;H<Q;H++){let q=j[H],ee=X[q.materialIndex];if(ee&&ee.visible){let xe=C(S,ee,N,O);S.onBeforeShadow(i,S,m,w,V,xe,q),i.renderBufferDirect(w,null,V,xe,S,q),S.onAfterShadow(i,S,m,w,V,xe,q)}}}else if(X.visible){let j=C(S,X,N,O);S.onBeforeShadow(i,S,m,w,V,j,null),i.renderBufferDirect(w,null,V,j,S,null),S.onAfterShadow(i,S,m,w,V,j,null)}}let D=S.children;for(let V=0,X=D.length;V<X;V++)T(D[V],m,w,N,R,O)}function A(S){S.target.removeEventListener("dispose",A);for(let w in c){let N=c[w],R=S.target.uuid;R in N&&(N[R].dispose(),delete N[R])}}}function dv(i,e){function t(){let E=!1,Y=new ot,ne=null,re=new ot(0,0,0,0);return{setMask:function(de){ne!==de&&!E&&(i.colorMask(de,de,de,de),ne=de)},setLocked:function(de){E=de},setClear:function(de,fe,Ne,ie,Ge){Ge===!0&&(de*=ie,fe*=ie,Ne*=ie),Y.set(de,fe,Ne,ie),re.equals(Y)===!1&&(i.clearColor(de,fe,Ne,ie),re.copy(Y))},reset:function(){E=!1,ne=null,re.set(-1,0,0,0)}}}function n(){let E=!1,Y=!1,ne=null,re=null,de=null;return{setReversed:function(fe){if(Y!==fe){let Ne=e.get("EXT_clip_control");fe?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),Y=fe;let ie=de;de=null,this.setClear(ie)}},getReversed:function(){return Y},setTest:function(fe){fe?ve(i.DEPTH_TEST):ke(i.DEPTH_TEST)},setMask:function(fe){ne!==fe&&!E&&(i.depthMask(fe),ne=fe)},setFunc:function(fe){if(Y&&(fe=Uu[fe]),re!==fe){switch(fe){case Ba:i.depthFunc(i.NEVER);break;case ka:i.depthFunc(i.ALWAYS);break;case za:i.depthFunc(i.LESS);break;case As:i.depthFunc(i.LEQUAL);break;case Va:i.depthFunc(i.EQUAL);break;case Ga:i.depthFunc(i.GEQUAL);break;case Ha:i.depthFunc(i.GREATER);break;case Wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}re=fe}},setLocked:function(fe){E=fe},setClear:function(fe){de!==fe&&(de=fe,Y&&(fe=1-fe),i.clearDepth(fe))},reset:function(){E=!1,ne=null,re=null,de=null,Y=!1}}}function s(){let E=!1,Y=null,ne=null,re=null,de=null,fe=null,Ne=null,ie=null,Ge=null;return{setTest:function(Ee){E||(Ee?ve(i.STENCIL_TEST):ke(i.STENCIL_TEST))},setMask:function(Ee){Y!==Ee&&!E&&(i.stencilMask(Ee),Y=Ee)},setFunc:function(Ee,pe,He){(ne!==Ee||re!==pe||de!==He)&&(i.stencilFunc(Ee,pe,He),ne=Ee,re=pe,de=He)},setOp:function(Ee,pe,He){(fe!==Ee||Ne!==pe||ie!==He)&&(i.stencilOp(Ee,pe,He),fe=Ee,Ne=pe,ie=He)},setLocked:function(Ee){E=Ee},setClear:function(Ee){Ge!==Ee&&(i.clearStencil(Ee),Ge=Ee)},reset:function(){E=!1,Y=null,ne=null,re=null,de=null,fe=null,Ne=null,ie=null,Ge=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},f={},u={},g=new WeakMap,v=[],y=null,p=!1,d=null,M=null,C=null,T=null,A=null,S=null,m=null,w=new Ye(0,0,0),N=0,R=!1,O=null,W=null,D=null,V=null,X=null,j=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,Q=0,q=i.getParameter(i.VERSION);q.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(q)[1]),H=Q>=1):q.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),H=Q>=2);let ee=null,xe={},ye=i.getParameter(i.SCISSOR_BOX),qe=i.getParameter(i.VIEWPORT),Z=new ot().fromArray(ye),ge=new ot().fromArray(qe);function be(E,Y,ne,re){let de=new Uint8Array(4),fe=i.createTexture();i.bindTexture(E,fe),i.texParameteri(E,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(E,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ne=0;Ne<ne;Ne++)E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY?i.texImage3D(Y,0,i.RGBA,1,1,re,0,i.RGBA,i.UNSIGNED_BYTE,de):i.texImage2D(Y+Ne,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,de);return fe}let Re={};Re[i.TEXTURE_2D]=be(i.TEXTURE_2D,i.TEXTURE_2D,1),Re[i.TEXTURE_CUBE_MAP]=be(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Re[i.TEXTURE_2D_ARRAY]=be(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Re[i.TEXTURE_3D]=be(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(i.DEPTH_TEST),a.setFunc(As),ft(!1),Mn(oc),ve(i.CULL_FACE),_t(Xi);function ve(E){h[E]!==!0&&(i.enable(E),h[E]=!0)}function ke(E){h[E]!==!1&&(i.disable(E),h[E]=!1)}function Mt(E,Y){return E===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Y&&u[i.READ_FRAMEBUFFER]===Y?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Y),u[i.DRAW_FRAMEBUFFER]=Y,u[i.READ_FRAMEBUFFER]=Y,!0):u[E]===Y?!1:(i.bindFramebuffer(E,Y),u[E]=Y,!0)}function Le(E){return E===i.FRAMEBUFFER&&(E=i.DRAW_FRAMEBUFFER),u[E]||null}function st(E,Y){let ne=v,re=!1;if(E){ne=g.get(Y),ne===void 0&&(ne=[],g.set(Y,ne));let de=E.textures;if(ne.length!==de.length||ne[0]!==i.COLOR_ATTACHMENT0){for(let fe=0,Ne=de.length;fe<Ne;fe++)ne[fe]=i.COLOR_ATTACHMENT0+fe;ne.length=de.length,re=!0}}else ne[0]!==i.BACK&&(ne[0]=i.BACK,re=!0);re&&i.drawBuffers(ne)}function dt(E){return y!==E?(i.useProgram(E),y=E,!0):!1}let $e={[qi]:i.FUNC_ADD,[su]:i.FUNC_SUBTRACT,[ru]:i.FUNC_REVERSE_SUBTRACT};$e[au]=i.MIN,$e[ou]=i.MAX;let Pt={[lu]:i.ZERO,[cu]:i.ONE,[hu]:i.SRC_COLOR,[hc]:i.SRC_ALPHA,[gu]:i.SRC_ALPHA_SATURATE,[pu]:i.DST_COLOR,[du]:i.DST_ALPHA,[uu]:i.ONE_MINUS_SRC_COLOR,[uc]:i.ONE_MINUS_SRC_ALPHA,[mu]:i.ONE_MINUS_DST_COLOR,[fu]:i.ONE_MINUS_DST_ALPHA,[vu]:i.CONSTANT_COLOR,[_u]:i.ONE_MINUS_CONSTANT_COLOR,[xu]:i.CONSTANT_ALPHA,[yu]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(E,Y,ne,re,de,fe,Ne,ie,Ge,Ee){if(E===Xi){p===!0&&(ke(i.BLEND),p=!1);return}if(p===!1&&(ve(i.BLEND),p=!0),E!==iu){if(E!==d||Ee!==R){if((M!==qi||A!==qi)&&(i.blendEquation(i.FUNC_ADD),M=qi,A=qi),Ee)switch(E){case Os:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ir:i.blendFunc(i.ONE,i.ONE);break;case lc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case cc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ie("WebGLState: Invalid blending: ",E);break}else switch(E){case Os:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ir:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case lc:Ie("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case cc:Ie("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ie("WebGLState: Invalid blending: ",E);break}C=null,T=null,S=null,m=null,w.set(0,0,0),N=0,d=E,R=Ee}return}de=de||Y,fe=fe||ne,Ne=Ne||re,(Y!==M||de!==A)&&(i.blendEquationSeparate($e[Y],$e[de]),M=Y,A=de),(ne!==C||re!==T||fe!==S||Ne!==m)&&(i.blendFuncSeparate(Pt[ne],Pt[re],Pt[fe],Pt[Ne]),C=ne,T=re,S=fe,m=Ne),(ie.equals(w)===!1||Ge!==N)&&(i.blendColor(ie.r,ie.g,ie.b,Ge),w.copy(ie),N=Ge),d=E,R=!1}function ln(E,Y){E.side===qn?ke(i.CULL_FACE):ve(i.CULL_FACE);let ne=E.side===Ot;Y&&(ne=!ne),ft(ne),E.blending===Os&&E.transparent===!1?_t(Xi):_t(E.blending,E.blendEquation,E.blendSrc,E.blendDst,E.blendEquationAlpha,E.blendSrcAlpha,E.blendDstAlpha,E.blendColor,E.blendAlpha,E.premultipliedAlpha),a.setFunc(E.depthFunc),a.setTest(E.depthTest),a.setMask(E.depthWrite),r.setMask(E.colorWrite);let re=E.stencilWrite;o.setTest(re),re&&(o.setMask(E.stencilWriteMask),o.setFunc(E.stencilFunc,E.stencilRef,E.stencilFuncMask),o.setOp(E.stencilFail,E.stencilZFail,E.stencilZPass)),en(E.polygonOffset,E.polygonOffsetFactor,E.polygonOffsetUnits),E.alphaToCoverage===!0?ve(i.SAMPLE_ALPHA_TO_COVERAGE):ke(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(E){O!==E&&(E?i.frontFace(i.CW):i.frontFace(i.CCW),O=E)}function Mn(E){E!==eu?(ve(i.CULL_FACE),E!==W&&(E===oc?i.cullFace(i.BACK):E===tu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ke(i.CULL_FACE),W=E}function Lt(E){E!==D&&(H&&i.lineWidth(E),D=E)}function en(E,Y,ne){E?(ve(i.POLYGON_OFFSET_FILL),(V!==Y||X!==ne)&&(V=Y,X=ne,a.getReversed()&&(Y=-Y,ne=-ne),i.polygonOffset(Y,ne))):ke(i.POLYGON_OFFSET_FILL)}function cn(E){E?ve(i.SCISSOR_TEST):ke(i.SCISSOR_TEST)}function hn(E){E===void 0&&(E=i.TEXTURE0+j-1),ee!==E&&(i.activeTexture(E),ee=E)}function L(E,Y,ne){ne===void 0&&(ee===null?ne=i.TEXTURE0+j-1:ne=ee);let re=xe[ne];re===void 0&&(re={type:void 0,texture:void 0},xe[ne]=re),(re.type!==E||re.texture!==Y)&&(ee!==ne&&(i.activeTexture(ne),ee=ne),i.bindTexture(E,Y||Re[E]),re.type=E,re.texture=Y)}function un(){let E=xe[ee];E!==void 0&&E.type!==void 0&&(i.bindTexture(E.type,null),E.type=void 0,E.texture=void 0)}function pt(){try{i.compressedTexImage2D(...arguments)}catch(E){Ie("WebGLState:",E)}}function mt(){try{i.compressedTexImage3D(...arguments)}catch(E){Ie("WebGLState:",E)}}function le(){try{i.texSubImage2D(...arguments)}catch(E){Ie("WebGLState:",E)}}function wt(){try{i.texSubImage3D(...arguments)}catch(E){Ie("WebGLState:",E)}}function De(){try{i.compressedTexSubImage2D(...arguments)}catch(E){Ie("WebGLState:",E)}}function Be(){try{i.compressedTexSubImage3D(...arguments)}catch(E){Ie("WebGLState:",E)}}function b(){try{i.texStorage2D(...arguments)}catch(E){Ie("WebGLState:",E)}}function _(){try{i.texStorage3D(...arguments)}catch(E){Ie("WebGLState:",E)}}function U(){try{i.texImage2D(...arguments)}catch(E){Ie("WebGLState:",E)}}function te(){try{i.texImage3D(...arguments)}catch(E){Ie("WebGLState:",E)}}function K(E){return f[E]!==void 0?f[E]:i.getParameter(E)}function ae(E,Y){f[E]!==Y&&(i.pixelStorei(E,Y),f[E]=Y)}function ce(E){Z.equals(E)===!1&&(i.scissor(E.x,E.y,E.z,E.w),Z.copy(E))}function $(E){ge.equals(E)===!1&&(i.viewport(E.x,E.y,E.z,E.w),ge.copy(E))}function J(E,Y){let ne=c.get(Y);ne===void 0&&(ne=new WeakMap,c.set(Y,ne));let re=ne.get(E);re===void 0&&(re=i.getUniformBlockIndex(Y,E.name),i.uniformBlockBinding(Y,re,re),ne.set(E,re))}function oe(E,Y,ne){let de=c.get(Y).get(E);l[de]!==ne&&(i.bindBufferBase(i.UNIFORM_BUFFER,de,ne),l[de]=ne)}function Me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},f={},ee=null,xe={},u={},l={},g=new WeakMap,v=[],y=null,p=!1,d=null,M=null,C=null,T=null,A=null,S=null,m=null,w=new Ye(0,0,0),N=0,R=!1,O=null,W=null,D=null,V=null,X=null,Z.set(0,0,i.canvas.width,i.canvas.height),ge.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ve,disable:ke,bindFramebuffer:Mt,getBoundFramebuffer:Le,drawBuffers:st,useProgram:dt,setBlending:_t,setMaterial:ln,setFlipSided:ft,setCullFace:Mn,setLineWidth:Lt,setPolygonOffset:en,setScissorTest:cn,activeTexture:hn,bindTexture:L,unbindTexture:un,compressedTexImage2D:pt,compressedTexImage3D:mt,texImage2D:U,texImage3D:te,pixelStorei:ae,getParameter:K,updateUBOMapping:J,uniformBlockBinding:oe,texStorage2D:b,texStorage3D:_,texSubImage2D:le,texSubImage3D:wt,compressedTexSubImage2D:De,compressedTexSubImage3D:Be,scissor:ce,viewport:$,reset:Me}}function fv(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ze,h=new WeakMap,f=new Set,u,g=new WeakMap,v=new Set,y=new FinalizationRegistry(b=>v.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(b,_){return p?new OffscreenCanvas(b,_):ur("canvas")}function M(b,_,U){let te=1,K=Be(b);if((K.width>U||K.height>U)&&(te=U/Math.max(K.width,K.height)),te<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ae=Math.floor(te*K.width),ce=Math.floor(te*K.height);u===void 0&&(u=d(ae,ce));let $=_?d(ae,ce):u;return $.width=ae,$.height=ce,$.getContext("2d").drawImage(b,0,0,ae,ce),Pe("WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+ae+"x"+ce+")."),$}else return"data"in b&&Pe("WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),b;return b}function C(b){return b.type===jt&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function T(b){i.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?i.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(b,_,U,te,K,ae=!1){if(b!==null){if(i[b]!==void 0)return i[b];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let ce;te&&(ce=e.get("EXT_texture_norm16"),ce||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=_;if(_===i.RED&&(U===i.FLOAT&&($=i.R32F),U===i.HALF_FLOAT&&($=i.R16F),U===i.UNSIGNED_BYTE&&($=i.R8),U===i.UNSIGNED_SHORT&&ce&&($=ce.R16_EXT),U===i.SHORT&&ce&&($=ce.R16_SNORM_EXT)),_===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&($=i.R8UI),U===i.UNSIGNED_SHORT&&($=i.R16UI),U===i.UNSIGNED_INT&&($=i.R32UI),U===i.BYTE&&($=i.R8I),U===i.SHORT&&($=i.R16I),U===i.INT&&($=i.R32I)),_===i.RG&&(U===i.FLOAT&&($=i.RG32F),U===i.HALF_FLOAT&&($=i.RG16F),U===i.UNSIGNED_BYTE&&($=i.RG8),U===i.UNSIGNED_SHORT&&ce&&($=ce.RG16_EXT),U===i.SHORT&&ce&&($=ce.RG16_SNORM_EXT)),_===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&($=i.RG8UI),U===i.UNSIGNED_SHORT&&($=i.RG16UI),U===i.UNSIGNED_INT&&($=i.RG32UI),U===i.BYTE&&($=i.RG8I),U===i.SHORT&&($=i.RG16I),U===i.INT&&($=i.RG32I)),_===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&($=i.RGB8UI),U===i.UNSIGNED_SHORT&&($=i.RGB16UI),U===i.UNSIGNED_INT&&($=i.RGB32UI),U===i.BYTE&&($=i.RGB8I),U===i.SHORT&&($=i.RGB16I),U===i.INT&&($=i.RGB32I)),_===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&($=i.RGBA8UI),U===i.UNSIGNED_SHORT&&($=i.RGBA16UI),U===i.UNSIGNED_INT&&($=i.RGBA32UI),U===i.BYTE&&($=i.RGBA8I),U===i.SHORT&&($=i.RGBA16I),U===i.INT&&($=i.RGBA32I)),_===i.RGB&&(U===i.UNSIGNED_SHORT&&ce&&($=ce.RGB16_EXT),U===i.SHORT&&ce&&($=ce.RGB16_SNORM_EXT),U===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),U===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),_===i.RGBA){let J=ae?cr:Ze.getTransfer(K);U===i.FLOAT&&($=i.RGBA32F),U===i.HALF_FLOAT&&($=i.RGBA16F),U===i.UNSIGNED_BYTE&&($=J===nt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT&&ce&&($=ce.RGBA16_EXT),U===i.SHORT&&ce&&($=ce.RGBA16_SNORM_EXT),U===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&e.get("EXT_color_buffer_float"),$}function m(b,_){let U;return b?_===null||_===Pn||_===Ji?U=i.DEPTH24_STENCIL8:_===jt?U=i.DEPTH32F_STENCIL8:_===Bs&&(U=i.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Pn||_===Ji?U=i.DEPTH_COMPONENT24:_===jt?U=i.DEPTH_COMPONENT32F:_===Bs&&(U=i.DEPTH_COMPONENT16),U}function w(b,_){return C(b)===!0||b.isFramebufferTexture&&b.minFilter!==gt&&b.minFilter!==Ut?Math.log2(Math.max(_.width,_.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?_.mipmaps.length:1}function N(b){let _=new WeakRef(b);n.get(b).__ref=_,v.add(_),y.register(b,_,_)}function R(b){let _=n.get(b).__ref;_!==void 0&&(v.delete(_),y.unregister(_))}function O(b){D(b.target)}function W(b){V(b.target)}function D(b){b.removeEventListener("dispose",O),R(b),j(b),b.isVideoTexture&&h.delete(b),b.isHTMLTexture&&f.delete(b)}function V(b){b.removeEventListener("dispose",W),R(b),Q(b)}function X(){for(let b of v){let _=b.deref();_!==void 0&&(_.isRenderTarget===!0?V(_):D(_))}v.clear(),f.clear()}function j(b){let _=n.get(b);if(_.__webglInit===void 0)return;let U=b.source,te=g.get(U);if(te){let K=te[_.__cacheKey];K.usedTimes--,K.usedTimes===0&&H(b),Object.keys(te).length===0&&g.delete(U)}n.remove(b)}function H(b){let _=n.get(b);i.deleteTexture(_.__webglTexture);let U=b.source,te=g.get(U);delete te[_.__cacheKey],a.memory.textures--}function Q(b){let _=n.get(b);_.__depthDisposeCallback&&_.__depthDisposeCallback();let U=b.depthTexture;if(U&&U.renderTarget===b&&D(U),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(_.__webglFramebuffer[K]))for(let ae=0;ae<_.__webglFramebuffer[K].length;ae++)i.deleteFramebuffer(_.__webglFramebuffer[K][ae]);else i.deleteFramebuffer(_.__webglFramebuffer[K]);_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer[K])}else{if(Array.isArray(_.__webglFramebuffer))for(let K=0;K<_.__webglFramebuffer.length;K++)i.deleteFramebuffer(_.__webglFramebuffer[K]);else i.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&i.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&i.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let K=0;K<_.__webglColorRenderbuffer.length;K++)_.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(_.__webglColorRenderbuffer[K]);_.__webglDepthRenderbuffer&&i.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let te=b.textures;for(let K=0,ae=te.length;K<ae;K++){let ce=n.get(te[K]);ce.__webglTexture&&(i.deleteTexture(ce.__webglTexture),a.memory.textures--),n.remove(te[K])}n.remove(b)}let q=0;function ee(){q=0}function xe(){return q}function ye(b){q=b}function qe(){let b=q;return b>=s.maxTextures&&Pe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,b}function Z(b){let _=[];return _.push(b.wrapS),_.push(b.wrapT),_.push(b.wrapR||0),_.push(b.magFilter),_.push(b.minFilter),_.push(b.anisotropy),_.push(b.internalFormat),_.push(b.format),_.push(b.type),_.push(b.generateMipmaps),_.push(b.mipmapsAutoUpdate),_.push(b.premultiplyAlpha),_.push(b.flipY),_.push(b.unpackAlignment),_.push(b.colorSpace),_.join()}function ge(b,_){let U=n.get(b);if(b.isVideoTexture&&wt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&U.__version!==b.version){let te=b.image;if(te===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(te.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(U,b,_);return}}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+_)}function be(b,_){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){_t(U,b,_);return}else b.isExternalTexture&&(U.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+_)}function Re(b,_){let U=n.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&U.__version!==b.version){_t(U,b,_);return}t.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+_)}function ve(b,_){let U=n.get(b);if(b.version>0&&U.__version!==b.version){ln(U,b,_);return}t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+_)}let ke={[Xa]:i.REPEAT,[fn]:i.CLAMP_TO_EDGE,[qa]:i.MIRRORED_REPEAT},Mt={[gt]:i.NEAREST,[xo]:i.NEAREST_MIPMAP_NEAREST,[Mc]:i.NEAREST_MIPMAP_LINEAR,[Ut]:i.LINEAR,[Su]:i.LINEAR_MIPMAP_NEAREST,[$i]:i.LINEAR_MIPMAP_LINEAR},Le={[Au]:i.NEVER,[Pc]:i.ALWAYS,[Cu]:i.LESS,[Rc]:i.LEQUAL,[Ru]:i.EQUAL,[Ic]:i.GEQUAL,[Iu]:i.GREATER,[Pu]:i.NOTEQUAL};function st(b,_){let U=_.magFilter,te=_.minFilter;if(_.type===jt&&_.format!==Vn&&_.format!==Yn&&e.has("OES_texture_float_linear")===!1&&((U!==gt||te!==gt&&te!==xo)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),U=gt,te=te!==gt&&te!==Ut&&_.mipmaps.length>0?xo:gt),i.texParameteri(b,i.TEXTURE_WRAP_S,ke[_.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,ke[_.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,ke[_.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,Mt[U]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,Mt[te]),_.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,Le[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===gt||_.minFilter!==Mc&&_.minFilter!==$i||_.type===jt&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||n.get(_).__currentAnisotropy){let K=e.get("EXT_texture_filter_anisotropic");i.texParameterf(b,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),n.get(_).__currentAnisotropy=_.anisotropy}}}function dt(b,_){let U=!1;b.__webglInit===void 0&&(b.__webglInit=!0,_.addEventListener("dispose",O),N(_));let te=_.source,K=g.get(te);K===void 0&&(K={},g.set(te,K));let ae=Z(_);if(ae!==b.__cacheKey){K[ae]===void 0&&(K[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,U=!0),K[ae].usedTimes++;let ce=K[b.__cacheKey];ce!==void 0&&(K[b.__cacheKey].usedTimes--,ce.usedTimes===0&&H(_)),b.__cacheKey=ae,b.__webglTexture=K[ae].texture}return U}function $e(b,_,U){return Math.floor(Math.floor(b/U)/_)}function Pt(b,_,U,te){let ae=b.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,_.width,_.height,U,te,_.data);else{ae.sort((Me,E)=>Me.start-E.start);let ce=0;for(let Me=1;Me<ae.length;Me++){let E=ae[ce],Y=ae[Me],ne=E.start+E.count,re=$e(Y.start,_.width,4),de=$e(E.start,_.width,4);Y.start<=ne+1&&re===de&&$e(Y.start+Y.count-1,_.width,4)===re?E.count=Math.max(E.count,Y.start+Y.count-E.start):(++ce,ae[ce]=Y)}ae.length=ce+1;let $=t.getParameter(i.UNPACK_ROW_LENGTH),J=t.getParameter(i.UNPACK_SKIP_PIXELS),oe=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,_.width);for(let Me=0,E=ae.length;Me<E;Me++){let Y=ae[Me],ne=Math.floor(Y.start/4),re=Math.ceil(Y.count/4),de=ne%_.width,fe=Math.floor(ne/_.width),Ne=re,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,de),t.pixelStorei(i.UNPACK_SKIP_ROWS,fe),t.texSubImage2D(i.TEXTURE_2D,0,de,fe,Ne,ie,U,te,_.data)}b.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,$),t.pixelStorei(i.UNPACK_SKIP_PIXELS,J),t.pixelStorei(i.UNPACK_SKIP_ROWS,oe)}}function _t(b,_,U){let te=i.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(te=i.TEXTURE_2D_ARRAY),_.isData3DTexture&&(te=i.TEXTURE_3D);let K=dt(b,_),ae=_.source;t.bindTexture(te,b.__webglTexture,i.TEXTURE0+U);let ce=n.get(ae);if(ae.version!==ce.__version||K===!0){if(t.activeTexture(i.TEXTURE0+U),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let ie=Ze.getPrimaries(Ze.workingColorSpace),Ge=_.colorSpace===Dn?null:Ze.getPrimaries(_.colorSpace),Ee=_.colorSpace===Dn||ie===Ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee)}t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment);let J=M(_.image,!1,s.maxTextureSize);J=De(_,J);let oe=r.convert(_.format,_.colorSpace),Me=r.convert(_.type),E=S(_.internalFormat,oe,Me,_.normalized,_.colorSpace,_.isVideoTexture);st(te,_);let Y,ne=_.mipmaps,re=_.isVideoTexture!==!0,de=ce.__version===void 0||K===!0,fe=ae.dataReady,Ne=w(_,J);if(_.isDepthTexture)E=m(_.format===Yn,_.type),de&&(re?t.texStorage2D(i.TEXTURE_2D,1,E,J.width,J.height):t.texImage2D(i.TEXTURE_2D,0,E,J.width,J.height,0,oe,Me,null));else if(_.isDataTexture)if(ne.length>0){re&&de&&t.texStorage2D(i.TEXTURE_2D,Ne,E,ne[0].width,ne[0].height);for(let ie=0,Ge=ne.length;ie<Ge;ie++)Y=ne[ie],re?fe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,oe,Me,Y.data):t.texImage2D(i.TEXTURE_2D,ie,E,Y.width,Y.height,0,oe,Me,Y.data);_.generateMipmaps=!1}else re?(de&&t.texStorage2D(i.TEXTURE_2D,Ne,E,J.width,J.height),fe&&Pt(_,J,oe,Me)):t.texImage2D(i.TEXTURE_2D,0,E,J.width,J.height,0,oe,Me,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){re&&de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,E,ne[0].width,ne[0].height,J.depth);for(let ie=0,Ge=ne.length;ie<Ge;ie++)if(Y=ne[ie],_.format!==on)if(oe!==null)if(re){if(fe)if(_.layerUpdates.size>0){let Ee=Fc(Y.width,Y.height,_.format,_.type);for(let pe of _.layerUpdates){let He=Y.data.subarray(pe*Ee/Y.data.BYTES_PER_ELEMENT,(pe+1)*Ee/Y.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,pe,Y.width,Y.height,1,oe,He)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,J.depth,oe,Y.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,E,Y.width,Y.height,J.depth,0,Y.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else re?fe&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,Y.width,Y.height,J.depth,oe,Me,Y.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,E,Y.width,Y.height,J.depth,0,oe,Me,Y.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{re&&de&&t.texStorage2D(i.TEXTURE_2D,Ne,E,ne[0].width,ne[0].height);for(let ie=0,Ge=ne.length;ie<Ge;ie++)Y=ne[ie],_.format!==on?oe!==null?re?fe&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,oe,Y.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,E,Y.width,Y.height,0,Y.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):re?fe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,Y.width,Y.height,oe,Me,Y.data):t.texImage2D(i.TEXTURE_2D,ie,E,Y.width,Y.height,0,oe,Me,Y.data)}else if(_.isDataArrayTexture)if(re){if(de&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ne,E,J.width,J.height,J.depth),fe)if(_.layerUpdates.size>0){let ie=Fc(J.width,J.height,_.format,_.type);for(let Ge of _.layerUpdates){let Ee=J.data.subarray(Ge*ie/J.data.BYTES_PER_ELEMENT,(Ge+1)*ie/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ge,J.width,J.height,1,oe,Me,Ee)}_.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,oe,Me,J.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,E,J.width,J.height,J.depth,0,oe,Me,J.data);else if(_.isData3DTexture)re?(de&&t.texStorage3D(i.TEXTURE_3D,Ne,E,J.width,J.height,J.depth),fe&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,oe,Me,J.data)):t.texImage3D(i.TEXTURE_3D,0,E,J.width,J.height,J.depth,0,oe,Me,J.data);else if(_.isFramebufferTexture){if(de)if(re)t.texStorage2D(i.TEXTURE_2D,Ne,E,J.width,J.height);else{let ie=J.width,Ge=J.height;for(let Ee=0;Ee<Ne;Ee++)t.texImage2D(i.TEXTURE_2D,Ee,E,ie,Ge,0,oe,Me,null),ie>>=1,Ge>>=1}}else if(_.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==ie){ie.appendChild(J),f.add(_),ie.onpaint=He=>{let bt=He.changedElements;for(let bn of f)bt.includes(bn.image)&&(bn.needsUpdate=!0)},ie.requestPaint();return}let Ge;try{Ge=ie.getElementImageDefaultSize(J)}catch(He){if(He.name!=="InvalidStateError")throw He;ie.requestPaint();return}let Ee=Math.ceil(Ge.width),pe=Math.ceil(Ge.height);if(Ee===0||pe===0)return;(de||b.__width!==Ee||b.__height!==pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ee,pe,0,i.RGBA,i.UNSIGNED_BYTE,null),b.__width=Ee,b.__height=pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,J,{width:Ee,height:pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ne.length>0){if(re&&de){let ie=Be(ne[0]);t.texStorage2D(i.TEXTURE_2D,Ne,E,ie.width,ie.height)}for(let ie=0,Ge=ne.length;ie<Ge;ie++)Y=ne[ie],re?fe&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,oe,Me,Y):t.texImage2D(i.TEXTURE_2D,ie,E,oe,Me,Y);_.generateMipmaps=!1}else if(re){if(de){let ie=Be(J);t.texStorage2D(i.TEXTURE_2D,Ne,E,ie.width,ie.height)}fe&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,oe,Me,J)}else t.texImage2D(i.TEXTURE_2D,0,E,oe,Me,J);C(_)&&_.mipmapsAutoUpdate===!0&&T(te),ce.__version=ae.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function ln(b,_,U){if(_.image.length!==6)return;let te=dt(b,_),K=_.source;t.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+U);let ae=n.get(K);if(K.version!==ae.__version||te===!0){t.activeTexture(i.TEXTURE0+U);let ce=Ze.getPrimaries(Ze.workingColorSpace),$=_.colorSpace===Dn?null:Ze.getPrimaries(_.colorSpace),J=_.colorSpace===Dn||ce===$?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let oe=_.isCompressedTexture||_.image[0].isCompressedTexture,Me=_.image[0]&&_.image[0].isDataTexture,E=[];for(let pe=0;pe<6;pe++)!oe&&!Me?E[pe]=M(_.image[pe],!0,s.maxCubemapSize):E[pe]=Me?_.image[pe].image:_.image[pe],E[pe]=De(_,E[pe]);let Y=E[0],ne=r.convert(_.format,_.colorSpace),re=r.convert(_.type),de=S(_.internalFormat,ne,re,_.normalized,_.colorSpace),fe=_.isVideoTexture!==!0,Ne=ae.__version===void 0||te===!0,ie=K.dataReady,Ge=w(_,Y);st(i.TEXTURE_CUBE_MAP,_);let Ee;if(_.isDepthTexture){if(de=m(_.format===Yn,_.type),Ne)if(fe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,de,Y.width,Y.height);else for(let pe=0;pe<6;pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,Y.width,Y.height,0,ne,re,null)}else if(oe){fe&&Ne&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,de,Y.width,Y.height);for(let pe=0;pe<6;pe++){Ee=E[pe].mipmaps;for(let He=0;He<Ee.length;He++){let bt=Ee[He];_.format!==on?ne!==null?fe?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,0,0,bt.width,bt.height,ne,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,de,bt.width,bt.height,0,bt.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,0,0,bt.width,bt.height,ne,re,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He,de,bt.width,bt.height,0,ne,re,bt.data)}}}else{if(Ee=_.mipmaps,fe&&Ne){Ee.length>0&&Ge++;let pe=Be(E[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ge,de,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(Me){fe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,E[pe].width,E[pe].height,ne,re,E[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,E[pe].width,E[pe].height,0,ne,re,E[pe].data);for(let He=0;He<Ee.length;He++){let bn=Ee[He].image[pe].image;fe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,0,0,bn.width,bn.height,ne,re,bn.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,de,bn.width,bn.height,0,ne,re,bn.data)}}else{fe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,ne,re,E[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,de,ne,re,E[pe]);for(let He=0;He<Ee.length;He++){let bt=Ee[He];fe?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,0,0,ne,re,bt.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,He+1,de,ne,re,bt.image[pe])}}}C(_)&&_.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),ae.__version=K.version,_.onUpdate&&_.onUpdate(_)}b.__version=_.version}function ft(b,_,U,te,K,ae){let ce=r.convert(U.format,U.colorSpace),$=r.convert(U.type),J=S(U.internalFormat,ce,$,U.normalized,U.colorSpace),oe=n.get(_),Me=n.get(U);if(Me.__renderTarget=_,!oe.__hasExternalTextures){let E=Math.max(1,_.width>>ae),Y=Math.max(1,_.height>>ae);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,ae,J,E,Y,_.depth,0,ce,$,null):t.texImage2D(K,ae,J,E,Y,0,ce,$,null)}t.bindFramebuffer(i.FRAMEBUFFER,b),le(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,te,K,Me.__webglTexture,0,mt(_)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,te,K,Me.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function Mn(b,_,U){if(i.bindRenderbuffer(i.RENDERBUFFER,b),_.depthBuffer){let te=_.depthTexture,K=te&&te.isDepthTexture?te.type:null,ae=m(_.stencilBuffer,K),ce=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;le(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(_),ae,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(_),ae,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,ae,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ce,i.RENDERBUFFER,b)}else{let te=_.textures;for(let K=0;K<te.length;K++){let ae=te[K],ce=r.convert(ae.format,ae.colorSpace),$=r.convert(ae.type),J=S(ae.internalFormat,ce,$,ae.normalized,ae.colorSpace);le(_)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,mt(_),J,_.width,_.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,mt(_),J,_.width,_.height):i.renderbufferStorage(i.RENDERBUFFER,J,_.width,_.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Lt(b,_,U){let te=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,b),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let K=n.get(_.depthTexture);K.__renderTarget=_;let ae=te?_.depthTexture.image[0]:_.depthTexture.image;(!K.__webglTexture||ae.width!==_.width||ae.height!==_.height)&&(ae.width=_.width,ae.height=_.height,_.depthTexture.needsUpdate=!0),te?ve(_.depthTexture,0):ge(_.depthTexture,0);let ce=K.__webglTexture,$=mt(_),J=te?i.TEXTURE_CUBE_MAP_POSITIVE_X+U:i.TEXTURE_2D,oe=_.depthTexture.format===Yn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(_.depthTexture.format===Vn)le(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,J,ce,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,oe,J,ce,0);else if(_.depthTexture.format===Yn)le(_)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,oe,J,ce,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,oe,J,ce,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function en(b){let _=n.get(b),U=b.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==b.depthTexture){let te=b.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),te){let K=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,te.removeEventListener("dispose",K)};te.addEventListener("dispose",K),_.__depthDisposeCallback=K}_.__boundDepthTexture=te}if(b.depthTexture&&!_.__autoAllocateDepthBuffer)if(U)for(let te=0;te<6;te++)Lt(_.__webglFramebuffer[te],b,te);else b.texture.mipmaps.length>0?Lt(_.__webglFramebuffer[0],b,0):Lt(_.__webglFramebuffer,b,0);else if(U){_.__webglDepthbuffer=[];for(let te=0;te<6;te++)if(t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[te]),_.__webglDepthbuffer[te]===void 0)_.__webglDepthbuffer[te]=i.createRenderbuffer(),Mn(_.__webglDepthbuffer[te],b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=_.__webglDepthbuffer[te];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ae)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=i.createRenderbuffer(),Mn(_.__webglDepthbuffer,b,!1);else{let K=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=_.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function cn(b,_,U){let te=n.get(b);_!==void 0&&ft(te.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&en(b)}function hn(b){let _=b.texture,U=n.get(b),te=n.get(_);b.addEventListener("dispose",W),N(b);let K=b.textures,ae=b.isWebGLCubeRenderTarget===!0,ce=K.length>1;if(ce||(te.__webglTexture===void 0&&(te.__webglTexture=i.createTexture()),te.__version=_.version,a.memory.textures++),ae){U.__webglFramebuffer=[];for(let $=0;$<6;$++)if(_.mipmaps.length>0){U.__webglFramebuffer[$]=[];for(let J=0;J<_.mipmaps.length;J++)U.__webglFramebuffer[$][J]=i.createFramebuffer()}else U.__webglFramebuffer[$]=i.createFramebuffer()}else{if(_.mipmaps.length>0){U.__webglFramebuffer=[];for(let $=0;$<_.mipmaps.length;$++)U.__webglFramebuffer[$]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(ce)for(let $=0,J=K.length;$<J;$++){let oe=n.get(K[$]);oe.__webglTexture===void 0&&(oe.__webglTexture=i.createTexture(),a.memory.textures++)}if(b.samples>0&&le(b)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let $=0;$<K.length;$++){let J=K[$];U.__webglColorRenderbuffer[$]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[$]);let oe=r.convert(J.format,J.colorSpace),Me=r.convert(J.type),E=S(J.internalFormat,oe,Me,J.normalized,J.colorSpace,b.isXRRenderTarget===!0),Y=mt(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,E,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,U.__webglColorRenderbuffer[$])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),Mn(U.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,te.__webglTexture),st(i.TEXTURE_CUBE_MAP,_);for(let $=0;$<6;$++)if(_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)ft(U.__webglFramebuffer[$][J],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,J);else ft(U.__webglFramebuffer[$],b,_,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);C(_)?T(i.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ce){for(let $=0,J=K.length;$<J;$++){let oe=K[$],Me=n.get(oe),E=i.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(E=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(E,Me.__webglTexture),st(E,oe),ft(U.__webglFramebuffer,b,oe,i.COLOR_ATTACHMENT0+$,E,0),C(oe)&&T(E)}t.unbindTexture()}else{let $=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&($=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture($,te.__webglTexture),st($,_),_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)ft(U.__webglFramebuffer[J],b,_,i.COLOR_ATTACHMENT0,$,J);else ft(U.__webglFramebuffer,b,_,i.COLOR_ATTACHMENT0,$,0);C(_)?T($):_.mipmaps.length>0&&i.texParameteri($,i.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&en(b)}function L(b){let _=b.textures;for(let U=0,te=_.length;U<te;U++){let K=_[U];if(C(K)&&K.mipmapsAutoUpdate===!0){let ae=A(b),ce=n.get(K).__webglTexture;t.bindTexture(ae,ce),T(ae),t.unbindTexture()}}}let un=[];function pt(b){if(b.samples>0){if(le(b)===!1){let _=b.textures,U=b.width,te=b.height,K=i.COLOR_BUFFER_BIT,ae=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ce=n.get(b),$=_.length>1;if($)for(let oe=0;oe<_.length;oe++)t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ce.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglFramebuffer);for(let oe=0;oe<_.length;oe++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),$){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let Me=n.get(_[oe]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Me,0)}i.blitFramebuffer(0,0,U,te,0,0,U,te,K,i.NEAREST),l===!0&&(un.length=0,un.push(i.COLOR_ATTACHMENT0+oe),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&un.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,un))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),$)for(let oe=0;oe<_.length;oe++){t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,ce.__webglColorRenderbuffer[oe]);let Me=n.get(_[oe]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ce.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.TEXTURE_2D,Me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ce.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let _=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[_])}}}function mt(b){return Math.min(s.maxSamples,b.samples)}function le(b){let _=n.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function wt(b){let _=a.render.frame;h.get(b)!==_&&(h.set(b,_),b.update())}function De(b,_){let U=b.colorSpace,te=b.format,K=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||U!==lr&&U!==Dn&&(Ze.getTransfer(U)===nt?(te!==on||K!==an)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ie("WebGLTextures: Unsupported texture color space:",U)),_}function Be(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=qe,this.resetTextureUnits=ee,this.getTextureUnits=xe,this.setTextureUnits=ye,this.setTexture2D=ge,this.setTexture2DArray=be,this.setTexture3D=Re,this.setTextureCube=ve,this.rebindTextures=cn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=pt,this.setupDepthRenderbuffer=en,this.setupFrameBufferTexture=ft,this.useMultisampledRTT=le,this.dispose=X}function pv(i,e){function t(n,s=Dn){let r,a=Ze.getTransfer(s);if(n===an)return i.UNSIGNED_BYTE;if(n===Mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===bo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===wc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Tc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===bc)return i.BYTE;if(n===Sc)return i.SHORT;if(n===Bs)return i.UNSIGNED_SHORT;if(n===yo)return i.INT;if(n===Pn)return i.UNSIGNED_INT;if(n===jt)return i.FLOAT;if(n===Ln)return i.HALF_FLOAT;if(n===Ec)return i.ALPHA;if(n===Ac)return i.RGB;if(n===on)return i.RGBA;if(n===Vn)return i.DEPTH_COMPONENT;if(n===Yn)return i.DEPTH_STENCIL;if(n===Cc)return i.RED;if(n===So)return i.RED_INTEGER;if(n===Ai)return i.RG;if(n===wo)return i.RG_INTEGER;if(n===To)return i.RGBA_INTEGER;if(n===Lr||n===Dr||n===Nr||n===Ur)if(a===nt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Eo||n===Ao||n===Co||n===Ro)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===Po||n===Lo||n===Do||n===No||n===Fr||n===Uo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===Po)return a===nt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Do)return r.COMPRESSED_R11_EAC;if(n===No)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Fr)return r.COMPRESSED_RG11_EAC;if(n===Uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Fo||n===Oo||n===Bo||n===ko||n===zo||n===Vo||n===Go||n===Ho||n===Wo||n===Xo||n===qo||n===Yo||n===$o||n===Jo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Fo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Oo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Bo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ko)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Xo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Yo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$o)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Jo)return a===nt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Zo||n===Ko||n===jo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Zo)return a===nt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Qo||n===el||n===Or||n===tl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Qo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Or)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===tl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var mv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Sr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Kt({vertexShader:mv,fragmentShader:gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new li(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Yc=class extends Gn{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,g=null,v=null,y=typeof XRWebGLBinding<"u",p=new qc,d={},M=t.getContextAttributes(),C=null,T=null,A=[],S=[],m=new ze,w=null,N=null,R=new Jt;R.viewport=new ot;let O=new Jt;O.viewport=new ot;let W=[R,O],D=new _o,V=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let ge=A[Z];return ge===void 0&&(ge=new Is,A[Z]=ge),ge.getTargetRaySpace()},this.getControllerGrip=function(Z){let ge=A[Z];return ge===void 0&&(ge=new Is,A[Z]=ge),ge.getGripSpace()},this.getHand=function(Z){let ge=A[Z];return ge===void 0&&(ge=new Is,A[Z]=ge),ge.getHandSpace()};function j(Z){let ge=S.indexOf(Z.inputSource);if(ge===-1)return;let be=A[ge];be!==void 0&&(be.update(Z.inputSource,Z.frame,c||a),be.dispatchEvent({type:Z.type,data:Z.inputSource}))}function H(){s.removeEventListener("select",j),s.removeEventListener("selectstart",j),s.removeEventListener("selectend",j),s.removeEventListener("squeeze",j),s.removeEventListener("squeezestart",j),s.removeEventListener("squeezeend",j),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",Q);for(let Z=0;Z<A.length;Z++){let ge=S[Z];ge!==null&&(S[Z]=null,A[Z].disconnect(ge))}V=null,X=null,p.reset();for(let Z in d)delete d[Z];if(e.setRenderTarget(C),g=null,u=null,f=null,s=null,T=null,qe.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(m.width,m.height,!1),N!==null){let Z=N.camera;Z.fov=N.fov,Z.zoom=N.zoom,Z.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return u!==null?u:g},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,t)),f},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(C=e.getRenderTarget(),s.addEventListener("select",j),s.addEventListener("selectstart",j),s.addEventListener("selectend",j),s.addEventListener("squeeze",j),s.addEventListener("squeezestart",j),s.addEventListener("squeezeend",j),s.addEventListener("end",H),s.addEventListener("inputsourceschange",Q),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(m),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let be=null,Re=null,ve=null;M.depth&&(ve=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,be=M.stencil?Yn:Vn,Re=M.stencil?Ji:Pn);let ke={colorFormat:t.RGBA8,depthFormat:ve,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ke),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),T=new sn(u.textureWidth,u.textureHeight,{format:on,type:an,depthTexture:new oi(u.textureWidth,u.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,be),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let be={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(s,t,be),s.updateRenderState({baseLayer:g}),e.setPixelRatio(1),e.setSize(g.framebufferWidth,g.framebufferHeight,!1),T=new sn(g.framebufferWidth,g.framebufferHeight,{format:on,type:an,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),qe.setContext(s),qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Q(Z){for(let ge=0;ge<Z.removed.length;ge++){let be=Z.removed[ge],Re=S.indexOf(be);Re>=0&&(S[Re]=null,A[Re].disconnect(be))}for(let ge=0;ge<Z.added.length;ge++){let be=Z.added[ge],Re=S.indexOf(be);if(Re===-1){for(let ke=0;ke<A.length;ke++)if(ke>=S.length){S.push(be),Re=ke;break}else if(S[ke]===null){S[ke]=be,Re=ke;break}if(Re===-1)break}let ve=A[Re];ve&&ve.connect(be)}}function q(Z,ge){ge===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(ge.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let ge=Z.near,be=Z.far;p.texture!==null&&(p.depthNear>0&&(ge=p.depthNear),p.depthFar>0&&(be=p.depthFar)),D.near=O.near=R.near=ge,D.far=O.far=R.far=be,(V!==D.near||X!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,X=D.far),D.layers.mask=Z.layers.mask|6,R.layers.mask=D.layers.mask&-5,O.layers.mask=D.layers.mask&-3;let Re=Z.parent,ve=D.cameras;q(D,Re);for(let ke=0;ke<ve.length;ke++)q(ve[ke],Re);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&Z.isPerspectiveCamera&&(N={camera:Z,fov:Z.fov,zoom:Z.zoom}),ee(Z,D,Re)};function ee(Z,ge,be){be===null?Z.matrix.copy(ge.matrixWorld):(Z.matrix.copy(be.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(ge.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(ge.projectionMatrix),Z.projectionMatrixInverse.copy(ge.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=$a*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&g===null))return l},this.setFoveation=function(Z){l=Z,u!==null&&(u.fixedFoveation=Z),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(Z){return d[Z]};let xe=null;function ye(Z,ge){if(h=ge.getViewerPose(c||a),v=ge,h!==null){let be=h.views;g!==null&&(e.setRenderTargetFramebuffer(T,g.framebuffer),e.setRenderTarget(T));let Re=!1;be.length!==D.cameras.length&&(D.cameras.length=0,Re=!0);for(let Le=0;Le<be.length;Le++){let st=be[Le],dt=null;if(g!==null)dt=g.getViewport(st);else{let Pt=f.getViewSubImage(u,st);dt=Pt.viewport,Le===0&&(e.setRenderTargetTextures(T,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(T))}let $e=W[Le];$e===void 0&&($e=new Jt,$e.layers.enable(Le),$e.viewport=new ot,W[Le]=$e),$e.matrix.fromArray(st.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(st.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(dt.x,dt.y,dt.width,dt.height),Le===0&&(D.matrix.copy($e.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Re===!0&&D.cameras.push($e)}let ve=s.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let Le=f.getDepthInformation(be[0]);Le&&Le.isValid&&Le.texture&&p.init(Le,s.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let Le=0;Le<be.length;Le++){let st=be[Le].camera;if(st){let dt=d[st];dt||(dt=new Sr,d[st]=dt);let $e=f.getCameraImage(st);dt.sourceTexture=$e}}}}for(let be=0;be<A.length;be++){let Re=S[be],ve=A[be];Re!==null&&ve!==void 0&&ve.update(Re,ge,c||a)}xe&&xe(Z,ge),ge.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ge}),v=null}let qe=new hd;qe.setAnimationLoop(ye),this.setAnimationLoop=function(Z){xe=Z},this.dispose=function(){}}},vv=new at,yd=new Oe;yd.set(-1,0,0,0,1,0,0,0,1);function _v(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,Dc(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,M,C,T){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),f(p,d)):d.isMeshPhongMaterial?(r(p,d),h(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),u(p,d),d.isMeshPhysicalMaterial&&g(p,d,T)):d.isMeshMatcapMaterial?(r(p,d),v(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),y(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,M,C):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Ot&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Ot&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let M=e.get(d),C=M.envMap,T=M.envMapRotation;C&&(p.envMap.value=C,p.envMapRotation.value.setFromMatrix4(vv.makeRotationFromEuler(T)).transpose(),C.isCubeTexture&&C.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(yd),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,M,C){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*M,p.scale.value=C*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function h(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function f(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function u(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function g(p,d,M){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ot&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function y(p,d){let M=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function xv(i,e,t,n){let s={},r={};function a(M,C){let T=C.program;n.uniformBlockBinding(M,T,s[M.id])}function o(M,C){let T=s[M.id];T===void 0&&(v(M),T=l(M),s[M.id]=T,M.addEventListener("dispose",p));let A=C.program;n.updateUBOMapping(M,A);let S=e.render.frame;r[M.id]!==S&&(c(M),r[M.id]=S)}function l(M){let C=i.createBuffer(),T=M.__size,A=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,C),i.bufferData(i.UNIFORM_BUFFER,T,A),i.bindBuffer(i.UNIFORM_BUFFER,null),C}function c(M){let C=s[M.id],T=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,C);for(let S=0,m=T.length;S<m;S++){let w=T[S];if(Array.isArray(w))for(let N=0,R=w.length;N<R;N++)h(w[N],S,N,A);else h(w,S,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,C,T,A){if(u(M,C,T,A)===!0){let S=M.__offset,m=M.value;if(Array.isArray(m)){let w=0;for(let N=0;N<m.length;N++){let R=m[N],O=y(R,!0);f(R,M.__data,w),w+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else f(m,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,M.__data)}}function f(M,C,T){typeof M=="number"||typeof M=="boolean"?C[T]=M:M.isMatrix3?(C[T]=M.elements[0],C[T+1]=M.elements[1],C[T+2]=M.elements[2],C[T+3]=0,C[T+4]=M.elements[3],C[T+5]=M.elements[4],C[T+6]=M.elements[5],C[T+7]=0,C[T+8]=M.elements[6],C[T+9]=M.elements[7],C[T+10]=M.elements[8],C[T+11]=0):ArrayBuffer.isView(M)?C.set(M.subarray(0,C.length-T),T):M.toArray(C,T)}function u(M,C,T,A){let S=M.value,m=C+"_"+T;if(Array.isArray(S)){A[m]===void 0&&(A[m]=[]);let w=A[m],N=!1;for(let R=0;R<S.length;R++)g(S[R],w,R)===!0&&(N=!0);return N}return g(S,A,m)}function g(M,C,T){if(C[T]===void 0)return typeof M=="number"||typeof M=="boolean"?C[T]=M:ArrayBuffer.isView(M)?C[T]=M.slice():C[T]=M.clone(),!0;{let A=C[T];if(typeof M=="number"||typeof M=="boolean"){if(A!==M)return C[T]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(A.equals(M)===!1)return A.copy(M),!0}}return!1}function v(M){let C=M.uniforms,T=0,A=16;for(let m=0,w=C.length;m<w;m++){let N=Array.isArray(C[m])?C[m]:[C[m]];for(let R=0,O=N.length;R<O;R++){let W=N[R],D=Array.isArray(W.value)?W.value:[W.value],V=Array.isArray(C[m])||Array.isArray(W.value),X=T;for(let H=0,Q=D.length;H<Q;H++){let q=D[H],ee=y(q,V),xe=T%A,ye=xe%ee.boundary,qe=xe+ye;T+=ye,qe!==0&&A-qe<ee.storage&&(T+=A-qe),H===0&&(X=T),T+=ee.storage}let j=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new j((T-X)/Float32Array.BYTES_PER_ELEMENT),W.__offset=X}}let S=T%A;return S>0&&(T+=A-S),M.__size=T,M.__cache={},this}function y(M,C){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=16,T.storage=48):M.isMatrix4?(T.boundary=16,T.storage=64):M.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(T.boundary=16,T.storage=M.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",M),C===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function p(M){let C=M.target;C.removeEventListener("dispose",p),i.deleteBuffer(s[C.id]),delete s[C.id],delete r[C.id]}function d(){for(let M in s)i.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:d}}var yv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$n=null;function Mv(){return $n===null&&($n=new Ls(yv,16,16,Ai,Ln),$n.name="DFG_LUT",$n.minFilter=Ut,$n.magFilter=Ut,$n.wrapS=fn,$n.wrapT=fn,$n.generateMipmaps=!1,$n.needsUpdate=!0),$n}var cl=class{constructor(e={}){let{canvas:t=Lu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:g=an}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=a;let y=g,p=new Set([To,wo,So]),d=new Set([an,Pn,Bs,Ji,Mo,bo]),M=new Uint32Array(4),C=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,S=null,m=[],w=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,O=!1,W=null,D=null,V=null,X=null;this._outputColorSpace=Dt;let j=0,H=0,Q=null,q=-1,ee=null,xe=new ot,ye=new ot,qe=null,Z=new Ye(0),ge=0,be=t.width,Re=t.height,ve=1,ke=null,Mt=null,Le=new ot(0,0,be,Re),st=new ot(0,0,be,Re),dt=!1,$e=new Wi,Pt=new Qa,_t=!1,ln=!1,ft=new at,Mn=new B,Lt=new ot,en={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},cn=!1;function hn(){return Q===null?ve:1}let L=n;function un(x,I){return t.getContext(x,I)}let pt,mt,le,wt,De,Be,b,_,U,te,K,ae,ce,$,J,oe,Me,E,Y,ne,re,de,fe;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ge,!1),t.addEventListener("webglcontextrestored",Ee,!1),t.addEventListener("webglcontextcreationerror",pe,!1),L===null){let I="webgl2";if(L=un(I,x),L===null)throw un(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ne()}catch(x){throw t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),Ie("WebGLRenderer: "+x.message),x}function Ne(){pt=new Lg(L),pt.init(),re=new pv(L,pt),mt=new Mg(L,pt,e,re),le=new dv(L,pt),mt.reversedDepthBuffer&&u&&le.buffers.depth.setReversed(!0),D=L.createFramebuffer(),V=L.createFramebuffer(),X=L.createFramebuffer(),wt=new Ug(L),De=new j0,Be=new fv(L,pt,le,De,mt,re,wt),b=new Pg(R),_=new Nf(L),de=new xg(L,_),U=new Dg(L,_,wt,de),te=new Og(L,U,_,de,wt),E=new Fg(L,mt,Be),J=new bg(De),K=new K0(R,b,pt,mt,de,J),ae=new _v(R,De),ce=new ev,$=new av(pt),Me=new _g(R,b,le,te,v,l),oe=new uv(R,te,mt),fe=new xv(L,wt,mt,le),Y=new yg(L,pt,wt),ne=new Ng(L,pt,wt),wt.programs=K.programs,R.capabilities=mt,R.extensions=pt,R.properties=De,R.renderLists=ce,R.shadowMap=oe,R.state=le,R.info=wt}y!==an&&(N=new kg(y,t.width,t.height,o,s,r));let ie=new Yc(R,L);this.xr=ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let x=pt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=pt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(x){x===void 0||x===ve||(ve=x,this.setSize(be,Re,!1))},this.getSize=function(x){return x.set(be,Re)},this.setSize=function(x,I,G=!0){if(ie.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}be=x,Re=I,t.width=Math.floor(x*ve),t.height=Math.floor(I*ve),G===!0&&(t.style.width=x+"px",t.style.height=I+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,x,I)},this.getDrawingBufferSize=function(x){return x.set(be*ve,Re*ve).floor()},this.setDrawingBufferSize=function(x,I,G){be=x,Re=I,ve=G,t.width=Math.floor(x*G),t.height=Math.floor(I*G),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,x,I)},this.setEffects=function(x){if(y===an){Ie("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let I=0;I<x.length;I++)if(x[I].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(xe)},this.getViewport=function(x){return x.copy(Le)},this.setViewport=function(x,I,G,F){x.isVector4?Le.set(x.x,x.y,x.z,x.w):Le.set(x,I,G,F),le.viewport(xe.copy(Le).multiplyScalar(hn()).round())},this.getScissor=function(x){return x.copy(st)},this.setScissor=function(x,I,G,F){x.isVector4?st.set(x.x,x.y,x.z,x.w):st.set(x,I,G,F),le.scissor(ye.copy(st).multiplyScalar(hn()).round())},this.getScissorTest=function(){return dt},this.setScissorTest=function(x){le.setScissorTest(dt=x)},this.setOpaqueSort=function(x){ke=x},this.setTransparentSort=function(x){Mt=x},this.getClearColor=function(x){return x.copy(Me.getClearColor())},this.setClearColor=function(){Me.setClearColor(...arguments)},this.getClearAlpha=function(){return Me.getClearAlpha()},this.setClearAlpha=function(){Me.setClearAlpha(...arguments)},this.clear=function(x=!0,I=!0,G=!0){let F=0;if(x){let z=!1;if(Q!==null){let he=Q.texture.format;z=p.has(he)}if(z){let he=Q.texture.type,Se=d.has(he),ue=Me.getClearColor(),_e=Me.getClearAlpha(),Ce=ue.r,Ue=ue.g,Je=ue.b;Se?(M[0]=Ce,M[1]=Ue,M[2]=Je,M[3]=_e,L.clearBufferuiv(L.COLOR,0,M)):(C[0]=Ce,C[1]=Ue,C[2]=Je,C[3]=_e,L.clearBufferiv(L.COLOR,0,C))}else F|=L.COLOR_BUFFER_BIT}I&&(F|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),G&&(F|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&L.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),W=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Ge,!1),t.removeEventListener("webglcontextrestored",Ee,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),N!==null&&N.dispose(),Me.dispose(),ce.dispose(),$.dispose(),Be.dispose(),De.dispose(),b.dispose(),te.dispose(),U.dispose(),de.dispose(),fe.dispose(),K.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",ch),ie.removeEventListener("sessionend",hh),Li.stop()};function Ge(x){x.preventDefault(),dr("WebGLRenderer: Context Lost."),O=!0}function Ee(){dr("WebGLRenderer: Context Restored."),O=!1;let x=wt.autoReset,I=oe.enabled,G=oe.autoUpdate,F=oe.needsUpdate,z=oe.type;Ne(),wt.autoReset=x,oe.enabled=I,oe.autoUpdate=G,oe.needsUpdate=F,oe.type=z}function pe(x){Ie("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function He(x){let I=x.target;I.removeEventListener("dispose",He),bt(I)}function bt(x){bn(x),De.remove(x)}function bn(x){let I=De.get(x).programs;I!==void 0&&(I.forEach(function(G){K.releaseProgram(G)}),(x.isShaderMaterial||x.isNodeMaterial)&&K.releaseShaderCache(x))}this.renderBufferDirect=function(x,I,G,F,z,he){I===null&&(I=en);let Se=z.isMesh&&z.matrixWorld.determinantAffine()<0,ue=zd(x,I,G,F,z);le.setMaterial(F,Se);let _e=G.index,Ce=1;if(F.wireframe===!0){if(_e=U.getWireframeAttribute(G),_e===void 0)return;Ce=2}let Ue=G.drawRange,Je=G.attributes.position,Te=Ue.start*Ce,Xe=(Ue.start+Ue.count)*Ce;he!==null&&(Te=Math.max(Te,he.start*Ce),Xe=Math.min(Xe,(he.start+he.count)*Ce)),_e!==null?(Te=Math.max(Te,0),Xe=Math.min(Xe,_e.count)):Je!=null&&(Te=Math.max(Te,0),Xe=Math.min(Xe,Je.count));let xt=Xe-Te;if(xt<0||xt===1/0)return;de.setup(z,F,ue,G,_e);let lt,rt=Y;if(_e!==null&&(lt=_.get(_e),rt=ne,rt.setIndex(lt)),z.isMesh)F.wireframe===!0?(le.setLineWidth(F.wireframeLinewidth*hn()),rt.setMode(L.LINES)):rt.setMode(L.TRIANGLES);else if(z.isLine){let zt=F.linewidth;zt===void 0&&(zt=1),le.setLineWidth(zt*hn()),z.isLineSegments?rt.setMode(L.LINES):z.isLineLoop?rt.setMode(L.LINE_LOOP):rt.setMode(L.LINE_STRIP)}else z.isPoints?rt.setMode(L.POINTS):z.isSprite&&rt.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(pt.get("WEBGL_multi_draw"))rt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let zt=z._multiDrawStarts,we=z._multiDrawCounts,Yt=z._multiDrawCount,et=_e?_.get(_e).bytesPerElement:1,Di=De.get(F).currentProgram.getUniforms();for(let Vt=0;Vt<Yt;Vt++)Di.setValue(L,"_gl_DrawID",Vt),rt.render(zt[Vt]/et,we[Vt])}else if(z.isInstancedMesh)rt.renderInstances(Te,xt,z.count);else if(G.isInstancedBufferGeometry){let zt=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,we=Math.min(G.instanceCount,zt);rt.renderInstances(Te,xt,we)}else rt.render(Te,xt)};function lh(x,I,G,F){W!==null&&x.isNodeMaterial&&W.setObject(F,x),_t===!0&&J.setState(x,G,!1),x.transparent===!0&&x.side===qn&&x.forceSinglePass===!1?(x.side=Ot,x.needsUpdate=!0,Js(x,I,F),x.side=Ti,x.needsUpdate=!0,Js(x,I,F),x.side=qn):Js(x,I,F)}this.compile=function(x,I,G=null){G===null&&(G=x),W!==null&&W.renderStart(x,I,G),S=$.get(G),S.init(I),w.push(S),G.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),x!==G&&x.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),W!==null&&W.updateLights(S.state.lightsArray),ln=this.localClippingEnabled,_t=J.init(this.clippingPlanes,ln),_t===!0&&J.setGlobalState(this.clippingPlanes,I),W!==null&&oe.render(S.state.shadowsArray,G,I);let F=new Set;return x.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let he=z.material;if(he)if(Array.isArray(he))for(let Se=0;Se<he.length;Se++){let ue=he[Se];lh(ue,G,I,z),F.add(ue)}else lh(he,G,I,z),F.add(he)}),S=w.pop(),W!==null&&W.renderEnd(),F},this.compileAsync=function(x,I,G=null){let F=this.compile(x,I,G);return new Promise(z=>{function he(){if(F.forEach(function(Se){let _e=De.get(Se).currentProgram;(_e===void 0||_e.isReady())&&F.delete(Se)}),F.size===0){z(x);return}setTimeout(he,10)}pt.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let yl=null;function Bd(x){yl&&yl(x)}function ch(){Li.stop()}function hh(){Li.start()}let Li=new hd;Li.setAnimationLoop(Bd),typeof self<"u"&&Li.setContext(self),this.setAnimationLoop=function(x){yl=x,ie.setAnimationLoop(x),x===null?Li.stop():Li.start()},ie.addEventListener("sessionstart",ch),ie.addEventListener("sessionend",hh),this.render=function(x,I){if(I!==void 0&&I.isCamera!==!0){Ie("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;W!==null&&W.renderStart(x,I);let G=ie.enabled===!0&&ie.isPresenting===!0,F=N!==null&&(Q===null||G)&&N.begin(R,Q);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(I),I=ie.getCamera()),x.isScene===!0&&x.onBeforeRender(R,x,I,Q),S=$.get(x,w.length),S.init(I),S.state.textureUnits=Be.getTextureUnits(),w.push(S),ft.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Pt.setFromArrayCamera(I):$e.setFromProjectionMatrix(ft,pn,I.reversedDepth),ln=this.localClippingEnabled,_t=J.init(this.clippingPlanes,ln),A=ce.get(x,m.length),A.init(),m.push(A),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let Se=R.xr.getDepthSensingMesh();Se!==null&&Ml(Se,I,-1/0,R.sortObjects)}Ml(x,I,0,R.sortObjects),A.finish(),W!==null&&W.updateLights(S.state.lightsArray),R.sortObjects===!0&&A.sort(ke,Mt),cn=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,cn&&Me.addToRenderList(A,x),this.info.autoReset===!0&&this.info.reset(),_t===!0&&J.beginShadows();let z=S.state.shadowsArray;if(oe.render(z,x,I),_t===!0&&J.endShadows(),(F&&N.hasRenderPass())===!1){let Se=A.opaque,ue=A.transmissive;if(S.setupLights(),I.isArrayCamera){let _e=I.cameras;if(ue.length>0)for(let Ce=0,Ue=_e.length;Ce<Ue;Ce++){let Je=_e[Ce];dh(Se,ue,x,Je)}cn&&Me.render(x);for(let Ce=0,Ue=_e.length;Ce<Ue;Ce++){let Je=_e[Ce];uh(A,x,Je,Je.viewport)}}else ue.length>0&&dh(Se,ue,x,I),cn&&Me.render(x),uh(A,x,I)}Q!==null&&H===0&&(Be.updateMultisampleRenderTarget(Q),Be.updateRenderTargetMipmap(Q)),F&&N.end(R),x.isScene===!0&&x.onAfterRender(R,x,I),de.resetDefaultState(),q=-1,ee=null,w.pop(),w.length>0?(S=w[w.length-1],Be.setTextureUnits(S.state.textureUnits),_t===!0&&J.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,m.pop(),m.length>0?A=m[m.length-1]:A=null,W!==null&&W.renderEnd()};function Ml(x,I,G,F){if(x.visible===!1)return;if(x.layers.test(I.layers)){if(x.isGroup)G=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(I);else if(x.isLight)S.pushLight(x),x.castShadow&&S.pushShadow(x);else if(x.isSprite){let Se=I.isArrayCamera?Pt:$e;if(!x.frustumCulled||x.intersectsFrustum(Se)){F&&Lt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(ft);let ue=te.update(x),_e=x.material;_e.visible&&A.push(x,ue,_e,G,Lt.z,null,I)}}else if(x.isMesh||x.isLine||x.isPoints){let Se=I.isArrayCamera?Pt:$e;if(!x.frustumCulled||x.intersectsFrustum(Se)){let ue=te.update(x),_e=x.material;if(F&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Lt.copy(x.boundingSphere.center)):(ue.boundingSphere===null&&ue.computeBoundingSphere(),Lt.copy(ue.boundingSphere.center)),Lt.applyMatrix4(x.matrixWorld).applyMatrix4(ft)),Array.isArray(_e)){let Ce=ue.groups;for(let Ue=0,Je=Ce.length;Ue<Je;Ue++){let Te=Ce[Ue],Xe=_e[Te.materialIndex];Xe&&Xe.visible&&A.push(x,ue,Xe,G,Lt.z,Te,I)}}else _e.visible&&A.push(x,ue,_e,G,Lt.z,null,I)}}}let he=x.children;for(let Se=0,ue=he.length;Se<ue;Se++)Ml(he[Se],I,G,F)}function uh(x,I,G,F){let{opaque:z,transmissive:he,transparent:Se}=x;S.setupLightsView(G),_t===!0&&J.setGlobalState(R.clippingPlanes,G),F&&le.viewport(xe.copy(F)),z.length>0&&$r(z,I,G),he.length>0&&$r(he,I,G),Se.length>0&&$r(Se,I,G),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function dh(x,I,G,F){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[F.id]===void 0){let Te=pt.has("EXT_color_buffer_half_float")||pt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[F.id]=new sn(1,1,{generateMipmaps:!0,type:Te?Ln:an,minFilter:$i,samples:Math.max(4,mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}let he=S.state.transmissionRenderTarget[F.id],Se=F.viewport||xe;he.setSize(Se.z*R.transmissionResolutionScale,Se.w*R.transmissionResolutionScale);let ue=R.getRenderTarget(),_e=R.getActiveCubeFace(),Ce=R.getActiveMipmapLevel();R.setRenderTarget(he),R.getClearColor(Z),ge=R.getClearAlpha(),ge<1&&R.setClearColor(16777215,.5),R.clear(),cn&&Me.render(G);let Ue=R.toneMapping;R.toneMapping=vn;let Je=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),S.setupLightsView(F),_t===!0&&J.setGlobalState(R.clippingPlanes,F),$r(x,G,F),Be.updateMultisampleRenderTarget(he),Be.updateRenderTargetMipmap(he),pt.has("WEBGL_multisampled_render_to_texture")===!1){let Te=!1;for(let Xe=0,xt=I.length;Xe<xt;Xe++){let lt=I[Xe],{object:rt,geometry:zt,material:we,group:Yt}=lt;if(we.side===qn&&rt.layers.test(F.layers)){let et=we.side;we.side=Ot,we.needsUpdate=!0,fh(rt,G,F,zt,we,Yt),we.side=et,we.needsUpdate=!0,Te=!0}}Te===!0&&(Be.updateMultisampleRenderTarget(he),Be.updateRenderTargetMipmap(he))}R.setRenderTarget(ue,_e,Ce),R.setClearColor(Z,ge),Je!==void 0&&(F.viewport=Je),R.toneMapping=Ue}function $r(x,I,G){let F=I.isScene===!0?I.overrideMaterial:null;for(let z=0,he=x.length;z<he;z++){let Se=x[z],{object:ue,geometry:_e,group:Ce}=Se,Ue=Se.material;Ue.allowOverride===!0&&F!==null&&(Ue=F),ue.layers.test(G.layers)&&fh(ue,I,G,_e,Ue,Ce)}}function fh(x,I,G,F,z,he){W!==null&&z.isNodeMaterial&&W.setObject(x,z),x.onBeforeRender(R,I,G,F,z,he),x.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),z.onBeforeRender(R,I,G,F,x,he),z.transparent===!0&&z.side===qn&&z.forceSinglePass===!1?(z.side=Ot,z.needsUpdate=!0,R.renderBufferDirect(G,I,F,z,x,he),z.side=Ti,z.needsUpdate=!0,R.renderBufferDirect(G,I,F,z,x,he),z.side=qn):R.renderBufferDirect(G,I,F,z,x,he),x.onAfterRender(R,I,G,F,z,he)}function ph(x){let I=0;for(let G of x)G.texture!==null&&I++;return I}function Js(x,I,G){I.isScene!==!0&&(I=en);let F=De.get(x),z=S.state.lights,he=S.state.shadowsArray,Se=z.state.version,ue=K.getParameters(x,z.state,he,I,G,S.state.lightProbeGridArray),_e=K.getProgramCacheKey(ue),Ce=F.programs;F.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,F.fog=I.fog;let Ue=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;F.envMap=b.get(x.envMap||F.environment,Ue),F.envMapRotation=F.environment!==null&&x.envMap===null?I.environmentRotation:x.envMapRotation,Ce===void 0&&(x.addEventListener("dispose",He),Ce=new Map,F.programs=Ce,F.programVariants=new Map);let Je=Ce.get(_e);if(Je!==void 0){if(F.currentProgram===Je&&F.lightsStateVersion===Se)return gh(x,ue),Je}else ue.uniforms=K.getUniforms(x),W!==null&&x.isNodeMaterial&&W.build(x,G,ue),x.onBeforeCompile(ue,R),Je=K.acquireProgram(ue,_e),Ce.set(_e,Je),F.uniforms=ue.uniforms;let Te=F.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(Te.clippingPlanes=J.uniform),gh(x,ue),F.needsLights=Gd(x),F.lightsStateVersion=Se,F.needsLights&&(Te.ambientLightColor.value=z.state.ambient,Te.sunLights.value=z.state.sun,Te.sunLightShadows.value=z.state.sunShadow,Te.directionalLights.value=z.state.directional,Te.directionalLightShadows.value=z.state.directionalShadow,Te.spotLights.value=z.state.spot,Te.spotLightShadows.value=z.state.spotShadow,Te.rectAreaLights.value=z.state.rectArea,Te.ltc_1.value=z.state.rectAreaLTC1,Te.ltc_2.value=z.state.rectAreaLTC2,Te.pointLights.value=z.state.point,Te.pointLightShadows.value=z.state.pointShadow,Te.hemisphereLights.value=z.state.hemi,Te.sunShadowMatrix.value=z.state.sunShadowMatrix,Te.sunShadowCascade.value=z.state.sunShadowCascade,Te.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Te.spotLightMatrix.value=z.state.spotLightMatrix,Te.spotLightMap.value=z.state.spotLightMap,Te.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=ph(S.state.lightProbeGridArray),F.currentProgram=Je,F.uniformsList=null,Je}function kd(x,I,G,F,z){let he=De.get(x),Se=he.currentProgram.id+","+F+","+z,ue=he.programVariants.get(Se);return ue===void 0?(ue=Js(x,I,G),he.programVariants.set(Se,ue)):(he.currentProgram=ue,he.uniformsList=null,he.outputColorSpace=F,he.toneMapping=z),ue}function mh(x){if(x.uniformsList===null){let I=x.currentProgram.getUniforms();x.uniformsList=ks.seqWithValue(I.seq,x.uniforms)}return x.uniformsList}function gh(x,I){let G=De.get(x);G.outputColorSpace=I.outputColorSpace,G.batching=I.batching,G.batchingColor=I.batchingColor,G.instancing=I.instancing,G.instancingColor=I.instancingColor,G.instancingMorph=I.instancingMorph,G.skinning=I.skinning,G.morphTargets=I.morphTargets,G.morphNormals=I.morphNormals,G.morphColors=I.morphColors,G.morphTargetsCount=I.morphTargetsCount,G.numClippingPlanes=I.numClippingPlanes,G.numIntersection=I.numClipIntersection,G.vertexAlphas=I.vertexAlphas,G.vertexTangents=I.vertexTangents,G.toneMapping=I.toneMapping}function zd(x,I,G,F,z){I.isScene!==!0&&(I=en),Be.resetTextureUnits();let he=I.fog,Se=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?I.environment:null,ue=Q===null?R.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:Ze.workingColorSpace,_e=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Ce=b.get(F.envMap||Se,_e),Ue=F.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Je=!!G.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),Te=!!G.morphAttributes.position,Xe=!!G.morphAttributes.normal,xt=!!G.morphAttributes.color,lt=vn;F.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(lt=R.toneMapping);let rt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,zt=rt!==void 0?rt.length:0,we=De.get(F),Yt=S.state.lights;if(_t===!0&&(ln===!0||x!==ee)){let ht=x===ee&&F.id===q;J.setState(F,x,ht)}let et=!1,Di=!1;F.version===we.__version?we.needsLights&&we.lightsStateVersion!==Yt.state.version||z.isBatchedMesh&&we.batching===!1||!z.isBatchedMesh&&we.batching===!0||z.isBatchedMesh&&we.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&we.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&we.instancing===!1||!z.isInstancedMesh&&we.instancing===!0||z.isSkinnedMesh&&we.skinning===!1||!z.isSkinnedMesh&&we.skinning===!0||z.isInstancedMesh&&we.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&we.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&we.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&we.instancingMorph===!1&&z.morphTexture!==null||we.envMap!==Ce||F.fog===!0&&we.fog!==he||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==J.numPlanes||we.numIntersection!==J.numIntersection)||we.vertexAlphas!==Ue||we.vertexTangents!==Je||we.morphTargets!==Te||we.morphNormals!==Xe||we.morphColors!==xt||we.morphTargetsCount!==zt||we.numLightProbeGrids!==ph(S.state.lightProbeGridArray)?et=!0:(we.outputColorSpace!==ue||we.toneMapping!==lt)&&(Di=!0):(et=!0,we.__version=F.version);let Vt=we.currentProgram;(et===!0||Di===!0)&&(Vt=Di===!0?kd(F,I,z,ue,lt):Js(F,I,z),W&&F.isNodeMaterial&&W.onUpdateProgram(F,Vt,we));let Jr=!1,hi=!1,Ni=!1,je=Vt.getUniforms(),It=we.uniforms;if(le.useProgram(Vt.program)&&(Jr=!0,hi=!0,Ni=!0),F.id!==q&&(q=F.id,hi=!0),Jr||ee!==x){le.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),je.setValue(L,"projectionMatrix",x.projectionMatrix),je.setValue(L,"viewMatrix",x.matrixWorldInverse);let Tt=je.map.cameraPosition;Tt!==void 0&&Tt.setValue(L,Mn.setFromMatrixPosition(x.matrixWorld)),mt.logarithmicDepthBuffer&&je.setValue(L,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&je.setValue(L,"isOrthographic",x.isOrthographicCamera===!0),ee!==x&&(ee=x,hi=!0,Ni=!0)}if(we.needsLights&&(Yt.state.sunShadowMap.length>0&&je.setValue(L,"sunShadowMap",Yt.state.sunShadowMap,Be),Yt.state.directionalShadowMap.length>0&&je.setValue(L,"directionalShadowMap",Yt.state.directionalShadowMap,Be),Yt.state.spotShadowMap.length>0&&je.setValue(L,"spotShadowMap",Yt.state.spotShadowMap,Be),Yt.state.pointShadowMap.length>0&&je.setValue(L,"pointShadowMap",Yt.state.pointShadowMap,Be)),z.isSkinnedMesh){je.setOptional(L,z,"bindMatrix"),je.setOptional(L,z,"bindMatrixInverse");let ht=z.skeleton;ht&&(ht.boneTexture===null&&ht.computeBoneTexture(),je.setValue(L,"boneTexture",ht.boneTexture,Be))}z.isBatchedMesh&&(je.setOptional(L,z,"batchingTexture"),je.setValue(L,"batchingTexture",z._matricesTexture,Be),je.setOptional(L,z,"batchingIdTexture"),je.setValue(L,"batchingIdTexture",z._indirectTexture,Be),je.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&je.setValue(L,"batchingColorTexture",z._colorsTexture,Be));let Sn=G.morphAttributes;if((Sn.position!==void 0||Sn.normal!==void 0||Sn.color!==void 0)&&E.update(z,G,Vt),(hi||we.receiveShadow!==z.receiveShadow)&&(we.receiveShadow=z.receiveShadow,je.setValue(L,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&I.environment!==null&&(It.envMapIntensity.value=I.environmentIntensity),It.dfgLUT!==void 0&&(It.dfgLUT.value=Mv()),hi){if(je.setValue(L,"toneMappingExposure",R.toneMappingExposure),we.needsLights&&Vd(It,Ni),he&&F.fog===!0&&ae.refreshFogUniforms(It,he),ae.refreshMaterialUniforms(It,F,ve,Re,S.state.transmissionRenderTarget[x.id]),we.needsLights&&we.numLightProbeGrids>0){let ht=T,Tt=0;for(let Fn of S.state.lightProbeGridArray)Fn.texture!==null&&(ht.textures[Tt]=Fn.texture,ht.min[Tt]=Fn.boundingBox.min,ht.max[Tt]=Fn.boundingBox.max,ht.resolution[Tt]=Fn.resolution,ht.intensity[Tt]=Fn.intensity,Tt++);for(let Fn in ht)ht[Fn].length=Tt;It.probesSH.value=ht.textures,It.probesMin.value=ht.min,It.probesMax.value=ht.max,It.probesResolution.value=ht.resolution,It.probesIntensity.value=ht.intensity}ks.upload(L,mh(we),It,Be)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(ks.upload(L,mh(we),It,Be),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&je.setValue(L,"center",z.center),je.setValue(L,"modelViewMatrix",z.modelViewMatrix),je.setValue(L,"normalMatrix",z.normalMatrix),je.setValue(L,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let ht=F.uniformsGroups;for(let Tt=0,Fn=ht.length;Tt<Fn;Tt++){let _h=ht[Tt];fe.update(_h,Vt),fe.bind(_h,Vt)}}return Vt}function Vd(x,I){x.ambientLightColor.needsUpdate=I,x.sunLights.needsUpdate=I,x.sunLightShadows.needsUpdate=I,x.directionalLights.needsUpdate=I,x.directionalLightShadows.needsUpdate=I,x.pointLights.needsUpdate=I,x.pointLightShadows.needsUpdate=I,x.spotLights.needsUpdate=I,x.spotLightShadows.needsUpdate=I,x.rectAreaLights.needsUpdate=I,x.hemisphereLights.needsUpdate=I}function Gd(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return Q},this.setRenderTargetTextures=function(x,I,G){let F=De.get(x);F.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),De.get(x.texture).__webglTexture=I,De.get(x.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:G,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,I){let G=De.get(x);G.__webglFramebuffer=I,G.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(x,I=0,G=0){Q=x,j=I,H=G;let F=null,z=!1,he=!1;if(x){let ue=De.get(x);if(ue.__useDefaultFramebuffer!==void 0){le.bindFramebuffer(L.FRAMEBUFFER,ue.__webglFramebuffer),xe.copy(x.viewport),ye.copy(x.scissor),qe=x.scissorTest,le.viewport(xe),le.scissor(ye),le.setScissorTest(qe),q=-1;return}else if(ue.__webglFramebuffer===void 0)Be.setupRenderTarget(x);else if(ue.__hasExternalTextures)Be.rebindTextures(x,De.get(x.texture).__webglTexture,De.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Ue=x.depthTexture;if(ue.__boundDepthTexture!==Ue){if(Ue!==null&&De.has(Ue)&&(x.width!==Ue.image.width||x.height!==Ue.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(x)}}let _e=x.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(he=!0);let Ce=De.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ce[I])?F=Ce[I][G]:F=Ce[I],z=!0):x.samples>0&&Be.useMultisampledRTT(x)===!1?F=De.get(x).__webglMultisampledFramebuffer:Array.isArray(Ce)?F=Ce[G]:F=Ce,xe.copy(x.viewport),ye.copy(x.scissor),qe=x.scissorTest}else xe.copy(Le).multiplyScalar(ve).round(),ye.copy(st).multiplyScalar(ve).round(),qe=dt;if(G!==0&&(F=D),le.bindFramebuffer(L.FRAMEBUFFER,F)&&le.drawBuffers(x,F),le.viewport(xe),le.scissor(ye),le.setScissorTest(qe),z){let ue=De.get(x.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,ue.__webglTexture,G)}else if(he){let ue=I;for(let _e=0;_e<x.textures.length;_e++){let Ce=De.get(x.textures[_e]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+_e,Ce.__webglTexture,G,ue)}}else if(x!==null&&G!==0){let ue=De.get(x.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ue.__webglTexture,G)}q=-1};function vh(x){let I=De.get(x);return(I.__readFormat!==x.format||I.__readType!==x.type)&&(I.__readFormat=x.format,I.__readType=x.type,I.__formatReadable=mt.textureFormatReadable(x.format),I.__typeReadable=mt.textureTypeReadable(x.type)),I}this.readRenderTargetPixels=function(x,I,G,F,z,he,Se,ue=0){if(!(x&&x.isWebGLRenderTarget)){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _e=De.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se]),Array.isArray(_e)&&(_e=_e[0]),_e){let Ce=le.getBoundFramebuffer(L.READ_FRAMEBUFFER);le.bindFramebuffer(L.READ_FRAMEBUFFER,_e);try{let Ue=x.textures[ue],Je=Ue.format,Te=Ue.type;x.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ue);let Xe=vh(Ue);if(Xe.__formatReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Xe.__typeReadable===!1){Ie("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=x.width-F&&G>=0&&G<=x.height-z&&L.readPixels(I,G,F,z,re.convert(Je),re.convert(Te),he)}finally{le.bindFramebuffer(L.READ_FRAMEBUFFER,Ce)}}},this.readRenderTargetPixelsAsync=async function(x,I,G,F,z,he,Se,ue=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _e=De.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Se!==void 0&&(_e=_e[Se]),Array.isArray(_e)&&(_e=_e[0]),_e)if(I>=0&&I<=x.width-F&&G>=0&&G<=x.height-z){let Ce=le.getBoundFramebuffer(L.READ_FRAMEBUFFER);le.bindFramebuffer(L.READ_FRAMEBUFFER,_e);let Ue=x.textures[ue],Je=Ue.format,Te=Ue.type;x.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ue);let Xe=vh(Ue);if(Xe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Xe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let xt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,xt),L.bufferData(L.PIXEL_PACK_BUFFER,he.byteLength,L.STREAM_READ),L.readPixels(I,G,F,z,re.convert(Je),re.convert(Te),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),le.bindFramebuffer(L.READ_FRAMEBUFFER,Ce);let lt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Nu(L,lt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,xt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,he),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(xt),L.deleteSync(lt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,I=null,G=0){let F=Math.pow(2,-G),z=Math.floor(x.image.width*F),he=Math.floor(x.image.height*F),Se=I!==null?I.x:0,ue=I!==null?I.y:0;Be.setTexture2D(x,0),le.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,Se,ue,z,he),le.unbindTexture()},this.copyTextureToTexture=function(x,I,G=null,F=null,z=0,he=0){let Se,ue,_e,Ce,Ue,Je,Te,Xe,xt,lt=x.isCompressedTexture?x.mipmaps[he]:x.image;if(G!==null)Se=G.max.x-G.min.x,ue=G.max.y-G.min.y,_e=G.isBox3?G.max.z-G.min.z:1,Ce=G.min.x,Ue=G.min.y,Je=G.isBox3?G.min.z:0;else{let je=Math.pow(2,-z);Se=Math.floor(x.width*je),ue=Math.floor(x.height*je),x.isDataArrayTexture?_e=lt.depth:x.isData3DTexture?_e=Math.floor(lt.depth*je):_e=1,Ce=0,Ue=0,Je=0}F!==null?(Te=F.x,Xe=F.y,xt=F.z):(Te=0,Xe=0,xt=0);let rt=re.convert(I.format),zt=re.convert(I.type),we;I.isData3DTexture?(Be.setTexture3D(I,0),we=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(Be.setTexture2DArray(I,0),we=L.TEXTURE_2D_ARRAY):(Be.setTexture2D(I,0),we=L.TEXTURE_2D),le.activeTexture(L.TEXTURE0),le.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),le.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),le.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let Yt=le.getParameter(L.UNPACK_ROW_LENGTH),et=le.getParameter(L.UNPACK_IMAGE_HEIGHT),Di=le.getParameter(L.UNPACK_SKIP_PIXELS),Vt=le.getParameter(L.UNPACK_SKIP_ROWS),Jr=le.getParameter(L.UNPACK_SKIP_IMAGES);le.pixelStorei(L.UNPACK_ROW_LENGTH,lt.width),le.pixelStorei(L.UNPACK_IMAGE_HEIGHT,lt.height),le.pixelStorei(L.UNPACK_SKIP_PIXELS,Ce),le.pixelStorei(L.UNPACK_SKIP_ROWS,Ue),le.pixelStorei(L.UNPACK_SKIP_IMAGES,Je);let hi=x.isDataArrayTexture||x.isData3DTexture,Ni=I.isDataArrayTexture||I.isData3DTexture;if(x.isDepthTexture){let je=De.get(x),It=De.get(I),Sn=De.get(je.__renderTarget),ht=De.get(It.__renderTarget);le.bindFramebuffer(L.READ_FRAMEBUFFER,Sn.__webglFramebuffer),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let Tt=0;Tt<_e;Tt++)hi&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.get(x).__webglTexture,z,Je+Tt),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.get(I).__webglTexture,he,xt+Tt)),L.blitFramebuffer(Ce,Ue,Ce+Se,Ue+ue,Te,Xe,Te+Se,Xe+ue,L.DEPTH_BUFFER_BIT,L.NEAREST);le.bindFramebuffer(L.READ_FRAMEBUFFER,null),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||x.isRenderTargetTexture||De.has(x)){let je=De.get(x),It=De.get(I);le.bindFramebuffer(L.READ_FRAMEBUFFER,V),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,X);for(let Sn=0;Sn<_e;Sn++)hi?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,je.__webglTexture,z,Je+Sn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,je.__webglTexture,z),Ni?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,It.__webglTexture,he,xt+Sn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,It.__webglTexture,he),z!==0?L.blitFramebuffer(Ce,Ue,Ce+Se,Ue+ue,Te,Xe,Te+Se,Xe+ue,L.COLOR_BUFFER_BIT,L.NEAREST):Ni?L.copyTexSubImage3D(we,he,Te,Xe,xt+Sn,Ce,Ue,Se,ue):L.copyTexSubImage2D(we,he,Te,Xe,Ce,Ue,Se,ue);le.bindFramebuffer(L.READ_FRAMEBUFFER,null),le.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ni?x.isDataTexture||x.isData3DTexture?L.texSubImage3D(we,he,Te,Xe,xt,Se,ue,_e,rt,zt,lt.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(we,he,Te,Xe,xt,lt.width,lt.height,_e,rt,lt.data):L.texSubImage3D(we,he,Te,Xe,xt,Se,ue,_e,rt,zt,lt):x.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,he,Te,Xe,Se,ue,rt,zt,lt.data):x.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,he,Te,Xe,lt.width,lt.height,rt,lt.data):L.texSubImage2D(L.TEXTURE_2D,he,Te,Xe,Se,ue,rt,zt,lt);le.pixelStorei(L.UNPACK_ROW_LENGTH,Yt),le.pixelStorei(L.UNPACK_IMAGE_HEIGHT,et),le.pixelStorei(L.UNPACK_SKIP_PIXELS,Di),le.pixelStorei(L.UNPACK_SKIP_ROWS,Vt),le.pixelStorei(L.UNPACK_SKIP_IMAGES,Jr),he===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(we),le.unbindTexture()},this.initRenderTarget=function(x){De.get(x).__webglFramebuffer===void 0&&Be.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?Be.setTextureCube(x,0):x.isData3DTexture?Be.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?Be.setTexture2DArray(x,0):Be.setTexture2D(x,0),le.unbindTexture()},this.resetState=function(){j=0,H=0,Q=null,le.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}};var $c=(i,e=!0,t=!0)=>new Promise((n,s)=>{let r=new Ft,a=new Image;r.colorSpace=e?Dt:Dn,r.wrapS=r.wrapT=fn,r.generateMipmaps=t,t||(r.minFilter=Ut),a.onload=()=>{r.image=a,r.needsUpdate=!0,n(r)},a.onerror=()=>s(Error(i)),a.src=i}),Md={cab:15770900,black:723725,white:10131088,red:8129810,blue:1520735,grey:5659490,aqua:1867912,coral:14180428,cream:13218954},dl=class{constructor(e){this.r=new cl({canvas:e,antialias:!0,powerPreference:"high-performance"}),this.r.outputColorSpace=Dt,this.r.toneMapping=vn,this.r.autoClear=!1,this.s=new Gi,this.bg=new Gi,this.cam=new Jt,this.cam.matrixAutoUpdate=!1,this.cam.matrixWorldAutoUpdate=!1,this.P=new at,this.q=2,this.t=0,this.px=this.tx=0,this.cars=[],this.peds=[],this.vip=null,this.tiers=new Float32Array(10),this.fl=new Float32Array(10),this.dk=new Float32Array(10),this.city=null,this.cache={}}async init(e,t){this.bc=new Ns(-1,1,1,-1,0,1);let n=()=>({value:null});return this.u={t0:n(),t1:n(),t2:n(),t3:n(),m0:n(),m1:n(),m2:n(),m3:n(),uT:{value:this.tiers},uF:{value:this.fl},uD:{value:this.dk},uR:{value:new ot(1,1,0,0)},uTime:{value:0},uW:{value:0}},this.quad=new Et(new li(2,2),new Kt({uniforms:this.u,depthTest:!1,depthWrite:!1,vertexShader:"varying vec2 v;uniform vec4 uR;void main(){v=(position.xy-uR.zw)/uR.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 v;uniform sampler2D t0,t1,t2,t3,m0,m1,m2,m3;uniform float uT[10],uF[10],uD[10],uTime,uW;
   void main(){vec2 p=v;float wa=0.;if(uW>0.){vec3 z=texture2D(t0,v).rgb;wa=smoothstep(.02,.12,z.b-z.r)*smoothstep(.02,.10,z.g-z.r*1.05)*smoothstep(.60,.70,v.x+(1.-v.y)*.12)*step(v.y,.80);p+=vec2(sin(v.y*330.+uTime*1.7+v.x*60.)*.0011,sin(v.x*150.+v.y*260.-uTime*1.3)*.0011)*wa*(1.15-v.y);}
   vec4 a=texture2D(m0,v),b=texture2D(m1,v),c=texture2D(m2,v);float w[10];w[0]=a.r;w[1]=a.g;w[2]=a.b;w[3]=b.r;w[4]=b.g;w[5]=b.b;w[6]=c.r;w[7]=c.g;w[8]=c.b;w[9]=texture2D(m3,v).r;vec4 k=vec4(0.);float f=0.,d=0.,s=0.;
   for(int i=0;i<10;i++){float x=uT[i];float m=w[i];s+=m;vec4 q=vec4(max(0.,1.-abs(x)),max(0.,1.-abs(x-1.)),max(0.,1.-abs(x-2.)),max(0.,1.-abs(x-3.)));k+=q*m;f+=uF[i]*m;d+=uD[i]*m;}
   k.x+=max(0.,1.-s);k/=max(1.,s);vec3 o=texture2D(t0,p).rgb*k.x+texture2D(t1,p).rgb*k.y+texture2D(t2,p).rgb*k.z+texture2D(t3,p).rgb*k.w;float l=dot(o,vec3(.33));o*=1.+smoothstep(.45,1.,l)*.05*sin(uTime*1.7+v.x*40.);if(wa>0.){vec2 c=floor(v*vec2(460.,900.));float h=fract(sin(dot(c,vec2(127.1,311.7)))*43758.5453);o+=wa*step(.985,h)*pow(.5+.5*sin(uTime*(1.2+fract(h*91.)*2.5)+h*900.),9.)*vec3(.5,.4,.38);}o+=f*(o*1.1+vec3(.10,.07,.03));o*=1.-min(d,1.)*.86;gl_FragColor=vec4(o,1.);
   #include <colorspace_fragment>
   }`})),this.quad.frustumCulled=!1,this.bg.add(this.quad),this.pmr=new zs(this.r),this.s.environmentRotation.set(Math.PI/2,0,0),this.s.environmentIntensity=1.35,this.occ=new mn,this.s.add(this.occ),await Promise.all([this.loadCars(),this.loadPeds(),document.fonts.ready]),t(.12),this.fx(),await this.go(e,s=>t(.12+s*.88)),this}async go(e,t=()=>0){if(this.city===e)return;let n=0,s=l=>l.then(c=>(t(++n/10),c)),r=`img/${e}/`,[a,...o]=await Promise.all([s(fetch(r+"scene.json").then(l=>l.json())),...[0,1,2,3].map(l=>s($c(`${r}t${l}.webp`))),...[0,1,2,3].map(l=>s($c(`${r}m${l}.png`,!1,!1))),s($c(r+"env.webp"))]);for(let l of["t0","t1","t2","t3","m0","m1","m2","m3"])this.u[l].value?.dispose();o.slice(0,4).forEach(l=>l.anisotropy=4),["t0","t1","t2","t3","m0","m1","m2","m3"].forEach((l,c)=>this.u[l].value=o[c]),this.s.environment?.dispose?.(),o[8].mapping=Yi,this.s.environment=this.pmr.fromEquirectangular(o[8]).texture,o[8].dispose(),this.m=a,this.ids=a.ids,this.city=e,this.cam.matrix.set(...a.cam.flat()),this.cam.matrixWorld.copy(this.cam.matrix),this.cam.matrixWorldInverse.copy(this.cam.matrix).invert(),this.P.set(...a.pm.flat()),this.tiers.fill(0),this.fl.fill(0),this.dk.fill(0),this.u.uW.value=e==="mia"?1:0,this.bm.opacity=e==="mia"?.2:.42,this.pmesh.material.uniforms.amb.value.set(...{ny:[1,1,1],mia:[1.5,1.15,1.2],veg:[1.15,.95,1.15]}[e]),this.rain.visible=e==="ny",this.beacon.visible=e==="ny",this.puffs.forEach(l=>l.visible=e!=="mia"),this.sky.visible=e==="veg",this.occluders(),this.traffic(),this.px=this.tx=0;for(let l=0;l<420;l++)this.sim(.1)}occluders(){this.occ.clear();let e=this.om=this.om||new Xn({colorWrite:!1}),t=(n,s,r,a,o,l)=>{let c=new Et(new Mi(a,o,l),e);c.position.set(n,s,r+l/2),c.renderOrder=-5,this.occ.add(c)};for(let[n,s]of this.m.post)t(n,s,0,.15,.15,6.3);for(let[n,s,r,a,o,l]of this.m.occ)t((n+s)/2,(r+a)/2,o,s-n,a-r,l-o);for(let[n,s,r]of this.m.tree)if(t(n,s,0,.22,.22,this.city==="ny"?2.6:6*r),this.city==="ny"){let a=new Et(new wr(1.15*r,10,8),e);a.position.set(n,s,3.55*r),a.renderOrder=-5,this.occ.add(a)}}traffic(){this.cars.forEach(n=>this.s.remove(n.g)),this.cars=[],this.vip=null;let e=this.city==="ny"?["cab","cab","cab","black","white","red","blue","grey"]:this.city==="mia"?["aqua","coral","white","cream","red","black","white"]:["black","cab","white","red","grey","black","blue"];this.m.lanes.forEach((n,s)=>{let r=this.city==="mia"?6:4;for(let a=0;a<r;a++)this.addCar(s,n.a+(n.b-n.a)*(a+Math.random()*.4)/r,e[Math.random()*e.length|0])});let t=this.m.routes;for(let n of t){n.L=0,n.c=[0];for(let s=1;s<n.length;s++)n.c.push(n.L+=Math.hypot(n[s][0]-n[s-1][0],n[s][1]-n[s-1][1]))}this.peds.forEach((n,s)=>{n.r=t[s%t.length],n.s=Math.random()*n.r.L,n.on=0})}async loadCars(){let e=await(await fetch("cars.bin")).arrayBuffer(),t=new Uint32Array(e,0,1)[0],n=JSON.parse(new TextDecoder().decode(new Uint8Array(e,4,t))),s=4+t;this.cg={};for(let a in n)this.cg[a]=n[a].map(([o,l,c])=>{let h=new Int16Array(e.slice(s,s+=l*6)),f=new Uint16Array(e.slice(s,s+=c*2)),u=new Wt;return u.setAttribute("position",new yt(Float32Array.from(h,g=>g/8e3),3)),u.setIndex(new yt(f,1)),u.computeVertexNormals(),[o,u]});for(let a in this.cg){let o={};for(let[l,c]of this.cg[a])(o[l]=o[l]||[]).push(c);this.cg[a]=Object.entries(o).map(([l,c])=>{let h=0,f=0;c.forEach(M=>{h+=M.attributes.position.count,f+=M.index.count});let u=new Float32Array(h*3),g=new Float32Array(h*3),v=new Uint16Array(f),y=0,p=0;c.forEach(M=>{u.set(M.attributes.position.array,y*3),g.set(M.attributes.normal.array,y*3),v.set(M.index.array.map(C=>C+y),p),y+=M.attributes.position.count,p+=M.index.count});let d=new Wt;return d.setAttribute("position",new yt(u,3)),d.setAttribute("normal",new yt(g,3)),d.setIndex(new yt(v,1)),[l,d]})}let r=(a,o,l=0,c)=>new Tr({color:a,roughness:o,metalness:l,...c?{emissive:c[0],emissiveIntensity:c[1]}:{}});this.cm={glass:r(329482,.04,.3),tire:r(394759,.8),chrome:r(12106948,.18,1),plastic:r(657931,.5),head:r(16777215,.3,0,[16773328,3]),tail:r(3145728,.3,0,[16717320,1.6]),nwarm:r(16777215,.4,0,[16763e3,1.8]),fs:r(9276806,.5)},this.pm={};for(let a in Md)this.pm[a]=r(Md[a],.22,.15);this.pm.cab.emissive.set(4860930),this.pm.cab.emissiveIntensity=.75,this.pm.vip=r(16761162,.14,1),this.pm.vip.emissive.set(5911040),this.pm.vip.emissiveIntensity=.5}tex(e,t=128,n=128){let s=document.createElement("canvas");s.width=t,s.height=n,e(s.getContext("2d"),t,n);let r=new Mr(s);return r.colorSpace=Dt,r}fx(){let e=(l,c)=>this.tex((h,f,u)=>{let g=h.createRadialGradient(f/2,u/2,0,f/2,u/2,f/2);g.addColorStop(0,l),g.addColorStop(.35,c),g.addColorStop(1,"rgba(0,0,0,0)"),h.fillStyle=g,h.fillRect(0,0,f,u)});this.glow=e("rgba(255,236,196,1)","rgba(255,214,150,.22)"),this.redg=e("rgba(255,70,40,1)","rgba(255,30,14,.2)"),this.soft=e("rgba(0,0,0,.95)","rgba(0,0,0,.62)"),this.beam=this.tex((l,c,h)=>{let f=l.createLinearGradient(0,0,c,0);f.addColorStop(0,"rgba(255,226,176,.75)"),f.addColorStop(.35,"rgba(255,220,168,.28)"),f.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=f,l.beginPath(),l.moveTo(0,h*.36),l.lineTo(c,0),l.lineTo(c,h),l.lineTo(0,h*.64),l.fill(),l.globalCompositeOperation="destination-in";let u=l.createLinearGradient(0,0,0,h);u.addColorStop(0,"rgba(0,0,0,0)"),u.addColorStop(.5,"#000"),u.addColorStop(1,"rgba(0,0,0,0)"),l.fillStyle=u,l.fillRect(0,0,c,h)},256,128);let t=(l,c=1)=>({map:l,transparent:!0,depthWrite:!1,blending:Ir,opacity:c});this.gm=new yi(t(this.glow,.8)),this.rm=new yi(t(this.redg,.6)),this.bm=new Xn(t(this.beam,.42)),this.rbm=new Xn(t(this.redg,.3)),this.sm=new Xn({map:this.soft,transparent:!0,depthWrite:!1,opacity:.8}),this.refl={},this.plane=new li(1,1);let n=e("rgba(255,255,255,.55)","rgba(255,255,255,.2)");this.puffs=[];for(let l=0;l<16;l++){let c=new ai(new yi({map:n,transparent:!0,depthWrite:!1,color:13220264,opacity:0}));c.userData={t:l/16,a:l%2?[-1.5,3.2]:[4.6,-13]},this.s.add(c),this.puffs.push(c)}this.beacon=new ai(this.rm.clone()),this.beacon.position.set(-33,46,144),this.beacon.scale.setScalar(5),this.s.add(this.beacon);let s=420,r=new Float32Array(s*6);for(let l=0;l<s;l++){let c=Math.random()*2.6-1.3,h=Math.random()*2-1,f=.02+Math.random()*.035;r.set([c,h,0,c+f*.12,h+f,0],l*6)}let a=new Wt;a.setAttribute("position",new yt(r,3)),this.rain=new xr(a,new Kt({transparent:!0,depthTest:!1,depthWrite:!1,uniforms:{t:this.u.uTime,o:{value:.13}},vertexShader:"uniform float t;void main(){vec3 p=position;p.y=mod(p.y-t*2.6+1.,2.)-1.;p.x+=(p.y)*-.10;gl_Position=vec4(p,1.);}",fragmentShader:"uniform float o;void main(){gl_FragColor=vec4(.75,.8,.95,o);}"})),this.rain.frustumCulled=!1,this.rs=new Gi,this.rs.add(this.rain),this.sky=new mn;let o=this.tex((l,c,h)=>{let f=l.createLinearGradient(0,h,0,0);f.addColorStop(0,"rgba(255,240,210,.55)"),f.addColorStop(1,"rgba(255,240,210,0)"),l.fillStyle=f,l.beginPath(),l.moveTo(c*.47,h),l.lineTo(c*.53,h),l.lineTo(c*.9,0),l.lineTo(c*.1,0),l.fill()},64,256);for(let l=0;l<4;l++){let c=new Et(new li(16,120),new Xn(t(o,.28)));c.geometry.translate(0,60,0),c.position.set(-26,27,61),c.userData.i=l,this.sky.add(c)}this.s.add(this.sky)}mkCar(e){let t=new mn,n=e==="cab"?"cab":e==="vip"?"lux":["sedan","suv","sedan","lux"][Math.random()*4|0],s=new mn;for(let[a,o]of this.cg[n]){let l=a==="paint"?this.pm[e]:this.cm[a];if(t.add(new Et(o,l)),["paint","glass"].includes(a)){let c=a+e,h=this.refl[c]=this.refl[c]||Object.assign(l.clone(),{transparent:!0,opacity:a==="head"||a==="tail"?.4:.2,side:Ot,depthTest:!1,depthWrite:!1}),f=new Et(o,h);f.renderOrder=-3,s.add(f)}}s.scale.z=-1,t.add(s);let r=(a,o,l,c,h,f,u)=>{let g=new Et(this.plane,a);return g.position.set(o,l,f),g.scale.set(c,h,1),g.renderOrder=u,t.add(g),g};r(this.sm,0,0,5.9,2.9,.015,-2),r(this.bm,6.7,0,9,5.4,.03,-1),r(this.rbm,-3.6,0,3.6,3.2,.03,-1);for(let a of[-.6,.6]){let o=new ai(this.gm);o.position.set(2.5,a,.68),o.scale.setScalar(1.25),t.add(o);let l=new ai(this.rm);l.position.set(-2.52,a,.74),l.scale.setScalar(.85),t.add(l)}return this.s.add(t),t}addCar(e,t,n){let s=this.mkCar(n),r={l:e,s:t,v:7,max:7+Math.random()*2.5,g:s,col:n};return s.rotation.z=this.m.lanes[e].r,this.cars.push(r),r}async loadPeds(){let e=await(await fetch("people.bin")).arrayBuffer(),[t,n,s]=new Uint32Array(e,0,3),r=12,a=new Int16Array(e.slice(r,r+=t*s*6)),o=new Int8Array(e.slice(r,r+=t*s*3)),l=new Uint8Array(e.slice(r,r+=t));r+=r&1;let c=new Uint16Array(e.slice(r,r+n*6)),h=t,f=new Float32Array(h*s*2*4);for(let d=0;d<s;d++)for(let M=0;M<t;M++){let C=(d*t+M)*3,T=(d*h+M)*4,A=((s+d)*h+M)*4;for(let S=0;S<3;S++)f[T+S]=a[C+S]/4e3,f[A+S]=o[C+S]/127}let u=new Ls(f,h,s*2,on,jt);u.needsUpdate=!0;let g=new Cr;g.setIndex(new yt(c,1));let v=new Float32Array(t*3);for(let d=0;d<t;d++)v[d*3]=d,v[d*3+1]=l[d];g.setAttribute("position",new yt(v,3));let y=this.pn=44;this.ia=new Ds(new Float32Array(y*4),4),this.ib=new Ds(new Float32Array(y*4),4),g.setAttribute("ia",this.ia),g.setAttribute("ib",this.ib),g.instanceCount=y;let p=new Kt({glslVersion:Br,uniforms:{tx:{value:u},nf:{value:s},amb:{value:new B(1,1,1)}},vertexShader:"in vec4 ia,ib;uniform highp sampler2D tx;uniform float nf;out vec3 n,wp;flat out vec2 k;void main(){int i=int(position.x+.5);vec3 p,q;if(ia.w<0.){p=texelFetch(tx,ivec2(i,12),0).xyz;q=texelFetch(tx,ivec2(i,int(nf)+12),0).xyz;}else{float f=fract(ia.w)*12.;int a=int(f),b=(a+1)%12;float w=fract(f);p=mix(texelFetch(tx,ivec2(i,a),0).xyz,texelFetch(tx,ivec2(i,b),0).xyz,w);q=mix(texelFetch(tx,ivec2(i,int(nf)+a),0).xyz,texelFetch(tx,ivec2(i,int(nf)+b),0).xyz,w);}float c=cos(ia.z),s=sin(ia.z);mat2 r=mat2(c,s,-s,c);p.xy=r*p.xy;q.xy=r*q.xy;p.z*=ib.z;n=q;wp=p+vec3(ia.xy,.2);k=vec2(position.y,ib.x);gl_Position=projectionMatrix*modelViewMatrix*vec4(wp,1.);}",fragmentShader:`precision highp float;uniform vec3 amb;in vec3 n,wp;flat in vec2 k;out vec4 o;vec3 h(float a){return fract(sin(a*vec3(12.9,78.2,37.7))*437.5);}void main(){vec3 r=h(k.y+1.);vec3 c;int m=int(k.x+.5);if(m<2)c=mix(vec3(.62,.38,.26),vec3(.26,.14,.09),step(.6,r.x));else if(m==2){float q=floor(r.y*8.);c=q<1.?vec3(.05,.08,.18):q<2.?vec3(.22,.15,.09):q<3.?vec3(.45,.33,.2):q<4.?vec3(.35,.03,.04):q<5.?vec3(.03,.16,.17):q<6.?vec3(.6,.58,.54):q<7.?vec3(.04,.04,.045):vec3(.2,.05,.13);}else if(m==3)c=r.z<.5?vec3(.05,.07,.13):vec3(.035,.035,.04);else if(m==4)c=vec3(.02);else c=r.x<.5?vec3(.03,.015,.01):vec3(.2,.11,.05);
   vec3 N=normalize(n);float up=max(N.z,0.);vec3 L=vec3(.20,.17,.19)+vec3(1.5,1.02,.6)*up*.75+vec3(1.4,.9,.5)*max(dot(N,normalize(vec3(-.55,.75,.25))),0.)*.75+vec3(.4,.45,.7)*max(dot(N,normalize(vec3(.6,-.7,.4))),0.)*.35;c*=L*amb;c=c/(c+.75)*1.35;o=vec4(pow(c,vec3(1./2.2)),1.);}`});this.pmesh=new Et(g,p),this.pmesh.frustumCulled=!1,this.s.add(this.pmesh);for(let d=0;d<y;d++)this.peds.push({d:Math.random()<.5?1:-1,v:1.05+Math.random()*.5,o:(Math.random()-.5)*1.5,ph:Math.random()});this.peds.forEach((d,M)=>this.ib.setXYZW(M,M*1.37+.5,0,.93+Math.random()*.12,0)),this.ib.needsUpdate=!0}resize(e,t,n){this.w=e,this.h=t,this.stage=n,this.r.setPixelRatio(Math.min(devicePixelRatio||1,this.q===2?2:1.25)*(this.dyn||1)),this.r.setSize(e,t,!1)}frame(){let{x:e,y:t,w:n,h:s}=this.stage,r=this.keep||.8,a=Math.max(s/r,n),o=Math.max(0,a-n);this.side=a,this.over=o,this.px+=(this.tx-this.px)*.14,this.tx=Math.max(-1,Math.min(1,this.tx));let l=e+(n-a)/2-this.px*o/2,c=t,h=a/this.w,f=a/this.h,u=(l+a/2)/this.w*2-1,g=1-(c+a/2)/this.h*2;this.u.uR.value.set(h,f,u,g);let v=new at().set(h,0,0,u,0,f,0,g,0,0,1,0,0,0,0,1);this.cam.projectionMatrix.copy(this.P).premultiply(v),this.cam.projectionMatrixInverse.copy(this.cam.projectionMatrix).invert(),this.L=l,this.T=c}at(e,t){return[this.L+e*this.side,this.T+(1-t)*this.side]}anchor(e){let t=this.m.anchor[e];return this.at(t[0],t[1])}focus(e){let t=this.m.anchor[e][0];this.over>4&&(this.tx=Math.max(-1,Math.min(1,(t-.5)*this.side*2/this.over)))}pick(e,t){let n=(e-this.L)/this.side,s=1-(t-this.T)/this.side;for(let r of this.m.front)for(let a of this.m.hull[r]){let o=!1;for(let l=0,c=a.length-1;l<a.length;c=l++)a[l][1]>s!=a[c][1]>s&&n<(a[c][0]-a[l][0])*(s-a[l][1])/(a[c][1]-a[l][1])+a[l][0]&&(o=!o);if(o)return r}return null}proj(e,t,n){let s=new B(e,t,n).project(this.cam);return[(s.x+1)/2*this.w,(1-s.y)/2*this.h,s.z]}callVip(){if(this.vip)return;let e=this.m.vip,t=this.addCar(e,this.m.lanes[e].a,"vip");t.max=6,this.vip=t;let n=new ai(this.gm.clone());n.material.color.set(16758334),n.scale.setScalar(6),n.position.z=1.4,n.material.opacity=.45,t.g.add(n)}sim(e){this.t+=e;let t=this.city==="mia",n=this.t%26,s=n<11,r=n>13&&n<24;for(let a of this.cars){let o=99;for(let v of this.cars)v!==a&&v.l===a.l&&v.s>a.s&&(o=Math.min(o,v.s-a.s-6.4));let l=this.m.lanes[a.l],c=l.g?r:s,h=l.stop;!c&&a.s<h+.3&&h-a.s<24&&(o=Math.min(o,h-a.s));let f=Math.max(0,Math.min(a.max,o*.9));a.v+=Math.max(-9*e,Math.min(3.4*e,f-a.v)),a.s+=a.v*e;let u=l.b;if(a.s>u){if(a===this.vip){this.s.remove(a.g),this.vip=null,a.dead=1;continue}let v=Math.min(...this.cars.filter(y=>y.l===a.l&&y!==a).map(y=>y.s),0);a.s=Math.min(l.a,v-12-Math.random()*16)}let g=a.s;a.g.position.set(l.x+Math.cos(l.r)*g,l.y+Math.sin(l.r)*g,0)}this.cars.some(a=>a.dead)&&(this.cars=this.cars.filter(a=>!a.dead)),this.peds.forEach((a,o)=>{let l=a.s;a.s+=a.d*a.v*e,a.s<0&&(a.s+=a.r.L),a.s>a.r.L&&(a.s-=a.r.L);let c=a.r,h=1;for(;h<c.length-1&&c.c[h]<a.s;)h++;let f=c[h-1],u=c[h],g=(a.s-c.c[h-1])/(c.c[h]-c.c[h-1]),v=u[0]-f[0],y=u[1]-f[1],p=Math.hypot(v,y),d=f[0]+v*g,M=f[1]+y*g,C=Math.abs(d)<6.4,T=!t&&Math.abs(M)<6.4,A=!1;(C||T)&&!a.on?(C?n>13&&n<16:n<3)?a.on=1:(a.s=l,A=!0):!C&&!T&&(a.on=0),this.ia.setXYZW(o,d-y/p*a.o,M+v/p*a.o,Math.atan2(y*a.d,v*a.d)+Math.PI/2,A?-1:(this.t*a.v*.82+a.ph)%1)}),this.ia.needsUpdate=!0}step(e){this.sim(e),this.u.uTime.value=this.t;for(let t=0;t<10;t++)this.fl[t]*=Math.exp(-e*1.7);for(let t of this.puffs){let n=t.userData;n.t+=e*.16,n.t>1&&(n.t-=1);let s=n.t;t.position.set(n.a[0]+s*1.6+Math.sin(this.t+s*6)*.2,n.a[1],.2+s*4.2),t.scale.setScalar(.7+s*3),t.material.opacity=Math.sin(s*Math.PI)*.085}this.sky.visible&&this.sky.children.forEach(t=>{let n=t.userData.i,s=Math.sin(this.t*.22+n*1.7)*.75;t.rotation.set(Math.PI/2-.25,s,.62,"ZXY")}),this.beacon.material.opacity=Math.sin(this.t*2.6)>.3?.9:.1,this.frame(),this.r.setClearColor(526865,1),this.r.clear(),this.r.render(this.bg,this.bc),this.r.clearDepth(),this.r.render(this.s,this.cam),this.q===2&&this.r.render(this.rs,this.bc)}tier(e,t){let n=this.ids.indexOf(e),s=this.tiers[n];if(s===t)return!1;let r=performance.now(),a=()=>{let o=Math.min(1,(performance.now()-r)/700);this.tiers[n]=s+(t-s)*o,o<1&&requestAnimationFrame(a)};return t-s>1?this.tiers[n]=t:a(),this.fl[n]=1,!0}set(e,t){this.tiers[this.ids.indexOf(e)]=t}dark(e,t){this.dk[this.ids.indexOf(e)]=t}flash(e,t=.12){let n=this.ids.indexOf(e);this.fl[n]=Math.max(this.fl[n],t)}};var ct,fl,Zn,Nn,Jc,bd=null,Zc=!0,Kc=!0;function jc(){if(ct){ct.resume();return}let i=window.AudioContext||window.webkitAudioContext;if(!i)return;ct=new i,fl=ct.createDynamicsCompressor(),fl.connect(ct.destination),Zn=ct.createGain(),Nn=ct.createGain(),Zn.gain.value=Zc?.7:0,Nn.gain.value=Kc?.32:0;let e=ct.createBiquadFilter();e.type="lowpass",e.frequency.value=3400,Zn.connect(fl),Nn.connect(e),e.connect(fl),Jc=ct.createBuffer(1,ct.sampleRate,ct.sampleRate);let t=Jc.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;Tv()}function Qc(i,e){Zc=i,Kc=e,ct&&(Zn.gain.setTargetAtTime(i?.7:0,ct.currentTime,.04),Nn.gain.setTargetAtTime(e?.32:0,ct.currentTime,.2))}var Rt=(i,e,t,n,s="sine",r=Zn,a)=>{let o=ct.createOscillator(),l=ct.createGain();o.type=s,o.frequency.setValueAtTime(i,e),a&&o.frequency.exponentialRampToValueAtTime(a,e+t),l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(n,e+.006),l.gain.exponentialRampToValueAtTime(3e-4,e+t),o.connect(l),l.connect(r),o.start(e),o.stop(e+t+.03)},Ci=(i,e,t,n,s=1,r="bandpass",a=Zn)=>{let o=ct.createBufferSource(),l=ct.createBiquadFilter(),c=ct.createGain();o.buffer=Jc,l.type=r,l.frequency.value=n,l.Q.value=s,c.gain.setValueAtTime(t,i),c.gain.exponentialRampToValueAtTime(3e-4,i+e),o.connect(l),l.connect(c),c.connect(a),o.start(i,Math.random()*.5),o.stop(i+e)},Sv={tap:i=>{Rt(620,i,.05,.12,"triangle",Zn,880)},serve:i=>{Rt(1320,i,.07,.09,"triangle"),Rt(1760,i+.04,.12,.08,"triangle")},buy:i=>{Ci(i,.05,.3,2600,2),Rt(1245,i+.03,.3,.12,"triangle"),Rt(1865,i+.09,.5,.12,"triangle"),Ci(i+.02,.2,.1,6e3,1,"highpass")},no:i=>{Rt(180,i,.13,.16,"triangle",Zn,130)},mile:i=>{[523,659,784,1047,1319].forEach((e,t)=>Rt(e,i+t*.07,.6,.1,"triangle")),Ci(i+.3,.7,.05,7e3,1,"highpass")},bell:i=>{Rt(988,i,1,.14),Rt(1976,i,.6,.05)},bad:i=>{[330,311,294,262].forEach((e,t)=>Rt(e,i+t*.16,.28,.12,"sawtooth"))},gavel:i=>{Ci(i,.07,.7,420,1.2),Rt(170,i,.12,.5,"sine",Zn,70),Ci(i+.17,.06,.5,420,1.2),Rt(170,i+.17,.1,.35,"sine",Zn,70)},whoosh:i=>{Ci(i,.7,.25,700,.6)},horn:i=>{Rt(392,i,.16,.06,"sawtooth"),Rt(494,i,.16,.06,"sawtooth")}},Fe=i=>{if(ct&&Zc&&ct.state==="running")try{Sv[i](ct.currentTime+.004)}catch{}},pl=[[38,"m"],[43,"7"],[36,"M"],[45,"7"],[38,"m"],[43,"7"],[40,"m"],[45,"7"]],wv={m:[3,7,10,14],M:[4,7,11,14],7:[4,10,14,21]},Gr=i=>440*2**((i-69)/12);function Tv(){if(bd)return;let i=0,e=ct.currentTime+.2;bd=setInterval(()=>{if(ct.state!=="running"||document.hidden||!Kc){e=ct.currentTime+.2;return}for(;e<ct.currentTime+.8;){let t=(i>>2)%pl.length,n=i&3,[s,r]=pl[t],a=pl[(t+1)%pl.length][0],o=.56,l=[s,s+(r==="M"?4:3),s+7,a+(Math.random()<.5?1:-1)][n];if(Rt(Gr(l),e,.5,.5,"triangle",Nn),Rt(Gr(l),e,.3,.25,"sine",Nn),Ci(e,n&1?.16:.07,n&1?.11:.05,5200,.7,"highpass",Nn),Ci(e+o*.66,.05,.045,7200,.8,"highpass",Nn),(n===0||n===2&&Math.random()<.4)&&wv[r].forEach((c,h)=>{Rt(Gr(s+24+c),e+(n?o*.66:0)+h*.012,1.5,.085,"sine",Nn),Rt(Gr(s+36+c),e+(n?o*.66:0)+h*.012,.4,.018,"sine",Nn)}),Math.random()<.42){let c=[0,2,3,7,9,10];Rt(Gr(62+12*(Math.random()<.4)+c[Math.random()*6|0]),e+(Math.random()<.5?o*.66:0),.9,.1,"sine",Nn)}e+=o,i++}},250)}var Qe=i=>document.querySelector(i),Ii=i=>[...document.querySelectorAll(i)],Ae=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.innerHTML=t),n},Ve=(i,...e)=>i.replace(/\{(\d)\}/g,(t,n)=>e[n]),th=i=>new Promise(e=>setTimeout(e,i)),Hs=i=>i[Math.random()*i.length|0],Qi={get(i){try{return JSON.parse(localStorage.getItem(i))}catch{return null}},set(i,e){try{localStorage.setItem(i,JSON.stringify(e))}catch{}},del(i){try{localStorage.removeItem(i)}catch{}}},_l="skyline-ny-1",it=Object.assign({snd:!0,mus:!0,q:matchMedia("(pointer:coarse)").matches?1:2,lang:""},Qi.get("skyline-opt")||{});{let i="";try{i=localStorage.getItem("quxo-lang")||""}catch{}it.lang||(it.lang=i.slice(0,2)||"en");let e=location.search.match(/lang=(\w\w)/);e&&Ks[e[1]]&&(it.lang=e[1]),Ks[it.lang]||(it.lang="en")}var gl={},k=Ks[it.lang],P,se,qt="biz",Wr="1",ts=!1,Ri=null,Bt=null,es=45,Ws=70,Xs=100,xn=null,Qt=null,Sd=20,wd=0,Td=["","K","M","B","T","Qa","Qi","Sx","Sp","Oc","No","Dc","Ud","Dd","Td","Qad","Qid","Sxd","Spd","Ocd","Nod","Vg"],nh=i=>{if(i<1e3)return i<100&&i%1?i.toFixed(i<10?2:1).replace(/\.?0+$/,""):Math.floor(i).toString();if(i<1e6)return Math.floor(i).toLocaleString("en-US");let e=Math.min(Td.length-1,Math.floor(Math.log10(i)/3+1e-9)),t=i/10**(e*3);return(t<10?t.toFixed(2):t<100?t.toFixed(1):Math.floor(t))+Td[e]},tt=i=>"$"+nh(i),Av=i=>{let[,e,t]=nh(i).match(/^([\d.,]+)(\D*)$/)||[0,nh(i),""],n={M:["million","\uBC31\uB9CC"],B:["billion","\uC2ED\uC5B5"],T:["trillion","\uC870"],Qa:["quadrillion","\uCC9C\uC870"],Qi:["quintillion","\uBC31\uACBD"]}[t];return`$${e}${t?`<small>${it.lang==="en"&&n?n[0]:t}</small>`:""}`},sh=i=>{i=Math.max(0,Math.round(i));let e=i/3600|0,t=i%3600/60|0;return e?`${e}${k.h} ${t}${k.m}`:t?`${t}${k.m} ${i%60}${k.s}`:`${i}${k.s}`},rh=()=>Math.max(os(P,1),1),Kn=i=>k.biz[i],Un=()=>is(se.city),Cv=()=>k.city[se.city],Rv={x:'<path d="M6 6l12 12M18 6L6 18"/>',set:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.200"/><circle cx="9" cy="17" r="2.200"/>'},Iv=i=>`<svg viewBox="0 0 24 24">${Rv[i]}</svg>`;function Id(){Ii("body > :not(canvas):not(script)").forEach(i=>i.remove()),document.documentElement.lang=it.lang,document.body.insertAdjacentHTML("beforeend",`<div id="fx"></div><header id="top"><div><span class="lb">${k.worth} <b id="nw"></b></span><div id="cash"></div><div id="ps"></div><button id="cb"></button></div><div class="rt"><button id="bset" aria-label="${k.set}">${Iv("set")}</button><span class="lb">${k.rank} <b id="rk"></b></span></div></header><div id="boost"></div><button id="goal"></button>
 <section id="panel"><div id="qty">${["1","10","next","max"].map(i=>`<button data-q="${i}">${i==="next"?k.next:i==="max"?k.max:"\xD7"+i}</button>`).join("")}</div><div id="list"></div><nav id="tabs">${["biz","staff","up","deal","life","leg"].map(i=>[i,k.tabs[i]]).map(([i,e])=>`<button data-t="${i}">${e}<i></i></button>`).join("")}</nav></section><div id="toast" role="status"></div><section id="modal" hidden></section><div id="tut" hidden></div><div id="sky"></div>`),Ii("#tabs button").forEach(i=>i.onclick=()=>{Fe("tap"),qt=i.dataset.t,vt(),Qe("#list").scrollTop=0}),Ii("#qty button").forEach(i=>i.onclick=()=>{Fe("tap"),Wr=i.dataset.q,vt()}),Qe("#bset").onclick=ih,Qe("#cb").onclick=oh,Qe("#goal").onclick=Vv,Pi()}function Pi(){let i=innerWidth,e=innerHeight,t=i>e*1.05;document.body.classList.toggle("land",t);let n=Qe("#panel").getBoundingClientRect();se.keep=t?.84:.74,se.resize(i,e,document.body.classList.contains("ttl")?{x:0,y:0,w:i,h:t?e:e*.8}:t?{x:0,y:0,w:n.left,h:e}:{x:0,y:0,w:i,h:n.top-50})}var Ed;function _n(i,e=""){let t=Qe("#toast");t.innerHTML=i,t.className="on "+e,clearTimeout(Ed),Ed=setTimeout(()=>t.className="",2600)}function xl(i,e,t=""){let[n,s]=se.anchor(i);if(n<10||n>se.stage.x+se.stage.w-10||document.hidden)return;let r=Ae("b",t,e);r.style.left=n+(Math.random()-.5)*26+"px",r.style.top=s+"px",Qe("#fx").append(r),setTimeout(()=>r.remove(),1200)}function yn(i,e=[],t=""){let n=Qe("#modal");n.innerHTML="";let s=Ae("div","box "+t,i);if(e.length){let r=Ae("div","acts");e.forEach(([a,o,l])=>{let c=Ae("button",l?"pri":"",a);c.onclick=()=>{Fe("tap"),o()},r.append(c)}),s.append(r)}return n.append(s),n.hidden=!1,Ri=t||"x",s}var Zt=()=>{Qe("#modal").hidden=!0,Ri=null},vl=(i,e,t=1)=>{let n=Tn[i].city,[s,r,a]=gl[n][i],o=1/(2*a),l=((1-r)*o-t/2)/(o-t);return`background-image:url(img/${n}/t${e??fi(P.lv[i])}.webp);background-size:${100*o}% auto;background-position:${(s-a)/(1-2*a)*100}% ${Math.max(0,Math.min(1,l))*100}%`},Pd=i=>{let e=P.lv[i.id];if(Wr==="max")return Math.max(1,Sl(i,e,P.cash));if(Wr==="next"){let t=Kr(e);return t?t-e:1}return+Wr};function Ld(){let i=0,e=Un();for(let t of e)P.lv[t.id]&&(i=t.i+1);return e.slice(0,Math.min(10,i+2))}function vt(){if(!ts)return;Ii("#tabs button").forEach(t=>t.classList.toggle("on",t.dataset.t===qt)),Ii("#qty button").forEach(t=>t.classList.toggle("on",t.dataset.q===Wr)),Qe("#qty").hidden=qt!=="biz";let i=Qe("#list"),e=i.scrollTop;i.innerHTML="",i.className=qt,{biz:Pv,staff:Lv,up:Dv,deal:Uv,life:Ov,leg:Bv}[qt](i),i.scrollTop=e,qr()}function qs(i,{img:e,ic:t,t:n,s,p:r,btn:a,id:o,cls:l=""}){let c=Ae("div","row "+l),h=Ae("button","th",t||"");if(e&&(h.style.cssText=e),o&&(c.dataset.id=o,h.onclick=()=>ah(o),h.setAttribute("aria-label",Kn(o))),c.append(h,Ae("div","tx",`<b>${n}${s?`<i>${s}</i>`:""}</b><p>${r||""}</p>`)),a){let f=Ae("button","btn "+(a[2]||""),a[0]);f.onclick=a[1],c.append(f)}return i.append(c),c}var Dd=i=>{if(P.open[se.city])return!1;let e=se.city,t=jn[e].cost,n=Ae("div","sell",`<div><b>${k.city[e]}</b><p>${k.lockb}</p></div>`),s=Ae("button","btn",`<b>${k.openc}</b>${tt(t)}`);return n.dataset.cost=t,s.onclick=()=>Ud(e),n.append(s),i.append(n),!0};function Pv(i){if(Dd(i)){for(let e of Un())qs(i,{img:vl(e.id,3),t:Kn(e.id),s:tt(e.cost),p:"",cls:"dim"});return}for(let e of Ld()){let t=P.lv[e.id],n=qs(i,{id:e.id,img:vl(e.id),t:Kn(e.id),s:t?`${k.lv} ${t}`:k.forsale,p:'<span class="inc"></span>',btn:["",()=>Gv(e.id)],cls:t?"":"new"});n.querySelector(".tx").insertAdjacentHTML("beforeend",t?'<div class="cy"><i></i></div><div class="ml"></div>':""),t&&(n.querySelector(".tx").onclick=()=>ah(e.id))}}function Lv(i){if(!Dd(i)){i.append(Ae("p","tip",k.mtip));for(let e of Ld()){let t=P.mg[e.id]||0,[n,s]=k.mgr[e.id],r=P.lv[e.id],a=qs(i,{ic:n.split(" ").map(o=>o[0]).join("").slice(0,2),t:n,s:Kn(e.id)+(t?` \xB7 ${"\u2605".repeat(t)}`:""),p:s,btn:t>=5?null:r?[`<b>${t?k.promote:k.hire}</b>${tt(ls(P,e.id))}`,()=>Hv(e.id)]:null,cls:"m"+e.i%5+(r?"":" dim")});t<5&&r&&(a.dataset.cost=ls(P,e.id)),r||(a.querySelector("p").textContent=k.needBiz),t>=5&&a.append(Ae("span","done",k.full))}}}function Dv(i){let e=ss.filter(t=>!P.up[t.id]&&(t.b==="all"?t.cost<Math.max(1e7,P.life*30):P.lv[t.b])).slice(0,10);e.length||i.append(Ae("p","tip",k.noUp));for(let t of e){let n=qs(i,{img:vl(t.b==="all"?"hotel":t.b,t.b==="all"?3:null),t:k.up[t.id],p:t.b==="all"?Ve(k.allb,t.m):Ve(k.oneb,Kn(t.b),t.m),btn:[`<b>${k.buy}</b>${tt(t.cost)}`,()=>Wv(t)]});n.dataset.cost=t.cost}}var Nv=i=>{let e=Math.min(...i),t=Math.max(...i),n=86,s=30;return`<svg class="sp" viewBox="0 0 ${n} ${s}" preserveAspectRatio="none"><polyline class="${i[i.length-1]>=i[0]?"u":"d"}" points="${i.map((r,a)=>`${(a/Math.max(1,i.length-1)*n).toFixed(1)},${(s-3-(r-e)/(t-e||1)*(s-6)).toFixed(1)}`).join(" ")}"/></svg>`};function Uv(i){i.append(Ae("h3","",k.auc));let e=ui.filter(s=>!P.lots[s.id]);xn?qs(i,{ic:"\xA7",t:Ve(k.aucNow,k.lots[xn.lot.id]),p:Ve(k.lotFx,xn.lot.m),btn:[`<b>${k.aucGo}</b>`,Jv,"hot"]}):i.append(Ae("p","tip auw",e.length?Ve(k.aucWait,sh(Xs)):k.allLots));let t=ui.filter(s=>P.lots[s.id]);t.length&&i.append(Ae("p","chips",t.map(s=>`<span>${k.lots[s.id]} \xD7${s.m}</span>`).join(""))),i.append(Ae("h3","",k.riv));let n=Qr(P);di.filter(s=>!P.riv[s.id]).slice(0,3).forEach(s=>{let[r,a]=k.rivs[s.id],o=n>=s.nw,l=qs(i,{ic:r.replace("The ","").split(" ").map(c=>c[0]).join("").slice(0,2),t:r,s:tt(s.nw),p:o?k.rivFx:Ve(k.rivNeed,tt(s.nw)),btn:o?[`<b>${k.rivBuy}</b>${tt(s.nw*.4)}`,()=>Xv(s)]:null,cls:"m"+di.indexOf(s)%5+(o?"":" dim")});l.title=a,o&&(l.dataset.cost=s.nw*.4)}),i.append(Ae("h3","",k.stk),Ae("p","tip",k.stkNote)),rs.forEach((s,r)=>{let a=P.st[r],o=Ae("div","row stk",`<div class="tx"><b>${s.id}<i>${k.stks[s.id]}</i></b><p>${a.n?Ve(k.hold,tt(a.n*a.p*Fv(r))):k.noHold}</p></div><div class="ch">${Nv(a.h)}<b></b></div>`),l=Ae("div","two"),c=Ae("button","btn",k.buy),h=Ae("button","btn gh",k.sell);c.onclick=()=>Ad(r,1),h.onclick=()=>Ad(r,0),l.append(c,h),o.append(l),o.dataset.st=r,i.append(o)})}var Fv=i=>P.st[i].u||1;function Ov(i){i.append(Ae("h3","",k.life),Ae("p","tip",k.lifeTip));let e=Ae("div","lux"),t=0;for(let n of Zr){let s=P.own[n.id],[r,a]=k.lux[n.id];if(!s&&++t>4)break;let o=Ae("div",s?"own":"",`<img src="img/life/${n.id}.webp" alt="" loading="lazy"><b>${r}</b><p>${a}</p>`);if(!s){let l=Ae("button","btn",tt(n.cost));l.onclick=()=>{if(P.cash<n.cost)return Fe("no");P.cash-=n.cost,P.own[n.id]=1,Fe("mile"),yn(`<img class="big" src="img/life/${n.id}.webp" alt=""><h2>${Ve(k.got,r)}</h2><p>${a}</p>`,[[k.ok,()=>{Zt(),vt()},1]],"ev"),kt()},o.dataset.cost=n.cost,o.append(l)}e.append(o)}i.append(e)}function Bv(i){let e=ea(P);i.append(Ae("h3","",k.leg),Ae("p","tip",k.legTxt));let t=Ae("div","sell",`<div><b>${Ve(k.legHave,P.rep)}</b><p>${e>0?Ve(k.legGain,e):k.legNo}</p></div>`),n=Ae("button","btn"+(e>0?"":" off"),`<b>${k.leg}</b>`);n.onclick=()=>e>0?qv(e):Fe("no"),t.append(n),i.append(t,Ae("h3","",k.ach),Ae("p","tip",k.achFx));let s=Ae("div","ach");sa.forEach(([r])=>s.append(Ae("span",P.ach[r]?"y":"",k.achs[r]))),i.append(s,Ae("p","tip",k.note))}function qr(){if(!ts)return;Qe("#cash").innerHTML=Av(P.cash),Qe("#ps").textContent=`+${tt(os(P))} ${k.sec}`;{let t=`${Cv()}<svg viewBox="0 0 24 24"><path d="M7 10l5 5 5-5"/></svg>`,n=Qe("#cb");n.dataset.h!==t&&(n.dataset.h=t,n.innerHTML=t)}let i=Qr(P);if(i>(P.peak||0)&&(P.peak=i),Qe("#nw").textContent=tt(i),Qe("#rk").textContent="#"+(di.filter(t=>!P.riv[t.id]&&t.nw>i).length+1),qt==="biz"&&P.open[se.city]){let t=as(P);Ii("#list .row").forEach(n=>{let s=n.dataset.id,r=Tn[s],a=P.lv[s],o=Pd(r),l=jr(r,a,o),c=n.querySelector(".btn"),h=`<b>${a?k.buy:k.open}${o>1?" \xD7"+o:""}</b>${tt(l)}`;if(c.innerHTML!==h&&(c.innerHTML=h),c.classList.toggle("off",l>P.cash),n.querySelector(".inc").textContent=a?P.mg[s]?`${tt(Fi(P,s,t)/On(P,s))} ${k.sec}`:`${tt(Fi(P,s,t))} ${Ve(k.every,On(P,s).toFixed(On(P,s)%1?1:0))}`:`${tt(r.rev*t)} ${Ve(k.every,r.t)}`,a){let f=n.querySelector(".cy i"),u=Kr(a);f.style.transform=`scaleX(${P.run[s]==null?0:P.mg[s]&&On(P,s)<.5?1:P.run[s]})`,n.classList.toggle("idle",P.run[s]==null&&!P.mg[s]),n.querySelector(".ml").textContent=u?Ve(k.at,u===100?3:u===10||u===75?1.5:2,u):""}})}else if(Ii("#list [data-cost]").forEach(t=>t.querySelector(".btn").classList.toggle("off",+t.dataset.cost>P.cash)),qt==="deal"){let t=Qe(".auw");t&&!xn&&ui.some(n=>!P.lots[n.id])&&(t.textContent=Ve(k.aucWait,sh(Xs))),Ii("[data-st]").forEach(n=>{let s=+n.dataset.st,r=P.st[s];n.querySelector(".ch b").textContent="$"+r.p.toFixed(2),n.querySelectorAll(".btn")[0].classList.toggle("off",P.cash<1),n.querySelectorAll(".btn")[1].classList.toggle("off",!r.n)})}let e=(t,n)=>Qe(`#tabs [data-t=${t}] i`).classList.toggle("on",!!n&&qt!==t);e("biz",Un().some(t=>P.open[t.city]&&!P.lv[t.id]&&t.cost<=P.cash)),e("life",Zr.some(t=>!P.own[t.id]&&t.cost<=P.cash)),Qe("#cb").classList.toggle("new",Object.keys(jn).some(t=>!P.open[t]&&jn[t].cost<=P.cash)),e("staff",Un().some(t=>P.lv[t.id]&&!P.mg[t.id]&&ls(P,t.id)<=P.cash)),e("up",ss.some(t=>!P.up[t.id]&&(t.b==="all"||P.lv[t.b])&&t.cost<=P.cash)),e("deal",xn||di.some(t=>!P.riv[t.id]&&i>=t.nw&&P.cash>=t.nw*.4)),e("leg",ea(P)>Math.max(9,P.rep)),Qe("#boost").innerHTML=P.boost.map(t=>`<span>${t.b==="all"?"":Kn(t.b)+" "}\xD7${t.m} <b>${Math.ceil(t.t)}${k.s}</b></span>`).join(""),zv()}function kv(i){let[e,t,n]=i,s=k.goals;return e==="lv"?n===1?Ve(s.lv1,Kn(t)):Ve(s.lv,Kn(t),n):e==="mg"?Ve(s.mg,Kn(t)):e==="up"?Ve(s.up,k.up[t]):e==="city"?Ve(s.city,k.city[t]):e==="own"?Ve(s.own,n):e==="riv"?n===1?s.riv1:Ve(s.riv,n):e==="cnt"?n===1&&s[t+"1"]?s[t+"1"]:Ve(s[t],n):s.sold}function zv(){let i=ta[P.goal],e=Qe("#goal");if(!i){e.hidden=!0;return}let t=Math.min(i[2],na(P,i)),n=t>=i[2],s=`<span>${kv(i)}</span><b>${n?`${k.claim} ${tt(ia(P))}`:i[2]>1?`${t}/${i[2]}`:""}</b>`;e.dataset.h!==s&&(e.innerHTML=s,e.dataset.h=s,e.classList.toggle("ok",n))}function Vv(){let i=ta[P.goal];if(!i)return;if(na(P,i)<i[2]){if(Fe("tap"),qt=i[0]==="mg"?"staff":i[0]==="up"?"up":["riv"].includes(i[0])||["trade","win"].includes(i[1])?"deal":i[0]==="sold"?"leg":i[0]==="own"?"life":"biz",i[0]==="city")return oh();if(i[0]==="lv"||i[0]==="mg"){let t=Tn[i[1]].city;if(t!==se.city)return ns(t);se.focus(i[1])}vt();return}let e=ia(P);pi(P,e),P.goal++,Fe("mile"),_n(`+${tt(e)}`,"g"),qr(),kt()}function ah(i){if(P.lv[i]){if(Qt&&Qt.id===i){Qt.n++;let t=Qt.v;pi(P,t),Fe("serve"),se.flash(i,.25),xl(i,"+"+tt(t));return}P.run[i]==null&&(P.run[i]=0,P.cnt.tap++,Fe("tap"),se.flash(i,.12),P.tut===1&&(P.tut=2,Yr()))}}function Gv(i){let e=Tn[i],t=P.lv[i],n=Pd(e),s=jr(e,t,n);if(s>P.cash*(1+1e-9)){Fe("no");return}P.cash=Math.max(0,P.cash-s),P.lv[i]=t+n;let r=Zs(t),a=Zs(t+n),o=fi(t+n);if((P.tut===0||P.tut===2)&&(P.tut++,Yr()),se.tier(i,o)&&t&&(se.focus(i),_n(Ve(k.newLook,Kn(i)),"g")),t||se.focus(i),Fe(a>r||!t?"mile":"buy"),a>r&&o===fi(t)&&(se.flash(i,.6),xl(i,"\xD7"+(a/r).toFixed(1).replace(".0",""),"g")),!t||o!==fi(t))vt();else{let l=Qe(`.row[data-id=${i}] .tx b i`);l&&(l.textContent=`${k.lv} ${P.lv[i]}`),qr()}kt()}function Hv(i){let e=ls(P,i);if(e>P.cash)return Fe("no");P.cash-=e,P.mg[i]=(P.mg[i]||0)+1,P.run[i]==null&&(P.run[i]=0),Fe("mile"),se.flash(i,.5),vt(),kt()}function Wv(i){if(i.cost>P.cash)return Fe("no");P.cash-=i.cost,P.up[i.id]=1,Fe("mile");let e=i.b!=="all"&&Tn[i.b].city===se.city;(i.b==="all"?Un().map(t=>t.id):e?[i.b]:[]).forEach(t=>P.lv[t]&&se.flash(t,.8)),e&&se.focus(i.b),vt(),kt()}function Xv(i){let e=i.nw*.4;if(e>P.cash)return Fe("no");P.cash-=e,P.riv[i.id]=1,Fe("mile"),_n(Ve(k.rivDone,k.rivs[i.id][0]),"g"),vt(),kt()}function Ad(i,e){let t=P.st[i];if(e){let n=P.cash*.1;if(n<.01)return Fe("no");t.n||(t.u=1),t.n+=n/t.p,P.cash-=n}else{if(!t.n)return Fe("no");P.cash+=t.n*t.p,t.n=0}P.cnt.trade++,Fe("buy"),vt(),kt()}function qv(i){yn(`<h2>${k.legSure}</h2><p>${k.legSure2}</p><p class="hl">${Ve(k.legGain,i)}</p>`,[[k.legYes,()=>{let e=P;P=Ui(),P.rep=e.rep+i,P.peak=e.peak,P.sold=e.sold+1,P.ach=e.ach,P.own=e.own,P.cnt=e.cnt,P.goal=Math.max(e.goal,0),P.tut=3,P.best=Math.max(e.best,e.life),Zt(),Ys(),xn=null,qt="biz",se.city!=="ny"?ns("ny"):(Un().forEach(t=>se.tier(t.id,0)),se.tx=0),Fe("mile"),_n(Ve(k.reset,P.rep),"g"),vt(),kt()}],[k.cancel,Zt,1]])}function ih(){jc(),Fe("tap");let i=yn(`<h2>${k.set}</h2>`,[],"set"),e=(r,a,o)=>{let l=Ae("button","ln",`<span>${r}</span><b>${a}</b>`);l.onclick=()=>{Fe("tap"),o()},i.append(l)},t=()=>{Qi.set("skyline-opt",it),Qc(it.snd,it.mus),ih()};e(k.snd,it.snd?k.on:k.off,()=>{it.snd=!it.snd,t()}),e(k.mus,it.mus?k.on:k.off,()=>{it.mus=!it.mus,t()}),e(k.gfx,it.q===2?k.hi:k.lo,()=>{it.q=3-it.q,se.q=it.q,se.dyn=1,Pi(),t()}),e(k.lang,js[it.lang],()=>{let r=yn(`<h2>${k.lang}</h2>`,[],"set");for(let a in js){let o=Ae("button","ln",`<span>${js[a]}</span><b>${a===it.lang?"\u25CF":""}</b>`);o.onclick=()=>{Fe("tap"),Nd(a),ih()},r.append(o)}}),e(k.wipe,"",()=>yn(`<h2>${k.wipe2}</h2>`,[[k.wipe,()=>{Qi.del(_l),P=Ui(),Zt(),Ys(),se.city!=="ny"?ns("ny"):Un().forEach(r=>se.set(r.id,0)),vt(),Yr()}],[k.cancel,Zt,1]]));let n=Ae("div","acts"),s=Ae("button","pri",k.close);s.onclick=()=>{Fe("tap"),Zt()},n.append(s),i.append(n)}function Nd(i){it.lang=i,k=Ks[i],Qi.set("skyline-opt",it);try{localStorage.setItem("quxo-lang",i==="zh"?"zh-Hans":i)}catch{}Id(),ts?(vt(),Yr()):(Od(),Pi())}function Yr(){let i=Qe("#tut");i.hidden=!ts||P.tut>2,!i.hidden&&(i.textContent=k.tut[P.tut])}function Yv(){let i=Un().filter(r=>P.lv[r.id]);if(!i.length){es=20;return}let e=Object.keys(Cl).filter(r=>!ra[r]||ra[r]===se.city),t=e.filter(r=>ra[r]),n=t.length&&Math.random()<.4?Hs(t):Hs(e),s=Hs(i.slice(-4)).id;Bt={k:n,id:s,t:24,e:Ae("button","evb",`<i></i><span>${k.ev[n][0]}</span>`)},Bt.e.onclick=$v,Qe("#fx").append(Bt.e),Fe("bell"),n==="black"&&se.dark(s,1),se.focus(s)}function Ys(){Bt&&(Bt.e.remove(),se.dark(Bt.id,0),Bt=null,es=55+Math.random()*45)}function $v(){let{k:i,id:e}=Bt,t=Cl[i],[n,s,r,a,o,l]=k.ev[i],c=rh(),h=P.own.piano?.1:0,f=p=>Math.min(P.cash,c*(p.c||p.l||0)),u=p=>Math.max(12,c*(p.cash||0)),g=p=>Math.min(.95,(p.p||0)+h);Bt.e.remove(),Bt.t=1e9;let v=(p,d)=>{Fe(d?"mile":"bad"),P.cnt.ev++,yn(`<h2>${n}</h2><p>${p}</p>`,[[k.ok,()=>{Zt(),vt()},1]]),Ys(),kt()},y=yn(`<div class="pic" style="${vl(e,null,.375)}"></div><h2>${n}</h2><p>${s}</p>`,[],"ev");t.forEach((p,d)=>{let M=Ae("button","opt",`<b>${r[d][0]}</b><span>${Ve(r[d][1],tt(p.cash?u(p):f(p)),Ve(k.luck,Math.round(g(p)*100)))}</span>`);M.onclick=()=>{if(Fe("tap"),p.tap){Zt(),Ys(),P.cnt.ev++,Qt={id:e,t:8,n:0,v:Math.max(2,c*2.2)},se.focus(e),_n(r[0][1]);return}if(p.cash){let T=u(p);return pi(P,T),xl(e,"+"+tt(T),"g"),v(l,1)}p.c&&(P.cash=Math.max(0,P.cash-f(p)));let C=!p.p||Math.random()<g(p);C&&p.w&&(P.boost.push({b:e,m:p.w[0],t:p.w[1]}),se.flash(e,1)),!C&&p.l&&(P.cash=Math.max(0,P.cash-f(p))),v(p.p?C?a:o:l,C)},y.append(M)})}function oh(){Fe("tap");let i=yn(`<h2>${k.map}</h2>`,[],"trip"),e=0;for(let s of wn)s.city!==se.city&&P.lv[s.id]&&P.mg[s.id]&&(e+=Fi(P,s.id)/On(P,s.id));e&&i.append(Ae("p","",Ve(k.also,tt(e))));for(let s in jn){let r=jn[s].cost,a=P.open[s],o=Ae("div","cty",`<div><b>${k.city[s]}</b><p>${k.cityD[s]}</p></div>`);o.style.backgroundImage=`linear-gradient(90deg,#0b0e15e0 10%,#0b0e1566),url(img/life/${s}.webp)`;let l=Ae("div","two");if(se.city===s)l.append(Ae("span","done",k.here));else{let c=Ae("button","btn"+(a?"":" gh"),a?k.go:k.look);c.onclick=()=>{Zt(),ns(s)},l.append(c)}if(!a){let c=Ae("button","btn"+(P.cash<r?" off":""),`<b>${k.openc}</b>${tt(r)}`);c.onclick=()=>Ud(s),l.append(c)}o.append(l),i.append(o)}let t=Ae("div","acts"),n=Ae("button","",k.close);n.onclick=()=>{Fe("tap"),Zt()},t.append(n),i.append(t)}function Ud(i){let e=jn[i].cost;if(i==="veg"&&!P.open.mia)return _n(k.needMia,"r"),Fe("no");if(P.cash<e)return Fe("no");P.cash-=e,P.open[i]=1,Zt(),Fe("mile"),_n(Ve(k.opened,k.city[i]),"g"),kt(),se.city!==i?ns(i):vt()}var ml=!1;async function ns(i){if(ml||se.city===i)return;ml=!0,Ys(),Qt=null,se.vipE&&(se.vipE.remove(),se.vipE=null),Qe("#fx").innerHTML="";let e=Qe("#sky");e.innerHTML=`<b>${k.city[i]}</b><span>${Ve(k.travel,k.city[i])}</span>`,e.className="on",Fe("whoosh"),await th(420);try{await se.go(i),gl[i]=se.m.th,P.city=i}catch(t){console.error(t)}Un().forEach(t=>se.set(t.id,P.open[i]?fi(P.lv[t.id]):2)),se.fl.fill(0),qt="biz",Pi(),vt(),es=Math.max(es,25),Ws=Math.max(Ws,15),await th(200),e.className="",ml=!1,kt()}async function Jv(){let{lot:i}=xn,e=Math.max(50,rh()*45),t=e*.4,n=!1,s=0,r=!0,a=e*(.7+Math.random()*1.1),o=di.filter(y=>!P.riv[y.id]).slice(0,4).map(y=>k.rivs[y.id][0]);o.length||(o=[k.rivs.augusta[0]]),xn=null,Xs=P.own.heli?105:210,P.cnt.bid++;let l=yn(`<h2>${k.lots[i.id]}</h2><p>${Ve(k.lotFx,i.m)}</p><div class="price"></div><p class="who"></p>`,[],"auc"),c=Ae("div","acts"),h=Ae("button","pri"),f=Ae("button","",k.pass);c.append(h,f),l.append(c);let u=y=>{l.querySelector(".who").textContent=y},g=()=>{l.querySelector(".price").textContent=tt(t);let y=t*1.15;h.innerHTML=Ve(k.bid,tt(y)),h.classList.toggle("off",n||y>P.cash)},v=Hs(o);for(u(Ve(k.other,v,tt(t))),g(),h.onclick=()=>{if(n||t*1.15>P.cash)return Fe("no");t*=1.15,n=!0,s=0,Fe("gavel"),u(k.lead),g()},f.onclick=()=>{r=!1,Fe("tap"),Zt()};r;){if(await th(1050+Math.random()*500),!r)return;if(n&&t*1.12<a&&Math.random()<.8-s*.25){t*=1.06+Math.random()*.1,n=!1,s=0,v=Hs(o),Fe("tap"),u(Ve(k.other,v,tt(t))),g();continue}s++,s===1?u(k.once):s===2?u(k.twice):(r=!1,Fe("gavel"),n&&t<=P.cash?(P.cash-=t,P.lots[i.id]=1,P.cnt.win++,Fe("mile"),yn(`<h2>${k.sold}</h2><p>${Ve(k.won,k.lots[i.id])}</p><p class="hl">${Ve(k.lotFx,i.m)}</p>`,[[k.ok,()=>{Zt(),vt()},1]])):yn(`<h2>${k.sold}</h2><p>${Ve(k.lost,v,tt(t))}</p>`,[[k.ok,()=>{Zt(),vt()},1]]),kt(),vt())}}var kt=()=>{P&&(P.seen=Date.now(),Qi.set(_l,P))};function Zv(i){for(let[e,t]of i)Tn[e].city===se.city&&((On(P,e)>=1||Math.random()<.12)&&xl(e,"+"+tt(t)),P.mg[e]||(se.flash(e,.18),Fe("serve")))}var eh=0;var Hr=0,Cd=0,Rd=0;function Fd(i){if(requestAnimationFrame(Fd),window.HOLD){eh=i;return}let e=i-eh;eh=i;let t=Math.min(.1,e/1e3);if(ts&&!document.hidden){if(Zv(wl(P,Math.min(5,e/1e3))),Ri||(es-=t,Ws-=t),!xn&&ui.some(n=>!P.lots[n.id])&&(Xs-=t)<=0&&!Ri&&P.lv.coffee){let n=ui.filter(s=>!P.lots[s.id]);xn={lot:n[Math.random()*Math.min(3,n.length)|0]},Xs=P.own.heli?105:210,_n(Ve(k.aucNow,k.lots[xn.lot.id])),Fe("gavel"),qt==="deal"&&vt()}if(!Bt&&es<=0&&!Ri&&!Qt&&!ml&&Yv(),Bt&&!Ri)if(Bt.t-=t,Bt.t<=0)Ys();else{let[n,s]=se.anchor(Bt.id),r=se.stage.w;Bt.e.style.transform=`translate(${Math.max(80,Math.min(r-80,n))}px,${Math.max(150,s-46)}px)`}if(Qt&&(Qt.t-=t,se.flash(Qt.id,.15),Qt.t<=0&&(_n(`${Qt.n} \xD7 ${tt(Qt.v)}`,"g"),Qt=null,kt())),Ws<=0&&P.lv.coffee&&(se.callVip(),Fe("horn"),Ws=(80+Math.random()*50)*(P.own.sport?.5:1)),se.vip){se.vipE||(se.vipE=Ae("button","vip",k.vip),se.vipE.onclick=Kv,Qe("#fx").append(se.vipE));let n=se.vip.g.position,[s,r]=se.proj(n.x,n.y,2.6);se.vipE.style.transform=`translate(${s}px,${r}px)`,se.vipE.hidden=s<20||s>se.stage.w-20}else se.vipE&&(se.vipE.remove(),se.vipE=null);if((wd+=t)>2){wd=0;let n=null;if((Sd-=2)<=0){Sd=50+Math.random()*50;let s=Math.random()*5|0,r=Hs(k.news);n={i:s,v:r[1]*(.12+Math.random()*.3)},(P.cnt.trade||qt==="deal")&&_n(Ve(r[0],k.stks[rs[s].id]),r[1]>0?"g":"r")}Tl(P,n),qt==="deal"&&!Ri&&vt()}if((Rd+=t)>.1){Rd=0,qr();for(let[n,s]of sa)!P.ach[n]&&s(P)&&(P.ach[n]=1,_n(Ve(k.achGot,k.achs[n]),"g"),Fe("mile"))}(Cd+=t)>5&&(Cd=0,kt())}se.step(t),e>36&&e<400?Hr++:Hr=Math.max(0,Hr-.5),Hr>70&&(se.dyn||1)>.55&&!window.FAST&&(se.dyn=(se.dyn||1)*.8,Pi(),Hr=0)}function Kv(){let i=Math.max(15,rh()*40)*(P.own.coupe?2:1);pi(P,i),P.cnt.vip++,_n(Ve(k.vipGot,tt(i)),"g"),Fe("mile"),se.s.remove(se.vip.g),se.cars=se.cars.filter(e=>e!==se.vip),se.vip=null,qr()}function Od(){document.body.classList.add("ttl");let i=Qi.get(_l),e=Ae("section","",`<div><h1>${k.title}</h1><p>${k.sub}</p><div class="tb"></div><div class="lg">${Object.entries(js).map(([n,s])=>`<button data-l="${n}">${s}</button>`).join("")}</div><small>${k.note}</small></div>`);e.id="title";let t=Ae("button","pri",i&&i.v===1&&i.life>0?k.cont:k.play);t.onclick=jv,e.querySelector(".tb").append(t),e.querySelectorAll(".lg button").forEach(n=>{n.classList.toggle("on",n.dataset.l===it.lang),n.onclick=()=>{n.dataset.l!==it.lang&&Nd(n.dataset.l)}}),document.body.append(e)}function jv(){jc(),Qc(it.snd,it.mus),Fe("mile");let i=Qi.get(_l);P=i&&i.v===1?Object.assign(Ui(),i,{lv:{...Ui().lv,...i.lv}}):Ui(),Qe("#title").remove(),document.body.classList.remove("ttl"),Un().forEach(t=>se.set(t.id,fi(P.lv[t.id]))),ts=!0,Pi(),se.tx=0,se.focus("cart"),vt(),Yr(),P.city!=="ny"&&jn[P.city]&&ns(P.city);let e=Math.min(8*3600,(Date.now()-P.seen)/1e3);if(i&&e>60){P.boost=[];let t=os(P)*e*(P.own.speed?1:.5);t>0&&yn(`<h2>${k.back}</h2><p>${Ve(k.backTxt,sh(e))}</p><div class="price">+${tt(t)}</div>`,[[k.claim,()=>{pi(P,t),Zt(),vt(),kt()},1]])}}var ji=null,Xr=0,$s=Qe("#gl");$s.onpointerdown=i=>{ji=[i.clientX,se.tx],Xr=0;try{$s.setPointerCapture(i.pointerId)}catch{}};$s.onpointermove=i=>{if(!ji)return;let e=i.clientX-ji[0];Xr=Math.max(Xr,Math.abs(e)),Xr>6&&se.over>4&&(se.tx=ji[1]-e*2/se.over)};$s.onpointerup=i=>{if(ji&&Xr<=6&&ts){let e=se.pick(i.clientX,i.clientY);if(e&&(P.lv[e]&&ah(e),qt==="biz")){let t=Qe(`.row[data-id=${e}]`);t&&(t.scrollIntoView({block:"nearest",behavior:"smooth"}),t.classList.remove("hi"),t.offsetWidth,t.classList.add("hi"))}}ji=null};$s.onpointercancel=()=>ji=null;addEventListener("resize",()=>se&&Qe("#panel")&&Pi());addEventListener("pagehide",kt);document.addEventListener("visibilitychange",()=>{document.hidden&&kt()});(async()=>{let i=Ae("div","","<b>SKYLINE</b><i></i>");i.id="ld",document.body.append(i),se=new dl($s),se.q=it.q,window.G={get S(){return P},V:se,C:El,get ev(){return Bt},set evT(e){es=e},set vipT(e){Ws=e},set aucT(e){Xs=e},get auc(){return xn},draw:vt,goCity:ns,travel:oh,set tab(e){qt=e},get modal(){return Ri}},await se.init("ny",e=>i.querySelector("i").style.width=e*100+"%"),gl.ny=se.m.th;for(let e of["mia","veg"])fetch(`img/${e}/scene.json`).then(t=>t.json()).then(t=>gl[e]=t.th);Id(),Un().forEach(e=>se.set(e.id,3)),Od(),Pi(),se.tx=-.05,i.remove(),window.READY=1,requestAnimationFrame(Fd)})().catch(i=>{console.error(i);let e=Qe("#ld");e&&(e.innerHTML="<b>Could not load. Please refresh.</b>")});
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/

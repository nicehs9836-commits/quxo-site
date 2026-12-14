'use strict'
const labels='title warning rates wallet connect disconnect pay get balance review history reset empty note confirm cancel invalid low done resetAsk remaining'.split(' ')
const translations={
en:'Purchase simulator|Practice with a simulated wallet. No real funds, signatures or tokens are involved.|Example rates only|Demo wallet|Connect demo|Disconnect demo|You pay|You receive|Demo holdings|Review simulation|Simulated orders|Reset demo|No simulated orders yet.|Stored in this tab only. Network fees are excluded. These are not on-chain receipts.|Confirm simulation|Cancel|Enter a positive amount. Maximum decimals|Insufficient demo balance.|Simulation complete|Reset all balances and remove simulated orders?|Remaining',
ko:'모의 구매|가상 지갑으로 연습합니다. 실제 결제, 서명, 토큰 전송은 없습니다.|계산 예시 · 실제 시세 아님|가상 지갑|가상 지갑 연결|가상 지갑 해제|모의 결제액|예상 수령량|모의 보유량|모의 주문 검토|모의 주문 내역|초기화|아직 모의 주문이 없습니다.|이 탭에만 저장됩니다. 네트워크 수수료는 제외하며 실제 거래 증빙으로 쓸 수 없습니다.|모의 구매 확정|취소|0보다 큰 금액을 입력하세요. 소수점 허용 자릿수|가상 잔액이 부족합니다.|모의 구매 완료|잔액을 초기화하고 모의 주문 내역을 지울까요?|남은 잔액',
'zh-Hans':'模拟购买|使用模拟钱包练习。不会付款、签名或转移真实代币。|示例汇率，非实时行情|模拟钱包|连接模拟钱包|断开模拟钱包|模拟支付|预计收到|模拟持仓|查看模拟订单|模拟订单记录|重置|暂无模拟订单。|仅保存在此标签页，不含网络费用。此记录不是链上凭证。|确认模拟购买|取消|请输入正数。最大小数位数|模拟余额不足。|模拟购买完成|重置余额并清除模拟订单？|余额',
ja:'購入シミュレーション|練習用ウォレットを使用します。実際の決済、署名、トークン送金はありません。|計算用の参考レート|練習用ウォレット|練習用に接続|接続を解除|支払額|受取予定数量|仮想保有量|模擬注文を確認|模擬注文履歴|リセット|模擬注文はまだありません。|このタブ内のみで保存し、手数料は含みません。実際の取引証明ではありません。|模擬購入を確定|キャンセル|正の数を入力してください。小数点以下の最大桁数|練習用残高が不足しています。|模擬購入完了|残高と模擬注文履歴をリセットしますか？|残高',
es:'Simulador de compra|Practica con una cartera ficticia. Sin pagos, firmas ni transferencias reales.|Tipos de cambio de ejemplo|Cartera ficticia|Conectar demo|Desconectar|Pagas|Recibes|Saldo simulado|Revisar simulación|Pedidos simulados|Reiniciar|No hay pedidos simulados.|Solo se guarda en esta pestaña. No incluye comisiones de red ni acredita transacciones reales.|Confirmar simulación|Cancelar|Introduce un importe positivo. Máximo de decimales|Saldo simulado insuficiente.|Simulación completada|¿Restablecer saldos y borrar los pedidos simulados?|Saldo restante',
fr:'Simulateur d’achat|Utilisez un portefeuille fictif. Aucun paiement, aucune signature ni aucun transfert réel.|Taux fictifs|Portefeuille fictif|Connecter la démo|Déconnecter|Vous payez|Vous recevez|Solde fictif|Vérifier la simulation|Achats simulés|Réinitialiser|Aucun achat simulé.|Données limitées à cet onglet. Frais de réseau exclus. Aucun justificatif de transaction réelle.|Confirmer la simulation|Annuler|Saisissez un montant positif. Décimales maximum|Solde fictif insuffisant.|Simulation terminée|Réinitialiser les soldes et effacer les achats simulés ?|Solde restant'
}
const units={SOL:9,USDT:6,QUXO:9}
const factor=a=>10n**BigInt(units[a])
function fmt(n,a){
 const base=factor(a),tail=(n%base).toString().padStart(units[a],'0').replace(/0+$/,'')
 return String(n/base)+(tail?'.'+tail:'')
}

const marketURL='https://data-api.binance.vision/api/v3/trades?symbol=SOLUSDT&limit=1'
function priceUnits(price){
 if(typeof price!=='string'||!/^\d{1,8}(\.\d{1,8})?$/.test(price))return 0n
 const [a,b='']=price.split('.')
 return BigInt(a+b.padEnd(8,'0'))
}
function validTrade(trade,now){
 return !!trade&&Number.isSafeInteger(trade.time)&&Number.isSafeInteger(now)&&trade.time<=now&&now-trade.time<30000&&priceUnits(trade.price)>0n
}
function marketClock(trade,serverTime,wall,elapsed){
 if(!Number.isSafeInteger(serverTime)||Math.abs(serverTime-wall)>60000||elapsed<0||elapsed>6500||!validTrade(trade,serverTime))return null
 const upper=serverTime+Math.ceil(elapsed)
 return validTrade(trade,upper)?upper:null
}
function displayRate(rate){return '1 SOL = '+rate.replace(/(\.\d*?)0+$/,'$1').replace(/\.$/,'')+' USDT'}
function validOrder(o,live,now){
 if(!o||!Number.isSafeInteger(o.until)||!Number.isSafeInteger(now)||now>=o.until||now<o.until-30000)return false
 if(o.asset==='USDT')return true
 return o.asset==='SOL'&&validTrade(live,now)&&validTrade({time:o.tradeTime,price:o.rate},now)&&o.until===o.tradeTime+30000&&live.time>=o.tradeTime
}
function quote(raw,a,bal,rate){
 const s=raw.trim().replace(',','.'),[whole,frac='']=s.split('.')
 if(!/^([0-9]+([.][0-9]*)?|[.][0-9]+)$/.test(s)||frac.length>units[a]||s.length>32)return {error:'invalid'}
 const pay=BigInt(whole||0)*factor(a)+BigInt(frac.padEnd(units[a],'0'))
 if(!pay)return {error:'invalid'}
 if(pay>bal)return {error:'low'}
 const price=a==='SOL'?priceUnits(rate):100000000n
 if(!price)return {error:'missing'}
 const get=pay*price*1000n*factor('QUXO')/(factor(a)*100000000n)
 return get?{pay,get}:{error:'invalid'}
}
if(typeof document==='undefined')module.exports={marketClock,validOrder,validTrade,quote,fmt,translations,labels}
else{
 const $=id=>document.getElementById(id)
 let t,asset='SOL',connected=false,pending=null
 let key='quxo-sim-v3', identity='', provider=null, busy=false
 const prompts={
 en:['Optional Phantom connection uses only your public address. All balances and orders are simulated.','Connect Phantom','Disconnect Phantom','Open in Phantom or install its extension.','Connection unavailable. You can still use the demo wallet.'],
 ko:['Phantom은 공개 주소만 확인합니다. 잔액과 주문은 모두 가상입니다.','Phantom 연결','Phantom 해제','Phantom 앱 브라우저에서 열거나 확장 프로그램을 설치하세요.','연결하지 못했습니다. 가상 지갑으로도 체험할 수 있습니다.'],
 'zh-Hans':['Phantom 仅用于显示公开地址。所有余额和订单均为模拟。','连接 Phantom','断开 Phantom','请在 Phantom 中打开，或安装扩展程序。','连接失败，可使用模拟钱包。'],
 ja:['Phantom では公開アドレスのみを確認します。残高と注文はすべて架空です。','Phantom に接続','Phantom を解除','Phantom アプリで開くか拡張機能を入れてください。','接続できません。練習用ウォレットも利用できます。'],
 es:['Phantom solo muestra tu dirección pública. Todos los saldos y pedidos son ficticios.','Conectar Phantom','Desconectar Phantom','Abre la página en Phantom o instala la extensión.','Conexión fallida. Puedes usar la cartera ficticia.'],
 fr:['Seule l’adresse publique de Phantom est utilisée. Soldes et commandes sont fictifs.','Connecter Phantom','Déconnecter Phantom','Ouvrez la page dans Phantom ou installez son extension.','Connexion impossible. Le portefeuille fictif reste disponible.']}
 const promptText=()=>prompts[$('language').value]
 const short=()=>identity.slice(0,5)+'…'+identity.slice(-5)

 const ui={
 en:['Simulation price · no sale','SOL quote unavailable. Retrying automatically.','Quote expires in','Quote expired. Close and review again.','Checking SOL/USDT…'],
 ko:['모의 단가 · 실제 판매 없음','SOL 시세 확인 불가 · 자동 재시도 중','견적 남은 시간','견적이 만료됐습니다. 닫고 다시 검토하세요.','SOL/USDT 조회 중…'],
 'zh-Hans':['模拟单价 · 不提供销售','无法获取 SOL 行情，正在重试。','报价剩余时间','报价已过期，请关闭后重新查看。','正在查询 SOL/USDT…'],
 ja:['模擬単価 · 実際の販売なし','SOL 価格取得失敗。再試行中。','見積もりの残り時間','期限切れです。閉じて再度確認してください。','SOL/USDT 取得中…'],
 es:['Precio simulado · sin venta','Cotización SOL no disponible. Reintentando.','Tiempo restante','Cotización caducada. Cierra y revisa de nuevo.','Consultando SOL/USDT…'],
 fr:['Prix simulé · aucune vente','Cours SOL indisponible. Nouvel essai en cours.','Temps restant','Devis expiré. Fermez et vérifiez à nouveau.','Recherche du cours SOL/USDT…']}
 const txt=()=>ui[$('language').value]
 let live=null,initial=true,orders=[]
 let clock=null
 const quoteNow=assetName=>assetName==='SOL'&&clock?clock.server+Math.max(0,Date.now()-clock.wall,Math.ceil(performance.now()-clock.tick)):Date.now()
 const current=()=>validTrade(live,quoteNow('SOL'))?live.price:null
 let sequence=0
 async function poll(){
  if(document.hidden)return
  const request=++sequence
  try{
   const opts={cache:'no-store',credentials:'omit',referrerPolicy:'no-referrer',signal:AbortSignal.timeout(6500)}
   const res=await fetch(marketURL,opts)
   if(!res.ok)throw Error()
   const [trade]=await res.json()
   if(request!==sequence)return
   const startTick=performance.now()
   const timeResponse=await fetch('https://data-api.binance.vision/api/v3/time',opts)
   if(!timeResponse.ok)throw Error()
   const {serverTime}=await timeResponse.json()
   if(request!==sequence)return
   const tick=performance.now(),wall=Date.now()
   const checked=marketClock(trade,serverTime,wall,tick-startTick)
   if(checked===null||(live&&trade.time<live.time))throw Error()
   const server=clock?Math.max(checked,quoteNow('SOL')):checked
   if(!validTrade(trade,server))throw Error()
   clock={server,wall,tick}
   live=trade
  }catch{if(request!==sequence)return;live=null;if(pending?.asset==='SOL')pending.until=0}
  initial=false;updatePrice();countdown()
 }
 function updatePrice(){
  $('ticker').textContent=current()?displayRate(live.price):initial?txt()[4]:txt()[1]
  $('stamp').textContent='Binance · SOL/USDT · '+(current()?new Date(live.time).toLocaleTimeString($('language').value):'—')
  if(asset==='SOL'&&!pending){
    const q=quote($('amount').value,asset,balances()[asset],current())
    $('review').disabled=busy||!connected||!!q.error
    $('result').textContent=q.error?'0':fmt(q.get,'QUXO')
    if(!current())$('message').textContent=initial?txt()[4]:txt()[1]
    else if($('message').dataset.waiting==='yes')$('message').textContent=''
    $('message').dataset.waiting=current()?'no':'yes'
  }
 }
 function countdown(){
  if(!pending||pending==='reset')return
  const now=quoteNow(pending.asset)
  if(!validOrder(pending,live,now))pending.until=0
  $('confirm').disabled=!pending.until
  $('timer').textContent=pending.until?txt()[2]+' · '+Math.ceil((pending.until-now)/1000)+' s':txt()[3]
 }

 function balances(){
  const b={SOL:2n*factor('SOL'),USDT:500n*factor('USDT'),QUXO:0n}
  for(const o of orders){
   const q=quote(o.raw,o.asset,b[o.asset],o.rate)
   if(q.error)throw Error()
   b[o.asset]-=q.pay;b.QUXO+=q.get
  }
  return b
 }
 try{orders=JSON.parse(sessionStorage.getItem(key)||'[]');if(!Array.isArray(orders)||orders.some(o=>!['SOL','USDT'].includes(o.asset)))throw Error();balances()}catch{orders=[]}
 function refresh(){
  if(asset==='SOL'&&!current())$('message').dataset.waiting='yes'
  $('phantom').disabled=busy
  $('connect').disabled=busy||!!identity
  $('connect').hidden=!!identity
  $('phantom').textContent=promptText()[identity?2:1]
  $('identity').textContent=identity?short():''
  $('hint').textContent=promptText()[0]

  const b=balances()
  $('connect').textContent=connected?t.disconnect:t.connect
  $('sol').setAttribute('aria-pressed',asset==='SOL')
  $('usdt').setAttribute('aria-pressed',asset==='USDT')
  $('unit').textContent=asset
  $('balance').textContent=fmt(b.QUXO,'QUXO')+' QUXO'
  $('available').textContent=t.remaining+' · '+fmt(b[asset],asset)+' '+asset
  const raw=$('amount').value,q=quote(raw,asset,b[asset],current())
  $('result').textContent=q.error?'0':fmt(q.get,'QUXO')
  $('message').textContent=raw&&q.error?(t[q.error]||txt()[1])+(q.error==='invalid'?' · '+units[asset]:''):''
  $('review').disabled=busy||!connected||!!q.error
 }
 function history(){
  $('empty').hidden=orders.length>0
  $('rows').replaceChildren()
  orders.slice().reverse().forEach((o,i)=>{
   const row=document.createElement('div'),info=document.createElement('span'),value=document.createElement('b')
   row.className='item'
   info.textContent='DEMO #'+(orders.length-i)+' · '+new Date(o.time).toLocaleString($('language').value)
   value.textContent=o.raw+' '+o.asset+' → '+fmt(quote(o.raw,o.asset,10n**20n,o.rate).get,'QUXO')+' QUXO'
   if(o.asset==='SOL')info.textContent+=' · '+displayRate(o.rate);row.append(info,value);$('rows').append(row)
  })
 }
 function lang(){
  const code=$('language').value,words=translations[code].split('|')
  t=Object.fromEntries(labels.map((l,i)=>[l,words[i]]))
  t.rates=txt()[0];if(identity)t.wallet='Phantom · Solana'
  try{localStorage.setItem('quxo-lang',code)}catch{}
  document.documentElement.lang=code;document.title='QUXO · '+t.title
  document.querySelectorAll('[data-t]').forEach(e=>e.textContent=t[e.dataset.t])
  refresh();history();updatePrice()
 }
 $('language').onchange=lang
 $('connect').onclick=()=>{connected=!connected;refresh();if(connected)$('amount').focus()}
 for(const a of ['SOL','USDT'])$(a.toLowerCase()).onclick=()=>{if(a!==asset){asset=a;$('amount').value='';refresh()}}
 $('amount').oninput=refresh
 document.querySelectorAll('[data-part]').forEach(e=>e.onclick=()=>{$('amount').value=fmt(balances()[asset]*BigInt(e.dataset.part)/100n,asset);refresh()})
 function openReview(reset){
  $('summary').replaceChildren();$('timer').textContent='';$('confirm').disabled=false
  if(reset){pending='reset';$('heading').textContent=t.resetAsk;$('confirm').textContent=t.reset}
  else{
   const now=quoteNow(asset),snap=asset==='SOL'&&validTrade(live,now)?live:null
   const b=balances(),q=quote($('amount').value,asset,b[asset],snap?.price)
   if(!connected||q.error)return
   pending={asset,raw:fmt(q.pay,asset),identity,rate:snap?.price??null,tradeTime:snap?.time,until:(snap?.time??now)+30000};countdown()
   $('heading').textContent=t.review;$('confirm').textContent=t.confirm
   for(const [name,val] of [[t.wallet,identity||'QUXO DEMO 01'],...(pending.rate?[['SOL/USDT',displayRate(pending.rate)]]:[]),[t.pay,pending.raw+' '+asset],[t.get,fmt(q.get,'QUXO')+' QUXO'],[t.remaining,fmt(b[asset]-q.pay,asset)+' '+asset]]){
    const r=document.createElement('div'),v=document.createElement('b')
    r.className='line';r.textContent=name;v.textContent=val;r.append(v);$('summary').append(r)
   }
  }
  $('modal').showModal();$('cancel').focus()
 }
 $('review').onclick=()=>openReview(false)
 $('reset').onclick=()=>openReview(true)
 $('modal').onclose=()=>{pending=null;updatePrice()}
 $('cancel').onclick=()=>$('modal').close()
 $('confirm').onclick=()=>{
  const order=pending
  if(!order)return; if(order!=='reset'&&!validOrder(order,live,quoteNow(order.asset))){countdown();return}
  pending=null;$('modal').close()
  if(order==='reset'){orders=[];connected=!!identity;asset='SOL'}
  else{
   if(order.identity!==identity||(identity&&provider?.publicKey?.toString()!==identity))return detach()
   if(!connected||order.asset!==asset||quote(order.raw,asset,balances()[asset],order.rate).error)return
   orders.push({asset:order.asset,raw:order.raw,rate:order.rate,time:Date.now()})
  }
  try{if(!identity)sessionStorage.setItem(key,JSON.stringify(orders))}catch{}
  $('amount').value='';refresh();history()
  if(order!=='reset')$('message').textContent=t.done+' · DEMO #'+orders.length
 }

 function switchMode(address){
  pending=null
  if($('modal').open)$('modal').close()
  identity=address;connected=!!address
  orders=[];$('amount').value='';asset='SOL'
  if(!address){try{orders=JSON.parse(sessionStorage.getItem(key)||'[]');if(!Array.isArray(orders)||orders.some(o=>!['SOL','USDT'].includes(o.asset)))throw Error();balances()}catch{orders=[]}}
  lang()
 }
 function detach(){switchMode('')}
 function wallet(){
  const p=window.phantom?.solana
  if(!p?.isPhantom)return null
  if(p!==provider){
   provider=p
   p.on('disconnect',detach)
   p.on('accountChanged',k=>{if(identity&&k?.toString()!==identity)detach()})
  }
  return p
 }
 $('phantom').onclick=async()=>{
  if(busy)return
  const p=wallet()
  if(!p){$('message').textContent=promptText()[3];return}
  busy=true;refresh()
  let failed=false
  try{
   if(identity){await p.disconnect();detach()}
   else{
    const response=await p.connect()
    const a=response.publicKey.toString()
    if(!/^[1-9A-HJ-NP-Za-km-z]{32,44}$/.test(a)||p.publicKey?.toString()!==a)throw Error()
    switchMode(a)
   }
  }catch{failed=true}
  finally{busy=false;refresh();if(failed)$('message').textContent=promptText()[4]}
 }
 let preferred=new URLSearchParams(location.search).get('lang')
 if(!preferred)try{preferred=localStorage.getItem('quxo-lang')}catch{}
 if(Object.hasOwn(translations,preferred))$('language').value=preferred
 lang()
 poll()
 setInterval(poll,10000)
 setInterval(()=>{if(live&&!current()){live=null;updatePrice()}countdown()},500)
 document.addEventListener('visibilitychange',()=>{if(!document.hidden){updatePrice();countdown();poll()}})
}
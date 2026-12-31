// QUXO hold rewards. A lot is one presale purchase (or a part of it): a = amount in the smallest unit, t = bought, q = left the wallet (0 = still there).
// Total reward: 5% after 1 month, 2% more each month, 50% after 12. The last 25% is paid in three parts: months 12, 13 and 14.
const HOLD={START:Date.UTC(2027,4,1),
 add(t,n){const d=new Date(t),e=new Date(Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n+1,0)).getUTCDate();return Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+n,Math.min(d.getUTCDate(),e),d.getUTCHours(),d.getUTCMinutes(),d.getUTCSeconds())},
 months(t,now){if(now<t)return 0;const a=new Date(t),b=new Date(now);let n=(b.getUTCFullYear()-a.getUTCFullYear())*12+b.getUTCMonth()-a.getUTCMonth();while(n>0&&HOLD.add(t,n)>now)n--;return n},
 pct:m=>m<1?0:m<12?3+2*m:50,
 lot(l,now){const a=BigInt(l.a),m=HOLD.months(l.t,l.q||now),v=HOLD.months(l.t,now),all=a*BigInt(HOLD.pct(m))/100n
  return{m,pct:HOLD.pct(m),all,pay:m<12?all:a*BigInt(25*3+25*Math.min(3,v-11))/300n,next:l.q||m>=12?0:HOLD.add(l.t,m+1),up:l.q||m>=12?0n:a*BigInt(HOLD.pct(m+1)-HOLD.pct(m))/100n}}}
if(typeof module!=='undefined')module.exports=HOLD

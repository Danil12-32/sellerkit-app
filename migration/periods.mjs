const day=86400000, offset=10800000;
export function schedule(old,plan,now){
 const start=Math.max(now,old?.trial?0:old?.until||0);
 const periods=(old?.periods||[]).filter(p=>p.end>now);
 for(let i=0;i<plan.days;i+=30){
  periods.push({start:start+i*day,end:start+Math.min(i+30,plan.days)*day,
   days:plan.days,limit:plan.limit,daily:plan.daily,used:0});
 }
 return {...old,periods,lastPaidDays:plan.days,until:start+plan.days*day,trial:false,
  credits:old?.trial?0:old?.credits||0,paidBefore:true,accessStartedAt:old?.until>now?old.accessStartedAt||now:now};
}
export function quota(a,now){
 const p=a.periods?.find(p=>p.start<=now&&now<p.end);
 if(!p)return null;
 const date=Math.floor((now+offset)/day);
 const today=a.date===date?a.today||0:0;
 const remaining=Math.max(0,Math.min(p.daily-today,p.limit-p.used));
 return {days:p.days,start:p.start,periodEnd:p.end,limit:p.limit,used:p.used,dailyLimit:p.daily,today,date,remaining,
 resetAt:p.used>=p.limit?p.end:Math.min(p.end,(date+1)*day-offset)};
}
export function take(a,now){
 const q=quota(a,now);
 if(!q||!q.remaining)return false;
 a.periods.find(p=>p.start===q.start).used++;
 a.date=q.date;a.today=q.today+1;
 return {start:q.start,date:q.date};
}
export function release(a,ticket){
 const p=a.periods?.find(p=>p.start===ticket.start);
 if(p&&p.used)p.used--;
 if(a.date===ticket.date&&a.today)a.today--;
}

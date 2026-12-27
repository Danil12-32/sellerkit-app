from pathlib import Path
import re,json,sys
root=Path(sys.argv[1])
def replace(s,a,b):
 assert s.count(a)==1,a
 return s.replace(a,b)
def section(s,a,b,new):
 i=s.index(a);j=s.index(b,i)
 return s[:i]+new+s[j:]
p=root/'platega.mjs'
prices=json.loads(Path(__file__).with_name('prices.json').read_text())
p.write_text(replace(p.read_text(),'export const plans = Object.freeze({','export const currentPlans = '+json.dumps(prices)+';\nexport const plans = Object.freeze({\n  ...currentPlans,'))
p=root/'billing.mjs'
s="""import {currentPlans} from './platega.mjs';
import {quota,schedule,take,release} from './periods.mjs';
"""+p.read_text()
s=replace(s,'if (!Object.hasOwn(plans, planId)','if (!Object.hasOwn(currentPlans, planId)')
s=re.sub('const WEB_PLANS = .*','const WEB_PLANS = new Set(Object.keys(currentPlans));',s)
s=re.sub('const STAR_PRICES = .*','const STAR_PRICES = Object.fromEntries(Object.entries(currentPlans).map(([k,v])=>[k,v.stars]));',s)
s=section(s,'    const credits = (previous?.credits','    const referralKey',"""    if(plan.limit)await write(tx,key,schedule(previous,plan,now));
    else await write(tx,key,{...previous,until:term.until,credits:(previous?.credits??15)+plan.credits,trial:false,paidBefore:true,lastPaidDays:plan.days,accessStartedAt:accessStartedAt(previous,now)});
""")
s=replace(s,'  return !account ? trialBalance()',"""  if(account?.periods){
    const usage=quota(account,Date.now());
    const {periods,...safe}=account;
    return {...safe,usage,credits:usage?usage.remaining:account.credits};
  }
  return !account ? trialBalance()""")
s=replace(s,'    const account = await balance(tx,id);',"""    const account = await read(tx,key)||trialBalance();
    const now=Date.now();if(quota(account,now)){
      const ticket=take(account,now);
      if(ticket)await write(tx,key,account);
      return ticket;
    }""")
s=replace(s,'refund(sql,id)','refund(sql,id,ticket)')
s=replace(s,'    if (account && (account.trial',"""    if(ticket?.start&&account){
      release(account,ticket);
      return write(tx,'user:'+id,account);
    }
    if (account && (account.trial""")
p.write_text(s)
p=root/'index.js';s=p.read_text()
s=replace(s,'billing.refund(await ydbQuery(), String(telegramUser.id))','billing.refund(await ydbQuery(), String(telegramUser.id),reserved)')
s=replace(s,'    available: account.trial','    usage:account.usage,\n    available: account.trial')
s=replace(s,'  let usage;\n  try {\n    const access = await designerAccess(user);',"""  let usage,ticket,delivered=false;
  try {
    const access = await designerAccess(user);
    if(access.usage&&body.action==='assistant_access')return response(200,{...access,dailyLimit:access.usage.dailyLimit},origin);""")
s=section(s,'    const quota = await designerQuestionQuota','    const result = await fetch',"""    if(access.usage){
      const db=await ydbQuery();
      ticket=await billing.reserve(db,String(user.id));
      usage=(await billing.balance(db,String(user.id))).usage||access.usage;
      if(!ticket)return response(429,{error:'ASSISTANT_LIMIT',resetAt:usage.resetAt,usage},origin);
    }else{
      const q=await designerQuestionQuota(String(user.id),{reserve:true});
      usage=q.usage;
      if(!q.reserved)return response(429,{error:'ASSISTANT_LIMIT',resetAt:usage.resetAt,usage},origin);
    }
""")
s=replace(s,'    return response(200, {\n      answer: (reply','    delivered=true;\n    return response(200, {\n      answer: (reply')
s=replace(s,'{ error: timeout ? "ASSISTANT_TIMEOUT" : "ASSISTANT_UNAVAILABLE", usage }, origin);\n  }','''{ error: timeout ? "ASSISTANT_TIMEOUT" : "ASSISTANT_UNAVAILABLE", usage:ticket?undefined:usage }, origin);
  }finally{
    if(ticket&&!delivered)await billing.refund(await ydbQuery(),String(user.id),ticket);
  }''')
s=replace(s,'const [description, label] = labels[sellerLanguage(order.language)];',"""const [oldDescription,label]=labels[sellerLanguage(order.language)];
  const description=order.limit?order.days+' дн. · '+order.limit+' ИИ-запросов за '+Math.min(30,order.days)+' дн. · до '+order.daily+' в день':oldDescription;""")
s=s.replace('15 генераций без срока действия','15 ИИ-запросов без срока действия').replace('carryoverAvailable:true','carryoverAvailable:!access.usage')
p.write_text(s)
import shutil
for f in ['periods.mjs','periods.test.mjs']:
 shutil.copyfile(Path(__file__).with_name(f),root/f)

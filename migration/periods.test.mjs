import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { test } from "node:test";
import * as billing from "./billing.mjs";
import { currentPlans, plans } from "./platega.mjs";

function fakeDatabase() {
  const records = new Map();
  const sql = ([statement]) => {
    const args = {};
    const query = {
      parameter(name, text) { args[name] = text.value; return query; },
      then(resolve, reject) {
        return Promise.resolve().then(() => {
          if (statement.includes("SELECT record")) {
            return [records.has(args.id) ? [{ record: records.get(args.id) }] : []];
          }
          assert.match(statement, /UPSERT INTO sellerkit_billing/);
          records.set(args.id, args.value);
          return [];
        }).then(resolve, reject);
      },
    };
    return query;
  };
  sql.begin = callback => callback(sql);
  return sql;
}

for (const [planId, amount] of Object.entries(currentPlans).map(([k,v])=>[k,v.stars])) {
  test(`Stars: ${planId} issues access after confirmation, once`, async () => {
    const sql = fakeDatabase();
    const userId = "567891";
    const order = await billing.createStarOrder(sql, userId, planId, "de");
    assert.equal(order.amount, amount);
    const payment = { currency: "XTR", total_amount: amount, telegram_payment_charge_id: randomUUID() };
    assert.equal(await billing.verifyStarCheckout(sql, order.orderId, "567892", payment), false);
    assert.equal(await billing.verifyStarCheckout(sql, order.orderId, userId, payment), true);
    assert.equal((await billing.balance(sql, userId)).trial, true);
    await billing.settleStars(sql, order.orderId, userId, payment);
    const account = await billing.balance(sql, userId);
    assert.equal(account.credits, plans[planId].daily);
    assert.ok(account.until >= Date.now() + plans[planId].days * 86400000 - 1000);
    await billing.settleStars(sql, order.orderId, userId, payment);
    assert.deepEqual(await billing.balance(sql, userId), account);
    await assert.rejects(billing.settleStars(sql, order.orderId, userId, { ...payment, total_amount: amount + 1 }), /PAYMENT_MISMATCH/);
  });
}
import {schedule,take,release,quota} from './periods.mjs';
globalThis.fetch=async()=>({ok:true});
const day=86400000, t=Date.parse("2026-12-31T20:59:59Z");
for(const plan of Object.values(currentPlans)){
 test(plan.days+' days · limits, Moscow reset, renewal and refund',()=>{
 const a=schedule(null,plan,t);
 for(let i=0;i<plan.daily;i++)assert.ok(take(a,t));
 assert.equal(take(a,t),false);
 const renewed=schedule(a,plan,t);
 assert.equal(quota(renewed,t).remaining,0);
 assert.equal(renewed.until,t+2*day*plan.days);
 assert.equal(quota(a,t+1000).today,0);
 assert.equal(quota(a,t+1000).used,plan.daily);
 for(let i=plan.daily;i<plan.limit;i++)assert.ok(take(a,t+day*Math.floor(i/plan.daily)));
 assert.equal(take(a,t+day*(Math.min(30,plan.days)-1)),false);
 if(plan.days>30)assert.equal(quota(a,t+day*30).used,0);
 assert.equal(quota(a,a.until),null);
 const b=schedule({credits:8,until:t+day},plan,t);
 assert.equal(b.credits,8);
 assert.equal(quota(b,t),null);
 release(b,take(b,t+day));
 assert.equal(quota(b,t+day).used,0);
 });
}
test('trial and old checkout',async()=>{
 const sql=fakeDatabase();
 assert.equal((await billing.balance(sql,'12345')).credits,15);
 await assert.rejects(billing.checkout(sql,'12345','mini_v1','manager'),/INVALID_ORDER/);
 await billing.reserve(sql,'12345');
 assert.equal((await billing.balance(sql,'12345')).credits,14);
});
test('shared reserve and refund, including a failed request',async()=>{
 const db=fakeDatabase(),id="123456";
 const o=await billing.createStarOrder(db,id,'pro30_v3','ru');
 await billing.settleStars(db,o.orderId,id,{currency:"XTR",total_amount:o.amount,telegram_payment_charge_id:randomUUID()});
 const ticket=await billing.reserve(db,id);
 assert.equal((await billing.balance(db,id)).usage.used,1);
 await billing.refund(db,id,ticket);
 for(let i=0;i<50;i++)assert.ok(await billing.reserve(db,id));
 assert.equal(await billing.reserve(db,id),false);
 assert.equal((await billing.balance(db,id)).usage.used,50);
});

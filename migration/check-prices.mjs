import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import {createHash} from 'node:crypto';
const read=name=>readFileSync(new URL(name,import.meta.url),'utf8');
const plans=JSON.parse(read('prices.json'));
const root=process.argv[2]||'../';
const terms=read(root+'terms.html');
const app=read(root+'index.html');
const stars=JSON.parse(app.match(/const sellerStarPrices = (.*);/)[1]);
for(const page of [app,read(root+'pay.html')]){
 for(const [,script] of page.matchAll(/<script>([\s\S]*?)<\/script>/g)){
  new Function(script);
  if(page===app)assert.ok(page.includes('sha256-'+createHash('sha256').update(script).digest('base64')));
 }
 const cards=Array.from(page.matchAll(/<label><input type="radio" name="(?:billingPlan|plan)" value="([^"]+)"(.*?)<\/label>/g));
 assert.equal(cards.length,6);
 assert.deepEqual(cards.map(m=>m[1]),Object.keys(plans));
 for(const [,id,card] of cards){
  const p=plans[id];
  assert.ok(card.includes('<b>'+p.rubles+' ₽</b>'));
  assert.ok(card.includes(p.limit+' ИИ-запросов'));
  assert.ok(card.includes('до '+p.daily+' в день'));
  assert.equal(stars[id],p.stars);
  assert.ok(terms.includes(p.days+(p.days===3?' дня':' дней')+' — '+p.rubles+' ₽ или '+p.stars+' Telegram Stars.'));
  assert.equal(card.match(/<em>(.*?)<\/em>/)?.[1],({14:'Выгодно!',30:'Суперцена',180:'Лучшая цена за день'})[p.days]);
 }
}
assert.equal(plans.pro30_v3.rubles,350);
assert.equal(plans.pro30_v3.stars,175);
for(const f of ['personal.js','review.html'])assert.ok(read(root+f).includes('350 ₽'));
console.log('Six prices, Stars, limits, badges, terms, settings, overview and scripts OK');

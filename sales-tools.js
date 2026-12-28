const salesTools=(()=>{
const el=(p,tag,text,cls)=>{const a=document.createElement(tag);if(text)a.textContent=text;if(cls)a.className=cls;p.append(a);return a}
const button=(p,t,fn)=>{const b=el(p,'button',t,'secondary');b.type='button';b.onclick=fn;return b}
const roles=[
['Оптовик','Сравнивает поставщиков. Ждёт цену и сроки.','Здравствуйте! Нужны 500 рюкзаков. Какая цена за партию и когда сможете отгрузить?','Проверяй цену за штуку и всю партию, валюту, срок и условия поставки. Если условия уже даны, переходи к переговорам об объёме и оплате.'],
['Розничный клиент','Сравнивает цены и может уйти подумать.','Здравствуйте! На маркетплейсе такой же термос стоит 490 ₽. Почему у вас дороже?','Сравниваешь термосы. На общие фразы сомневайся, можешь уйти подумать. Если продавец выясняет детали, скажи, что важны объём и герметичность. При ясном объяснении переходи к покупке. Не требуй скидку по кругу.'],
['Недовольный клиент','Получил товар с браком и поставил одну звезду.','Открыла посылку, а контейнер уже с трещиной. Поставила одну звезду. Как будете решать?','Ты покупательница. Хочешь целый контейнер. Если предлагают просто вернуть, уточни замену, кто оплатит пересылку и когда ждать доставку. Если ответили по существу, смягчись и договорись о следующем шаге. На просьбы удалить отзыв вместо решения реагируй негативно.']
];
const cases=[
[
 [roles[0][2],roles[0][3],'Уточни город и дату, к которой нужна партия.'],
 ['Нужно 80 кружек с логотипом к пятнице. Успеете?','Организуешь конференцию. Макет есть, нужен образец перед печатью.','Раздели сроки печати и доставки. Узнай, готов ли макет.'],
 ['Хочу взять 20 футболок на пробу. Дадите цену как за 200?','Откроешь второй магазин, если первая партия продастся. Не обещай объём заранее.','Предложи обсудить скидку на повторную партию.']
],
[
 [roles[1][2],roles[1][3],'Сначала выясни, что сравнивает покупатель, кроме цены.'],
 ['Хочу заказать куртку, но я между двумя размерами. Вдруг не подойдёт?','Хочешь носить поверх свитера. Знаешь замеры старой куртки.','Предложи сравнить замеры с любимой вещью.'],
 ['Часы понравились, но я ещё подумаю.','Ищешь подарок на субботу, сомневаешься в доставке. Раскрой причину, если спросят без давления.','Дай время и мягко уточни, остались ли вопросы.']
],
[
 [roles[2][2],roles[2][3],'Признай проблему и предложи первый шаг. Отзыв пока не обсуждай.'],
 ['Уже третий раз пишу! Где мой заказ? Праздник завтра!','Ты злишься из-за двух ответов без конкретики. Номер заказа уже есть в чате. Ждёшь срока следующей проверки.','Назови время, когда вернёшься с ответом. Не обещай доставку вслепую.'],
 ['Я заказала белые кроссовки, приехали чёрные. Вы вообще смотрите, что отправляете?!','Тебе нужна белая пара к поездке. Если не успеют, хочешь возврат. Смягчись при понятном плане действий.','Покажи, что понял ошибку, и уточни, актуальна ли замена.']
],
[
 ['Ищу дизайнера на пять слайдов для кофемолки на WB. Кто свободен?','Ты автор объявления. Фото готовы, запуск через неделю. Хочешь увидеть релевантную работу.','Начни с задачи. Например, «Привет! Видел пост про кофемолку. Можно покажу пример карточки техники?»'],
 ['Кто может посмотреть мою карточку на Ozon? Показы есть, заказов почти нет.','Ты автор поста. Не хочешь покупать большой аудит до знакомства.','Предложи разобрать один экран. Спроси, можно ли взглянуть на карточку.'],
 ['Нужен человек для коротких роликов про украшения. Есть тут такие?','Ты автор заявки. Есть видео с телефона, в кадре появляться не хочешь.','Откликнись одной идеей и спроси, что уже снято.']
],
[
 ['За пять слайдов 3 000 ₽? Мне за тысячу обещали. Скинешь?','Ты заказчик дизайна. Главное — обложка, остальное можно отложить.','Уточни состав работы и предложи меньший объём за меньшую сумму.'],
 ['Сделай сначала бесплатно обложку. Если зайдёт, закажу ещё десять.','Боишься ошибиться с выбором дизайнера. Готов посмотреть портфолио или оплатить первый этап.','Обозначь границу и предложи способ оценить твою работу.'],
 ['Мы уже оплатили карточку. Добавь ещё три слайда к утру, это же пять минут!','Дополнительные слайды не входили в заказ. Один нужен срочно, остальные могут подождать.','Спокойно напомни об объёме заказа. Уточни, какой слайд важнее.']
]];
roles[2][1]='Брак, задержка или ошибка в заказе.';
roles.push(['Написать первым','Откликнись на заявку в общем чате.'],['Защитить цену','Торг, бесплатный тест или лишние правки.']);
let variant=0;
function startCase(i,replay=false){
 const k=storage()+'-next-'+i;
 if($("makeText").disabled)return;
 if(!replay){
  let next=role===i?(variant+1)%3:0;
  try{const n=Number(localStorage.getItem(k));if(cases[i][n])next=n;localStorage.setItem(k,String((next+1)%3))}catch{}
  variant=next;
 }
 role=i;turnLog=[{role:i===3?'Заявка':'Клиент',text:cases[i][variant][0]}];
 $('toolInput').value='';$('toolAnswer').replaceChildren();$('textStatus').textContent='';save();practice();
}
let top,bottom,controls,slots,role,key;
const storage=()=>historyKey+'-sim-v3';
function save(){try{localStorage.setItem(storage(),JSON.stringify({role,variant,turnLog,draft:$('toolInput').value}))}catch{}}
const marks={
 chat:'<path d="M3 4h18v13H9l-6 4ZM7 9h10M7 13h6"/>',
 price:'<path d="M3 3h9l10 10-9 9L3 12Z"/><circle cx="8" cy="8" r="1"/>',
 coins:'<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v13c0 4 16 4 16 0V5M4 11c0 4 16 4 16 0"/>',
 person:'<circle cx="12" cy="7" r="4"/><path d="M4 21v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2"/>',
 parcel:'<path fill="currentColor" fill-opacity=".14" d="M5 18 24 8l19 10v19L24 47 5 37Z"/><path d="m5 18 19 10 19-10M24 28v19M15 13l19 10v7M11 32l6 3M39 3v7m-3.5-3.5h7"/>',
 basket:'<path d="m13 19 7-12m15 12L28 7"/><path fill="currentColor" fill-opacity=".14" d="M6 23h36l-4 17q-.5 3-4 3H14q-3 0-4-3Z"/><rect x="4" y="18" width="40" height="5" rx="2"/><path d="M17 29l1 7m6-7v7m7-7-1 7"/>',
 upset:'<circle cx="22" cy="26" r="18" fill="currentColor" fill-opacity=".12"/><path d="m12 20 6 3m14-3-6 3m-10 4v.5m12-.5v.5M16 36q6-7 12 0M35 3v5m6 3 4-4m-3 10h4"/>'
};
function symbol(parent,name,large=false){
 const icon=el(parent,'span','',large?'roleArt':'roleMark');
 icon.setAttribute('aria-hidden','true');
 const size=large?50:24;
 icon.innerHTML='<svg viewBox="0 0 '+size+' '+size+'" fill="none" stroke="currentColor" stroke-width="'+(large?3:1.8)+'" stroke-linejoin="round" stroke-linecap="round">'+marks[name]+'</svg>';
}
let meter,serial=0;
async function refreshQuota(usage){
 const id=++serial,box=meter;
 if(!box)return;
 try{
  const a=usage?{available:true,usage}:await billingRequest('assistant_access');
  if(id!==serial)return;
  let title,left,max,hint='';
  if(a.usage?.kind==='free'){
   title='Бесплатные ИИ-запросы';left=a.usage.remaining;max=a.usage.dailyLimit;hint='Для всех инструментов · сброс в 00:00 МСК';
  }else if(a.available===true){
   title='Общий лимит с ИИ-ассистентом';
   left=a.usage?.remaining;max=a.usage?.dailyLimit??a.dailyLimit;
   hint='Осталось на сегодня';
   if(Number.isFinite(a.usage?.resetAt))hint+=' · сброс в 00:00 МСК';
  }else if(a.available===false){
   const b=await billingRequest('access');
   if(id!==serial)return;
   const trial=b.trial===true||!b.until;
   title=trial?'Пробные генерации':'Генерации инструментов';
   left=!b.until&&!b.trial?15:trial||b.until>Date.now()?b.credits:0;
   if(trial&&left<=15)max=15;
   hint='Осталось для тренажёра и других функций';
  }
  if(!Number.isSafeInteger(left)||left<0)throw Error();
  box.replaceChildren();
  el(box,'b',title);el(box,'strong',String(left)+(max?' из '+max:''));
  el(box,'small',hint);
  if(max){const bar=el(box,'progress');bar.max=max;bar.value=left;bar.setAttribute('aria-label',title)}
 }catch{
  if(id!==serial)return;
  box.replaceChildren();el(box,'small','Не удалось узнать остаток запросов');
  button(box,'Обновить',()=>refreshQuota())
 }
}
function practice(){
 const input=$('toolInput'),end=turnLog.length===10;
 top.replaceChildren();$('textForm').classList.toggle('sim',role>=0&&!end);
 $('toolLabel').hidden=input.hidden=$('makeText').hidden=role<0||end;
 $('toolCost').hidden=true;
 if(role<0){
  el(top,'p','5 тем по 3 ситуации. Собеседника играет ИИ. После пяти твоих сообщений получишь разбор с примерами.','ideaNote');
  const grid=el(top,'div','','roleGrid');
  [3,4,0,1,2].forEach(i=>{
   const [title,desc]=roles[i],b=button(grid,'',()=>startCase(i));
   if(i===2)symbol(b,'upset',true);
   if(i<2)symbol(b,i?'person':'coins');
   if(i>2)symbol(b,i===3?'chat':'price');
   el(b,'strong',title);el(b,'small',desc);
   if(i<2)symbol(b,i?'basket':'parcel',true)
  });return
 }
 const head=el(top,'div','','simHead');el(head,'b',roles[role][0]+' · ИИ');
 button(head,'Сменить',()=>{
  if(!canChange())return;
  role=-1;turnLog=[];input.value='';$('toolAnswer').replaceChildren();$('textStatus').textContent='';save();practice()
 });
 function canChange(){if($("makeText").disabled)return false;return end||!(turnLog.length>1||input.value.trim())||confirm('Завершить текущую попытку без разбора?')}
 const row=el(top,'div','','simHead');
 el(row,'small',(role===3?'Заявка в чате':'Ситуация')+' · '+(variant+1)+' из 3');
 button(row,'Другая ситуация',()=>{if(canChange())startCase(role)});
 if(end)button(top,'Повторить эту ситуацию',()=>startCase(role,true));
 const chat=el(top,'div','','simChat');chat.dataset.keepLanguage='';chat.setAttribute('role','log');
 turnLog.forEach(m=>el(chat,'p',m.text,m.role==='Продавец'?'out':'in'));
 requestAnimationFrame(()=>chat.scrollTop=chat.scrollHeight);
 $('toolLabel').textContent='Твой ответ '+Math.min(5,(turnLog.length+1)/2)+' из 5 · в конце разбор';
 if(!end){
  const help=el(top,'details','','simHelp');
  el(help,'summary',turnLog.length===1?'С чего начать?':'Как продолжить?');
  el(help,'small',turnLog.length===1?cases[role][variant][2]:['','Отметь одну важную деталь из ответа. Что ещё нужно узнать?','Предложи конкретный вариант с учётом того, что уже узнал.','Уточни, устраивает ли собеседника решение. Дай возможность отказаться.','Подведи итог. Кто что делает дальше и когда?'][(turnLog.length-1)/2]);
 }
 input.placeholder=role===3&&turnLog.length===1?'Твой отклик на заявку…':'Твоё сообщение…';$('makeText').textContent=turnLog.length===9?'Получить разбор':'Отправить';
}
function slot(){
 const box=el(bottom,'section','','slot'),head=el(box,'div','','simHead'),name=el(head,'strong');
 const own=!slots.length;
 const desc=el(box,'textarea');desc.maxLength=1400;
 desc.placeholder=own?'Например, термокружка 500 мл, крышка с замком':'Отличия товара, комплект, текст на обложке';
 const price=el(box,'input');price.inputMode='decimal';price.placeholder='Цена за штуку, ₽ · необязательно';
 const preview=el(box,'img');preview.hidden=true;
 const file=el(box,'input');file.type='file';file.accept='image/jpeg,image/png,image/webp';file.hidden=true;
 const pick=button(box,'＋ Добавить фото',()=>file.click());
 const remove=button(box,'Убрать фото',()=>{file.value='';file.onchange()});
 remove.hidden=true;
 const slotData={box,name,desc,file,price};
 slots.push(slotData);
 file.onchange=()=>{
   if(slotData.url)URL.revokeObjectURL(slotData.url);
   const photo=file.files[0];remove.hidden=preview.hidden=!photo;
   if(photo){preview.src=slotData.url=URL.createObjectURL(photo)}else preview.removeAttribute('src');
   pick.textContent=photo?'Заменить фото':'＋ Добавить фото';
   desc.dispatchEvent(new Event('input',{bubbles:true}))
 };
 if(!own)slotData.drop=button(head,'Удалить',()=>{
   if(slotData.url)URL.revokeObjectURL(slotData.url);
   slots.splice(slots.indexOf(slotData),1);box.remove();numberSlots();bottom.dispatchEvent(new Event('input',{bubbles:true}))
 });
 numberSlots()
}
let more;
function numberSlots(){
 slots.forEach((v,i)=>{
   v.title=v.name.textContent=i?'Конкурент '+i:'Мой товар';
   v.desc.setAttribute('aria-label',v.title+' · описание');v.price.setAttribute('aria-label',v.title+' · цена');
   if(v.drop)v.drop.hidden=slots.length===2
 });
 if(more)more.hidden=slots.length>=4
}
async function pairPhotos(left,right){
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 if(!ctx)throw Error('Не удалось подготовить фото.');
 const images=await Promise.all([left,right].map(async url=>{const im=new Image();im.src=url;await im.decode();return im}));
 const side=images.reduce((n,img)=>n+img.width/img.height,0)<2;
 for(const size of [1600,1280,1024]){
   canvas.width=canvas.height=size;ctx.fillStyle='white';ctx.fillRect(0,0,size,size);
   images.forEach((im,i)=>{
     const w=side?size/2:size,h=side?size:size/2,x=side?w*i:0,y=side?0:h*i;
     const scale=Math.min((w-12)/im.width,(h-56)/im.height);
     ctx.fillStyle='#133325';ctx.font='bold 32px sans-serif';ctx.fillText('Конкурент '+(i+2),x+12,y+36);
     ctx.drawImage(im,x+(w-im.width*scale)/2,y+44+(h-44-im.height*scale)/2,im.width*scale,im.height*scale)
   });
   for(const q of [.88,.75,.6]){const jpeg=canvas.toDataURL('image/jpeg',q);if(jpeg.length<=600000)return jpeg}
 }
 throw Error('Уменьши последние два фото и попробуй ещё раз.')
}
function brief(context,k,s,selection,legacy){
 if(!legacy)return;
 const goals={
 ad:'Заголовок и цельное подробное объявление на 500–800 знаков для указанной площадки. Включи естественные поисковые фразы, пример использования, детали продавца и призыв. Не выдумывай товарные свойства, наличие, доставку.',
 reply:'Три готовых ответа разной длины, почему работают и чего нельзя писать.',
 dialog:'Разбери фразу продавца, цель и ошибку. Предложи 2–3 готовых сообщения и что нельзя писать.',
 review:'Три спокойных публичных ответа с приветствием. На претензию — сожаление и конкретный следующий шаг в личном чате. Имя, возврат, срок и гарантия только из данных продавца.',
 reels:'Распиши от нуля до выбранной длительности кадры, действия, дословные реплики и титры для выбранной площадки.'
 };
 if(k==='analysis'&&s.mode==='reply')k='review';
 if(goals[k])context.формат=goals[k];
 if(k==='dialog'||k==='reply'){
  context.данные=['Клиент: '+context.данные,s.seller&&'Продавец: '+s.seller,s.last&&'Клиент: '+s.last].filter(Boolean).join('\n');
  context.формат+=' Уважай отказ. Если нужен конкретный цвет, спроси, можно ли сообщить о его появлении. Не обещай срок, не дави и не навязывай замену.'
 }
 if(k==='competitors'){
   const four=s.products.filter(p=>p.photo).length===4;
   context.настройки=[];
   context.данные=s.products.map(p=>[p.title,p.photo?(four&&p.photo>=3?'Фото 3, подпись «'+p.title+'»':'Фото '+p.photo):'Только текст',p.text,p.price&&p.price+' ₽ за штуку'].filter(Boolean).join(' · ')).join('\n');
   context.формат='Сравни все указанные товары по отдельности. Если своего товара нет, сравни конкурентов между собой. Различай подписи и порядок фото. Сопоставь цены, комплектность, читаемость и преимущества, затем дай три приоритетных рекомендации для своей обложки. Не приписывай неизвестные характеристики.';
   delete context.settings
 }
 if(selection){
  context.данные=(context.данные||'Разные ниши')+' · '+selection.platform+' · бюджет '+selection.budget+' ₽. На закупку '+Math.floor(selection.budget*0.8)+' ₽.';
  context.ограничения=Array.from(document.querySelectorAll('#ideaFilters [aria-pressed=true]'),b=>b.textContent);
  context.формат='Три конкретных товара, каждый отдельным нумерованным блоком. Укажи сценарные диапазоны закупки и продажи за единицу, риск, проверку образца и запросы для проверки спроса. Без обещаний по спросу, сертификации и маркировке.'
 }
}
function comparePrices(s){
 const products=s.products.filter(p=>p.price);
 if(!products.length)return;
 const card=document.createElement('article');card.className='ideaCard';el(card,'h3','Цены за штуку');
 const base=s.products[0].price;if(base)el(card,'small','Разница относительно «'+s.products[0].title+'»');
 for(const p of products){
  const diff=base?p.price-base:0;
  el(card,'p',p.title+' · '+p.price.toLocaleString('ru-RU')+' ₽'+(base&&p!==s.products[0]?(diff?' ('+(diff>0?'+':'')+Number(diff.toFixed(2))+' ₽)':' (та же цена)'):''))
 }
 $('toolAnswer').prepend(card)
}
function setup(k){
 $('toolCost').hidden=false;for(const v of slots||[])if(v.url)URL.revokeObjectURL(v.url);more=null;key=k;role=-1;controls={};slots=[];
 const input=$('toolInput'),label=$('toolLabel'),make=$('makeText'),extra=$('extraToolFields');
 top?.remove();bottom?.remove();$('textForm').classList.remove('sim');
 input.hidden=label.hidden=k==='competitors';input.oninput=null;input.maxLength=7000;extra.hidden=k==='trainer';make.hidden=false;
 if(!['trainer','analysis','review','reply','dialog','ad','reels','plan','competitors','seoText'].includes(k)){controls=null;return}
 $('toolOptions').replaceChildren();top=document.createElement('div');bottom=document.createElement('div');top.className=bottom.className='sales';label.before(top);input.after(bottom);
 function choose(id,t,values,p=top){
  const a=controls[id]=el(el(p,'label',t),'select');values.split('|').forEach(v=>a.add(new Option(v,v)));return a
 }
 function field(id,t,s,tag='textarea'){
  const a=controls[id]=el(el(bottom,'label',t),tag);a.placeholder=s;a.maxLength=1500;return a
 }
 if(k==='trainer'){
  input.maxLength=500;input.oninput=save;
  try{const x=JSON.parse(localStorage.getItem(storage()));if(x&&roles[x.role]&&x.turnLog.length%2&&x.turnLog.length<10){role=x.role;variant=cases[role][x.variant]?x.variant:0;turnLog=x.turnLog;input.value=x.draft||''}}catch{}
  practice();
  meter=el(bottom,'div','Проверяем остаток запросов…','simQuota');
  meter.setAttribute('role','status');refreshQuota()
 }
 if(k==='competitors'){
  el(top,'p','Сравни свой товар с 1–3 конкурентами или оставь свой блок пустым и сравни конкурентов между собой. ИИ видит только твои фото и текст. Ссылки не открывает, продажи и остатки не проверяет.','ideaNote');slot();slot();
  more=button(bottom,'＋ Добавить конкурента',()=>{slot();bottom.append(more);slots.at(-1).box.scrollIntoView({block:'nearest'})});
  extra.open=true;make.textContent='Сравнить товары'
 }
 if(k==='analysis'||k==='review'){
  const mode=k==='analysis'&&choose('mode','Задача','Ответить на отзыв|Найти проблемы в отзывах');
  choose('platform','Площадка','Авито|Wildberries|Ozon|Яндекс Маркет|Юла');
  const name=field('name','Имя · необязательно','Анна','input');
  function update(){
   const multi=!!mode.selectedIndex;name.parentNode.hidden=multi;
   label.textContent=multi?'Отзывы через пустую строку':'Отзыв покупателя';input.placeholder=multi?'Вставь отзывы':'Рюкзак плохой. Качество ужас.';
   make.textContent=multi?'Разобрать отзывы':'Получить 3 ответа'
  }
  if(mode)mode.onchange=update;update();$('toolContext').placeholder='Укажи только подтверждённые условия гарантии или обмена'
 }
 if(k==='dialog'||k==='reply'){
  label.textContent='Сообщение клиента';input.placeholder='Есть в чёрном?';
  field('seller',k==='reply'?'Твой ответ · если уже писал':'Твой ответ','Есть только белые. Будете брать?');
  field('last','Следующая реплика клиента · необязательно','Нет, спасибо.','input');
  choose('goal','Цель','Вернуть в диалог|Закрыть сделку|Снизить цену|Удержать цену|Решить проблему',bottom);
  choose('situation','Ситуация','Определить автоматически|Возражение|Жалоба|Вежливый отказ|Вопрос|Торг',bottom);
  choose('tone','Тон','Тёплый|Нейтральный|Строгий',bottom)
 }
 if(k==='ad'){choose('platform','Где разместить','Авито|Юла|Telegram-сообщества|VK-сообщества');make.textContent='Написать объявление'}
 if(k==='reels'||k==='plan'){
  choose('platform','Площадка','TikTok|YouTube Shorts|VK Клипы|Instagram Reels|Telegram|YouTube|VK');
  if(k==='plan'){
   label.textContent='Магазин, ниша или товар';input.placeholder='Например, магазин часов';
   const days=choose('days','Период','7 дней|30 дней',bottom);
   days.onchange=()=>make.textContent='Составить план на '+days.value;days.onchange();
   el(bottom,'p','Один ролик в день. Весь план за одну генерацию. Сценарии с таймингом можно скачать для Excel.')
  }
  else choose('format','Формат','Реклама|Обзор|Тест товара|Сравнение|Распаковка|До и после|Три ошибки|Проблема и решение|Подборка',bottom);
  choose('seconds','Длительность','60 секунд|45 секунд|30 секунд|15 секунд',bottom)
 }
 if(k==='seoText'){
  label.textContent='Название товара';input.placeholder='Настольная лампа';
  field('facts','Характеристики','Гибкая ножка, питание от USB');field('use','Для чего подходит','для чтения за столом','input');
  extra.open=true;el(bottom,'p','Бесплатный конструктор без ИИ. Соберёт черновик и проверит точные вхождения ключей.')
 }
}
function prepare(files){
 if(!controls)return null;
 const s=Object.fromEntries(Object.entries(controls).map(([k,a])=>[k,a.value.trim()]));
 if(key==='plan')s.subject=$('toolInput').value.trim().split('\n')[0].slice(0,80);
 if(controls.mode)s.mode=controls.mode.selectedIndex?'topics':'reply';
 if(key==='dialog'&&!s.seller)throw Error('Добавь свой ответ.');
 if(key==='trainer'){
  if(role<0||turnLog.length>=10)throw Error('Выбери роль');
  s.buyer=roles[role][0];s.scenario=cases[role][variant][1];
 }
 if(key==='competitors'){
  s.products=[];
  for(const {title,desc,file,price} of slots){
   const text=desc.value.trim(),pic=file.files[0];
   if(/https?:\/\//i.test(text))throw Error('Замени ссылку скриншотом.');
   const raw=price.value.trim().replace(/\s/g,'').replace(',','.');if(raw&&(!/^\d{1,9}(?:\.\d{1,2})?$/.test(raw)||Number(raw)<=0))throw Error(title+' · проверь цену');if(!text&&!pic&&!raw)continue
   s.products.push({title,text,price:Number(raw)||null,photo:pic?files.push(pic):null})
  }
  if(s.products.length<2)throw Error('Заполни хотя бы два товара для сравнения.')
 }
 return s
}
function seo(input,status,s){
 const root=$('toolAnswer');root.replaceChildren();
 if(!s.facts&&!s.use){status.textContent='Добавь свойство или назначение товара.';return}
 const text=[input.trim().replace(/\.$/,'')+(s.use?' — '+s.use:'')+'.',s.facts?'Характеристики — '+s.facts.replace(/\n/g,', ').replace(/\.$/,'')+'.':''].join(' ').trim();
 resultBlocks(root,text);
 const keys=[...new Set($('toolContext').value.split(/[,;\n]/).map(x=>x.trim()).filter(Boolean))],miss=keys.filter(x=>!text.toLowerCase().includes(x.toLowerCase()));
 if(keys.length)el(root,'p','В тексте '+(keys.length-miss.length)+' из '+keys.length+' ключей.'+(miss.length?' Проверь, подходят ли фразы «'+miss.join('», «')+'».':''));
 status.textContent='Черновик готов'
}
function download(sheet){
 const csv='\uFEFF'+sheet.map(r=>r.map(x=>'"'+(/^[\s]*[=+@-]/.test(x)?"'":"")+String(x).replaceAll('"','""')+'"').join(';')).join('\r\n');
 const a=el(document.body,'a');a.download='SellerKit-'+(sheet.length-1)+'.csv';a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function render(data,s,log){
 const root=$('toolAnswer');root.replaceChildren();let rows=data.rows;
 if(key==='trainer'){
  turnLog=log.length===10?log:[...log,{role:'Клиент',text:rows[0][1]}];
  $('toolInput').value='';save();practice();if(log.length!==10)return false
 }
 if(key==='plan'){
  const plan=videoPlan(data,s);rows=plan.rows;
  button(root,'Скачать для Excel · CSV',()=>download(plan.sheet));
  data.answer=rows.map(r=>r.join('\n')).join('\n\n')
 }
 rows.forEach(([title,body],i)=>{
  const plan=key==='plan',box=el(root,plan?'details':'article','','ideaCard');
  if(plan)box.open=!i;
  el(box,plan?'summary':'h3',title);el(box,'p',body);button(box,'Копировать',()=>copyText(plan?title+'\n'+body:body))
 });return true
}
async function trainingRequest(initData,language,s,log,normal,valid){
 if(!valid())return;
 const request=JSON.parse(normal);
 const task=log.length===10?'Разбери все пять ответов. Приведи точную цитату удачной фразы и объясни эффект. Покажи, что можно сказать лучше, с примером. Оцени по порядку инициативу, работу с возражениями, конкретику, тон и следующий шаг. Каждая оценка в формате N/5. В конце одно упражнение на слабое место. Уважение отказа тоже успех.':'Только одна живая реплика от лица клиента до 220 знаков. Реагируй на последнее сообщение с учётом всей истории. Не повторяй вопросы, меняй тон по ходу разговора. Если вопрос решён, переходи к договорённостям. Не давай советов и оценок.';
 request.input=JSON.stringify({собеседник:s.buyer,роль:s.scenario,номерОтвета:log.length/2,переписка:log.map(m=>({role:m.role,text:m.text.slice(0,1200)})),формат:task});
 return JSON.stringify(request);
}
const angles=[
["Знакомство с магазином","Сними вход и одним движением пройди к витрине","С чего начать выбор, когда перед тобой целая витрина?","Выбери один вариант и покажи его в руках","Какую модель разобрать следующей?"],
["Два варианта","Положи два варианта рядом на одном фоне","Что бы вы выбрали за пять секунд?","Поочерёдно приблизь одно и то же место на обоих","Напишите, какой вариант выбрали и почему."],
["Масштаб","Сними товар крупно без ориентиров","Угадаете размер по этому кадру?","Отъедь камерой и приложи линейку","Сохраните кадр с размерами."],
["Первая примерка","Сними от первого лица, как берёшь товар","Вот что я проверяю до покупки.","Покажи использование в реальном масштабе","Что показать поближе?"],
["Подарок","Сними вручение закрытой коробки","Как выбрать подарок и не промахнуться?","Открой упаковку и покажи содержимое сверху","Кому подарили бы такое?"],
["За кадром","Начни со стола сотрудника перед открытием","Покажу, что происходит до прихода покупателей.","Проследи путь одной вещи до витрины","Хотите увидеть сборку заказа?"],
["Ошибка выбора","Начни с неудачного ракурса товара","По одному фото легко ошибиться.","Повтори кадр с другого угла и выдели отличие","Проверьте это перед заказом."],
["Свет и цвет","Поднеси товар к окну","Почему на фото оттенок другой?","Повтори кадр под лампой без фильтров","Какое освещение ближе к вашему?"],
["Распаковка","Сними упаковку со всех сторон","Что именно лежит внутри?","Разложи комплект по одному предмету","Сверьте комплект с описанием."],
["Частый вопрос","Выведи вопрос покупателя титром","Отвечу сразу на примере.","Сними ответ одним дублем без склеек","Оставьте вопрос для следующего ролика."],
["Макросъёмка","Покажи фрагмент так близко, чтобы скрыть форму","Узнаете вещь по одной детали?","Плавно переведи фокус на изделие целиком","На какой секунде догадались?"],
["Сборка заказа","Сними пустую коробку сверху","Соберём один заказ вместе.","Покажи проверку комплекта и упаковку без адресов","Что вы проверяете при получении?"],
["Выбор продавца","Покажи три модели на полке","Какую я взял бы себе?","Убери две модели и покажи решающую деталь","А у вас какой критерий главный?"],
["Цена","Начни с двух реальных ценников","За что здесь разница в цене?","Покажи проверяемое отличие двух позиций","Сравните комплектации перед покупкой."],
["Проверка перед выдачей","Сними товар на стойке","Проверим покупку до выхода из магазина.","Покажи проверку по шагам глазами клиента","Запомните эту проверку."],
["Миф","Выведи спорное мнение о товаре вопросом","Это действительно так?","Покажи наблюдаемый результат без обещаний","Что ещё проверить в кадре?"],
["День с покупкой","Начни с утренней сборки вещей","Как это выглядит в обычный день?","Сними использование утром и вечером","Где вы бы этим пользовались?"],
["Оборотная сторона","Сними привычный вид спереди","А теперь покажу то, чего не видно на обложке.","Переверни вещь и задержись на деталях","Попросите такой ракурс перед заказом."],
["Выбор по задаче","Сними диалог продавца с коллегой в роли клиента","Давайте начнём с того, для чего вам покупка.","Покажи выбор после уточняющего вопроса","Опишите вашу задачу в двух словах."],
["Без монтажа","Запусти секундомер в кадре","Покажу весь процесс без ускорения.","Сними одно действие от начала до конца","Получилось быстрее, чем вы думали?"],
["Три детали","Сними три коротких макроплана","На что смотреть помимо цены?","Пронумеруй детали и покажи каждую в работе","Какая из трёх важнее для вас?"],
["Хранение","Начни со стойки в конце дня","Куда убрать покупку после использования?","Покажи хранение по инструкции производителя","Сохраните на потом."],
["Обзор покупателя","Сними подход к витрине глазами посетителя","Представьте, что вы впервые у нас.","Покажи путь от полки до проверки у кассы","Куда бы вы подошли сначала?"],
["Фото и реальность","Поставь рядом телефон с карточкой и сам товар","Сравним с фотографией в каталоге.","Повтори исходный ракурс и поверни товар","Что оказалось неожиданным?"],
["Без слов","Сними открытие упаковки со звуком","Послушайте этот момент.","Оставь естественный звук и крупные планы","Какой звук запомнился?"],
["Мини-интервью","Сними сотрудника у витрины","Что бы вы посоветовали новичку?","Попроси показать ответ на реальной модели","Кого пригласить в следующий выпуск?"],
["Что уточнить","Сними переписку на специально созданном примере","Что спросить у продавца перед оплатой?","Покажи ответ и подтверждение на самом товаре","Отправьте тому, кто выбирает онлайн."],
["Один предмет крупно","Поставь одну модель на однотонный фон","Рассмотрим со всех сторон за один ролик.","Медленно поверни на полный оборот","Какую деталь снять отдельно?"],
["Выбор вслепую","Закрой ценники двух товаров","Сначала выберем без подсказки о цене.","Открой ценники после сравнения","Изменился ли ваш выбор?"],
["Итоги месяца","Собери три товара из прошлых выпусков","Вспомним три разных варианта.","Повтори ключевой кадр каждой демонстрации","Какой обзор продолжить в следующем месяце?"]
];
function videoPlan(data,s){
 const days=parseInt(s.days)||30,n=parseInt(s.seconds),topic=s.subject||"Товар";
 const times=({15:[0,3,7,12,15],30:[0,3,9,17,25,30],45:[0,4,12,21,30,39,45],60:[0,4,12,23,35,46,55,60]})[n];
 const labels=times.slice(1).map((t,i)=>times[i]+"–"+t+" с");
 const lines=String(data.answer).replace(/[*#]/g,"").split(/\n+|(?=День\s+\d+[.,:])/i).map(t=>t.trim()).filter(Boolean);
 const parsed=new Map();
 for(const l of lines){
   const m=l.match(/^(?:[-•]\s*)?(?:день\s*|day\s*)?(\d{1,2})[.,: )—–-]+(.+)/i);
   if(m)parsed.set(+m[1],m[2].replace(/^(короткое видео|ролик|видео)[, :—-]+/i,"").split("|").map(x=>x.trim()).filter(Boolean));
 }
 const watches=/(?:часов|часы|часики|часовщик)/i.test(topic);
 const details="циферблат на запястье|крепления ремешков|диаметр корпуса|посадку браслета|часы в подарочном футляре|раскладку часов на подставке|толщину корпуса под манжетой|цвет циферблата|бирку и комплект часов|читаемость стрелок|разметку циферблата|защиту стекла при упаковке|застёжку|разницу в ремешках|ход стрелок|блики на стекле|часы с разной одеждой|заднюю крышку|выбор между браслетом и ремешком|как застегнуть браслет|метки, стрелки и заводную головку|футляр|стенд с часами|реальный цвет ремешка|щелчок застёжки|размер корпуса|маркировку модели|профиль часов|форму корпуса|три циферблата рядом".split("|");
 const sheet=[["День","Канал","Тема",...labels]];
 const rows=angles.slice(0,days).map(([angle,open,hook,demo,cta],i)=>{
   const raw=data.rows?.[i]||parsed.get(i+1)||[];
   const title=(raw.length>=4?raw[0]:angle)+" · "+topic;
   const focus=watches?details[i]:topic;
   const scene=raw.length>=4?raw[2]:raw.join(". ");
   const shots=[(raw.length>=4?"Покажи главный предмет ролика в первом кадре":open)+". Титр «"+(raw.length>=4?raw[1]:hook)+"»",
    "Общий план. "+(scene||"Покажи "+focus+" в контексте покупки.") ,
    (watches?"Крупно сними "+focus:"Покажи деталь товара из предыдущей сцены в фокусе")+". Задержи кадр на несколько секунд.",
    (raw.length>=4?"Покажи действие из сюжета от начала до результата":demo)+(raw[3]&&raw.length>=5?raw[3]:"Сними без ускорения."),
    "Смени ракурс на вид со стороны покупателя. "+(raw[4]&&raw.length>=6?raw[4]:"Покажи результат рядом с исходным кадром."),
    "Вернись к первому кадру. "+(raw[5]&&raw.length>=7?raw[5]:"Добавь короткий титр с выводом по демонстрации."),
    "Остановись на товаре. «"+(raw.length>=4?raw.at(-1):cta)+"»"];
   const selected=({15:[0,1,3,6],30:[0,1,2,3,6],45:[0,1,2,3,4,6],60:[0,1,2,3,4,5,6]})[n].map(j=>shots[j]);
   sheet.push([i+1,s.platform,title,...selected]);
   return ["День "+(i+1)+" · "+title,selected.map((v,j)=>labels[j]+"  "+v).join("\n\n")];
 });
 return {sheet,rows}
}

return {refreshQuota,setup,prepare,render,seo,brief,pairPhotos,comparePrices,trainingRequest,videoPlan}
})();

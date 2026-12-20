const salesTools=(()=>{
const el=(p,tag,text,cls)=>{const a=document.createElement(tag);if(text)a.textContent=text;if(cls)a.className=cls;p.append(a);return a}
const button=(p,t,fn)=>{const b=el(p,'button',t,'secondary');b.type='button';b.onclick=fn;return b}
const roles=[
['Оптовик','Сравнивает поставщиков. Ждёт цену и сроки.','Здравствуйте! Нужны 500 рюкзаков. Какая цена за партию и когда сможете отгрузить?','Проверяй цену за штуку и всю партию, валюту, срок и условия поставки. Если условия уже даны, переходи к переговорам об объёме и оплате.'],
['Розничный клиент','Сравнивает цены и может уйти подумать.','Здравствуйте! На маркетплейсе такой же термос стоит 490 ₽. Почему у вас дороже?','Сравниваешь термосы. На общие фразы сомневайся, можешь уйти подумать. Если продавец выясняет детали, скажи, что важны объём и герметичность. При ясном объяснении переходи к покупке. Не требуй скидку по кругу.'],
['Недовольный клиент','Получил товар с браком и поставил одну звезду.','Открыла посылку, а контейнер уже с трещиной. Поставила одну звезду. Как будете решать?','Ты покупательница. Хочешь целый контейнер. Если предлагают просто вернуть, уточни замену, кто оплатит пересылку и когда ждать доставку. Если ответили по существу, смягчись и договорись о следующем шаге. На просьбы удалить отзыв вместо решения реагируй негативно.']
];
let top,bottom,controls,slots,role,key;
const storage=()=>historyKey+'-sim-v3';
function save(){try{localStorage.setItem(storage(),JSON.stringify({role,turnLog,draft:$('toolInput').value}))}catch{}}
function practice(){
 const input=$('toolInput'),end=turnLog.length===10;
 top.replaceChildren();$('textForm').classList.toggle('sim',role>=0&&!end);
 $('toolLabel').hidden=input.hidden=$('makeText').hidden=role<0||end;
 $('toolCost').textContent='1 ответ продавца = 1 генерация';
 if(role<0){
  el(top,'p','Покупателя играет ИИ. Отвечай коротко, как в чате. После пятого ответа получишь разбор и оценки. Вся тренировка — 5 генераций.','ideaNote');
  const grid=el(top,'div','','roleGrid');
  roles.forEach(([title,desc,first],i)=>{
   const b=button(grid,'',()=>{role=i;turnLog=[{role:'Клиент',text:first}];save();practice()});
   el(b,'strong',title);el(b,'small',desc)
  });return
 }
 const head=el(top,'div','','simHead');el(head,'b',roles[role][0]+' · ИИ');
 button(head,'Сменить',()=>{
  if(!end&&turnLog.length>1&&!confirm('Начать заново?'))return;
  role=-1;turnLog=[];input.value='';$('toolAnswer').replaceChildren();$('textStatus').textContent='';save();practice()
 });
 el(top,'small',roles[role][1]);
 const chat=el(top,'div','','simChat');chat.dataset.keepLanguage='';chat.setAttribute('role','log');
 turnLog.forEach(m=>el(chat,'p',m.text,m.role==='Продавец'?'out':'in'));
 requestAnimationFrame(()=>chat.scrollTop=chat.scrollHeight);
 $('toolLabel').textContent='Твой ответ '+Math.min(5,(turnLog.length+1)/2)+' из 5 · в конце разбор';
 input.placeholder='Ответ покупателю…';$('makeText').textContent=turnLog.length===9?'Получить разбор':'Отправить';
}
function slot(){
 const i=slots.length,title=i?'Конкурент '+i:'Твой товар';
 const box=el(bottom,'div','','slot'),desc=el(el(box,'label',title),'textarea');desc.placeholder='Цена, комплект, особенности';desc.maxLength=1600;
 const file=el(box,'input');file.type='file';file.accept='image/jpeg,image/png,image/webp';file.hidden=true;
 const pick=button(box,'＋ Фото или скриншот',()=>file.click());
 const remove=button(box,'Убрать фото',()=>{file.value='';file.onchange();desc.dispatchEvent(new Event('input',{bubbles:true}))});
 file.onchange=()=>{remove.hidden=!file.files.length;pick.textContent=remove.hidden?'＋ Фото или скриншот':'✓ '+file.files[0].name+' · заменить'};file.onchange();
 slots.push({title,desc,file})
}
function setup(k){
 key=k;role=-1;controls={};slots=[];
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
  try{const x=JSON.parse(localStorage.getItem(storage()));if(x&&roles[x.role]&&x.turnLog.length%2&&x.turnLog.length<10){role=x.role;turnLog=x.turnLog;input.value=x.draft||''}}catch{}
  practice()
 }
 if(k==='competitors'){
  el(top,'p','Добавь текст или фото каждого товара. Ссылки не открываем.','ideaNote');slot();slot();
  const add=button(bottom,'＋ Добавить конкурента',()=>{slot();bottom.append(add);add.hidden=slots.length===4});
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
  if(k==='plan'){label.textContent='Магазин, ниша или товар';input.placeholder='Магазин спорттоваров';make.textContent='Составить план на 30 дней';el(bottom,'p','По ролику на день с таймингом. Можно скачать для Excel.')}
  else choose('format','Формат','Реклама|Обзор|Тест товара|Сравнение|Распаковка|До и после|Три ошибки|Проблема и решение|Подборка',bottom);
  choose('seconds','Длительность','30 секунд|15 секунд|45 секунд|60 секунд',bottom)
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
 if(controls.mode)s.mode=controls.mode.selectedIndex?'topics':'reply';
 if(key==='dialog'&&!s.seller)throw Error('Добавь свой ответ.');
 if(key==='trainer'){
  if(role<0||turnLog.length>=10)throw Error('Выбери роль');
  s.buyer=roles[role][0];s.scenario=roles[role][3];
 }
 if(key==='competitors'){
  s.products=[];
  for(const {title,desc,file} of slots){
   const text=desc.value.trim(),pic=file.files[0];
   if(/https?:\/\//i.test(text))throw Error('Замени ссылку скриншотом.');
   if(!text&&!pic){if(!s.products.length)throw Error('Добавь свой товар');continue}
   s.products.push({title,text,photo:pic?files.push(pic):null})
  }
  if(s.products.length<2)throw Error('Добавь конкурента')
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
 const a=el(document.body,'a');a.download='SellerKit-30.csv';a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8'}));a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function render(data,s,log){
 const root=$('toolAnswer');root.replaceChildren();let rows=data.rows;
 if(key==='trainer'){
  turnLog=log.length===10?log:[...log,{role:'Клиент',text:rows[0][1]}];
  $('toolInput').value='';save();practice();if(log.length!==10)return false
 }
 if(key==='plan'){
  const n=parseInt(s.seconds),last=n-(n===15?3:5),times=['0–3 с','3–'+last+' с',last+'–'+n+' с'];
  const sheet=[['День','Площадка','Тема',...times],...rows.map((r,i)=>[i+1,s.platform,...r])];
  button(root,'Скачать для Excel · CSV',()=>download(sheet));
  rows=rows.map(([topic,...scene],i)=>['День '+(i+1)+' · '+topic,scene.map((v,j)=>times[j]+'  '+v).join('\n')]);
  data.answer=rows.map(r=>r.join('\n')).join('\n\n')
 }
 rows.forEach(([title,body],i)=>{
  const plan=key==='plan',box=el(root,plan?'details':'article','','ideaCard');
  if(plan)box.open=!i;
  el(box,plan?'summary':'h3',title);el(box,'p',body);button(box,'Копировать',()=>copyText(plan?title+'\n'+body:body))
 });return true
}
return {setup,prepare,render,seo}
})();

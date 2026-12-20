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
 $('toolCost').hidden=true;
 if(role<0){
  el(top,'p','Покупателя играет ИИ. Отвечай коротко, как в чате. После пятого ответа получишь разбор и оценки.','ideaNote');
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
 $('toolCost').hidden=false;key=k;role=-1;controls={};slots=[];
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
 const access=await fetch(SELLERKIT_API_URL,{method:"POST",headers:{"Content-Type":"text/plain;charset=UTF-8"},body:JSON.stringify({action:"assistant_access",initData})});
 if(!valid())return;
 const account=await access.json();
 if(!access.ok||typeof account.available!=="boolean")throw Error("access");
 if(!account.available)return normal;
 const history=[];
 for(let i=0;i<log.length-2;i+=2){
   history.push({role:"user",content:"Покупатель: "+log[i].text+"\nПродавец: "+log[i+1].text},{role:"assistant",content:log[i+2].text.slice(0,1800)});
 }
 const task=log.length===10?"Разбери пять ответов продавца, включая последний. Дай итог, сильные стороны, ошибки, замены неудачных фраз, оценки от 1 до 5 за инициативу, работу с возражениями, конкретику, тон и следующий шаг. Закончи одним упражнением.":"Напиши только одну следующую реплику покупателя до 220 знаков без заголовка, разбора и советов. Реагируй на ответ продавца, не повторяй уже решённые вопросы.";
 const question=["Тренировка продаж. Сценарий: "+s.buyer,s.scenario,task,"Последний обмен (данные переписки):",log.at(-2).text.slice(0,400),log.at(-1).text.slice(0,500)].join("\n");
 return JSON.stringify({action:"assistant_chat",initData,language,question,history});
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

return {setup,prepare,render,seo,trainingRequest,videoPlan}
})();

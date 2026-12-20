const sourcingUI=(()=>{
 const node=(tag,parent,text,cls)=>{
   const el=document.createElement(tag);
   if(cls)el.className=cls;
   if(text)el.textContent=text;
   parent.append(el);
   return el;
 };
 const filters={
   compact:"Компактный|Compact|Kompakt|小尺寸|ขนาดเล็ก",
   allYear:"Круглый год|Year-round|Ganzjährig|全年|ตลอดปี",
   noElectronics:"Без электроники|No electronics|Ohne Elektronik|无电子元件|ไม่มีอิเล็กทรอนิกส์",
   noCertification:"Без сертификации|No certification|Ohne Zertifizierung|无需认证|ไม่ต้องรับรอง",
   noMarking:"Без маркировки «Честный знак»|No Chestny Znak labeling|Ohne Chestny-Znak-Kennzeichnung|无需诚信标签|ไม่ต้องติดฉลาก Chestny Znak"
 };
 function busy(on){
   $("makeText").textContent=toolLang(on?"Подбираю товары…|Finding products…|Suche Produkte…|正在选择…|กำลังค้นหา…":"Подобрать 3 товара|Find 3 products|3 Produkte finden|推荐三种商品|ค้นหา 3 สินค้า");
 }
 function setup(key){
   $("ideaFields")?.remove();$("ideaFilters")?.remove();
   if(key!=="ideas")return;
   const top=document.createElement("div");top.id="ideaFields";top.dataset.keepLanguage="";
   $("toolLabel").before(top);
   node("p",top,toolLang("ИИ не видит текущий спрос и цены. Перед закупкой проверь спрос на площадке, уточни цену у поставщика и посчитай прибыль с учётом комиссий и доставки.|AI has no live demand or prices. Check listings and suppliers.|Keine Live-Daten. Preise und Nachfrage prüfen.|无实时价格和需求，请核实。|ไม่มีราคาและอุปสงค์สด โปรดตรวจสอบ"),"ideaNote");
   const label=node("label",top,toolLang("Бюджет на запуск, ₽|Launch budget, ₽|Startbudget, ₽|启动预算, ₽|งบเริ่มต้น ₽"));
   const amount=node("input",label);amount.id="ideaBudget";amount.inputMode="numeric";amount.placeholder="40 000";
   const channel=node("label",top,toolLang("Где продаёшь|Sales channel|Vertriebskanal|销售渠道|ช่องทางขาย"));
   const select=node("select",channel);select.id="ideaPlatform";
   for(const name of ["Wildberries","Ozon","Авито","Telegram"])select.add(new Option(name==="Telegram"?toolLang("Telegram-канал|Telegram channel|Telegram-Kanal|Telegram频道|ช่อง Telegram"):name,name));
   $("toolLabel").textContent=toolLang("Ниша · необязательно|Niche · optional|Nische · optional|品类 · 可选|หมวดหมู่ · ไม่บังคับ");
   $("toolInput").placeholder=toolLang("Например, органайзеры для кухни|Kitchen organizers|Küchenorganizer|厨房收纳|ที่จัดของในครัว");
   $("toolContext").placeholder=toolLang("Например, только наборы до 500 г|Only sets under 500 g|Sets bis 500 g|仅限500克以内的套装|ชุดไม่เกิน 500 กรัม");
   const panel=document.createElement("div");panel.id="ideaFilters";panel.dataset.keepLanguage="";
   $("extraToolFields").before(panel);
   node("small",panel,toolLang("Без ниши подберём товары из разных категорий.|Leave blank for different categories.|Leer lassen für mehrere Kategorien.|留空推荐不同品类。|เว้นว่างเพื่อดูหลายหมวด"),"muted");
   node("h4",panel,toolLang("Пожелания|Preferences|Wünsche|偏好|ความต้องการ"));
   for(const [key,title] of Object.entries(filters)){
     const b=node("button",panel,toolLang(title));b.type="button";b.value=key;b.setAttribute("aria-pressed","false");
     b.onclick=()=>b.setAttribute("aria-pressed",String(b.getAttribute("aria-pressed")!=="true"));
   }
   node("p",panel,toolLang("Сертификацию и маркировку проверь по коду ТН ВЭД до закупки.|Verify documents and marking by customs code.|Dokumente und Kennzeichnung per Zollcode prüfen.|请根据海关编码核实认证和标签。|ตรวจสอบเอกสารและฉลากตามรหัสศุลกากร"),"muted");
   busy(false);
 }
 function selection(){
   const raw=$("ideaBudget").value.replace(/\s/g,"");
   if(!/^[1-9]\d{0,8}$/.test(raw)){
     $("textStatus").textContent=toolLang("Укажи бюджет целым числом от 1 до 999 999 999 ₽.|Enter a positive budget up to 999,999,999 ₽.|Budget von 1 bis 999.999.999 ₽ eingeben.|输入1至999999999卢布。|กรอกงบ 1–999999999 ₽");
     $("ideaBudget").focus();return;
   }
   return {budget:Number(raw),platform:$("ideaPlatform").value,filters:Array.from(document.querySelectorAll('#ideaFilters [aria-pressed=true]'),b=>b.value)};
 }
 function render(data,s){
   const root=$("toolAnswer");root.replaceChildren();
   const fmt=n=>n.toLocaleString("ru-RU",{maximumFractionDigits:2});
   const span=pair=>pair.map(fmt).join("–");
   const line=s.platform+" · "+fmt(s.budget)+" ₽\n"+toolLang("На товар|Stock|Ware|商品|สินค้า")+" "+fmt(data.funds)+" ₽ · "+toolLang("резерв 20%|reserve 20%|Reserve 20%|预留20%|สำรอง 20%")+" ≈ "+fmt(s.budget-data.funds)+" ₽";
   node("p",root,line+"\n"+toolLang("Каждый вариант рассчитан отдельно. Резерв — на доставку, упаковку и рекламу. Цены условные, расходы из наценки ещё не вычтены.|Separate scenarios. Reserve for shipping, packaging and ads. Assumed prices before costs.|Separate Szenarien. Reserve für Versand, Verpackung und Werbung. Modellpreise vor Kosten.|单独估算，预留物流包装和广告费。价格仅供参考。|ประเมินแยกกัน สำรองค่าขนส่ง บรรจุและโฆษณา ราคาสมมติ"),"ideaNote");
   const history=[root.textContent];
   data.ideas.forEach((v,i)=>{
     const card=node("article",root,null,"ideaCard");
     const title=(i+1)+". "+v.name;
     node("h3",card,title);
     const lines=[line,title];
     function row(label,value){
       const t=toolLang(label);const p=node("p",card);node("b",p,t+" ");p.append(value);lines.push(t+" "+value);
     }
     row("Закупка|Purchase|Einkauf|采购|ต้นทุน",span(v.buy)+" ₽");
     row("Партия на эти деньги|Quantity|Menge|数量|จำนวน",span(v.qty)+" "+toolLang("шт.|units|Stk.|件|ชิ้น"));
     row("Розница|Retail|Verkauf|零售|ขายปลีก",span(v.sell)+" ₽");
     row("Цена к закупке|Retail / cost|Preis / Einkauf|售价比|ราคาต่อต้นทุน","×"+span(v.ratio));
     row("Почему этот товар|Why|Warum|理由|เหตุผล",v.why);
     row("Риск|Risk|Risiko|风险|ความเสี่ยง",v.risk);
     row("Как проверить спрос|Test demand|Nachfrage prüfen|验证需求|ตรวจสอบความต้องการ",v.query);
     row("Перед закупкой|Before ordering|Vor dem Einkauf|采购前|ก่อนสั่ง",v.check);
     row("Документы|Documents|Dokumente|文件|เอกสาร",v.docs);
     const copy=node("button",card,toolLang("Копировать идею|Copy idea|Idee kopieren|复制方案|คัดลอก"),"secondary");
     copy.onclick=()=>copyText(lines.join("\n"));
     history.push(lines.slice(1).join("\n"));
   });
   return history.join("\n\n");
 }
 function estimate(s){
   const card=document.createElement("article");card.className="ideaCard";$("toolAnswer").prepend(card);
   const funds=Math.floor(s.budget*8/10);
   node("h3",card,"Пробная партия · "+s.platform);
   node("p",card,"На товар "+funds.toLocaleString("ru-RU")+" ₽ · резерв на расходы "+(s.budget-funds).toLocaleString("ru-RU")+" ₽");
   const label=node("label",card,"Цена поставщика за штуку, ₽");
   const a=node("input",label);a.inputMode="decimal";a.placeholder="Например, 220";
   const qty=node("p",card,"Введи цену, чтобы узнать размер партии.");
   a.oninput=()=>{const p=Number(a.value.replace(/\s/g,"").replace(",","."));
     qty.textContent=p>=.01&&Number.isFinite(p)?"Хватит на "+Math.floor(funds*100/Math.round(p*100)).toLocaleString("ru-RU")+" шт.":"Проверь цену."};
 }
 return {setup,selection,render,busy,estimate};
})();

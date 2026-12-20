function walkthrough(first){
 const modal=document.createElement("dialog");
 modal.id="skTour";
 const make=(tag,txt,cls)=>{
  const e=document.createElement(tag);
  if(cls)e.className=cls;
  if(txt)e.textContent=txt;
  return e;
 };
 function btn(label,action,cls="secondary"){
  const b=make("button",label,cls);
  b.type="button";b.onclick=action;return b;
 }
 function row(title,detail){
  const card=make("div",null,"tourRow");
  card.append(make("strong",title),make("small",detail));return card;
 }
 const groups=Array.from(document.querySelectorAll("#functions .skGrid"));
 const tiles=groups.flatMap(g=>Array.from(g.querySelectorAll(".skTile")));
 const last=tiles.length;
 const lang=Math.max(0,["ru","en","de","zh","th"].indexOf(document.documentElement.lang.split("-")[0]));
 const tr=s=>s.split("|")[lang];
 const demos=`Сколько останется с продажи?|How much do you keep?|Was bleibt vom Verkauf?|卖出后能赚多少？|ขายแล้วเหลือเท่าไร
Продажа~990 ₽;Закупка~−350 ₽;Комиссия и доставка~−250 ₽|Sale~990 ₽;Purchase~−350 ₽;Fees and shipping~−250 ₽|Verkauf~990 ₽;Einkauf~−350 ₽;Gebühren und Versand~−250 ₽|售价~990 ₽;采购~−350 ₽;佣金及运费~−250 ₽|ขาย~990 ₽;ต้นทุน~−350 ₽;ค่าธรรมเนียมและส่ง~−250 ₽
390 ₽ до налогов|390 ₽ before tax|390 ₽ vor Steuern|税前 390 ₽|390 ₽ ก่อนหักภาษี
Сколько съедает реклама?|What share goes to ads?|Wie hoch ist der Werbeanteil?|广告费占比多少？|ค่าโฆษณาคิดเป็นกี่เปอร์เซ็นต์
Выручка~10 000 ₽;Реклама~1 500 ₽|Revenue~10 000 ₽;Ads~1 500 ₽|Umsatz~10 000 ₽;Werbung~1 500 ₽|营收~10 000 ₽;广告~1 500 ₽|รายได้~10 000 ₽;โฆษณา~1 500 ₽
ДРР 15%. Из каждых 100 ₽ выручки на рекламу уходит 15 ₽.|Ads take 15 ₽ of every 100 ₽ earned (15%).|15 % des Umsatzes gehen in Werbung.|每收入 100 ₽，广告费占 15 ₽（15%）。|ค่าโฆษณา 15 ₽ ต่อรายได้ 100 ₽ (15%)
Что убрать с обложки?|What should you remove?|Was kann vom Titelbild weg?|封面该删什么？|ควรตัดอะไรจากภาพปก
На фото кружка, шесть подписей и мелкий логотип. Объём видно только на втором слайде.|Six labels and a tiny logo. Capacity only appears on slide two.|Sechs Texte und ein kleines Logo. Das Volumen steht erst auf Bild zwei.|六个标签和小标志，第二张才显示容量。|มีข้อความหกจุดและโลโก้เล็ก บอกความจุในภาพที่สอง
Увеличь кружку и оставь «500 мл». Материал и уход покажи на следующих слайдах.|Enlarge the mug and keep “500 ml”. Show material and care later.|Becher größer zeigen, „500 ml“ behalten. Material und Pflege folgen später.|放大杯子，保留「500 毫升」。材质和保养放到后面。|ขยายรูปแก้ว เหลือข้อความ “500 มล.” ย้ายวัสดุและการดูแลไปภาพถัดไป
Чем выделиться при одинаковой цене?|Same price. What stands out?|Gleicher Preis. Was hebt dich ab?|同价怎么突出优势？|ราคาเท่ากัน จะขายจุดเด่นอะไร
У нас~500 мл · 990 ₽;У конкурента~350 мл · 990 ₽|Ours~500 ml · 990 ₽;Theirs~350 ml · 990 ₽|Unser Becher~500 ml · 990 ₽;Konkurrenz~350 ml · 990 ₽|本品~500 ml · 990 ₽;竞品~350 ml · 990 ₽|ของเรา~500 ml · 990 ₽;คู่แข่ง~350 ml · 990 ₽
На 150 мл больше за ту же цену. Покажи объём на первом фото.|150 ml more for the same price. Show capacity up front.|150 ml mehr zum gleichen Preis. Volumen aufs Titelbild.|同价多 150 毫升。首图标明容量。|จุเพิ่ม 150 มล. ในราคาเท่ากัน ใส่ความจุบนภาพปก
Что волнует покупателей?|What worries buyers?|Was beschäftigt Käufer?|买家最关心什么？|ลูกค้ากังวลเรื่องอะไร
«Течёт в сумке», «Крышка протекает», «Удобно держать».|“Leaks in my bag”, “Leaky lid”, “Easy to hold”.|„Läuft aus“, „Deckel undicht“, „Liegt gut in der Hand“.|「包里漏水」「杯盖漏水」「握着舒服」。|“รั่วในกระเป๋า” “ฝารั่ว” “จับถนัดมือ”
2 из 3 отзывов про протечки. Проверь уплотнитель и покажи, как закрывать крышку.|2 of 3 mention leaks. Check the seal and show how to close the lid.|2 von 3 melden Lecks. Dichtung prüfen und das Schließen zeigen.|3 条中有 2 条提到漏水。检查密封圈并演示如何关盖。|2 ใน 3 รีวิวบอกว่ารั่ว ตรวจซีลและสาธิตการปิดฝา
Что докупить к кружке?|What could you stock next?|Was passt ins Sortiment?|可以搭配采购什么？|ควรสั่งอะไรเพิ่ม
Бюджет~5 000 ₽;Ниша~Аксессуары|Budget~5 000 ₽;Niche~Accessories|Budget~5 000 ₽;Nische~Zubehör|预算~5 000 ₽;品类~配件|งบ~5 000 ₽;หมวด~อุปกรณ์เสริม
Проверь спрос на ёршики для узких крышек. Начни с образца и проверь, проходит ли щётка в паз.|Check demand for lid brushes. Test a sample in the groove first.|Nachfrage nach Deckelbürsten prüfen. Erst ein Muster in der Rille testen.|查看杯盖清洁刷需求，先试样品是否适合凹槽。|เช็กความต้องการแปรงล้างฝา แล้วลองตัวอย่างว่าพอดีร่องไหม
Как изменился интерес на WB?|How did searches change?|Wie hat sich die Suche verändert?|WB 搜索量有何变化？|ยอดค้นหา WB เปลี่ยนอย่างไร
Раньше~8 000;Сейчас~10 000|Before~8 000;Now~10 000|Vorher~8 000;Jetzt~10 000|之前~8 000;现在~10 000|ก่อน~8 000;ตอนนี้~10 000
+25% за равные периоды. Это рост числа запросов, по нему нельзя судить о продажах.|+25% over equal periods. Searches alone cannot tell you sales.|+25 % in gleich langen Zeiträumen. Daraus lassen sich keine Verkäufe ableiten.|等长周期搜索量增长 25%，无法据此推算销量。|ยอดค้นหาเพิ่ม 25% ในช่วงเวลาเท่ากัน ยังสรุปยอดขายไม่ได้
Как вписать ключи в описание?|How do keywords fit naturally?|Wie passen Suchbegriffe in den Text?|关键词怎么自然融入？|ใส่คำค้นให้เป็นธรรมชาติอย่างไร
Термокружка · 500 мл · сталь · для кофе|Travel mug · 500 ml · steel · coffee|Thermobecher · 500 ml · Stahl · Kaffee|保温杯 · 500 毫升 · 钢 · 咖啡|แก้วเก็บอุณหภูมิ · 500 มล. · เหล็ก · กาแฟ
Стальная термокружка на 500 мл подойдёт для утреннего кофе по дороге на работу.|A 500 ml steel travel mug for your morning coffee on the way to work.|Ein Thermobecher aus Stahl mit 500 ml für den Kaffee auf dem Arbeitsweg.|500 毫升钢制保温杯，通勤路上享用晨间咖啡。|แก้วเก็บอุณหภูมิเหล็ก 500 มล. สำหรับกาแฟเช้าระหว่างเดินทางไปทำงาน
Что даёт эта характеристика?|Why does this feature matter?|Was bringt dieses Merkmal?|这个功能有什么好处？|คุณสมบัตินี้ช่วยอะไร
Крышка открывается одной рукой.|The lid opens with one hand.|Der Deckel lässt sich einhändig öffnen.|单手开盖。|เปิดฝาได้ด้วยมือเดียว
Открой кружку одной рукой, пока в другой телефон.|Open your mug while holding your phone in the other hand.|Öffne den Becher mit einer Hand, während du das Handy hältst.|一手拿手机，另一手轻松开盖。|เปิดแก้วได้แม้อีกมือกำลังถือโทรศัพท์
Как предложить комплект?|How do you pitch a bundle?|Wie bewirbst du ein Set?|怎样推荐套装？|เสนอขายเป็นชุดอย่างไร
Кружка и щётка отдельно~1 190 ₽;Вместе~990 ₽|Bought separately~1 190 ₽;Bundle~990 ₽|Einzeln~1 190 ₽;Im Set~990 ₽|单买~1 190 ₽;套装~990 ₽|ซื้อแยก~1 190 ₽;ซื้อคู่~990 ₽
Термокружка и щётка для крышки за 990 ₽. В комплекте на 200 ₽ дешевле.|Mug and lid brush for 990 ₽. Save 200 ₽ together.|Becher und Deckelbürste für 990 ₽. Im Set 200 ₽ sparen.|保温杯和杯盖刷套装 990 ₽，省 200 ₽。|แก้วพร้อมแปรงล้างฝา 990 ₽ ประหยัด 200 ₽
Что написать в объявлении?|What goes in the listing?|Was gehört in die Anzeige?|商品信息怎么写？|เขียนประกาศอย่างไร
Новая · 500 мл · 990 ₽ · самовывоз|New · 500 ml · 990 ₽ · pickup|Neu · 500 ml · 990 ₽ · Abholung|全新 · 500 ml · 990 ₽ · 自提|ใหม่ · 500 ml · 990 ₽ · รับเอง
Продам новую термокружку 500 мл за 990 ₽. Можно забрать лично. Напишите, чтобы договориться о встрече.|New 500 ml travel mug for 990 ₽. Local pickup. Message me to arrange a time.|Neuer Thermobecher, 500 ml, 990 ₽. Abholung nach Absprache. Schreib mir für einen Termin.|全新保温杯 500 毫升，990 ₽。可自提，请私信预约。|ขายแก้วเก็บอุณหภูมิใหม่ 500 มล. ราคา 990 ₽ นัดรับได้ ทักเพื่อนัดเวลา
Что публиковать три дня подряд?|Three days of posts?|Was postest du an drei Tagen?|连续三天发什么？|โพสต์อะไรสามวันติด
Задача — показать кружку в деле и ответить на вопросы.|Show the mug in use and answer questions.|Becher im Alltag zeigen und Fragen beantworten.|演示使用场景并回答问题。|สาธิตการใช้แก้วและตอบคำถาม
День 1 — сколько кофе помещается. День 2 — тест крышки. День 3 — как промыть уплотнитель.|Day 1 — capacity. Day 2 — lid test. Day 3 — cleaning the seal.|Tag 1 – Füllmenge. Tag 2 – Deckeltest. Tag 3 – Dichtung reinigen.|第 1 天展示容量，第 2 天测试杯盖，第 3 天清洗密封圈。|วันแรกโชว์ความจุ วันที่สองทดสอบฝา วันที่สามสอนล้างซีล
Как снять ролик за 15 секунд?|A 15-second reel?|Wie sieht ein 15-Sekunden-Clip aus?|15 秒视频怎么拍？|ถ่ายคลิป 15 วินาทีอย่างไร
Съёмка без голоса. Нужно показать объём.|No voice-over. Show the capacity.|Ohne Sprecher. Das Volumen zeigen.|无旁白，展示容量。|ไม่มีเสียงบรรยาย เน้นความจุ
0–3 с — «Влезут две чашки?» 3–12 с — перелей две порции по 200 мл. 12–15 с — покажи, сколько места осталось.|0–3s “Will two cups fit?” 3–12s pour twice, 200 ml each. 12–15s show the space left.|0–3 s „Passen zwei Tassen rein?“ 3–12 s zweimal 200 ml eingießen. 12–15 s freien Platz zeigen.|0–3 秒「能装两杯吗？」3–12 秒倒入两份 200 毫升，最后 3 秒展示剩余空间。|0–3 วิ “ใส่ได้สองแก้วไหม” 3–12 วิ เทสองครั้ง ครั้งละ 200 มล. ช่วงท้ายโชว์พื้นที่เหลือ
Что ответить покупателю?|How would you reply?|Wie antwortest du?|如何回复买家？|ตอบลูกค้าอย่างไร
«Поместится в подстаканник?» Диаметр дна — 7 см.|“Will it fit my cup holder?” Base diameter 7 cm.|„Passt er in den Getränkehalter?“ Boden 7 cm breit.|「能放进杯架吗？」杯底直径 7 厘米。|“ใส่ที่วางแก้วได้ไหม” ฐานกว้าง 7 ซม.
Диаметр дна 7 см. Измерьте подстаканник в самой узкой части и оставьте небольшой запас.|The base is 7 cm across. Measure the narrowest part of the holder and allow a little extra room.|Der Boden ist 7 cm breit. Bitte an der engsten Stelle messen und etwas Spiel einplanen.|杯底直径 7 厘米，请量杯架最窄处并留出一点余量。|ฐานกว้าง 7 ซม. วัดส่วนแคบสุดของที่วางแก้วและเผื่อที่เล็กน้อย
Как ответить на негативный отзыв?|How to reply to a bad review?|Wie reagierst du auf Kritik?|怎么回应差评？|ตอบรีวิวลบอย่างไร
★★☆☆☆ «Крышка пришла с трещиной».|★★☆☆☆ “The lid arrived cracked.”|★★☆☆☆ „Der Deckel kam mit einem Riss an.“|★★☆☆☆「收到时杯盖已裂。」|★★☆☆☆ “ได้รับฝาที่แตกร้าว”
Жаль, что крышка пришла повреждённой. Пришлите фото в чат заказа, поможем разобраться с заменой.|Sorry the lid arrived damaged. Send a photo in the order chat so we can help with replacement options.|Es tut uns leid, dass der Deckel beschädigt ankam. Bitte sende ein Foto im Bestellchat. Wir prüfen den Austausch.|很抱歉杯盖到货时有损坏。请在订单聊天中发照片，我们会协助处理换货。|ขอโทษที่ฝาเสียหาย ช่วยส่งรูปในแชตคำสั่งซื้อ เราจะช่วยตรวจสอบเรื่องเปลี่ยนสินค้า
Где прервался диалог?|Where did the chat stall?|Wo stockt das Gespräch?|对话卡在哪里？|บทสนทนาสะดุดตรงไหน
Покупатель — «Есть 500 мл в чёрном?» Продавец — «Есть».|Buyer “Black in 500 ml?” Seller “Yes.”|Kunde „500 ml in Schwarz?“ Verkäufer „Ja.“|买家「有黑色 500 毫升吗？」卖家「有。」|ลูกค้า “มีสีดำ 500 มล. ไหม” ผู้ขาย “มี”
Покупателю не подсказали следующий шаг. Попробуй так — «Да, есть. Прислать ссылку на чёрную модель?»|Give a next step. “Yes, we have it. Shall I send the link to the black one?”|Der nächste Schritt fehlt. „Ja, soll ich den Link zur schwarzen Variante schicken?“|补上下一步。「有的，需要发黑色款链接吗？」|เสนอขั้นต่อไป “มีค่ะ ให้ส่งลิงก์รุ่นสีดำไหมคะ”
Как отработать возражение?|How do you handle an objection?|Wie reagierst du auf Einwände?|如何回应异议？|รับมือข้อโต้แย้งอย่างไร
Покупатель — «В другом магазине на 200 ₽ дешевле».|Buyer “It’s 200 ₽ cheaper elsewhere.”|Kunde „Woanders kostet er 200 ₽ weniger.“|买家「别家便宜 200 ₽。」|ลูกค้า “ร้านอื่นถูกกว่า 200 ₽”
Сначала уточни условия. «Подскажите, там тоже 500 мл и щётка в комплекте? Давайте сравним».|Clarify first. “Does that include the brush and the same 500 ml size? Let’s compare.”|Erst nachfragen. „Sind es dort auch 500 ml inklusive Bürste? Vergleichen wir kurz.“|先确认条件。「也是 500 毫升并附带刷子吗？我们可以对比一下。」|ถามให้ชัดก่อน “ขนาด 500 มล. และมีแปรงด้วยไหม ลองเทียบกันดูค่ะ”`.split("\n").map(tr);
 function sticker(tile){
  const icon=tile.querySelector("svg").cloneNode(true);
  icon.removeAttribute("id");
  icon.style.setProperty("--accent",tile.style.getPropertyValue("--accent"));
  return icon;
 }
 function show(n){
  const top=make("div",null,"tourTop"),body=make("div",null,"tourBody"),foot=make("div",null,"tourFoot");
  const close=()=>modal.close();
  const title=make("h2");title.id="tourTitle";
  if(n<0){
   title.textContent="О приложении";
   body.append(make("div","SellerKit Studio","tourKicker"),title);
   const info=(i,name,desc)=>{
    const card=row(name,desc);
    card.querySelector("strong").prepend(sticker(tiles[i]));
    body.append(card);return card;
   };
   info(6,"Данные WB",tr("Источник — отчёты Wildberries. План обновления — раз в неделю. Над результатами указаны периоды наблюдения и сравнения. Цифры показывают, сколько раз искали товар. Данных о заказах и остатках у нас нет.|Source: Wildberries reports. Updates are planned weekly. Check the periods above the results. Counts show searches. Orders and stock are unavailable.|Quelle sind Wildberries-Berichte. Wöchentliche Updates sind geplant. Die Zeiträume stehen über den Ergebnissen. Gezählt werden Suchanfragen. Bestellungen und Bestände sind nicht verfügbar.|来源为 Wildberries 报表，计划每周更新。请查看结果上方的对比周期。数据仅代表搜索次数，不含订单或库存。|ข้อมูลจากรายงาน Wildberries วางแผนอัปเดตทุกสัปดาห์ ดูช่วงเวลาเหนือผลลัพธ์ ตัวเลขคือจำนวนการค้นหา ไม่มีข้อมูลคำสั่งซื้อหรือสต็อก"));
   info(0,"Тарифы площадок",tr("Сверку ставок планируем раз в месяц. Комиссия и доставка зависят от категории, схемы работы и габаритов. Перед закупкой сравни цифры с кабинетом продавца и при необходимости измени их в калькуляторе.|Rates are scheduled for monthly review. Fees and delivery vary by category, fulfilment and size. Check your seller account before buying stock and edit the calculator values as needed.|Eine monatliche Prüfung ist geplant. Gebühren und Versand hängen von Kategorie, Versandart und Größe ab. Vor dem Einkauf im Verkäuferkonto prüfen und bei Bedarf im Rechner ändern.|计划每月核对费率。佣金和运费取决于类目、配送方式及尺寸。进货前请在卖家后台核对并调整计算器数值。|วางแผนตรวจอัตราทุกเดือน ค่าธรรมเนียมและค่าส่งขึ้นกับหมวด วิธีจัดส่ง และขนาด ตรวจในบัญชีผู้ขายก่อนสั่งซื้อและแก้ตัวเลขในเครื่องคิดเลขได้"));
   const terms=info(1,tr("Подписка и оплата|Subscription and payment|Abo und Zahlung|订阅与付款|สมาชิกและการชำระเงิน"),"");
   terms.lastChild.remove();
   for(const p of document.querySelectorAll("#billingTerms p"))terms.append(p.firstElementChild.cloneNode(true));
   info(8,"ИИ-ассистент",tr("Дневной лимит указан в чате. Ассистент видит то, что ты ему отправляешь. Проверяй расчёты и факты перед публикацией.|Your daily limit is in the chat. The assistant uses what you send. Check calculations and facts before publishing.|Das Tageslimit steht im Chat. Der Assistent nutzt deine Angaben. Prüfe Zahlen und Fakten vor der Veröffentlichung.|每日限额见聊天。助手根据你提供的信息回答。发布前请核对数字和事实。|ดูโควตารายวันในแชต ผู้ช่วยใช้ข้อมูลที่คุณส่ง ตรวจตัวเลขและข้อเท็จจริงก่อนเผยแพร่"));
   info(2,"Мои товары","Расчёты, тексты и диалоги хранятся на этом устройстве.");
   foot.append(btn("Закрыть",close,"tourNext"));
  }else{
   const bars=make("div",null,"tourBars");
   for(let j=0;j<last;j++)bars.append(make("i",null,j<=n?"lit":""));
   top.append(bars,btn("Пропустить",close));
   if(n===last){
    title.textContent="С чего начнём?";
    body.append(make("div","17 инструментов","tourKicker"),title);
    for(const id of ["calc","functions","assistant"])body.append(btn(document.querySelector(".launch."+id+" strong").textContent,()=>{close();openPage(id)},"secondary tourRow"));
   }else{
    const tile=tiles[n],name=tile.querySelector("strong").textContent;
    const head=make("div",null,"tourHead"),pick=make("select");
    pick.setAttribute("aria-label",tr("Выбрать пример|Choose example|Beispiel wählen|选择示例|เลือกตัวอย่าง"));
    tiles.forEach((t,i)=>pick.add(new Option(t.querySelector("strong").textContent,i,false,i===n)));
    pick.onchange=()=>show(pick.selectedIndex);
    const wrap=make("div");
    wrap.append(make("div",tile.parentElement.previousElementSibling.textContent+" · "+(n+1)+" / "+last,"tourKicker"),pick);
    head.append(sticker(tile),wrap);
    title.textContent=demos[3*n];
    const example=make("div",null,"tourExample");
    example.append(make("strong","Пример · Термокружка","tourCaption"));
    for(const item of demos[3*n+1].split(";")){
     const [label,value]=item.split("~");
     example.append(value?row(label,value):make("p",label,"tourPrompt"));
    }
    const answer=make("div",demos[3*n+2],"tourAnswer");answer.hidden=true;
    const reveal=btn(n===0?"Показать прибыль":tr("Показать результат|Show result|Ergebnis anzeigen|查看结果|ดูผลลัพธ์"),()=>{
      answer.hidden=!answer.hidden;
      reveal.setAttribute("aria-expanded",String(!answer.hidden));
      reveal.textContent=answer.hidden?initial:tr("Скрыть|Hide|Ausblenden|收起|ซ่อน");
      if(!answer.hidden)answer.scrollIntoView({block:"nearest"});
    });
    const initial=reveal.textContent;
    answer.id="tourAnswer";reveal.setAttribute("aria-controls",answer.id);reveal.setAttribute("aria-expanded","false");
    example.append(reveal,answer);
    body.append(head,title,example,btn(name+" →",()=>{close();tile.click()},"secondary tourOpen"));
   }
   if(n>0)foot.append(btn("←",()=>show(n-1)));
   foot.append(btn(n===last?"Готово":"Дальше",n===last?close:()=>show(n+1),"tourNext"));
  }
  modal.replaceChildren(top,body,foot);
  if(modal.open)foot.lastChild.focus({preventScroll:true});
 }
 modal.setAttribute("aria-labelledby","tourTitle");
 modal.addEventListener("close",()=>modal.remove(),{once:true});
 document.body.append(modal);show(first);modal.showModal();
}
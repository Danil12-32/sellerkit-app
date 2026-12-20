function walkthrough(first){
 if(document.querySelector("#skTour[open]"))return;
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
Какая доля выручки уходит на рекламу?|What share goes to ads?|Wie hoch ist der Werbeanteil?|广告费占比多少？|ค่าโฆษณาคิดเป็นกี่เปอร์เซ็นต์
Выручка~10 000 ₽;Реклама~1 500 ₽|Revenue~10 000 ₽;Ads~1 500 ₽|Umsatz~10 000 ₽;Werbung~1 500 ₽|营收~10 000 ₽;广告~1 500 ₽|รายได้~10 000 ₽;โฆษณา~1 500 ₽
ДРР 15%. Из каждых 100 ₽ выручки на рекламу уходит 15 ₽.|Ads take 15 ₽ of every 100 ₽ earned (15%).|15 % des Umsatzes gehen in Werbung.|每收入 100 ₽，广告费占 15 ₽（15%）。|ค่าโฆษณา 15 ₽ ต่อรายได้ 100 ₽ (15%)
Что убрать с обложки?|What should you remove?|Was kann vom Titelbild weg?|封面该删什么？|ควรตัดอะไรจากภาพปก
На фото кружка, шесть подписей и мелкий логотип. Объём видно только на втором слайде.|Six labels and a tiny logo. Capacity only appears on slide two.|Sechs Texte und ein kleines Logo. Das Volumen steht erst auf Bild zwei.|六个标签和小标志，第二张才显示容量。|มีข้อความหกจุดและโลโก้เล็ก บอกความจุในภาพที่สอง
Увеличь кружку и оставь «500 мл». Материал и уход покажи на следующих слайдах.|Enlarge the mug and keep “500 ml”. Show material and care later.|Becher größer zeigen, „500 ml“ behalten. Material und Pflege folgen später.|放大杯子，保留「500 毫升」。材质和保养放到后面。|ขยายรูปแก้ว เหลือข้อความ “500 มล.” ย้ายวัสดุและการดูแลไปภาพถัดไป
Чем выделиться при одинаковой цене?|Same price. What stands out?|Gleicher Preis. Was hebt dich ab?|同价怎么突出优势？|ราคาเท่ากัน จะขายจุดเด่นอะไร
У нас~500 мл · 990 ₽;У конкурента~350 мл · 990 ₽|Ours~500 ml · 990 ₽;Theirs~350 ml · 990 ₽|Unser Becher~500 ml · 990 ₽;Konkurrenz~350 ml · 990 ₽|本品~500 ml · 990 ₽;竞品~350 ml · 990 ₽|ของเรา~500 ml · 990 ₽;คู่แข่ง~350 ml · 990 ₽
На 150 мл больше за ту же цену. Покажи объём на первом фото.|150 ml more for the same price. Show capacity up front.|150 ml mehr zum gleichen Preis. Volumen aufs Titelbild.|同价多 150 毫升。首图标明容量。|จุเพิ่ม 150 มล. ในราคาเท่ากัน ใส่ความจุบนภาพปก
На что жалуются чаще?|What’s the main complaint?|Was wird öfter bemängelt?|主要投诉是什么？|ลูกค้าบ่นเรื่องใดบ่อย
«Течёт в сумке», «Крышка протекает», «Удобно держать».|“Leaks in my bag”, “Leaky lid”, “Easy to hold”.|„Läuft aus“, „Deckel undicht“, „Liegt gut in der Hand“.|「包里漏水」「杯盖漏水」「握着舒服」。|“รั่วในกระเป๋า” “ฝารั่ว” “จับถนัดมือ”
2 из 3 отзывов про протечки. Проверь уплотнитель и покажи, как закрывать крышку.|2 of 3 mention leaks. Check the seal and show how to close the lid.|2 von 3 melden Lecks. Dichtung prüfen und das Schließen zeigen.|3 条中有 2 条提到漏水。检查密封圈并演示如何关盖。|2 ใน 3 รีวิวบอกว่ารั่ว ตรวจซีลและสาธิตการปิดฝา
С чего начать закупку?|How to start sourcing?|Wie beginnt der Einkauf?|采购第一步是什么？|เริ่มจัดซื้ออย่างไร
Бюджет~5 000 ₽;Ниша~Аксессуары|Budget~5 000 ₽;Niche~Accessories|Budget~5 000 ₽;Nische~Zubehör|预算~5 000 ₽;品类~配件|งบ~5 000 ₽;หมวด~อุปกรณ์เสริม
Проверь спрос на ёршики для узких крышек. Начни с образца и проверь, проходит ли щётка в паз.|Check demand for lid brushes. Test a sample in the groove first.|Nachfrage nach Deckelbürsten prüfen. Erst ein Muster in der Rille testen.|查看杯盖清洁刷需求，先试样品是否适合凹槽。|เช็กความต้องการแปรงล้างฝา แล้วลองตัวอย่างว่าพอดีร่องไหม
На сколько выросло число запросов?|How much did searches grow?|Wie stark stiegen die Suchanfragen?|搜索量增长多少？|ยอดค้นหาเพิ่มเท่าไร
Прошлая неделя~8 000;Эта неделя~10 000|Last week~8 000;This week~10 000|Vorwoche~8 000;Diese Woche~10 000|上周~8 000;本周~10 000|สัปดาห์ก่อน~8 000;สัปดาห์นี้~10 000
+25% за равные периоды. Это рост числа запросов, по нему нельзя судить о продажах.|+25% over equal periods. Searches alone cannot tell you sales.|+25 % in gleich langen Zeiträumen. Daraus lassen sich keine Verkäufe ableiten.|等长周期搜索量增长 25%，无法据此推算销量。|ยอดค้นหาเพิ่ม 25% ในช่วงเวลาเท่ากัน ยังสรุปยอดขายไม่ได้
Для кого пишем описание?|Who is it for?|Für wen ist der Text?|文案写给谁？|เขียนให้ใคร
Термокружка · 500 мл · сталь · для кофе|Travel mug · 500 ml · steel · coffee|Thermobecher · 500 ml · Stahl · Kaffee|保温杯 · 500 毫升 · 钢 · 咖啡|แก้วเก็บอุณหภูมิ · 500 มล. · เหล็ก · กาแฟ
Стальная термокружка на 500 мл подойдёт для утреннего кофе по дороге на работу.|A 500 ml steel travel mug for your morning coffee on the way to work.|Ein Thermobecher aus Stahl mit 500 ml für den Kaffee auf dem Arbeitsweg.|500 毫升钢制保温杯，通勤路上享用晨间咖啡。|แก้วเก็บอุณหภูมิเหล็ก 500 มล. สำหรับกาแฟเช้าระหว่างเดินทางไปทำงาน
Что вынести на обложку?|What belongs on the cover?|Was gehört aufs Titelbild?|封面突出什么？|เน้นอะไรบนปก
Пауэрбанк на 20 000 мА·ч. Встроены два кабеля — USB-C и Lightning. Чем выделить его среди моделей без кабелей?|20,000 mAh power bank with built-in USB-C and Lightning cables. Compare it to cable-free models.|Powerbank mit 20.000 mAh und integriertem USB-C- und Lightning-Kabel. Was unterscheidet sie von Modellen ohne Kabel?|20,000 毫安时充电宝，内置 USB-C 和 Lightning 两条线。和不带线的型号相比有何优势？|พาวเวอร์แบงก์ 20,000 mAh มีสาย USB-C และ Lightning ในตัว ต่างจากรุ่นไม่มีสายอย่างไร
Два кабеля всегда с собой\\nUSB-C и Lightning встроены в пауэрбанк.|Leave loose cables at home\\nUSB-C and Lightning cables built in.|Ladekabel zu Hause lassen\\nUSB-C und Lightning sind integriert.|出门无需另带线\\n自带 USB-C 和 Lightning 双线。|ไม่ต้องพกสายเพิ่ม\\nมีสาย USB-C และ Lightning ในตัว
Как предложить комплект?|How do you pitch a bundle?|Wie bewirbst du ein Set?|怎样推荐套装？|เสนอขายเป็นชุดอย่างไร
Кружка и щётка отдельно~1 190 ₽;Вместе~990 ₽|Bought separately~1 190 ₽;Bundle~990 ₽|Einzeln~1 190 ₽;Im Set~990 ₽|单买~1 190 ₽;套装~990 ₽|ซื้อแยก~1 190 ₽;ซื้อคู่~990 ₽
Термокружка и щётка для крышки за 990 ₽. В комплекте на 200 ₽ дешевле.|Mug and lid brush for 990 ₽. Save 200 ₽ together.|Becher und Deckelbürste für 990 ₽. Im Set 200 ₽ sparen.|保温杯和杯盖刷套装 990 ₽，省 200 ₽。|แก้วพร้อมแปรงล้างฝา 990 ₽ ประหยัด 200 ₽
Что можно обещать в объявлении?|What can you promise?|Was kannst du zusagen?|可以承诺什么？|รับปากอะไรได้บ้าง
Новый рюкзак · 20 л · 1 990 ₽ · самовывоз|New backpack · 20 L · 1 990 ₽ · pickup|Neuer Rucksack · 20 l · 1 990 ₽ · Abholung|全新背包 · 20 升 · 1 990 ₽ · 自提|เป้ใหม่ · 20 ลิตร · 1 990 ₽ · รับเอง
Новый рюкзак на 20 л за 1 990 ₽. Можно забрать лично. Напишите, чтобы договориться о встрече.|New 20 L backpack for 1 990 ₽. Message me to arrange pickup.|Neuer 20-l-Rucksack für 1 990 ₽. Abholung nach Absprache.|全新 20 升背包，1 990 ₽，可预约自提。|เป้ใหม่ 20 ลิตร 1 990 ₽ ทักเพื่อนัดรับ
Какой план выбрать на три дня?|What’s your three-day plan?|Welcher Plan für drei Tage?|三天如何安排？|วางแผนสามวันอย่างไร
Задача — показать кружку в деле и ответить на вопросы.|Show the mug in use and answer questions.|Becher im Alltag zeigen und Fragen beantworten.|演示使用场景并回答问题。|สาธิตการใช้แก้วและตอบคำถาม
День 1 — сколько кофе помещается. День 2 — тест крышки. День 3 — как промыть уплотнитель.|Day 1 — capacity. Day 2 — lid test. Day 3 — cleaning the seal.|Tag 1 – Füllmenge. Tag 2 – Deckeltest. Tag 3 – Dichtung reinigen.|第 1 天展示容量，第 2 天测试杯盖，第 3 天清洗密封圈。|วันแรกโชว์ความจุ วันที่สองทดสอบฝา วันที่สามสอนล้างซีล
Как показать объём за 15 секунд?|Show capacity in 15 seconds?|Volumen in 15 Sekunden zeigen?|15 秒如何展示容量？|โชว์ความจุใน 15 วินาทีอย่างไร
Съёмка без голоса. Нужно показать объём.|No voice-over. Show the capacity.|Ohne Sprecher. Das Volumen zeigen.|无旁白，展示容量。|ไม่มีเสียงบรรยาย เน้นความจุ
0–3 с — «Влезут две чашки?» 3–12 с — перелей две порции по 200 мл. 12–15 с — покажи, сколько места осталось.|0–3s “Will two cups fit?” 3–12s pour twice, 200 ml each. 12–15s show the space left.|0–3 s „Passen zwei Tassen rein?“ 3–12 s zweimal 200 ml eingießen. 12–15 s freien Platz zeigen.|0–3 秒「能装两杯吗？」3–12 秒倒入两份 200 毫升，最后 3 秒展示剩余空间。|0–3 วิ “ใส่ได้สองแก้วไหม” 3–12 วิ เทสองครั้ง ครั้งละ 200 มล. ช่วงท้ายโชว์พื้นที่เหลือ
Что ответить покупателю?|How would you reply?|Wie antwortest du?|如何回复买家？|ตอบลูกค้าอย่างไร
«Поместится в подстаканник?» Диаметр дна — 7 см.|“Will it fit my cup holder?” Base diameter 7 cm.|„Passt er in den Getränkehalter?“ Boden 7 cm breit.|「能放进杯架吗？」杯底直径 7 厘米。|“ใส่ที่วางแก้วได้ไหม” ฐานกว้าง 7 ซม.
Диаметр дна 7 см. Измерьте подстаканник в самой узкой части и оставьте небольшой запас.|The base is 7 cm across. Measure the narrowest part of the holder and allow a little extra room.|Der Boden ist 7 cm breit. Bitte an der engsten Stelle messen und etwas Spiel einplanen.|杯底直径 7 厘米，请量杯架最窄处并留出一点余量。|ฐานกว้าง 7 ซม. วัดส่วนแคบสุดของที่วางแก้วและเผื่อที่เล็กน้อย
Как ответить на негативный отзыв?|How to reply to a bad review?|Wie reagierst du auf Kritik?|怎么回应差评？|ตอบรีวิวลบอย่างไร
★★☆☆☆ «Крышка пришла с трещиной».|★★☆☆☆ “The lid arrived cracked.”|★★☆☆☆ „Der Deckel kam mit einem Riss an.“|★★☆☆☆「收到时杯盖已裂。」|★★☆☆☆ “ได้รับฝาที่แตกร้าว”
Жаль, что крышка пришла повреждённой. Пришлите фото в чат заказа, поможем разобраться с заменой.|Sorry the lid arrived damaged. Send a photo in the order chat so we can help with replacement options.|Es tut uns leid, dass der Deckel beschädigt ankam. Bitte sende ein Foto im Bestellchat. Wir prüfen den Austausch.|很抱歉杯盖到货时有损坏。请在订单聊天中发照片，我们会协助处理换货。|ขอโทษที่ฝาเสียหาย ช่วยส่งรูปในแชตคำสั่งซื้อ เราจะช่วยตรวจสอบเรื่องเปลี่ยนสินค้า
Чего не хватает в ответе?|What’s missing from the reply?|Was fehlt in der Antwort?|回复缺了什么？|คำตอบขาดอะไร
Покупатель — «Есть 500 мл в чёрном?» Продавец — «Есть».|Buyer “Black in 500 ml?” Seller “Yes.”|Kunde „500 ml in Schwarz?“ Verkäufer „Ja.“|买家「有黑色 500 毫升吗？」卖家「有。」|ลูกค้า “มีสีดำ 500 มล. ไหม” ผู้ขาย “มี”
Покупателю не подсказали следующий шаг. Попробуй так — «Да, есть. Прислать ссылку на чёрную модель?»|Give a next step. “Yes, we have it. Shall I send the link to the black one?”|Der nächste Schritt fehlt. „Ja, soll ich den Link zur schwarzen Variante schicken?“|补上下一步。「有的，需要发黑色款链接吗？」|เสนอขั้นต่อไป “มีค่ะ ให้ส่งลิงก์รุ่นสีดำไหมคะ”
Как отработать возражение?|How do you handle an objection?|Wie reagierst du auf Einwände?|如何回应异议？|รับมือข้อโต้แย้งอย่างไร
Покупатель — «В другом магазине на 200 ₽ дешевле».|Buyer “It’s 200 ₽ cheaper elsewhere.”|Kunde „Woanders kostet er 200 ₽ weniger.“|买家「别家便宜 200 ₽。」|ลูกค้า “ร้านอื่นถูกกว่า 200 ₽”
Сначала уточни условия. «Подскажите, там тоже 500 мл и щётка в комплекте? Давайте сравним».|Clarify first. “Does that include the brush and the same 500 ml size? Let’s compare.”|Erst nachfragen. „Sind es dort auch 500 ml inklusive Bürste? Vergleichen wir kurz.“|先确认条件。「也是 500 毫升并附带刷子吗？我们可以对比一下。」|ถามให้ชัดก่อน “ขนาด 500 มล. และมีแปรงด้วยไหม ลองเทียบกันดูค่ะ”`.split("\n").map(tr);
 const decisions=`1|640 ₽|390 ₽|990 − 350 − 250 = 390 ₽. С выручки нужно вычесть и закупку, и расходы площадки.|990 − 350 − 250 = 390 ₽. Deduct both costs.|990 − 350 − 250 = 390 ₽. Beide Kosten abziehen.|990 − 350 − 250 = 390 ₽，两项费用都要扣除。|990 − 350 − 250 = 390 ₽ หักต้นทุนทั้งสองส่วน
0|15%|6,7%|1 500 ÷ 10 000 × 100 = 15%.|1 500 ÷ 10 000 × 100 = 15%.|1 500 ÷ 10 000 × 100 = 15%.|1 500 ÷ 10 000 × 100 = 15%.|1 500 ÷ 10 000 × 100 = 15%.
0|Часть подписей/Extra labels/Zusatztexte/多余标签/ข้อความส่วนเกิน|Объём/Capacity/Volumen/容量/ความจุ|В миниатюре шесть подписей трудно прочитать. Проверь обложку в размере поисковой выдачи.|Six labels are hard to read at thumbnail size. Check the search preview.|Sechs Texte sind im kleinen Vorschaubild schwer lesbar.|缩略图很难看清六个标签，先查看搜索预览。|ข้อความหกจุดอ่านยากในภาพเล็ก ลองดูในหน้าค้นหา
1|Лучшая цена/Best price/Bester Preis/最低价/ราคาดีที่สุด|Больше объём/More volume/Mehr Inhalt/容量更大/จุมากกว่า|Цены равны. Зато разницу в объёме легко проверить по характеристикам.|Prices match. Capacity is a measurable difference.|Die Preise sind gleich. Das Volumen unterscheidet sich messbar.|价格相同，容量差异有据可查。|ราคาเท่ากัน แต่ความจุต่างกันชัดเจน
1|Ручка/Handle/Griff/杯柄/หูจับ|Крышка/Lid/Deckel/杯盖/ฝา|Три отзыва дают повод проверить товар. По ним нельзя оценить долю брака во всей партии.|Three reviews warrant a check, but cannot establish a batch defect rate.|Drei Bewertungen sind ein Hinweis, keine belastbare Fehlerquote.|三条评价提示需要检查，无法估算整批缺陷率。|สามรีวิวชี้ว่าควรตรวจ แต่ยังสรุปอัตราของเสียทั้งล็อตไม่ได้
0|Взять образец/Get a sample/Muster testen/先拿样品/ลองตัวอย่าง|Заказать партию/Order a batch/Charge kaufen/批量购买/ซื้อทั้งล็อต|Бюджет известен. До заказа партии ещё нужны закупочная цена, спрос и расходы на продажу.|Before buying a batch, check unit cost, demand and selling costs.|Vor dem Einkauf Stückpreis, Nachfrage und Vertriebskosten prüfen.|批量订货前还要核实进价、需求和销售成本。|ก่อนสั่งล็อตให้เช็กต้นทุน ความต้องการและค่าใช้จ่าย
1|+20%|+25%|(10 000 − 8 000) ÷ 8 000 × 100 = 25%.|2 000 ÷ 8 000 × 100 = 25%.|2 000 ÷ 8 000 × 100 = 25%.|2 000 ÷ 8 000 × 100 = 25%。|2 000 ÷ 8 000 × 100 = 25%
2|Для дороги/Travel/Unterwegs/通勤/เดินทาง|Для офиса/Office/Büro/办公/สำนักงาน|Для рабочего стола выбирай стальную термокружку на 500 мл — хватит на две порции кофе по 250 мл.|A 500 ml steel travel mug for your desk holds two 250 ml coffees.|Ein 500-ml-Thermobecher aus Stahl fürs Büro fasst zwei Portionen Kaffee à 250 ml.|办公桌上的 500 毫升钢制保温杯，可装两份 250 毫升咖啡。|แก้วเก็บอุณหภูมิเหล็ก 500 มล. สำหรับโต๊ะทำงาน จุกาแฟได้สองแก้ว แก้วละ 250 มล.
0|Кабели внутри/Built-in cables/Integrierte Kabel/自带线/สายในตัว|Быстрее всех/Fastest/Am schnellsten/最快/เร็วที่สุด|Скорость зарядки не указана. Для сравнения нужны мощность и результаты тестов.|Charging speed is unknown. A comparison needs power data and tests.|Ohne Leistungsdaten und Tests ist kein Tempovergleich möglich.|未提供充电速度。比较前需核实功率和测试结果。|ยังไม่มีข้อมูลกำลังไฟและผลทดสอบความเร็ว
1|Экономия 25%/Save 25%/25% sparen/省25%/ลด 25%|−200 ₽|1 190 − 990 = 200 ₽. Это около 17% от цены двух товаров по отдельности.|200 ₽ is about 17% off the separate prices.|200 ₽ sind rund 17 % der Einzelpreise zusammen.|节省 200 ₽，约为单买总价的 17%。|ประหยัด 200 ₽ ประมาณ 17% จากราคาซื้อแยก
0|Самовывоз/Pickup/Abholung/自提/รับเอง|Доставка сегодня/Delivery today/Heute geliefert/当天送达/ส่งวันนี้|Указан только самовывоз. Срок доставки нужно согласовать с продавцом.|Only pickup is confirmed. Ask the seller about shipping.|Nur Abholung ist bestätigt. Versand bitte erfragen.|仅确认可自提，配送时间需要询问。|ยืนยันแค่รับเอง ถามผู้ขายก่อนเรื่องจัดส่ง
2|Показать товар/Show the product/Produkt zeigen/展示商品/โชว์สินค้า|Снять сомнения/Address doubts/Fragen klären/解答疑问/คลายข้อสงสัย|День 1 — сравни размер с ладонью. День 2 — покажи крышку крупно. День 3 — ответь на вопрос из отзывов.|Day 1 — compare size to a hand. Day 2 — lid close-up. Day 3 — answer a review question.|Tag 1 – Größenvergleich mit der Hand. Tag 2 – Deckel im Detail. Tag 3 – Frage aus einer Rezension.|第 1 天用手对比大小，第 2 天展示杯盖，第 3 天解答评论问题。|วันแรกเทียบขนาดกับมือ วันที่สองซูมฝา วันที่สามตอบคำถามจากรีวิว
2|Две чашки/Two cups/Zwei Tassen/两杯/สองแก้ว|Мерный стакан/Measuring cup/Messbecher/量杯/ถ้วยตวง|0–3 с — покажи отметку 500 мл. 3–12 с — перелей воду в кружку одним кадром. 12–15 с — покажи уровень воды.|0–3s show 500 ml. 3–12s pour in one take. 12–15s show the water level.|0–3 s 500 ml zeigen. 3–12 s ohne Schnitt eingießen. 12–15 s Füllstand zeigen.|0–3 秒展示 500 毫升刻度，3–12 秒连续倒水，12–15 秒展示水位。|0–3 วิ โชว์ขีด 500 มล. 3–12 วิ เทแบบไม่ตัดภาพ 12–15 วิ โชว์ระดับน้ำ
1|Точно войдёт/It fits/Passt sicher/一定合适/ใส่ได้แน่|Уточнить размер/Ask for size/Maße erfragen/询问尺寸/ถามขนาด|Мы знаем диаметр дна, а размер подстаканника пока неизвестен.|We only know the mug’s base diameter.|Nur der Bodendurchmesser ist bekannt.|目前只知道杯底直径。|เรารู้แค่ขนาดฐานแก้ว
0|Попросить фото/Ask for photo/Foto erbitten/请发照片/ขอรูป|Обещать замену/Promise exchange/Ersatz zusagen/保证换货/รับปากเปลี่ยน|Сначала проверь повреждение и условия замены. Личные данные лучше обсуждать в чате заказа.|Check the damage and exchange terms first. Keep personal details private.|Erst Schaden und Bedingungen prüfen. Persönliches im Bestellchat klären.|先核实损坏和换货条件，个人信息请私聊。|ตรวจความเสียหายและเงื่อนไขก่อน คุยข้อมูลส่วนตัวในแชต
1|Нет скидки/No discount/Kein Rabatt/没打折/ไม่มีส่วนลด|Нет следующего шага/No next step/Kein nächster Schritt/无下一步/ไม่มีขั้นต่อไป|Клиент спросил про наличие конкретной модели. Предложи способ её найти.|The buyer asked about a specific model. Help them find it.|Der Kunde sucht eine bestimmte Variante. Hilf bei der Suche.|买家在找具体款式，帮他找到即可。|ลูกค้าถามหารุ่นที่ต้องการ ช่วยเขาหาสินค้า
0|Сравнить наборы/Compare bundles/Sets vergleichen/对比套装/เทียบชุด|Дать скидку/Offer a discount/Rabatt geben/直接降价/ลดราคา|Разница в цене известна. Состав второго набора пока неизвестен — скидку предлагать рано.|The other bundle’s contents are unknown. Check before discounting.|Der Lieferumfang ist unbekannt. Vor dem Rabatt vergleichen.|尚不清楚对方套装内容，先核实再谈折扣。|ยังไม่รู้ว่าอีกชุดมีอะไรบ้าง เช็กก่อนลดราคา`.split("\n").map(line=>{
  const [key,a,b,...why]=line.split("|");
  return {key:Number(key),options:[a,b].map(v=>v.split("/")[lang]||v),reason:why[lang]};
 });
 const selected=new Map();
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
    example.append(make("strong",tr("Учебный пример · бесплатно|Free practice|Kostenloses Beispiel|免费示例|ตัวอย่างฟรี"),"tourCaption"));
    for(const item of demos[3*n+1].split(";")){
     const [label,value]=item.split("~");
     example.append(value?row(label,value):make("p",label,"tourPrompt"));
    }
    const {key,options,reason}=decisions[n];
    const choice=make("div",null,"tourChoices");
    choice.setAttribute("role","group");
    choice.setAttribute("aria-labelledby","tourTitle");
    const answer=make("div",null,"tourAnswer");
    answer.hidden=true;answer.setAttribute("aria-live","polite");
    const hint=make("small",key===2?tr("Выбери подачу и сравни варианты|Choose an angle and compare|Wähle und vergleiche|选择并比较方案|เลือกและเปรียบเทียบ"):tr("Как думаешь?|What do you think?|Was meinst du?|你怎么看？|คุณคิดอย่างไร"));
    function explain(i,animate=true){
      selected.set(n,i);
      const review=i!==key&&key!==2;
      buttons.forEach((b,j)=>b.setAttribute("aria-pressed",String(i===j)));
      const label=key===2?tr("Вариант текста|Sample copy|Textvorschlag|文案示例|ตัวอย่างข้อความ"):review?tr("Что стоит учесть|Consider this|Beachte dabei|需要注意|สิ่งที่ควรคำนึงถึง"):tr("Верно|Correct|Richtig|正确|ถูกต้อง");
      const result=make("div",null,"tourFeedback");
      result.append(make("small",label));
      if(key!==2)result.append(make("p",reason));
      if(n!==0)result.append(make("strong",key===2&&i===1?reason:demos[n*3+2].replaceAll("\\n","\n")));
      else result.append(make("strong",demos[2],"tourProfit"));
      answer.hidden=false;
      answer.classList.toggle("review",review);
      answer.replaceChildren(result);
      if(animate&&modal.open){
       const quiet=matchMedia("(prefers-reduced-motion: reduce)").matches;
       if(!quiet)result.animate?.([{opacity:0,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:280,easing:"ease-out"});
       body.scrollTop=Math.max(0,body.scrollHeight-body.clientHeight);
      }
    }
    const buttons=options.map((v,i)=>btn(v,()=>explain(i),"secondary"));
    for(const b of buttons)b.setAttribute("aria-pressed","false");
    choice.append(...buttons);example.append(hint,choice,answer);
    if(selected.has(n))explain(selected.get(n),false);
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
// Show practice once on the first ordinary Telegram home visit. Never interrupt deep links.
window.addEventListener("DOMContentLoaded",()=>{
 const user=window.Telegram?.WebApp?.initDataUnsafe;
 if(!user?.user?.id||user.start_param||new URLSearchParams(location.search).has("section"))return;
 const key="sellerkit-intro:"+user.user.id;
 try{
  if(localStorage.getItem(key))return;
  localStorage.setItem(key,"1");
  if(["sellerkit-text-"+user.user.id,"sellerkit-text-"+user.user.id+"-products-v1","sellerkit-appearance:"+user.user.id].some(k=>localStorage.getItem(k)))return;
 }catch{return}
 let active=false;
 const touched=()=>{active=true};
 document.addEventListener("pointerdown",touched,{once:true});
 setTimeout(()=>{
  document.removeEventListener("pointerdown",touched);
  if(!active&&!document.hidden&&!document.getElementById("skWelcome")&&!document.querySelector("dialog[open]")&&document.getElementById("home")?.classList.contains("active"))walkthrough(0);
 },1300);
},{once:true});

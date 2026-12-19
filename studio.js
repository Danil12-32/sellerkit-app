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
 const last=groups.length+1;
 function show(n){
  const top=make("div",null,"tourTop"),body=make("div",null,"tourBody"),foot=make("div",null,"tourFoot");
  const close=()=>modal.close();
  const go=b=>{close();b.click()};
  const title=make("h2");
  title.id="tourTitle";body.append(title);
  if(n<0){
   title.textContent="О приложении";
   body.append(row("Данные WB","Частота запросов за выбранный период. Продажи и остатки не подключены."),row("Тарифы площадок","Тарифы примерные. Замени их значениями из кабинета продавца."),row("Мои товары","Расчёты, тексты и диалоги хранятся на этом устройстве."),row("ИИ-ассистент","Доступен по подписке. Дневной лимит указан в чате. Проверяй факты перед публикацией."));
   foot.append(btn("Закрыть",close,"tourNext"));
  }else{
   const bars=make("div",null,"tourBars");
   for(let j=0;j<=last;j++)bars.append(make("i",null,j<=n?"lit":""));
   top.append(bars,btn("Пропустить",close));
   if(n===0){
    title.textContent="Сколько останется с продажи?";
    const example=make("div",null,"tourExample");
    const reveal=btn("Показать прибыль",()=>{
      reveal.replaceChildren(make("span","Прибыль до налогов"),make("strong","390 ₽"));
    });
    example.append(make("strong","Пример · Термокружка"),row("Продажа","990 ₽"),row("Закупка","−350 ₽"),row("Комиссия и доставка","−250 ₽"),reveal);
    body.append(example);
   }else if(n===last){
    title.textContent="С чего начнём?";
    for(const id of ["calc","functions","assistant"])body.append(btn(document.querySelector(".launch."+id+" strong").textContent,()=>{close();openPage(id)},"secondary tourRow"));
   }else{
    const group=groups[n-1];
    title.textContent=group.previousElementSibling.textContent;
    body.append(make("p","Нажми на инструмент, чтобы открыть его.","muted"));
    for(const tile of group.querySelectorAll(".skTile")){
     const b=btn("",()=>go(tile),"secondary tourTool");
     const copy=make("span");
     copy.append(make("strong",tile.querySelector("strong").textContent),make("small",tile.querySelector("small").textContent));
     b.append(copy,make("span","›"));body.append(b);
    }
   }
   if(n>0)foot.append(btn("←",()=>show(n-1)));
   foot.append(btn(n===last?"Готово":"Дальше",n===last?close:()=>show(n+1),"tourNext"));
  }
  body.prepend(make("div",n<0?"SellerKit Studio":"17 инструментов","tourKicker"));
  modal.replaceChildren(top,body,foot);
  if(modal.open)foot.lastChild.focus({preventScroll:true});
 }
 modal.setAttribute("aria-labelledby","tourTitle");
 modal.addEventListener("close",()=>modal.remove(),{once:true});
 document.body.append(modal);show(first);modal.showModal();
}
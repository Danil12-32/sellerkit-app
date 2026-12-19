(()=>{
 const el=id=>document.getElementById(id);
 const month=()=>{const d=new Date();return historyKey+"-usage-"+d.getFullYear()+"-"+(d.getMonth()+1)};
 function render(){
   const tool=historyItems()?.[0], chat=window.sellerDesigner?.latest();
   const isChat=chat && (!tool || (chat.at||0)>(tool.at||0));
   const [title,...parts]=String(tool?.title||"").split(" · ");
   el("dashTitle").textContent=isChat?"ИИ-ассистент":title||"Создать первый текст";
   el("dashPreview").textContent=isChat?chat.title:parts.join(" · ");
   el("dashHistory").textContent=isChat?"Открыть диалоги":"История";
   el("dashHistory").onclick=()=>openPage(isChat?"assistant":"textHistory");
   el("dashLast").onclick=()=>{
     if(isChat)return window.sellerDesigner.resume();
     if(!tool)return openPage("functions");
     openPage("textHistory");
     const first=el("savedTexts").querySelector("details");
     if(first)first.open=true;
   };
   el("dashMonth").textContent=new Date().toLocaleString(window.sellerkitLanguage()||"ru",{month:"long"});
   try{el("dashTotal").textContent=String(Number(localStorage.getItem(month()))||0)}catch{el("dashTotal").textContent="—"}
 }
 function daily(u){
   el("dashDaily").hidden=!u;
   if(!u)return;
   el("dashLeft").textContent=u.remaining+" / "+u.dailyLimit;
   el("dashBar").max=u.dailyLimit;
   el("dashBar").value=u.remaining;
   el("dashReset").textContent="из "+u.dailyLimit+" · обновится в "+new Date(u.resetAt).toLocaleTimeString("ru-RU",{hour:"2-digit",minute:"2-digit"});
 }
 window.dashboard={render,daily,record(){
   try{const k=month();localStorage.setItem(k,String((Number(localStorage.getItem(k))||0)+1));render()}catch{}
 }};
 render();
 document.addEventListener("visibilitychange",()=>{if(!document.hidden)render()});
 window.addEventListener("storage",e=>{if(e.key===month())render()});
 setInterval(()=>{if(!document.hidden&&el("home").classList.contains("active"))render()},60000);
 const reduce=matchMedia("(prefers-reduced-motion: reduce)");
 const target=e=>e.target.closest("button:not(:disabled),.designSign");
 let held, startY;
 function light(b,e){
   const r=b.getBoundingClientRect();
   const x=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width)),y=Math.max(0,Math.min(1,(e.clientY-r.top)/r.height));
   b.style.setProperty("--px",x*100+"%");b.style.setProperty("--py",y*100+"%");
   b.style.setProperty("--dx",(x-.5)*6+"px");b.style.setProperty("--dy",(y-.5)*4+"px");
 }
 function up(){held?.classList.remove("pressed");held=null}
 document.addEventListener("pointerdown",e=>{
   up();
   const b=target(e);
   if(!b||e.button!==0||reduce.matches||b.closest("#slideDots"))return;
   held=b;startY=e.clientY;light(b,e);b.classList.add("pressed");
 },true);
 document.addEventListener("pointermove",e=>{
   if(reduce.matches)return;
   if(held&&e.pointerType==="touch"&&Math.abs(e.clientY-startY)>15)return up();
   const b=held||target(e);
   if(b)light(b,e);
 },{passive:true});
 for(const event of ["pointerup","pointercancel","blur","pagehide"])window.addEventListener(event,up,true);
})();
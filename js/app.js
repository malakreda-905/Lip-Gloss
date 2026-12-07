const QR="assets/images/qr.png";
const SH=[
 {id:201,n:"Hot Cherry",c:"#c0122f",c2:"#ea4a62",img:"assets/images/red.jpg"},
 {id:202,n:"Chocolate",c:"#7a4630",c2:"#b9724f",img:"assets/images/brown.jpg"},
 {id:203,n:"Candy Light",c:"#d9608a",c2:"#f3a5bf",img:"assets/images/lt.jpg"},
 {id:204,n:"Berry Pop",c:"#c2257d",c2:"#ef5fa9",img:"assets/images/hot.jpg"}];
const PAY=[
 {k:"rj",n:{ar:"الراجحي",en:"Al Rajhi"},ask:1},
 {k:"d3",n:{ar:"D360",en:"D360"},who:"محمد عبدالعزيز يوسف العبيسي",acc:"314000010006080078740",qr:1},
 {k:"br",n:{ar:"برق",en:"Barq"},ask:1},
 {k:"st",n:{ar:"STC",en:"STC"},bank:{ar:"stc bank",en:"stc bank"},who:"لطيفه فيصل بن عبدالعزيز العبيسي",acc:"1339753543",iban:"SA497800000001339753543"},
 {k:"an",n:{ar:"البنك العربي الوطني",en:"ANB"},bank:{ar:"البنك العربي الوطني",en:"Arab National Bank (ANB)"},who:"لطيفه فيصل بن عبدالعزيز العبيسي",acc:"991107525348803",iban:"SA3030100991107525348803"}];
const T={ar:{
 h1:"لمعتكِ، بصمتكِ",sub:"ملمّعات شفاه SLSupply بأربع درجات، كل واحدة بـ 19 ر.س فقط.",cta1:"اختاري درجتك",cta2:"شاهدي العروض",each:"ر.س للواحد",
 gT:"شاهدي اللمعة على الواقع",gS:"الدرجات على ثلاث بشرات، وكيس SLSupply بثلاث ملمّعات.",g1:"الدرجات على كل درجات البشرة",g2:"كيس SLSupply بثلاث ملمّعات",
 shT:"الدرجات الأربع",shS:"اضغطي على الصورة لتتلوّن الصفحة بدرجتك.",add:"أضيفي للحقيبة",cur:"ر.س",
 ofT:"عروض الشراء",ofS:"اخلطي أي درجات تحبينها.",o2:"أي درجتين بـ 30 ر.س، وفّري 8",o3:"أي ثلاث درجات بـ 50 ر.س، وفّري 7",
 evT:"إطلاق Gloss & Glow",evS:"زورونا في ركننا بالبهو يوم 8 ديسمبر وجرّبوا الملمّعات بأنفسكم.",evNow:"الفعالية اليوم، بانتظاركم!",
 d:"يوم",h:"ساعة",m:"دقيقة",s:"ثانية",bag:"حقيبتي",empty:"حقيبتك فارغة. اختاري درجة لتبدئي.",
 sb:"قبل العرض",sv:"وفّرتِ",tt:"الإجمالي",payT:"طرق الدفع",payS:"حوّلي الإجمالي ثم أرسلي صورة التحويل عبر واتساب.",
 bk:"البنك",bn:"اسم المستفيد",ib:"الآيبان",ac:"رقم الحساب",cp:"نسخ",cd:"تم النسخ",ask:"اطلبي بيانات الحساب عبر واتساب.",
 nm:"اسمك (اختياري)",up:"أرفقي صورة التحويل (معاينة فقط)",wa:"أرسلي الطلب عبر واتساب",
 att:"أرفقي صورة التحويل داخل المحادثة.",ord:"طلب جديد من SLSupply",pm:"طريقة الدفع",nmL:"الاسم",none:"أضيفي درجة أولاً."},
 en:{
 h1:"Your shine, your signature",sub:"SLSupply lip glosses in four shades, SAR 19 each.",cta1:"Pick your shade",cta2:"See offers",each:"SAR each",
 gT:"See the shine for real",gS:"The shades on three skin tones, and the SLSupply 3-tube pouch.",g1:"The shades on every skin tone",g2:"The SLSupply 3-tube pouch",
 shT:"The four shades",shS:"Tap a photo and the page takes on that shade.",add:"Add to bag",cur:"SAR",
 ofT:"Bundle offers",ofS:"Mix any shades you like.",o2:"Any 2 shades for SAR 30, save 8",o3:"Any 3 shades for SAR 50, save 7",
 evT:"Gloss & Glow launch",evS:"Visit our corner in the lobby on 8 December and try the glosses yourself.",evNow:"The event is today. See you there!",
 d:"days",h:"hrs",m:"min",s:"sec",bag:"My bag",empty:"Your bag is empty. Pick a shade to start.",
 sb:"Before offers",sv:"You save",tt:"Total",payT:"Payment methods",payS:"Transfer the total, then send the transfer screenshot on WhatsApp.",
 bk:"Bank",bn:"Beneficiary",ib:"IBAN",ac:"Account number",cp:"Copy",cd:"Copied",ask:"Ask for the account details on WhatsApp.",
 nm:"Your name (optional)",up:"Choose transfer screenshot (preview only)",wa:"Send order on WhatsApp",
 att:"Attach your transfer screenshot in the chat.",ord:"New SLSupply order",pm:"Payment",nmL:"Name",none:"Add a shade first."}};
let L="ar",sel=201,pay="st";const cart={201:0,202:0,203:0,204:0};
const $=s=>document.querySelector(s),t=k=>T[L][k];
const cost=(()=>{const c=[0,19,30,50];for(let n=4;n<=99;n++)c.push(Math.min(c[n-1]+19,c[n-2]+30,c[n-3]+50));return n=>c[n]})();
const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
function toast(m){const e=$("#toast");e.textContent=m;e.classList.add("s");clearTimeout(toast.h);toast.h=setTimeout(()=>e.classList.remove("s"),2600)}
function theme(id){sel=id;const s=SH.find(x=>x.id==id),r=document.documentElement.style;r.setProperty("--acc",s.c);r.setProperty("--acc2",s.c2);document.querySelectorAll(".card").forEach(c=>c.classList.toggle("on",c.dataset.id==id))}
function grid(){$("#grid").innerHTML=SH.map(s=>`<div class="card" data-id="${s.id}" style="--c:${s.c}"><img class="ph" src="${s.img}" alt="${s.n}" loading="lazy"><div class="in"><h3 class="disp">${s.n}</h3><div class="meta"><span>${s.id}</span><b>19 ${t("cur")}</b></div><button class="btn" data-add="${s.id}">${t("add")}</button></div></div>`).join("");theme(sel)}
function bag(){
  const n=count();$("#cnt").textContent=n;
  $("#lines").innerHTML=n?SH.filter(s=>cart[s.id]).map(s=>`<div class="row" style="--c:${s.c}"><span class="dot"></span><span class="t"><b>${s.n}</b> <small>${s.id}</small></span><span class="q"><button data-m="${s.id}" aria-label="-">−</button><b>${cart[s.id]}</b><button data-p="${s.id}" aria-label="+">+</button></span></div>`).join(""):`<p class="sub">${t("empty")}</p>`;
  const reg=n*19,tot=cost(n);
  $("#tot").innerHTML=n?`<div><span>${t("sb")}</span><span>${reg} ${t("cur")}</span></div>${reg>tot?`<div class="g"><span>${t("sv")}</span><span>${reg-tot} ${t("cur")}</span></div>`:""}<div class="b"><span>${t("tt")}</span><span>${tot} ${t("cur")}</span></div>`:"";
}
function pays(){
  $("#chips").innerHTML=PAY.map(p=>`<button aria-pressed="${p.k==pay}" data-pay="${p.k}">${p.n[L]}</button>`).join("");
  const p=PAY.find(x=>x.k==pay),f=(l,v,rt)=>`<div class="f"><small>${t(l)}</small><div${rt?' class="rt"':""}><span>${v}</span><button class="cp" data-cp="${v}">${t("cp")}</button></div></div>`;
  $("#panel").innerHTML=p.ask?`<div class="acct"><p>${t("ask")}</p></div>`:`<div class="acct">${p.qr?`<img class="qr" src="${QR}" alt="QR">`:""}${p.bank?f("bk",p.bank[L],1):""}${f("bn",p.who,1)}${f("ac",p.acc)}${p.iban?f("ib",p.iban):""}</div>`;
}
function copy(v){const ok=()=>toast(t("cd"));try{navigator.clipboard.writeText(v).then(ok,fb)}catch(e){fb()}function fb(){const a=document.createElement("textarea");a.value=v;document.body.appendChild(a);a.select();try{document.execCommand("copy")}catch(e){}a.remove();ok()}}
function lang(l){L=l;const h=document.documentElement;h.lang=l;h.dir=l=="ar"?"rtl":"ltr";$("#lang").textContent=l=="ar"?"EN":"عربي";
  document.querySelectorAll("[data-i]").forEach(e=>e.textContent=t(e.dataset.i));
  document.querySelectorAll("[data-ph]").forEach(e=>e.placeholder=t(e.dataset.ph));grid();bag();pays();tick()}
function tick(){
  const ms=new Date("2026-12-08T00:00:00+03:00")-Date.now(),e=$("#cd");
  if(ms<=0){e.innerHTML=`<b style="font:700 1.2rem 'Tajawal';color:var(--acc)">${t("evNow")}</b>`;return}
  const v=[ms/864e5,ms/36e5%24,ms/6e4%60,ms/1e3%60].map(Math.floor);
  e.innerHTML=["d","h","m","s"].map((k,i)=>`<div><b>${String(v[i]).padStart(2,"0")}</b><small>${t(k)}</small></div>`).join("")}
document.addEventListener("click",e=>{
  const a=e.target.closest("[data-add],[data-p],[data-m],[data-pay],[data-cp],.ph");if(!a)return;
  if(a.dataset.add){cart[a.dataset.add]++;theme(+a.dataset.add);bag();toast("✓ "+SH.find(s=>s.id==a.dataset.add).n)}
  else if(a.dataset.p){cart[a.dataset.p]++;bag()}
  else if(a.dataset.m){cart[a.dataset.m]=Math.max(0,cart[a.dataset.m]-1);bag()}
  else if(a.dataset.pay){pay=a.dataset.pay;pays()}
  else if(a.dataset.cp)copy(a.dataset.cp);
  else if(a.classList.contains("ph"))theme(+a.closest(".card").dataset.id)});
$("#bagBtn").onclick=()=>document.body.classList.add("open");
$("#x").onclick=$("#sh").onclick=()=>document.body.classList.remove("open");
$("#lang").onclick=()=>lang(L=="ar"?"en":"ar");
$("#file").onchange=e=>{const f=e.target.files[0],p=$("#pv");if(f){p.src=URL.createObjectURL(f);p.hidden=false}};
$("#wa").onclick=()=>{
  if(!count())return toast(t("none"));
  const p=PAY.find(x=>x.k==pay),lines=SH.filter(s=>cart[s.id]).map(s=>`• ${s.n} (${s.id}) × ${cart[s.id]}`);
  const nm=$("#nm").value.trim(),msg=[t("ord"),...lines,`${t("tt")}: ${cost(count())} ${t("cur")}`,`${t("pm")}: ${p.n[L]}`,nm?`${t("nmL")}: ${nm}`:""].filter(Boolean).join("\n");
  window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`,"_blank","noopener");toast(t("att"))};
const hero=$("#hero");hero.addEventListener("pointermove",e=>{const r=$("#h1").getBoundingClientRect();$("#h1").style.setProperty("--x",(e.clientX-r.left)/r.width*100+"%");$("#h1").style.setProperty("--y",(e.clientY-r.top)/r.height*100+"%")});
setInterval(tick,1000);lang("ar");

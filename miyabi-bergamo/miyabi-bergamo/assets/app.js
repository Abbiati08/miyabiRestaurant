(function(){
var $=function(s){return document.querySelector(s)},all=function(s){return document.querySelectorAll(s)};
var fine=matchMedia("(hover:hover) and (pointer:fine)").matches,rm=matchMedia("(prefers-reduced-motion:reduce)").matches;
/* title letters */
if($("#h1"))$("#h1").innerHTML="MIYABI".split("").map(function(c,i){return '<span class="ch" style="--i:'+i+'" aria-hidden="true">'+c+'</span>'}).join("");
if($("#mq"))$("#mq").innerHTML=(function(){var s="寿司 <span>✦</span> SASHIMI <span>✦</span> NIGIRI <span>✦</span> 天ぷら <span>✦</span> TEMPURA <span>✦</span> TAKE AWAY <span>✦</span> ";return s+s+s+s})();
/* loader */
setTimeout(function(){document.body.classList.add("go");$("#ld").classList.add("out");setTimeout(function(){$("#ld").remove()},1100)},rm?100:1700);
/* theme */
try{var t=localStorage.getItem("mt");if(t)document.documentElement.setAttribute("data-theme",t)}catch(e){}
$("#th").onclick=function(){var d=document.documentElement,cur=d.getAttribute("data-theme")||(matchMedia("(prefers-color-scheme:dark)").matches?"dark":"light"),n=cur==="dark"?"light":"dark";d.setAttribute("data-theme",n);try{localStorage.setItem("mt",n)}catch(e){}};
/* reveal */
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("show");io.unobserve(e.target)}})},{threshold:.12});
all(".rv").forEach(function(el){io.observe(el)});
/* cursor, magnetic, kanji preview */
var mx=innerWidth/2,my=innerHeight/2,cx=mx,cy=my,px=mx,py=my,cr=$("#cr"),pv=$("#pv"),ck=$("#ck");
addEventListener("mousemove",function(e){mx=e.clientX;my=e.clientY});
if(fine){
  all("a,button,.it,input,select").forEach(function(el){el.addEventListener("mouseenter",function(){cr.classList.add("h");ck.classList.add("h")});el.addEventListener("mouseleave",function(){cr.classList.remove("h");ck.classList.remove("h")})});
  all(".mg").forEach(function(b){b.addEventListener("mousemove",function(e){var r=b.getBoundingClientRect();b.style.transform="translate("+((e.clientX-r.left-r.width/2)*.25)+"px,"+((e.clientY-r.top-r.height/2)*.35)+"px)"});b.addEventListener("mouseleave",function(){b.style.transform=""})});
  all(".it").forEach(function(li){li.addEventListener("mouseenter",function(){pv.textContent=li.dataset.k;pv.style.opacity=.9});li.addEventListener("mouseleave",function(){pv.style.opacity=0})});
}
/* scroll + parallax loop */
var sun=$("#sun"),maki=$("#maki"),prog=$("#prog");
function loop(){
  cx+=(mx-cx)*.18;cy+=(my-cy)*.18;px+=(mx-px)*.08;py+=(my-py)*.08;
  if(fine){ck.style.transform="translate("+(mx-3)+"px,"+(my-3)+"px)";cr.style.transform="translate("+cx+"px,"+cy+"px)";pv.style.transform="translate("+(px+40)+"px,"+(py-95)+"px)"}
  var y=scrollY,h=document.documentElement.scrollHeight-innerHeight;
  prog.style.width=(y/h*100)+"%";
  if(!rm){
    sun.style.transform="translate("+((px-innerWidth/2)*-.02)+"px,"+(y*.28+(py-innerHeight/2)*-.02)+"px)";
    if(maki)maki.style.transform="rotate("+(y*.18)+"deg) scale("+(1+Math.sin(y/300)*.02)+")";
  }
  requestAnimationFrame(loop);
}
loop();
/* petals */
var cv=$("#pt");if(cv){var ctx=cv.getContext("2d"),P=[],vis=true;
function size(){cv.width=cv.offsetWidth;cv.height=cv.offsetHeight}
size();addEventListener("resize",size);
new IntersectionObserver(function(e){vis=e[0].isIntersecting}).observe(cv);
for(var i=0;i<(innerWidth<600?18:38);i++)P.push({x:Math.random()*cv.width,y:Math.random()*cv.height,s:4+Math.random()*7,v:.4+Math.random()*.9,a:Math.random()*6.3,w:.01+Math.random()*.02,r:Math.random()*6.3});
function petals(){
  if(vis&&!rm){ctx.clearRect(0,0,cv.width,cv.height);
    P.forEach(function(p){p.y+=p.v;p.a+=p.w;p.x+=Math.sin(p.a)*.8+.25+(px-innerWidth/2)*.0006;p.r+=.02;
      if(p.y>cv.height+10){p.y=-10;p.x=Math.random()*cv.width}if(p.x>cv.width+10)p.x=-10;
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.r);ctx.scale(1,.6+Math.abs(Math.sin(p.a))*.4);
      ctx.fillStyle="rgba(244,168,184,.8)";ctx.beginPath();ctx.moveTo(0,-p.s);ctx.bezierCurveTo(p.s,-p.s,p.s,p.s*.6,0,p.s);ctx.bezierCurveTo(-p.s,p.s*.6,-p.s,-p.s,0,-p.s);ctx.fill();ctx.restore()})}
  requestAnimationFrame(petals)}
petals();}
/* open status */
try{var f=new Intl.DateTimeFormat("en-GB",{timeZone:"Europe/Rome",weekday:"short",hour:"2-digit",minute:"2-digit",hour12:false}).formatToParts(new Date()),g={};
f.forEach(function(x){g[x.type]=x.value});var m=(+g.hour%24)*60+ +g.minute,mon=g.weekday==="Mon",on=!mon&&((m>=720&&m<870)||(m>=1140&&m<1380));
$("#ot").textContent=on?"Aperto ora · 12–14:30 · 19–23":(mon?"Oggi chiuso · riapriamo domani":"Chiuso ora · 12–14:30 · 19–23");if(on)$("#open").classList.add("on")}catch(e){}
/* booking */
if($("#tm")){
var tm=$("#tm"),slots=[];for(var h=12;h<=14;h++)for(var k=0;k<60;k+=30){if(h*60+k<=840)slots.push(h)}
var opts=[];[[12,0,14,0],[19,0,22,30]].forEach(function(r){for(var t=r[0]*60+r[1];t<=r[2]*60+r[3];t+=30){var hh=("0"+Math.floor(t/60)).slice(-2),mm=("0"+t%60).slice(-2);opts.push(hh+":"+mm)}});
tm.innerHTML=opts.map(function(o){return '<option>'+o+'</option>'}).join("");tm.value="20:00";
var d=new Date(),ds=d.getFullYear()+"-"+("0"+(d.getMonth()+1)).slice(-2)+"-"+("0"+d.getDate()).slice(-2);$("#dt").min=ds;$("#dt").value=ds;
var n=2;function pp(v){n=Math.max(1,Math.min(20,n+v));$("#pp").textContent=n}
$("#mn").onclick=function(){pp(-1)};$("#pl").onclick=function(){pp(1)};
$("#go").onclick=function(){
  var nm=$("#nm").value.trim(),dt=$("#dt").value,msg=$("#msg");msg.style.color="";
  if(!nm){msg.textContent="Inserisci il tuo nome.";return}
  if(!dt){msg.textContent="Scegli una data.";return}
  if(new Date(dt+"T12:00").getDay()===1){msg.textContent="Il lunedì siamo chiusi: scegli un altro giorno.";return}
  var b="Buongiorno, vorrei prenotare un tavolo.%0A%0ANome: "+encodeURIComponent(nm)+"%0AData: "+dt.split("-").reverse().join("/")+"%0AOra: "+tm.value+"%0APersone: "+n+($("#nt").value?"%0ANote: "+encodeURIComponent($("#nt").value):"");
  location.href="mailto:miyabibergamo@gmail.com?subject="+encodeURIComponent("Prenotazione "+nm+" – "+n+" persone")+"&body="+b;
  msg.textContent="Richiesta pronta nella tua app email. Per conferma immediata puoi anche chiamarci.";
};
}

/* mobile menu */
var bg=$("#bg");bg.onclick=function(){var o=$("nav").classList.toggle("open");bg.textContent=o?"✕":"☰";bg.setAttribute("aria-expanded",o)};
all("nav ul a").forEach(function(a){a.addEventListener("click",function(){$("nav").classList.remove("open");bg.textContent="☰"})});
/* take away form */
if($("#ta")){
  var ts=[];[[12,0,14,15],[19,0,22,45]].forEach(function(r){for(var t=r[0]*60+r[1];t<=r[2]*60+r[3];t+=15)ts.push(("0"+Math.floor(t/60)).slice(-2)+":"+("0"+t%60).slice(-2))});
  $("#tt").innerHTML=ts.map(function(o){return "<option>"+o+"</option>"}).join("");$("#tt").value="19:30";
  var q=new Date(),qs=q.getFullYear()+"-"+("0"+(q.getMonth()+1)).slice(-2)+"-"+("0"+q.getDate()).slice(-2);$("#td").min=qs;$("#td").value=qs;
  $("#tgo").onclick=function(){
    var nm=$("#tn").value.trim(),ph=$("#tp").value.trim(),dt=$("#td").value,od=$("#to").value.trim(),msg=$("#tmsg");
    if(!nm){msg.textContent="Inserisci il tuo nome.";return}
    if(ph.replace(/\D/g,"").length<6){msg.textContent="Inserisci un numero di telefono valido.";return}
    if(!dt){msg.textContent="Scegli la data di ritiro.";return}
    if(new Date(dt+"T12:00").getDay()===1){msg.textContent="Il lunedì siamo chiusi: scegli un altro giorno.";return}
    if(!od){msg.textContent="Scrivi cosa vuoi ordinare.";return}
    var b="Buongiorno, vorrei ordinare da asporto.%0A%0ANome: "+encodeURIComponent(nm)+"%0ATelefono: "+encodeURIComponent(ph)+"%0ARitiro: "+dt.split("-").reverse().join("/")+" alle "+$("#tt").value+"%0A%0AOrdine:%0A"+encodeURIComponent(od);
    location.href="mailto:miyabibergamo@gmail.com?subject="+encodeURIComponent("Ordine take away – "+nm)+"&body="+b;
    msg.textContent="Richiesta pronta nella tua app email. Per conferma chiama il +39 035 4136287.";
  };
}

if(fine){document.documentElement.classList.add("fc");addEventListener("mousedown",function(){$("#ck").classList.add("p")});addEventListener("mouseup",function(){$("#ck").classList.remove("p")})}
/* menu filter */
if($("#q")){
  var cs=all(".chip"),fl="all";
  var ap=function(){var q=$("#q").value.trim().toLowerCase(),n=0;
    all(".ms").forEach(function(s){var c=0;s.querySelectorAll("[data-t]").forEach(function(d){var ok=(fl==="all"||d.dataset.t.indexOf(fl)>-1)&&(!q||d.textContent.toLowerCase().indexOf(q)>-1);d.classList.toggle("hid",!ok);if(ok)c++});s.classList.toggle("hid",!c);n+=c});
    $("#none").classList.toggle("hid",n>0)};
  $("#q").oninput=ap;cs.forEach(function(c){c.onclick=function(){fl=c.dataset.f;cs.forEach(function(x){x.classList.toggle("on",x===c)});ap()}});
}
})();

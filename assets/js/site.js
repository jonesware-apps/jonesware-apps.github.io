/* Jonesware Website - builds each page from content.js. You shouldn't need to change this file. */
(function(){
"use strict";
var J=window.JONESWARE,S=J.site,page=document.body.dataset.page,app=document.getElementById("app");
var esc=function(t){return String(t==null?"":t).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var P={home:'<path d="M3 11l9-8 9 8M5.5 9.5V20h13V9.5"/>',apps:'<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.6h.01M10 6.6h.01"/>',games:'<path d="M7 7h10a5 5 0 015 5.6l-.4 3.2a2.6 2.6 0 01-4.7 1.2L15.5 15h-7l-1.4 2a2.6 2.6 0 01-4.7-1.2L2 12.6A5 5 0 017 7zM8 9.5v3.4M6.3 11.2h3.4M15.5 10.4h.01M17.6 12.4h.01"/>',jonesspec:'<rect x="6" y="6" width="12" height="12" rx="2.5"/><path d="M9.5 2.5V6M14.5 2.5V6M9.5 18v3.5M14.5 18v3.5M2.5 9.5H6M2.5 14.5H6M18 9.5h3.5M18 14.5h3.5"/>',about:'<circle cx="12" cy="8" r="4.2"/><path d="M4 21c.8-4.4 4-6.6 8-6.6s7.2 2.2 8 6.6"/>',contact:'<rect x="3" y="5" width="18" height="14" rx="3.5"/><path d="M4 7.500l8 6 8-6"/>',
 play:'<path d="M7 4.500v15l12.5-7.500z"/>',more:'<path d="M4 6h16M4 12h16M4 18h10"/>',back:'<path d="M15 5l-7 7 7 7"/>',fwd:'<path d="M9 5l7 7-7 7"/>',tick:'<path d="M4.5 12.500l5 5 10-11"/>',cross:'<path d="M6 6l12 12M18 6L6 18"/>',dot:'<circle cx="12" cy="12" r="7"/>',full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',menu:'<path d="M4 7h16M4 12h16M4 17h16"/>',print:'<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>',copy:'<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 5V4H4v12h1"/>',send:'<path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/>',redo:'<path d="M4 12a8 8 0 108-8H6M9 1L6 4l3 3"/>'};
var ic=function(n){return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">'+P[n]+'</svg>'};
window.JW={ic:ic,esc:esc};
var by=function(id){return J.projects.find(function(p){return p.id===id})};
var link=function(p){return "project.html?id="+encodeURIComponent(p.id)};
var playUrl=function(p){return "play.html?id="+encodeURIComponent(p.id)};
var img=function(n,s){return "images/"+n+(s?"-small":"")+".webp"};
var ico=function(p){return "assets/icons/"+p.icon};
var title=function(t){document.title=t?t+" | "+S.name:S.name+" | "+S.tagline};
var btn=function(h,i,t,m){return '<a class="btn'+(m?" main":"")+'" href="'+h+'">'+ic(i)+t+'</a>'};
var ticks=function(a){return '<ul class="ticks">'+a.map(function(x){return "<li>"+ic("tick")+"<span>"+esc(x)+"</span></li>"}).join("")+"</ul>"};

/* top bar + footer, the same on every page */
var NAV=[["home","index.html","Home"],["apps","apps.html","Apps"],["games","games.html","Games & Creative"],["jonesspec","jonesspec.html","JonesSpec"],["about","about.html","About"],["contact","contact.html","Contact"]];
function chrome(){
  var here=page;
  if(page==="project"){var p=by(new URLSearchParams(location.search).get("id"));here=p?p.group==="game"?"games":"apps":"";}
  var h=document.createElement("header");h.className="top";
  h.innerHTML='<a class="skip" href="#app">Skip To Content</a><div class="wrap"><div class="bar"><a class="brand" href="index.html"><img src="assets/icons/logo.svg" alt="" width="38" height="38">'+esc(S.name)+'</a><button class="menu" aria-label="Menu" aria-expanded="false">'+ic("menu")+'</button><nav class="nav" aria-label="Main">'+NAV.map(function(n){return '<a href="'+n[1]+'"'+(n[0]===here?' aria-current="page"':"")+'>'+ic(n[0])+esc(n[2])+"</a>"}).join("")+"</nav></div></div>";
  document.body.insertBefore(h,app);
  var b=h.querySelector(".menu"),n=h.querySelector(".nav");b.onclick=function(){b.setAttribute("aria-expanded",n.classList.toggle("open"))};
  var f=document.createElement("footer"),y=Math.max(S.startYear,new Date().getFullYear());
  f.innerHTML='<div class="wrap"><span>&copy; '+(y>S.startYear?S.startYear+" to "+y:y)+" "+esc(S.person)+". All Rights Reserved.</span><span>Other product names belong to their owners.</span></div>";
  app.after(f);
}
var head=function(t,i){return '<div class="pagehead"><h1>'+esc(t)+"</h1><p>"+esc(i)+"</p></div>"};

var R={};
R.home=function(){
  title("");
  var A=J.projects,cur=0,touched=false,calm=matchMedia("(prefers-reduced-motion: reduce)").matches;
  var words=S.tagline.split(/(?<=\.)\s+/),lines=words.length>3?[words.slice(0,-1).join(" "),words[words.length-1]]:[S.tagline];
  app.innerHTML='<div class="wrap"><section class="hero"><div><h1>'+esc(S.name)+'</h1><p class="say">'+lines.map(esc).join("<br>")+'</p><p class="who">'+esc(S.person)+", "+esc(S.role)+'</p><div class="btns">'+btn("apps.html","apps","See The Apps",1)+btn("games.html","games","Play The Games")+'</div></div>'+
   '<div class="stage"><div class="deck">'+A.map(function(p,i){return '<a class="win" href="'+link(p)+'" data-i="'+i+'" data-id="'+p.id+'"><span class="wt"><img src="'+ico(p)+'" alt=""><span>'+esc(p.name)+'</span><span>Version '+esc(p.version)+'</span></span><img class="shot" src="'+img(p.shots[0])+'" alt="Screenshot of '+esc(p.name)+'"></a>'}).join("")+'</div><div class="under"><p></p><div class="btns"></div></div></div></section>'+
   '<div class="dockrow"><div class="dock glass" role="group" aria-label="Choose A Project">'+A.map(function(p,i){return (i&&p.group!==A[i-1].group?'<span class="sep"></span>':"")+'<button aria-pressed="false" aria-label="Show '+esc(p.name)+'" data-i="'+i+'"><img src="'+ico(p)+'" alt=""><span class="lab">'+esc(p.name)+"</span></button>"}).join("")+'</div></div>'+
   '<section class="next glass"><div><h2>Coming Next: '+esc(J.jonesspec.name)+'</h2><strong>'+esc(J.jonesspec.tagline)+"</strong><p>"+esc(J.jonesspec.intro)+'</p></div>'+btn("jonesspec.html","jonesspec","Try The Idea",1)+"</section></div>";
  var wins=[].slice.call(app.querySelectorAll(".win")),dock=app.querySelector(".dock"),bs=[].slice.call(dock.querySelectorAll("button")),deck=app.querySelector(".deck"),stage=app.querySelector(".stage"),un=app.querySelector(".under"),n=A.length;
  function show(i){
    cur=(i+n)%n;
    wins.forEach(function(w,k){var d=(k-cur+n)%n,front=d===0,seen=d<3,gone=d===n-1;
      w.style.transform=gone?"translate3d(-7%,6%,60px)":"translate3d("+Math.min(d,3)*7+"%,"+-Math.min(d,3)*6.2+"%,"+-Math.min(d,3)*30+"px)";w.style.opacity=seen?1:0;w.style.zIndex=20-(gone?0:d);w.style.filter=front||gone?"none":"brightness("+(.88-d*.17)+")";
      w.style.pointerEvents=seen?"auto":"none";w.tabIndex=front?0:-1;w.setAttribute("aria-hidden",!front)});
    bs.forEach(function(b,k){b.setAttribute("aria-pressed",k===cur)});
    var p=A[cur];un.firstChild.textContent=p.short;un.lastChild.innerHTML=(p.play?btn(playUrl(p),"play","Play Now",1):"")+btn(link(p),"more","See More");
  }
  function mine(){touched=true}
  bs.forEach(function(b,i){b.onclick=function(){mine();show(i)}});
  wins.forEach(function(w,i){w.addEventListener("click",function(e){if(i!==cur){e.preventDefault();e.stopImmediatePropagation();mine();show(i)}})});
  addEventListener("keydown",function(e){if(e.target.closest&&e.target.closest("input,textarea,select"))return;if(e.key==="ArrowRight"||e.key==="ArrowLeft"){mine();show(cur+(e.key==="ArrowRight"?1:-1));if(dock.contains(document.activeElement))bs[cur].focus()}});
  if(!calm&&matchMedia("(hover:hover)").matches){
    stage.parentNode.addEventListener("pointermove",function(e){var r=deck.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;x=Math.max(-1,Math.min(1,x));y=Math.max(-1,Math.min(1,y));deck.style.transform="rotateY("+x*7+"deg) rotateX("+-y*5+"deg)"});
    stage.parentNode.addEventListener("pointerleave",function(){deck.style.transform=""});
    dock.addEventListener("pointermove",function(e){bs.forEach(function(b){var r=b.getBoundingClientRect(),d=Math.abs(e.clientX-r.left-r.width/2);b.firstChild.style.setProperty("--s",1+.36*Math.max(0,1-d/120))})});
    dock.addEventListener("pointerleave",function(){bs.forEach(function(b){b.firstChild.style.removeProperty("--s")})});
  }
  stage.addEventListener("pointerenter",mine);stage.addEventListener("focusin",mine);
  var last=null;try{last=sessionStorage.getItem("jw-last")}catch(e){}
  var at=A.findIndex(function(p){return p.id===last});show(at<0?0:at);
  if(!calm&&at<0){var tm=setInterval(function(){if(touched)return clearInterval(tm);if(!document.hidden)show(cur+1)},5200)}
};

function list(group){
  var g=J.pages[group==="app"?"apps":"games"];title(g.title);
  app.innerHTML='<div class="wrap">'+head(g.title,g.intro)+'<div class="cards">'+J.projects.filter(function(p){return p.group===group}).map(function(p){
    return '<article class="card glass"><a class="pic" href="'+link(p)+'" data-id="'+p.id+'" tabindex="-1" aria-hidden="true"><img src="'+img(p.shots[0],1)+'" alt=""'+(p.cardView?' style="--pos:'+esc(p.cardView)+'"':"")+'></a><div class="txt"><div class="name"><img src="'+ico(p)+'" alt=""><h2>'+esc(p.name)+'</h2></div><div class="meta"><span class="tag '+esc(p.tag)+'">'+esc(p.tag)+'</span>Version '+esc(p.version)+'</div><p>'+esc(p.short)+'</p><div class="btns">'+(p.play?btn(playUrl(p),"play","Play Now",1):"")+'<a class="btn'+(p.play?"":" main")+'" href="'+link(p)+'" data-id="'+p.id+'" aria-label="See more about '+esc(p.name)+'">'+ic("more")+"See More</a></div></div></article>"}).join("")+"</div></div>";
}
R.apps=function(){list("app")};R.games=function(){list("game")};

R.project=function(){
  var p=by(new URLSearchParams(location.search).get("id"));if(!p)return lost();
  try{sessionStorage.setItem("jw-last",p.id)}catch(e){}
  title(p.name);var m=document.querySelector('meta[name="description"]');if(m)m.content=p.short;
  var g=J.projects.filter(function(x){return x.group===p.group}),i=g.indexOf(p),a=g[(i-1+g.length)%g.length],b=g[(i+1)%g.length];
  app.innerHTML='<div class="wrap"><div class="proj"><div><button class="big" aria-label="Make The Picture Bigger"><img src="'+img(p.shots[0])+'" alt=""></button><div class="thumbs">'+p.shots.map(function(s,k){return '<button aria-pressed="'+(k===0)+'"><img src="'+img(s,1)+'" alt=""><span>'+esc(p.captions[k]||"")+"</span></button>"}).join("")+'</div></div><div class="side"><div class="info glass"><div class="name"><img src="'+ico(p)+'" alt=""><h1>'+esc(p.name)+'</h1></div><div class="meta"><span class="tag '+esc(p.tag)+'">'+esc(p.tag)+'</span>Version '+esc(p.version)+'</div><p>'+esc(p.about)+"</p>"+ticks(p.features)+'<p class="ver">Runs On: '+esc(p.runsOn)+"</p>"+(p.play?'<div class="btns">'+btn(playUrl(p),"play","Play Now",1)+"</div>":"")+'</div><section class="why glass"><h2>Why I Built It</h2><p>'+esc(p.why)+'</p></section></div></div><nav class="pager" aria-label="More Projects">'+btn(link(a),"back",esc(a.name))+btn(p.group==="app"?"apps.html":"games.html",p.group==="app"?"apps":"games",p.group==="app"?"All Apps":"All Games")+'<a class="btn" href="'+link(b)+'">'+esc(b.name)+ic("fwd")+"</a></nav></div><dialog aria-label=\"Bigger Picture\"><img alt=\"\"></dialog>";
  var big=app.querySelector(".big img"),th=[].slice.call(app.querySelectorAll(".thumbs button")),d=app.querySelector("dialog"),k=0;
  function pick(n){k=(n+th.length)%th.length;big.src=img(p.shots[k]);big.alt=p.name+": "+(p.captions[k]||"");th.forEach(function(t,j){t.setAttribute("aria-pressed",j===k)});d.firstChild.src=big.src;d.firstChild.alt=big.alt}
  th.forEach(function(t,j){t.onclick=function(){pick(j)}});pick(0);
  app.querySelector(".big").onclick=function(){d.showModal()};d.onclick=function(){d.close()};
  addEventListener("keydown",function(e){if(e.key==="ArrowRight")pick(k+1);if(e.key==="ArrowLeft")pick(k-1)});
};

R.play=function(){
  var p=by(new URLSearchParams(location.search).get("id"));if(!p||!p.play){chrome();return lost()}
  document.documentElement.classList.add("playing");title("Playing "+p.name);try{sessionStorage.setItem("jw-last",p.id)}catch(e){}
  var bar=document.createElement("div");bar.className="pbar";
  bar.innerHTML=btn("games.html","back","All Games")+'<div class="t"><img src="'+ico(p)+'" alt=""><span>'+esc(p.name)+'</span></div><button class="btn">'+ic("full")+"Full Screen</button>";
  var f=document.createElement("iframe");f.className="frame";f.title=p.name;f.src="games/"+p.play;f.allow="fullscreen; autoplay; clipboard-write";f.allowFullscreen=true;
  app.replaceWith(bar,f);f.onload=function(){f.focus()};
  bar.lastChild.onclick=function(){if(f.requestFullscreen)f.requestFullscreen().then(function(){f.focus()}).catch(function(){location.href=f.src});else location.href=f.src};
};

R.about=function(){
  var a=J.about;title("About");
  app.innerHTML='<div class="wrap"><div class="pagehead"><h1>'+esc(a.title)+'</h1></div><div class="two"><section class="story glass pad">'+a.story.map(function(s){return "<p>"+esc(s)+"</p>"}).join("")+'</section><aside class="facts glass pad"><h2>At A Glance</h2><dl>'+a.facts.map(function(f){return "<div><dt>"+esc(f[0])+"</dt><dd>"+esc(f[1])+"</dd></div>"}).join("")+"</dl><h2>This Website</h2><dl><div><dt>Version</dt><dd>"+esc(S.version)+"</dd></div><div><dt>Last Updated</dt><dd>"+esc(S.updated)+'</dd></div></dl></aside></div><section class="sec"><h2>'+esc(a.stepsTitle)+'</h2><ol class="steps">'+a.steps.map(function(s){return '<li class="glass"><h3 style="display:inline">'+esc(s[0])+"</h3><p>"+esc(s[1])+"</p></li>"}).join("")+"</ol></section></div>";
};

R.contact=function(){
  var c=J.contact,has=!!S.email,local=location.protocol==="file:";title(c.title);
  app.innerHTML='<div class="wrap">'+head(c.title,c.intro)+(!has&&local?'<p class="owner">Only you can see this note: add your Jonesware email address beside "email" in content.js, then the form will work. This note never shows on the live website.</p>':"")+
  '<div class="two"><form class="glass pad"><div class="pairf"><label>Your Name<input name="n" autocomplete="name" required></label><label>Business Name (If You Have One)<input name="b" autocomplete="organization"></label></div><label>What\'s It About?<select name="t">'+c.topics.map(function(t){return "<option>"+esc(t)+"</option>"}).join("")+'</select></label><label>Your Message<textarea name="m" required></textarea></label><div class="btns"><button class="btn main"'+(has?"":" disabled")+">"+ic("send")+'Open In My Email</button></div><p class="note">'+(has?"This opens your own email program with everything filled in. Nothing is stored on this website.":"The email address for this form is on its way.")+'</p></form><aside class="glass pad facts"><h2>Email</h2>'+(has?'<p><a href="mailto:'+esc(S.email)+'">'+esc(S.email)+'</a></p><div class="btns"><button class="btn" id="cp">'+ic("copy")+"Copy Address</button></div>":"<p>Coming soon.</p>")+"<h2>Computer Suppliers</h2><p>If you sell PC parts in Melbourne, the JonesSpec page explains what I'm building along with what I'm asking for.</p><div class=\"btns\">"+btn("jonesspec.html#suppliers","jonesspec","For Suppliers")+"</div></aside></div></div>";
  var f=app.querySelector("form");if(new URLSearchParams(location.search).get("topic")==="supplier")f.t.selectedIndex=0;
  f.onsubmit=function(e){e.preventDefault();if(!has)return;var b=f.b.value.trim();
    location.href="mailto:"+S.email+"?subject="+encodeURIComponent(S.name+": "+f.t.value)+"&body="+encodeURIComponent(f.m.value+"\n\n"+f.n.value+(b?"\n"+b:""))};
  var cp=document.getElementById("cp");if(cp)cp.onclick=function(){navigator.clipboard.writeText(S.email).then(function(){cp.lastChild.textContent="Copied";setTimeout(function(){cp.lastChild.textContent="Copy Address"},1800)})};
};

R.jonesspec=function(){
  var s=J.jonesspec;title(s.name+": "+s.tagline);
  app.innerHTML='<div class="wrap"><div class="pagehead spechead"><div><h1>'+esc(s.name)+'</h1><h2>'+esc(s.tagline)+'</h2></div><div><p>'+esc(s.intro)+'</p><p class="dnote">'+esc(s.demoNote)+'</p><div class="meta"><span class="tag status">'+esc(s.status)+'</span></div></div></div><section id="demo" aria-label="JonesSpec Demo"></section><section class="sec" id="suppliers"><h2>'+esc(s.suppliersTitle)+"</h2><p>"+esc(s.suppliersIntro)+'</p><div class="three">'+s.columns.map(function(c){return '<div class="glass pad"><h3>'+esc(c.title)+"</h3>"+ticks(c.items)+"</div>"}).join("")+'</div><div class="btns" style="margin-top:24px">'+btn("contact.html?topic=supplier","contact","Talk To Me About JonesSpec",1)+"</div></section></div>";
};
function lost(){title("Page Not Found");app.innerHTML='<div class="wrap"><div class="pagehead"><h1>That Page Isn\'t Here</h1><p>It may have moved, or the address has a typo in it.</p></div><div class="btns">'+btn("index.html","home","Go Home",1)+btn("apps.html","apps","See The Apps")+btn("games.html","games","Play The Games")+"</div></div>"}
R.lost=lost;

if(page!=="play")chrome();
R[page]();
if(location.hash){var t=document.getElementById(location.hash.slice(1));if(t)t.scrollIntoView()}

/* The picture you click grows into the picture on the next page (on the live site, in browsers that can do it). */
document.addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[data-id]");if(!a)return;
  var c=a.closest(".card,.win"),im=c&&c.querySelector(".pic img,.shot");if(im)im.style.viewTransitionName="shot"});
addEventListener("pagereveal",function(e){if(!e.viewTransition||!window.navigation||!navigation.activation||!navigation.activation.from)return;
  var id=new URL(navigation.activation.from.url).searchParams.get("id"),im=id&&page!=="project"&&document.querySelector('.card .pic[data-id="'+id+'"] img');
  if(im){im.style.viewTransitionName="shot";e.viewTransition.finished.then(function(){im.style.viewTransitionName=""})}});
addEventListener("pageshow",function(e){if(e.persisted)document.querySelectorAll(".pic img,.shot").forEach(function(i){i.style.viewTransitionName=""})});
})();

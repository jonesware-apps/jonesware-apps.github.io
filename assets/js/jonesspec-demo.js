/* A small working taste of JonesSpec. Every product, price, shop or distance here is made up. */
(function(){
var ic=JW.ic,esc=JW.esc,root=document.getElementById("demo");if(!root)return;
var SHOPS=[{n:"Sample Shop A",km:4},{n:"Sample Shop B",km:11},{n:"Sample Shop C",km:23}];
/* offers: [price, in stock] for shops A, B, C */
var CATS=[
{id:"cpu",name:"Processor",items:[
 {n:"6 Core Processor",d:"Socket AM5, 65W",socket:"AM5",w:65,o:[[309,1],[289,1],[279,0]]},
 {n:"8 Core Processor",d:"Socket AM5, 120W",socket:"AM5",w:120,o:[[479,0],[465,1],[449,1]]},
 {n:"14 Core Processor",d:"Socket LGA1851, 125W",socket:"LGA1851",w:125,o:[[539,1],[525,1],[519,1]]}]},
{id:"board",name:"Motherboard",items:[
 {n:"Small Motherboard",d:"Socket AM5, Micro ATX",socket:"AM5",size:1,w:40,o:[[215,1],[209,1],[199,1]]},
 {n:"Full Size Motherboard",d:"Socket AM5, ATX",socket:"AM5",size:2,w:50,o:[[345,1],[339,0],[329,1]]},
 {n:"Full Size Motherboard",d:"Socket LGA1851, ATX",socket:"LGA1851",size:2,w:50,o:[[379,0],[365,1],[359,1]]}]},
{id:"ram",name:"Memory",items:[
 {n:"16GB Memory Kit",d:"2 x 8GB DDR5",w:8,o:[[129,1],[125,1],[119,1]]},
 {n:"32GB Memory Kit",d:"2 x 16GB DDR5",w:10,o:[[209,1],[199,1],[205,0]]},
 {n:"64GB Memory Kit",d:"2 x 32GB DDR5",w:12,o:[[389,0],[379,1],[369,1]]}]},
{id:"gpu",name:"Graphics Card",items:[
 {n:"8GB Graphics Card",d:"240mm long, 160W",len:240,w:160,o:[[459,1],[445,1],[429,1]]},
 {n:"12GB Graphics Card",d:"300mm long, 220W",len:300,w:220,o:[[829,1],[815,0],[799,1]]},
 {n:"16GB Graphics Card",d:"340mm long, 300W",len:340,w:300,o:[[1349,0],[1329,1],[1299,1]]}]},
{id:"ssd",name:"Storage",items:[
 {n:"1TB Solid State Drive",d:"NVMe",w:6,o:[[119,1],[115,1],[109,1]]},
 {n:"2TB Solid State Drive",d:"NVMe",w:7,o:[[209,1],[205,1],[195,0]]},
 {n:"4TB Solid State Drive",d:"NVMe",w:8,o:[[419,0],[409,1],[399,1]]}]},
{id:"psu",name:"Power Supply",items:[
 {n:"450W Power Supply",d:"Bronze Rated",max:450,o:[[95,1],[89,1],[85,1]]},
 {n:"750W Power Supply",d:"Gold Rated",max:750,o:[[165,1],[159,1],[149,0]]},
 {n:"1000W Power Supply",d:"Gold Rated",max:1000,o:[[259,0],[249,1],[239,1]]}]},
{id:"case",name:"Case",items:[
 {n:"Compact Case",d:"Micro ATX, cards up to 310mm",size:1,len:310,o:[[119,1],[115,1],[109,1]]},
 {n:"Mid Tower Case",d:"ATX, cards up to 360mm",size:2,len:360,o:[[159,1],[149,1],[145,1]]},
 {n:"Big Tower Case",d:"ATX, cards up to 420mm",size:2,len:420,o:[[239,0],[235,1],[229,1]]}]}];
var pick={},at=0,sort="near";
var get=function(id){var c=CATS.find(function(c){return c.id===id});return pick[id]==null?null:c.items[pick[id]]};
function offer(it){var a=it.o.map(function(o,i){return{p:o[0],s:o[1],i:i}});
  if(sort==="price")return a.sort(function(x,y){return x.p-y.p})[0];
  if(sort==="stock")a=a.filter(function(x){return x.s});
  return a.sort(function(x,y){return x.i-y.i})[0]}
/* tests a set of parts, returns what doesn't match */
function check(b){var r=[],c=b.cpu,m=b.board,g=b.gpu,s=b.psu,k=b.case;
  if(c&&m&&c.socket!==m.socket)r.push(["cpu","board","The processor needs socket "+c.socket+", but the motherboard is "+m.socket+"."]);
  if(m&&k&&m.size>k.size)r.push(["board","case","The motherboard is too big for the case."]);
  if(g&&k&&g.len>k.len)r.push(["gpu","case","The graphics card is "+g.len+"mm long, but the case only fits "+k.len+"mm."]);
  var w=watts(b);if(s&&w*1.4>s.max)r.push(["psu","gpu","These parts need a bigger power supply than "+s.max+"W."]);
  return r}
function watts(b){return ["cpu","board","ram","gpu","ssd"].reduce(function(t,k){return t+(b[k]?b[k].w:0)},0)}
function build(over){var b={};CATS.forEach(function(c){b[c.id]=get(c.id)});if(over)for(var k in over)b[k]=over[k];return b}
var money=function(n){return "$"+n.toLocaleString("en-AU")};
function shops(c){var it=c.items[pick[c.id]==null?0:pick[c.id]];return '<div class="shops"><h4>Shops With The '+esc(it.n)+"</h4><table>"+it.o.map(function(o,i){return "<tr><td>"+SHOPS[i].n+"</td><td>"+SHOPS[i].km+'km away</td><td class="'+(o[1]?"yes":"no")+'">'+(o[1]?"In stock":"Order in")+"</td><td>"+money(o[0])+"</td></tr>"}).join("")+"</table></div>"}
function draw(){
  var c=CATS[at],b=build(),bad=check(b),n=Object.keys(pick).length,total=0,f=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.k:null;
  var rows=CATS.map(function(x){var it=b[x.id];if(!it)return "<tr><td>"+x.name+"<small>Not chosen yet</small></td><td></td></tr>";var o=offer(it);total+=o.p;return "<tr><td>"+esc(it.n)+"<small>"+SHOPS[o.i].n+", "+SHOPS[o.i].km+"km away</small></td><td>"+money(o.p)+"</td></tr>"}).join("");
  root.innerHTML='<div class="demo"><div class="glass stepsel">'+CATS.map(function(x,i){var it=b[x.id],e=bad.some(function(r){return r[0]===x.id||r[1]===x.id});return '<button data-k="c'+i+'" aria-pressed="'+(i===at)+'" class="'+(it?(e?"bad":"ok"):"")+'">'+ic(it?(e?"cross":"tick"):"dot")+"<span>"+x.name+"<small>"+(it?esc(it.n):"Choose one")+"</small></span></button>"}).join("")+"</div>"+
  '<div class="glass"><div class="sort"><h3>'+c.name+"</h3>"+[["near","Closest"],["stock","In Stock Today"],["price","Lowest Price"]].map(function(s){return '<button class="btn" data-k="s'+s[0]+'" aria-pressed="'+(sort===s[0])+'">'+s[1]+"</button>"}).join("")+"</div>"+
  c.items.map(function(it,i){var o=offer(it),t={};t[c.id]=it;var w=check(build(t)).filter(function(r){return r[0]===c.id||r[1]===c.id})[0];return '<button class="prod" data-k="p'+i+'" aria-pressed="'+(pick[c.id]===i)+'"><b>'+esc(it.n)+'</b><span class="pr" style="color:#fff">'+money(o.p)+"</span><span>"+esc(it.d)+'</span><span class="r">'+SHOPS[o.i].n+", "+SHOPS[o.i].km+"km, "+(o.s?"in stock":"order in")+"</span>"+(w?'<span class="warn">'+esc(w[2])+"</span>":"")+"</button>"}).join("")+shops(c)+"</div>"+
  '<div class="glass sheet" aria-live="polite"><h3>Your Spec Sheet</h3><p class="printhead">JonesSpec sample. Every product, price or shop shown is made up.</p><table>'+rows+'</table><div class="total"><span>Sample Total</span>'+money(total)+"</div>"+
  (bad.length?'<div class="fit bad">'+ic("cross")+"<span>"+esc(bad[0][2])+"</span></div>":n===CATS.length?'<div class="fit">'+ic("tick")+"<span>Everything fits together. It should use about "+watts(b)+"W.</span></div>":'<div class="fit wait">'+ic("dot")+"<span>"+(n?"All good so far. "+(CATS.length-n)+" to go.":"Pick a processor to begin.")+"</span></div>")+
  '<div class="btns"><button class="btn main" data-k="print"'+(n?"":" disabled")+">"+ic("print")+'Print</button><button class="btn" data-k="reset"'+(n?"":" disabled")+">"+ic("redo")+"Start Again</button></div></div></div>";
  if(f){var e=root.querySelector('[data-k="'+f+'"]');if(e)e.focus({preventScroll:true})}
}
root.addEventListener("click",function(e){var b=e.target.closest("[data-k]");if(!b)return;var k=b.dataset.k,v=k.slice(1);
  if(k==="print")return print();if(k==="reset"){pick={};at=0}
  else if(k[0]==="c")at=+v;else if(k[0]==="s")sort=v;
  else if(k[0]==="p"){var c=CATS[at];if(pick[c.id]===+v)delete pick[c.id];else{var first=pick[c.id]==null;pick[c.id]=+v;if(first){for(var i=1;i<=CATS.length;i++){var j=(at+i)%CATS.length;if(pick[CATS[j].id]==null){at=j;break}}}}}
  draw()});
draw();
})();

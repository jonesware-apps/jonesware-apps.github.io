/* The flowing curves behind every page. They follow the clock, so they carry on smoothly from page to page. */
(function(){
  var c=document.createElement("canvas");c.id="bg";c.setAttribute("aria-hidden","true");document.body.prepend(c);
  var gl=c.getContext("webgl",{antialias:false,alpha:false,powerPreference:"low-power"});if(!gl){c.remove();return;}
  var calm=matchMedia("(prefers-reduced-motion: reduce)"),strength=document.body.dataset.page==="home"?1:.55;
  var vs="attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}";
  var fs="precision highp float;uniform vec2 r;uniform float t,k;uniform vec2 m;"+
  "float hash(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}"+
  "void main(){vec2 u=gl_FragCoord.xy/r;float a=r.x/r.y;vec2 q=vec2(u.x*a,u.y);"+
  "vec3 col=mix(vec3(.030,.066,.150),vec3(.060,.080,.108),smoothstep(0.,1.,u.y+.25*(1.-u.x)));"+
  "vec3 A=vec3(.12,.46,1.),B=vec3(.06,.80,.72);"+
  "for(int i=0;i<6;i++){float f=float(i);"+
  "float y=.20+f*.085+.17*sin(q.x*(1.15+f*.07)+t*.16+f*.62)+.075*sin(q.x*2.6-t*.11+f*1.05)+(m.y-.5)*.035*(f-2.);"+
  "y+=.05*sin(q.x*.7+f*.4+m.x*1.2);"+
  "float d=u.y-y;"+
  "float sheen=.55+.45*sin(q.x*1.7+f*1.3-t*.22);"+
  "float body=d<0.?exp(d*(9.+f*1.6)):exp(-d*r.y*.55);"+
  "float edge=exp(-abs(d)*r.y*.42);"+
  "vec3 g=mix(A,B,.5+.5*sin(f*1.25+q.x*.8+t*.07));"+
  "col+=g*(body*.115+edge*.20)*sheen*k;}"+
  "col+=(hash(gl_FragCoord.xy+fract(t))-.5)/170.;"+
  "gl_FragColor=vec4(col,1.);}";
  function sh(type,src){var s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);return s;}
  var P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,vs));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,fs));gl.linkProgram(P);
  if(!gl.getProgramParameter(P,gl.LINK_STATUS)){c.remove();return;}
  gl.useProgram(P);gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);gl.bindAttribLocation(P,0,"p");gl.vertexAttribPointer(gl.getAttribLocation(P,"p"),2,gl.FLOAT,false,0,0);
  var U=function(n){return gl.getUniformLocation(P,n)},ur=U("r"),ut=U("t"),uk=U("k"),um=U("m"),mx=.5,my=.5,sx=.5,sy=.5,last=0;
  function size(){var s=Math.min(1,1600/innerWidth);c.width=Math.round(innerWidth*s);c.height=Math.round(innerHeight*s);gl.viewport(0,0,c.width,c.height);}
  function draw(){sx+=(mx-sx)*.035;sy+=(my-sy)*.035;gl.uniform2f(ur,c.width,c.height);gl.uniform1f(ut,Date.now()/1000%36000);gl.uniform1f(uk,strength);gl.uniform2f(um,sx,sy);gl.drawArrays(gl.TRIANGLES,0,3);}
  function loop(n){if(!document.hidden&&n-last>30){last=n;draw();}if(!calm.matches)requestAnimationFrame(loop);}
  addEventListener("resize",function(){size();draw();});addEventListener("pointermove",function(e){mx=e.clientX/innerWidth;my=1-e.clientY/innerHeight;},{passive:true});
  size();draw();requestAnimationFrame(loop);
})();

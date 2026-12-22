(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,94507,a=>{let b=`
precision highp float;
varying vec2 v;
uniform float uT,uNuit,uD;
uniform sampler2D uF;
uniform vec4 uB[24];
uniform vec2 uG[24];
/* courant de savon : des ondes qui se plient l'une dans l'autre, sans grille visible */
vec2 courant(vec2 p,float t){
 p+=.42*sin(p.yx*1.9+t*1.3+vec2(0.,1.7));
 p+=.24*sin(p.yx*3.4-t*1.1+vec2(2.3,.4));
 p+=.11*sin(p.yx*6.1+t*.9+vec2(4.1,3.3));
 return p;}
vec3 sature(vec3 c,float k){float l=dot(c,vec3(.299,.587,.114));return mix(vec3(l),c,k);}
void main(){
 vec4 acc=vec4(0.);
 for(int i=0;i<24;i++){
  vec4 b=uB[i];
  if(b.w<.004)continue;
  vec2 d=v-b.xy;float R=b.z;float d2=dot(d,d);
  if(d2>(R+1.5)*(R+1.5))continue;
  float dist=sqrt(d2);
  float bord=clamp((R-dist)/uD+.5,0.,1.);
  vec2 q=d/R;
  float z=sqrt(max(0.,1.-min(1.,dot(q,q))));
  float f=1.-z;
  float g=uG[i].x,m=uG[i].y;
  vec2 s=q/(1.+z*.85);
  float t=uT*.05+g*7.3;
  float a=g*6.283+uT*.035;
  s=mat2(cos(a),-sin(a),sin(a),cos(a))*s;
  vec2 w=courant(s*1.15+vec2(g*4.,g*2.),t)-vec2(g*4.,g*2.);
  vec2 uv=vec2(.27,.50)+vec2(.245,.46)*sin(w*1.25);
  vec3 film=texture2D(uF,uv).rgb;
  /* franges d'interf\xe9rence, plus serr\xe9es vers le bord */
  float onde=w.x*.32+w.y*.21;
  vec3 arc=.5+.5*cos(6.2831*(vec3(.0,.33,.62)+f*1.25+onde+g+dot(q,vec2(.28,.16))));
  film=mix(film,film*(.70+.66*arc),.40+.34*f);
  film+=.03*sin((f*f*15.+onde*9.)+uT*.2+g*9.);
  float fres=pow(f,1.7);
  float lisere=smoothstep(.90,.995,sqrt(d2)/R);
  /* lumi\xe8re : fen\xeatre en haut \xe0 gauche, retour en bas \xe0 droite */
  vec2 l1=(q-vec2(-.40,-.47))*mat2(.86,.5,-.5,.86);
  float e1=smoothstep(.34,.0,length(l1*vec2(1.,2.3)));
  vec2 l2=q-vec2(.42,.50);
  float e2=smoothstep(.30,.0,length(l2*mat2(.7,.7,-.7,.7)*vec2(2.6,1.)));
  float point=smoothstep(.075,.03,length(q-vec2(-.50,-.36)));
  /* de jour : pastel, comme la photo du haut de gentica.fr */
  vec3 jour=mix(film,vec3(1.),.10+.20*z*z);
  jour=sature(jour,1.22);
  float aj=mix(mix(.10,.80,m),.96,fres);
  /* de nuit : profond et lumineux, comme la bulle du Hub */
  vec3 nuit=sature(film,1.55)*mix(.60,1.16,fres)+vec3(.02,.02,.10);
  nuit=mix(nuit,nuit*nuit*1.35,.42*z);
  nuit+=vec3(.55,.52,.95)*lisere*mix(.22,.5,m)+vec3(1.,.86,.72)*fres*.08;
  nuit=mix(nuit,sature(film*(.55+.95*arc),1.9)*1.12,(1.-m)*fres*.72);
  float an=mix(mix(.03,.90,m),.98,pow(f,mix(2.6,1.2,m)));
  vec3 c=mix(jour,nuit,uNuit);
  float al=mix(aj,an,uNuit);
  float eclat=mix(.0,1.,m);
  c+=vec3(1.)*(e1*.55+e2*.24)*mix(1.,.62,uNuit)*eclat;
  c=mix(c,vec3(1.),point*.85*eclat);
  c=mix(c,mix(vec3(.55,.52,.86),vec3(.88,.86,1.),uNuit),lisere*mix(.20,.42,m));
  al=max(al,max(point*.8*eclat,max(e1*.5*eclat,lisere*.85)));
  al*=bord*b.w;
  acc=vec4(clamp(c,0.,1.)*al,al)+acc*(1.-al);
 }
 gl_FragColor=acc;
}`;a.s(["f",0,class a{toile;gl;u;pos;gr;d;pret;static creer(b,c){let d=b.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,powerPreference:"low-power"});if(!d)return null;try{return new a(b,d,c)}catch{return null}}constructor(a,c,d){this.toile=a,this.u={},this.pos=new Float32Array(96),this.gr=new Float32Array(48),this.d=1,this.pret=!1,this.gl=c;let e=(a,b)=>{let d=c.createShader(a);if(c.shaderSource(d,b),c.compileShader(d),!c.getShaderParameter(d,c.COMPILE_STATUS))throw Error(c.getShaderInfoLog(d)||"dessin impossible");return d},f=c.createProgram();if(c.attachShader(f,e(c.VERTEX_SHADER,"attribute vec2 a;varying vec2 v;uniform vec2 uR;void main(){v=vec2((a.x*.5+.5)*uR.x,(.5-a.y*.5)*uR.y);gl_Position=vec4(a,0.,1.);}")),c.attachShader(f,e(c.FRAGMENT_SHADER,b)),c.linkProgram(f),!c.getProgramParameter(f,c.LINK_STATUS))throw Error("dessin impossible");c.useProgram(f),c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW);let g=c.getAttribLocation(f,"a");for(let a of(c.enableVertexAttribArray(g),c.vertexAttribPointer(g,2,c.FLOAT,!1,0,0),["uR","uT","uNuit","uD","uF","uB","uG"]))this.u[a]=c.getUniformLocation(f,a);c.bindTexture(c.TEXTURE_2D,c.createTexture()),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,1,1,0,c.RGBA,c.UNSIGNED_BYTE,new Uint8Array([200,190,255,255]));let h=new Image;h.decoding="async",h.onload=()=>{for(let[a,b]of(c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,h),[[c.TEXTURE_MIN_FILTER,c.LINEAR],[c.TEXTURE_MAG_FILTER,c.LINEAR],[c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE],[c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE]]))c.texParameteri(c.TEXTURE_2D,a,b);this.pret=!0,a.dataset.pret="1"},h.onerror=()=>{this.pret=!0,a.dataset.pret="1"},h.src=d}taille(a,b){let c=Math.min(window.devicePixelRatio||1,a<700?2:1.5);this.d=1/c,this.toile.width=Math.round(a*c),this.toile.height=Math.round(b*c),this.gl.viewport(0,0,this.toile.width,this.toile.height),this.gl.uniform2f(this.u.uR,a,b),this.gl.uniform1f(this.u.uD,this.d)}dessiner(a,b,c){if(!this.pret)return;this.pos.fill(0),a.slice(0,24).forEach((a,b)=>{this.pos.set([a.x,a.y,a.r,a.o],4*b),this.gr.set([a.g,a.m],2*b)});let{gl:d,u:e}=this;d.uniform4fv(e.uB,this.pos),d.uniform2fv(e.uG,this.gr),d.uniform1f(e.uT,b),d.uniform1f(e.uNuit,c),d.drawArrays(d.TRIANGLES,0,3)}fermer(){this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}])},15220,a=>{var b=a.i(94507);let c=["404","Relances","Paperasse","Double saisie","Devis en retard","E-mails à trier"],d=[[.52,.24,9,.12],[.93,.31,15,.71],[.9,.82,8,.4],[.56,.84,13,.93]],e=a=>Math.min(1,Math.max(0,a));a.s(["demarrer",0,function(a){let f=a.closest(".pe"),g=a.querySelector("b"),h=matchMedia("(prefers-reduced-motion: reduce)").matches,i=document.createElement("canvas");i.className="pe__toile",i.setAttribute("aria-hidden","true"),f.prepend(i);let j=b.f.creer(i,"/assets/img/fonds/fond-hero.jpg");j||i.remove();let k=0,l=0,m={x:0,y:0,r:0},n=0,o=.26,p=0,q=-1,r=0,s=[],t={x:0,y:0,r:0},u=0,v=0,w=!0,x={x:0,y:0,vx:0,vy:0},y=()=>{g.textContent=c[n%c.length],g.toggleAttribute("data-chiffre",n%c.length==0)},z=()=>{k=f.clientWidth,l=f.clientHeight,j?.taille(k,l);let b=a.parentElement.getBoundingClientRect(),c=f.getBoundingClientRect();m={x:b.left-c.left+b.width/2,y:b.top-c.top+b.height/2,r:a.offsetWidth/2}},A=b=>{u=0;let c=v?Math.min(.04,(b-v)/1e3):0;v=b;let f=h?9:b/1e3,n=[];if(x.x+=(x.vx-x.x)*.05,x.y+=(x.vy-x.y)*.05,r+=(!!a.matches(":hover, :focus-visible")-r)*.1,d.forEach(([a,b,c,d],e)=>{let g=k<900?.7:1;n.push({x:a*k+12*Math.sin(.4*f+2*e)+18*x.x,y:b*(k<900?.5*l:l)+14*Math.cos(.33*f+e)+14*x.y,r:c*g,o:.85,g:d,m:.6})}),q>=0){let a=e((q+=c)/.17);a<1&&n.push({...t,r:t.r*(1+.16*a),o:1-a,g:o,m:0}),q>.62&&(q=-1,p=0,o=(o+.37)%1,y())}else{let b;p+=c;let d=h||(b=e(p/1.15))>=1?1:1-Math.exp(-5.2*b)*Math.cos(9.4*b),i=+!h;(t={x:m.x+(7*Math.sin(.5*f)+16*x.x)*i,y:m.y+(10*Math.cos(.41*f)+12*x.y)*i+(1-Math.min(1,d))*40,r:Math.max(0,m.r*d*(1+.035*r+.006*Math.sin(1.4*f)*i))}).r>1&&n.push({...t,o:1,g:o,m:1}),a.style.transform=`translate3d(${(t.x-m.x).toFixed(1)}px,${(t.y-m.y).toFixed(1)}px,0) scale(${(t.r/m.r).toFixed(4)})`,g.style.opacity=e((d-.72)*6).toFixed(2)}(s=s.filter(a=>(a.age+=c)<a.duree)).forEach(a=>{let b=Math.exp(-2.6*c);a.vx*=b,a.vy=a.vy*b+240*c,a.x+=a.vx*c,a.y+=a.vy*c;let d=a.age/a.duree;n.push({x:a.x,y:a.y,r:a.r*(1-.45*d),o:1-d*d,g:a.g,m:.85})}),j?.dessiner(n,f,1),!w||document.hidden||h&&"1"===i.dataset.pret||(u=requestAnimationFrame(A))},B=()=>{u||!w||document.hidden||(v=0,u=requestAnimationFrame(A))},C=()=>{if(!(q>=0)){if(n++,h||!j){o=(o+.37)%1,y(),B();return}q=0,g.style.opacity="0",s=Array.from({length:18},(a,b)=>{let c=b/18*Math.PI*2+(Math.random()-.5)*.3,d=130+330*Math.random(),e=.72+.26*Math.random();return{x:t.x+Math.cos(c)*t.r*e,y:t.y+Math.sin(c)*t.r*e,vx:Math.cos(c)*d,vy:Math.sin(c)*d-60,r:3+Math.random()**2*15,age:0,duree:.65+.65*Math.random(),g:Math.random()}}),B()}},D=a=>{"mouse"!==a.pointerType||h||(x.vx=(a.clientX/innerWidth-.5)*2,x.vy=(a.clientY/innerHeight-.5)*2)};z(),j&&f.classList.add("pe--vive");let E=new ResizeObserver(()=>{z(),B()});E.observe(f);let F=new IntersectionObserver(([a])=>{w=a.isIntersecting,B()});return F.observe(f),a.addEventListener("click",C),window.addEventListener("pointermove",D,{passive:!0}),document.addEventListener("visibilitychange",B),B(),()=>{cancelAnimationFrame(u),E.disconnect(),F.disconnect(),a.removeEventListener("click",C),window.removeEventListener("pointermove",D),document.removeEventListener("visibilitychange",B),f.classList.remove("pe--vive"),j?.fermer(),i.remove()}}])}]);})()
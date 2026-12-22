(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,5014,a=>{var b=a.i(71645);let c=(...a)=>{let b=new Set;for(let c of a)if("string"==typeof c)for(let a of c.split(/\s+/))a&&b.add(a);return[...b].join(" ")},d={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"},e=(0,b.createContext)({}),f=(0,b.forwardRef)(({color:a,size:f,width:g,height:h,strokeWidth:i,absoluteStrokeWidth:j,nonScalingStroke:k,className:l="",children:m,iconNode:n=[],icon:o={node:n,aliases:[],size:24},...p},q)=>{let{size:r=24,strokeWidth:s=2,absoluteStrokeWidth:t=!1,nonScalingStroke:u=!1,color:v="currentColor",className:w=""}=(0,b.useContext)(e)??{},x=(a=>{if(null==a||"object"!=typeof a)return!1;for(let b in a)if(Object.prototype.hasOwnProperty.call(a,b)&&(b.startsWith("aria-")||"role"===b||"title"===b)&&null!=a[b])return!0;return!1})(p),[y,z,A=[]]=function(a,b={}){return function(a,b={}){let e=b.attributeNames??{},f=a=>e[a]??a,g=a.size??a.width??d.width,h=a.size??a.height??d.height,i=a.aliases?.filter(a=>"string"==typeof a&&""!==a.trim()).map(a=>`lucide-${a}`)??[],j=[...a.name?[`lucide-${a.name}`]:[],...i],k=b.className?.split(" ").filter(Boolean)??[],l=!1===b.includeDefaultClasses?c(...k):c("lucide",...j,...k),m=b.strokeWidth??d["stroke-width"];if(b.absoluteStrokeWidth){let c=Number(m)*Number(a.size??a.width??d.width)/Number(b.size??b.width??d.width);Number.isFinite(c)&&(m=c)}return["svg",{...Object.entries(d).reduce((a,[b,c])=>(a[f(b)]=c,a),{}),..."color"in b&&b.color&&{[f("stroke")]:b.color},..."size"in b&&null!=b.size&&{[f("width")]:b.size,[f("height")]:b.size},..."width"in b&&null!=b.width&&{[f("width")]:b.width},..."height"in b&&null!=b.height&&{[f("height")]:b.height},[f("stroke-width")]:m,...l&&{[f("class")]:l},[f("viewBox")]:`0 0 ${g} ${h}`,...!1===b.hasA11yProp?{[f("aria-hidden")]:"true"}:{},..."attributes"in b&&b.attributes},a.node.map(a=>{let[c,d,e]=a,g=b.nonScalingStroke?{[f("vector-effect")]:"non-scaling-stroke",...d}:d;return e?[c,g,e]:[c,g]})]}(a,{...b,attributeNames:{...b.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}(o,{color:a??v,width:g??f??r,height:h??f??r,strokeWidth:i??s,absoluteStrokeWidth:j??t,nonScalingStroke:k??u,className:c(w,l),hasA11yProp:x,attributes:p});return(0,b.createElement)(y,{ref:q,...z},[...A.map(([a,c])=>(0,b.createElement)(a,c)),...Array.isArray(m)?m:[m]])});a.s(["default",0,f],5014)},56420,a=>{var b=a.i(71645),c=a.i(5014);a.s(["f",0,function(a,d=[],e=[]){let f,g="string"==typeof a?function(a,b,c=[]){if(null==b)throw Error("[lucide]: iconNode is required when icon name is used");return{name:(a.match(/\d+[xX]\d+|[A-Z]?[a-z]+|[A-Z]|\d+/g)??[]).join("-").toLowerCase(),size:24,node:b,...c.length>0?{aliases:c}:{}}}(a,d,e):a,h=(0,b.forwardRef)(({className:a,...d},e)=>(0,b.createElement)(c.default,{ref:e,icon:g,className:a,...d}));return g.name&&(h.displayName=(f=(a=>{let b="",c=!1;for(let d of a){if("-"===d||"_"===d||d<=" "){c=b.length>0;continue}0===b.length?b+=d.toLowerCase():b+=c?d.toUpperCase():d,c=!1}return b})(g.name)).charAt(0).toUpperCase()+f.slice(1)),h}],56420)},68877,a=>{var b=a.i(56420);let c={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};c.node;let d=(0,b.f)(c);a.s(["f",0,d],68877)},89664,a=>{var b=a.i(56420);let c={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};c.node;let d=(0,b.f)(c);a.s(["f",0,d],89664)},96315,a=>{var b=a.i(56420);let c={name:"mail",size:24,node:[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7",key:"132q7q"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2",key:"izxlao"}]]};c.node;let d=(0,b.f)(c);a.s(["f",0,d],96315)},95925,a=>{var b=a.i(56420);let c={name:"rotate-ccw",size:24,node:[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]};c.node;let d=(0,b.f)(c);a.s(["f",0,d],95925)},63867,a=>{var b=a.i(43476);a.s(["f",0,function({id:a,titre:c,intro:d,centre:e=!0,children:f}){return(0,b.jsxs)("div",{className:e?"lp-tete--centre":"st-tete",children:[(0,b.jsx)("h2",{className:"lp-h2 rv",id:a,children:c}),d?(0,b.jsx)("p",{className:"lp-intro rv rv-d1",children:d}):null,f]})}])},94507,a=>{let b=`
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
}`;a.s(["f",0,class a{toile;gl;u;pos;gr;d;pret;static creer(b,c){let d=b.getContext("webgl",{alpha:!0,premultipliedAlpha:!0,antialias:!1,depth:!1,powerPreference:"low-power"});if(!d)return null;try{return new a(b,d,c)}catch{return null}}constructor(a,c,d){this.toile=a,this.u={},this.pos=new Float32Array(96),this.gr=new Float32Array(48),this.d=1,this.pret=!1,this.gl=c;let e=(a,b)=>{let d=c.createShader(a);if(c.shaderSource(d,b),c.compileShader(d),!c.getShaderParameter(d,c.COMPILE_STATUS))throw Error(c.getShaderInfoLog(d)||"dessin impossible");return d},f=c.createProgram();if(c.attachShader(f,e(c.VERTEX_SHADER,"attribute vec2 a;varying vec2 v;uniform vec2 uR;void main(){v=vec2((a.x*.5+.5)*uR.x,(.5-a.y*.5)*uR.y);gl_Position=vec4(a,0.,1.);}")),c.attachShader(f,e(c.FRAGMENT_SHADER,b)),c.linkProgram(f),!c.getProgramParameter(f,c.LINK_STATUS))throw Error("dessin impossible");c.useProgram(f),c.bindBuffer(c.ARRAY_BUFFER,c.createBuffer()),c.bufferData(c.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),c.STATIC_DRAW);let g=c.getAttribLocation(f,"a");for(let a of(c.enableVertexAttribArray(g),c.vertexAttribPointer(g,2,c.FLOAT,!1,0,0),["uR","uT","uNuit","uD","uF","uB","uG"]))this.u[a]=c.getUniformLocation(f,a);c.bindTexture(c.TEXTURE_2D,c.createTexture()),c.texImage2D(c.TEXTURE_2D,0,c.RGBA,1,1,0,c.RGBA,c.UNSIGNED_BYTE,new Uint8Array([200,190,255,255]));let h=new Image;h.decoding="async",h.onload=()=>{for(let[a,b]of(c.texImage2D(c.TEXTURE_2D,0,c.RGBA,c.RGBA,c.UNSIGNED_BYTE,h),[[c.TEXTURE_MIN_FILTER,c.LINEAR],[c.TEXTURE_MAG_FILTER,c.LINEAR],[c.TEXTURE_WRAP_S,c.CLAMP_TO_EDGE],[c.TEXTURE_WRAP_T,c.CLAMP_TO_EDGE]]))c.texParameteri(c.TEXTURE_2D,a,b);this.pret=!0,a.dataset.pret="1"},h.onerror=()=>{this.pret=!0,a.dataset.pret="1"},h.src=d}taille(a,b){let c=Math.min(window.devicePixelRatio||1,a<700?2:1.5);this.d=1/c,this.toile.width=Math.round(a*c),this.toile.height=Math.round(b*c),this.gl.viewport(0,0,this.toile.width,this.toile.height),this.gl.uniform2f(this.u.uR,a,b),this.gl.uniform1f(this.u.uD,this.d)}dessiner(a,b,c){if(!this.pret)return;this.pos.fill(0),a.slice(0,24).forEach((a,b)=>{this.pos.set([a.x,a.y,a.r,a.o],4*b),this.gr.set([a.g,a.m],2*b)});let{gl:d,u:e}=this;d.uniform4fv(e.uB,this.pos),d.uniform2fv(e.uG,this.gr),d.uniform1f(e.uT,b),d.uniform1f(e.uNuit,c),d.drawArrays(d.TRIANGLES,0,3)}fermer(){this.gl.getExtension("WEBGL_lose_context")?.loseContext()}}])}]);})()
// 천부인 — 입체 무대와 종이 인형. 배경은 삼각형, 사람은 늘 카메라를 보는 2D 그림
import * as T from './lib/three.module.min.js';
export {T};
export const $=id=>document.getElementById(id);
const cv=$('view'),R=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});
R.outputColorSpace=T.SRGBColorSpace;
export const scene=new T.Scene(),cam=new T.PerspectiveCamera(26,1,.5,90);
export const view={yaw:.78,pitch:.74,dist:17,tx:0,tz:0,shake:0,want:null};
const U={uHero:{value:new T.Vector4(0,0,10,.3)},uRes:{value:new T.Vector2(1,1)}};
export function resize(){const w=innerWidth,h=innerHeight,d=Math.min(devicePixelRatio||1,2)*G.sharp;R.setPixelRatio(d);R.setSize(w,h,false);cam.aspect=w/h;cam.fov=w<h?30:24;if(!view.set){view.dist=w<h?20.5:17;view.set=1}cam.updateProjectionMatrix();U.uRes.value.set(w*d,h*d)}
export const G={items:[],floor:{},F:()=>0,bill:[],doors:[],sharp:1,now:0,map:null,hero:null,people:[],things:[],lights:[],busy:0,dust:null};
addEventListener('resize',()=>resize());
/* ----- 그림 읽기 ----- */
const TL=new T.TextureLoader(),TX={};
export function tex(n,rep){if(TX[n])return TX[n];const t=TL.load('img/'+n+'.webp'+(window.VER||''));t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;if(rep){t.wrapS=t.wrapT=T.MirroredRepeatWrapping}return TX[n]=t}
export const loaded=()=>new Promise(r=>{const f=()=>{const L=Object.values(TX);if(L.every(t=>t.image&&t.image.complete!==false&&(t.image.width>0)))r();else setTimeout(f,60)};f();setTimeout(r,9000)});
/* 주인공을 가리는 벽과 가구는 점점이 비쳐 보인다 */
export const hole=m=>{m.onBeforeCompile=s=>{s.uniforms.uHero=U.uHero;s.uniforms.uRes=U.uRes;s.fragmentShader='uniform vec4 uHero;uniform vec2 uRes;\n'+s.fragmentShader.replace('#include <clipping_planes_fragment>',`{vec2 p=gl_FragCoord.xy/uRes*2.-1.;p-=uHero.xy;p.x*=uRes.x/uRes.y;float d=length(p*vec2(1.,.8));if(1./gl_FragCoord.w<uHero.z-.9&&d<uHero.w){vec2 q=floor(mod(gl_FragCoord.xy,4.));float b=fract(dot(q,vec2(.5,.25))+dot(floor(q*.5),vec2(.125,.0625)));if(b<1.06-smoothstep(uHero.w*.55,uHero.w,d))discard;}}
#include <clipping_planes_fragment>`)};return m};
const MT={};
export function mat(key,o={}){const k=key+JSON.stringify(o);if(MT[k])return MT[k];const p={color:o.c??0xffffff,...(o.t?{map:tex(o.t,1)}:{}),...(o.e?{emissive:o.e,emissiveIntensity:o.ei??1,...(o.t?{emissiveMap:tex(o.t,1)}:{})}:{}),...(o.a?{transparent:true,opacity:o.a,depthWrite:false}:{}),side:o.two?2:0};return MT[k]=hole(new T.MeshLambertMaterial(p))}
/* ----- 상자를 쌓아 만드는 가구 ----- */
/* 돌 무늬는 크기에 맞게 되풀이한다 */
const fit=(o,m,S)=>{const k=m.userData&&m.userData.tile;if(!k)return o;const u=o.attributes.uv,n=o.attributes.normal;for(let i=0;i<u.count;i++){const[a,b]=S(Math.abs(n.getX(i)),Math.abs(n.getY(i)),Math.abs(n.getZ(i)));u.setXY(i,u.getX(i)*a/k,u.getY(i)*b/k)}return o};
export function box(g,w,h,d,x,y,z,m,ry=0){const b=new T.Mesh(fit(new T.BoxGeometry(w,h,d),m,(X,Y)=>X>.5?[d,h]:Y>.5?[w,d]:[w,h]),m);b.position.set(x,y+h/2,z);b.rotation.y=ry;g.add(b);return b}
export function cyl(g,r1,r2,h,x,y,z,m,n=10){const b=new T.Mesh(fit(new T.CylinderGeometry(r1,r2,h,n),m,(X,Y)=>Y>.7?[r1*2,r1*2]:[6.28*r2,h]),m);b.position.set(x,y+h/2,z);g.add(b);return b}
/* 빛 번짐 */
const glowT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,1,32,32,32);q.addColorStop(0,'#fff');q.addColorStop(.35,'#ffffff66');q.addColorStop(1,'#fff0');g.fillStyle=q;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
export const shadT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d'),q=g.createRadialGradient(32,32,2,32,32,31);q.addColorStop(0,'#000000b0');q.addColorStop(.6,'#00000066');q.addColorStop(1,'#0000');g.fillStyle=q;g.fillRect(0,0,64,64);return new T.CanvasTexture(c)})();
export function glow(x,y,z,s,c,o=.5){const m=new T.Sprite(new T.SpriteMaterial({map:glowT,color:c,blending:T.AdditiveBlending,transparent:true,opacity:o,depthWrite:false}));m.position.set(x,y,z);m.scale.setScalar(s);return m}
export function pool(x,z,s,c,o=.5){const m=new T.Mesh(new T.PlaneGeometry(s,s),new T.MeshBasicMaterial({map:glowT,color:c,blending:T.AdditiveBlending,transparent:true,opacity:o,depthWrite:false}));m.rotation.x=-Math.PI/2;m.position.set(x,.03,z);return m}
/* ----- 사람: 5방향 x 4동작 시트, 나머지 세 방향은 뒤집는다 ----- */
export class Person{constructor(id,sheet,x,y,o={}){this.id=id;this.x=x;this.y=y;this.face=o.face??0;this.h=o.h??1.62;this.sp=o.sp??3.1;this.path=[];this.w=0;this.o=o;const g=new T.PlaneGeometry(1,1);g.translate(0,.5,0);this.tx=tex(sheet).clone();this.tx.needsUpdate=true;const src=tex(sheet),me=this;const wait=()=>{if(src.image&&src.image.width){me.tx.image=src.image;me.tx.needsUpdate=true}else setTimeout(wait,50)};wait();this.tx.colorSpace=T.SRGBColorSpace;this.tx.repeat.set(1/5,1/4);this.m=new T.MeshBasicMaterial({map:this.tx,alphaTest:.42,side:2});this.mesh=new T.Mesh(g,this.m);this.sh=new T.Mesh(new T.PlaneGeometry(1.05,.8),new T.MeshBasicMaterial({map:shadT,transparent:true,depthWrite:false}));this.sh.rotation.x=-Math.PI/2;scene.add(this.mesh,this.sh)}
 drop(){scene.remove(this.mesh,this.sh)}
 tick(dt){let mv=false;if(this.path.length){const p=this.path[0],dx=p[0]-this.x,dy=p[1]-this.y,d=Math.hypot(dx,dy),s=this.sp*dt;if(d<=s){this.x=p[0];this.y=p[1];this.path.shift();if(!this.path.length&&this.then){const f=this.then;this.then=null;f()}}else{this.x+=dx/d*s;this.y+=dy/d*s}if(d>.01)this.face=Math.atan2(dx,dy);mv=this.path.length>0||d>s}
  if(this.push){mv=true}this.w=mv?this.w+dt*this.sp*1.9:0;this.mv=mv;
  let r=this.face-view.yaw;r=Math.atan2(Math.sin(r),Math.cos(r));const q=Math.round(r/(Math.PI/4)),c=Math.min(4,Math.abs(q)),flip=q<0&&c>0&&c<4,row=mv?[1,2,3,2][Math.floor(this.w)%4]:0;
  this.tx.repeat.x=(flip?-1:1)/5;this.tx.offset.set((c+(flip?1:0))/5,1-(row+1)/4);
  const bob=mv?Math.abs(Math.sin(this.w*Math.PI/2))*.035:Math.sin(G.now*2+this.x)*.006;this.mesh.position.set(this.x,bob,this.y);this.mesh.rotation.set(0,view.yaw,0,'YXZ');this.mesh.rotation.x=-view.pitch*.32;const W=this.h*(this.o.asp??.8);this.mesh.scale.set(W,this.h*1.06,1);
  this.sh.position.set(this.x,.02,this.y);this.m.color.copy(lightAt(this.x,this.y));this.mesh.visible=this.sh.visible=!this.hidden}}
/* 그 자리의 밝기를 어림한다 */
const _c=new T.Color();
export function lightAt(x,y){const A=G.map?G.map.amb:null;_c.set(A?A.c:0xffffff).multiplyScalar(A?A.p:1);for(const l of G.lights){const d=Math.hypot(l.x-x,l.z-y);if(d<l.r){const k=Math.pow(1-d/l.r,1.4)*l.p;_c.r+=l.col.r*k;_c.g+=l.col.g*k;_c.b+=l.col.b*k}}{const k=Math.max(_c.r,_c.g,_c.b);if(k<.72){const q=.72/Math.max(.1,k);_c.r*=q;_c.g*=q;_c.b*=q}}_c.r=Math.min(1.12,_c.r);_c.g=Math.min(1.12,_c.g);_c.b=Math.min(1.12,_c.b);return _c}
export function lamp(x,y,z,c,r,p,o={}){const l={x,y,z,r,p,base:p,col:new T.Color(c),fl:o.fl||0};if(!o.soft){l.L=new T.PointLight(c,p*9,r*1.35,1.3);l.L.position.set(x,y,z);scene.add(l.L)}if(!o.bare){const g=glow(x,y,z,o.g??1.1,c,.55);scene.add(g);const q=pool(x,z,r*1.1,c,.16*p);scene.add(q);l.x1=[g,q]}G.lights.push(l);return l}
export function lampOn(l,on){l.p=on?l.base:0;if(l.L)l.L.intensity=l.p*9;(l.x1||[]).forEach(o=>o.visible=on)}
/* ----- 길찾기 ----- */
export const walk=(x,y)=>{const m=G.map;return x>=0&&y>=0&&x<m.w&&y<m.h&&m.g[y*m.w+x]!==' '&&m.g[y*m.w+x]!=='#'&&!m.b[y*m.w+x]&&!(m.q&&m.q[y*m.w+x]&&m.q[y*m.w+x]!==m.mode+1)};
export function find(ax,ay,bx,by){const m=G.map,S=Math.floor(ay)*m.w+Math.floor(ax),E=Math.floor(by)*m.w+Math.floor(bx);if(S===E)return[[bx,by]];const P=new Int32Array(m.w*m.h).fill(-1),C=new Float32Array(m.w*m.h).fill(1e9),Q=[[0,S]];C[S]=0;P[S]=S;while(Q.length){Q.sort((a,b)=>b[0]-a[0]);const[,k]=Q.pop();if(k===E)break;const x=k%m.w,y=k/m.w|0;for(const[u,v]of[[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const X=x+u,Y=y+v;if(!walk(X,Y)||u&&v&&(!walk(x+u,y)||!walk(x,y+v)))continue;const n=Y*m.w+X,c=C[k]+(u&&v?1.41:1);if(c<C[n]){C[n]=c;P[n]=k;Q.push([c+Math.hypot(X-E%m.w,Y-(E/m.w|0)),n])}}}
 if(P[E]<0)return null;const L=[];for(let k=E;k!==S;k=P[k])L.unshift([k%m.w+.5,(k/m.w|0)+.5]);
 // 곧은 길은 줄인다
 const o=[];let c=[ax,ay],i=0;while(i<L.length){let j=L.length-1;for(;j>i;j--)if(clear(c[0],c[1],L[j][0],L[j][1],.28))break;o.push(L[j]);c=L[j];i=j+1}return o}
export function clear(ax,ay,bx,by,r=0){const d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d*5),nx=d?-(by-ay)/d*r:0,ny=d?(bx-ax)/d*r:0;for(let i=0;i<=n;i++){const x=ax+(bx-ax)*i/n,y=ay+(by-ay)*i/n;if(!walk(Math.floor(x),Math.floor(y))||r&&(!walk(Math.floor(x+nx),Math.floor(y+ny))||!walk(Math.floor(x-nx),Math.floor(y-ny))))return false}return true}
export const sees=(ax,ay,bx,by)=>{const m=G.map,d=Math.hypot(bx-ax,by-ay),n=Math.ceil(d*4);for(let i=1;i<n;i++){const x=Math.floor(ax+(bx-ax)*i/n),y=Math.floor(ay+(by-ay)*i/n);if(m.g[y*m.w+x]==='#'||m.t[y*m.w+x])return false}return true};
/* ----- 무대 세우기 ----- */
const FL={w:['f_wood',3],m:['f_marble',3],c:['f_carpet',3],g:['f_grass',4],s:['f_stone',3],d:['f_dirt',4],v:['f_cave',4],r:['f_water',4],p:['f_pebble',2.4],e:['f_earth',5],k:['f_conc',4],a:['f_sand',4],t:['f_tea',4],b:['f_basalt',4],o:['f_deck',3],u:['f_seabed',4],h:['f_spirit',5],l:['f_petal',4],q:['f_marb2',3],y:['f_mat',3],n:['f_snow',5],j:['f_cobble',3],i:['f_herring',3],f:['f_palstone',4],z:['f_harbor',4],B:['f_tunnel',4],R:['f_redcarpet',4],C:['f_checker',3],P:['f_paris',4],S:['f_shaving',4],K:['f_baekje',4],Y:['f_steppe',5],L:['f_lacq',4]};
export function build(M){for(let i=scene.children.length;i--;){const o=scene.children[i];scene.remove(o)}G.lights=[];G.people.forEach(p=>p.drop());G.people=[];G.things=[];G.doors=[];G.bill=[];G.floor={};
 const m={id:M.id,w:M.w,h:M.h,g:Array(M.w*M.h).fill(' '),b:new Uint8Array(M.w*M.h),t:new Uint8Array(M.w*M.h),amb:M.amb,M,mode:0,q:M.q?new Uint8Array(M.w*M.h):null};G.map=m;G.modeFx=null;for(const[x,y,w,h,v]of M.q||[])for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)m.q[j*m.w+i]=v;for(const[x,y,w,h,f]of M.rooms)for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)m.g[j*m.w+i]=f;
 if(!M.open)for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.g[y*m.w+x]===' '){let n=0;for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const q=m.g[(y+v)*m.w+x+u];if(x+u>=0&&x+u<m.w&&y+v>=0&&y+v<m.h&&q&&q!==' '&&q!=='#')n=1}if(n)m.g[y*m.w+x]='#'}
 scene.background=new T.Color(M.sky);scene.fog=new T.Fog(M.sky,24,46);scene.add(new T.AmbientLight(M.amb.c,M.amb.p*2.5));if(M.sun){const d=new T.DirectionalLight(M.sun[0],M.sun[1]);d.position.set(...M.sun[2]);scene.add(d)}
 // 바닥. day는 낮 무대의 풀밭을 밝히는 배수
 const day=(k,t)=>{if(!M.day||!/[gbt]/.test(k))return mat('f'+k,{t});const q=mat('day'+M.day+k,{t});q.color.setRGB(M.day*1.08,M.day,M.day*.72);return q};
 for(const k in FL){const P=[],V=[],I=[];let n=0;const[t,z]=FL[k];for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.g[y*m.w+x]===k){P.push(x,0,y,x+1,0,y,x+1,0,y+1,x,0,y+1);V.push(x/z,-y/z,(x+1)/z,-y/z,(x+1)/z,-(y+1)/z,x/z,-(y+1)/z);I.push(n,n+2,n+1,n,n+3,n+2);n+=4}if(n){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(V,2));g.setIndex(I);g.computeVertexNormals();scene.add(G.floor[k]=new T.Mesh(g,day(k,t)))}}
 // 열린 무대는 끝이 끊기지 않게 어두운 땅이 멀리 이어진다
 if(M.open){const k=M.far||'g',[t,z]=FL[k],W=m.w+60,H_=m.h+60,g=new T.PlaneGeometry(W,H_),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*W/z,u.getY(i)*H_/z);const o=new T.Mesh(g,M.day?day(k,t):mat('far'+k,{t,c:0x8890a0}));o.rotation.x=-Math.PI/2;o.position.set(m.w/2,-.07,m.h/2);scene.add(o)}
 // 벽: 빈 곳을 바라보는 면만
 const H=M.wall||2.9,by={};const flo=(x,y)=>{const q=x>=0&&y>=0&&x<m.w&&y<m.h?m.g[y*m.w+x]:' ';return q!==' '&&q!=='#'};for(let y=0;y<m.h;y++)for(let x=0;x<m.w;x++)if(m.g[y*m.w+x]==='#'){for(const[u,v,a]of[[0,1,0],[1,0,1],[0,-1,2],[-1,0,3]]){if(!flo(x+u,y+v))continue;const f=m.g[(y+v)*m.w+x+u],t=(M.walls&&M.walls[f])||'w_green';(by[t]=by[t]||[]).push([x,y,a])}(by.top=by.top||[]).push([x,y,9])}
 for(const t in by){const P=[],V=[],I=[];let n=0;for(const[x,y,a]of by[t]){const q=a===0?[[x,y+1],[x+1,y+1]]:a===1?[[x+1,y+1],[x+1,y]]:a===2?[[x+1,y],[x,y]]:[[x,y],[x,y+1]];if(a===9){P.push(x,H,y,x+1,H,y,x+1,H,y+1,x,H,y+1);V.push(0,0,1,0,1,1,0,1);I.push(n,n+2,n+1,n,n+3,n+2)}else{const s=(a%2?y:x)/3;P.push(q[0][0],0,q[0][1],q[1][0],0,q[1][1],q[1][0],H,q[1][1],q[0][0],H,q[0][1]);V.push(s,0,s+1/3,0,s+1/3,1,s,1);I.push(n,n+1,n+2,n,n+2,n+3)}n+=4}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(V,2));g.setIndex(I);g.computeVertexNormals();scene.add(new T.Mesh(g,t==='top'?mat('top',{t:'x_top',c:M.topc||0xffffff}):mat('w'+t,{t})))}
 M.make(m);
 // 떠다니는 먼지
 {const N=70,p=new Float32Array(N*3);for(let i=0;i<N;i++){p[i*3]=Math.random()*m.w;p[i*3+1]=Math.random()*3;p[i*3+2]=Math.random()*m.h}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));G.dust=new T.Points(g,new T.PointsMaterial({map:glowT,size:M.dust?.16:.07,color:M.dust||0xffe9c0,transparent:true,opacity:M.dust?.9:.5,depthWrite:false,blending:T.AdditiveBlending}));scene.add(G.dust)}return m}
export const block=(x,y,w=1,h=1,tall=0)=>{const m=G.map;for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){m.b[j*m.w+i]=1;if(tall)m.t[j*m.w+i]=1}};
/* ----- 살펴볼 것 ----- */
const markT=(()=>{const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d');g.translate(32,32);g.rotate(.785);g.fillStyle='#ffd978';g.strokeStyle='#5a3410';g.lineWidth=5;g.beginPath();g.roundRect(-15,-15,30,30,5);g.fill();g.stroke();g.rotate(-.785);g.fillStyle='#5a3410';g.font='900 27px sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('?',0,2);return new T.CanvasTexture(c)})();
export function thing(id,x,y,name,o={}){const s=new T.Sprite(new T.SpriteMaterial({map:markT,transparent:true,depthTest:false}));s.scale.setScalar(.5);s.renderOrder=9;scene.add(s);const t={id,x,y,name,h:o.h??1.5,mark:s,on:o.on||(()=>true),near:o.near||1.7,person:o.person};G.things.push(t);return t}
/* ----- 한 장면 그리기 ----- */
const V3=new T.Vector3();
export function frame(dt){G.now+=dt;const h=G.hero;for(const b of G.bill){b.rotation.set(0,view.yaw,0);if(!b.lit){b.lit=1;b.material.color.copy(lightAt(b.position.x,b.position.z)).multiplyScalar(.96)}}if(h){const k=1-Math.exp(-dt*6),w=view.want;view.tx+=((w?w.x:h.x)-view.tx)*k;view.tz+=((w?w.y:h.y)-view.tz)*k}
 const p=view.pitch,d=view.dist*(w_()?.95:1),sx=view.shake?Math.sin(G.now*71)*view.shake*.2:0;view.shake=Math.max(0,view.shake-dt);cam.position.set(view.tx+Math.sin(view.yaw)*Math.cos(p)*d+sx,Math.sin(p)*d+.8,view.tz+Math.cos(view.yaw)*Math.cos(p)*d);cam.lookAt(view.tx+sx,.8,view.tz);cam.updateMatrixWorld();
 for(const q of G.people)q.tick(dt);if(h){V3.set(h.x,.9,h.y).project(cam);const dd=Math.hypot(cam.position.x-h.x,cam.position.y-.9,cam.position.z-h.y);U.uHero.value.set(V3.x,V3.y,dd,innerWidth<innerHeight?.3:.42)}
 for(const t of G.things){const on=t.on();t.vis=on;t.mark.visible=on&&!G.busy;if(t.person){t.x=t.person.x;t.y=t.person.y}t.mark.position.set(t.x,t.h+.35+Math.sin(G.now*3+t.x)*.07,t.y);const n=h?Math.hypot(h.x-t.x,h.y-t.y):9;t.mark.material.opacity=n<t.near+.6?1:.62;t.mark.scale.setScalar(n<t.near+.6?.62:.46)}
 for(const l of G.lights)if(l.fl&&l.p&&l.L)l.L.intensity=l.p*9*(1-l.fl*.5+l.fl*.5*Math.sin(G.now*9+l.x)*Math.sin(G.now*5.3));
 if(G.dust){const a=G.dust.geometry.attributes.position;for(let i=0;i<a.count;i++){a.array[i*3+1]+=dt*.09;a.array[i*3]+=Math.sin(G.now*.6+i)*dt*.07;if(a.array[i*3+1]>3.2)a.array[i*3+1]=0}a.needsUpdate=true}
 if(G.tickX)G.tickX(dt);R.render(scene,cam)}
const w_=()=>view.want;
/* 화면의 점이 바닥 어디인지 */
const RC=new T.Raycaster(),PL=new T.Plane(new T.Vector3(0,1,0),0);
export function ground(px,py){RC.setFromCamera(new T.Vector2(px/innerWidth*2-1,1-py/innerHeight*2),cam);const o=new T.Vector3();return RC.ray.intersectPlane(PL,o)?[o.x,o.z]:null}
export function toScreen(x,y,z){V3.set(x,y,z).project(cam);return[(V3.x+1)/2*innerWidth,(1-V3.y)/2*innerHeight]}
export const info=()=>R.info.render;

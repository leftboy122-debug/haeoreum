// 해오름 다섯나라 — 도트 그림. 모든 그림을 픽셀 단위로 직접 찍는다 (빛은 왼쪽 위)
const RC={};
function ramp(hex){if(RC[hex])return RC[hex];let r=parseInt(hex.slice(1,3),16)/255,g=parseInt(hex.slice(3,5),16)/255,b=parseInt(hex.slice(5,7),16)/255;
 const mx=Math.max(r,g,b),mn=Math.min(r,g,b),d=mx-mn;let h=0,l=(mx+mn)/2,s=d?d/(1-Math.abs(2*l-1)):0;if(d)h=mx===r?((g-b)/d+6)%6:mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;
 const to=(H,a)=>{let k=((H-h+540)%360)-180;return(h+k*a+360)%360};
 const o=[[250,.1,.44],[250,.05,.7],[0,0,1],[55,.1,1.2],[55,.18,1.42]].map(([H,a,m],i)=>{const L=i<3?l*m:Math.min(.97,l+(1-l)*(i===3?.22:.46)),S=Math.min(1,s*(i<2?.88:i===4?.9:1));return hsl(H?to(H,a):h,S,L)});return RC[hex]=o}
function hsl(h,s,l){const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1))))};return(255<<24|f(4)<<16|f(8)<<8|f(0))>>>0}
const soft=hex=>{const n=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));return[.76,.93,1,1.06,1.15].map((m,i)=>{const[r,g,b]=n.map((v,k)=>Math.min(255,Math.round(v*m+(i<2&&k===2?5:0))));return(255<<24|b<<16|g<<8|r)>>>0})};
const C=hex=>ramp(hex)[2];
const INK=C('#1c1520');
class P{
 constructor(W,H,S=1,oy=0){this.oy=oy;H+=oy;this.w=Math.ceil(W*S);this.h=Math.ceil(H*S);this.S=S;this.a=new Uint32Array(this.w*this.h)}
 set(x,y,c){x|=0;y|=0;if(x>=0&&y>=0&&x<this.w&&y<this.h)this.a[y*this.w+x]=c}
 dot(x,y,c,w=1,h=1){const S=this.S,X=Math.round(x*S),Y=Math.round((y+this.oy)*S);for(let j=0;j<Math.max(1,Math.round(h*S));j++)for(let i=0;i<Math.max(1,Math.round(w*S));i++)this.set(X+i,Y+j,c)}
 lit(nx,ny,nz,x,y,b=0){let l=-.52*nx-.62*ny+.5*nz+b+((x+y)&1?.05:-.05);return l<-.28?0:l<.12?1:l<.62?2:l<.88?3:4}
 ell(cx,cy,rx,ry,rp,o={}){const S=this.S;cy+=this.oy;cx*=S;cy*=S;rx*=S;ry*=S;for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const u=(x+.5-cx)/rx,v=(y+.5-cy)/ry,q=u*u+v*v;if(q>1||(o.top!=null&&v>o.top)||(o.bot!=null&&v<o.bot))continue;if(x<0||y<0||x>=this.w)continue;this.set(x,y,o.flat!=null?rp[o.flat]:rp[this.lit(u,v,Math.sqrt(1-q),x,y,o.b||0)])}return this}
 cap(x0,y0,x1,y1,r0,r1,rp,b=0){const S=this.S;y0+=this.oy;y1+=this.oy;x0*=S;y0*=S;x1*=S;y1*=S;r0*=S;r1*=S;const m=Math.max(r0,r1)+1,dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1;for(let y=Math.floor(Math.min(y0,y1)-m);y<=Math.max(y0,y1)+m;y++)for(let x=Math.floor(Math.min(x0,x1)-m);x<=Math.max(x0,x1)+m;x++){const t=Math.max(0,Math.min(1,((x+.5-x0)*dx+(y+.5-y0)*dy)/L)),r=Math.max(.5,r0+(r1-r0)*t),u=(x+.5-x0-dx*t)/r,v=(y+.5-y0-dy*t)/r,q=u*u+v*v;if(q<=1&&x>=0&&x<this.w)this.set(x,y,rp[this.lit(u,v,Math.sqrt(1-q),x,y,b)])}return this}
 poly(pts,rp,sh=2){const S=this.S,p=pts.map(a=>[a[0]*S,(a[1]+this.oy)*S]);let y0=1e9,y1=-1e9;p.forEach(a=>{y0=Math.min(y0,a[1]);y1=Math.max(y1,a[1])});for(let y=Math.floor(y0);y<=y1;y++){const X=[];for(let i=0;i<p.length;i++){const a=p[i],b=p[(i+1)%p.length],Y=y+.5;if((a[1]<=Y)!==(b[1]<=Y))X.push(a[0]+(Y-a[1])/(b[1]-a[1])*(b[0]-a[0]))}X.sort((a,b)=>a-b);for(let i=0;i+1<X.length;i+=2){const A=Math.round(X[i]),B=Math.round(X[i+1]);for(let x=A;x<B;x++){const s=typeof sh==='function'?sh((x-A)/(B-A||1),(y-y0)/(y1-y0||1),x,y):sh;if(x>=0&&x<this.w)this.set(x,y,rp[Math.max(0,Math.min(4,s|0))])}}}return this}
 line(x0,y0,x1,y1,c,t=1){const S=this.S,n=Math.ceil(Math.hypot(x1-x0,y1-y0)*S)+1;for(let i=0;i<=n;i++)this.dot(x0+(x1-x0)*i/n,y0+(y1-y0)*i/n,c,t,t);return this}
 rect(x,y,w,h,c){const S=this.S;y+=this.oy;for(let j=Math.round(y*S);j<Math.round((y+h)*S);j++)for(let i=Math.round(x*S);i<Math.round((x+w)*S);i++)this.set(i,j,c);return this}
 out(){const{w,h,a}=this,b=a.slice();for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(a[i])continue;const n=(y&&a[i-w])||(x&&a[i-1])||(x<w-1&&a[i+1])||(y<h-1&&a[i+w]);if(n){const r=(n&255)*.24+8,g=(n>>8&255)*.2+5,B=(n>>16&255)*.28+14;b[i]=(255<<24|B<<16|g<<8|r)>>>0}}this.a=b;return this}
 cv(){const c=document.createElement('canvas');c.width=this.w;c.height=this.h;const x=c.getContext('2d'),d=x.createImageData(this.w,this.h);new Uint32Array(d.data.buffer).set(this.a);x.putImageData(d,0,0);return c}
}
const CACHE=new Map();
function spr(k,f){let c=CACHE.get(k);if(!c){c=f().cv();if(CACHE.size>900)for(const q of CACHE.keys()){CACHE.delete(q);if(CACHE.size<700)break}CACHE.set(k,c)}return c}

/* ---------- 사람: 44 x 50, 발끝 y=45, 가운데 x=22 ---------- */
// L={skin,hair,coat,trim,pants,hat,wp,fem,long,armor}
const fold=(u,v,x,y)=>{const f=(x*3+(y>>2))%7;return u<.16?3:u>.8?0:u>.62?1:f===0&&v>.35?1:u<.38&&f===3?3:2};
const SKIN=h=>{const r=ramp(h);return[C(h==='#d9b766'?'#8a6a34':'#a8634a'),C(h==='#d9b766'?'#b8923f':'#d99a74'),r[2],r[3],r[4]]};
function human(L,dir,f){const p=new P(44,50,1,5);p.wr=L.wr;const sk=SKIN(L.skin||'#f0c39a'),hr=ramp(L.hair||'#2b2230'),ct=ramp(L.coat),tr=ramp(L.trim),pt=ramp(L.pants||'#ece4d2'),wh=ramp('#f6f0e2'),bt=ramp('#3a2a2c'),gd=ramp('#e2a83c');
 const st=f===1?1:f===2?-1:0,bob=st?1:0,wind=f===3,hit=f===4,x=22,b=bob,side=dir==='s',up=dir==='u';
 // 다리
 if(side){p.cap(x-1-st*0,34,x-1-st*4,41,2.9,2.3,pt,-.25);p.cap(x-st*4-1,43.2,x-st*4+1.5,43.2,1.8,1.6,bt);p.cap(x+1,34,x+1+st*4,41,3,2.4,pt);p.cap(x+st*4+1,43.4,x+st*4+3.6,43.4,1.9,1.6,bt)}
 else{const l=st>0?2:0,r=st<0?2:0;p.cap(x-3.4,34,x-3.8,41-l,3,2.4,pt);p.cap(x+3.4,34,x+3.8,41-r,3,2.4,pt,-.15);p.rect(x-6,42-l,4,3,bt[2]);p.rect(x-6,42-l,4,1,bt[4]);p.rect(x+2,42-r,4,3,bt[1]);p.rect(x+2,42-r,4,1,bt[3])}
 const hem=L.long?42:36;
 const wpn=()=>weapon(p,L.wp,dir,wind?-1:hit?1:0,x,b);
 const arm=(ax,ay,bx,by,d)=>{p.cap(ax,ay,bx,by,2.7,2.5,ct,d);p.cap(bx,by,bx+(bx-ax)*.12,by+1.2,2.1,1.9,tr,d);p.ell(bx+(bx-ax)*.2,by+3,1.7,1.6,sk)};
 if(up)wpn();
 // 뒤쪽 팔
 if(side)arm(x-1,23+b,wind?x-6:hit?x+7:x-1-st*4,hit?25+b:29+b,-.35);
 // 몸통
 if(side)p.poly([[x-5,20.5+b],[x+4,20.5+b],[x+5.6,29],[x+6+(L.long?1:0),hem],[x-6.4-(L.long?1:0),hem],[x-5.4,29]],ct,fold);
 else p.poly([[x-6.5,21+b],[x-3,20+b],[x+3,20+b],[x+6.5,21+b],[x+6.4,29],[x+7.6+(L.long?1.5:0),hem],[x-7.6-(L.long?1.5:0),hem],[x-6.4,29]],ct,fold);
 // 옷단, 깃, 띠
 const hw=L.long?9:7;p.rect(x-(side?6:hw),hem-2,side?12:hw*2,1,tr[3]);p.rect(x-(side?6:hw),hem-1,side?12:hw*2,1,tr[1]);
 if(!side&&!up){p.line(x-3,20+b,x+1,27,wh[4],1);p.line(x-2,20+b,x+2,27,wh[2],1);p.line(x+3,20+b,x,24,wh[3],1);p.line(x-4,20+b,x,27,tr[2],1);if(!L.armor)p.line(x+1,26,x+1,33,tr[3],1),p.line(x+2,27,x+2,31,tr[1],1)}
 else if(side){p.line(x+3,20+b,x+4,27,wh[3],1)}
 if(L.armor){const am=ramp(L.armor);for(let j=0;j<3;j++)for(let i=-2;i<=2;i++){if(side&&(i<-1||i>1))continue;const X=x+i*2.6-1,Y=22+b+j*2.4;if(!up&&!side&&j===0&&i===0)continue;p.rect(X,Y,2,2,am[3-(i>0?1:0)]);p.dot(X,Y,am[4]);p.dot(X+1,Y+1,am[0])}
  if(!side){p.ell(x-7,22+b,3,2.6,am);p.ell(x+7,22+b,3,2.6,am,{b:-.2})}for(let i=-3;i<3;i++){if(side&&(i<-2||i>1))continue;p.rect(x+i*2.4,31,2,4,am[i<0?3:1]);p.dot(x+i*2.4,34,am[0],2)}}
 p.rect(x-(side?5:6),28,side?10:13,2,tr[2]);p.rect(x-(side?5:6),28,side?10:13,1,tr[4]);p.rect(x-1,28,2,2,gd[4]);
 // 앞쪽 팔
 if(side){if(!up)wpn();arm(x,23+b,wind?x-3:hit?x+9:x+st*4,wind?17+b:hit?24+b:29.5+b,0)}
 else if(up){arm(x-7,23+b,x-8.2,29+b-st,0);arm(x+7,23+b,hit?x+9:x+8.2,wind?18:hit?21:29+b+st,-.2)}
 else{arm(x-7,23+b,hit?x-7:x-8.2,29+b+st,0);wpn();arm(x+7,23+b,hit?x+4:x+8.2,wind?18:hit?31:29+b-st,-.15)}
 // 머리
 const y=13+b;
 if(L.fem&&!up){if(side)p.cap(x-5,y+3,x-6,y+12,2.8,1.6,hr,-.2);else{p.cap(x-7,y+1,x-7.4,y+9,2.2,1.3,hr);p.cap(x+7,y+1,x+7.4,y+9,2.2,1.3,hr,-.2)}}
 if(!side||1){p.rect(x-1.5,y+5,3,3,sk[1])}
 if(up){p.ell(x,y,7.6,7.4,hr);p.cap(x,y+5,x,y+(L.fem?16:11),2.2,1.3,hr);p.rect(x-1.5,y+(L.fem?15:10),3,2,tr[3])}
 else{p.ell(x,y+.4,7.2,6.9,sk,{b:.12});
  if(side){p.ell(x-7+7,y-.6,7.7,7.6,hr,{top:-.32});p.cap(x-4.4,y-2,x-4.8,y+3,3.4,2.4,hr,-.1);p.poly([[x-1,y-5],[x+7,y-4],[x+6,y-1],[x+2,y-2.6]],hr,2);p.ell(x-1.2,y+1.6,1.3,1.7,sk);p.rect(x+3,y,2,3,INK);p.dot(x+3,y,wh[4]);p.rect(x+2,y-1.6,3,1,hr[1]);p.dot(x+3,y+4,C('#e88f7c'),2);p.dot(x+7,y+2,sk[3])}
  else{p.ell(x,y-.6,7.8,7.6,hr,{top:-.3});p.poly([[x-7.6,y-4],[x-1,y-5],[x-3.4,y-1.8],[x-6,y+1],[x-7.4,y+2.5]],hr,(u)=>u<.4?3:2);p.poly([[x+7.8,y-4],[x,y-5],[x+3.8,y-2],[x+6.2,y+1],[x+7.6,y+2.5]],hr,1);
   p.rect(x-5,y,2,3,INK);p.rect(x+3,y,2,3,INK);p.dot(x-5,y,wh[4]);p.dot(x+3,y,wh[4]);p.rect(x-5,y-1.8,3,1,hr[1]);p.rect(x+2,y-1.8,3,1,hr[1]);p.rect(x-6,y+3.4,2,1,C('#ee9c86'));p.rect(x+4,y+3.4,2,1,C('#e38a76'));p.dot(x-1,y+4.4,sk[0],2);p.dot(x-1,y+2.4,sk[1])}}
 hat(p,L,dir,x,y,{hr,tr,ct,wh,gd,sk,up,side});
 return p.out()}
function hat(p,L,dir,x,y,c){const{hr,tr,ct,wh,gd,up,side}=c,bk=ramp('#2e2a35');switch(L.hat){
 case 'topknot':p.ell(x-(side?1:0),y-8.4,2.8,2.6,hr);p.rect(x-(side?3:2),y-7,4,1,tr[3]);break;
 case 'feather':p.poly([[x-5.5,y-5],[x-3.4,y-10],[x+3.4,y-10],[x+5.5,y-5]],tr,(u)=>u<.3?3:u>.7?1:2);p.rect(x-6,y-5.6,12,1.4,gd[3]);if(!up)p.dot(side?x+3:x-1,y-9,gd[4],2,2);for(const s of side?[-1,-.4]:[-1,1]){p.cap(x+s*4,y-7,x+s*9.5,y-10.5,.9,1.5,wh);p.cap(x+s*9.5,y-10.5,x+s*12.5,y-15,1.5,.5,wh);p.line(x+s*4,y-7,x+s*11,y-12,wh[0]);p.cap(x+s*12,y-14,x+s*13,y-16,.8,.5,ramp('#8f2f2a'))}break;
 case 'gat':p.ell(x,y-4.6,12,2.7,bk,{b:-.1});p.poly([[x-5,y-5],[x-4,y-12],[x+4,y-12],[x+5,y-5]],bk,(u)=>u<.25?4:u<.5?3:1);p.rect(x-5,y-6.4,10,1,bk[0]);if(!up){p.line(x-6,y-3,x-4,y+6,bk[1]);p.line(x+6,y-3,x+4,y+6,bk[1])}break;
 case 'band':p.rect(x-7.4,y-4,15,2,tr[2]);p.rect(x-7.4,y-4,15,1,tr[4]);if(!up)p.rect(side?x+4:x-1.5,y-4.6,3,3,gd[4]);if(up||side){p.cap(x-7,y-3,x-11,y+2,1.2,.9,tr);p.cap(x-7,y-3,x-10,y-5,1.1,.7,tr)}p.ell(x-(side?2:0),y-8.4,2.5,2.4,hr);break;
 case 'helm':{const a=ramp(L.armor||'#7d8894');p.ell(x,y-2.4,8.3,7.4,a,{top:.08});p.rect(x-8,y-2.6,16,1.6,gd[3]);p.rect(x-8,y-1.2,16,.8,gd[0]);if(up||!side){p.rect(x-8.4,y-1,2.2,6,a[2]);p.rect(x+6.4,y-1,2.2,6,a[1])}else p.poly([[x-8,y-1],[x-2,y-1],[x-3,y+6],[x-8,y+7]],a,(u,v)=>u<.4?3:1);if(up)p.poly([[x-8,y-1],[x+8,y-1],[x+7,y+7],[x-7,y+7]],a,(u,v,X,Y)=>Y%3===0?0:u<.4?3:1);p.cap(x,y-9,x,y-13,1,.6,gd);p.cap(x-1,y-13,x-6,y-11,1.9,1,ramp('#c8372d'));break}
 case 'straw':{const s=ramp('#cda653');p.poly([[x,y-12],[x+12,y-1],[x+11,y+1],[x-11,y+1],[x-12,y-1]],s,(u,v,X,Y)=>((X-Y)&3)===0?(u<.5?2:0):u<.35?4:u<.65?3:1);break}
 case 'hood':p.ell(x,y-2,8.6,8,ct,{top:-.02});p.poly([[x-7,y-6],[x-(side?6:1),y-16],[x+3,y-13],[x+7,y-6]],ct,(u)=>u<.35?3:u>.7?1:2);p.rect(x-8,y-3.4,16,2,tr[3]);p.rect(x-8,y-1.8,16,.8,tr[1]);if(!up){p.ell(side?x+5:x,y-3,1.7,1.8,ramp('#ff8a3c'))}break;
 case 'gokkal':p.poly([[x,y-15],[x+7.8,y-2],[x+6,y-3.4],[x-6,y-3.4],[x-7.8,y-2]],wh,(u,v)=>u<.45?4:u<.65?3:1);p.line(x,y-14,x+1,y-4,wh[1]);if(!up)p.ell(side?x+4:x,y-5,1.6,1.6,ramp('#3c7fa6'));break;
 case 'mask':{const m=ramp('#d8553d');p.ell(x-(side?2:0),y-8.4,2.5,2.4,hr);if(up){p.rect(x-7.6,y-4,15,1.4,tr[2]);break}const X=side?x+3:x+2;p.ell(X,y-6,5.4,4.6,m);p.rect(X-3,y-7,2,1,INK);p.rect(X+1,y-7,2,1,INK);p.rect(X-3,y-8.4,2,1,wh[4]);p.rect(X+1,y-8.4,2,1,wh[4]);p.rect(X-2,y-4,4,1,wh[4]);p.dot(X,y-6,gd[4]);break}
 case 'crown':p.rect(x-6.5,y-7,13,2.6,gd[2]);p.rect(x-6.5,y-7,13,1,gd[4]);for(const i of side?[-4,0,4]:[-5,-2,1,4]){p.rect(x+i,y-12,1.4,5,gd[3]);p.dot(x+i-1,y-10,gd[3],3);p.dot(x+i,y-13,C('#3f8f7d'))}if(!up)p.dot(side?x+4:x-1,y-6,C('#c8372d'),2,2);break;
 case 'bun':p.ell(x-(side?7:0),y+(up?4:side?3:-8),3.2,2.8,hr);if(up||side)p.line(x-(side?11:6),y+(side?3:4),x-(side?4:-6),y+(side?3:4),gd[4]);else p.rect(x-5,y-8,10,1,gd[4]);break}}
const WCOL=[null,'#8fe0a4','#7fb4ff','#ffb03c'];
function weapon(p,k,dir,s,x,b){if(!k)return;const wc=WCOL[p.wr||0],st=ramp(wc||'#c9d4dc'),wd=ramp(p.wr&&k==='bow'?wc:'#7a4d2e'),gd=ramp('#e2a83c'),side=dir==='s',up=dir==='u';
 // 손 위치와 각도
 let hx=side?x:x+8.4,hy=32+b,a=side?-.9:-1.25;if(side){if(s<0){hx=x-4;hy=19;a=-2.3}else if(s>0){hx=x+11;hy=27;a=.25}}else if(s<0){hy=20;a=-1.9}else if(s>0){hx=up?x+9:x+3;hy=up?20:34;a=up?-1.6:1.3}
 const c=Math.cos(a),q=Math.sin(a),pt=(d,o=0)=>[hx+c*d-q*o,hy+q*d+c*o];
 if(k==='sword'||k==='dagger'){const n=k==='sword'?15:9,A=pt(2),B=pt(n),M=pt(n*.6,-.5);p.cap(...pt(-3),...A,.9,.9,wd);p.line(...pt(2,-2.4),...pt(2,2),gd[3],1.4);p.cap(...A,...M,1.5,1.4,st,.25);p.cap(...M,...B,1.4,.5,st,.3);if(k==='dagger'&&!side)p.cap(x-8.4,33+b,x-10,26+b,1.2,.5,st,.3)}
 else if(k==='bow'){const o=side?0:0;let bx=side?x+(s>0?12:5):x+9,by=28+b;const r=10;for(let i=-10;i<=10;i++){const t=i/10;p.dot(bx+Math.cos(t*1.35)*4.5-1,by+Math.sin(t*1.35)*r,wd[i<0?4:2],2,1.4)}const sx=s<0?-4:0;p.line(bx,by-9.6,bx+sx,by,C('#efe7d3'));p.line(bx+sx,by,bx,by+9.6,C('#efe7d3'))}
 else if(k==='staff'){const A=pt(-9),B=pt(12);p.cap(...A,...B,1,1.1,wd);p.ell(...pt(14),2.9,2.9,ramp(wc||'#ff7d33'),{b:.15});p.ell(...pt(14),1.2,1.2,ramp('#ffe58a'),{flat:4})}
 else if(k==='bell'){const B=pt(6);p.cap(...pt(-2),...B,.9,.9,gd);for(const o of[-2.4,0,2.4])p.ell(...pt(8,o),1.6,1.6,gd,{b:.2});p.cap(...pt(-2),hx-1,hy+7,.8,.6,ramp('#4aa0c8'))}
 else if(k==='spear'){p.cap(...pt(-12),...pt(15),.9,.9,wd);p.cap(...pt(15),...pt(21),1.7,.4,st,.3);p.cap(...pt(14),...pt(11,2),1.2,.6,ramp('#c8372d'))}
 else if(k==='axe'){p.cap(...pt(-5),...pt(12),1,1,wd);p.ell(...pt(10,2.6),3.4,3.6,st)}
 else if(k==='club'){p.cap(...pt(-3),...pt(13),1.2,3,wd);for(const d of[6,9,12])p.dot(...pt(d,-1),st[4])}}
const JLOOK=[{hat:'band',wp:'sword',coat:'#b5362c',trim:'#e2a83c',pants:'#4a3b46',armor:'#8f9aa5'},{hat:'feather',wp:'bow',coat:'#2f7a52',trim:'#e8cf8a',pants:'#ece4d2'},{hat:'hood',wp:'staff',coat:'#c75324',trim:'#f3c64a',pants:'#5d3030',long:1},{hat:'gokkal',wp:'bell',coat:'#f1ecdd',trim:'#3a7cb0',pants:'#d8dfe4',long:1},{hat:'mask',wp:'dagger',coat:'#6c3b86',trim:'#58b7a0',pants:'#2e2838'}];
const TCOL=[null,['#7f8fa3','#eef1f3'],['#3a5fa8','#ffd75e'],['#2a2433','#ff9a4a'],['#f4ead0','#e8483a']];
function heroLook(s){const L={...JLOOK[s.job],fem:s.fem,hair:s.hair||'#2b2230'};if(s.fem&&L.hat==='band')L.fem=1;L.wr=s.eq&&s.eq[0]?s.eq[0].r:0;if(s.tier){L.coat=s.tier>=4?TCOL[4][0]:L.coat;L.trim=TCOL[s.tier][1];if(s.job===0)L.hat='helm',L.armor=s.tier>1?'#d7a13a':'#a9b4bf';else if(s.tier>1)L.armor=s.tier>2?'#d7a13a':'#8f9aa5'}return L}
const FCOL=['#9a5b3d','#5b7f9a','#7f8f4a','#b98a3f','#8a5d86','#c9bfa5','#4f7f73','#b5655a','#6b6f8f','#d9d0b8'],TR2=['#e8d9b0','#c8473a','#3a6f8f','#e2a83c','#4f8f5a'];
function folkLook(n){const r=rng(n.look),fem=r()<.5,L={coat:pick(r,FCOL),trim:pick(r,TR2),pants:pick(r,['#ece4d2','#cfc3a6','#6b5a55']),skin:pick(r,['#f0c39a','#e4b083','#f6d2ae']),hair:pick(r,['#2b2230','#3d2c2a','#8f8a88','#241f2b']),fem,hat:fem?'bun':pick(r,['topknot','gat','straw','band']),long:fem||r()<.4};
 const K={lord:{hat:'crown',coat:'#a3302a',trim:'#e2a83c',long:1,fem:0},smith:{hat:'band',coat:'#5a4a44',trim:'#d0632e',wp:'club',fem:0,long:0},cloth:{hat:'bun',coat:'#3f7f8a',trim:'#f0b8b0',fem:1,long:1},herb:{hat:'gat',coat:'#e9e2cc',trim:'#4f8f5a',long:1,fem:0},inn:{hat:'bun',coat:'#e3b04c',trim:'#b13f33',fem:1,long:1},ride:{hat:'straw',coat:'#6d7f45',trim:'#e8d9b0',long:0,fem:0},master:{hat:'band',coat:'#e9e4d8',trim:'#2e2a35',wp:'sword',hair:'#d6d2cc',long:0,fem:0},rise:{hat:'gokkal',coat:'#7a4a92',trim:'#ffd75e',wp:'bell',long:1,fem:1},sail:{hat:'band',coat:'#2f5f8f',trim:'#f2ead4',long:0,fem:0}}[n.k];return Object.assign(L,K)}
const heroSpr=(L,k,d,f)=>spr('h'+k+d+f,()=>human(L,d,f));

/* ---------- 몬스터: 오른쪽을 본다. 56 x 48 기준, 발끝 y=43 ---------- */
function eye(p,x,y,c='#ffffff',g){p.rect(x,y,2.4,2.8,g||INK);p.dot(x+1.2,y,C(c));}
const MOB={
 beast(p,a,b,f,s){const n=s.n,big=/호랑이|백호|곰/.test(n),t=f?1.6:-1.6,y=big?29:31;const cat=/호랑이|백호/.test(n),fox=/여우/.test(n),pig=n==='멧돼지',deer=n==='사슴',rat=n==='들쥐',bear=n==='곰',lg=deer?13:big?9:9;
  // 꼬리
  if(fox){p.cap(15,y,6,y-6+t,3,5,a);p.cap(6,y-6+t,3,y-11+t,4,1.4,b)}else if(cat){p.cap(14,y-1,6,y-4,1.8,1.7,a);p.cap(6,y-4,5,y-12+t,1.7,1.5,a);p.rect(4,y-9,3,1.4,b[1]);p.ell(5,y-13+t,1.7,1.7,b)}else if(rat)p.cap(16,y+4,5,y+5+t,1,.6,ramp('#d99a90'));else if(pig||bear||deer)p.cap(14,y-2,11,y-4,1.6,1.2,deer?b:a);else p.cap(14,y-1,6,y-7+t,2.8,1.4,a);
  const leg=(x,o,d)=>{p.cap(x,y+2,x+o,42-(o>0?1:0),deer?1.8:big?3.4:2.5,deer?1.2:big?2.6:1.7,a,d);p.cap(x+o,42.4,x+o+1.4,42.4,big?2.3:1.5,big?1.8:1.2,b,d)};
  leg(18,-t,-.4);leg(33,t,-.4);
  p.cap(19,y,33,y-1,big?9.4:pig?9:deer?6.4:7,big?9.4:pig?9.6:deer?6.6:7.4,a);p.cap(20,y+4.6,33,y+4.4,big?4:3,3.4,b,-.2);
  leg(20,t,0);leg(35,-t,0);
  let hx=big?42:deer?42:41,hy=big?y-7:deer?y-14:y-5;
  if(deer){p.cap(34,y-2,41,y-12,4.6,3,a);p.cap(40,hy-3,36,hy-13,.9,.6,ramp('#e4cda0'));p.cap(37,hy-9,32,hy-13,.8,.5,ramp('#e4cda0'));p.cap(43,hy-3,45,hy-13,.9,.6,ramp('#e4cda0'));p.cap(44,hy-8,49,hy-12,.8,.5,ramp('#e4cda0'));for(let i=0;i<6;i++)p.dot(18+i*3,y-3+(i%2)*2.5,b[4],1.4,1.4)}
  if(pig)for(let i=0;i<8;i++)p.cap(18+i*2.6,y-8,16+i*2.6,y-12,1,.4,b);
  const hr=big?8:pig?7:deer?4.4:6.2;
  if(bear||rat){p.ell(hx-5,hy-6,rat?4:2.8,rat?4.2:2.8,a);p.ell(hx-5,hy-6,rat?2.4:1.5,rat?2.6:1.5,b);p.ell(hx+3,hy-7,rat?3.4:2.6,rat?4:2.6,a)}else if(cat){p.ell(hx-5,hy-7,2.8,2.8,a);p.ell(hx+4,hy-7.6,2.6,2.6,a);p.dot(hx-6,hy-8,b[1],2,2)}else{p.poly([[hx-6,hy-2],[hx-5,hy-(fox?13:10)],[hx,hy-4]],a,(u)=>u<.4?3:1);p.poly([[hx,hy-4],[hx+3,hy-(fox?13:10)],[hx+5,hy-2]],a,(u)=>u<.4?3:1);p.poly([[hx-4,hy-4],[hx-4,hy-8],[hx-2,hy-4]],b,2)}
  p.ell(hx,hy,hr,hr*.92,a,{b:.05});
  const ml=cat||bear?4.5:pig?6:deer?5:7;p.cap(hx+2,hy+2,hx+ml,hy+2.8,pig?4.2:cat?4.4:3,pig?3.8:cat?3.6:1.8,pig?a:b);p.rect(hx+ml+(pig?2.6:.8),hy+(pig?1:.8),2,pig?3.4:1.8,C(pig?'#c98a7c':'#241a22'));
  if(pig){p.cap(hx+5,hy+5,hx+8,hy,1.1,.6,ramp('#fff6dc'))}
  if(cat){const k=b;for(const X of[17,22,27,32]){p.poly([[X,y-9.4],[X+2.6,y-9.4],[X+1,y+1]],k,1)}p.rect(hx-2,hy-6,1.4,3,k[1]);p.rect(hx+1,hy-6.4,1.4,3.4,k[1]);p.rect(hx-6,hy,3,1.2,k[1]);p.rect(hx-6,hy+3,3,1.2,k[1]);p.cap(hx+5,hy+5.5,hx+5,hy+7.5,.9,.4,ramp('#fffaf0'));p.ell(hx+4,hy+2.4,3.4,2.4,ramp('#fff3dc'));p.rect(hx+6.4,hy+.4,2,1.6,C('#c65b5b'))}
  if(/늑대|들개/.test(n)){p.cap(hx+5,hy+4.4,hx+5,hy+6.2,.8,.4,ramp('#fffaf0'));p.cap(24,y-7,33,y-7,2,3,b,-.1)}
  eye(p,hx+1,hy-2.4,'#fff',/늑대|불여우/.test(n)?C('#c8302a'):0);p.rect(hx,hy-3.6,3.4,1,a[0]);
  if(n==='불여우'||n==='얼음늑대')for(let i=0;i<5;i++)p.cap(16+i*4,y-7,13+i*4,y-12-((i+f)&1)*2,1.8,.5,b)},
 frog(p,a,b,f){const h=f?1.5:0;p.cap(16,38,11,42,4,2,a,-.2);p.cap(38,38,43,42,3.6,2,a,-.2);p.ell(27,33-h,13,10+h*.4,a);p.ell(29,37-h*.5,9.6,5.6,b,{b:-.05});p.ell(24,23-h,4.2,4.4,a);p.ell(36,23-h,4.2,4.4,a);p.ell(25,23-h,2.7,2.9,ramp('#ffe9a0'));p.ell(37,23-h,2.7,2.9,ramp('#ffe9a0'));p.rect(25,22-h,1.8,3,INK);p.rect(37,22-h,1.8,3,INK);p.line(22,32-h,41,31-h,a[0],1);p.dot(18,28,a[4],2.4,2);p.dot(21,31,a[1],2,2);p.dot(15,33,a[1],2,2);p.cap(20,42,24,42,2,1.5,a);p.cap(33,42,38,42,2,1.5,a)},
 snake(p,a,b,f,s){const n=s.n,dr=/이무기|용귀/.test(n),cen=n==='독지네',N=26;const pts=[];for(let i=0;i<=N;i++){const t=i/N;pts.push([6+t*33,38-Math.sin(t*9+(f?.7:0))*3.4*(1-t*.3)-Math.max(0,t-.62)*46])}
  for(let i=0;i<N;i++){const r=1.2+Math.min(1,i/9)*(dr?4.6:3.8);if(cen)p.line(pts[i][0],pts[i][1]+2,pts[i][0]-2,pts[i][1]+7+((i+f)&1),b[2]);p.cap(...pts[i],...pts[i+1],r,r,a);if(i%3===0){p.ell(pts[i][0],pts[i][1]-r*.45,r*.5,r*.38,b)}if(dr&&i%2)p.cap(pts[i][0],pts[i][1]-r,pts[i][0]-2,pts[i][1]-r-3.4,1.2,.4,b)}
  const[x,y]=pts[N];p.ell(x+2,y-1,6.6,5.4,a,{b:.05});p.cap(x+4,y+1,x+9,y+1.5,3.6,2.4,a);p.line(x+4,y+3,x+11,y+2.4,a[0]);p.cap(x+5,y+4,x+9,y+4,1.4,1,b);eye(p,x+3,y-3.4,'#fff',C('#c02a2a'));p.rect(x+2,y-4.6,4,1,a[0]);
  if(dr){p.cap(x,y-5,x-6,y-13,1.5,.5,ramp('#f2e2b4'));p.cap(x+3,y-5,x+1,y-13,1.4,.5,ramp('#f2e2b4'));p.line(x+10,y+1,x+15,y+6+f*2,b[4]);p.line(x+9,y+2,x+12,y+9+f,b[4]);p.cap(x-3,y+1,x-8,y+3,2.2,.7,b)}else if(cen){p.line(x+6,y-4,x+13,y-9+f,b[3]);p.line(x+5,y-4,x+9,y-11-f,b[3])}else{p.line(x+11,y+2,x+15,y+2+f,C('#d8323c'));}},
 bird(p,a,b,f,s){const bat=s.n==='박쥐',fire=s.n==='불새',y=24+(f?2:0),w=f?7:-12;
  const wing=(x,d)=>{for(let i=0;i<(bat?4:6);i++)p.cap(x-i*1.4,y,x-9-i*2.6,y+w+i*(f?-1.2:2.6),2.6,bat?1.4:1.1,i%2&&fire?b:a,d-(i*.05));if(bat)p.cap(x,y,x-14,y+w,1.2,.6,b)};
  wing(30,-.4);if(!bat){for(let i=0;i<(fire?5:3);i++)p.cap(20,y+4,fire?4-i:8,y+6+i*3+(f&&i&1),2,fire?1.2:1.4,i%2?b:a)}
  p.ell(27,y+4,bat?6:9.4,bat?6:6.6,a);if(!bat)p.ell(30,y+7,6,3.4,b);wing(26,.05);p.ell(36,y-1,bat?5:5.4,5.2,a,{b:.05});
  if(bat){p.poly([[31,y-4],[32,y-11],[36,y-5]],a,2);p.poly([[36,y-5],[40,y-11],[41,y-3]],a,1);p.dot(38,y+3,C('#fff'),1,2)}else{p.poly([[40,y-3],[48,y],[40,y+2]],ramp('#f0b03c'),(u,v)=>v<.5?3:1);if(fire||s.n==='매')for(let i=0;i<3;i++)p.cap(34-i*1.6,y-5,31-i*3,y-11+i*2,1.2,.5,b);p.line(28,y+10,28,y+15,C('#d99a3a'),1.2);p.line(32,y+10,32,y+15,C('#d99a3a'),1.2)}
  eye(p,37,y-3,'#fff',bat?C('#e03a3a'):0)},
 shroom(p,a,b,f){const h=f?1:0;p.cap(21,41,24,42,2,1.8,b,-.2);p.cap(31,41,34,42,2,1.8,b,-.2);p.cap(27.5,30,27.5,38,6.6,7.4,b);p.ell(27.5,26+h,17,14,a,{top:.22});p.ell(27.5,28+h,16,3,ramp('#b99a7a'),{bot:-.1});for(const[x,y,r]of[[20,20,3.2],[31,16,3.6],[38,23,2.8],[13,25,2],[27,25,2]])p.ell(x,y+h,r,r*.8,ramp('#fff4dc'));eye(p,24,33);eye(p,31,33);p.rect(27,37,3,1.4,b[0]);p.dot(22,37,C('#eb9a8a'),2);p.dot(33,37,C('#eb9a8a'),2)},
 bug(p,a,b,f,s){const y=28+(f?2:0),mo=s.n==='얼음나비';if(mo){p.ell(20,y-8,9,f?7:10,b);p.ell(20,y+4,6.4,5.6,a);p.ell(31,y-9,8,f?6:10,b);p.ell(20,y-8,4,4,a);p.ell(31,y-9,3.4,4,a)}else{p.ell(20,y-9,10,f?3:5,ramp('#e4f4f2'),{b:.1});p.ell(28,y-10,9,f?2.6:5,ramp('#f7ffff'),{b:.1})}
  p.cap(16,y+3,28,y,mo?2.6:6,mo?2.6:6.4,a);if(!mo)for(const X of[13,18,23])p.rect(X,y-3,2,9,a[0]);if(s.n==='반딧불')p.ell(13,y+4,6,5.6,b,{b:.4});p.ell(34,y-1,5.2,5,a,{b:.1});eye(p,35,y-3);p.line(35,y-5,40,y-12,a[1]);p.line(37,y-5,45,y-9,a[1]);for(const X of[20,25,30])p.line(X,y+5,X-2+f*2,y+12,a[0])},
 spider(p,a,b,f){for(let i=0;i<4;i++){const x=20+i*5,t=((i+f)&1)*2;for(const s of[-1,1]){const kx=x+(i-1.5)*6+s*3,ky=20+t;p.cap(x,30,kx,ky,1.3,1,a,s<0?-.4:0);p.cap(kx,ky,kx+(i-1.5)*3+s*2,43,1,.5,a,s<0?-.4:0)}}p.ell(18,28,11,9.6,a);p.poly([[14,22],[20,22],[16,28],[21,33],[13,33],[18,28]],b,3);p.ell(33,31,6.4,5.8,a,{b:.1});for(const[x,y]of[[33,28],[37,28],[35,31],[31,31]])p.dot(x,y,C('#ff5a4a'),1.8,1.8);p.cap(36,35,38,39,1.1,.5,ramp('#f7efe0'));p.cap(32,36,33,39,1.1,.5,ramp('#f7efe0'))},
 ghost(p,a,b,f,s){const y=f?1.5:0,g=s.n==='처녀귀신',sh=s.n==='그림자';p.poly([[18,18+y],[37,18+y],[40,34+y],[42,42],[37,38+y],[33,44],[28,39+y],[23,44],[19,38+y],[13,42],[15,32+y]],a,(u,v,X,Y)=>u<.2?3:u>.75?0:(X+(Y>>2))%6===0?1:2);p.cap(18,22+y,9,30+y,3.4,2.6,a);p.cap(38,22+y,46,28-y,3.4,2.6,a,-.1);
  p.ell(27.5,14+y,8.6,8.6,sh?a:ramp(g?'#f4ecec':'#cdeee6'));if(!sh){p.ell(27,12+y,10,9.6,ramp(g?'#26222e':'#2c5a62'),{top:-.18});p.cap(18.4,12+y,17,30+y,3,1.6,ramp(g?'#26222e':'#2c5a62'));p.cap(36.6,12+y,38,30+y,3,1.6,ramp(g?'#26222e':'#2c5a62'),-.2)}
  const e=C(sh?'#e58cff':'#b8262e');p.rect(24,13+y,2.6,3,e);p.rect(31,13+y,2.6,3,e);p.rect(27,19+y,3.4,1.6,C(sh?'#e58cff':'#8a2430'));if(sh)for(let i=0;i<4;i++)p.cap(20+i*5,8+y,18+i*5,1+y+((i+f)&1)*2,2,.5,a)},
 totem(p,a,b,f,s){const st=s.n!=='장승',j=f?1:0;p.rect(17,8+j,21,36,a[2]);for(let y=8;y<44;y++)for(let x=17;x<38;x++){const u=(x-17)/21;p.dot(x,y+j,a[u<.14?4:u<.3?3:u>.86?0:u>.68?1:((x*5+y)%11===0?1:2)])}
  if(s.n==='석등귀'){p.poly([[8,13],[27,1],[47,13],[42,16],[13,16]],a,(u,v)=>u<.4?3:1);p.rect(20,18,15,10,b[2]);p.rect(23,19,9,8,b[4]);p.rect(11,40,33,5,a[1]);p.rect(11,40,33,1,a[3]);eye(p,24,21);eye(p,30,21)}
  else{p.poly([[13,10],[17,1],[38,1],[42,10]],ramp(st?'#4c5056':'#3a3036'),(u)=>u<.3?3:u>.7?0:2);p.rect(11,9,33,3,ramp('#3a3036')[1]);for(const x of[22,33]){p.ell(x,18+j,4,3.8,ramp('#fff6dc'),{b:.1});p.rect(x-.8,17+j,2.4,3,INK)}p.line(18,13+j,25,15+j,INK,1.6);p.line(37,13+j,30,15+j,INK,1.6);p.cap(27.5,18+j,27.5,24+j,2,3.2,a,.15);p.rect(20,28+j,15,5,C('#8a2420'));for(let i=0;i<5;i++)p.rect(20.4+i*3,28+j,2,2.4,C('#fff6dc'));p.rect(21,31+j,2,2,C('#fff6dc'));p.rect(32,31+j,2,2,C('#fff6dc'));p.rect(25,36,5,1.6,b[3]);p.rect(25,39,5,1.6,b[3])}
  p.cap(17,28,10,24-j*3,2.4,2,a);p.cap(38,28,45,24+j*3,2.4,2,a,-.3)},
 blob(p,a,b,f,s){const sn=s.n==='눈사람',h=f?1:0;if(sn){p.ell(27,34,13,10,a);p.ell(27,20+h,9.4,8.8,a,{b:.06});p.poly([[17,14+h],[27,3+h],[37,14+h]],ramp('#c23b30'),(u)=>u<.4?3:1);p.rect(16,13+h,22,2.6,C('#f3e6c8'));eye(p,24,18+h);eye(p,31,18+h);p.poly([[28,21+h],[37,23+h],[28,24+h]],ramp('#f08c3a'),3);p.cap(16,31,7,24-h*2,1.2,.8,ramp('#6b4630'));p.cap(38,31,47,25+h*2,1.2,.8,ramp('#6b4630'));p.rect(19,27,17,3,C('#3f7f8a'));return}
  p.cap(19,37,18,41,5,5,a,-.2);p.cap(36,37,37,41,5,5,a,-.3);p.cap(12,24+h,8,36,5,5.6,a);p.ell(27,26+h,15.4,14.4,a);p.cap(42,24+h,47,36-h,5,5.8,a,-.15);for(const[x,y,r]of[[20,18,4],[34,30,4.4],[22,33,3.4],[36,19,3]])p.ell(x,y+h,r,r*.7,b,{b:-.12});if(s.n==='바위거인'){p.cap(16,15,22,12,2,3,ramp('#6f9a4a'));p.line(28,12,31,20,a[0]);p.line(31,20,29,25,a[0]);p.line(18,28,23,31,a[0])}const e=C('#ffd34a');p.rect(25,22+h,4,3,a[0]);p.rect(34,22+h,4,3,a[0]);p.rect(26,22+h,2,2,e);p.rect(35,22+h,2,2,e);p.rect(28,29+h,8,2,a[0])},
 turtle(p,a,b,f,s){const t=f?1.4:-1.4,hy=s.n==='현무';p.cap(15,36,13+t,42,3.4,2.8,b,-.2);p.cap(37,36,39-t,42,3.4,2.8,b,-.2);p.cap(12,34,6,37,2,.7,b);p.cap(38,33,46,27,3.6,3,b);p.ell(47,25,5,4.6,b,{b:.08});eye(p,48,22.6);p.line(48,28,52,27.4,b[0]);p.ell(26,31,15.6,13,a,{top:.42});p.rect(11,36,30,2.4,b[1]);p.rect(11,36,30,1,b[3]);for(const[x,y]of[[26,24],[17,30],[35,30],[26,33]]){p.poly([[x-4,y],[x-2,y-3.4],[x+2,y-3.4],[x+4,y],[x+2,y+3.2],[x-2,y+3.2]],a,(u,v)=>v<.4?4:u>.6?1:3);p.line(x-4,y,x-2,y+3.4,a[0]);p.line(x-2,y+3.4,x+2,y+3.4,a[0])}
  if(hy){for(let i=0;i<16;i++){const X=12+i*1.9,Y=17-Math.sin(i*.55+f*.5)*4;p.cap(X,Y,X+2,17-Math.sin((i+1)*.55+f*.5)*4,2,2.2,ramp('#c94a3b'))}p.ell(44,14,4,3.4,ramp('#c94a3b'));p.dot(45,12,C('#ffe08a'),1.6,1.6)}},
 man(p,a,b,f,s){const q=human({coat:'#'+hexOf(a[2]),trim:'#'+hexOf(b[2]),pants:'#4a3f42',hat:{산적:'band',허수아비:'straw',도끼병:'helm',활도적:'straw',철갑병:'helm'}[s.n],wp:{산적:'club',허수아비:'spear',도끼병:'axe',활도적:'bow',철갑병:'spear'}[s.n],armor:/병/.test(s.n)?'#'+hexOf(a[3]):0,skin:s.n==='허수아비'?'#d9b766':'#d79f74'},'s',f?1:2);put(p,q,6,-7)},
 goblin(p,a,b,f,s){const three=s.n==='삼목도깨비',t=f?2:-2;p.cap(22,34,21-t,41,3.4,2.8,a,-.2);p.cap(32,34,33+t,41,3.4,2.8,a);p.cap(20-t,43,24-t,43,1.8,1.8,ramp('#4a352e'));p.cap(32+t,43,36+t,43,1.8,1.8,ramp('#4a352e'));p.cap(17,24,11,31,3,2.8,a,-.2);p.ell(27,28,9.6,8.4,a);p.ell(29,29,5.6,5,ramp('#'+hexOf(a[3])),{b:.05});p.poly([[17,31],[38,31],[40,38],[34,36],[29,39],[23,36],[16,38]],ramp('#c99a45'),(u,v,X,Y)=>(X+Y*2)%7<2?0:u<.4?3:2);
  p.cap(40,33,49,16-t,1.8,4,ramp('#7a4d2e'));for(const[x,y]of[[45,20],[48,15],[46,25],[50,20]])p.dot(x,y-t,C('#e8e2d0'),1.6,1.6);p.cap(36,24,41,31,3,2.8,a);
  p.ell(28,14,10,9.4,a,{b:.06});for(let i=0;i<6;i++)p.cap(20+i*3,8,17+i*3.4,2-(i%2)*2,2.4,.7,ramp('#2d2530'));p.cap(three?23:29,6,three?20:30,-1,2.2,.6,b);if(three)p.cap(33,6,37,-1,2.2,.6,b);
  for(const x of[25,33]){p.ell(x+1,13,2.8,2.8,ramp('#fff6c8'),{b:.2});p.rect(x+1,12,1.8,2.6,INK)}if(three){p.ell(30,7,2,2.2,ramp('#fff6c8'),{b:.2});p.dot(30,6.4,C('#c02a2a'),1.4,1.8)}p.line(22,9.6,28,11,a[0],1.4);p.line(38,9.6,32,11,a[0],1.4);p.ell(31,17,2.4,1.8,a,{b:.3});p.rect(25,19.4,11,2,C('#6e1f22'));p.cap(26,20,26,17.6,1,.5,ramp('#fffaf0'));p.cap(35,20,35,17.6,1,.5,ramp('#fffaf0'));p.poly([[18,13],[13,9],[19,17]],a,2)},
 bone(p,a,b,f,s){const t=f?2:-2,gen=s.n==='해골장수';p.cap(24,34,23-t,42,1.4,1.1,a,-.2);p.cap(30,34,31+t,42,1.4,1.1,a);p.cap(22-t,43,27-t,43,1.4,1,a);p.cap(30+t,43,35+t,43,1.4,1,a);p.poly([[20,30],[35,30],[37,37],[31,35],[27,38],[22,35],[18,37]],b,(u,v,X,Y)=>u<.4?3:1);p.cap(27.5,21,27.5,33,1.6,1.6,a);for(let i=0;i<4;i++){p.rect(21+i*.4,21.4+i*2.6,13-i*.8,1.5,a[i%2?2:3]);p.rect(21+i*.4,22.9+i*2.6,13-i*.8,1,b[0])}
  p.cap(20,22,14,30,1.4,1.2,a);if(gen){p.ell(19,21,4,3,b);p.ell(36,21,4,3,b,{b:-.2})}p.cap(35,22,41,28,1.4,1.2,a);p.cap(41,28,50,12-t,1.5,.7,ramp('#9fb0ad'));p.line(39,25,44,29,C('#c79a3a'),1.4);
  p.ell(28,12,8.4,7.8,a,{b:.06});p.rect(24,16,10,4.6,a[2]);for(let i=0;i<4;i++)p.rect(25+i*2.4,18,1,2.6,a[0]);p.rect(25,11,3,3.6,INK);p.rect(31.4,11,3,3.6,INK);p.dot(26,12,C('#ff5a3c'),1.4,1.4);p.dot(32.4,12,C('#ff5a3c'),1.4,1.4);p.rect(29.4,15,1.4,1.6,INK);p.ell(28,9.6,9.4,7,b,{top:-.12});p.rect(18,8.6,20,2,ramp('#c79a3a')[gen?3:2]);if(gen)p.cap(28,3,22,-1,1.8,.8,ramp('#c8372d'))}
};
const hexOf=c=>((1<<24)|((c&255)<<16)|(c&0xff00)|(c>>16&255)).toString(16).slice(1);
function put(p,q,ox,oy){for(let y=0;y<p.h;y++)for(let x=0;x<p.w;x++){const X=Math.floor(x/p.S)-ox,Y=Math.floor(y/p.S)-p.oy-oy;if(X>=0&&Y>=0&&X<q.w&&Y<q.h){const c=q.a[Y*q.w+X];if(c)p.a[y*p.w+x]=c}}}
const mobSpr=(si,f,boss)=>spr('m'+si+f+(boss?'B':''),()=>{const s=SP[si],S=Math.max(.72,s.z*.86)*(boss?1.75:1),p=new P(56,48,S,5);MOB[s.b](p,ramp(s.c1),ramp(s.c2),f,s);return p.out()});

/* ---------- 집, 나무, 소품 ---------- */
function roof(p,cx,y,wd,h,rp,tr,o={}){const hw=wd/2,top=o.top||.7;for(let j=0;j<h;j++){const v=j/(h-1);for(let x=Math.floor(cx-hw);x<=cx+hw;x++){const u=(x-cx)/hw,au=Math.abs(u);const lift=Math.pow(au,3.2)*h*.34*v+au*au*2;const Y=y+j-lift+2;const lim=top+(1-top)*Math.pow(v,1.5);if(au>lim)continue;const s=u/lim*(wd/5.4),fr=s-Math.floor(s);let k=fr<.22?4:fr<.45?3:fr<.72?2:0;if(u>.25)k=Math.max(0,k-1);if(j%5===4)k=Math.max(0,k-1);if(v>.93)k=fr<.5?4:1;if(v<.12)k=Math.max(0,k-1);p.set(x,Math.round(Y),rp[k])}}
 // 처마 아래 그늘과 용마루
 const rw=hw*top;for(let x=Math.floor(cx-rw)-1;x<=cx+rw+1;x++){const au=Math.abs((x-cx)/rw),Y=Math.round(y-au*au*4);p.set(x,Y-1,rp[4]);p.set(x,Y,rp[3]);p.set(x,Y+1,tr[4]);p.set(x,Y+2,rp[1]);p.set(x,Y+3,rp[0])}
 for(const s of[-1,1]){const X=cx+s*rw;p.cap(X,y-3,X+s*1.5,y-9,2.2,1.2,rp);p.cap(X+s*1.5,y-9,X-s*1.5,y-10.5,1.1,.7,rp);
  for(let j=2;j<h;j++){const v=j/(h-1),lim=top+(1-top)*Math.pow(v,1.5),X2=cx+s*hw*lim,Y=y+j-(Math.pow(lim,3.2)*h*.34*v+lim*lim*2)+1;p.set(X2,Y,rp[s<0?4:2]);p.set(X2-s,Y,rp[s<0?3:1]);p.set(X2,Y+1,rp[0])}}}
function dancheong(p,x,y,w){const g=ramp('#3f8f7d'),r=ramp('#c8473a'),b=ramp('#3a5f9f'),wh=C('#f6eed8'),yl=C('#efb93f');p.rect(x,y,w,1,g[0]);p.rect(x,y+1,w,4,g[2]);p.rect(x,y+5,w,1,r[1]);for(let i=0;i<w;i++){const k=i%8;if(k===2||k===3){p.set(x+i,y+2,wh);p.set(x+i,y+3,r[3])}if(k===6){p.set(x+i,y+1,b[3]);p.set(x+i,y+2,b[3]);p.set(x+i,y+3,yl);p.set(x+i,y+4,b[1])}}}
function lattice(p,x,y,w,h,lit){const wd=ramp('#6b3f2a'),pa=ramp(lit?'#ffd98a':'#f0e4c6');p.rect(x,y,w,h,wd[1]);p.rect(x+1,y+1,w-2,h-2,pa[3]);for(let i=x+3;i<x+w-1;i+=3)p.rect(i,y+1,1,h-2,wd[3]);for(let j=y+3;j<y+h-1;j+=4)p.rect(x+1,j,w-2,1,wd[3]);p.rect(x+1,y+1,w-2,1,pa[1]);p.rect(x+(w>>1),y,1,h,wd[0])}
// 기와집. kind: 0 살림집 1 가게 2 궁
function house(ni,kind,v){const N=NATIONS[ni],big=kind===2,W=big?172:96,H=big?138:88,p=new P(W,H),rp=ramp(N.roof),tr=ramp(N.trim),col=ramp(ni===6?'#7a4b34':'#a83a2c'),wl=ramp(ni===5?'#d9b48a':'#eadcc0'),st=ramp('#9a948a'),cx=W>>1,bw=big?132:70,x0=cx-bw/2,by=H-10,wh=big?34:26;
 // 주춧돌
 for(let i=0;i<bw+8;i++)for(let j=0;j<8;j++){const br=((i+(j>3?5:0))%11)===0||j===3;p.set(x0-4+i,by+j,st[j===0?4:br?0:i>bw*.7?1:2])}
 // 벽
 p.rect(x0,by-wh,bw,wh,wl[2]);for(let i=0;i<bw;i++)for(let j=0;j<wh;j++){const sh=j<7;if(sh||(i*7+j*13)%31===0)p.set(x0+i,by-wh+j,wl[sh?(j<4?0:1):1])}
 const nc=big?7:5;const step=(bw-4)/(nc-1);
 for(let i=0;i<nc-1;i++){const X=Math.round(x0+4+i*step),w=Math.round(step)-4;const mid=i===(nc-1>>1)||(i===(nc-2>>1));if(mid||big)lattice(p,X,by-wh+9,w,wh-9,v&1);else{lattice(p,X+2,by-wh+10,w-4,10,v&1);p.rect(X,by-5,w,1,col[1])}}
 for(let i=0;i<nc;i++){const X=Math.round(x0+i*step);for(let j=0;j<wh;j++){p.set(X,by-wh+j,col[j<7?1:4]);p.set(X+1,by-wh+j,col[j<7?1:3]);p.set(X+2,by-wh+j,col[j<7?0:2]);p.set(X+3,by-wh+j,col[0])}p.rect(X-1,by-1,6,2,st[3])}
 dancheong(p,x0-3,by-wh+1,bw+6);
 if(big){roof(p,cx,by-wh-27,W-4,33,rp,tr,{top:.76});const y2=by-wh-40;p.rect(cx-42,y2,84,13,wl[1]);for(let i=0;i<7;i++){lattice(p,cx-40+i*12,y2+3,9,10,1);p.rect(cx-42+i*13.4,y2,2,13,col[2])}dancheong(p,cx-44,y2-1,88);roof(p,cx,y2-27,126,30,rp,tr,{top:.68});p.rect(cx-10,by-wh+4,20,8,C('#2a3552'));p.rect(cx-9,by-wh+5,18,6,C('#33456e'));for(let i=0;i<3;i++)p.rect(cx-7+i*5,by-wh+6,3,4,C('#f0c65a'));for(let j=0;j<8;j++)p.rect(cx-12-j*.5,by+j,24+j,1,st[j%2?2:4])}
 else{roof(p,cx,by-wh-26,W-2,32,rp,tr);if(kind===1){const sg=ramp('#6b3f2a');p.rect(cx-14,by-wh+3,28,9,sg[0]);p.rect(cx-13,by-wh+4,26,7,sg[3]);p.rect(cx-13,by-wh+4,26,1,sg[4]);for(const s of[-1,1]){const X=cx+s*(bw/2-3);p.rect(X-3,by-wh+9,6,8,C('#c8372d'));p.rect(X-2,by-wh+9,2,8,C('#ff8a5a'));p.rect(X-2,by-wh+8,4,1,C('#e2a83c'));p.rect(X-1,by-wh+17,2,3,C('#e2a83c'))}}}
 return p.out()}
function thatch(v){const p=new P(84,70),s=ramp(['#d0a951','#bf9a4b','#c7a65e'][v%3]),wl=ramp('#c9a37a'),wd=ramp('#6b4630'),st=ramp('#9a948a');p.rect(13,38,58,24,wl[2]);for(let i=0;i<58;i++)for(let j=0;j<24;j++)if((i*11+j*17)%23===0||j<6)p.set(13+i,38+j,wl[j<5?0:1]);p.rect(11,60,62,4,st[1]);for(let i=0;i<9;i++)p.ell(14+i*7,61.5,3.6,2.4,st);lattice(p,34,42,17,19);lattice(p,18,45,11,9);for(const x of[12,31,52,69])p.rect(x,38,2.4,23,wd[2]),p.rect(x,38,1,23,wd[4]);p.cap(60,50,64,57,1,1,wd);
 for(let y=6;y<44;y++)for(let x=2;x<82;x++){const u=(x-42)/40,vv=(y-6)/36,e=Math.pow(Math.abs(u),2.4);if(vv<e*.72-.02||vv>1-.12*(1-u*u)*-1-e*.1)continue;const lim=.99+.06*Math.sin(x*1.7);if(vv>lim)continue;const n=(x*7+((y/3|0)*5))%6;let k=u<-.3?3:u>.45?1:2;if(n===0)k--;if(n===3)k++;if(vv>.92)k=(x%3)?0:2;if(y%9===0)k=Math.max(0,k-1);p.set(x,y,s[Math.max(0,Math.min(4,k))])}
 p.cap(24,8,60,8,2.6,2.6,s,.1);for(let x=22;x<62;x+=5)p.line(x,6,x+3,10,s[0]);if(v&1)for(const[x,y]of[[20,24],[26,20],[62,26]]){p.ell(x,y,4,3.4,ramp('#e9d9a0'));p.dot(x-1,y-4,C('#5a8a3c'),2)}return p.out()}
function gate(ni){const N=NATIONS[ni],p=new P(132,120),st=ramp(N.wall),rp=ramp(N.roof),tr=ramp(N.trim),cx=66;for(let y=52;y<114;y++)for(let x=6;x<126;x++){const inA=Math.abs(x-cx)<21&&y>78-Math.sqrt(Math.max(0,441-(x-cx)**2))+8;if(inA){p.set(x,y,Math.abs(x-cx)>17?st[0]:C(y<90?'#1f1820':'#33262a'));continue}const r=(y-52)/7|0,o=(r%2)*6,m=(y-52)%7===0||(x+o)%13===0;p.set(x,y,m?st[0]:(y-52)%7===1?st[4]:x>96?st[1]:((x*3+r*7)%17<3?st[3]:st[2]))}
 for(let i=0;i<9;i++){p.rect(5+i*14,45,9,8,st[3]);p.rect(5+i*14,45,9,1,st[4]);p.rect(12+i*14,46,2,7,st[1])}
 p.rect(28,30,76,16,C('#eadcc0'));for(let i=0;i<6;i++){lattice(p,30+i*12.4,32,10,13,1);p.rect(27+i*15,30,2.4,16,C('#a83a2c'))}dancheong(p,24,28,84);roof(p,cx,4,118,28,rp,tr,{top:.7});return p.out()}
const TREE={
 pine(v){const p=new P(64,78),t=ramp('#9a5638'),g=ramp(['#3f7a4a','#4c8447','#34705a'][v%3]),m=v&1?-1:1,X=x=>32+m*(x-32);p.cap(X(30),73,X(27),54,4,3.2,t);p.cap(X(27),54,X(35),38,3.2,2.6,t);p.cap(X(35),38,X(31),20,2.6,1.6,t);p.cap(X(29),52,X(15),42,2,1.2,t);p.cap(X(34),42,X(50),35,1.9,1.1,t);for(let i=0;i<7;i++)p.line(X(27)+i%3,70-i*5,X(27)+i%3+2,68-i*5,t[0]);p.cap(X(27),74,X(21),76,2,1,t);p.cap(X(32),74,X(39),76,2,1,t);
  for(const[x,y,rx,ry]of[[14,42,13,6.4],[49,34,14,6.8],[23,29,14,7],[41,20,14,7],[29,11,14,8]]){p.ell(X(x),y+3,rx*.92,ry*.7,g,{b:-.55});p.ell(X(x),y,rx,ry,g);for(let i=0;i<rx*2;i++){const a=(i*37%100)/100*6.28,r=Math.sqrt((i*61%100)/100);const qx=X(x)+Math.cos(a)*rx*r,qy=y+Math.sin(a)*ry*r*.8;p.line(qx,qy,qx+1,qy-2,g[(i%3===0)?4:(i%3===1?1:3)])}}return p.out()},
 leaf(v,cols=['#5b9a45','#6fa23f','#4a8a55']){const p=new P(56,66),t=ramp('#7a5338'),g=ramp(cols[v%cols.length]);p.cap(28,62,28,38,3.6,2.6,t);p.cap(28,44,18,34,1.6,1,t);p.cap(28,42,38,32,1.6,1,t);p.cap(26,62,21,64,1.8,.9,t);p.cap(30,62,36,64,1.8,.9,t);for(const[x,y,r]of[[16,33,11],[40,32,11.4],[28,37,11],[20,20,12],[37,19,12],[28,12,11]])p.ell(x,y,r,r*.86,g,{b:-.05});for(let i=0;i<110;i++){const x=6+(i*47%45),y=4+(i*29%42);const c=p.a[(y|0)*p.w+(x|0)];if(!c)continue;const k=g.indexOf(c);if(k<0)continue;p.set(x,y,g[Math.min(4,k+1)]);p.set(x+1,y,g[Math.min(4,k+1)]);p.set(x+1,y+1,g[Math.max(0,k-1)]);p.set(x+2,y+1,g[Math.max(0,k-1)])}return p.out()},
 plum(v){return TREE.leaf(v,['#e79bb0','#f0b3bd','#e88a9c'])},maple(v){return TREE.leaf(v,['#d8622f','#c8432f','#e29a35'])},
 snowy(v){const p=TREE.pine(v),w=ramp('#eef5f6');for(let x=0;x<p.w;x++){let up=0;for(let y=1;y<p.h-16;y++){const i=y*p.w+x;if(p.a[i]&&!p.a[i-p.w]&&up<4){for(let k=1;k<4;k++)if(p.a[i+k*p.w])p.a[i+k*p.w]=w[k===3?2:4];up++}}}return p},
 bamboo(v){const p=new P(40,74),g=ramp('#6fa44a');for(let i=0;i<5;i++){const x=7+i*6.4+(v+i)%3,l=(i*7+v*3)%14;p.cap(x,71,x+(i-2),6+l,1.5,1.1,g,i%2?-.2:.1);for(let y=66;y>10+l;y-=9)p.rect(x-1+(i-2)*(71-y)/65,y,3,1,g[0]);for(let k=0;k<5;k++){const y=10+l+k*8,s=k%2?1:-1;p.cap(x+(i-2)*.8,y,x+s*8,y+4,1.5,.4,g,.1)}}return p.out()},
 dead(v){const p=new P(50,60),t=ramp('#6a5c58');p.cap(25,57,24,34,3.6,2.4,t);p.cap(24,34,30,12,2.4,.7,t);p.cap(24,38,10,24,1.8,.6,t);p.cap(14,28,8,16,1,.5,t);p.cap(27,26,42,16,1.6,.5,t);p.cap(36,20,40,8,1,.4,t);return p.out()}};
const petSpr=(i,f)=>spr('pet'+i+f,()=>{const q=PETS[i],p=new P(56,48,q[5],5);MOB[q[2]](p,ramp(q[3]),ramp(q[4]),f,{n:q[8]});return p.out()});
const ambSpr=(k,f)=>spr('amb'+k+f,()=>{if(k==='dog'||k==='dog2'){const p=new P(56,48,.6,5);MOB.beast(p,ramp(k==='dog'?'#d8a565':'#6b5a52'),ramp('#fff1d6'),f,{n:'들개'});return p.out()}
 const p=new P(24,24),a=ramp(k==='hen'?'#f4ead6':'#a8592e'),r=ramp('#d8392e');p.cap(7,12,3,6,3,1.6,a);p.cap(5,11,2,8,2,1,ramp(k==='hen'?'#d8c7a4':'#2f5a4a'));p.ell(11,14,6.4,5.2,a);p.ell(10,14,4,2.8,a,{b:-.25});p.cap(15,12,17,7,2.6,2.2,a);p.ell(17.4,6.4,2.8,2.6,a,{b:.1});p.cap(16,3.6,18.6,3.4,1.2,1.2,r);p.ell(19,9.4,1,1.5,r);p.poly([[19.6,5.4],[23,7],[19.6,8]],ramp('#f0b03c'),3);p.dot(18,5.6,INK,1,1.4);const l=C('#d9912f');p.line(9+f*2,18,9+f*2,22,l);p.line(13-f*2,18,13-f*2,22,l);p.dot(9+f*2,22,l,2);p.dot(13-f*2,22,l,2);return p.out()});
const PROP={
 garden(v){const p=new P(74,44),e=ramp('#8a6142'),g=ramp(['#5f9a45','#79a83f','#4f8a5a'][v%3]);for(let j=0;j<4;j++){p.poly([[2,4+j*10],[72,4+j*10],[72,12+j*10],[2,12+j*10]],e,(u,q,x)=>q<.3?3:q>.75?0:(x*7%11<2?1:2));for(let i=0;i<8;i++){const x=7+i*8.6,y=6+j*10;p.cap(x,y+1,x-3,y-3,1.5,.7,g);p.cap(x,y+1,x+3,y-3,1.5,.7,g,-.1);p.cap(x,y+1,x,y-4,1.3,.7,g,.2);if(v%3===1)p.ell(x,y+1,1.8,1.6,ramp('#e8823c'));else if(v%3===2&&i%2)p.ell(x+1,y,1.6,1.6,ramp('#c8372d'))}}return p.out()},
 flag(v){const N=NATIONS[v],p=new P(30,62),c=ramp(N.roof==='#dfe3e0'?'#5a7d99':N.roof),t=ramp(N.trim);p.cap(6,5,6,59,1.2,1.4,ramp('#7a5338'));p.ell(6,4,2.2,2.2,ramp('#e2a83c'));p.poly([[8,8],[27,10],[25,20],[28,31],[24,38],[8,40]],c,(u,q)=>{const w=Math.sin(u*7+q*2);return w>.4?3:w<-.5?1:2});p.ell(17,23,5.4,5.4,t);p.ell(17,23,2.8,2.8,c);for(let i=0;i<5;i++)p.cap(9+i*4,39-(i>3?2:0),9+i*4,43-(i>3?2:0),1.2,.4,t);return p.out()},
 hay(){const p=new P(40,44),s=ramp('#d9b45a');p.poly([[20,2],[34,20],[36,40],[4,40],[6,20]],s,(u,q,x,y)=>(x*5+(y>>1))%7===0?0:u<.3?4:u<.6?3:1);p.rect(7,20,26,2,ramp('#8a5a34')[2]);p.cap(20,1,20,5,1.4,2.4,s);return p.out()},
 rock(v){const p=new P(36,28),s=ramp(['#8d8c88','#9a9184','#7d8590'][v%3]);p.ell(16,18,13,9,s);p.ell(24,20,9,6.6,s,{b:-.15});p.poly([[8,14],[14,8],[22,9],[18,14]],s,4);p.line(20,11,17,19,s[0]);p.line(17,19,20,24,s[1]);p.cap(6,24,12,25,2,1.6,ramp('#6f9a4a'));return p.out()},
 pots(){const p=new P(42,30),j=ramp('#7a4a34');for(const[x,y,r]of[[11,17,7],[24,13,8.6],[34,20,6]]){p.ell(x,y,r,r*1.02,j);p.rect(x-r*.62,y-r-1.6,r*1.24,2.4,j[1]);p.ell(x,y-r-2,r*.72,1.9,j,{b:.15});p.rect(x-r*.8,y-1,r*1.5,1,j[1])}return p.out()},
 lamp(){const p=new P(26,50),s=ramp('#a5a096');p.rect(6,44,14,4,s[2]);p.rect(6,44,14,1,s[4]);p.cap(13,28,13,44,2.6,2.8,s);p.rect(5,26,16,3,s[3]);p.rect(7,16,12,10,s[1]);p.rect(9,18,8,7,C('#ffcf5a'));p.rect(11,19,4,5,C('#fff2b8'));p.poly([[2,16],[13,7],[24,16],[21,18],[5,18]],s,(u)=>u<.4?4:u>.65?1:2);p.ell(13,6,2.2,2.6,s);return p.out()},
 pagoda(){const p=new P(50,84),s=ramp('#b0a898');p.rect(6,74,38,6,s[2]);p.rect(6,74,38,1,s[4]);for(let i=0;i<4;i++){const w=30-i*5,y=58-i*17;p.rect(25-w/2+3,y+2,w-6,14,s[2]);p.rect(25-w/2+3,y+2,3,14,s[3]);p.rect(25+w/2-6,y+2,3,14,s[0]);p.rect(23,y+6,5,8,s[1]);p.poly([[25-w/2-6,y+1],[25-w/2+2,y-5],[25+w/2-2,y-5],[25+w/2+6,y+1],[25+w/2+3,y+4],[25-w/2-3,y+4]],s,(u,v)=>v<.3?4:v>.8?0:u>.6?1:3)}p.cap(25,1,25,6,1.4,2,ramp('#e2a83c'));return p.out()},
 well(){const p=new P(44,48),s=ramp('#9b958b'),wd=ramp('#7a5338');p.ell(22,36,17,9,s);p.ell(22,33,13,6,ramp('#2a4a5c'),{b:-.2});p.rect(5,12,3,26,wd[3]);p.rect(36,12,3,26,wd[1]);p.poly([[0,14],[22,2],[44,14],[42,16],[2,16]],ramp('#c9a350'),(u)=>u<.4?4:u>.6?1:2);p.line(22,16,22,28,wd[3]);p.rect(19,26,7,6,wd[2]);p.rect(19,26,7,1,wd[4]);return p.out()},
 stall(v){const p=new P(66,54),c=ramp(['#c8473a','#2f6f8f','#d99a35'][v%3]),wh=ramp('#f6eed8'),wd=ramp('#7a5338');p.rect(6,14,3,36,wd[3]);p.rect(57,14,3,36,wd[1]);p.rect(7,32,52,8,wd[3]);p.rect(7,32,52,1,wd[4]);p.rect(7,40,52,9,wd[1]);for(let i=0;i<6;i++)p.ell(13+i*8,31,3.4,3,ramp(['#d8553d','#e8b03c','#8fb04a','#b06a9a'][(i+v)%4]));for(let x=1;x<65;x++){const k=((x/8)|0)%2,r=k?wh:c;for(let y=4;y<19+((x%8>1&&x%8<6)?3:1);y++)p.set(x,y+(x<4||x>61?1:0),r[y<6?4:y>16?1:x>44?1:3])}return p.out()},
 totem(){const s=SP[15],p=new P(56,48,.95);MOB.totem(p,ramp(s.c1),ramp(s.c2),0,s);return p.out()},
 cave(v,c='#5a5048'){const p=new P(96,82),s=ramp('#7f7a72'),d=ramp(c);p.ell(48,48,46,34,s);p.ell(22,58,20,20,s,{b:-.05});p.ell(76,58,19,21,s,{b:-.2});p.ell(36,26,18,16,s,{b:.08});p.ell(62,28,17,15,s);for(let i=0;i<46;i++){const x=8+(i*53%80),y=12+(i*31%60),q=p.a[y*p.w+x],k=s.indexOf(q);if(k>0){p.line(x,y,x+3,y+2+i%3,s[k-1]);p.set(x+1,y-1,s[Math.min(4,k+1)])}}p.ell(48,60,18,20,d,{flat:0});p.ell(48,63,15,18,ramp('#17121a'),{flat:0});p.rect(28,72,40,10,0);p.rect(33,72,31,6,C('#17121a'));for(const x of[27,66]){p.rect(x,40,4,36,ramp('#6b4630')[2]);p.rect(x,40,1,36,ramp('#6b4630')[4])}p.rect(23,38,50,4,ramp('#6b4630')[3]);p.rect(23,41,50,1,ramp('#6b4630')[0]);for(const[x,y]of[[26,16],[58,13],[78,38],[14,42]])p.cap(x,y,x+7,y+1,2.6,2,ramp('#6f9a4a'));p.ell(23,52,3,3.6,ramp('#ff9a3c'),{b:.4});p.ell(74,52,3,3.6,ramp('#ff9a3c'),{b:.4});return p.out()},
 stairs(v){const p=new P(40,34),s=ramp('#a79d8c');for(let i=0;i<6;i++){p.rect(4+(v?i*2:0),4+i*5,32-(v?i*4:0),5,s[Math.max(0,v?3-(i>>1):i>>1)]);p.rect(4+(v?i*2:0),4+i*5,32-(v?i*4:0),1,s[Math.max(0,v?4-(i>>1):(i>>1)+1)])}return p.out()},
 chest(o){const p=new P(32,28),wd=ramp('#8a4b2c'),g=ramp('#e2a83c');p.rect(4,12,24,12,wd[2]);p.rect(4,12,24,1,wd[0]);if(o){p.rect(4,2,24,8,wd[1]);p.rect(6,8,20,5,C('#ffe58a'))}else{p.ell(16,12,12,8,wd,{top:0});p.rect(14,10,4,6,g[3])}for(const x of[4,26])p.rect(x,12,2,12,g[2]);p.rect(4,22,24,2,g[1]);return p.out()},
 pillar(v,c){const p=new P(24,52),s=ramp(c);p.rect(3,44,18,6,s[2]);p.rect(3,44,18,1,s[4]);p.rect(6,8,12,36,s[2]);for(let y=8;y<44;y++)for(let x=6;x<18;x++){const u=(x-6)/12;p.set(x,y,s[u<.2?4:u<.4?3:u>.8?0:u>.6?1:2])}p.rect(3,4,18,5,s[3]);p.rect(3,4,18,1,s[4]);p.line(9,18,12,26,s[0]);return p.out()},
 crystal(v,c){const p=new P(28,34),s=ramp(c);for(const[x,h,w]of[[13,26,5],[7,15,3.6],[20,17,4]])p.poly([[x-w,31],[x-w,31-h*.7],[x,31-h],[x+w,31-h*.7],[x+w,31]],s,(u)=>u<.35?4:u<.55?3:1);return p.out()},
 dock(){const p=new P(72,60),wd=ramp('#94683f');for(let i=0;i<9;i++){p.rect(8,4+i*6,56,5,wd[i%3===0?3:2]);p.rect(8,4+i*6,56,1,wd[4]);p.rect(8,9+i*6,56,1,wd[0])}for(const[x,y]of[[5,0],[61,0],[5,46],[61,46]]){p.rect(x,y,5,12,wd[1]);p.rect(x,y,5,2,wd[4])}return p.out()}
};
function boat(dir,f,foe){const p=new P(76,76),wd=ramp(foe?'#4a3a40':'#94603a'),sl=ramp(foe?'#7a2a30':'#f2e6c8'),tr=ramp(foe?'#1f1a22':'#c8473a');
 if(dir==='s'){p.poly([[6,50],[70,48],[64,62],[56,67],[20,67],[11,61]],wd,(u,v,X,Y)=>Y%4===0?0:v<.2?4:u>.7?1:2);p.rect(8,49,60,2,tr[3]);p.cap(38,50,38,10,1.6,1.2,ramp('#6b4630'));for(let y=0;y<34;y++){const w=24+Math.sin(y/34*3.1)*5;for(let x=0;x<w;x++)p.set(26+x+(f?1:0),12+y,sl[y%8===0?0:x<5?4:x>w-6?1:3])}p.rect(36,22,8,8,tr[2]);p.cap(66,49,73,41,2.4,1.2,wd);p.rect(13,41,14,9,wd[3]);p.rect(12,39,16,3,tr[2])}
 else{p.poly([[22,40],[54,40],[57,56],[48,70],[38,73],[28,70],[19,56]],wd,(u,v,X,Y)=>X%5===0?0:u<.3?3:u>.7?1:2);p.rect(21,42,34,2,tr[3]);p.cap(38,46,38,8,1.6,1.2,ramp('#6b4630'));for(let y=0;y<34;y++){const w=34+Math.sin(y/34*3.1)*4;for(let x=0;x<w;x++)p.set(38-w/2+x,10+y+(f&&y>28?1:0),sl[y%8===0?0:x<6?4:x>w-8?1:3])}p.ell(38,26,5,5,tr)}return p.out()}

/* ---------- 땅: 픽셀마다 흔들린 자리를 읽어 자연스러운 경계를 만든다 ---------- */
const TS=24,CH=10;
const h2=(x,y,s=0)=>{let h=Math.imul(x,374761393)+Math.imul(y,668265263)+Math.imul(s,982451653)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
function vn(x,y,s){const X=Math.floor(x),Y=Math.floor(y),u=x-X,v=y-Y,a=u*u*(3-2*u),b=v*v*(3-2*v);return(h2(X,Y,s)*(1-a)+h2(X+1,Y,s)*a)*(1-b)+(h2(X,Y+1,s)*(1-a)+h2(X+1,Y+1,s)*a)*b}
// 코드: 0 풀 1 길 2 물 3 벽 4 막힌풀 5 바닥 6 돌길
function paintChunk(m,cx,cy){const n=CH*TS,p=new P(n,n),g=soft(m.pal.g),pa=soft(m.pal.p),wt=soft(m.pal.w||'#4b8ea6'),wl=ramp(m.pal.wall),fl=soft(m.pal.f||m.pal.p),sd=ramp('#d9c48f'),G=m.g,W=m.w,H=m.h,at=(x,y)=>x<0||y<0||x>=W||y>=H?(m.k==='sea'?2:3):G[y*W+x];
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const X=x+cx*n,Y=y+cy*n,tx=X/TS|0,ty=Y/TS|0;if(tx>=W||ty>=H)continue;const raw=at(tx,ty),r=h2(X,Y,m.seed);
  if(raw===3){const lx=X%TS,ly=Y%TS,below=at(tx,ty+1);let c;
   if(below!==3){ // 앞면
    const by=ly,row=by/6|0,bx=(X+(row%2)*6)%12;c=by<4?wl[by===0?4:3]:by%6===4?wl[0]:bx===0?wl[0]:by%6===5?wl[3]:h2(X/12|0,row+ty*4,3)<.25?wl[1]:wl[2];if(by>20)c=wl[0];if(at(tx-1,ty)!==3&&lx<1)c=wl[4];if(at(tx+1,ty)!==3&&lx>22)c=wl[0];if(m.moss&&h2(X/3|0,Y/3|0,9)<.12)c=ramp('#5d7f45')[2]}
   else{const e=at(tx,ty-1)!==3&&ly<3||at(tx-1,ty)!==3&&lx<3,e2=at(tx+1,ty)!==3&&lx>20;const q=vn(X/7,Y/7,5);if(m.k==='dun'){c=q>.62?wl[1]:wl[0];if(r<.04)c=wl[1];if(e)c=wl[3];else if(e2)c=wl[0]}else{const j=(X%12===0&&(Y/12|0)%2)||((X+6)%12===0&&!((Y/12|0)%2))||Y%12===0;c=e?wl[4]:e2?wl[1]:j?wl[1]:q>.6?wl[3]:wl[2]}}
   p.a[y*n+x]=c;continue}
  const wx=(vn(X/9,Y/9,1)-.5)*17,wy=(vn(X/9,Y/9,2)-.5)*17;let c=at(Math.floor((X+wx)/TS),Math.floor((Y+wy)/TS));if(c===3)c=raw;
  const q=vn(X/22,Y/22,3)*.6+vn(X/6,Y/6,4)*.4;let k;
  if(c===2){const a2=at(Math.floor((X+wx)/TS),Math.floor((Y+wy-5)/TS)),near=[[6,0],[-6,0],[0,6],[0,-7]].some(([a,b])=>{const t=at(Math.floor((X+wx+a)/TS),Math.floor((Y+wy+b)/TS));return t!==2&&t!==3});
   k=near?(a2!==2&&a2!==3?wt[0]:r<.5?wt[4]:wt[3]):q>.6?wt[3]:q<.36?wt[1]:wt[2];if(!near&&Y%5===0&&vn(X/8,Y,7)>.72)k=wt[4]}
  else if(c===1){const e=[[4,0],[-4,0],[0,-4]].some(([a,b])=>{const t=at(Math.floor((X+wx+a)/TS),Math.floor((Y+wy+b)/TS));return t===0||t===4});k=e?pa[r<.3?0:1]:q>.6?pa[3]:q<.38?pa[1]:pa[2];if(!e){if(r<.018)k=pa[0];else if(r>.982)k=pa[4]}}
  else if(c===6){const rw=Y/8|0,bx=(X+(rw%2)*7);const j=Y%8===0||bx%14===0,t=h2(bx/14|0,rw,8);k=j?ramp('#8f887c')[0]:Y%8===1||bx%14===1?ramp('#b3aa99')[3]:ramp(t<.3?'#a39b8c':t<.6?'#b3aa99':'#aba08f')[r<.05?1:2]}
  else if(c===5){const lx=X%TS,ly=Y%TS;if(m.floor){const big=h2(tx,ty,6);const j=lx===0||ly===0;k=j?fl[0]:lx===1||ly===1?fl[3]:big<.25?fl[1]:fl[2];if(big<.12&&Math.abs(lx-ly)<1&&lx>5)k=fl[0];if(r<.03)k=fl[1]}else{k=q>.62?fl[3]:q<.4?fl[1]:fl[2];if(r<.02)k=fl[0];else if(r>.985)k=fl[4]}
   if(at(tx,ty-1)===3&&ly<9)k=ly<5?fl[0]:(X+Y)&1?fl[0]:k;}
  else{k=q>.62?g[3]:q<.36?g[1]:g[2];if((X+Y)&1&&q>.57&&q<.62)k=g[3];if((X+Y)&1&&q>.36&&q<.41)k=g[1];if(m.k==='sea'){const s=[[9,0],[-9,0],[0,9],[0,-9]].some(([a,b])=>at(Math.floor((X+wx+a)/TS),Math.floor((Y+wy+b)/TS))===2);if(s)k=sd[r<.1?1:3]}}
  if(raw!==3&&m.k!=='sea'&&at(tx,ty-1)===3&&Y%TS<6&&c!==5)k=ramp('#'+hexOf(k))[1];
  p.a[y*n+x]=k}
 // 풀잎, 꽃, 돌멩이
 for(let ty=0;ty<CH;ty++)for(let tx=0;tx<CH;tx++){const X=tx+cx*CH,Y=ty+cy*CH,c=at(X,Y);if(X>=W||Y>=H||(c!==0&&c!==4)||m.k==='sea'&&0)continue;for(let i=0;i<4;i++){const a=h2(X,Y,20+i),b=h2(X,Y,40+i),x=tx*TS+a*20|0,y=ty*TS+4+b*17|0,t=h2(X,Y,60+i);if(t<.42){p.line(x,y,x-1,y-3,g[1]);p.line(x+1,y,x+1,y-4,g[3]);p.line(x+2,y,x+4,y-3,g[0]);p.set(x+1,y-5,g[4])}else if(t<.5&&!m.dry){const f=ramp(['#f2efe4','#f0c43f','#e08a9c','#8f9fe0'][(a*40|0)%4]);p.set(x,y+1,g[0]);p.set(x,y,f[2]);p.set(x-1,y-1,f[4]);p.set(x+1,y-1,f[2]);p.set(x,y-2,f[4]);p.set(x,y-1,C('#e2a83c'))}else if(t<.55){p.ell(x+2,y,2.4,1.8,ramp('#a8a294'))}}}
 return p.cv()}

/* ---------- 아이콘 24 x 24 ---------- */
const icon=(k,f)=>{const c=spr('i'+k,()=>{const p=new P(24,24);f(p);return p.out()});return c.url||(c.url=c.toDataURL())};
const SKC=[['#ff7a4a','#ffd75e'],['#6fd08a','#f4efb0'],['#ff8a2e','#8fdcff'],['#7fc8f0','#ffffff'],['#c87ae8','#7ff0c8']];
const skIcon=(j,i)=>icon('s'+j+'_'+i,p=>{const s=JOBS[j].s[i],k=s[2],o=s[6],a=ramp(SKC[j][i%2]),b=ramp(SKC[j][1-i%2]);
 if(k==='arc'){const n=Math.min(3,o.h||1);for(let q=0;q<n;q++)for(let t=0;t<30;t++){const g=-2.2+t*.09,r=9-q*2.6;p.ell(9+Math.cos(g)*r,14+Math.sin(g)*r,.8+Math.sin(t/30*3.14)*1.5,1.6,q%2?b:a,{b:.2})}}
 else if(k==='nova'){for(let t=0;t<40;t++){const g=t*.157;p.ell(12+Math.cos(g)*8,12+Math.sin(g)*8,1.7,1.7,t%5?a:b)}p.ell(12,12,3,3,b,{b:.3})}
 else if(k==='bolt'){const n=Math.min(3,o.n||1);for(let q=0;q<n;q++){const y=12+(q-(n-1)/2)*6;p.cap(3,y+3,17,y-2,.8,1.7,a);p.ell(18,y-2.4,2.6,2.4,b,{b:.3})}}
 else if(k==='drop'){for(const[x,y]of o.h?[[6,8],[13,5],[18,10]]:[[13,8]]){p.cap(x+4,y-6,x,y+4,.6,2,a);p.ell(x-1,y+5,o.h?2.4:4.6,o.h?2.4:4.6,b,{b:.2})}p.ell(12,20,9,2,a,{flat:1})}
 else if(k==='dash'){for(let q=0;q<3;q++)p.cap(3+q*2,7+q*5,15+q,7+q*5,.4,1.2,a);p.poly([[14,4],[22,12],[14,20],[17,12]],b,3)}
 else if(k==='chain'){const z=[[3,5],[10,10],[7,13],[15,15],[12,18],[21,21]];for(let q=0;q<5;q++)p.cap(...z[q],...z[q+1],1.3,1.3,q%2?a:b,.2)}
 else if(k==='heal'){p.ell(8.5,9,4.6,4.6,ramp('#ef6a72'));p.ell(15.5,9,4.6,4.6,ramp('#ef6a72'));p.poly([[4.4,11],[19.6,11],[12,20.6]],ramp('#ef6a72'),(u)=>u<.5?2:1);p.dot(7,7,C('#ffffff'),2,2)}
 else{p.poly([[12,3],[20,11],[15,11],[15,20],[9,20],[9,11],[4,11]],a,(u)=>u<.4?4:u<.7?3:1);p.rect(9,16,6,1,b[4])}});
const itIcon=it=>icon('t'+it.s+it.r+(it.j)+Math.min(4,it.l/26|0),p=>{const m=ramp(['#b7bcc0','#7fc894','#6fa8e8','#ffb03c'][it.r]),wd=ramp('#7a4d2e'),g=ramp('#e2a83c');
 if(it.s===0){if(it.j===1){for(let t=-10;t<=10;t++)p.dot(8+Math.cos(t*.13)*9,12+t,m[t<0?4:2],2,1);p.line(10,3,10,21,C('#efe7d3'))}else if(it.j===2){p.cap(5,21,15,8,1.2,1.2,wd);p.ell(17,6,4,4,m,{b:.2})}else if(it.j===3){p.cap(5,20,13,11,1,1,g);p.ell(13,7,3,3,m);p.ell(18,11,3,3,m);p.ell(17,5,2.6,2.6,g)}else{p.cap(4,20,7,17,1.3,1.3,wd);p.line(5,14,10,19,g[3],1.6);p.cap(8,16,it.j===4?16:20,it.j===4?7:3,2,.8,m,.2)}}
 else if(it.s===1){p.poly([[6,4],[10,4],[12,8],[14,4],[18,4],[23,11],[19,13],[18,21],[6,21],[5,13],[1,11]],m,(u,v)=>u<.35?3:u>.75?1:2);p.line(10,4,13,12,C('#fff6e2'));p.rect(5,14,14,2,g[3])}
 else{p.ell(12,13,8,8,m);p.ell(12,13,4.6,4.6,ramp('#1c1520'),{flat:0});p.ell(12,4.6,3,3,g,{b:.2})}});
const potIcon=k=>icon('p'+k,p=>{const c=ramp(k?'#4a86d8':'#d8443c');p.ell(12,15,7.4,7,c);p.rect(9,4,6,6,ramp('#efe4c8')[2]);p.rect(8,3,8,2,ramp('#a83a2c')[2]);p.dot(8,11,C('#fff'),2,3)});

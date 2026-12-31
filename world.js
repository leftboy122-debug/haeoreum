// 해오름 다섯나라 — 지도 만들기 (성, 들, 던전, 바다, 시련)
const T=TS,WALK=c=>c!==2&&c!==3;
function newMap(k,w,h,seed,pal,fill){return{k,w,h,seed,pal,g:new Uint8Array(w*h).fill(fill),b:new Uint8Array(w*h),objs:[],npcs:[],exits:[],spawn:[],chunks:new Map()}}
const G_=(m,x,y)=>x<0||y<0||x>=m.w||y>=m.h?3:m.g[y*m.w+x];
const fillR=(m,x,y,w,h,c)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<m.w&&j<m.h)m.g[j*m.w+i]=c};
const blockR=(m,x,y,w,h,v=1)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(i>=0&&j>=0&&i<m.w&&j<m.h)m.b[j*m.w+i]=v};
const pass=(m,x,y)=>{if(x<0||y<0||x>=m.w||y>=m.h)return false;const i=y*m.w+x;if(m.b[i])return false;return m.k==='sea'?m.g[i]===2:WALK(m.g[i])};
// 그림을 바닥 가운데(px)에 세운다
const obj=(m,key,f,x,y,o={})=>{m.objs.push({key,f,x,y,...o})};
const treeSet=[['pine','pine','maple'],['snowy','snowy','dead'],['leaf','bamboo','pine'],['pine','plum','leaf'],['leaf','bamboo','plum'],['bamboo','leaf','maple'],['maple','plum','pine']];
function tree(m,r,ni,tx,ty){const k=pick(r,treeSet[ni]),v=r()*3|0;m.b[ty*m.w+tx]=1;obj(m,'T'+k+v,()=>TREE[k](v),tx*T+12+(r()*8-4|0),ty*T+20,{sh:14})}
const wp=c=>{const N=NATIONS[CASTLES[c].ni];return{g:N.g,p:N.p,wall:N.wall}};

function makeTown(c){const C_=CASTLES[c],ni=C_.ni,r=rng(c*5501+3),W=48,H=50,m=newMap('town',W,H,c+11,wp(c),0);m.c=c;m.name=C_.name;m.safe=1;const cx=24;
 fillR(m,5,12,38,31,1);fillR(m,0,0,W,3,3);fillR(m,0,0,2,H,3);fillR(m,W-2,0,2,H,3);fillR(m,0,H-3,W,3,3);
 fillR(m,cx-2,13,4,H-13,6);fillR(m,6,24,36,3,6);fillR(m,cx-6,12,12,4,6);
 // 정문
 obj(m,'gate'+ni,()=>gate(ni),cx*T,H*T-2,{sh:0});fillR(m,cx-3,H-5,6,5,6);blockR(m,cx-3,H-4,2,4);blockR(m,cx+1,H-4,2,4);m.exits.push({x:cx-1,y:H-2,w:2,h:2,to:{k:'field',c},label:'성문 밖'});m.spawn=[cx*T,(H-6)*T];
 // 궁
 obj(m,'pal'+ni,()=>house(ni,2,0),cx*T,11*T+10,{sh:0});blockR(m,cx-3,6,7,6);
 const folk=townFolk(c),slots=[],V=[[7,15,[21,32,41],[21,32,41]],[7,15,[20,31,41],[22,34,43]],[8,16,[21,33,42],[21,31,42]],[7,14,[22,31,40],[19,33,42]]][c%4];for(let i=0;i<3;i++)for(const[a,ys]of[[V[0],V[2]],[V[1],V[3]]])for(const s of[-1,1])slots.push([cx+a*s,ys[i]]);
 if(C_.port){fillR(m,39,5,9,H-8,2);blockR(m,39,5,1,1,0);obj(m,'dock',()=>PROP.dock(),39*T+12,28*T,{flat:1});m.g.fill(1,24*W+36,24*W+41);fillR(m,38,25,3,3,1);obj(m,'boat0',()=>boat('s',0),44*T,28*T,{sh:0});for(let i=slots.length;i--;)if(slots[i][0]>36)slots.splice(i,1)}
 const shops=folk.filter(f=>f.k!=='lord'&&f.k!=='folk'&&f.k!=='sail');
 slots.forEach(([x,y],i)=>{const f=shops[i],v=r()*4|0;if(f){obj(m,'H'+ni+(v&1),()=>house(ni,1,v),x*T,y*T+8,{sh:0});f.x=x*T+(i%2?-30:30);f.y=(y+1)*T+10}else if(r()<.55)obj(m,'TH'+v,()=>thatch(v),x*T,y*T+4,{sh:0});else obj(m,'h'+ni+(v&1),()=>house(ni,0,v),x*T,y*T+8,{sh:0});blockR(m,x-2,y-2,4,2)});
 const L=folk[0];L.x=cx*T+34;L.y=13*T+8;const sail=folk.find(f=>f.k==='sail');if(sail){sail.x=37*T;sail.y=26*T}
 const fp=[[cx-5,28],[cx+5,29],[cx-11,27],[cx+11,23],[cx+4,37]];folk.filter(f=>f.k==='folk').forEach((f,i)=>{f.x=fp[i][0]*T+12;f.y=fp[i][1]*T+12});m.npcs=folk;
 const pr=(k,x,y,v)=>{m.b[y*W+x]=1;obj(m,k+(v||0),()=>PROP[k](v||0),x*T+12,y*T+20,{sh:12})};
 pr('well',cx-5,24);pr('pagoda',cx+9,16);pr('stall',cx-11,36,c%3);pr('stall',cx+11,35,(c+1)%3);blockR(m,cx-12,36,3,1);blockR(m,cx+10,35,3,1);for(const y of[18,30,38])for(const x of[cx-3,cx+2])pr('lamp',x,y);pr('totem',cx-4,H-7);pr('totem',cx+3,H-7);for(const[x,y]of[[cx-10,21],[cx+4,41],[cx-18,32]])pr('pots',x,y);pr('flag',cx-6,17,ni);pr('flag',cx+5,17,ni);
 // 빈터에 텃밭과 낟가리
 for(let i=0,n=0;i<220&&n<9;i++){const gd=n<5,w=gd?3:2,x=5+(r()*35|0),y=15+(r()*28|0);let ok=1;for(let j=-1;j<=3;j++)for(let k=-1;k<=w;k++){const q=(y+j)*W+x+k;if(m.g[q]!==1||m.b[q])ok=0}if(!ok||folk.some(f=>Math.abs(f.x/T-x-1)<3&&Math.abs(f.y/T-y-1)<3))continue;n++;if(gd){obj(m,'gar'+n%3,()=>PROP.garden(n%3),(x+1.5)*T,(y+2)*T,{flat:1});blockR(m,x,y,3,2,2)}else pr('hay',x,y+1)}
 m.amb=[];for(let i=0;i<11;i++)for(let k=0;k<30;k++){const x=8+(r()*30|0),y=16+(r()*27|0);if(m.g[y*W+x]===2||m.b[y*W+x])continue;const t=i<4?'man':i<8?(i&1?'hen':'hen2'):i&1?'dog':'dog2';m.amb.push({amb:t,x:x*T+12,y:y*T+12,fl:1,w:0,vx:0,vy:0,nx:r()*3,look:{k:'folk',look:r()*1e6|0},id:'w'+c+'_'+i,say:0});break}
 for(let i=0;i<90;i++){const x=3+(r()*(W-6)|0),y=4+(r()*(H-8)|0);if(m.g[y*W+x]===0&&!m.b[y*W+x]&&!folk.some(f=>Math.abs(f.x/T-x)<2&&Math.abs(f.y/T-y)<2)&&Math.abs(x-cx)>5)tree(m,r,ni,x,y)}
 return m}

function carve(m,r,x0,y0,x1,y1,c,wd=1){let x=x0,y=y0,n=0;while((x!==x1||y!==y1)&&n++<400){fillR(m,x-(wd>>1),y-(wd>>1),wd,wd,c);if(r()<.55?x!==x1:y===y1)x+=Math.sign(x1-x);else y+=Math.sign(y1-y)}fillR(m,x1-(wd>>1),y1-(wd>>1),wd,wd,c)}
function makeField(c){const C_=CASTLES[c],ni=C_.ni,N=NATIONS[ni],r=rng(c*9103+7),W=72,H=54,m=newMap('field',W,H,c+500,wp(c),0);m.c=c;m.name=C_.name+' 들';const cx=36;
 for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(vn(x/7,y/7,c+3)>.74)m.g[y*W+x]=2;
 fillR(m,cx-13,0,26,4,3);fillR(m,cx-3,4,6,5,1);obj(m,'gate'+ni,()=>gate(ni),cx*T,5*T-4,{sh:0});fillR(m,cx-1,2,2,3,1);blockR(m,cx-3,3,2,2);blockR(m,cx+1,3,2,2);m.exits.push({x:cx-1,y:3,w:2,h:1,to:{k:'town',c},label:C_.name});m.spawn=[cx*T,7*T];
 const ry=24;carve(m,r,cx,5,cx,ry,1,3);const lx=c>N.first,rx=c<N.last;
 if(lx){carve(m,r,cx,ry,0,ry+3,1,3);m.exits.push({x:0,y:ry+1,w:1,h:5,to:{k:'field',c:c-1,side:1},label:CASTLES[c-1].name+' 쪽'})}if(rx){carve(m,r,cx,ry,W-1,ry-2,1,3);m.exits.push({x:W-1,y:ry-4,w:1,h:5,to:{k:'field',c:c+1,side:-1},label:CASTLES[c+1].name+' 쪽'})}
 m.side={'-1':[2.5*T,(ry+3)*T+12],1:[(W-2.5)*T,(ry-2)*T+12]};
 const spots=[[12+(r()*6|0),12+(r()*4|0)],[56+(r()*6|0),14+(r()*4|0)],[28+(r()*16|0),45]];
 spots.forEach(([x,y],d)=>{const D=dungeon(c,d);carve(m,r,x,y+2,d<2?cx:x,ry,1,2);fillR(m,x-3,y-2,7,6,1);obj(m,'cave'+D.i%12,()=>PROP.cave(0,D.th[1]),x*T+12,(y+1)*T,{sh:0});blockR(m,x-2,y-2,5,2);blockR(m,x-2,y,2,1);blockR(m,x+1,y,2,1);m.b[y*W+x]=0;m.exits.push({x,y,w:1,h:1,to:{k:'dun',c,d,f:0},label:D.name,lv:D.lv,d})});
 const free=(x,y)=>m.g[y*W+x]===0&&!m.b[y*W+x];
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){const e=x<2||y<2||x>W-3||y>H-3,q=vn(x/5,y/5,c+77);if(free(x,y)&&(e?r()<.75:q>.6&&r()<.34||r()<.018)){if(r()<.1){m.b[y*W+x]=1;const v=r()*3|0;obj(m,'rock'+v,()=>PROP.rock(v),x*T+12,y*T+20,{sh:12})}else tree(m,r,ni,x,y)}}
 for(let x=0;x<W;x++)for(const y of[0,H-1])m.b[y*W+x]=y===0&&m.g[x]===3?0:1;for(let y=0;y<H;y++)for(const x of[0,W-1])if(!m.exits.some(e=>x>=e.x&&x<e.x+e.w&&y>=e.y&&y<e.y+e.h))m.b[y*W+x]=1;
 m.sp=fieldSp(c);m.lv=C_.lv;m.max=26;return m}

function makeDun(c,d,f){const D=dungeon(c,d),r=rng(D.i*1009+f*71+1),W=52,H=52,th=D.th,m=newMap('dun',W,H,D.i*7+f,{g:th[1],p:th[2],f:th[2],wall:th[1],w:th[0]==='용암굴'?'#e8622a':'#2f6a84'},3);Object.assign(m,{c,d,f,D,name:D.name+' '+(f+1)+'층',lv:D.lv+f,sp:D.sp,dry:1,dark:.62,floor:/무덤|사당|절터|병영|폐광/.test(th[0])});m.moss=/숲|대숲|버섯|사당/.test(th[0]);
 const R=[];for(let i=0;i<60&&R.length<10;i++){const w=6+(r()*6|0),h=6+(r()*5|0),x=3+(r()*(W-w-6)|0),y=4+(r()*(H-h-7)|0);if(R.some(q=>x<q.x+q.w+2&&x+w+2>q.x&&y<q.y+q.h+3&&y+h+3>q.y))continue;R.push({x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)})}
 R.forEach((q,i)=>{fillR(m,q.x,q.y,q.w,q.h,5);if(i){const o=R.slice(0,i).sort((a,b)=>Math.hypot(a.cx-q.cx,a.cy-q.cy)-Math.hypot(b.cx-q.cx,b.cy-q.cy))[0];carve(m,r,q.cx,q.cy,o.cx,o.cy,5,3)}});
 const s=R[0],far=R.slice(1).sort((a,b)=>Math.hypot(b.cx-s.cx,b.cy-s.cy)-Math.hypot(a.cx-s.cx,a.cy-s.cy)),e=far[0];
 R.forEach((q,i)=>{if(i&&q!==e&&r()<.4)for(let j=0;j<5;j++){const x=q.x+1+(r()*(q.w-3)|0),y=q.y+1+(r()*(q.h-3)|0);if(Math.abs(x-q.cx)>1&&Math.abs(y-q.cy)>1)fillR(m,x,y,2,1,2)}for(const[x,y]of[[q.x,q.y+1],[q.x+q.w-1,q.y+1],[q.x,q.y+q.h-1],[q.x+q.w-1,q.y+q.h-1]]){if(G_(m,x,y)!==5||[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>G_(m,x+a,y+b)===3).length<2)continue;const t=r();m.b[y*W+x]=1;if(t<.4)obj(m,'pil'+th[1],()=>PROP.pillar(0,th[2]),x*T+12,y*T+20,{sh:9});else if(t<.75)obj(m,'cry'+th[3],()=>PROP.crystal(0,th[3]),x*T+12,y*T+20,{sh:9,glow:th[3]});else obj(m,'lamp0',()=>PROP.lamp(),x*T+12,y*T+20,{sh:9,glow:'#ffcf5a'})}});
 obj(m,'st1',()=>PROP.stairs(1),s.cx*T+12,s.cy*T+17,{flat:1,glow:'#fff2c8'});m.exits.push({x:s.cx,y:s.cy,w:1,h:1,to:f?{k:'dun',c,d,f:f-1,back:1}:{k:'field',c,d},label:f?'위층':'밖으로'});m.spawn=[s.cx*T+12,(s.cy+2)*T];
 m.chests=[];R.forEach((q,i)=>{if(!i||q===e||r()>.38||m.chests.length>2)return;const x=q.x+(q.w>>1),y=q.y;if(G_(m,x,y-1)!==3||m.b[y*W+x])return;m.b[y*W+x]=1;const o={key:'chest0',f:()=>PROP.chest(0),x:x*T+12,y:y*T+20,sh:11,glow:'#ffcf5a'};m.objs.push(o);m.chests.push(o)});
 m.last=f===D.floors-1;m.end=[e.cx*T+12,e.cy*T+12];if(!m.last){obj(m,'st0',()=>PROP.stairs(0),e.cx*T+12,e.cy*T+17,{flat:1,glow:th[3]});m.exits.push({x:e.cx,y:e.cy,w:1,h:1,to:{k:'dun',c,d,f:f+1},label:'아래층'})}m.back=[e.cx*T+12,(e.cy+2)*T];m.max=20;return m}

function makeSea(){const W=110,H=76,m=newMap('sea',W,H,4242,{g:'#9db866',p:'#e2cb98',wall:'#8d8478',w:'#3a86aa'},2),r=rng(99);m.name='다섯나라 바다';
 const blob=(x,y,a,b)=>{for(let j=0;j<H;j++)for(let i=0;i<W;i++){const q=((i-x)/a)**2+((j-y)/b)**2+(vn(i/4,j/4,31)-.5)*.7;if(q<1)m.g[j*W+i]=0}};
 blob(4,20,19,26);blob(6,56,17,22);blob(30,4,20,13);blob(52,14,14,13);blob(51,28,10,12);blob(50,38,9,9);blob(94,34,13,15);blob(86,58,14,8);blob(100,14,8,10);
 for(let i=0;i<14;i++){const x=24+r()*76,y=20+r()*52;if(Object.values(SEAPORT).every(p=>Math.hypot(p[0]-x,p[1]-y)>8))blob(x,y,1.6+r()*2,1.4+r()*1.4)}
 // 항구 둘레는 뱃길을 틔운다
 const near={0:[-1,0],2:[-1,0],3:[1,0],4:[0,1],5:[1,0],6:[-1,0]};
 for(const k in SEAPORT){let[x,y]=SEAPORT[k];const[a,b]=near[k];x-=a*4;y-=b*4;fillR(m,x-2,y-2,5,5,0);for(let i=1;i<=14;i++)for(let q=-2;q<=2;q++){const X=x+a*(i+2)+(b?q:0),Y=y+b*(i+2)+(a?q:0);if(X>=0&&Y>=0&&X<W&&Y<H)m.g[Y*W+X]=2}
  const C_=portOf(+k),px=x+a*4,py=y+b*4;obj(m,'gate'+k,()=>gate(+k),(x-a)*T+12,(y+1)*T+20,{sh:0});obj(m,'dock',()=>PROP.dock(),(x+a*2)*T+12,(y+b*2+1)*T+12,{flat:1});m.exits.push({x:px-1,y:py-1,w:3,h:3,to:{k:'town',c:C_.id,port:1},label:C_.name+' 항구',port:+k});}
 for(let i=0;i<260;i++){const x=r()*W|0,y=r()*H|0;if(m.g[y*W+x]===0&&!m.objs.some(o=>Math.hypot(o.x/T-x,o.y/T-y)<4&&!o.sh))tree(m,r,x<30?5:x>72?6:r()*5|0,x,y)}
 m.exits.forEach(e=>{e.sp=[(e.x+1)*T+12+near[e.port][0]*T*3,(e.y+1)*T+12+near[e.port][1]*T*3]});m.max=22;m.sp=[25,42,2];return m}
function makeTrial(t){const m=newMap('trial',26,26,900+t,{g:'#4a4a68',p:'#8a86a8',f:'#8f8bb0',wall:'#4d4a6e',w:'#38406e'},3);fillR(m,3,4,20,18,5);m.floor=1;m.dark=.35;m.name='승급의 시련';for(const[x,y]of[[5,7],[20,7],[5,18],[20,18]]){m.b[y*26+x]=1;obj(m,'pilT',()=>PROP.pillar(0,'#a8a4cc'),x*T+12,y*T+20,{sh:9,glow:'#bcd4ff'})}m.spawn=[13*T,20*T];m.end=[13*T,9*T];m.lv=99+t*12;m.sp=[];m.max=0;return m}
const buildMap=t=>t.k==='town'?makeTown(t.c):t.k==='field'?makeField(t.c):t.k==='dun'?makeDun(t.c,t.d,t.f):t.k==='sea'?makeSea():makeTrial(t.t);
function chunk(m,x,y){const k=x+','+y;let c=m.chunks.get(k);if(!c){c=paintChunk(m,x,y);m.chunks.set(k,c)}return c}
// 길찾기: 목표에서 거리를 퍼뜨린다
function flow(m,tx,ty){const D=new Int16Array(m.w*m.h).fill(-1),q=[ty*m.w+tx];D[q[0]]=0;for(let i=0;i<q.length;i++){const a=q[i],x=a%m.w,y=a/m.w|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,b=Y*m.w+X;if(pass(m,X,Y)&&D[b]<0){D[b]=D[a]+1;q.push(b)}}}return D}

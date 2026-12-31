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

function makeTown(c){const C_=CASTLES[c],ni=C_.ni,r=rng(c*5501+3),W=100,H=96,m=newMap('town',W,H,c+11,wp(c),0),cx=50;Object.assign(m,{c,name:C_.name,safe:1,spin:[]});const N=NATIONS[ni],B=buildings(c),port=C_.port,EX=port?83:W-3;
 // 물: 큰 냇가와 가로지르는 개울
 const sx=y=>25+Math.round(2.6*Math.sin(y/9+c)),by=x=>53+Math.round(1.7*Math.sin(x/7+c));for(let y=2;y<H-3;y++)fillR(m,sx(y),y,3,1,2);for(let x=sx(53);x<EX;x++)fillR(m,x,by(x),1,2,2);fillR(m,67,25,11,6,2);if(port)fillR(m,84,3,16,H-6,2);
 const wet=m.g.slice(),road=(x,y,w,h,k,v)=>{let a=1e9,b=1e9,p=-1,q=-1;for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++){const t=j*W+i;if(wet[t]===2){a=Math.min(a,i);p=Math.max(p,i);b=Math.min(b,j);q=Math.max(q,j)}if(m.g[t]!==6)m.g[t]=k}if(p>=0){const bw=v?w:p-a+3,bh=v?q-b+3:h,X=v?x:a-1,Y=v?b-1:y,id=bw*100+bh;obj(m,'br'+id+(v?'v':''),()=>PROP.bridge(id,v),(X+bw/2)*T,(Y+bh)*T+6,{flat:1})}};
 fillR(m,0,0,W,3,3);fillR(m,0,0,2,H,3);fillR(m,W-2,0,2,H,3);fillR(m,0,H-3,W,3,3);
 const RX=port?82:W-5;for(const x of[12,38,62,80])for(const[y,h]of[[22,68]])road(x,y,2,h,1,1);for(const[y,h]of[[22,2],[88,2]])road(5,y,RX-5,h,1);for(const y of[38,66])road(5,y,RX-5,3,1);road(cx-2,17,4,H-17,6,1);fillR(m,cx-8,36,16,8,6);fillR(m,cx-7,16,14,4,6);
 obj(m,'gate'+ni,()=>gate(ni),cx*T,H*T-2,{sh:0});fillR(m,cx-3,H-5,6,5,6);blockR(m,cx-3,H-4,2,4);blockR(m,cx+1,H-4,2,4);m.exits.push({x:cx-1,y:H-2,w:2,h:2,to:{k:'field',c},label:'성문 밖'});m.spawn=[cx*T,(H-6)*T];
 // 집 자리
 const slots=[],mill=[33,62];for(const x of[7,18,33,44,56,68,75,87,94])for(const y of[29,36,47,62,75,85]){if(x>66&&x<78&&y===29)continue;if(port&&x>76)continue;if(x===33&&y===62)continue;if(y===62&&x>40&&x<60&&0)continue;slots.push([x,y,Math.abs(x-cx)+Math.abs(y-44)*.8+r()*13])}slots.sort((a,b)=>a[2]-b[2]);
 const place=(b,x,y)=>{b.x=x;b.y=y;blockR(m,x-2,y-2,5,2);m.b[(y-1)*W+x]=0;const lanes=[12.5,38.5,cx-.5,62.5].concat([80.5]).filter(l=>(l<25)===(x<25)),l=lanes.reduce((p,q)=>Math.abs(q-x)<Math.abs(p-x)?q:p);for(let i=Math.min(x,l|0);i<=Math.max(x,l|0);i++)for(const q of[y,y+1])if(m.g[q*W+i]===0)m.g[q*W+i]=1;const v=b.h%4,home=b.kind==='home';if(home&&b.thatch)obj(m,'TH'+v,()=>thatch(v),x*T+12,y*T+4,{sh:0,smoke:[20,60]});else{const sk=home?'plain':b.kind;obj(m,'H'+ni+sk+(v&1),()=>house(ni,sk,v),x*T+12,y*T+4,{sh:0,smoke:b.kind==='smith'?[-45,58]:0})}m.exits.push({x,y:y-1,w:1,h:1,to:{k:'room',c,h:b.h},label:home?'':PLACE[b.kind][0],kind:b.kind,bld:1})};
 obj(m,'pal'+ni,()=>house(ni,'lord',0),cx*T,16*T+6,{sh:0});blockR(m,cx-4,10,8,6);blockR(m,cx-1,15,2,1,0);Object.assign(B[0],{x:cx-1,y:16});m.exits.push({x:cx-1,y:15,w:2,h:1,to:{k:'room',c,h:0},label:'궁',kind:'lord',bld:1});
 let s=0;const homes=B.filter(b=>b.kind==='home');homes[0].thatch=true;place(homes[0],...mill);m.spin.push({x:(sx(61)+3)*T+4,y:61*T+8});B.slice(1).forEach(b=>{if(b!==homes[0]&&slots[s])place(b,...slots[s++])});m.blds=B;
 // 담장
 for(const x of[-13,-11,-9,-7,5,7,9,11]){const X=cx+x;if(m.g[20*W+X]===0){blockR(m,X,20,2,1);obj(m,'dam',()=>PROP.dam(),(X+1)*T,21*T,{sh:0})}}
 // 연못과 정자
 obj(m,'jj'+ni,()=>PROP.jeongja(ni),72*T,26*T+4,{sh:0});blockR(m,70,23,5,3);for(let i=0;i<6;i++)obj(m,'lot'+i%2,()=>PROP.lotus(i%2),(68.6+i*1.7)*T,(28+r()*2)*T,{flat:1});
 const free=(x,y,w=1,h=1)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(m.g[j*W+i]!==0||m.b[j*W+i])return false;return true},pr=(k,x,y,v=0,o={})=>{m.b[y*W+x]=1;obj(m,k+v,()=>PROP[k](v),x*T+12,y*T+20,{sh:12,...o})};
 for(const y of[24,31,46,58,72,82])for(const x of[cx-3,cx+2])pr('lamp',x,y);pr('totem',cx-4,H-7);pr('totem',cx+3,H-7);pr('flag',cx-6,18,ni);pr('flag',cx+5,18,ni);pr('well',cx-6,41);pr('pagoda',cx+6,42);
 for(const[x,y,v]of[[cx-7,38,0],[cx+6,38,1],[35,69,2],[66,69,0]]){pr('stall',x,y,v);blockR(m,x-1,y,3,1)}
 const gt=[[59,70],[58,79],[42,70],[42,80],[8,55]].find(([x,y])=>free(x-1,y,3,2))||[59,71];blockR(m,gt[0]-1,gt[1],3,1);obj(m,'godtree',()=>PROP.godtree(),gt[0]*T+12,gt[1]*T+22,{sh:30});
 // 냇가 나무, 텃밭, 살림
 for(let y=6;y<H-6;y+=5)for(const q of[sx(y)-2,sx(y)+4])if(free(q,y))tree(m,r,ni===1?3:3,q,y);
 for(let i=0,n=0;i<500&&n<34;i++){const x=4+(r()*(EX-9)|0),y=21+(r()*66|0),k=n<14?0:n<22?1:n<29?2:3;if(!free(x-1,y-1,k?3:5,k?3:4))continue;n++;if(!k){const v=n%3;obj(m,'gar'+v,()=>PROP.garden(v),(x+1.5)*T,(y+2)*T,{flat:1});blockR(m,x,y,3,2)}else pr(['','hay','pots','rock'][k],x,y,k===3?n%3:0)}
 const folk=B.length&&townFolk(c),fo=folk.filter(f=>f.k==='folk'),fp=[[cx-4,42],[cx+4,44],[39,69],[63,41],[cx-3,80]];fo.forEach((f,i)=>{f.x=fp[i][0]*T+12;f.y=fp[i][1]*T+14});m.npcs=fo;
 if(port){fillR(m,80,65,5,4,1);obj(m,'dock',()=>PROP.dock(),85*T+12,68*T,{flat:1});obj(m,'boat0',()=>boat('s',0),90*T,68*T,{sh:0});const f=folk.find(f=>f.k==='sail');f.x=83*T+12;f.y=65*T+14;m.npcs.push(f)}
 for(const f of m.npcs)m.b[(f.y/T|0)*W+(f.x/T|0)]=1;
 const front=(x,y)=>B.some(b=>b.x!=null&&Math.abs(x-b.x)<4&&y>=b.y&&y<b.y+5);for(let i=0;i<1500;i++){const x=2+(r()*(EX-4)|0),y=4+(r()*(H-9)|0);if(free(x,y)&&!front(x,y)&&Math.abs(x-cx)>4&&vn(x/6,y/6,c+5)>.42)tree(m,r,ni,x,y)}
 m.amb=[];for(let i=0;i<30;i++)for(let k=0;k<40;k++){const x=5+(r()*(EX-9)|0),y=20+(r()*68|0),q=y*W+x;if(m.g[q]===2||m.b[q]||i<16&&m.g[q]===0)continue;const t=i<16?'man':i<24?(i&1?'hen':'hen2'):i&1?'dog':'dog2';m.amb.push({amb:t,x:x*T+12,y:y*T+12,fl:1,w:0,vx:0,vy:0,nx:r()*3,look:{k:'folk',look:r()*1e6|0},id:'w'+c+'_'+i,say:0});break}
 return m}
function makeRoom(c,h){const B=buildings(c)[h],K=PLACE[B.kind],W=15,H=12,m=newMap('room',W,H,c*31+h,{g:'#8fae62',p:'#d9c391',wall:'#8d8478',f:K[1]},5);Object.assign(m,{c,hid:h,kind:B.kind,name:CASTLES[c].name+' '+K[0],safe:1,rug:K[2],stone:/smith|shrine|rise/.test(B.kind),amb:[],indoor:1});fillR(m,0,0,W,3,3);fillR(m,0,0,1,H,3);fillR(m,W-1,0,1,H,3);fillR(m,0,H-1,W,1,3);fillR(m,7,H-1,1,1,5);
 m.exits.push({x:7,y:H-1,w:1,h:1,to:{k:'town',c,door:h},label:'나가기'});m.spawn=[7.5*T,(H-2)*T+4];const set=ROOMSET[B.kind];for(const[k,x,y]of set){const v=k==='flag'?CASTLES[c].ni:k==='crystal'?'#a98be0':0,q=PROP[k](k==='crystal'?0:v,k==='crystal'?v:undefined),w=Math.max(1,Math.round(q.uw/T-.4)),X=Math.round(x-w/2);blockR(m,X,Math.round(y)-1,w,1);obj(m,'R'+k+v,()=>k==='crystal'?PROP.crystal(0,v):PROP[k](v),(X+w/2)*T,Math.round(y)*T,{sh:0,glow:/forge|lamp|stove/.test(k)?'#ffcf5a':0})}
 const n=B.npc;n.x=7*T+12;n.y=(B.kind==='lord'?5.8:/altar|screen/.test(set.map(s=>s[0]))?5.6:4.6)*T;m.npcs=[n];m.b[(n.y/T|0)*W+7]=1;return m}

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

function makeDun(c,d,f){const D=dungeon(c,d),r=rng(D.i*1009+f*71+1),W=52,H=52,th=D.th,m=newMap('dun',W,H,D.i*7+f,{g:th[1],p:th[2],f:th[2],wall:th[1],w:th[0]==='용암굴'?'#f0783a':'#4a8aa5'},3);Object.assign(m,{c,d,f,D,name:D.name+' '+(f+1)+'층',lv:D.lv+f,sp:D.sp,dry:1,dark:.62,floor:/무덤|사당|절터|병영|폐광/.test(th[0])});m.moss=/숲|대숲|버섯|사당/.test(th[0]);
 const R=[];for(let i=0;i<60&&R.length<10;i++){const w=6+(r()*6|0),h=6+(r()*5|0),x=3+(r()*(W-w-6)|0),y=4+(r()*(H-h-7)|0);if(R.some(q=>x<q.x+q.w+2&&x+w+2>q.x&&y<q.y+q.h+3&&y+h+3>q.y))continue;R.push({x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)})}
 R.forEach((q,i)=>{fillR(m,q.x,q.y,q.w,q.h,5);if(i){const o=R.slice(0,i).sort((a,b)=>Math.hypot(a.cx-q.cx,a.cy-q.cy)-Math.hypot(b.cx-q.cx,b.cy-q.cy))[0];carve(m,r,q.cx,q.cy,o.cx,o.cy,5,3)}});
 const s=R[0],far=R.slice(1).sort((a,b)=>Math.hypot(b.cx-s.cx,b.cy-s.cy)-Math.hypot(a.cx-s.cx,a.cy-s.cy)),e=far[0];
 R.forEach((q,i)=>{if(i&&q!==e&&r()<.4)for(let j=0;j<5;j++){const x=q.x+1+(r()*(q.w-3)|0),y=q.y+1+(r()*(q.h-3)|0);if(Math.abs(x-q.cx)>1&&Math.abs(y-q.cy)>1)fillR(m,x,y,2,1,2)}for(const[x,y]of[[q.x,q.y+1],[q.x+q.w-1,q.y+1],[q.x,q.y+q.h-1],[q.x+q.w-1,q.y+q.h-1]]){if(G_(m,x,y)!==5||[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>G_(m,x+a,y+b)===3).length<2)continue;const t=r();m.b[y*W+x]=1;if(t<.4)obj(m,'pil'+th[1],()=>PROP.pillar(0,th[2]),x*T+12,y*T+20,{sh:9});else if(t<.75)obj(m,'cry'+th[3],()=>PROP.crystal(0,th[3]),x*T+12,y*T+20,{sh:9,glow:th[3]});else obj(m,'lamp0',()=>PROP.lamp(),x*T+12,y*T+20,{sh:9,glow:'#ffcf5a'})}});
 obj(m,'st1',()=>PROP.stairs(1),s.cx*T+12,s.cy*T+17,{flat:1,glow:'#fff2c8'});m.exits.push({x:s.cx,y:s.cy,w:1,h:1,to:f?{k:'dun',c,d,f:f-1,back:1}:{k:'field',c,d},label:f?'위층':'밖으로'});m.spawn=[s.cx*T+12,(s.cy+2)*T];
 m.chests=[];R.forEach((q,i)=>{if(!i||q===e||r()>.38||m.chests.length>2)return;const x=q.x+(q.w>>1),y=q.y;if(G_(m,x,y-1)!==3||m.b[y*W+x])return;m.b[y*W+x]=1;const o={key:'chest0',f:()=>PROP.chest(0),x:x*T+12,y:y*T+20,sh:11,glow:'#ffcf5a'};m.objs.push(o);m.chests.push(o)});
 m.last=f===D.floors-1;m.end=[e.cx*T+12,e.cy*T+12];if(!m.last){obj(m,'st0',()=>PROP.stairs(0),e.cx*T+12,e.cy*T+17,{flat:1,glow:th[3]});m.exits.push({x:e.cx,y:e.cy,w:1,h:1,to:{k:'dun',c,d,f:f+1},label:'아래층'})}m.back=[e.cx*T+12,(e.cy+2)*T];m.max=20;return m}

function makeSea(){const W=110,H=76,m=newMap('sea',W,H,4242,{g:'#9db866',p:'#e2cb98',wall:'#8d8478',w:'#4c9fbf'},2),r=rng(99);m.name='다섯나라 바다';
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
const buildMap=t=>t.k==='town'?makeTown(t.c):t.k==='room'?makeRoom(t.c,t.h):t.k==='field'?makeField(t.c):t.k==='dun'?makeDun(t.c,t.d,t.f):t.k==='sea'?makeSea():makeTrial(t.t);
function chunk(m,x,y){const k=x+','+y;let c=m.chunks.get(k);if(!c){c=paintChunk(m,x,y);m.chunks.set(k,c)}return c}
// 길찾기: 목표에서 거리를 퍼뜨린다
function flow(m,tx,ty){const D=new Int16Array(m.w*m.h).fill(-1),q=[ty*m.w+tx];D[q[0]]=0;for(let i=0;i<q.length;i++){const a=q[i],x=a%m.w,y=a/m.w|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,b=Y*m.w+X;if(pass(m,X,Y)&&D[b]<0){D[b]=D[a]+1;q.push(b)}}}return D}

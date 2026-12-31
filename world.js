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

// 성: 168 x 150칸. 북쪽 궁, 가운데 저잣거리, 동북 호수, 동쪽 논, 서남쪽 옛 무덤 숲
function makeTown(c){const C_=CASTLES[c],ni=C_.ni,r=rng(c*5501+3),W=168,H=150,m=newMap('town',W,H,c+11,wp(c),0),cx=84;Object.assign(m,{c,name:C_.name,safe:1,spin:[]});const B=buildings(c),port=C_.port,EX=port?149:W-3,RX=port?148:W-6;
 const sx=y=>44+Math.round(2.6*Math.sin(y/9+c)),s2=y=>126+Math.round(1.8*Math.sin(y/8+c*2)),by=x=>90+Math.round(1.7*Math.sin(x/7+c));
 for(let y=2;y<H-3;y++){fillR(m,sx(y),y,4,1,2);if(y>38)fillR(m,s2(y),y,2,1,2)}for(let x=sx(90);x<EX;x++)fillR(m,x,by(x),1,2,2);
 for(let y=27;y<47;y++)for(let x=99;x<127;x++)if(((x-113)/12.5)**2+((y-37)/8)**2+(vn(x/4,y/4,c+9)-.5)*.35<1)m.g[y*W+x]=2;fillR(m,s2(39)-6,38,8,3,2);
 if(port)fillR(m,150,3,18,H-6,2);
 const wet=m.g.slice(),road=(x,y,w,h,k,v)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(m.g[j*W+i]!==6)m.g[j*W+i]=k;const N=v?h:w;let a=-1;for(let q=0;q<=N;q++){let hit=false;if(q<N)for(let p=0;p<(v?w:h);p++)if(wet[v?(y+q)*W+x+p:(y+p)*W+x+q]===2)hit=true;if(hit){if(a<0)a=q}else if(a>=0){const l=q-a+2,bw=v?w:l,bh=v?l:h,X=v?x:x+a-1,Y=v?y+a-1:y,id=bw*100+bh;obj(m,'br'+id+(v?'v':''),()=>PROP.bridge(id,v),(X+bw/2)*T,(Y+bh)*T+6,{flat:1});a=-1}}};
 fillR(m,0,0,W,3,3);fillR(m,0,0,2,H,3);fillR(m,W-2,0,2,H,3);fillR(m,0,H-3,W,3,3);
 const LANES=[12,32,56,72,98,112,136,152].filter(x=>!port||x<148),CROSS=[24,50,76,104,130];
 for(const x of LANES)if(x!==112)road(x,24,2,117,1,1);else road(x,50,2,91,1,1);for(const y of CROSS)road(6,y,RX-6,y===76?4:3,1);road(8,140,RX-10,2,1);road(cx-2,17,4,H-17,6,1);fillR(m,cx-14,70,28,14,6);fillR(m,cx-9,16,18,5,6);
 obj(m,'gate'+ni,()=>gate(ni),cx*T,H*T-2,{sh:0});fillR(m,cx-3,H-5,6,5,6);blockR(m,cx-3,H-4,2,4);blockR(m,cx+1,H-4,2,4);m.exits.push({x:cx-1,y:H-2,w:2,h:2,to:{k:'field',c},label:'성문 밖'});m.spawn=[cx*T,(H-6)*T];
 // 길에서 문 앞까지 이어 준다
 const seg=x=>x<44?0:x<126?1:2,link=(x,y)=>{const l=LANES.concat([cx-.5]).filter(l=>seg(l)===seg(x)&&(l!==112||y>49)).reduce((p,q)=>Math.abs(q-x)<Math.abs(p-x)?q:p);for(let i=Math.min(x,l|0);i<=Math.max(x,l|0);i++)for(const q of[y,y+1])if(m.g[q*W+i]===0)m.g[q*W+i]=1};
 const slots=[],mills=[[52,57],[52,118]],TOMB=[18,121],HOLE=[53,101],RUIN=[118,121];
 for(const x of[7,18,26,38,62,67,77,91,104,118,132,142,147,158])for(const y of[31,38,45,58,65,83,99,112,119,126,137]){if(x>98&&x<124&&y<50)continue;if(x<30&&y>108&&y<130)continue;if(x>128&&y>54&&y<70)continue;if(port&&x>142)continue;if(x===118&&y===119||x===132&&y<40)continue;if((x===77||x===91)&&y===83)continue;slots.push([x,y,Math.abs(x-cx)*.9+Math.abs(y-76)*.7+r()*26])}
 slots.sort((a,b)=>a[2]-b[2]);
 const place=(b,x,y)=>{b.x=x;b.y=y;blockR(m,x-2,y-2,5,2);m.b[(y-1)*W+x]=0;link(x,y);const v=b.h%4,home=b.kind==='home';if(home&&b.thatch)obj(m,'TH'+v,()=>thatch(v),x*T+12,y*T+4,{sh:0,smoke:[20,60]});else{const sk=home?'plain':b.kind;obj(m,'H'+ni+sk+(v&1),()=>house(ni,sk,v),x*T+12,y*T+4,{sh:0,smoke:b.kind==='smith'?[-45,58]:0})}m.exits.push({x,y:y-1,w:1,h:1,to:{k:'room',c,h:b.h},label:home?'':PLACE[b.kind][0],kind:b.kind,bld:1})};
 obj(m,'pal'+ni,()=>house(ni,'lord',0),cx*T,16*T+6,{sh:0});blockR(m,cx-4,10,8,6);blockR(m,cx-1,15,2,1,0);Object.assign(B[0],{x:cx-1,y:16});m.exits.push({x:cx-1,y:15,w:2,h:1,to:{k:'room',c,h:0},label:'궁',kind:'lord',bld:1});
 // 성 안 던전 들머리 셋
 [[HOLE,'sewer'],[RUIN,'ruin'],[TOMB,'tomb']].forEach(([[x,y],k],q)=>{const D=dungeon(c,3+q);fillR(m,x-3,y-1,7,3,1);blockR(m,x-2,y-2,5,2);m.b[(y-1)*W+x]=0;link(x,y);obj(m,k,()=>PROP[k](),x*T+12,y*T+4,{sh:0});m.exits.push({x,y:y-1,w:1,h:1,to:{k:'dun',c,d:3+q,f:0},label:D.name,lv:D.lv,d:3+q})});
 let s=0;const homes=B.filter(b=>b.kind==='home');mills.forEach(([x,y],i)=>{homes[i].thatch=true;place(homes[i],x+2,y);m.spin.push({x:(sx(y-1)+4)*T+6,y:(y-1)*T+8})});B.slice(1).forEach(b=>{if(!homes.slice(0,2).includes(b)&&slots[s])place(b,...slots[s++])});m.blds=B;
 for(let x=-27;x<27;x+=2)if(Math.abs(x+1)>5){const X=cx+x;if(m.g[22*W+X]===0&&m.g[22*W+X+1]===0){blockR(m,X,22,2,1);obj(m,'dam',()=>PROP.dam(),(X+1)*T,23*T,{sh:0})}}
 // 호수의 정자와 연꽃
 fillR(m,109,33,8,4,0);obj(m,'jj'+ni,()=>PROP.jeongja(ni),113*T,37*T,{sh:0});blockR(m,111,34,5,3);road(98,35,12,2,1);for(let i=0;i<14;i++)obj(m,'lot'+i%2,()=>PROP.lotus(i%2),(103+r()*19)*T,(40+r()*3.4)*T,{flat:1});
 const free=(x,y,w=1,h=1)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(m.g[j*W+i]!==0||m.b[j*W+i])return false;return true},pr=(k,x,y,v=0,o={})=>{m.b[y*W+x]=1;obj(m,k+v,()=>PROP[k](v),x*T+12,y*T+20,{sh:12,...o})};
 // 논과 밭
 for(let y=55;y<72;y+=4)for(let x=131;x<(port?147:164);x+=5)if(free(x,y,4,3)){fillR(m,x,y,4,3,2);for(const[a,b]of[[.9,1.2],[2.1,1.2],[3.2,1.2],[.9,2.4],[2.1,2.4],[3.2,2.4]])obj(m,'rice',()=>PROP.rice(),(x+a)*T,(y+b)*T,{flat:1})}
 for(const y of[24,32,42,54,64,88,98,110,122,134])for(const x of[cx-3,cx+2])pr('lamp',x,y);pr('totem',cx-4,H-7);pr('totem',cx+3,H-7);for(const x of[-7,-5,4,6])pr('flag',cx+x,18,ni);pr('well',cx-8,80);pr('well',32+4,133);pr('pagoda',cx+9,80);pr('pagoda',24,114);
 for(const[x,y]of[[-12,73],[-7,73],[6,73],[11,73],[-12,82],[11,82]]){pr('stall',cx+x,y,(x+y+c)%3<0?0:(x+30+y+c)%3);blockR(m,cx+x-1,y,3,1)}
 for(const[x,y]of[[62,109],[8,96],[91,109],[104,136],[20,100]])if(free(x-1,y,3,2)){blockR(m,x-1,y,3,1);obj(m,'godtree',()=>PROP.godtree(),x*T+12,y*T+22,{sh:30});break}
 for(let i=0,n=0;i<60&&n<11;i++){const x=6+(r()*23|0),y=109+(r()*18|0);if(free(x-1,y-1,3,3)){pr('mound',x,y,0,{sh:0});blockR(m,x-1,y,3,1);n++}}
 for(let y=6;y<H-6;y+=5)for(const q of[sx(y)-2,sx(y)+5,s2(y)-2,s2(y)+3])if(free(q,y))tree(m,r,3,q,y);
 for(let i=0,n=0;i<1400&&n<92;i++){const x=4+(r()*(EX-9)|0),y=25+(r()*118|0),k=n<36?0:n<58?1:n<78?2:3;if(!free(x-1,y-1,k?3:5,k?3:4))continue;n++;if(!k){const v=n%3;obj(m,'gar'+v,()=>PROP.garden(v),(x+1.5)*T,(y+2)*T,{flat:1});blockR(m,x,y,3,2)}else pr(['','hay','pots','rock'][k],x,y,k===3?n%3:0)}
 // 일을 맡기는 사람: 앞 다섯은 저잣거리 둘레, 나머지는 성 곳곳
 const folk=townFolk(c),fo=folk.filter(f=>f.k==='folk'),pts=[];m.npcs=fo;const doorway=(x,y)=>m.exits.some(e=>Math.abs(e.x-x)<3&&y>=e.y&&y<e.y+4);
 fo.forEach((f,i)=>{for(let k=0;k<900;k++){const nr=i<5,x=nr?cx-22+(r()*44|0):8+(r()*(RX-14)|0),y=nr?62+(r()*32|0):26+(r()*114|0),q=y*W+x;if(m.g[q]!==1&&m.g[q]!==6||m.b[q]||wet[q]===2||wet[q+W]===2||wet[q-W]===2||doorway(x,y)||Math.abs(x-cx)<3||pts.some(p=>Math.hypot(p[0]-x,p[1]-y)<(k>600?4:nr?9:15)))continue;let o=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(!pass(m,x+a,y+b))o++;if(o)continue;pts.push([x,y]);f.x=x*T+12;f.y=y*T+14;return}f.x=(cx+3)*T+12;f.y=(86+i*2)*T});
 if(port){fillR(m,146,74,5,6,1);obj(m,'dock',()=>PROP.dock(),151*T+12,78*T,{flat:1});obj(m,'boat0',()=>boat('s',0),156*T,78*T,{sh:0});const f=folk.find(f=>f.k==='sail');f.x=149*T+12;f.y=74*T+14;m.npcs.push(f)}
 for(const f of m.npcs)m.b[(f.y/T|0)*W+(f.x/T|0)]=1;
 const near_=new Uint8Array(W*H);for(const e of m.exits)for(let y=e.y-1;y<e.y+6;y++)for(let x=e.x-4;x<e.x+5;x++)if(x>=0&&y>=0&&x<W&&y<H)near_[y*W+x]=1;
 for(let i=0;i<5200;i++){const x=2+(r()*(EX-4)|0),y=4+(r()*(H-9)|0),wood=x<30&&y>106&&y<130;if(free(x,y)&&!near_[y*W+x]&&Math.abs(x-cx)>4&&vn(x/6,y/6,c+5)>(wood?.3:.56))tree(m,r,ni,x,y)}
 m.amb=[];for(let i=0;i<64;i++)for(let k=0;k<40;k++){const x=5+(r()*(EX-9)|0),y=i<22?62+(r()*34|0):24+(r()*118|0),q=y*W+x;if(m.g[q]===2||m.b[q]||i<44&&m.g[q]===0)continue;const t=i<44?'man':i<56?(i&1?'hen':'hen2'):i&1?'dog':'dog2';m.amb.push({amb:t,x:x*T+12,y:y*T+12,fl:1,w:0,vx:0,vy:0,nx:r()*3,look:{k:'folk',look:r()*1e6|0},id:'w'+(i%24),say:0});break}
 m.amb.forEach(a=>{a.look.look=(parseInt(a.id.slice(1))+1)*7919+c});return m}
// 성 안에서 찾을 것과 달아난 닭
function townProps(m,Q,mask){m.finds=[];m.amb=(m.amb||[]).filter(a=>!a.q);if(m.k!=='town')return;for(const id in Q){const q=quest(+id);if(q.c!==m.c||(q.t!=='find'&&q.t!=='catch')||Q[id]>=q.n)continue;const r=rng(q.id*37+1),D=m.reach||(m.reach=flow(m,m.spawn[0]/T|0,m.spawn[1]/T|0));for(let i=0;i<q.n;i++){let x,y,k=0;do{x=6+(r()*(m.w-14)|0);y=26+(r()*112|0)}while((D[y*m.w+x]<0||m.g[y*m.w+x]===2||m.exits.some(e=>Math.abs(e.x-x)<3&&Math.abs(e.y-y)<3))&&k++<400);if((mask[id]||0)>>i&1)continue;if(q.t==='find')m.finds.push({id:+id,i,x:x*T+12,y:y*T+14,n:q.it});else m.amb.push({amb:'hen',q:+id,i,x:x*T+12,y:y*T+12,fl:1,w:0,vx:0,vy:0,nx:0,id:'q',say:0})}}}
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

function makeDun(c,d,f){const D=dungeon(c,d),r=rng(D.i*1009+f*71+1),W=52,H=52,th=D.th,m=newMap('dun',W,H,D.i*7+f,{g:th[1],p:th[2],f:th[2],wall:th[1],w:th[0]==='용암굴'?'#f0783a':'#4a8aa5'},3);Object.assign(m,{c,d,f,D,name:D.name+' '+(f+1)+'층',lv:D.lv+f,sp:D.sp,dry:1,dark:.62,floor:/무덤|사당|절터|병영|폐광|감옥|수로|곳간|통로/.test(th[0])});m.moss=/숲|대숲|버섯|사당/.test(th[0]);
 const R=[];for(let i=0;i<60&&R.length<10;i++){const w=6+(r()*6|0),h=6+(r()*5|0),x=3+(r()*(W-w-6)|0),y=4+(r()*(H-h-7)|0);if(R.some(q=>x<q.x+q.w+2&&x+w+2>q.x&&y<q.y+q.h+3&&y+h+3>q.y))continue;R.push({x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)})}
 R.forEach((q,i)=>{fillR(m,q.x,q.y,q.w,q.h,5);if(i){const o=R.slice(0,i).sort((a,b)=>Math.hypot(a.cx-q.cx,a.cy-q.cy)-Math.hypot(b.cx-q.cx,b.cy-q.cy))[0];carve(m,r,q.cx,q.cy,o.cx,o.cy,5,3)}});
 const s=R[0],far=R.slice(1).sort((a,b)=>Math.hypot(b.cx-s.cx,b.cy-s.cy)-Math.hypot(a.cx-s.cx,a.cy-s.cy)),e=far[0];
 R.forEach((q,i)=>{if(i&&q!==e&&r()<.4)for(let j=0;j<5;j++){const x=q.x+1+(r()*(q.w-3)|0),y=q.y+1+(r()*(q.h-3)|0);if(Math.abs(x-q.cx)>1&&Math.abs(y-q.cy)>1)fillR(m,x,y,2,1,2)}for(const[x,y]of[[q.x,q.y+1],[q.x+q.w-1,q.y+1],[q.x,q.y+q.h-1],[q.x+q.w-1,q.y+q.h-1]]){if(G_(m,x,y)!==5||[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>G_(m,x+a,y+b)===3).length<2)continue;const t=r();m.b[y*W+x]=1;if(t<.4)obj(m,'pil'+th[1],()=>PROP.pillar(0,th[2]),x*T+12,y*T+20,{sh:9});else if(t<.75)obj(m,'cry'+th[3],()=>PROP.crystal(0,th[3]),x*T+12,y*T+20,{sh:9,glow:th[3]});else obj(m,'lamp0',()=>PROP.lamp(),x*T+12,y*T+20,{sh:9,glow:'#ffcf5a'})}});
 obj(m,'st1',()=>PROP.stairs(1),s.cx*T+12,s.cy*T+17,{flat:1,glow:'#fff2c8'});m.exits.push({x:s.cx,y:s.cy,w:1,h:1,to:f?{k:'dun',c,d,f:f-1,back:1}:{k:d>2?'town':'field',c,d},label:f?'위층':'밖으로'});m.spawn=[s.cx*T+12,(s.cy+2)*T];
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

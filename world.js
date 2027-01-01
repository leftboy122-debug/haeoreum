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

// 성: 168 x 150칸. 나라마다 지형과 길을 따로 짠다.
// u: 도구 모음. 물과 성벽을 먼저 놓고 u.dry()를 부른 뒤 길을 놓으면 물 위에는 다리가 걸린다
const PLANS=[
 // 고구려: 산을 따라 두른 산성. 세 단의 돌벽 사이를 굽이굽이 오른다
 u=>{const{m,W,H,c}=u,T3=[46,82,114],GAP=[108,54,102];u.outline((x,y)=>((x-84)/77)**2+((y-76)/71)**2+(vn(x/11,y/11,c+4)-.5)*.42<1,3,(x,y)=>{const a=Math.atan2(y-76,x-84)*9;return a-Math.floor(a)<.3?2:0});
  T3.forEach((y,i)=>{for(let x=2;x<W-2;x++){const q=y+Math.round(2.4*Math.sin(x/13+i*2));if(u.in(x,q)&&!(x>=GAP[i]-3&&x<GAP[i]+4))fillR(m,x,q,1,2,3)}});for(let y=6;y<128;y++){const x=132+Math.round(2.4*Math.sin(y/8+c));if(u.in(x,y)&&u.in(x+2,y))fillR(m,x,y,3,1,2)}u.pool(135,129,9,6);u.dry();
  u.road(82,120,4,30,6,1);u.road(20,122,130,3,1);u.road(GAP[2]-2,90,4,34,6,1);u.road(12,102,146,3,1);u.road(10,90,150,3,1);u.road(GAP[1]-2,54,4,38,6,1);u.road(9,68,150,3,1);u.road(12,54,146,3,1);u.road(GAP[0]-2,32,4,24,6,1);u.road(22,32,124,3,1);for(const[x,y,h]of[[38,54,15],[84,54,15],[122,54,15],[34,90,13],[70,90,13],[128,90,13],[50,122,15],[118,122,12]])u.road(x,y,2,h,1,1);u.road(34,136,88,2,1);u.road(80,22,8,11,6,1);u.pal(84,22);u.mid(84,69);u.plaza(68,62,32,12);u.mill(126,66);u.mill(125,100);
  for(const[x,y]of[[30,26],[56,20],[116,20],[24,78],[146,80],[62,130]])u.put('beacon',x,y,4,2)},
 // 부여: 둥근 토성. 고리 길과 해자, 말 목장
 u=>{const{m,W,H}=u,D=(x,y)=>Math.hypot(x-83.5,y-76);u.outline((x,y)=>D(x,y)<69.5,4);u.each((x,y)=>{const d=D(x,y);if(d>29&&d<32.6)m.g[y*W+x]=2});u.dry();
  u.road(82,8,4,142,6,1);u.road(15,75,138,3,1);const ring=(r,w,k)=>u.each((x,y)=>{const d=D(x,y);if(Math.abs(d-r)<w&&m.g[y*W+x]!==2&&m.g[y*W+x]!==3&&m.g[y*W+x]!==6)m.g[y*W+x]=k});ring(24,1.6,1);ring(38,1.4,1);ring(52,1.4,1);ring(64,1.2,1);u.each((x,y)=>{const d=D(x,y),a=Math.abs(Math.abs(x-83.5)-Math.abs(y-76));if(a<1.6&&d>37&&d<65&&m.g[y*W+x]===0)m.g[y*W+x]=1;if(d<17)m.g[y*W+x]=6});u.pal(84,76);u.mid(84,84);u.plaza(76,79,16,12);
  for(const[x,y]of[[104,24],[118,96],[36,100],[44,34]])u.pasture(x,y,14,10);for(const a of[.4,1.2,2,2.8,3.6,4.4,5.2,6])u.put('beacon',Math.round(83.5+Math.cos(a)*58),Math.round(76+Math.sin(a)*58),4,2)},
 // 백제: 서쪽을 휘감는 큰 강, 동쪽은 반달 성벽, 남쪽에 큰 연못
 u=>{const{m,W,H,c}=u,rv=y=>22+Math.round(12*Math.sin((y-20)/34)+3*Math.sin(y/9+c));u.outline((x,y)=>x>rv(y)-6&&y>4&&((x-60)/101)**2+((y-74)/74)**2<1||x>rv(y)-6&&x<60&&y>3&&y<H-4,3);for(let y=3;y<H-3;y++)fillR(m,rv(y)-5,y,9,1,2);u.pool(84,108,21,11);u.isle(84,108,6,3.4);u.dry();
  for(const x of[46,66,102,124,142])u.road(x,26,2,x>130?84:112,1,1);for(const y of[26,48,70,90,124,136])u.road(38,y,y>120?92:116,3,1);u.road(82,22,4,70,6,1);u.road(82,124,4,26,6,1);u.road(56,92,3,34,1,1);u.road(109,92,3,34,1,1);u.road(83,118,2,8,1,1);u.pal(84,18);u.mid(84,71);u.plaza(68,64,32,14);u.decor('jeongja',84,109,5,3);u.lotus(84,108,18,8);u.put('pagodaBig',58,42,3,2);u.put('pagodaBig',112,42,3,2);u.mill(38,36);u.mill(37,116)},
 // 신라: 네모난 마을 구획, 한가운데 큰 무덤 언덕, 동북쪽 초승달 궁성
 u=>{const{m,W,H,c}=u;u.gx=58;u.outline((x,y)=>x>5&&x<162&&y>5&&(y<H-4)&&(x+y>22)&&(x-y<148)&&(y-x<128)&&(x+y<296),2);const by=x=>101+Math.round(2.2*Math.sin(x/10+c));for(let x=3;x<W-3;x++)fillR(m,x,by(x),1,3,2);
  u.each((x,y)=>{const d=Math.hypot(x-129.5,(y-24)*1.1);if(d>21&&d<24.4&&y>20&&Math.abs(x-129.5)>3)m.g[y*W+x]=3});u.dry();
  for(const x of[18,38,98,118,150])u.road(x,x>90&&x<140?56:x===150?52:24,2,x===150?84:138-(x>90&&x<140?56:24),1,1);u.road(56,20,4,130,6,1);for(const y of[24,42])u.road(12,y,86,3,1);for(const y of[56,84,116,136])u.road(12,y,142,3,1);u.road(98,24,2,34,1,1);u.road(128,28,4,30,6,1);u.pal(130,27);u.mid(58,85);u.plaza(44,79,28,13);
  u.park(61,59,37,24,()=>0,40,40);for(const[x,y,q]of[[67,64,1],[78,63,0],[88,64,1],[72,72,0],[83,72,1],[93,72,0],[67,80,1],[78,81,1],[89,81,0]])u.put(q?'bigmound':'mound',x,y,q?6:3,q?2:1);u.put('star',108,72,3,2);u.put('pagodaBig',28,70,3,2);u.put('pagodaBig',138,96,3,2);u.mill2(30,98);u.mill2(110,98)},
 // 가야: 강어귀의 섬 마을들. 긴 다리로 잇고, 쇠 녹이는 가마가 줄지어 있다
 u=>{const{m,W,H,c}=u,I=[[84,68,33,25],[84,128,31,19],[27,58,21,32],[29,118,21,19],[137,60,20,31],[137,118,21,19],[84,24,30,14]];u.outline((x,y)=>x>3&&x<W-4&&y>3&&y<H-4,1);u.each((x,y)=>{if(m.g[y*W+x]===0&&!I.some(([a,b,p,q])=>((x-a)/p)**2+((y-b)/q)**2+(vn(x/6,y/6,c+8)-.5)*.32<1))m.g[y*W+x]=2});fillR(m,74,H-14,20,11,0);u.dry();
  u.road(82,20,4,130,6,1);u.road(12,60,144,3,1);u.road(12,116,144,3,1);u.road(26,34,3,96,1,1);u.road(137,34,3,96,1,1);for(const[x,y,w]of[[58,76,52],[60,130,48],[62,48,44],[60,24,48],[12,46,32],[12,76,32],[120,44,34],[120,76,34],[14,126,30],[122,126,30]])u.road(x,y,w,2,1);for(const x of[64,102])u.road(x,48,2,30,1,1);u.pal(84,46);u.mid(84,62);u.plaza(72,56,24,12);
  for(const[x,y]of[[36,40],[20,70],[128,72],[146,42],[20,108],[146,110],[66,136]])u.put('furnace',x,y,3,2);u.park(60,28,48,8,(x,y)=>u.put('mound',x,y,3,1),7,6);u.mill(60,72);u.mill(107,72);u.mill(62,126);u.mill(108,126)},
 // 중국: 바둑판 도성. 해자 안쪽에 담으로 두른 구획과 넓은 큰길
 u=>{const{m,W,H}=u;u.outline((x,y)=>x>4&&x<163&&y>4&&y<H-5,5);for(const[a,b,w,h]of[[7,7,154,3],[7,137,154,3],[7,7,3,133],[158,7,3,133]])fillR(m,a,b,w,h,2);u.dry();const VX=[12,45,78,116,149],HY=[24,52,80,108,132];
  for(let i=0;i<4;i++)for(let j=0;j<4;j++){const x0=VX[i]+(i===2?14:4),x1=VX[i+1]-2-(i===1?0:0),y0=HY[j]+5,y1=HY[j+1]-2,mx=(x0+x1)>>1,my=(y0+y1)>>1;for(let x=x0;x<=x1;x++)for(const y of[y0,y1])if(Math.abs(x-mx)>2)m.g[y*W+x]=3;for(let y=y0;y<=y1;y++)for(const x of[x0,x1])if(Math.abs(y-my)>2)m.g[y*W+x]=3}
  for(const x of VX)if(x!==78)u.road(x,24,3,111,1,1);for(const y of HY)u.road(12,y,140,4,y===80?6:1);u.road(78,18,13,132,6,1);for(let i=0;i<4;i++)u.road(((VX[i]+(i===2?14:4)+VX[i+1]-2)>>1)-1,26,3,108,1,1);for(let j=0;j<4;j++)u.road(14,((HY[j]+5+HY[j+1]-2)>>1)-1,136,3,1);
  u.pal(84,18);u.mid(84,82);u.plaza(70,76,29,13);u.gx=84;for(const[x,y]of[[70,22],[98,22]])u.put('tower',x,y,4,2);u.put('tower',66,95,4,2);u.put('tower',103,95,4,2)},
 // 왜: 어긋난 다리를 지나 돌아 들어가는 이중 해자의 성, 대숲과 온천
 u=>{const{m,W,H,c}=u;u.gx=40;u.outline((x,y)=>x+y>26&&x-y<136&&y-x<118&&x+y<290&&x>4&&x<163&&y>4&&y<H-4,2);const box=(a,b,p,q,w)=>u.each((x,y)=>{const o=(vn(x/9,y/9,c+3)-.5)*3,i=x>a+o&&x<p+o&&y>b+o&&y<q+o,k=x>a+w+o&&x<p-w+o&&y>b+w+o&&y<q-w+o;if(i&&!k)m.g[y*W+x]=2});box(34,16,134,92,5);box(60,20,108,64,4);for(const[x,y,p,q]of[[128,118,9,6],[142,128,6,4]])u.pool(x,y,p,q);u.dry();
  u.road(38,98,4,52,6,1);u.road(14,98,140,3,1);u.road(20,30,3,106,1,1);u.road(14,50,28,3,1);u.road(46,50,3,26,1,1);u.road(38,50,10,3,1);u.road(46,72,80,3,1);u.road(118,28,3,46,1,1);u.road(118,46,36,3,1);u.road(148,46,3,82,1,1);u.road(82,44,4,31,6,1);u.road(20,116,96,3,1);u.road(60,98,2,38,1,1);u.road(92,98,2,38,1,1);u.road(20,134,96,2,1);u.road(114,98,2,38,1,1);u.pal(84,46);u.mid(60,99);u.plaza(48,93,26,12);
  for(const[x,y]of[[40,94],[22,46],[149,92]])u.put('redgate',x,y,1,1,1);u.mill(28,62);u.mill(28,74);u.spring(128,118);u.spring(142,128);u.grove(68,120,14,10);u.grove(6,64,12,26);u.grove(124,54,10,14);u.park(98,122,14,9,(x,y)=>u.put('stonegarden',x,y,5,2),12,7)}
];
const HOMES=[['stoneh',.45],['hut',.85],['thatch',.4],['thatch',.5],['stilt',.75],['two',.7],['steep',.8]];
function makeTown(c){const C_=CASTLES[c],ni=C_.ni,r=rng(c*5501+3),W=168,H=150,m=newMap('town',W,H,c+11,wp(c),0),N=NATIONS[ni],port=C_.port,B=buildings(c);Object.assign(m,{c,name:C_.name,safe:1,spin:[],amb:[]});
 const IN=new Uint8Array(W*H).fill(1),R=new Uint8Array(W*H);let wet=null;const horses=[],mills=[],at=(x,y)=>x<0||y<0||x>=W||y>=H?3:m.g[y*W+x];
 const u={m,W,H,c,ni,r,gx:84,in:(x,y)=>x>=0&&y>=0&&x<W&&y<H&&IN[y*W+x]===1,each:f=>{for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(IN[y*W+x])f(x,y)},
  outline(f,t,ext){for(let y=0;y<H;y++)for(let x=0;x<W;x++)IN[y*W+x]=f(x,y)||(Math.abs(x-u.gx+.5)<8&&y>H-24&&y<H-3)?1:0;for(let y=0;y<H;y++)for(let x=0;x<W;x++){if(IN[y*W+x])continue;const q=t+(ext?ext(x,y):0);let n=0;for(let b=-q;b<=q&&!n;b++)for(let a=-q;a<=q;a++)if(a*a+b*b<=q*q+1&&u.in(x+a,y+b)){n=1;break}if(n)m.g[y*W+x]=3;else R[y*W+x]=9}},
  pool(x,y,a,b){for(let j=Math.floor(y-b-2);j<y+b+3;j++)for(let i=Math.floor(x-a-2);i<x+a+3;i++)if(u.in(i,j)&&((i-x)/a)**2+((j-y)/b)**2+(vn(i/4,j/4,c+9)-.5)*.3<1)m.g[j*W+i]=2},isle(x,y,a,b){for(let j=Math.floor(y-b);j<=y+b;j++)for(let i=Math.floor(x-a);i<=x+a;i++)if(((i-x)/a)**2+((j-y)/b)**2<1){m.g[j*W+i]=0;R[j*W+i]=1}},
  dry(){if(port){fillR(m,150,3,18,H-6,2);for(let y=3;y<H-3;y++)for(let x=145;x<W;x++){R[y*W+x]=0;if(x<150&&!IN[y*W+x]){IN[y*W+x]=1;if(y>70&&y<84)m.g[y*W+x]=0}}}wet=m.g.slice()},
  road(x,y,w,h,k,v,force){const ok=(i,j)=>i>1&&j>1&&i<W-2&&j<H&&(force||IN[j*W+i]&&at(i,j)!==3||IN[j*W+i]&&wet[j*W+i]===2)&&!(port&&i>149);for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(ok(i,j)&&at(i,j)!==6)m.g[j*W+i]=k;const n=v?h:w;let a=-1;for(let q=0;q<=n;q++){let hit=0;if(q<n)for(let p=0;p<(v?w:h);p++){const i=v?x+p:x+q,j=v?y+q:y+p;if(ok(i,j)&&wet[j*W+i]===2)hit=1}if(hit){if(a<0)a=q}else if(a>=0){const l=q-a+2,bw=v?w:l,bh=v?l:h,X=v?x:x+a-1,Y=v?y+a-1:y,id=bw*100+bh;obj(m,'br'+id+(v?'v':''),()=>PROP.bridge(id,v),(X+bw/2)*T,(Y+bh)*T+6,{flat:1});a=-1}}},
  pal(x,y){u.px=x;u.py=y},mid(x,y){u.mx=x;u.my=y},plaza(x,y,w,h){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(u.in(i,j)&&(at(i,j)===0||at(i,j)===1)&&wet[j*W+i]!==2)m.g[j*W+i]=6;u.pz=[x,y,w,h]},
  mill(x,y){mills.push([x,y])},mill2(x,y){mills.push([x,y,1])},
  put(k,x,y,w,h,pass_){for(let j=y-h-2;j<=y+1;j++)for(let i=x-(w>>1)-1;i<=x+(w>>1)+1;i++)if(!u.in(i,j)||(!pass_&&(at(i,j)!==0||m.b[j*W+i])))return false;if(!pass_)blockR(m,x-(w>>1),y-h+1,w,h);for(let j=y-h-2;j<=y+1;j++)for(let i=x-(w>>1)-1;i<=x+(w>>1)+1;i++)R[j*W+i]=1;obj(m,k,()=>PROP[k](0),x*T+12,(y+1)*T-2,{sh:0,smoke:k==='furnace'?[0,62]:0});return true},
  decor(k,x,y,w,h){obj(m,k+ni,()=>PROP[k](ni),x*T+12,y*T+6,{sh:0});blockR(m,x-(w>>1),y-h,w,h)},lotus(x,y,a,b){for(let i=0,n=0;i<90&&n<18;i++){const X=Math.round(x+(r()*2-1)*a),Y=Math.round(y+(r()*2-1)*b);if(at(X,Y)===2&&at(X+1,Y)===2&&at(X-1,Y)===2){n++;obj(m,'lot'+n%2,()=>PROP.lotus(n%2),X*T+12,Y*T+16,{flat:1})}}},
  park(x,y,w,h,f,sx,sy){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(at(i,j)===0&&!R[j*W+i])R[j*W+i]=2;let k=0;for(let j=y+4;j<y+h;j+=sy)for(let i=x+4;i<x+w-3;i+=sx)f(i+(r()*2|0),j,k++)},
  pasture(x,y,w,h){for(let j=y-1;j<=y+h+1;j++)for(let i=x-1;i<=x+w;i++)if(!u.in(i,j)||at(i,j)===2||at(i,j)===3)return;for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(at(i,j)===0)R[j*W+i]=1;for(let i=x;i+2<=x+w;i+=2)for(const j of[y,y+h-1])if(at(i,j)===0&&at(i+1,j)===0){blockR(m,i,j,2,1);obj(m,'fence',()=>PROP.fence(),(i+1)*T,(j+1)*T-3,{sh:0})}for(let i=0;i<4;i++)horses.push([x+3+i*2.6,y+3+(i%2)*3]);u.put('haystack',x+w-4,y+4,2,1,0)},
  spring(x,y){for(const[a,b]of[[-4,-3],[3,-3],[-6,1],[6,1],[0,5]]){const X=Math.round(x+a),Y=Math.round(y+b);obj(m,'rock'+(X&1),()=>PROP.rock(X&1),X*T+12,Y*T+20,{sh:0,smoke:[0,6]});m.b[Y*W+X]=1}for(let i=0;i<4;i++)obj(m,'mist',()=>PROP.mist(),(x-3+i*2)*T,(y+(i%2)*2)*T,{flat:1,smoke:[0,4],sh:0})},
  grove(x,y,w,h){for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(u.in(i,j)&&at(i,j)===0&&!m.b[j*W+i]){R[j*W+i]=2;if((i*3+j*5+(r()*2|0))%4===0){const v=r()*3|0;m.b[j*W+i]=1;obj(m,'Tbamboo'+v,()=>TREE.bamboo(v),i*T+12,j*T+20,{sh:12})}}},dockside(){}};
 PLANS[ni](u);const gx=u.gx,px=u.px,py=u.py,q0=(x,y)=>y*W+x;
 // 정문과 궁
 fillR(m,gx-9,H-3,18,3,3);fillR(m,gx-3,H-6,6,6,6);obj(m,'gate'+ni,()=>gate(ni),gx*T,H*T-2,{sh:0});blockR(m,gx-3,H-4,2,4);blockR(m,gx+1,H-4,2,4);m.exits.push({x:gx-1,y:H-2,w:2,h:2,to:{k:'field',c},label:'성문 밖'});m.spawn=[gx*T,(H-7)*T];
 for(let j=py-9;j<py+1;j++)for(let i=px-6;i<px+6;i++)R[q0(i,j)]=1;fillR(m,px-6,py,12,2,6);fillR(m,px-1,py-1,2,1,6);obj(m,'pal'+ni,()=>palace(ni),px*T,py*T+6,{sh:0});blockR(m,px-4,py-6,8,6);blockR(m,px-1,py-1,2,1,0);Object.assign(B[0],{x:px-1,y:py});m.exits.push({x:px-1,y:py-1,w:2,h:1,to:{k:'room',c,h:0},label:'궁',kind:'lord',bld:1});
 if(port){let x=149;while(x>20&&at(x,76)!==1&&at(x,76)!==6)x--;u.road(x,75,150-x,4,1,0,1);fillR(m,145,73,5,8,1);for(let y=70;y<84;y++)for(let i=143;i<150;i++)R[q0(i,y)]=1;obj(m,'dock',()=>PROP.dock(),151*T+12,78*T,{flat:1});obj(m,'boat0',()=>boat('s',0),156*T,78*T,{sh:0})}
 const RR=flow(m,m.spawn[0]/T|0,m.spawn[1]/T|0),RD=(x,y)=>{const g=at(x,y);return(g===1||g===6)&&!m.b[q0(x,y)]&&(RR[q0(x,y)]>=0||wet[q0(x,y)]===1)},gr=(x,y)=>at(x,y)===0&&!m.b[q0(x,y)]&&!R[q0(x,y)];
 // 집터: 풀밭이면서 문 앞에서 길까지 곧게 닿는 자리를 찾는다
 const link=(x,y)=>{let best=null;for(const[a,b,L]of[[-1,0,11],[1,0,11],[0,1,8],[0,-1,0]])for(let l=1;l<=L;l++){const X=x+a*l,Y=y+b*l;if(RD(X,Y)){if(!best||l<best[2])best=[a,b,l];break}if(at(X,Y)!==0||m.b[q0(X,Y)]||R[q0(X,Y)]===1)break}return best},
 lot=(x,y,mg=0)=>{if(x<6||y<9||x>W-7||y>H-6)return null;for(let j=y-4-mg;j<=y+1;j++)for(let i=x-3-mg;i<=x+3+mg;i++)if(!gr(i,j))return null;return link(x,y)},
 claim=(x,y,l)=>{for(let j=y-4;j<=y;j++)for(let i=x-3;i<=x+3;i++)R[q0(i,j)]=3;blockR(m,x-2,y-2,5,2);m.b[q0(x,y-1)]=0;for(let k=0;k<=l[2];k++){const X=x+l[0]*k,Y=y+l[1]*k;for(const[a,b]of l[0]?[[0,0],[0,1]]:[[0,0],[1,0]])if(at(X+a,Y+b)===0&&!m.b[q0(X+a,Y+b)])m.g[q0(X+a,Y+b)]=1}},
 all=[];for(let y=9;y<H-6;y++)for(let x=6;x<W-6;x++)if(at(x,y)===0&&!R[q0(x,y)])all.push([x,y,Math.hypot(x-u.mx,y-u.my),r()]);
 const holes=[];for(const far of[[42,48],[30,34],[18,20],[0,8]]){for(const[x,y,d]of all.slice().sort((a,b)=>a[3]-b[3])){if(holes.length>2)break;if(d<far[0]||holes.some(h=>Math.hypot(h[0]-x,h[1]-y)<far[1]))continue;const l=lot(x,y,1);if(l){const q=holes.length,D=dungeon(c,3+q),k=['sewer','ruin','tomb'][q];holes.push([x,y]);claim(x,y,l);obj(m,k,()=>PROP[k](),x*T+12,y*T+4,{sh:0});m.exits.push({x,y:y-1,w:1,h:1,to:{k:'dun',c,d:3+q,f:0},label:D.name,lv:D.lv,d:3+q})}}}
 const HM=HOMES[ni],build=(b,x,y,l)=>{b.x=x;b.y=y;claim(x,y,l);const v=b.h%4,home=b.kind==='home';if(home&&(b.mill||h2(b.h,c,3)<HM[1])){const k=b.mill?'thatch':HM[0];obj(m,'M'+k+v+(k==='two'||k==='steep'?ni:''),()=>k==='thatch'?thatch(v):HOUSE[k](v,ni),x*T+12,y*T+4,{sh:0,smoke:k==='two'?0:[20,60]})}else{const sk=home?'plain':b.kind;obj(m,'H'+ni+sk+(v&1),()=>house(ni,sk,v),x*T+12,y*T+4,{sh:0,smoke:b.kind==='smith'?[-45,58]:0})}m.exits.push({x,y:y-1,w:1,h:1,to:{k:'room',c,h:b.h},label:home?'':PLACE[b.kind][0],kind:b.kind,bld:1})};
 const homes=B.filter(b=>b.kind==='home');mills.forEach(([x,y,flat],i)=>{const b=homes[i];for(let k=0;k<40;k++){const X=x+(k%9)*(k&1?1:-1),Y=y-(k/9|0),l=lot(X,Y);if(!l)continue;let best=null;for(let a=-9;a<10;a++)for(let e=-4;e<5;e++)if(at(X+a,Y+e)===2&&wet[q0(X+a,Y+e)]===2&&Math.abs(a)>3){const d=Math.abs(a)+Math.abs(e)*2;if(!best||d<best[2])best=[X+a,Y+e,d]}if(!best)continue;b.mill=1;build(b,X,Y,l);m.spin.push({x:best[0]*T+(best[0]<X?18:6),y:best[1]*T+14});return}});
 const near=all.slice().sort((a,b)=>a[2]+a[3]*20-b[2]-b[3]*20),wide=all.slice().sort((a,b)=>a[3]-b[3]);let ia=0,ib=0;for(const b of B.slice(1)){if(b.x!=null)continue;const L=b.kind==='home'?wide:near;for(let k=b.kind==='home'?ib:ia;k<L.length;k++){const l=lot(L[k][0],L[k][1]);if(b.kind==='home')ib=k+1;else ia=k+1;if(l){build(b,L[k][0],L[k][1],l);break}}}m.blds=B;
 // 살림과 꾸밈
 const free=(x,y,w=1,h=1)=>{for(let j=y;j<y+h;j++)for(let i=x;i<x+w;i++)if(at(i,j)!==0||m.b[q0(i,j)]||R[q0(i,j)]===1||R[q0(i,j)]===9||R[q0(i,j)]===3)return false;return true},pr=(k,x,y,v=0,o={})=>{m.b[q0(x,y)]=1;obj(m,k+v,()=>PROP[k](v),x*T+12,y*T+20,{sh:12,...o})},door=(x,y)=>m.exits.some(e=>Math.abs(e.x-x)<4&&y>=e.y-1&&y<e.y+5);
 {const[x,y,w,h]=u.pz;for(const j of[y+2,y+h-2])for(let i=x+2;i<x+w-1;i+=5){let ok=Math.abs(i-u.mx)>3&&!door(i,j);for(let a=-2;a<3;a++)for(let b=-1;b<2;b++)if(at(i+a,j+b)!==6||m.b[q0(i+a,j+b)])ok=false;if(ok){const v=(i+j+c)%3;pr('stall',i,j,v);blockR(m,i-1,j,3,1)}}for(const[k,a]of[['well',3],['pagoda',w-4]]){const X=x+a,Y=y+(h>>1);if(at(X,Y)===6&&!m.b[q0(X,Y)]&&Math.abs(X-u.mx)>3&&!door(X,Y))pr(k,X,Y)}}
 pr('totem',gx-5,H-8);pr('totem',gx+4,H-8);for(const a of[-8,-6,5,7])if(free(px+a,py+1))pr('flag',px+a,py+1,ni);
 for(let y=12;y<H-8;y+=9)for(let x=6;x<W-6;x++)if(at(x,y)===0&&(at(x+1,y)===6||at(x-1,y)===6)&&free(x,y)&&!door(x,y))pr('lamp',x,y);
 for(const[x,y]of near.slice(200))if(free(x-2,y-2,5,4)&&!door(x,y)){blockR(m,x-1,y,3,1);obj(m,'godtree',()=>PROP.godtree(),x*T+12,y*T+22,{sh:30});break}
 const farm=[0,.4,1,1,.7,.8,1][ni];for(let i=0,n=0;i<700&&n<26*farm;i++){const x=6+(r()*(W-16)|0),y=12+(r()*(H-26)|0);if(!free(x-1,y-1,6,5)||door(x,y))continue;n++;if(n%3===0&&ni>1){fillR(m,x,y,4,3,2);for(const[a,b]of[[.9,1.2],[2.1,1.2],[3.2,1.2],[.9,2.4],[2.1,2.4],[3.2,2.4]])obj(m,'rice',()=>PROP.rice(),(x+a)*T,(y+b)*T,{flat:1})}else{const v=n%3;obj(m,'gar'+v,()=>PROP.garden(v),(x+1.5)*T,(y+2)*T,{flat:1});blockR(m,x,y,3,2)}}
 for(let i=0,n=0;i<900&&n<54;i++){const x=5+(r()*(W-12)|0),y=9+(r()*(H-18)|0),k=ni===0?(n%3?3:2):n%5<2?1:n%5<4?2:3;if(!free(x-1,y-1,3,3)||door(x,y))continue;n++;pr(['','hay','pots','rock'][k],x,y,k===3?n%3:0)}
 // 일을 맡기는 사람: 앞 다섯은 저잣거리 둘레, 나머지는 성 곳곳
 const reach=flow(m,m.spawn[0]/T|0,m.spawn[1]/T|0),folk=townFolk(c),fo=folk.filter(f=>f.k==='folk'),pts=[];m.npcs=fo;
 const roads=[];for(let y=12;y<H-10;y++)for(let x=6;x<W-8;x++){if(!RD(x,y)||reach[q0(x,y)]<0||door(x,y)||port&&x>143)continue;let o=0;for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)if(!pass(m,x+a,y+b)||wet[q0(x+a,y+b)]===2)o++;if(!o)roads.push([x,y,Math.hypot(x-u.mx,y-u.my),r()])}roads.sort((a,b)=>a[3]-b[3]);
 fo.forEach((f,i)=>{for(const g of[[30,9,16],[45,5,9],[999,2,4]]){const p=roads.find(p=>(i>4||p[2]<g[0])&&!pts.some(q=>Math.hypot(q[0]-p[0],q[1]-p[1])<(i<5?g[1]:g[2])));if(p){pts.push(p);f.x=p[0]*T+12;f.y=p[1]*T+14;break}}});
 if(port){const f=folk.find(f=>f.k==='sail');f.x=148*T+12;f.y=73*T+14;m.npcs.push(f);m.land=[146*T,78*T]}
 for(const f of m.npcs)m.b[q0(f.x/T|0,f.y/T|0)]=1;
 const nd=new Uint8Array(W*H);for(const e of m.exits)for(let y=e.y-1;y<e.y+6;y++)for(let x=e.x-4;x<e.x+5;x++)if(x>=0&&y>=0&&x<W&&y<H)nd[q0(x,y)]=1;const dens=[.5,.68,.57,.6,.62,.62,.52][ni];
 for(let i=0;i<5200;i++){const x=3+(r()*(W-6)|0),y=4+(r()*(H-9)|0);if(free(x,y)&&R[q0(x,y)]!==2&&!nd[q0(x,y)]&&vn(x/6,y/6,c+5)>dens)tree(m,r,ni,x,y)}
 // 성벽 바깥은 숲으로 막는다
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++)if(R[q0(x,y)]===9&&at(x,y)===0){if(r()<.3)tree(m,r,ni,x,y);m.b[q0(x,y)]=1}
 for(const[x,y]of horses)if(pass(m,x|0,y|0))m.amb.push({amb:'horse',x:x*T,y:y*T,fl:1,w:0,vx:0,vy:0,nx:r()*3,id:'h',say:0});
 for(let i=0;i<64;i++){const p=i<48?roads[(r()*roads.length)|0]:null;let x,y;if(p){[x,y]=p}else for(let k=0;k<60;k++){x=6+(r()*(W-12)|0);y=12+(r()*(H-24)|0);if(reach[q0(x,y)]>0&&pass(m,x,y))break}if(!pass(m,x,y))continue;const t=i<44?'man':i<56?(i&1?'hen':'hen2'):i&1?'dog':'dog2';m.amb.push({amb:t,x:x*T+12,y:y*T+12,fl:1,w:0,vx:0,vy:0,nx:r()*3,look:{k:'folk',look:((i%40)+1)*7919+c},id:'w'+(i%40),say:0})}
 return m}
// 성 안에서 찾을 것과 달아난 닭
function townProps(m,Q,mask){m.finds=[];m.amb=(m.amb||[]).filter(a=>!a.q);if(m.k!=='town')return;for(const id in Q){const q=quest(+id);if(q.c!==m.c||(q.t!=='find'&&q.t!=='catch')||Q[id]>=q.n)continue;const r=rng(q.id*37+1),D=m.reach||(m.reach=flow(m,m.spawn[0]/T|0,m.spawn[1]/T|0));for(let i=0;i<q.n;i++){let x,y,k=0;do{x=6+(r()*(m.w-14)|0);y=26+(r()*112|0)}while((D[y*m.w+x]<0||m.g[y*m.w+x]===2||m.exits.some(e=>Math.abs(e.x-x)<3&&Math.abs(e.y-y)<3))&&k++<400);if((mask[id]||0)>>i&1)continue;if(q.t==='find')m.finds.push({id:+id,i,x:x*T+12,y:y*T+14,n:q.it});else m.amb.push({amb:'hen',q:+id,i,x:x*T+12,y:y*T+12,fl:1,w:0,vx:0,vy:0,nx:0,id:'q',say:0})}}}
function makeRoom(c,h){const B=h>=900?{kind:'home',npc:{k:'home',role:'새 이웃',n:pick(rng(h),SUR)+pick(rng(h*3),GIV),look:h*37,i:h}}:buildings(c)[h],K=PLACE[B.kind],W=15,H=12,m=newMap('room',W,H,c*31+h,{g:'#8fae62',p:'#d9c391',wall:'#8d8478',f:K[1]},5);Object.assign(m,{c,hid:h,kind:B.kind,name:CASTLES[c].name+' '+K[0],safe:1,rug:K[2],stone:/smith|shrine|rise/.test(B.kind),amb:[],indoor:1});fillR(m,0,0,W,3,3);fillR(m,0,0,1,H,3);fillR(m,W-1,0,1,H,3);fillR(m,0,H-1,W,1,3);fillR(m,7,H-1,1,1,5);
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

function makeDun(c,d,f){const D=dungeon(c,d),r=rng(D.i*1009+f*71+1),W=52,H=52,th=D.th,m=newMap('dun',W,H,D.i*7+f,{g:th[1],p:th[2],f:th[2],wall:th[1],w:th[0]==='용암굴'?'#f0783a':'#4a8aa5'},3);Object.assign(m,{c,d,f,D,name:D.name+' '+(f+1)+'층',lv:D.lv+f*(D.step||1),sp:D.sp,dry:1,dark:.62,floor:/무덤|사당|절터|병영|폐광|감옥|수로|곳간|통로/.test(th[0])});m.moss=/숲|대숲|버섯|사당/.test(th[0]);
 const R=[];for(let i=0;i<60&&R.length<10;i++){const w=6+(r()*6|0),h=6+(r()*5|0),x=3+(r()*(W-w-6)|0),y=4+(r()*(H-h-7)|0);if(R.some(q=>x<q.x+q.w+2&&x+w+2>q.x&&y<q.y+q.h+3&&y+h+3>q.y))continue;R.push({x,y,w,h,cx:x+(w>>1),cy:y+(h>>1)})}
 R.forEach((q,i)=>{fillR(m,q.x,q.y,q.w,q.h,5);if(i){const o=R.slice(0,i).sort((a,b)=>Math.hypot(a.cx-q.cx,a.cy-q.cy)-Math.hypot(b.cx-q.cx,b.cy-q.cy))[0];carve(m,r,q.cx,q.cy,o.cx,o.cy,5,3)}});
 const s=R[0],far=R.slice(1).sort((a,b)=>Math.hypot(b.cx-s.cx,b.cy-s.cy)-Math.hypot(a.cx-s.cx,a.cy-s.cy)),e=far[0];
 R.forEach((q,i)=>{if(i&&q!==e&&r()<.4)for(let j=0;j<5;j++){const x=q.x+1+(r()*(q.w-3)|0),y=q.y+1+(r()*(q.h-3)|0);if(Math.abs(x-q.cx)>1&&Math.abs(y-q.cy)>1)fillR(m,x,y,2,1,2)}for(const[x,y]of[[q.x,q.y+1],[q.x+q.w-1,q.y+1],[q.x,q.y+q.h-1],[q.x+q.w-1,q.y+q.h-1]]){if(G_(m,x,y)!==5||[[1,0],[-1,0],[0,1],[0,-1]].filter(([a,b])=>G_(m,x+a,y+b)===3).length<2)continue;const t=r();m.b[y*W+x]=1;if(t<.4)obj(m,'pil'+th[1],()=>PROP.pillar(0,th[2]),x*T+12,y*T+20,{sh:9});else if(t<.75)obj(m,'cry'+th[3],()=>PROP.crystal(0,th[3]),x*T+12,y*T+20,{sh:9,glow:th[3]});else obj(m,'lamp0',()=>PROP.lamp(),x*T+12,y*T+20,{sh:9,glow:'#ffcf5a'})}});
 obj(m,'st1',()=>PROP.stairs(1),s.cx*T+12,s.cy*T+17,{flat:1,glow:'#fff2c8'});m.exits.push({x:s.cx,y:s.cy,w:1,h:1,to:f?{k:'dun',c,d,f:f-1,back:1}:{k:d>2?'town':'field',c,d},label:f?'위층':'밖으로'});m.spawn=[s.cx*T+12,(s.cy+2)*T];
 m.chests=[];R.forEach((q,i)=>{if(!i||q===e||r()>.38||m.chests.length>2)return;const x=q.x+(q.w>>1),y=q.y;if(G_(m,x,y-1)!==3||m.b[y*W+x])return;m.b[y*W+x]=1;const o={key:'chest0',f:()=>PROP.chest(0),x:x*T+12,y:y*T+20,sh:11,glow:'#ffcf5a'};m.objs.push(o);m.chests.push(o)});
 m.last=f===D.floors-1;m.end=[e.cx*T+12,e.cy*T+12];if(!m.last){obj(m,'st0',()=>PROP.stairs(0),e.cx*T+12,e.cy*T+17,{flat:1,glow:th[3]});m.exits.push({x:e.cx,y:e.cy,w:1,h:1,to:{k:'dun',c,d,f:f+1},label:'아래층'})}m.back=[e.cx*T+12,(e.cy+2)*T];m.max=D.band?28:20;return m}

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
const buildMap=t=>applyEdits(baseMap(t)),baseMap=t=>t.k==='town'?makeTown(t.c):t.k==='room'?makeRoom(t.c,t.h):t.k==='field'?makeField(t.c):t.k==='dun'?makeDun(t.c,t.d,t.f):t.k==='sea'?makeSea():makeTrial(t.t);
function chunk(m,x,y){const k=x+','+y;let c=m.chunks.get(k);if(!c){c=paintChunk(m,x,y);m.chunks.set(k,c)}return c}
// 길찾기: 목표에서 거리를 퍼뜨린다
function flow(m,tx,ty){const D=new Int16Array(m.w*m.h).fill(-1),q=[ty*m.w+tx];D[q[0]]=0;for(let i=0;i<q.length;i++){const a=q[i],x=a%m.w,y=a/m.w|0;for(const[dx,dy]of[[1,0],[-1,0],[0,1],[0,-1]]){const X=x+dx,Y=y+dy,b=Y*m.w+X;if(pass(m,X,Y)&&D[b]<0){D[b]=D[a]+1;q.push(b)}}}return D}

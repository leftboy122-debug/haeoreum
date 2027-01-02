// 무대를 지어내는 틀: 씨앗(seed)이 같으면 늘 같은 무대가 나온다.
// 길목(A)마다 할 일이 하나씩 놓이고, 길목 사이는 반드시 걸어서 갈 수 있다.
import {T,scene,G,box,cyl,mat,glow,lamp,block} from './core.js?v=1c3d54be';
import {stand,tree,rock,reed,pillar,stoneLamp,plantPic} from './maps.js?v=1c3d54be';
const TH={
 mount:{f:'g',p:'d',day:1.9,sky:0x7f9cb4,amb:[0xf0e8dc,.85],sun:1,far:'g',tr:[0,2],de:[['cairn',1.3],['candle',1.2]],rk:1},
 forest:{f:'g',p:'d',day:1.9,sky:0x24405a,amb:[0xbcd0e8,.8],sun:1,tr:[0,1],de:[['canola',.9],['camellia',1.6]],rk:1},
 night:{f:'g',p:'s',day:1.25,sky:0x121c3c,amb:[0xa0b0e8,.82],moon:1,tr:[0,1],de:[['lantern',1.5],['candle',1.3]],rk:1,lit:1},
 shore:{f:'a',p:'p',sky:0x8ab0cc,amb:[0xfff0dc,.88],sun:1,far:'r',tr:[0,0],de:[['coral',1],['netrack',1.8],['boat',1.6]],rk:1},
 gloom:{f:'a',p:'p',sky:0x101626,amb:[0x98a8dc,.72],moon:1,far:'r',tr:[0,0],de:[['firelit',1.5],['netrack',1.8]],rk:1,lit:1},
 village:{f:'e',p:'s',sky:0xa89a9c,amb:[0xf8e8d8,.85],sun:1,tr:[1,0],de:[['onggi',1.2],['jangseung',2.3],['camp',1.2],['haybarn',2.6]],rk:0},
 court:{f:'s',p:'q',sky:0x6c7ca8,amb:[0xf0e8f0,.82],sun:1,tr:[1,1],de:[['haetae',1.5],['ribbon',2.9],['incense',1.4]],rk:0},
 field:{f:'t',p:'d',sky:0x88a8c0,amb:[0xf8f0dc,.85],sun:1,tr:[1,0],de:[['teabush',1],['canola',1]],rk:0},
 basalt:{f:'g',p:'b',day:2,sky:0x86b0cc,amb:[0xf4ecdc,.85],sun:1,far:'b',tr:[0,0],de:[['canola',1],['dolh',1.5],['camellia',1.7]],rk:2},
 snow:{f:'n',p:'p',sky:0xa8c0dc,amb:[0xd8e8ff,.9],sun:1,tr:[2,2],de:[['flintfire',1.3]],rk:1},
 spirit:{f:'h',p:'l',sky:0x2c2450,amb:[0xd8c8ff,.88],moon:1,far:'h',tr:null,de:[['lotus',1.5],['candle',1.4],['camellia',1.5]],rk:0,lit:1},
 sea:{f:'u',p:'q',sky:0x0a3040,amb:[0x90d0e0,.86],moon:1,far:'u',tr:null,de:[['coral',1.2],['arch',2.8]],rk:1},
 blossom:{f:'l',p:'s',sky:0x8a78a8,amb:[0xf8e4f0,.9],sun:1,tr:[1,1],de:[['canola',1],['camellia',1.7],['lotus',1.3]],rk:0},
 star:{in:1,f:'c',p:'c',w:'w_sky',sky:0x05071a,amb:[0x98a8f0,.72],de:[['lantern',1.3],['lotus',1.2]],rk:0},
 cave:{in:1,f:'v',p:'v',w:'w_cave',sky:0x06070e,amb:[0x98a4d0,.78],de:[['brazier',1.2],['candle',1.3]],rk:1},
 ice:{in:1,f:'n',p:'n',w:'w_cliff',sky:0x0a1420,amb:[0xa8c8f0,.85],de:[['flintfire',1.2]],rk:1},
 tomb:{in:1,f:'s',p:'s',w:'w_star',sky:0x07070f,amb:[0xa8a0d8,.8],de:[['candle',1.3],['incense',1.3],['onggi',1.1]],rk:0,pil:1},
 hall:{in:1,f:'y',p:'w',w:'w_beige',sky:0x120c10,amb:[0xd8c0a8,.75],de:[['screen',1.9],['vase',1.5],['lantern',1.5]],rk:0,pil:1},
 clinic:{in:1,f:'w',p:'w',w:'w_plaster',sky:0x0c1014,amb:[0xc8d0e0,.75],de:[['monstera',1.4],['lantern',1.4]],rk:0},
 vault:{in:1,f:'k',p:'k',w:'w_brick',sky:0x07090f,amb:[0x98a8c8,.72],de:[['crate',1],['lantern',1.4]],rk:0},
 palnight:{f:'f',p:'s',sky:0x141c3a,amb:[0xa8b4ec,.84],moon:1,far:'g',tr:[0,2],de:[['stonelamp',1.9],['haetae',1.5],['palwall',1.9],['throneb',4.6]],rk:0,lit:1},
 snownight:{f:'n',p:'j',sky:0x1a2444,amb:[0xb0c0f4,.84],moon:1,tr:[2,0],de:[['gaslamp',2.9],['palwall',1.9],['redlib',4.4],['newsstand',1.6]],rk:0,lit:1},
 shanghai:{f:'j',p:'f',sky:0x241c34,amb:[0xd8b8d0,.84],moon:1,far:'j',tr:null,de:[['bankb',4.8],['shophouse',4.2],['gaslamp',2.9],['rickshaw',1.5],['shophouse',4.2]],rk:0,lit:1},
 harbor:{f:'z',p:'j',sky:0x8a90a8,amb:[0xf4e0d4,.86],sun:1,far:'r',tr:null,de:[['warehouse',3.6],['goldcrate',1],['crane',3],['onggi',1.1],['gaslamp',2.8]],rk:0},
 hill:{f:'g',p:'f',day:1.9,sky:0xd09a78,amb:[0xffe8d0,.88],sun:1,tr:[1,0],de:[['gravest',1.2],['canola',.9],['gravest',1.1]],rk:0},
 lab:{in:1,f:'w',p:'w',w:'w_plaster',sky:0x0c1014,amb:[0xd0d4e0,.78],de:[['filecab',1.9],['monstera',1.4],['crate',1]],rk:0},
 office:{in:1,f:'i',p:'i',w:'w_redbrick',sky:0x120c10,amb:[0xe0c8a8,.78],de:[['press',1.7],['filecab',1.9],['crate',1]],rk:0},
 study:{in:1,f:'R',p:'i',w:'w_damask',sky:0x100c10,amb:[0xe0c8a8,.78],de:[['filecab',2],['vase',1.5],['gramo',1.6],['ilwol',2]],rk:0},
 bankhall:{in:1,f:'m',p:'m',w:'w_bank',sky:0x0e0e14,amb:[0xd8d4d0,.8],de:[['filecab',1.9],['monstera',1.4],['gaslamp',2.5]],rk:0,pil:1},
 tunnel:{in:1,f:'B',p:'B',w:'w_tunnel',sky:0x07070c,amb:[0xa8a0b8,.76],de:[['crate',1],['lantern',1.3]],rk:1},
 throne:{in:1,f:'i',p:'i',w:'w_palace',sky:0x0c0e1c,amb:[0xb0b4e0,.8],de:[['incense',1.5],['lantern',1.5],['thronest',2]],rk:0,pil:1},
 archive:{in:1,f:'R',p:'i',w:'w_drawers',sky:0x0c0810,amb:[0xe0c090,.78],de:[['filecab',2],['lantern',1.5]],rk:0},
 digsite:{f:'d',p:'e',sky:0x121a30,amb:[0xa8b4e0,.84],moon:1,far:'d',tr:null,de:[['digjar',1.3],['excavtent',2.4],['crate',1],['gaslamp',2.6]],rk:1,lit:1},
 digsnow:{f:'n',p:'e',sky:0x1a2440,amb:[0xb0c0f4,.86],moon:1,tr:[2,2],de:[['excavtent',2.4],['excavpit',1.1],['crate',1]],rk:1,lit:1},
 jnight:{f:'f',p:'s',sky:0x141c3a,amb:[0xa8b4ec,.84],moon:1,far:'g',tr:[0,2],de:[['stonelamp',1.9],['haetae',1.5],['palwall',1.9],['pavilion',3]],rk:0,lit:1},
 obsnight:{f:'f',p:'s',sky:0x0a1230,amb:[0x98a8f0,.82],moon:1,far:'f',tr:null,de:[['armillary',1.9],['sundial',1.3],['stonelamp',1.9],['telescope',1.8]],rk:0,lit:1},
 mugyef:{f:'g',p:'s',day:1.9,sky:0xb0a0c0,amb:[0xfff0ec,.9],sun:1,tr:[0,1],de:[['peachtree',2.9],['peachtree',2.5],['pavilion',3],['scrollrack',1.5]],rk:1},
 mugyen:{f:'g',p:'s',day:1.25,sky:0x1a1c40,amb:[0xb4b0ec,.86],moon:1,tr:[0,1],de:[['peachtree',2.7],['stonelamp',1.8],['mugyerock',1.9]],rk:1,lit:1},
 dream:{f:'h',p:'l',sky:0x3a2c5c,amb:[0xe8d0f8,.92],moon:1,far:'h',tr:null,de:[['peachtree',2.9],['lotus',1.4],['peachtree',2.4]],rk:1,lit:1},
 steppe:{f:'Y',p:'d',sky:0xa0aec0,amb:[0xe8e8f0,.88],sun:1,tr:null,de:[['ger',2.3],['oxcart',1.5],['firewood',.9]],rk:1},
 sfield:{f:'t',p:'d',sky:0xb0a890,amb:[0xfff0d4,.88],sun:1,tr:[1,0],de:[['oxcart',1.5],['granary',2.5],['canola',1]],rk:0},
 smarket:{f:'Y',p:'j',sky:0xa89c90,amb:[0xf8e8d8,.86],sun:1,tr:null,de:[['stall',2],['ger',2.2],['oxcart',1.5],['onggi',1.1]],rk:0},
 beijing:{f:'j',p:'f',sky:0x1c1834,amb:[0xd0b8d0,.84],moon:1,far:'j',tr:null,de:[['gatered',3.2],['lantern',1.6],['stall',2],['haetae',1.5]],rk:0,lit:1},
 creek:{f:'g',p:'p',day:1.9,sky:0x90b0c0,amb:[0xf0f0e0,.88],sun:1,far:'r',tr:[0,2],de:[['stall',1.9],['pavilion',2.8]],rk:2},
 fort:{f:'g',p:'f',day:1.9,sky:0x8cacc8,amb:[0xf8f0e0,.88],sun:1,tr:[0,1],de:[['brickgate',3.1],['beacon',2.1],['crate',1],['geojung',3]],rk:1},
 fortn:{f:'g',p:'f',day:1.25,sky:0x141c3c,amb:[0xa8b8f0,.86],moon:1,tr:[0,1],de:[['brickgate',3.1],['stonelamp',1.8],['beacon',2.1]],rk:1,lit:1},
 river5:{f:'a',p:'o',sky:0x90b4d0,amb:[0xfff4e0,.9],sun:1,far:'r',tr:null,de:[['floatbridge',1.5],['ribbon',2.8],['boat',1.6]],rk:0},
 river6:{f:'a',p:'o',sky:0x1a2434,amb:[0xa8b8d0,.82],moon:1,far:'r',tr:null,de:[['pier',1.5],['netrack',1.8],['boat',1.6]],rk:1,lit:1},
 bpalace:{f:'K',p:'s',sky:0xa890a0,amb:[0xf8e8e0,.86],sun:1,tr:[1,0],de:[['templehall',2.8],['stupa',2.4],['incense',1.5],['lotus',1.2]],rk:0},
 bvill:{f:'K',p:'s',sky:0x3c1c28,amb:[0xf0b8a8,.82],moon:1,tr:[1,0],de:[['templehall',2.8],['stupa',2.4],['firelit',1.5]],rk:0,lit:1},
 temple:{f:'g',p:'s',day:1.9,sky:0xa8a0a0,amb:[0xf8ecd8,.87],sun:1,tr:[1,0],de:[['templehall',2.8],['stupa',2.3],['templebell',1.7],['stonelamp',1.7]],rk:0},
 rail:{f:'p',p:'z',sky:0x101830,amb:[0xa0b0e0,.82],moon:1,far:'p',tr:null,de:[['telegraph',1.6],['gaslamp',2.8],['crate',1],['warehouse',3.4]],rk:0,lit:1},
 jongno:{f:'e',p:'j',sky:0x302438,amb:[0xe8c8b8,.85],moon:1,tr:null,de:[['newsstand',1.7],['shophouse',3.8],['gaslamp',2.8],['rickshaw',1.5],['bookstall',1.7]],rk:0,lit:1},
 paris:{f:'P',p:'j',sky:0x1c2048,amb:[0xe0c8d8,.88],moon:1,far:'P',tr:null,one:['eiffel',10],de:[['bookstall',1.7],['gaslamp',2.9],['gaslamp',2.9],['expopav',3.2]],rk:0,lit:1},
 mapfloor:{f:'y',p:'s',sky:0xb8a078,amb:[0xfff0d0,.92],sun:1,far:'y',tr:[2,2],de:[['signpost',1.8],['beacon',1.9],['signpost',1.6]],rk:2},
 waterhall:{in:1,f:'i',p:'i',w:'w_lattice',sky:0x0c0c14,amb:[0xc8c0d0,.78],de:[['waterclock',2.3],['ballclock',2.2],['drum',1.6]],rk:0,pil:1},
 deepwater:{in:1,f:'B',p:'B',w:'w_cave',sky:0x060c16,amb:[0x98b8e0,.8],de:[['ballclock',2.2],['onggi',1.3],['lantern',1.4]],rk:1,pil:1},
 library:{in:1,f:'i',p:'C',w:'w_library',sky:0x100c0a,amb:[0xe0c8a0,.78],de:[['readingdesk',1.6],['filecab',1.9],['lantern',1.4]],rk:0},
 museum:{in:1,f:'q',p:'q',w:'w_plaster',sky:0x0a0e18,amb:[0xb0bce0,.78],de:[['glasscase',1.6],['vase',1.5],['screen',1.8]],rk:0},
 jail:{in:1,f:'B',p:'B',w:'w_brick',sky:0x08080c,amb:[0xa8a0b0,.74],de:[['prisonjail',1.9],['lantern',1.3]],rk:0},
 study2:{in:1,f:'w',p:'w',w:'w_lattice',sky:0x100c0c,amb:[0xe0c8a8,.8],de:[['inkstone',1],['scrollrack',1.6],['letterchest',1.1],['screen',1.8]],rk:0},
 atelier:{in:1,f:'S',p:'S',w:'w_lattice',sky:0x100c0c,amb:[0xe0c8a8,.8],de:[['easel',1.8],['scrollrack',1.6],['inkstone',1]],rk:0},
 sick:{in:1,f:'w',p:'w',w:'w_lattice',sky:0x0c0a10,amb:[0xc8b8b0,.74],de:[['medtable',1.2],['herbpot',1.1],['screen',1.8]],rk:0},
 brickt:{in:1,f:'B',p:'B',w:'w_fort',sky:0x080a12,amb:[0xa8b8e0,.8],de:[['lantern',1.4],['crate',1]],rk:0},
 bwork:{in:1,f:'S',p:'K',w:'w_work',sky:0x100a08,amb:[0xe8b890,.78],de:[['kiln',1.9],['waxmodel',1.4],['forge',1.7]],rk:0},
 lotusroom:{in:1,f:'K',p:'K',w:'w_altar',sky:0x100c10,amb:[0xe8c8a0,.82],de:[['incburner',1.7],['lotus',1.3],['incense',1.4]],rk:0,pil:1},
 mapwork:{in:1,f:'S',p:'S',w:'w_work',sky:0x100c08,amb:[0xe0c090,.8],de:[['woodblocks',1.3],['carvedesk',1.3],['bigmap',2.2]],rk:0},
 archjoseon:{in:1,f:'w',p:'w',w:'w_lattice',sky:0x0c0a0c,amb:[0xd8c0a0,.78],de:[['scrollrack',1.7],['bigmap',2.1],['letterchest',1.1]],rk:0},
 storage7:{in:1,f:'k',p:'k',w:'w_plaster',sky:0x0a0c12,amb:[0xb0b8d0,.76],de:[['filecab',2],['woodblocks',1.3],['crate',1]],rk:0},
 school:{in:1,f:'w',p:'w',w:'w_plaster',sky:0x141008,amb:[0xf0e0b8,.84],de:[['schooldesk',1.3],['schooldesk',1.3],['filecab',1.8]],rk:0},
 typeshop:{in:1,f:'S',p:'S',w:'w_work',sky:0x100a08,amb:[0xe8c098,.8],de:[['typeset',1.2],['typemold',1.3],['kiln',1.9]],rk:0},
 expohall:{in:1,f:'C',p:'C',w:'w_bank',sky:0x141020,amb:[0xf0e0e0,.86],de:[['glasscase',1.6],['vase',1.6],['gramo',1.6]],rk:0,pil:1},
 auction:{in:1,f:'L',p:'R',w:'w_velvet',sky:0x10060a,amb:[0xe0a8a8,.78],de:[['theatre',1.3],['theatre',1.3],['auctionpod',1.5],['glasscase',1.6]],rk:0},
 deepdoor:{in:1,f:'L',p:'L',w:'w_tunnel',sky:0x08060c,amb:[0xc8b0a0,.8],de:[['lantern',1.5],['stonelamp',1.7]],rk:1,pil:1},
 grand:{in:1,f:'L',p:'R',w:'w_drawers',sky:0x0c0810,amb:[0xf0d0a0,.86],de:[['readingdesk',1.6],['filecab',2],['glasscase',1.6],['lantern',1.5]],rk:0,pil:1},
 under:{in:1,f:'h',p:'h',w:'x_basalt',sky:0x0c0818,amb:[0xb8a8e8,.8],de:[['candle',1.4],['lotus',1.3]],rk:1}};
const LC={digsite:'#ffe0b0',digsnow:'#ffd090',jnight:'#ffd8a0',obsnight:'#c0d0ff',mugyen:'#ffc8d8',dream:'#ffd0e8',beijing:'#ffb080',fortn:'#ffd8a0',river6:'#a0c8ff',bvill:'#ff9050',rail:'#ffd090',jongno:'#ffc080',paris:'#ffe090',waterhall:'#ffd8a0',deepwater:'#80c8ff',library:'#ffd898',museum:'#c0d0ff',jail:'#ffb060',study2:'#ffd090',atelier:'#ffe0b0',sick:'#ffc890',brickt:'#c0d0ff',bwork:'#ff9a50',lotusroom:'#ffd078',mapwork:'#ffd090',archjoseon:'#ffd090',storage7:'#d0e0ff',school:'#fff0c8',typeshop:'#ffb060',expohall:'#fff0c8',auction:'#ff9a80',deepdoor:'#ffb870',grand:'#ffd890',lab:'#fff0d8',office:'#ffd090',study:'#ffd090',bankhall:'#ffe8c0',tunnel:'#ffb870',throne:'#a8c0ff',archive:'#ffd078',palnight:'#ffd8a0',snownight:'#ffd090',shanghai:'#ffc080',cave:'#ffb070',ice:'#a0d8ff',tomb:'#ffd090',hall:'#ffd8a0',clinic:'#fff0d8',vault:'#a8c8ff',under:'#c8a0ff',night:'#ffd8a0',gloom:'#ffb060',spirit:'#ffd0f0',star:'#ffe6a0'};
export function gen(id,theme,name,seed,n,o={}){const t=TH[theme];let s=seed*7919+13;const R=()=>{s=(s*1103515245+12345)&0x7fffffff;return s/0x7fffffff},RI=(a,b)=>a+Math.floor(R()*(b-a+1));
 // 길목은 3 x 4 칸의 큰 바둑판을 걸어 다니며 정한다
 let C=null;for(let k=0;k<400&&!C;k++){const c=[[RI(0,2),RI(0,3)]];while(c.length<n){const[x,y]=c[c.length-1],q=[[1,0],[-1,0],[0,1],[0,-1]].map(([u,v])=>[x+u,y+v]).filter(([u,v])=>u>=0&&v>=0&&u<3&&v<4&&!c.some(p=>p[0]===u&&p[1]===v));if(!q.length)break;c.push(q[RI(0,q.length-1)])}if(c.length===n)C=c}
 const mx=Math.min(...C.map(c=>c[0])),my=Math.min(...C.map(c=>c[1]));C=C.map(([x,y])=>[x-mx,y-my]);const CW=11,CH_=10,w=(Math.max(...C.map(c=>c[0]))+1)*CW+4,h=(Math.max(...C.map(c=>c[1]))+1)*CH_+4;
 const A=C.map(([x,y])=>[x*CW+7+(t.in?0:RI(-1,1)),y*CH_+7+(t.in?0:RI(-1,1))]),rooms=[],gates=[],way=[];
 if(!t.in)rooms.push([1,1,w-2,h-2,t.f]);
 A.forEach(([x,y],i)=>{const a=t.in?RI(3,4):2,b=t.in?3:2;rooms.push([x-a,y-b-(t.in?1:0),a*2+1,b*2+1+(t.in?1:0),t.in?t.f:t.p]);if(!i)return;const[u,v]=A[i-1];
  // 길목 사이의 길: 가로로 간 다음 세로로
  const x0=Math.min(u,x),x1=Math.max(u,x),y0=Math.min(v,y),y1=Math.max(v,y);if(Math.abs(x-u)>=Math.abs(y-v)){const m=Math.round((u+x)/2);rooms.push([Math.min(u,m),v,Math.abs(m-u)+2,2,t.p],[m,y0,2,y1-y0+2,t.p],[Math.min(m,x),y,Math.abs(x-m)+2,2,t.p])}else{const m=Math.round((v+y)/2);rooms.push([u,Math.min(v,m),2,Math.abs(m-v)+2,t.p],[x0,m,x1-x0+2,2,t.p],[x,Math.min(m,y),2,Math.abs(y-m)+2,t.p])}
  if(t.in&&i>1){if(Math.abs(x-u)>=Math.abs(y-v))gates.push([Math.round((u+x)/2),v,1,2,i]);else gates.push([u,Math.round((v+y)/2),2,1,i])}});
 const used=new Set(),K=(x,y)=>y*w+x,busy=(x,y)=>A.some(([a,b])=>Math.abs(a-x)<3&&Math.abs(b-y)<3.5);
 const M={id,name,w,h,open:t.in?0:1,far:t.far||t.f,day:t.day,start:[A[0][0]+.5,A[0][1]+1.5],sky:t.sky,amb:{c:t.amb[0],p:t.amb[1]},sun:t.sun?[0xffe2b8,.9,[8,11,5]]:t.moon?[0xb0c8ff,.8,[-5,11,5]]:null,walls:t.in?{[t.f]:t.w,[t.p]:t.w}:undefined,topc:t.in?0x8890a8:undefined,dust:t.lit||t.in?0xffe0b0:0xfff4d0,rooms,gates,old:o.old,gen:1,A,props:[],
 make(){let z=seed*31+7;const r=()=>{z=(z*1103515245+12345)&0x7fffffff;return z/0x7fffffff},q=G.map,isP=(x,y)=>q.g[y*w+x]===t.p&&!t.in||busy(x,y);
  for(const[p,x,y,hh]of M.props){if(p.startsWith('i:')){stand(p.slice(2),x+.5,hh||1,y+.5,.8)}else plantPic(p,x+.5,y+.6,hh||1.8);block(x,y)}
  if(!t.in){for(let x=1;x<w-1;x+=3)for(const y of[1,h-2])if(!isP(x,y)&&t.tr)tree(x,y,1.05+r()*.15,t.tr[r()*2|0]);for(let y=4;y<h-3;y+=3)for(const x of[1,w-2])if(!isP(x,y)&&t.tr)tree(x,y,1.05+r()*.15,t.tr[r()*2|0]);
   if(t.one){let b=null,bd=1e9;for(let y=3;y<h-3;y++)for(let x=3;x<w-3;x++){if([[0,0],[1,0],[-1,0],[0,1],[0,-1]].some(([u,v])=>q.b[(y+v)*w+x+u]||isP(x+u,y+v)))continue;const d=Math.hypot(x-A[1][0],y-A[1][1]);if(d<bd){bd=d;b=[x,y]}}if(b){plantPic(t.one[0],b[0]+.5,b[1]+.6,t.one[1]);block(b[0],b[1])}}
   // 길목의 모서리마다 그 땅다운 소품을 세운다
   A.forEach(([x,y],i)=>{for(const[u,v]of[[-3,-2],[3,-2],[-3,3],[3,3]]){const X=x+u,Y=y+v;if(X<2||Y<2||X>w-3||Y>h-3||q.b[Y*w+X]||q.g[Y*w+X]===t.p||r()<.25)continue;const d=t.de[(i*3+u+v+19)%t.de.length];plantPic(d[0]==='haybarn'?'granary':d[0]==='cairn'?'candle':d[0],X+.5,Y+.6,d[1]*1.1);block(X,Y)}if(o.mound||theme==='night')for(const[u,v]of[[5,-3],[-5,3]]){const X=x+u,Y=y+v;let ok=1;for(let b=-2;b<3;b++)for(let a=-2;a<3;a++){const k=(Y+b)*w+X+a;if(X+a<2||Y+b<2||X+a>w-3||Y+b>h-3||q.g[k]===t.p||q.b[k])ok=0}if(ok){const g=new T.Mesh(new T.SphereGeometry(2,18,9,0,6.3,0,1.57),mat('gmd',{t:'f_grass'}));g.material.color.setRGB(1.5,1.6,1.15);g.scale.y=.66;g.position.set(X+.5,0,Y+.5);scene.add(g);block(X-1,Y-1,3,3,1)}}});
   for(let k=0;k<w*h/11;k++){const x=2+r()*(w-4)|0,y=2+r()*(h-4)|0;if(q.b[y*w+x]||isP(x,y)||isP(x+1,y)||isP(x,y+1)||isP(x-1,y)||isP(x,y-1))continue;const c=r();if(c<.3&&t.tr)tree(x,y,.95+r()*.25,t.tr[r()*2|0]);else if(c<.5&&t.rk)rock(x,y,.4+r()*.5*t.rk);else if(c<.68){const d=t.de[r()*t.de.length|0];plantPic(d[0]==='haybarn'?'granary':d[0]==='cairn'?'candle':d[0],x+.5,y+.6,d[1]);block(x,y)}else if(t.f==='g'||t.f==='u')reed(x,y,.8+r()*.5)}}
  else A.forEach(([x,y],i)=>{const e=q.g;for(const[u,v]of[[-3,-3],[3,-3],[-3,2],[3,2]]){const X=x+u,Y=y+v;if(e[Y*w+X]!==t.f||q.b[Y*w+X]||r()<.3)continue;const near=rooms.some(([a,b,c,d,f],k)=>c===2||d===2?X>=a-0&&X<a+c&&Y>=b&&Y<b+d:false);if(near)continue;if(t.pil&&r()<.5)pillar(X,Y);else if(t.rk&&r()<.5)rock(X,Y,.5+r()*.3);else{const d=t.de[r()*t.de.length|0];plantPic(d[0]==='cairn'?'candle':d[0],X+.5,Y+.6,d[1]);block(X,Y)}}});
  A.forEach(([x,y],i)=>{if(t.in||t.lit)lamp(x+.5,2.3,y+.5,LC[theme]||'#ffe0b0',t.in?6:5,.75,{g:.7,soft:i>4})})}};
 return M}

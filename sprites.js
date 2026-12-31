// 해오름 다섯나라 — 원화 그림. 묶음을 불러와 쓰고, 아직 안 온 그림은 코드로 그린 그림이 대신한다
const IM={},IMW={},ACV=new Map();let ASK={};
const artOn=()=>!(typeof S!=='undefined'&&S&&S.art===0);
const need_=n=>{if(IM[n]||ASK[n])return;ASK[n]=1;const i=new Image;i.onload=()=>{IM[n]=i;artLoaded(n)};i.onerror=()=>{ASK[n]=0};i.src='img/'+n+'.webp'};
const ready=k=>{const a=ART[k];if(!a)return false;if(!IM[a[0]]){need_(a[0]);return false}return true};
let artTimer=0;function artLoaded(n){if(/^x/.test(n)||/build|nature|indoor|more|flora/.test(n)){clearTimeout(artTimer);artTimer=setTimeout(()=>{CACHE.forEach((v,k)=>{if(!/^i|^gl|^gi/.test(k))CACHE.delete(k)});if(typeof M!=='undefined'&&M)M.chunks.clear();if(typeof ED!=='undefined'&&ED)draw()},60)}if(n==='icons'&&typeof S!=='undefined'&&S)padDirty=1;if(n==='title'&&typeof poster==='function'&&(typeof S==='undefined'||!S))poster();if(/^h\d/.test(n)&&typeof S!=='undefined'&&S&&$('face'))faceDraw()}
// 한 장을 캔버스로 떠낸다. fit: 기준점을 가운데 아래로 맞춘 여백 있는 그림
function crop(k,o={}){const id=k+(o.id||'');let c=ACV.get(id);if(c){ACV.delete(id);ACV.set(id,c);return c}const[s,x,y,w,h,ax,ay,p]=ART[k],z=o.z||1;c=document.createElement('canvas');const half=Math.ceil(Math.max(ax,w-ax)),pad=o.pad||0;c.width=half*2;c.height=Math.ceil(h/(1-pad));const g=c.getContext('2d');if(o.flip){g.translate(c.width,0);g.scale(-1,1)}g.drawImage(IM[s],x,y,w,h,half-ax,0,w,h);if(o.paint)o.paint(g,c);c.uw=c.width/p*z;c.uh=c.height/p*z;c.ax=c.uw/2;c.ay=h/p*z;ACV.set(id,c);if(ACV.size>420)for(const q of ACV.keys()){ACV.delete(q);if(ACV.size<=340)break}return c}
// 한 장뿐인 사람을 걷게 한다: 허리 아래를 두 다리로 나눠 앞뒤로 내딛는다
const SKIRT=new Set([1,2,3,7,9,10,11,13,15,17,18,19,21,23]);
function stride(k,d,i,n){return(ACV.get(k+'#'+i)||(()=>{const b=crop(k),W=b.width,H=b.height,c=document.createElement('canvas');c.width=W+24;c.height=H;const g=c.getContext('2d'),q=i/8*6.283,s=Math.sin(q),co=Math.cos(q),hip=Math.round(H*(SKIRT.has(n)?.72:.6)),up=Math.abs(s)*H*.012;g.translate(12,0);const leg=(a,dark,lift)=>{g.save();g.translate(W/2,hip);g.rotate(a);g.translate(-W/2,-hip-lift);g.drawImage(b,0,hip-3,W,H-hip+3,0,hip-3,W,H-hip+3);g.restore()};
 if(d==='s'){const a=SKIRT.has(n)?.09:.24;leg(s*a,0,Math.max(0,-co)*H*.018);g.globalCompositeOperation='source-atop';g.fillStyle='rgba(28,14,40,.28)';g.fillRect(-12,0,W+24,H);g.globalCompositeOperation='source-over';leg(-s*a,0,Math.max(0,co)*H*.018)}
 else{const l=SKIRT.has(n)?.012:.032;for(const e of[-1,1]){g.save();g.beginPath();g.rect(e<0?-12:W/2,0,W/2+12,H);g.clip();g.drawImage(b,0,hip-3,W,H-hip+3,0,hip-3-Math.max(0,s*e)*H*l,W,H-hip+3);g.restore()}}
 g.drawImage(b,0,0,W,hip,d==='s'?0:co*W*.008,up*.6,W,hip);const p=b.width/b.uw;c.uw=c.width/p;c.uh=b.uh;c.ax=c.uw/2;c.ay=b.ay;ACV.set(k+'#'+i,c);return c})())}
// 마을 사람 스물넷과 가게 주인
const ROLEV={나무꾼:0,떡장수:9,글방선생:2,악사:10,나그네:11,어부:4,사냥꾼:5,옹기장이:6,베짜는이:7,약초꾼:8,심마니:8,농부:14,마부:14,소금장수:0,숯쟁이:22,방물장수:19,석공:16,두부장수:3};
function folkArt(n){if(!n)return null;if(ART['s'+n.k+'0'])return's'+n.k+(Math.abs(n.look)%2);if(n.role&&ROLEV[n.role]!=null&&n.k==='folk')return'v'+ROLEV[n.role];return'v'+Math.floor(h2(n.look|0,7,3)*24)}

const heroArt=(j,f)=>'h'+j+(f?'f':'m');
function heroSpr(L,k,d,f){if(artOn()){if(L.hero&&L.job!=null){const b=heroArt(L.job,L.fem);if(ready(b+'dw0')){const a=f>=100;const st=!a&&f>=20&&L===HL&&M&&M.k!=='town'&&!M.indoor;return crop(b+d+(st?'a3':a?'a'+Math.min(3,(f%10)/2|0):'w'+(f>=10&&f<18?((f-10)/2|0):1)))}}else if(L.art){const b=L.art[0]==='s'?L.art:L.art+d;if(ready(b)){const n=+L.art.slice(1);if(L.art[0]==='v'&&f>=10&&f<18){const q=f-10>>1,w=q&1?b:b+(q>>1);return ready(b+'0')&&ART[w]?crop(w):stride(b,d,f-10,n)}if(L.art[0]==='s'&&ART[b+'_1']){L.ph??=Math.random();if((now*.2+L.ph)%1<.42)return crop(b+'_1')}return crop(b)}}}return heroSprV(L,k,d,f)}
const FLY=/bird|bug/;
// 몬스터의 자세: 걸음 0·1, 힘 모으기 2, 때리기 3, 서 있기 -1
function mobPose(e){if(e.ship)return-1;if(e.hitT&&now-e.hitT<.26)return 3;if(e.wu&&now-e.wu<.08)return 2;const fly=FLY.test(SP[e.sp].b);if(!e.mv&&!fly)return-1;return(fly?now*6+e.x*.1|0:Math.floor(e.f*.75))&1}
function mobSpr(si,f,boss,po=-1){const q='m'+si,k=po>=0&&ART[q+'_'+po]?q+'_'+po:q;return artOn()&&ready(k)?crop(k,{pad:.09,z:boss?(si>=45?1.12:1.5):1,id:boss?'B':''}):mobSprV(si,f,boss)}
const stepKey=(k,q)=>q>=0&&ART[k+'_'+(q>>1&1)]?k+'_'+(q>>1&1):k;
function petSpr(i,f,q=-1){return artOn()&&ready('pet'+i)?crop(stepKey('pet'+i,q),{pad:.08}):petSprV(i,f)}
function ambSpr(k,f,q=-1,ph=0){return artOn()&&ready('a'+k)?crop(q<0&&ART['a'+k+'_2']&&(now*.24+ph)%1<.36?'a'+k+'_2':stepKey('a'+k,q),{pad:.07}):ambSprV(k,f)}
// 지붕의 검푸른 기와를 나라 색으로 물들인다
function roofTint(ni){const[R,G,B]=un(NATIONS[ni].roof),mx=Math.max(R,G,B)||1;return(g,c)=>{if(ni===3)return;const H=c.height*.56|0,d=g.getImageData(0,0,c.width,H),a=d.data;for(let i=0;i<a.length;i+=4){if(!a[i+3])continue;const r=a[i],q=a[i+1],b=a[i+2],hi=Math.max(r,q,b),lo=Math.min(r,q,b);if(b>=r-4&&b>=q-6&&hi<150&&hi-lo<46){const l=hi/255*(ni===1?1.9:1.75);a[i]=Math.min(255,R/mx*l*200);a[i+1]=Math.min(255,G/mx*l*200);a[i+2]=Math.min(255,B/mx*l*200)}}g.putImageData(d,0,0)}}
const flagTint=ni=>(g,c)=>{g.globalCompositeOperation='source-atop';g.globalAlpha=.0;g.fillStyle=NATIONS[ni].roof;g.fillRect(0,0,c.width,c.height)};
// 지도 물건 이름 → 원화
const HOMEK={plain:'plain',lord:'pal'},PMAP={pots0:'ppots',lamp0:'plamp',well0:'pwell',pagoda0:'ppagoda',stall0:'pstall0',stall1:'pstall1',stall2:'pstall2',totem0:'ptotem',hay0:'phay',haystack:'phay',dam:'pdam',fence:'pfence',godtree:'tgod',beacon:'pbeacon',furnace:'pfurnace',tower:'ptower',pagodaBig:'ppagodaBig',star:'pstar',redgate:'predgate',mound:'pmound',mound0:'pmound',bigmound:'pbigmound',stonegarden:'pgarden',lot0:'plotus',lot1:'plotus',boat0:'pboat',wheel:'pwheel',sewer:'psewer',ruin:'pruin',tomb:'ptomb',chest0:'ichest0',chest1:'ichest1',pilT:'ipillar1',st0:'idown',st1:'iup',rock0:'prock0',rock1:'prock1',rock2:'prock0',mist:'pmist',dock:'pdock',gar0:'pgar0',gar1:'pgar1',gar2:'pgar2',rice:'price'};
const EMAP={godtree:'tgod',rock:'prock0',pots:'ppots',lamp:'plamp',well:'pwell',pagoda:'ppagoda',pagodaBig:'ppagodaBig',stall:'pstall0',totem:'ptotem',flag:'pflag',hay:'phay',fence:'pfence',dam:'pdam',jeongja:'pjeongja',beacon:'pbeacon',furnace:'pfurnace',tower:'ptower',star:'pstar',redgate:'predgate',mound:'pmound',bigmound:'pbigmound',stonegarden:'pgarden',chest:'ichest0',table:'itable',shelf:'ishelf',jars:'ijars',bed:'ibed',screen:'iscreen',home:'bthatch0',tile:'bplain',stoneh:'bstoneh',hut:'bhut',stilt:'bstilt',two:'btwo',steep:'bsteep',garden:'pgar0'};
const AF={};
function artKey(k){if(k in AF)return AF[k];let r=null,m;if(PMAP[k])r=[PMAP[k]];else if(m=k.match(/^T([a-z]+)(\d)$/))r=ART['t'+m[1]+(m[2]%2)]?['t'+m[1]+(m[2]%2)]:null;else if(m=k.match(/^H(\d)([a-z]+)\d$/))r=['b'+m[2],+m[1]];else if(m=k.match(/^M(stoneh|hut|thatch|stilt|two|steep)(\d)/))r=['b'+(m[1]==='thatch'?'thatch'+m[2]%2:m[1])];else if(m=k.match(/^pal(\d)$/))r=m[1]==='1'?['bpal1']:m[1]==='6'?['bpal6']:['bpal',+m[1]];else if(m=k.match(/^gate(\d)$/))r=m[1]==='5'?['bgate5']:m[1]==='6'?['bgate6']:['bgate',+m[1]];else if(/^cave\d/.test(k))r=['pcave'];else if(/^flag\d/.test(k))r=['pflag'];else if(m=k.match(/^(jj|jeongja)(\d)/))r=['pjeongja',+m[2]];else if(/^pil/.test(k))r=['ipillar0'];else if(m=k.match(/^cry(#.{6})/)){const[R,G,B]=un(m[1]);r=[R>B+30?'icry2':R>G+10?'icry1':'icry0']}else if(m=k.match(/^R([a-z]+)(.*)$/)){const q=m[1];r=ART['i'+q]?['i'+q]:q==='crystal'?['icry1']:PMAP[q+'0']?[PMAP[q+'0']]:PMAP[q]?[PMAP[q]]:q==='flag'?['pflag']:q==='hay'?['phay']:null}else if(m=k.match(/^ET([a-z]+)\d$/))r=ART['t'+m[1]+'1']?['t'+m[1]+'1']:null;else if(m=k.match(/^E([a-z]+[A-Z]?[a-z]*)(\d)$/))r=EMAP[m[1]]?[EMAP[m[1]],+m[2]]:null;else if(m=k.match(/^foe/))r=['pfoe'];else if(/^bts/.test(k))r=['pboat'];else if(/^btd/.test(k))r=['pboatd'];else if(m=k.match(/^br(\d+)(v?)$/))r=['pbridge'+(m[2]?'v':'h')];
 if(r&&!ART[r[0]])r=null;return AF[k]=r}
function artFor(k){if(!artOn())return null;const r=artKey(k);if(!r||!ready(r[0]))return null;if(r[0]==='pbridgeh'||r[0]==='pbridgev')return bridgeArt(k,r[0]);const t=r[1]!=null&&/^b(?!pal1|pal6|gate5|gate6|two|stilt|steep|hut|thatch)/.test(r[0])||r[0]==='pjeongja';return crop(r[0],t?{id:'n'+r[1],paint:roofTint(r[1])}:{})}
// 다리: 가운데 널을 이어 붙여 길이와 너비를 맞춘다
function bridgeArt(k,key){const id='B'+k;let c=ACV.get(id);if(c)return c;const m=+k.match(/\d+/)[0],W=(m/100|0)*24+12,H=(m%100)*24+14,[s,x,y,w,h]=ART[key],P=3,v=key==='pbridgev';c=document.createElement('canvas');c.width=W*P;c.height=H*P;const g=c.getContext('2d');g.imageSmoothingQuality='high';const L=v?h:w,D=v?w:h,z=(v?c.width:c.height)/D,cap=L*.16,full=v?c.height:c.width,mid=(L-cap*2)*z,span=full-cap*z*2,n=Math.max(1,Math.round(span/mid)),st=span/n,dr=(a,l,b,e)=>v?g.drawImage(IM[s],x,y+a,w,l,0,b,c.width,e+.6):g.drawImage(IM[s],x+a,y,l,h,b,0,e+.6,c.height);for(let i=0;i<n;i++)dr(cap,L-cap*2,cap*z+i*st,st);dr(0,cap,0,cap*z);dr(L-cap,cap,full-cap*z,cap*z);c.uw=W;c.uh=H;ACV.set(id,c);return c}
// 단추와 가방의 그림
function iconArt(k){if(!artOn()||!ART[k]||!ready(k))return null;const id='I'+k;let u=ICU[id];if(!u){const c=document.createElement('canvas'),[s,x,y,w,h]=ART[k],z=92/Math.max(w,h);c.width=c.height=96;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(IM[s],x,y,w,h,48-w*z/2,48-h*z/2,w*z,h*z);u=ICU[id]={url:c.toDataURL(),c};c.uw=c.uh=24}return u}
const ICU={};
// 바닥 무늬
const PATS={};function pat(x,n,s=.36){const k='x'+n;if(!artOn())return null;if(!IM[k]){need_(k);return null}const p=x.createPattern(IM[k],'repeat');p.setTransform(new DOMMatrix([s,0,0,s,0,0]));return p}
function texFill(x,path,n,tint,al=.42,s,mode='soft-light'){const p=pat(x,n,s);if(!p)return false;x.save();if(path)x.clip(path);const F=()=>{const m=x.getTransform().inverse(),a=m.transformPoint(new DOMPoint(0,0)),b=m.transformPoint(new DOMPoint(x.canvas.width,x.canvas.height));x.fillRect(a.x,a.y,b.x-a.x,b.y-a.y)};x.fillStyle=p;F();if(tint){x.globalAlpha=al;x.globalCompositeOperation=mode;x.fillStyle=tint;F()}x.restore();return true}
// 얼굴 그림: 몸 그림의 윗부분을 키워 쓴다
function bust(cv,k,top=.0,part=.42){const[s,x,y,w,h,ax]=ART[k],g=cv.getContext('2d'),W=cv.width,H=cv.height,sh=h*part,sw=sh*W/H;g.clearRect(0,0,W,H);g.imageSmoothingQuality='high';g.drawImage(IM[s],x+ax-sw/2,y+h*top,sw,sh,0,0,W,H)}
function whole(cv,k,m=.94){const c=crop(k),g=cv.getContext('2d'),z=Math.min(cv.width*1.25/c.width,cv.height*m/c.height);g.clearRect(0,0,cv.width,cv.height);g.imageSmoothingQuality='high';g.drawImage(c,cv.width/2-c.width*z/2,cv.height-c.height*z,c.width*z,c.height*z)}
const later_=(k,f,n=0)=>ready(k)?f():n<60&&setTimeout(()=>later_(k,f,n+1),120);
// 사신수: 원화 한 장을 크게 띄워 움직인다
function godArt(g,p,k,W,H,G){const n=['dragon','tiger','bird','turtle'][g];if(!artOn()||!ready('g'+n))return false;const i=IM[n],cy=H*.41,e=Math.min(1,p/.2),en=1-Math.pow(1-e,3),out=p>.88?(p-.88)/.12:0,hit=p>.22&&p<.86,b0=Math.max(W*1.24,Math.min(H*.62,W*1.5))/i.width*(g===0?1.12:1);let x=W/2,y=cy,z=b0,r=0,a=k*(1-out);
 if(g===0){x+=Math.sin(p*7)*W*.07-(1-en)*W*.9;y+=Math.cos(p*8)*H*.03+(1-en)*H*.22;r=Math.sin(p*6)*.05-(1-en)*.35;z*=.86+en*.14+p*.1}
 if(g===1){z*=.62+en*.38+(hit?Math.sin(Math.min(1,(p-.22)/.12)*1.57)*.16:0)+p*.05;y+=(1-en)*H*.05;a*=e}
 if(g===2){y+=(1-en)*-H*.7+Math.sin(p*11)*H*.018-out*H*.5;z*=.8+en*.2+Math.sin(p*22)*.018+p*.06}
 if(g===3){const st=hit?Math.max(0,Math.sin((p-.2)*20)):0;y+=(1-en)*H*.6-st*H*.03+out*H*.4;z*=1+st*.03+p*.04}
 if(hit&&!calmFx()){x+=Math.sin(now*61)*2;y+=Math.cos(now*53)*1.6}
 cx.save();cx.globalCompositeOperation='lighter';lit(G.c,x,y,i.width*z*.52,a*(g===2?.34:.2));cx.restore();
 for(const[d,al]of hit?[[1.1,.16],[1,1]]:[[1,1]]){cx.save();cx.globalAlpha=a*al;cx.translate(x,y);cx.rotate(r);cx.scale(z*d,z*d);cx.drawImage(i,-i.width/2,-i.height/2);cx.restore()}
 cx.save();cx.globalCompositeOperation='lighter';for(let q=0;q<22;q++){const u=h2(q,1,9),v=(h2(q,2,9)+now*(.22+u*.4))%1,X=W*h2(q,3,9)+Math.sin(now*2+q)*14,Y=H*(1-v);lit(q%2?G.c:G.c2,X,Y,3+u*7,k*(1-v)*.9)}cx.restore();return true}
for(const n of['title','folk','xgrass','xdirt','xcobble','xwater','nature','build','more','icons'])need_(n);
// ── 기술 효과 원화 ──
const FXC=new Map();
// 흰 그림에 색을 입힌다. 밝은 심지는 남긴다
function fxCan(k,c){const id=k+(c||'');let v=FXC.get(id);if(v)return v;const[s,x,y,w,h]=ART[k];v=document.createElement('canvas');v.width=w;v.height=h;const g=v.getContext('2d');g.drawImage(IM[s],x,y,w,h,0,0,w,h);if(c){g.globalCompositeOperation='multiply';g.fillStyle=c;g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-in';g.drawImage(IM[s],x,y,w,h,0,0,w,h);g.globalCompositeOperation='lighter';g.globalAlpha=.42;g.drawImage(IM[s],x,y,w,h,0,0,w,h)}FXC.set(id,v);if(FXC.size>90)FXC.delete(FXC.keys().next().value);return v}
function fxi(k,x,y,w,o={}){const c=fxCan(k,o.c),h=w*c.height/c.width;cx.save();cx.globalAlpha=Math.max(0,Math.min(1,o.a==null?1:o.a));if(o.add)cx.globalCompositeOperation='lighter';cx.translate(x,y);if(o.sq)cx.scale(1,o.sq);if(o.r)cx.rotate(o.r);cx.scale(o.fx||1,o.fy||1);cx.drawImage(c,-w*(o.ox==null?.5:o.ox),-h*(o.oy==null?.5:o.oy),w,h);cx.restore()}
const BURST={fire:'fbfire',ice:'fbice',bolt:'fbbolt',dark:'fbdark',charm:'fbcharm',wind:'fbwind',steel:'fbsteel'};
function fxArt(f,q,x,y){if(!artOn()||!ready('fslash'))return false;const fade=q<.4?1:1-(q-.4)/.6,ez=1-Math.pow(1-q,3);switch(f.k){
 case'arc':{const s=f.rev?-1:1,e=1-Math.pow(1-Math.min(1,q*2.2),2),z=Math.sqrt(f.z||1),w=f.r*1.5*z;fxi('fslash',x,y,w,{c:f.c,r:0,a:0});cx.save();cx.translate(x,y);cx.scale(1,.86);cx.rotate(f.a+s*(e-.62)*f.w*.95);cx.scale(1,s);const g=.72+e*.34;fxi('fslash',f.r*.42,0,w*g,{c:f.c,a:fade*.95});fxi('fslash',f.r*.34,0,w*g*.86,{a:fade*.55*(1-q),add:1});cx.restore();return true}
 case'lance':{const e=1-Math.pow(1-Math.min(1,q*2.8),2);cx.save();cx.translate(x,y);cx.rotate(f.a);fxi('fthrust',6,0,f.r*(.5+e*.95),{c:f.c,a:fade,ox:0});cx.restore();return true}
 case'star':fxi(BURST[f.e]||'fbsteel',x,y,f.r*(1.5+ez*1.5),{r:f.a,a:fade});fxi('fstar',x,y,f.r*(1+ez),{r:-f.a,a:(1-q)*.8,add:1});return true;
 case'ring':fxi('fring',x,y,f.r*2.15*ez+2,{c:f.c,a:(1-q)*.95,sq:.82,r:f.x});return true;
 case'flame':{const z=(f.z||1)*17*(1-q*.35);fxi('fflame',x,y-q*9+3,z,{a:1-q*q,oy:.96,fx:(f.x|0)&1?-1:1,fy:1+Math.sin(now*19+f.x)*.13});return true}
 case'shard':{const e=Math.min(1,q*5),k=q<.6?1:1-(q-.6)/.4;fxi('fshards',x,y+3,f.h*1.25,{a:k,oy:.95,fy:e,fx:(f.x|0)&1?-1:1});return true}
 case'pillar':{const k=q<.2?q/.2:1-(q-.2)/.8,c=fxCan('fpillar',f.c),w=f.r*2.7*(1.05-q*.35),h=f.h*1.12;cx.save();cx.globalAlpha=k*.92;cx.globalCompositeOperation='lighter';cx.drawImage(c,x-w/2,y-h*.94,w,h);cx.restore();return true}
 case'sigil':{const e=1-Math.pow(1-Math.min(1,q*3.5),3),k=q<.7?1:1-(q-.7)/.3;fxi('fsigil',x,y,f.r*2.2*e,{c:f.c,a:k*.95,sq:.62,r:now*1.2});return true}
 case'fall':{const yy=y-(1-q)*(1-q*.3)*190,xx=x+(1-q)*74,s=f.s;if(f.e==='fire'){fxi('fmeteor',xx,yy,74*s,{ox:.24,oy:.76});return true}if(f.e==='ice'){fxi('pjice',xx,yy,58*s,{r:2,ox:.7});return true}const p=f.e===1?'pjarrow':f.e===5?'pjspear':0;if(p){fxi('fthrust',xx+20*s,yy-50*s,96*s,{c:f.c,r:1.94,a:.6,add:1});fxi(p,xx,yy,(p==='pjspear'?70:46)*s,{r:1.94,ox:.8});return true}return false}
 case'claw':{const e=Math.min(1,q*3.2);fxi('fclaw',x,y,f.r*2.3*(.8+e*.25),{r:f.a+.75,a:fade});return true}}
 return false}
const PJ={arrow:['pjarrow',34],spear:['pjspear',54],wave:['pjwave',34],charm:['pjcharm',27],ice:['pjice',34],mask:['pjmask',21],ball:['pjball',13]};
function shotArt(s,X,Y){if(!artOn()||!ready('pjarrow'))return false;const a=Math.atan2(s.vy,s.vx),z=s.big?1.4:1,x=s.x-X,y=s.y-Y,p=PJ[s.k]||[s.foe?'pjdark':S.job===2?'pjfire':'pjblue',s.foe?30:36];cx.globalCompositeOperation='lighter';lit(s.c,x,y,(s.k==='ball'?9:16)*z,.6);cx.globalCompositeOperation='source-over';cx.globalAlpha=1;fxi(p[0],x,y,p[1]*z,{r:s.k==='mask'?now*18:s.k==='charm'?a+Math.sin(now*16)*.2:a,c:s.k==='wave'?s.c:0,ox:s.k==='mask'||s.k==='ball'||s.k==='charm'?.5:.66});return true}
// 땅에 돋은 풀과 꽃: [이름, 너비, 나오는 비율]
const FLORA=[['gr0',17,26],['gr1',19,26],['gr2',15,20],['clover',17,10],['fl0',14,9],['fl1',14,8],['fl2',14,8],['fl3',14,7],['fl4',15,5],['peb0',14,8],['peb1',12,8],['fern',22,8],['leaf',17,6],['mush',12,3],['moss',20,5],['reed',18,3]],FLSUM=FLORA.reduce((a,b)=>a+b[2],0);
function floraAt(x,X,Y,u,v,w){if(!artOn()||!IM.flora||!ART.lgr0)return false;let t=u*FLSUM;for(const[k,s]of FLORA.map(f=>[f,f[2]])){t-=s;if(t<0){const[,sx,sy,sw,sh]=ART['l'+k[0]],W=k[1]*(.8+v*.4),H=W*sh/sw;x.save();x.translate(X,Y);if(w>.5)x.scale(-1,1);x.drawImage(IM.flora,sx,sy,sw,sh,-W/2,-H*.9,W,H);x.restore();break}}return true}
for(const n of['fx','flora'])need_(n);
// 들어간 곳에 나올 몬스터 그림을 미리 부른다
function artWarm(){const keep=new Set;for(const s of M.sp||[])keep.add(ART['m'+s][0]);if(M.k==='dun'){const D=dungeon(M.c,M.d);if(D&&D.boss!=null)keep.add(ART['m'+D.boss][0])}if(M.k==='town')for(const q of fieldSp(M.c))keep.add(ART['m'+q][0]);if(M.k!=='room')for(const n in IM)if(/^(mob|boss)\d/.test(n)&&!keep.has(n)){delete IM[n];ASK[n]=0}for(const s of M.sp||[])ready('m'+s);if(M.k==='dun'){const D=dungeon(M.c,M.d);if(D&&D.boss!=null)ready('m'+D.boss)}if(M.k==='town')for(const q of fieldSp(M.c))ready('m'+q);if(S.pet!=null)ready('pet'+S.pet)}

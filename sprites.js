// 해오름 다섯나라 — 원화 그림. 묶음을 불러와 쓰고, 아직 안 온 그림은 코드로 그린 그림이 대신한다
const IM={},IMW={},ACV=new Map();let ASK={};
const artOn=()=>!(typeof S!=='undefined'&&S&&S.art===0);
const need_=n=>{if(IM[n]||ASK[n])return;ASK[n]=1;const i=new Image;i.onload=()=>{IM[n]=i;artLoaded(n)};i.onerror=()=>{ASK[n]=0};i.src='img/'+n+'.webp'};
const ready=k=>{const a=ART[k];if(!a)return false;if(!IM[a[0]]){need_(a[0]);return false}return true};
let artTimer=0;function artLoaded(n){if(/^x/.test(n)||/build|nature|indoor/.test(n)){clearTimeout(artTimer);artTimer=setTimeout(()=>{CACHE.forEach((v,k)=>{if(!/^i|^gl|^gi/.test(k))CACHE.delete(k)});if(typeof M!=='undefined'&&M)M.chunks.clear();if(typeof ED!=='undefined'&&ED)draw()},60)}if(n==='title'&&window.poster&&(typeof S==='undefined'||!S))poster();if(/^h\d/.test(n)&&typeof S!=='undefined'&&S&&$('face'))faceDraw()}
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
function heroSpr(L,k,d,f){if(artOn()){if(L.hero&&L.job!=null){const b=heroArt(L.job,L.fem);if(ready(b+'dw0')){const a=f>=100;return crop(b+d+(a?'a'+Math.min(3,(f%10)/2|0):'w'+(f>=10&&f<18?((f-10)/2|0):1)))}}else if(L.art){const b=L.art[0]==='s'?L.art:L.art+d;if(ready(b)){const n=+L.art.slice(1);return L.art[0]==='v'&&f>=10&&f<18?stride(b,d,f-10,n):crop(b)}}}return heroSprV(L,k,d,f)}
function mobSpr(si,f,boss){const k='m'+si;return artOn()&&ready(k)?crop(k,{pad:.09,z:boss?(si>=45?1.12:1.5):1,id:boss?'B':''}):mobSprV(si,f,boss)}
function petSpr(i,f){return artOn()&&ready('pet'+i)?crop('pet'+i,{pad:.08}):petSprV(i,f)}
function ambSpr(k,f){return artOn()&&ready('a'+k)?crop('a'+k,{pad:.07}):ambSprV(k,f)}
// 지붕의 검푸른 기와를 나라 색으로 물들인다
function roofTint(ni){const[R,G,B]=un(NATIONS[ni].roof),mx=Math.max(R,G,B)||1;return(g,c)=>{if(ni===3)return;const H=c.height*.56|0,d=g.getImageData(0,0,c.width,H),a=d.data;for(let i=0;i<a.length;i+=4){if(!a[i+3])continue;const r=a[i],q=a[i+1],b=a[i+2],hi=Math.max(r,q,b),lo=Math.min(r,q,b);if(b>=r-4&&b>=q-6&&hi<150&&hi-lo<46){const l=hi/255*(ni===1?1.9:1.75);a[i]=Math.min(255,R/mx*l*200);a[i+1]=Math.min(255,G/mx*l*200);a[i+2]=Math.min(255,B/mx*l*200)}}g.putImageData(d,0,0)}}
const flagTint=ni=>(g,c)=>{g.globalCompositeOperation='source-atop';g.globalAlpha=.0;g.fillStyle=NATIONS[ni].roof;g.fillRect(0,0,c.width,c.height)};
// 지도 물건 이름 → 원화
const HOMEK={plain:'plain',lord:'pal'},PMAP={pots0:'ppots',lamp0:'plamp',well0:'pwell',pagoda0:'ppagoda',stall0:'pstall0',stall1:'pstall1',stall2:'pstall2',totem0:'ptotem',hay0:'phay',haystack:'phay',dam:'pdam',fence:'pfence',godtree:'tgod',beacon:'pbeacon',furnace:'pfurnace',tower:'ptower',pagodaBig:'ppagodaBig',star:'pstar',redgate:'predgate',mound:'pmound',mound0:'pmound',bigmound:'pbigmound',stonegarden:'pgarden',lot0:'plotus',lot1:'plotus',boat0:'pboat',wheel:'pwheel',sewer:'psewer',ruin:'pruin',tomb:'ptomb',chest0:'ichest0',chest1:'ichest1',pilT:'ipillar1',st0:'idown',st1:'iup',rock0:'prock0',rock1:'prock1',rock2:'prock0'};
const EMAP={godtree:'tgod',rock:'prock0',pots:'ppots',lamp:'plamp',well:'pwell',pagoda:'ppagoda',pagodaBig:'ppagodaBig',stall:'pstall0',totem:'ptotem',flag:'pflag',hay:'phay',fence:'pfence',dam:'pdam',jeongja:'pjeongja',beacon:'pbeacon',furnace:'pfurnace',tower:'ptower',star:'pstar',redgate:'predgate',mound:'pmound',bigmound:'pbigmound',stonegarden:'pgarden',chest:'ichest0',table:'itable',shelf:'ishelf',jars:'ijars',bed:'ibed',screen:'iscreen',home:'bthatch0',tile:'bplain',stoneh:'bstoneh',hut:'bhut',stilt:'bstilt',two:'btwo',steep:'bsteep'};
const AF={};
function artKey(k){if(k in AF)return AF[k];let r=null,m;if(PMAP[k])r=[PMAP[k]];else if(m=k.match(/^T([a-z]+)(\d)$/))r=ART['t'+m[1]+(m[2]%2)]?['t'+m[1]+(m[2]%2)]:null;else if(m=k.match(/^H(\d)([a-z]+)\d$/))r=['b'+m[2],+m[1]];else if(m=k.match(/^M(stoneh|hut|thatch|stilt|two|steep)(\d)/))r=['b'+(m[1]==='thatch'?'thatch'+m[2]%2:m[1])];else if(m=k.match(/^pal(\d)$/))r=m[1]==='1'?['bpal1']:m[1]==='6'?['bpal6']:['bpal',+m[1]];else if(m=k.match(/^gate(\d)$/))r=m[1]==='5'?['bgate5']:m[1]==='6'?['bgate6']:['bgate',+m[1]];else if(/^cave\d/.test(k))r=['pcave'];else if(/^flag\d/.test(k))r=['pflag'];else if(m=k.match(/^(jj|jeongja)(\d)/))r=['pjeongja',+m[2]];else if(/^pil/.test(k))r=['ipillar0'];else if(m=k.match(/^cry(#.{6})/)){const[R,G,B]=un(m[1]);r=[R>B+30?'icry2':R>G+10?'icry1':'icry0']}else if(m=k.match(/^R([a-z]+)(.*)$/)){const q=m[1];r=ART['i'+q]?['i'+q]:q==='crystal'?['icry1']:PMAP[q+'0']?[PMAP[q+'0']]:PMAP[q]?[PMAP[q]]:q==='flag'?['pflag']:q==='hay'?['phay']:null}else if(m=k.match(/^ET([a-z]+)\d$/))r=ART['t'+m[1]+'1']?['t'+m[1]+'1']:null;else if(m=k.match(/^E([a-z]+[A-Z]?[a-z]*)(\d)$/))r=EMAP[m[1]]?[EMAP[m[1]],+m[2]]:null;else if(m=k.match(/^foe/))r=['pfoe'];else if(/^bts/.test(k))r=['pboat'];
 if(r&&!ART[r[0]])r=null;return AF[k]=r}
function artFor(k){if(!artOn())return null;const r=artKey(k);if(!r||!ready(r[0]))return null;const t=r[1]!=null&&/^b(?!pal1|pal6|gate5|gate6|two|stilt|steep|hut|thatch)/.test(r[0])||r[0]==='pjeongja';return crop(r[0],t?{id:'n'+r[1],paint:roofTint(r[1])}:{})}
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
for(const n of['title','folk','xgrass','xdirt','xcobble','xwater','nature','build'])need_(n);

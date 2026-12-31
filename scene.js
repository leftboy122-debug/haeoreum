// 해오름 다섯나라 — 오프닝과 이야기 장면, 음성, 보스 등장 연출
let CUT=null,BI=null;
/* ---------- 음성 ---------- */
// 녹음 파일(VO)이 있으면 그것을, 없으면 기기의 한국어 목소리를 쓴다
const VO={},VOB=new Map(),VOICE={해설:[.86,.94],그믐왕:[.1,.72],북장이의딸:[1.35,.95],사람:[1,1],노인:[.62,.86],여인:[1.3,1]};
const voOn=()=>{try{return localStorage.getItem('haeoreum-voice')!=='0'}catch(e){return true}},voSet=v=>{try{localStorage.setItem('haeoreum-voice',v?'1':'0')}catch(e){}if(!v)hush()};
let voEl=null,voKo=null;const koVoice=()=>{if(!window.speechSynthesis)return null;const a=speechSynthesis.getVoices().filter(v=>/^ko/i.test(v.lang));return voKo=a.find(v=>/yuna|유나|premium|enhanced|natural|neural/i.test(v.name))||a[0]||null};
if(window.speechSynthesis){koVoice();try{speechSynthesis.addEventListener('voiceschanged',koVoice)}catch(e){}}
// 아이폰은 손가락이 닿은 순간에 한 번 말해 두어야 그 뒤로 저절로 말할 수 있다
let voWarm=0;function warmVoice(){if(voWarm||!window.speechSynthesis)return;voWarm=1;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}}
// 녹음은 게임 소리와 같은 길로 튼다 (아이폰에서 저절로 이어 틀 수 있다)
const voLoad=id=>{if(!VO[id]||!AC)return null;let p=VOB.get(id);if(!p){p=fetch('voice/'+id+'.mp3').then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>AC.decodeAudioData(b,y,n)));p.catch(()=>VOB.delete(id));VOB.set(id,p);if(VOB.size>26)VOB.delete(VOB.keys().next().value)}return p};
let voTok=0;
function hush(){voTok++;if(typeof duck==='function')duck(false);try{if(voEl){voEl.onended=null;voEl.stop();voEl=null}if(window.speechSynthesis)speechSynthesis.cancel()}catch(e){}}
function speak(id,t,role,end0){hush();if(!voOn())return false;const end=()=>{duck(false);end0()};duck(true);const tok=voTok,p=voLoad(id);if(p){p.then(b=>{if(tok!==voTok)return;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;g.gain.value=1.15;s.connect(g);g.connect(AC.destination);s.onended=()=>{if(tok===voTok)end()};voEl=s;s.start()}).catch(()=>{if(tok===voTok&&!sayTTS(t,role,end))end()});return true}
 return sayTTS(t,role,end)}
function sayTTS(t,role,end){const v=voKo||koVoice();if(!v){duck(false);return false}try{const u=new SpeechSynthesisUtterance(t.replace(/[…「」]/g,' '));u.voice=v;u.lang='ko-KR';[u.pitch,u.rate]=VOICE[role]||VOICE.사람;u.onend=end;speechSynthesis.speak(u);return true}catch(e){return false}}
/* ---------- 소리 ---------- */
const sEl=()=>AC&&snd.s&&AC.state==='running';
const drumHit=(k=1)=>{if(!sEl())return;const t=AC.currentTime;tone(118,t,.9,.5*k,'sine',44);tone(64,t,1.3,.4*k,'sine',36);noise(t,.09,.16*k,420)};
const gloom=()=>{if(!sEl())return;const t=AC.currentTime;tone(55,t,3,.16,'sawtooth',41);tone(82.5,t+.2,2.6,.07,'triangle',58)};
const shine=()=>{if(!sEl())return;const t=AC.currentTime;[0,4,7,11,14,19].forEach((n,i)=>tone(523*2**(n/12),t+i*.09,1.2,.07,'sine'))};
const crackS=()=>{if(!sEl())return;const t=AC.currentTime;noise(t,.5,.4,1500);noise(t+.06,.9,.25,300);tone(180,t,.7,.3,'square',40)};
/* ---------- 북: 삼태극을 그린 다섯 조각 ---------- */
const WED=[-1.571,-.4,.86,2,3.3,4.712];
function drumFace(){return spr('drumface',()=>{const p=new P(240,240,1,0,2),x=p.x,c=120;const ci=(r,f)=>{x.beginPath();x.arc(c,c,r,0,7);x.fillStyle=f;x.fill()};const rg=(r0,r1,a)=>{const g=x.createRadialGradient(c-20,c-26,r0,c,c,r1);a.forEach((q,i)=>g.addColorStop(i/(a.length-1),q));return g};ci(116,'#3a1614');ci(112,rg(60,114,['#c0503a','#8f2f2a','#5c1c1c']));ci(97,'#2b1310');ci(94,rg(4,96,['#fff3d2','#f3dcab','#c99d62']));for(let i=0;i<24;i++){const a=i/24*6.283;x.beginPath();x.arc(c+Math.cos(a)*104.5,c+Math.sin(a)*104.5,4.4,0,7);x.fillStyle='#e8b84a';x.fill();x.strokeStyle='#5a3414';x.lineWidth=1.2;x.stroke()}x.strokeStyle='#a87a44';x.lineWidth=2;x.beginPath();x.arc(c,c,84,0,7);x.stroke();
 const R=62;['#c8372d','#24508f','#e2a83c'].forEach((q,i)=>{x.save();x.translate(c,c);x.rotate(i*2.0944-.5);x.fillStyle=q;x.beginPath();x.arc(0,0,R,0,2.0944);const e=[Math.cos(2.0944)*R,Math.sin(2.0944)*R];x.quadraticCurveTo(e[0]*.5-R*.42,e[1]*.5-R*.02,0,0);x.quadraticCurveTo(R*.52,-R*.42,R,0);x.fill();x.restore()});x.strokeStyle='#3a1614';x.lineWidth=3;x.beginPath();x.arc(c,c,R,0,7);x.stroke();return p})}
function shard(g,i,x,y,R,rot,a=1){const im=drumFace(),k=R/120;g.save();g.globalAlpha*=a;g.translate(x,y);g.rotate(rot);g.beginPath();g.moveTo(0,0);const a0=WED[i],a1=WED[i+1];for(let q=0;q<=6;q++){const t=a0+(a1-a0)*q/6;g.lineTo(Math.cos(t)*R*1.02,Math.sin(t)*R*1.02)}g.closePath();g.clip();g.drawImage(im,-120*k,-120*k,240*k,240*k);g.restore()}
/* ---------- 배경 ---------- */
// 하늘, 산줄기, 땅, 소품 [그림, 가로 0~1, 발 높이 0~1, 크기]
const SET={
 morning:{sky:['#6fa9c9','#f6d9a8','#fde9bf'],ri:['#a9b8c4','#8fae9a','#6f9468'],gr:['xgrass','#8fae62'],orb:['sun',.74,.24],pr:[['bthatch0',.12,.62,.2],['bplain',.86,.63,.21],['bthatch1',.6,.585,.13],['tpine0',.32,.61,.24],['tleaf0',1,.72,.3],['tplum0',-.02,.76,.32]]},
 village:{sky:['#7fb4d0','#fbe6c0','#fdf0d0'],ri:['#a9bcc4','#93b09a','#7a9d6c'],gr:['xdirt','#d9c391'],pr:[['bsmith',.16,.62,.23],['btavern',.82,.62,.23],['pstall0',.5,.6,.12],['tpine1',.99,.68,.3],['pwell',.02,.74,.14],['plamp',.68,.66,.13]]},
 night:{sky:['#0b0a1e','#231c42','#4a3258'],ri:['#2a2348','#1c1836','#120f26'],gr:['xgrass','#1c2440'],orb:['ecl',.5,.22],pr:[['tdead0',.06,.66,.34],['tdead1',.95,.68,.38],['ppagoda',.78,.6,.14]],dark:.35},
 palace:{sky:['#3a1f1c','#5a2f24','#7a4a34'],hall:1,gr:['xwood','#a8623f'],pr:[['iscreen',.5,.6,.24],['ithrone',.5,.635,.17],['plamp',.12,.68,.2],['plamp',.88,.68,.2]]},
 cave:{sky:['#07060f','#141228','#1c1a34'],ri:['#16142a','#100e20','#0a0916'],gr:['xrock','#3a3a5c'],pr:[['icry1',.1,.7,.16],['icry0',.9,.68,.14],['ipillar0',.24,.61,.17],['ipillar1',.78,.61,.2]],dark:.3},
 snow:{sky:['#8fa9c4','#cfdbe6','#f2f0ea'],ri:['#b8c6d6','#9fb2c6','#dfe6ec'],gr:['xgrass','#e4ecf2'],white:1,pr:[['bhut',.16,.62,.18],['tsnowy0',.92,.68,.34],['tsnowy1',.02,.7,.3],['pfence',.62,.64,.12],['ahorse',.74,.68,.15],['ahorse',.3,.67,.14]]},
 forge:{sky:['#1c0d0c','#4a1c14','#8f3a1c'],ri:['#3a1713','#2a110f','#1c0b0b'],gr:['xslab','#6a4030'],pr:[['iforge',.2,.66,.24],['pfurnace',.82,.65,.27],['ianvil',.56,.7,.09],['irack',.5,.6,.14]]},
 sea:{sky:['#54708c','#9fb2b8','#d8d6c4'],ri:['#93a7b0','#7f98a4','#6c8794'],gr:['xwater','#4a7f94'],sea:1,pr:[['pboat',.24,.7,.26],['pfoe',.8,.6,.15]]},
 gate:{sky:['#5a4a78','#d98a6a','#fbd59a'],ri:['#a87f8a','#8f6f78','#75585f'],gr:['xcobble','#c9a98a'],pr:[['bgate5',.5,.63,.36],['ptower',.06,.66,.24],['pflag',.24,.67,.16],['pflag',.76,.67,.16],['tpine1',.98,.7,.3]]},
 market:{sky:['#120c22','#2c1f44','#5a3a5c'],ri:['#2a2042','#1f1834','#151026'],gr:['xcobble','#4a4260'],pr:[['pstall1',.16,.63,.17],['pstall2',.84,.63,.17],['ppots',.36,.67,.1],['ppots',.64,.67,.1],['ijars',.5,.64,.11],['ppots',.08,.76,.15],['ijars',.94,.76,.16]],dark:.25},
 water:{sky:['#1a3a4a','#2f6f7a','#7fc0b8'],ri:['#2a5a66','#234c58','#1c3f4a'],gr:['xwater','#2f7f86'],sea:1,pr:[['ppagodaBig',.8,.6,.28],['pjeongja',.2,.61,.2],['plotus',.42,.7,.08],['plotus',.66,.76,.1]]},
 mount:{sky:['#3f5f8f','#e6a878','#fbe2b0'],ri:['#8f8aa0','#7a8a84','#5f7a5a'],gr:['xgrass','#98b95c'],orb:['sun',.3,.27],pr:[['pstar',.82,.62,.18],['pbigmound',.24,.62,.15],['tpine0',.02,.7,.34],['tmaple0',.97,.72,.3]]},
 temple:{sky:['#1a1636','#4a3a6a','#a86a78'],ri:['#4a3a62','#3a2d50','#2a203c'],gr:['xslab','#6a6088'],pr:[['bpal',.5,.63,.4],['plamp',.18,.68,.17],['plamp',.82,.68,.17],['icry1',.04,.72,.14],['icry1',.96,.72,.14]],dark:.15},
 desert:{sky:['#3a2420','#8f5a3a','#e8b070'],ri:['#a8785a','#8f6048','#75503c'],gr:['xdirt','#b98a5a'],pr:[]}
};
const PALS={0:['bpal',0],1:['bpal1'],2:['bpal',2],3:['bpal',3],4:['bpal',4],5:['btwo'],6:['bpal6']},SCLAND=['mount','snow','water','mount','forge','gate','sea'];
const BGC=new Map();
const setReady=(id,extra)=>{let ok=true;if(SET[id]&&SET[id].rv&&!IM.xwater){need_('xwater');ok=false}if(extra!=null&&PALS[extra]&&!ready(PALS[extra][0]))ok=false;if(id==='title')return!!IM.title;const s=SET[id];for(const p of s.pr)if(ART[p[0]]&&!ready(p[0]))ok=false;if(!IM[s.gr[0]]){need_(s.gr[0]);ok=false}return ok};
function backdrop(id,W,H,q,extra){const key=id+'|'+W+'|'+H+'|'+(extra||'');let c=BGC.get(key);if(c)return c;const s=SET[id],full=setReady(id,extra),w=W*1.24,h=H*1.12,hz=h*.6;c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d');g.scale(q,q);g.imageSmoothingQuality='high';const lg=(y0,y1,a)=>{const l=g.createLinearGradient(0,y0,0,y1);a.forEach((k,i)=>l.addColorStop(i/(a.length-1),k));return l};g.fillStyle=lg(0,hz,s.sky);g.fillRect(0,0,w,h);
 if(s.hall){for(let i=0;i<7;i++){const x=w*(i+.5)/7;g.fillStyle=lg(0,hz,['#5a1f1a','#a03a2c','#7a2a22']);g.fillRect(x-w*.017,0,w*.034,hz);g.fillStyle='#e2a83c';g.fillRect(x-w*.022,hz-h*.02,w*.044,h*.012);if(i<6){g.fillStyle='#f0dcae';g.globalAlpha=.8;g.fillRect(x+w*.03,h*.13,w*.083,hz-h*.17);g.globalAlpha=1;g.strokeStyle='#5a2f24';g.lineWidth=2;for(let k=0;k<5;k++){g.strokeRect(x+w*.03+k*w*.0166,h*.13,w*.0166,hz-h*.17)}for(let k=1;k<6;k++){g.beginPath();g.moveTo(x+w*.03,h*.13+(hz-h*.17)*k/6);g.lineTo(x+w*.113,h*.13+(hz-h*.17)*k/6);g.stroke()}}}g.fillStyle='#2d6f73';g.fillRect(0,h*.085,w,h*.03);g.fillStyle='#e2a83c';for(let i=0;i<40;i++)g.fillRect(i*w/40,h*.093,w/90,h*.012)}
 if(s.orb){const[o,ox,oy]=s.orb,x=w*ox,y=h*oy,R=Math.min(w*.12,h*.09),l=g.createRadialGradient(x,y,R*.4,x,y,R*4);if(o==='sun'){l.addColorStop(0,'#fff2c8dd');l.addColorStop(1,'#ffdca000');g.fillStyle=l;g.fillRect(0,0,w,hz);g.fillStyle='#f4694f';g.beginPath();g.arc(x,y,R,0,7);g.fill()}else{l.addColorStop(0,'#b56cf0aa');l.addColorStop(.35,'#6a3fa055');l.addColorStop(1,'#6a3fa000');g.fillStyle=l;g.fillRect(0,0,w,hz);g.fillStyle='#05040c';g.beginPath();g.arc(x,y,R,0,7);g.fill();g.strokeStyle='#d8b0ff';g.lineWidth=1.6;g.stroke()}}
 if(id==='night'||id==='market'||id==='temple'){g.fillStyle='#fff';for(let i=0;i<120;i++){g.globalAlpha=.2+h2(i,3,5)*.6;g.fillRect(w*h2(i,1,5),hz*.8*h2(i,2,5),1.5,1.5)}g.globalAlpha=1}
 (s.ri||[]).forEach((k,l)=>{const base=hz+2,A=h*(.24-l*.065);g.fillStyle=lg(base-A,base,[k,k]);g.beginPath();g.moveTo(0,base);for(let i=0;i<=60;i++){const x=i/60*w,u=i/60*7+l*9.7;g.lineTo(x,base-A*(.35+.4*Math.abs(Math.sin(u*.9+l))*Math.abs(Math.cos(u*.37))+.25*Math.sin(u*2.3+l*3)*.5+.14*h2(i,l,31)))}g.lineTo(w,base);g.fill();g.fillStyle=lg(base-A*.5,base,['#ffffff00',(s.sky[2]+'66')]);g.fillRect(0,base-A*.5,w,A*.5)});
 {const P=new Path2D;P.rect(0,hz,w,h-hz);g.fillStyle=s.gr[1];g.fill(P);const pt=pat(g,s.gr[0].slice(1),s.sea?.6:.5);if(pt){g.save();g.clip(P);g.translate(0,hz);g.scale(1,.5);g.fillStyle=pt;g.fillRect(0,0,w,(h-hz)*2);g.restore();g.globalCompositeOperation=s.white?'screen':'color';g.globalAlpha=s.white?.75:.45;g.fillStyle=s.gr[1];g.fill(P);if(s.dark||s.hall){g.globalCompositeOperation='multiply';g.globalAlpha=.8;g.fill(P)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}g.fillStyle=lg(hz,h,[s.sky[2]+'88',s.sky[2]+'00','#0a061488']);g.fill(P)}
 if(s.rv){const y1=h*.71,P=new Path2D;P.moveTo(0,hz);P.lineTo(w,hz);P.lineTo(w,y1);for(let i=20;i>=0;i--)P.lineTo(w*i/20,y1+Math.sin(i*1.3)*h*.008);P.closePath();g.fillStyle='#4a8c9a';g.fill(P);const pt=pat(g,'water',.6);if(pt){g.save();g.clip(P);g.translate(0,hz);g.scale(1,.5);g.fillStyle=pt;g.fillRect(0,0,w,h);g.restore()}g.strokeStyle='#e8f6f2';g.lineWidth=3;g.globalAlpha=.7;g.beginPath();for(let i=0;i<=20;i++)g.lineTo(w*i/20,y1+Math.sin(i*1.3)*h*.008);g.stroke();g.globalAlpha=1}
 const pr=[...s.pr];if(extra!=null&&PALS[extra]){const[k,n]=PALS[extra];pr.unshift([k,.5,.635,.34,n])}
 pr.sort((a,b)=>a[2]-b[2]).forEach(([k,x,y,z,n])=>{if(!ART[k]||!ready(k))return;const im=crop(k,n!=null?{id:'n'+n,paint:roofTint(n)}:{}),H_=Math.min(h*z,w*z*1.5),W_=H_*im.width/im.height,X=w*(.1+x*.8);if(!s.sea){g.fillStyle='#0a061455';g.beginPath();g.ellipse(X,h*y,W_*.42,H_*.05,0,0,7);g.fill()}g.drawImage(im,X-W_/2,h*y-H_,W_,H_)});
 if(s.dark){g.fillStyle=`rgba(12,8,30,${s.dark})`;g.fillRect(0,0,w,h)}
 if(full){BGC.set(key,c);if(BGC.size>5)BGC.delete(BGC.keys().next().value)}return c}
// 원화 첫 화면의 한 부분을 화면에 채운다: [가운데x, 가운데y, 너비]
function titleShot(g,W,H,r){const i=IM.title;if(!i)return;const w0=Math.min(i.width,r[2]*i.width),k=Math.max(W/w0,H/(i.height*.98)),w=W/k,h=H/k,x=Math.max(0,Math.min(i.width-w,r[0]*i.width-w/2)),y=Math.max(0,Math.min(i.height-h,r[1]*i.height-h/2));g.drawImage(i,x,y,w,h,0,0,W,H)}
/* ---------- 상영 ---------- */
// 장면 한 컷: bg 배경, c [시작 확대, 끝 확대, 가로 이동, 세로 이동], a 인물 [그림, 가로, 발 높이, 키, 들어오는 쪽, 뒤집기], f 효과, w 말하는 이, t 글, s 초
function playScene(id,done,o={}){const L=typeof id==='string'?SCENES[id]:id;if(!L||!L.length){done&&done();return}if(CUT)endScene(true);need_('title');need_('cast');need_('fx');for(const q of L){for(const a of q.a||[])if(ART[a[0]])ready(a[0]);if(q.bg)setReady(q.bg,q.p)}drumFace();const d=document.createElement('div');d.id='cut';d.innerHTML='<canvas></canvas><div class="cb t"></div><div class="cb b"></div><button class="cs">건너뛰기</button><div class="ct" aria-live="polite"><b></b><p></p></div><h2 hidden></h2><h1 hidden></h1>';document.body.append(d);const c=d.querySelector('canvas');joy.x=joy.y=0;keys={};CUT={id:o.id||(typeof id==='string'?id:''),L,i:-1,d,c,g:c.getContext('2d'),done,wasP:paused,t0:0,o,raf:0};paused=true;
 d.querySelector('.cs').onclick=e=>{e.stopPropagation();endScene()};d.onclick=()=>{if(!CUT)return;audio();const s=CUT.L[CUT.i];if(s&&s.t&&CUT.n<s.t.length){CUT.n=s.t.length;CUT.full=1}else if(performance.now()-CUT.t0>350)nextShot()};
 const size=()=>{const q=Math.min(2,devicePixelRatio||1);c.width=innerWidth*q;c.height=innerHeight*q;CUT.q=q};CUT.size=size;addEventListener('resize',size);size();requestAnimationFrame(()=>d.classList.add('on'));nextShot();CUT.raf=requestAnimationFrame(cutLoop)}
function nextShot(){const C=CUT;if(!C)return;C.i++;const s=C.L[C.i];if(!s)return endScene();C.prev=C.i?C.snap:null;C.t0=performance.now();C.n=0;C.full=0;C.voice=false;C.said=false;C.sf={};C.pt=null;const b=C.d.querySelector('.ct b'),p=C.d.querySelector('.ct p');b.textContent=s.w&&s.w!=='해설'?s.w.replace('북장이의딸','북장이의 딸'):'';b.hidden=!b.textContent;p.textContent='';C.d.querySelector('.ct').classList.toggle('nar',!s.w||s.w==='해설');const h=C.d.querySelector('h1');h.hidden=!s.h;h.innerHTML=s.h||'';const y=C.d.querySelector('h2');y.hidden=!s.y;y.textContent=s.y||'';hush();const nx=C.L[C.i+1],id=q=>C.id+'_'+q+((C.L[q]||{}).fv||'');voLoad(id(C.i));if(nx)voLoad(id(C.i+1))}
function endScene(cut){const C=CUT;if(!C)return;CUT=null;hush();cancelAnimationFrame(C.raf);removeEventListener('resize',C.size);const d=C.d;d.classList.remove('on');d.classList.add('off');setTimeout(()=>d.remove(),450);BGC.clear();if(C.id)try{localStorage.setItem('haeoreum-seen-'+C.id,'1')}catch(e){}paused=!S||!$('panel').hidden||!!ED;if(!cut&&C.done)C.done()}
const shotLen=s=>Math.max(s.s||2.6,s.t?1.5+s.t.length*.13:0);
function cutLoop(){const C=CUT;if(!C)return;C.raf=requestAnimationFrame(cutLoop);const s=C.L[C.i],t=(performance.now()-C.t0)/1000;if(!s)return;
 if(s.t&&!C.said&&t>(s.dl||.45)){C.said=true;C.tt=t;C.voice=speak((C.id||'x')+'_'+C.i+(s.fv||''),s.sp||s.t,s.v||s.w||'해설',()=>{if(CUT===C&&C.L[C.i]===s)C.vend=performance.now()});C.vend=0}
 if(C.said&&s.t&&!C.full){C.n=Math.min(s.t.length,Math.floor((t-C.tt)*15));}if(s.t){const p=C.d.querySelector('.ct p'),x=C.said?s.t.slice(0,C.n):'';if(p.textContent!==x)p.textContent=x}
 drawShotC(C,s,t);music();
 const len=shotLen(s),max=len+7;if(s.hold)return;if(t>len&&(!C.voice||!voOn()||C.vend&&performance.now()-C.vend>350||t>max))nextShot()}
function drawShotC(C,s,t){const g=C.g,q=C.q,W=innerWidth,H=innerHeight,len=shotLen(s)+1,u=Math.min(1,t/len),e=u*u*(3-2*u);g.setTransform(q,0,0,q,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#0a0614';g.fillRect(0,0,W,H);const[z0,z1,mx,my]=s.c||[1,1.07,0,0],z=z0+(z1-z0)*e,still=calmFx();let sx=0,sy=0;const F=s.f||[];
 if(!still&&F.includes('quake')){sx=Math.sin(t*70)*4*Math.max(0,1-t*.6);sy=Math.cos(t*61)*4*Math.max(0,1-t*.6)}
 g.save();g.translate(W/2+sx,H*.5+sy);g.scale(z,z);g.translate(-W/2-(mx||0)*W*(e-.5),-H/2-(my||0)*H*(e-.5));
 if(s.r){const a=s.r,b=s.r2||a,r=a.map((v,i)=>v+(b[i]-v)*e);g.save();g.setTransform(q,0,0,q,sx*q,sy*q);titleShot(g,W,H,r);if(s.dim){g.fillStyle=`rgba(14,8,34,${s.dim})`;g.fillRect(-9,-9,W+18,H+18)}g.restore()}
 else if(s.bg&&SET[s.bg])g.drawImage(backdrop(s.bg,W,H,q,s.p),-W*.12,-H*.06,W*1.24,H*1.12);
 if(s.dimv>0){g.fillStyle=`rgba(10,8,28,${s.dimv})`;g.fillRect(-W,-H,W*3,H*3)}
 for(const k of F)cutFx(k,g,W,H,t,s,0,C);
 (s.a||[]).forEach((a,i)=>{const[k0,x,y,h,inn,fl]=a,k=k0==='hero'?'C'+hKey()+'b':k0==='heroU'?'C'+hKey()+'u':k0==='heroD'?'C'+hKey()+'d':k0==='heroS'?'C'+hKey()+'s':k0;if(!ART[k]||!ready(k))return;const talk=s.w&&i===(s.k||0)&&C.said&&(!C.vend)&&t%1.6<.75&&ART[k+'_1'],im=crop(talk&&ready(k+'_1')?k+'_1':k),d=Math.max(0,1-(t-i*.12)/.7),ea=1-Math.pow(1-Math.min(1,Math.max(0,(t-i*.12)/.7)),3),hh=Math.min(H*h,W*h*1.75)*(talk?im.height/crop(k).height:1),w=hh*im.width/im.height;let X=W*x,Y=H*y,al=1;if(inn==='l')X-=(1-ea)*W*.5;else if(inn==='r')X+=(1-ea)*W*.5;else if(inn==='up')Y+=(1-ea)*H*.3;else al=ea;if(inn==='walk'){X=W*(x+(fl?-1:1)*(e-.5)*.34);al=1}const br=1+Math.sin(t*2.1+i*2)*.006,bob=inn==='walk'?-Math.abs(Math.sin(t*6.5+i))*hh*.018:0;g.save();g.globalAlpha=al*.4;g.fillStyle='#0a0614';g.beginPath();g.ellipse(X,Y,w*.36,hh*.03,0,0,7);g.fill();g.globalAlpha=al;g.translate(X,Y+bob);g.scale(fl?-(2-br):2-br,br);if(s.sil){const o=C.sil||(C.sil=new Map);let v=o.get(im);if(!v){v=document.createElement('canvas');v.width=im.width;v.height=im.height;const p=v.getContext('2d');p.drawImage(im,0,0);p.globalCompositeOperation='source-atop';p.fillStyle=s.sil;p.fillRect(0,0,v.width,v.height);o.set(im,v)}g.drawImage(v,-w/2,-hh,w,hh)}else g.drawImage(im,-w/2,-hh,w,hh);g.restore()});
 for(const k of F)cutFx(k,g,W,H,t,s,1,C);g.restore();
 for(const k of F)cutFx(k,g,W,H,t,s,2,C);
 {const v=g.createRadialGradient(W/2,H*.46,Math.min(W,H)*.35,W/2,H*.5,Math.hypot(W,H)*.62);v.addColorStop(0,'#0a061400');v.addColorStop(1,'#0a0614aa');g.fillStyle=v;g.fillRect(0,0,W,H)}
 const fi=s.cut?0:Math.max(0,1-t/.45);if(fi>0){g.fillStyle=`rgba(${s.wh?'255,244,214':'10,6,20'},${fi})`;g.fillRect(0,0,W,H)}}
const hKey=()=>S?S.job+(S.fem?'f':'m'):'0m';
// 효과. 층 0은 인물 뒤, 1은 인물 앞, 2는 화면에 붙은 것
function cutFx(k,g,W,H,t,s,ly,C){const m=Math.min(W,H),once=(n,at,f)=>{if(t>=at&&!C.sf[n]){C.sf[n]=1;f()}},gl=(c,x,y,r,a)=>{g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,Math.min(1,a));g.drawImage(glow(c),x-r,y-r,r*2,r*2);g.restore()};
 const cx_=W*.5,cy=H*.36,R=m*.3;
 switch(k){
 case'drum':case'crack':case'mend':case'tremble':{if(ly!==1)return;const im=drumFace();let pop=0;const bt=t%1.6;if(k!=='crack'||t<1.5){pop=Math.max(0,1-bt*3)*.06;for(let i=0;i<4;i++)once('b'+i,i*1.6+.05,()=>{if(k!=='crack'||i<1)drumHit(.8)});for(let i=0;i<2;i++){const r=R*(1+((bt+i*.35)*.9));g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,.5-bt*.42);g.strokeStyle='#ffd98a';g.lineWidth=3;g.beginPath();g.arc(cx_,cy,r,0,7);g.stroke();g.restore()}}gl('#ffb45a',cx_,cy,R*2.3,.5);const r=R*(1+pop);if(k==='drum'){g.drawImage(im,cx_-r,cy-r,r*2,r*2);return}
  const v=k==='crack'?Math.max(0,t-1.5):k==='mend'?Math.max(0,2.6-t)*.55:.16+Math.sin(t*9)*.015;if(k==='crack')once('cr',1.5,()=>crackS());if(k==='mend')once('mn',2.6,()=>{drumHit(1.2);shine()});if(!v&&k!=='tremble'){g.drawImage(im,cx_-r,cy-r,r*2,r*2);return}
  for(let i=0;i<5;i++){const a=(WED[i]+WED[i+1])/2,d=k==='crack'?R*(.12*Math.min(1,v*4)+v*v*1.5):R*v*1.5,j=k==='tremble'&&!calmFx()?Math.sin(t*50+i*9)*2:0,x=cx_+Math.cos(a)*d+j,y=cy+Math.sin(a)*d+(k==='crack'?v*v*H*.05:0);gl(['#c98a4a','#f0d0a0','#ff8a4a','#ff6a5a','#ffd84a'][i],x+Math.cos(a)*R*.5,y+Math.sin(a)*R*.5,R*.7,.5);shard(g,i,x,y,R,(k==='crack'?v*(i%2?1:-1)*.7:v*(i%2?.5:-.5)*(k==='mend'?1:0)),1)}if(k==='crack'&&v>0&&v<.25){g.save();g.fillStyle='#fff6d8';g.globalAlpha=1-v*4;g.fillRect(-W,-H,W*3,H*3);g.restore()}return}
 case'piece':{if(ly!==1)return;const i=s.n,a=(WED[i]+WED[i+1])/2,ea=1-Math.pow(1-Math.min(1,t/1.2),3),x=cx_,y=cy+Math.sin(t*1.8)*6+(1-ea)*H*.2,q=R*1.25;once('sh',.5,()=>shine());for(let j=0;j<12;j++){g.save();g.translate(x,y);g.rotate(j*.5236+t*.16);g.globalCompositeOperation='lighter';g.globalAlpha=.13*ea;g.fillStyle='#ffe6a0';g.beginPath();g.moveTo(0,0);g.lineTo(-R*.16,-R*3.2);g.lineTo(R*.16,-R*3.2);g.fill();g.restore()}gl(['#c98a4a','#f0d0a0','#ff8a4a','#ff6a5a','#ffd84a'][i],x,y,q*1.3,.8);shard(g,i,x-Math.cos(a)*q*.52,y-Math.sin(a)*q*.52,q,Math.sin(t*.9)*.08,ea);return}
 case'rays':{if(ly!==0)return;const x=W*(s.rx||.5),y=H*(s.ry||.3);for(let j=0;j<16;j++){g.save();g.translate(x,y);g.rotate(j*.3927+t*.07);g.globalCompositeOperation='lighter';g.globalAlpha=.09+.04*Math.sin(t*2+j);g.fillStyle='#ffe0a0';g.beginPath();g.moveTo(0,0);g.lineTo(-W*.05,-H*1.2);g.lineTo(W*.05,-H*1.2);g.fill();g.restore()}return}
 case'motes':case'snowf':case'ember':case'petal':case'dust':{if(ly!==2)return;const n=k==='snowf'?70:34,co={motes:'#ffe6a0',snowf:'#ffffff',ember:'#ff9a4a',petal:'#f7b3c8',dust:'#b58cff'}[k],up=k==='motes'||k==='ember'||k==='dust';for(let i=0;i<n;i++){const v=.04+h2(i,2,7)*.09,p=(h2(i,1,7)+t*v)%1,y=up?H*(1-p):H*p,x=W*((h2(i,3,7)+Math.sin(t*.7+i)*.03+(k==='snowf'||k==='petal'?t*.03:0))%1),r=1+h2(i,4,7)*(k==='petal'?3.4:2.4);if(k==='motes'||k==='ember'||k==='dust')gl(co,x,y,r*4,.8*Math.sin(p*3.14));else{g.save();g.globalAlpha=.85;g.fillStyle=co;g.translate(x,y);if(k==='petal'){g.rotate(t+i);g.scale(1,.5)}g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore()}}return}
 case'smoke':{if(ly!==(s.sm||0))return;once('gl',.2,()=>gloom());for(let i=0;i<16;i++){const p=(t*.12+h2(i,5,3))%1,x=W*(.5+(h2(i,6,3)-.5)*1.1),y=H*(.78-p*.5);g.save();g.globalAlpha=.32*Math.sin(p*3.14);g.drawImage(glow(i%3?'#3a1f5c':'#0c0818'),x-m*.4,y-m*.34,m*.8,m*.68);g.restore()}return}
 case'bolt':{if(ly!==2)return;for(const at of[.8,1.05,2.6]){once('bo'+at,at,()=>{if(sEl()){noise(AC.currentTime,.7,.35,240);noise(AC.currentTime,.1,.3,2200)}});const v=t-at;if(v>0&&v<.22){g.save();g.globalAlpha=(1-v/.22)*.55;g.fillStyle='#d8c8ff';if(!calmFx())g.fillRect(0,0,W,H);g.globalAlpha=1-v/.22;g.strokeStyle='#f4ecff';g.lineWidth=3;g.beginPath();let x=W*(.3+h2(at*10|0,2,2)*.4),y=0;g.moveTo(x,y);while(y<H*.55){y+=H*.05;x+=(h2(y|0,at*9|0,4)-.5)*W*.14;g.lineTo(x,y)}g.stroke();g.restore()}}return}
 case'fog':{if(ly!==1)return;for(let i=0;i<9;i++){const x=((h2(i,7,2)+t*.018*(i%2?1:-1))%1+1)%1*W*1.4-W*.2,y=H*(.44+h2(i,8,2)*.3);g.save();g.globalAlpha=.4;g.drawImage(glow('#dfe8ec'),x-W*.4,y-H*.09,W*.8,H*.18);g.restore()}return}
 case'eyes':{if(ly!==1)return;for(let i=0;i<9;i++){const x=W*(.08+h2(i,1,4)*.84),y=H*(.42+h2(i,2,4)*.22),a=Math.max(0,Math.min(1,(t-.4-i*.25)*2))*(((t*1.3+i*.7)%4)<.15?.1:1);for(const d of[-1,1]){gl(i%3?'#ff5a3a':'#ffd84a',x+d*m*.013,y,m*.022,a);gl('#ffffff',x+d*m*.013,y,m*.006,a)}}return}
 case'gods':{if(ly!==1)return;const n=['dragon','tiger','bird','turtle'],i=Math.min(3,t/.95|0),k_='g'+n[i];if(!ready(k_)){n.forEach(q=>ready('g'+q));return}const v=(t-i*.95)/.95,im=IM[n[i]],w=Math.max(W*1.15,H*.62),h=w*im.height/im.width;once('g'+i,i*.95,()=>drumHit(.6));g.save();g.globalAlpha=i===3&&v>1?1:Math.min(1,v*5)*(v>.85&&i<3?(1-v)*6.6:1);g.drawImage(im,cx_-w/2-v*W*.03,H*.42-h/2,w,h);if(t>3.6){g.globalAlpha=Math.min(.75,(t-3.6)*.5);g.fillStyle='#0a0614';g.fillRect(-W,-H,W*3,H*3)}g.restore();return}
 case'mask':{if(ly!==1)return;const a=ART.pjmask;if(!ready('pjmask'))return;const c=crop('pjmask'),w=m*.5,h=w*c.height/c.width;gl('#b56cf0',cx_,cy,m*.5,.5);g.save();g.translate(cx_,cy+Math.sin(t*1.6)*6);g.rotate(Math.sin(t*.8)*.08);g.drawImage(c,-w/2,-h/2,w,h);g.restore();return}
 case'jars':{if(ly!==1)return;for(let i=0;i<14;i++){const x=W*(.06+h2(i,1,6)*.88),y=H*(.55+h2(i,2,6)*.13),op=Math.max(0,Math.min(1,(t-(s.op||99)-i*.05)*2));gl('#ffd98a',x,y-(op*H*.3)*(t-(s.op||99))*.4,m*(.035+op*.1),.55+.35*Math.sin(t*3+i))}if(s.op)once('op',s.op,()=>shine());return}
 case'chase':{if(ly!==0)return;for(let i=0;i<7;i++){const x=W*(-.05+h2(i,1,8)*.24+t*.015),y=H*(.6+h2(i,2,8)*.06);gl('#ff7a2a',x,y,m*.06,.5+.3*Math.sin(t*9+i*3));gl('#fff0b0',x,y,m*.02,.9)}return}
 case'turtles':{if(ly!==0||!ready('m10'))return;const c=crop('m10');for(let i=0;i<9;i++){const p=1-i/9,y=H*(.63+p*.3),k_=Math.max(0,Math.min(1,(t-.3-(8-i)*.22)*1.8)),z=m*(.1+p*.12),x=W*(.5+(i%2?.05:-.05)*(1+p));g.save();g.globalAlpha=k_;g.drawImage(c,x-z/2,y-z*.62+(1-k_)*z*.6+Math.sin(t*2+i)*2,z,z*c.height/c.width);g.globalAlpha=k_*.5;g.strokeStyle='#e8ffff';g.lineWidth=2;g.beginPath();g.ellipse(x,y,z*.6,z*.14,0,0,7);g.stroke();g.restore()}return}
 case'egg':case'hatch':case'eggs':{if(ly!==(k==='egg'?0:1))return;const egg=(x,y,r,c1,c2,a)=>{g.save();g.globalAlpha=a;gl('#ffe6a0',x,y-r*.6,r*2.4,.75*a);const q=g.createRadialGradient(x-r*.3,y-r*1.1,r*.1,x,y-r*.6,r*1.3);q.addColorStop(0,'#ffffff');q.addColorStop(.35,c1);q.addColorStop(1,c2);g.fillStyle=q;g.beginPath();g.moveTo(x,y-r*1.75);g.bezierCurveTo(x+r*.72,y-r*1.7,x+r*1.05,y-r*.2,x,y);g.bezierCurveTo(x-r*1.05,y-r*.2,x-r*.72,y-r*1.7,x,y-r*1.75);g.fill();g.restore()};
  if(k==='eggs'){for(let i=0;i<6;i++){const a=Math.max(0,Math.min(1,(t-.3-i*.3)*2)),x=W*(.5+(i%3-1)*.24),y=H*(i<3?.52:.68)+Math.sin(t*1.7+i)*4;once('e'+i,.3+i*.3,()=>sEl()&&tone(440*2**([0,2,4,7,9,12][i]/12),AC.currentTime,1.4,.1,'sine'));egg(x,y,m*.105,'#ffe08a','#d9932e',a)}return}
  const X=W*(k==='egg'?.4:.5),Y=H*(k==='egg'?.76:.7),R_=m*(k==='egg'?.1:.24);if(k==='hatch'&&t>3.4){const v=t-3.4;once('ha',3.4,()=>{crackS();shine()});for(let j=0;j<14;j++){g.save();g.translate(X,Y-R_*.8);g.rotate(j*.449+t*.2);g.globalCompositeOperation='lighter';g.globalAlpha=.16*Math.min(1,v*2);g.fillStyle='#ffe6a0';g.beginPath();g.moveTo(0,0);g.lineTo(-m*.09,-H*.7);g.lineTo(m*.09,-H*.7);g.fill();g.restore()}const kd=ready('v12d')&&crop('v12d');if(kd){const h=R_*2.1*Math.min(1,v*2),w=h*kd.width/kd.height;g.drawImage(kd,X-w/2,Y-h,w,h)}for(let j=0;j<8;j++){const a=j*.785,d=v*m*.4;g.save();g.globalAlpha=Math.max(0,1-v*.8);g.translate(X+Math.cos(a)*d,Y-R_*.8+Math.sin(a)*d+v*v*60);g.rotate(v*4+j);g.fillStyle='#fff6e0';g.beginPath();g.moveTo(-R_*.2,0);g.lineTo(R_*.1,-R_*.24);g.lineTo(R_*.24,R_*.12);g.fill();g.restore()}return}
  const sh=k==='hatch'&&t>1.6&&!calmFx()?Math.sin(t*46)*3*Math.min(1,(t-1.6)):0;egg(X+sh,Y,R_,'#fff6e4','#d8b888',1);if(k==='hatch'&&t>2){g.save();g.strokeStyle='#8a5a34';g.lineWidth=2;g.beginPath();const n=Math.min(6,(t-2)*5);g.moveTo(X+sh-R_*.5,Y-R_*.9);for(let j=1;j<=n;j++)g.lineTo(X+sh-R_*.5+j*R_*.17,Y-R_*(j%2?1.12:.86));g.stroke();g.restore()}return}
 case'chest6':{if(ly!==1)return;const c=ready('ichest0')&&crop('ichest0');if(!c)return;const e=1-Math.pow(1-Math.min(1,t/3.6),2),y=H*(-.1+e*.55),x=W*.5+Math.sin(t*1.1)*W*.03,w=m*.24,h=w*c.height/c.width;once('cs',.8,()=>shine());g.save();g.globalCompositeOperation='lighter';const l=g.createLinearGradient(0,0,0,H*.75);l.addColorStop(0,'#ffe6a088');l.addColorStop(1,'#ffe6a000');g.fillStyle=l;g.beginPath();g.moveTo(W*.44,-9);g.lineTo(W*.56,-9);g.lineTo(W*.74,H*.75);g.lineTo(W*.26,H*.75);g.fill();g.restore();gl('#ffd84a',x,y,w*1.3,.8);g.strokeStyle='#c8372d';g.lineWidth=3;g.beginPath();g.moveTo(W*.5,-9);g.lineTo(x,y-h*.4);g.stroke();g.drawImage(c,x-w/2,y-h/2,w,h);return}
 case'fire2':{if(ly!==1||!ready('fflame'))return;const c=crop('fflame');for(const x of[.5]){const w=m*.13,h=w*c.height/c.width*(1+Math.sin(t*13)*.08),X=W*x,Y=H*.8;gl('#ff9a3a',X,Y-h*.4,w*2.6,.6+.1*Math.sin(t*17));if(s.bg!=='gate0')g.drawImage(c,X-w/2,Y-h,w,h)}return}
 case'flash':{if(ly!==2)return;const v=Math.max(0,1-t*1.3);g.fillStyle=`rgba(255,244,214,${v})`;g.fillRect(0,0,W,H);return}
 case'warm':{if(ly!==2)return;const v=Math.min(.34,t*.12);g.save();g.globalCompositeOperation='lighter';const l=g.createLinearGradient(0,0,0,H);l.addColorStop(0,`rgba(255,190,110,${v})`);l.addColorStop(1,'rgba(255,140,90,0)');g.fillStyle=l;g.fillRect(0,0,W,H);g.restore();return}}}
/* ---------- 대본 ---------- */
const FOLKS=[['v14s0',.2,.74,.2,'walk'],['v1s0',.72,.7,.17,'walk',1],['v12s0',.44,.79,.15,'walk'],['v3s1',.9,.77,.19,'walk',1]];
const SCENES={
 open:[
  {r:[.5,.2,.95],r2:[.5,.4,.8],f:['motes'],s:5.5,t:'먼 옛날, 다섯 나라의 아침은 북소리와 함께 왔다.'},
  {bg:'morning',f:['drum','motes'],c:[1.02,1.12,0,0],s:5.5,t:'새벽마다 해오름 북이 울리면, 그 소리를 따라 해가 떠올랐다.'},
  {bg:'village',a:FOLKS,c:[1.02,1.08,.05,0],f:['petal'],s:5,t:'사람들은 밭을 갈고, 쇠를 벼리고, 바다로 배를 띄웠다.'},
  {bg:'night',f:['smoke','bolt','dust'],a:[['Cking0',.5,.76,.42,'up']],sil:'#0a0616cc',c:[1,1.16,0,-.04],s:5.5,t:'그러던 어느 그믐밤, 이름 모를 그림자가 북을 찾아왔다.'},
  {bg:'night',f:['smoke','dust'],a:[['Cking2',.5,.86,.62]],c:[1.05,1.18,0,-.03],w:'그믐왕',s:4,t:'아침은… 이제 오지 않는다.'},
  {bg:'night',f:['crack','quake','dust'],c:[1,1.08,0,0],s:5.5,dl:1.9,t:'북은 다섯 조각으로 깨져, 세상 곳곳으로 흩어졌다.'},
  {r:[.6,.62,.72],r2:[.45,.66,.72],dim:.68,f:['eyes','dust'],s:5.5,t:'그날부터 해는 날마다 조금씩 늦게 떴고, 어둠 속에서 짐승들이 눈을 떴다.'},
  {bg:'cave',f:['gods','dust'],c:[1,1.04,0,0],s:6,t:'다섯 나라를 지키던 사신수마저, 깊은 잠에 들었다.'},
  {r:[.5,.86,.95],r2:[.5,.7,.95],f:['motes','warm'],s:5.5,t:'하지만 아직, 아침을 기억하는 사람들이 있었다.'},
  {r:[.5,.5,1],r2:[.5,.46,1],f:['motes','warm','flash'],wh:1,cut:1,c:[1.06,1,0,0],s:4.5,h:'해오름<br>다섯나라'}],
 begin:[
  {bg:'mount',a:[['heroS',.42,.8,.36,'walk']],f:['motes'],c:[1.02,1.1,.06,0],s:5,t:'북소리가 끊긴 지 백 일째 되던 날, 한 사람이 길을 떠났다.'},
  {bg:'gate',p:undefined,a:[['heroU',.5,.86,.42,'up']],f:['petal'],c:[1,1.12,0,-.03],s:4.5,t:'가슴 속에, 마지막 아침의 북소리를 품은 채로.'}],
 c0:[
  {bg:'palace',a:[['LORD',.5,.8,.44]],w:'성주',s:3.5,t:'새벽을 부르던 해오름 북이 깨졌네.'},
  {bg:'night',f:['crack','dust'],w:'성주',s:5,dl:1.7,t:'다섯 조각이 흩어진 뒤로, 해가 날마다 늦게 뜨지.'},
  {bg:'palace',a:[['LORD',.3,.82,.44],['heroS',.76,.86,.4,'r',1]],w:'성주',c:[1.05,1.12,0,0],t:'자네 눈에 아직 아침이 남아 있군. 첫 울음이 들린 굴부터 살펴 주게.'}],
 c1:[
  {bg:'cave',a:[['hero',.32,.84,.42,'l']],f:['drum','dust'],s:5,t:'쓰러진 우두머리의 가슴에서, 작은 북소리가 났다.'},
  {bg:'cave',a:[['heroD',.5,.86,.46]],f:['motes'],c:[1.05,1.15,0,0],t:'북은 깨졌어도, 아직 살아 있었다.'},
  {bg:'night',f:['smoke','dust'],a:[['Cking0',.5,.82,.52,'up']],sil:'#0a0616aa',w:'그믐왕',s:4,t:'누가… 내 밤을 깨우느냐.'}],
 c2:[
  {bg:'palace',a:[['Clord1',.5,.82,.46]],w:'북장이의딸',t:'나는 북을 만든 장인의 딸일세.'},
  {bg:'night',f:['smoke','bolt','dust'],a:[['Cking0',.5,.76,.4]],sil:'#0a0616cc',w:'북장이의딸',k:9,t:'아버지는 북을 지키다, 그믐왕에게 끌려가셨네.'},
  {bg:'palace',a:[['Clord1',.32,.84,.46],['heroS',.78,.87,.4,'r',1]],w:'북장이의딸',c:[1.04,1.12,0,0],t:'첫 조각은 이 성 가까이에 묻혀 있어. 부디, 아침을 되찾아 주게.'}],
 c3:[{bg:'cave',f:['piece','motes'],n:0,s:5,t:'북통을 이루던, 나무 조각.'},{bg:'morning',a:[['heroU',.5,.86,.42]],f:['petal','warm'],t:'손을 대자, 이른 아침 숲의 냄새가 났다.'}],
 c4:[{bg:'snow',a:[['Cride0',.36,.82,.42,'l']],f:['snowf'],w:'말지기',v:'노인',t:'눈길을 뚫고 여기까지 오다니. 조각은 우리가 지키고 있었소.'},{bg:'snow',f:['piece','snowf'],n:1,s:5,t:'둘째 조각, 가죽.'},{bg:'snow',a:[['Cride0_1',.3,.82,.42],['heroS',.74,.85,.4,'r',1]],f:['snowf'],w:'말지기',v:'노인',t:'이 말과 함께 가시오. 북이 울리면, 우리도 듣겠소.'}],
 c5:[{bg:'forge',a:[['Csmith0',.42,.82,.46]],f:['ember'],w:'대장장이',v:'노인',t:'가마 가장 깊은 곳에서, 그것만은 식지 않더군.'},{bg:'forge',f:['piece','ember'],n:2,s:5,t:'셋째 조각, 쇠못은 아직 따뜻했다.'},{bg:'forge',a:[['Csmith0_1',.42,.82,.48]],f:['ember'],w:'대장장이',v:'노인',t:'쇠는 두드릴수록 맑게 우는 법. 북도, 사람도 그럴 걸세.'}],
 c6:[{bg:'sea',f:['fog'],c:[1,1.1,.12,0],s:4.5,t:'동쪽 바다를 건너, 안개의 섬에 닿았다.'},{bg:'palace',a:[['LORD',.5,.82,.46]],w:'성주',t:'먼 길 오셨소. 그믐왕의 배가 지난 뒤로, 안개가 걷히지 않소.'},{bg:'sea',f:['fog','smoke'],sm:1,a:[['Csail0',.34,.88,.44,'l']],w:'선장',v:'노인',t:'섬 안쪽 굴에 그 부하가 숨어 있소. 조심하시오.'}],
 c7:[{bg:'cave',f:['mask','dust','smoke'],s:5,t:'부하의 탈 밑에는, 아무 얼굴도 없었다.'},{bg:'gate',f:['dust'],c:[1.1,1,0,0],t:'탈 안쪽에는, 바다 건너 대륙의 성 이름이 적혀 있었다.'}],
 c8:[{bg:'gate',a:[['heroU',.5,.88,.36,'up']],f:['petal'],c:[1,1.12,0,-.02],s:4.5,t:'대륙의 첫 성문. 붉은 벽 너머로 낯선 북소리가 들렸다.'},{bg:'palace',a:[['LORD',.5,.82,.46]],w:'성주',t:'그믐왕? 이곳 장터에서는, 밤을 파는 상인이라 부르지.'},{bg:'market',f:['jars','dust'],a:[['Cking0',.5,.76,.36]],sil:'#0a0616cc',w:'성주',k:9,t:'아침을 사들여, 어디론가 가져간다네.'}],
 c9:[{bg:'market',f:['jars','dust'],c:[1,1.1,.08,0],s:4.5,t:'항아리 수백 개에, 아침 빛이 갇혀 있었다.'},{bg:'market',f:['jars','rays','motes','warm'],op:.7,ry:.62,a:[['heroU',.5,.88,.36]],s:5.5,t:'뚜껑을 열자 잠깐, 온 성에 해가 들었다.'}],
 c10:[{bg:'water',c:[1,1.1,-.06,.04],s:4.5,t:'백제의 화공이, 마지막 붉은빛을 칠해 물 밑에 숨겨 둔 조각.'},{bg:'water',f:['piece','motes'],n:3,s:5,t:'넷째 조각, 단청이 다시 빛을 찾았다.'}],
 c11:[{bg:'mount',f:['piece','motes'],n:4,s:5,t:'신라의 산에서, 다섯째 조각 금고리를 찾았다.'},{bg:'temple',f:['tremble','dust','quake'],s:5,t:'다섯 조각이 서로를 부르며, 떨기 시작했다.'}],
 c12:[{bg:'palace',a:[['Csmith0',.14,.79,.33,'l'],['Cride0',.32,.77,.32,'l'],['Clord1',.5,.81,.37],['Csail0',.69,.77,.32,'r'],['Clord0',.87,.79,.35,'r']],w:'북장이의딸',k:2,s:5,t:'다섯 나라의 손이 모였네.'},{bg:'night',f:['mend','motes'],s:6,t:'나무와 가죽, 쇠와 단청과 금. 북이 다시 하나가 되었다.'},{bg:'palace',a:[['Clord1',.32,.84,.46],['heroS',.78,.87,.4,'r',1]],w:'북장이의딸',t:'이제 남은 것은, 북을 칠 사람과 칠 곳뿐일세.'}],
 c13:[{bg:'temple',f:['smoke','dust'],a:[['Cking0',.5,.82,.48]],w:'그믐왕',t:'나는… 그 북을 만든 북장이였다.'},{bg:'village',a:FOLKS,f:['dust'],c:[1.1,1,0,0],w:'그믐왕',k:9,t:'아침이 오면, 모두가 떠나갔지. 그래서 해를 멈추려 했다.'},{bg:'temple',a:[['Clord1',.7,.84,.44,'r',1],['Cking0',.26,.82,.46]],f:['motes'],w:'북장이의딸',t:'아버지… 아침은 떠나는 때가 아니라, 돌아오는 때예요.'}],
 c14:[{bg:'temple',f:['smoke','flash'],a:[['Cking3',.5,.8,.46]],sil:'#fff2d499',s:4.5,t:'마지막 그믐이 걷혔다.'},{bg:'morning',f:['drum','motes','warm'],a:[['heroU',.5,.96,.36]],s:6.5,t:'북이 울렸다. 다섯 나라에, 같은 아침이 왔다.'},{bg:'village',a:[['Clord1',.3,.8,.34],['Clord0',.5,.79,.36],['Csmith0_1',.72,.8,.34],['Cride1_1',.9,.82,.32]],f:['petal','warm'],s:5,t:'사람들은 다시 밭을 갈고, 쇠를 벼리고, 바다로 배를 띄웠다.'},{r:[.5,.8,1],r2:[.5,.44,.95],f:['motes','warm'],s:7,t:'이 새벽은, 그대의 것이다.'},{r:[.5,.44,.95],r2:[.5,.36,.9],f:['motes','warm','petal'],cut:1,s:6,h:'해오름<br>다섯나라<small>끝까지 함께해 주어 고맙습니다</small>'}],
 rise:[{bg:'temple',a:[['heroU',.5,.86,.42]],f:['rays','motes'],s:4.5,t:'시련의 불이 꺼지고, 하늘에서 한 줄기 빛이 내려왔다.'},{bg:'temple',a:[['hero',.5,.88,.56,'up']],f:['rays','motes','flash','quake'],ry:.45,cut:1,c:[1.12,1,0,0],s:4,t:'그 이름이, 별이 되어 새겨졌다.'}]
};
// 나라에 처음 들어설 때: 그 나라가 어떻게 태어났고 지금 어떤지. y는 위에 뜨는 해, sp는 읽을 글
const HIST=[
 [{bg:'river',y:'기원전 37년',a:[['C1ms',.4,.86,.36,'walk']],f:['chase'],t:'활을 잘 쏘던 주몽이, 쫓기던 끝에 큰 강 앞에 섰다.',sp:'기원전 삼십칠 년. 활을 잘 쏘던 주몽이, 쫓기던 끝에 큰 강 앞에 섰다.'},
  {bg:'water',f:['turtles','motes'],a:[['C1mu',.5,.76,.24]],c:[1,1.1,0,.03],t:'그러자 물고기와 자라가 떠올라, 다리를 놓아 주었다고 전해진다.'},
  {bg:'mount',p:0,h:'고구려',f:['petal'],c:[1,1.12,0,-.03],t:'강을 건넌 주몽은 졸본에 도읍을 정하고, 나라를 세웠다. 고구려다.'},
  {bg:'mount',p:0,a:[['C1mb',.24,.86,.36,'l'],['C5mb',.74,.88,.38,'r',1]],f:['petal'],t:'험한 산마다 성을 쌓고, 말 위에서 활을 쏘는 무사들이 북쪽을 지켰다.'},
  {bg:'night',p:0,f:['eyes','dust'],c:[1.02,1.12,0,0],t:'그러나 지금, 밤이 길어지자 성벽 너머 짐승들이 밤마다 문을 두드린다.'},
  {bg:'gate0',f:['ember','fire2'],a:[['heroU',.5,.9,.36,'up']],t:'봉화는 아직 꺼지지 않았다. 고구려는, 아침을 되찾아 줄 사람을 기다린다.'}],
 [{bg:'snow',y:'기원전 2세기 무렵',a:[['Cride0',.34,.84,.4,'l']],f:['snowf'],t:'송화강 너른 들에, 동명이라는 이가 나라를 세웠다고 전해진다.',sp:'기원전 이 세기 무렵. 송화강 너른 들에, 동명이라는 이가 나라를 세웠다고 전해진다.'},
  {bg:'snow',p:1,h:'부여',f:['snowf'],c:[1,1.12,0,-.03],t:'부여. 말과 소, 돼지와 개의 이름을 딴 벼슬아치들이 사방의 마을을 다스렸다.'},
  {bg:'snow',f:['drum','snowf'],t:'해마다 섣달이면 영고를 열어, 온 나라가 북을 치고 춤추며 하늘에 감사했다.'},
  {bg:'snow',f:['snowf','fog'],sil:'#1a2438aa',a:[['ahorse',.3,.8,.2],['ahorse',.7,.84,.22]],c:[1.1,1,0,0],t:'그러나 북소리가 사라진 뒤, 겨울은 끝나지 않고 들은 눈에 덮였다.'},
  {bg:'snow',a:[['Cride0',.26,.84,.4],['Cride1',.74,.85,.38]],f:['snowf','fire2'],t:'말지기들은 오늘도 눈밭에 불을 피우고, 다시 울릴 북을 기다린다.'}],
 [{bg:'morning',y:'기원전 18년',a:[['C0ms',.36,.86,.36,'walk'],['v1s0',.6,.8,.2,'walk'],['v14s0',.78,.82,.22,'walk'],['v12s0',.68,.86,.16,'walk']],f:['petal'],t:'주몽의 아들 온조가, 따르는 이들과 함께 남쪽으로 내려왔다.',sp:'기원전 십팔 년. 주몽의 아들 온조가, 따르는 이들과 함께 남쪽으로 내려왔다.'},
  {bg:'water',p:2,h:'백제',f:['petal'],c:[1,1.12,0,-.03],t:'한강 가 기름진 땅에 위례성을 쌓고 나라를 열었으니, 이것이 백제다.'},
  {bg:'water',f:['motes'],a:[['pboat',.3,.86,.3,'walk']],t:'백제 사람들은 바닷길을 누볐고, 그 손끝에서 빼어난 기와와 탑, 금빛 공예가 태어났다.'},
  {bg:'water',f:['fog','dust'],dimv:.35,c:[1.1,1,0,0],t:'그러나 지금, 아침 빛을 잃은 강에는 안개가 깔리고, 화공들은 붉은빛을 그리지 못한다.'},
  {bg:'village',a:[['Csmith1',.3,.84,.4],['Crise0',.72,.85,.4]],f:['motes'],t:'장인들은 붓을 놓지 않았다. 빛이 돌아오면, 가장 먼저 그려 낼 것이다.'}],
 [{bg:'mount',y:'기원전 57년',f:['egg','motes'],a:[['ahorse',.74,.78,.2,'fade',1]],sil:'#ffffffb0',t:'서라벌 우물가에, 흰 말 한 마리가 무릎을 꿇고 있었다.',sp:'기원전 오십칠 년. 서라벌 우물가에, 흰 말 한 마리가 무릎을 꿇고 있었다.'},
  {bg:'mount',f:['hatch','motes'],s:6.5,t:'말이 떠난 자리에는 커다란 알이 있었고, 그 알에서 박혁거세가 나왔다고 전해진다.'},
  {bg:'mount',p:3,h:'신라',f:['petal'],c:[1,1.12,0,-.03],t:'여섯 마을은 그를 임금으로 모셨다. 사로국, 훗날의 신라다.'},
  {bg:'mount',a:[['C0fb',.26,.86,.36,'l'],['C1fb',.54,.88,.38],['C4mb',.8,.86,.36,'r',1]],f:['petal'],t:'금관이 빛나고, 젊은 화랑들이 산과 물을 찾아 몸과 마음을 닦았다.'},
  {bg:'night',p:3,f:['eyes','smoke','dust'],t:'그러나 지금, 해가 늦게 뜨는 산마다 낯선 그림자가 들어앉았다.'},
  {bg:'mount',a:[['C0fu',.36,.88,.34],['C1fu',.64,.88,.34]],f:['petal'],c:[1,1.1,0,-.03],t:'화랑들은 산마루에 올라, 동쪽 바다만 바라보고 있다.'}],
 [{bg:'mount',y:'서기 42년',f:['chest6','motes'],a:FOLKS.map(a=>[a[0],a[1],a[2]+.06,a[3],'fade',a[5]]),s:6,t:'구지봉에 모인 사람들이 노래를 부르자, 하늘에서 금빛 상자가 내려왔다.',sp:'서기 사십이 년. 구지봉에 모인 사람들이 노래를 부르자, 하늘에서 금빛 상자가 내려왔다.'},
  {bg:'mount',f:['eggs','motes','rays'],s:6,t:'상자 속에는 황금 알 여섯 개. 맨 먼저 나온 이가 김수로, 금관가야의 첫 임금이라 전해진다.'},
  {bg:'forge',p:4,h:'가야',f:['ember'],c:[1,1.12,0,-.03],t:'가야는 쇠의 나라였다. 가야의 쇠는 바다 건너까지 팔려 나갔다.'},
  {bg:'forge',a:[['Csmith1',.5,.86,.46]],f:['fog','dust'],dimv:.3,t:'그러나 지금, 가마의 불은 자꾸만 사그라지고, 쇠는 제 소리를 잃었다.'},
  {bg:'forge',a:[['Csmith0_1',.36,.84,.44]],f:['ember'],t:'대장장이들은 마지막 불씨를 지키고 있다. 다시 맑게 울릴 쇠를 위해.'}],
 [{bg:'gate',y:'기원전 221년',a:[['Clord0',.5,.88,.4,'up']],f:['petal'],t:'진나라 시황제가, 서로 다투던 여러 나라를 하나로 묶었다.',sp:'기원전 이백이십일 년. 진나라 시황제가, 서로 다투던 여러 나라를 하나로 묶었다.'},
  {bg:'gate',p:5,h:'중국',f:['petal'],c:[1,1.12,0,-.03],t:'그 뒤로 왕조는 여러 번 바뀌었지만, 긴 성벽과 큰 장터는 사라지지 않았다.'},
  {bg:'gate',a:FOLKS,f:['motes'],t:'비단과 종이, 온갖 물건과 사람이 이 대륙으로 모여들었다.'},
  {bg:'market',f:['smoke','dust'],a:[['Cking0',.5,.8,.42]],sil:'#0a0616bb',t:'그러나 지금, 장터에 이상한 상인이 나타나 아침을 사들인다는 소문이 돈다.'},
  {bg:'market',f:['jars','dust'],c:[1,1.12,.06,0],t:'밤이 길어질수록, 그의 창고에는 항아리가 늘어 간다.'}],
 [{bg:'sea',y:'서기 3세기',f:['fog'],c:[1,1.1,.1,0],t:'바다 건너 섬들에는, 작은 나라 수십 개가 모여 있었다.',sp:'서기 삼 세기. 바다 건너 섬들에는, 작은 나라 수십 개가 모여 있었다.'},
  {bg:'sea',a:[['Cshrine1',.5,.88,.46]],f:['rays','motes'],ry:.4,t:'옛 기록은, 히미코라는 여왕이 그들을 이끌었다고 전한다.'},
  {bg:'sea',p:6,h:'왜',f:['petal'],c:[1,1.12,0,-.03],t:'왜. 화산과 숲 사이에 논을 일구고, 배를 타고 뭍의 나라들과 오갔다.'},
  {bg:'sea',f:['fog','smoke'],sm:1,a:[['pfoe',.6,.78,.26,'walk',1]],t:'그러나 지금, 검은 돛단배가 지나간 뒤로 바다의 안개가 걷히지 않는다.'},
  {bg:'sea',a:[['Csail1',.34,.88,.42]],f:['fog'],t:'뱃사람들은 배를 묶어 두고, 등불만 밝힌 채 바다가 열리기를 기다린다.'}]];
SET.river={sky:['#2a4a5c','#8fa6a0','#e8cfa0'],ri:['#6f8a8c','#5a7674','#48625c'],gr:['xgrass','#7f9a5a'],rv:1,pr:[['tpine0',.02,.7,.34],['tpine1',.96,.72,.36],['prock0',.7,.735,.07]]};
SET.gate0={sky:['#1a1636','#6a3a5a','#e08a5a'],ri:['#5a3a5a','#4a304c','#38243c'],gr:['xcobble','#7a5a5a'],pr:[['bgate',.5,.63,.34,0],['pbeacon',.1,.66,.2],['pbeacon',.9,.66,.2],['tpine0',.0,.74,.3]],dark:.08};
HIST.forEach((h,i)=>SCENES['n'+i]=h);
const sceneSeen=k=>S&&(S.seen||(S.seen={}))[k];
// 그 성의 성주 얼굴로 장면을 튼다
function storyScene(i,done){const L=SCENES['c'+i];if(!L)return done();const s=storyAt(i,S.nat);let k='Clord0';if(s){const a=folkArt(buildings(s.c)[0].npc);if(a==='slord1')k='Clord1'}playScene(Object.assign(L.map(q=>({...q,fv:q.w==='성주'&&k==='Clord1'?'f':'',v:q.v||(q.w==='성주'?(k==='Clord1'?'여인':'사람'):q.w),a:q.a&&q.a.map(a=>a[0]==='LORD'?[k,...a.slice(1)]:a)}))),done,{id:'c'+i})}
function sceneCheck(){if(!S||!M||paused||CUT||ED)return;if(M.k==='town'&&!M.indoor){const ni=CASTLES[M.c].ni;if(!sceneSeen('h'+ni)){S.seen['h'+ni]=1;playScene('n'+ni,()=>save())}}}
/* ---------- 두목 등장 ---------- */
function bossIn(m){m.in=1;if(CUT||BI||!P1||document.hidden)return;const d=document.createElement('div');d.id='bin';d.innerHTML='<div class="cb t"></div><div class="cb b"></div><p><small></small><b></b></p>';d.querySelector('b').textContent=m.n;d.querySelector('small').textContent='Lv.'+m.lv+' '+(M.name||'');document.body.append(d);document.body.classList.add('binon');requestAnimationFrame(()=>d.classList.add('on'));BI={m,t:performance.now(),d};d.onclick=()=>{if(BI&&performance.now()-BI.t>300)BI.t=-1e9};joy.x=joy.y=0;keys={};sfx('boss');drumHit(1.1)}
const bossCam=()=>{if(!BI)return;const t=(performance.now()-BI.t)/1000,k=Math.min(1,t/.45)*Math.min(1,Math.max(0,(2.2-t)/.4)),e=k*k*(3-2*k),m=BI.m;cam.x+=(m.x-VW/2-cam.x)*e;cam.y+=(m.y-VH*.52-cam.y)*e;if(t>.7&&!BI.r){BI.r=1;m.hitT=now;shake=calmFx()?0:.5;gloom()}if(t>.7&&t<1&&!calmFx()){cam.x+=Math.sin(t*90)*3;cam.y+=Math.cos(t*80)*3}};
function bossTick(dt){if(!BI)return false;const t=(performance.now()-BI.t)/1000;now+=dt;if(t>2.2){const b=BI;BI=null;document.body.classList.remove('binon');b.d.classList.remove('on');setTimeout(()=>b.d.remove(),350);if(P1)P1.inv=Math.max(P1.inv||0,now+.8);return false}return true}
/* ---------- 다시 보기 ---------- */
function sceneList(){const L=[['open','오프닝']];for(let i=0;i<Math.min(S?S.main:0,STORY.length);i++)L.push(['c'+i,(i+1)+'장. '+STORY[i].t]);if(S&&S.tier)L.push(['rise','승급']);openP('이야기 다시 보기',`<div class="acts">${btn('V','음성 '+(voOn()?'끄기':'켜기'))}</div>${L.map(([k,t])=>`<div class="row"><div><b>${t}</b></div>${btn(k,'보기','sm')}</div>`).join('')}`,el=>clicks(el,a=>{warmVoice();if(a==='V'){voSet(!voOn());return sceneList()}if(a[0]==='c')storyScene(+a.slice(1),()=>{});else playScene(a)}))}

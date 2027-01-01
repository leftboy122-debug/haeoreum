// 해오름 다섯나라 — 오프닝과 이야기 장면, 음성, 보스 등장 연출
let CUT=null,BI=null;
/* ---------- 음성 ---------- */
// 녹음 파일(VO)이 있으면 그것을, 없으면 기기의 한국어 목소리를 쓴다
const VO={},VOB=new Map(),VOICE={해설:[.86,.94],한별:[1.15,1.06],다루:[1.35,1],솔매:[1.2,.92],선덕여왕:[1.1,.88],김춘추:[.8,.92],연개소문:[.4,.86],안시성주:[.6,.92],비담:[.7,.95],계백:[.6,.86],관창:[1.3,1],고타소:[1.35,.92],의자왕:[.7,.84],흑치상지:[.6,.94],남생:[.8,.96],문무왕:[.8,.86],원술:[.85,.92],아라:[1.9,1.02],새벽지기:[.95,.84],'갓 쓴 이':[.5,.78],'밤의 임금':[.2,.74],그믐왕:[.1,.72],북장이의딸:[1.35,.95],사람:[1,1],노인:[.62,.86],여인:[1.3,1]};
const voOn=()=>{try{return localStorage.getItem('haeoreum-voice')!=='0'}catch(e){return true}},voSet=v=>{try{localStorage.setItem('haeoreum-voice',v?'1':'0')}catch(e){}if(!v)hush()};
let voEl=null,voKo=null;const koVoice=()=>{if(!window.speechSynthesis)return null;const a=speechSynthesis.getVoices().filter(v=>/^ko/i.test(v.lang));return voKo=a.find(v=>/yuna|유나|premium|enhanced|natural|neural/i.test(v.name))||a[0]||null};
if(window.speechSynthesis){koVoice();try{speechSynthesis.addEventListener('voiceschanged',koVoice)}catch(e){}}
// 아이폰은 손가락이 닿은 순간에 한 번 말해 두어야 그 뒤로 저절로 말할 수 있다
let voWarm=0;function warmVoice(){if(voWarm||!window.speechSynthesis)return;voWarm=1;try{const u=new SpeechSynthesisUtterance(' ');u.volume=0;speechSynthesis.speak(u)}catch(e){}}
// 녹음은 게임 소리와 같은 길로 튼다 (아이폰에서 저절로 이어 틀 수 있다)
const voLoad=id=>{if(!VO[id]||!AC)return null;let p=VOB.get(id);if(!p){p=fetch('voice/'+id+'.mp3'+(window.VER||'')).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(b=>new Promise((y,n)=>AC.decodeAudioData(b,y,n)));p.catch(()=>VOB.delete(id));VOB.set(id,p);if(VOB.size>26)VOB.delete(VOB.keys().next().value)}return p};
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
function drumFace(){if(ART.Kdrum0&&ready('Kdrum0'))return crop('Kdrum0');return spr('drumface',()=>{const p=new P(240,240,1,0,2),x=p.x,c=120;const ci=(r,f)=>{x.beginPath();x.arc(c,c,r,0,7);x.fillStyle=f;x.fill()};const rg=(r0,r1,a)=>{const g=x.createRadialGradient(c-20,c-26,r0,c,c,r1);a.forEach((q,i)=>g.addColorStop(i/(a.length-1),q));return g};ci(116,'#3a1614');ci(112,rg(60,114,['#c0503a','#8f2f2a','#5c1c1c']));ci(97,'#2b1310');ci(94,rg(4,96,['#fff3d2','#f3dcab','#c99d62']));for(let i=0;i<24;i++){const a=i/24*6.283;x.beginPath();x.arc(c+Math.cos(a)*104.5,c+Math.sin(a)*104.5,4.4,0,7);x.fillStyle='#e8b84a';x.fill();x.strokeStyle='#5a3414';x.lineWidth=1.2;x.stroke()}x.strokeStyle='#a87a44';x.lineWidth=2;x.beginPath();x.arc(c,c,84,0,7);x.stroke();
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
function backdrop(id,W,H,q,extra,part){const key=id+'|'+W+'|'+H+'|'+(extra==null?'':extra)+(part||'');let c=BGC.get(key);if(c)return c;const s=SET[id],full=setReady(id,extra),w=W*1.24,h=H*1.12,hz=h*.6;c=document.createElement('canvas');c.width=w*q;c.height=h*q;const g=c.getContext('2d');g.scale(q,q);g.imageSmoothingQuality='high';const lg=(y0,y1,a)=>{const l=g.createLinearGradient(0,y0,0,y1);a.forEach((k,i)=>l.addColorStop(i/(a.length-1),k));return l};if(part!=='gnd'){g.fillStyle=lg(0,hz,s.sky);g.fillRect(0,0,w,h);
 if(s.hall){for(let i=0;i<7;i++){const x=w*(i+.5)/7;g.fillStyle=lg(0,hz,['#5a1f1a','#a03a2c','#7a2a22']);g.fillRect(x-w*.017,0,w*.034,hz);g.fillStyle='#e2a83c';g.fillRect(x-w*.022,hz-h*.02,w*.044,h*.012);if(i<6){g.fillStyle='#f0dcae';g.globalAlpha=.8;g.fillRect(x+w*.03,h*.13,w*.083,hz-h*.17);g.globalAlpha=1;g.strokeStyle='#5a2f24';g.lineWidth=2;for(let k=0;k<5;k++){g.strokeRect(x+w*.03+k*w*.0166,h*.13,w*.0166,hz-h*.17)}for(let k=1;k<6;k++){g.beginPath();g.moveTo(x+w*.03,h*.13+(hz-h*.17)*k/6);g.lineTo(x+w*.113,h*.13+(hz-h*.17)*k/6);g.stroke()}}}g.fillStyle='#2d6f73';g.fillRect(0,h*.085,w,h*.03);g.fillStyle='#e2a83c';for(let i=0;i<40;i++)g.fillRect(i*w/40,h*.093,w/90,h*.012)}
 if(s.orb){const[o,ox,oy]=s.orb,x=w*ox,y=h*oy,R=Math.min(w*.12,h*.09),l=g.createRadialGradient(x,y,R*.4,x,y,R*4);if(o==='sun'){l.addColorStop(0,'#fff2c8dd');l.addColorStop(1,'#ffdca000');g.fillStyle=l;g.fillRect(0,0,w,hz);g.fillStyle='#f4694f';g.beginPath();g.arc(x,y,R,0,7);g.fill()}else{l.addColorStop(0,'#b56cf0aa');l.addColorStop(.35,'#6a3fa055');l.addColorStop(1,'#6a3fa000');g.fillStyle=l;g.fillRect(0,0,w,hz);g.fillStyle='#05040c';g.beginPath();g.arc(x,y,R,0,7);g.fill();g.strokeStyle='#d8b0ff';g.lineWidth=1.6;g.stroke()}}
 if(id==='star'||id==='night'||id==='market'||id==='temple'){g.fillStyle='#fff';for(let i=0;i<120;i++){g.globalAlpha=.2+h2(i,3,5)*.6;g.fillRect(w*h2(i,1,5),hz*.8*h2(i,2,5),1.5,1.5)}g.globalAlpha=1}
 (s.ri||[]).forEach((k,l)=>{const base=hz+2,A=h*(.24-l*.065);g.fillStyle=lg(base-A,base,[k,k]);g.beginPath();g.moveTo(0,base);for(let i=0;i<=60;i++){const x=i/60*w,u=i/60*7+l*9.7;g.lineTo(x,base-A*(.35+.4*Math.abs(Math.sin(u*.9+l))*Math.abs(Math.cos(u*.37))+.25*Math.sin(u*2.3+l*3)*.5+.14*h2(i,l,31)))}g.lineTo(w,base);g.fill();g.fillStyle=lg(base-A*.5,base,['#ffffff00',(s.sky[2]+'66')]);g.fillRect(0,base-A*.5,w,A*.5)})}
 if(part!=='far'){const P=new Path2D;P.rect(0,hz,w,h-hz);g.fillStyle=s.gr[1];g.fill(P);const pt=pat(g,s.gr[0].slice(1),s.sea?.6:.5);if(pt){g.save();g.clip(P);g.translate(0,hz);g.scale(1,.5);g.fillStyle=pt;g.fillRect(0,0,w,(h-hz)*2);g.restore();g.globalCompositeOperation=s.white?'screen':'color';g.globalAlpha=s.white?.75:.45;g.fillStyle=s.gr[1];g.fill(P);if(s.dark||s.hall){g.globalCompositeOperation='multiply';g.globalAlpha=.8;g.fill(P)}g.globalAlpha=1;g.globalCompositeOperation='source-over'}g.fillStyle=lg(hz,h,[s.sky[2]+'88',s.sky[2]+'00','#0a061488']);g.fill(P)}
 if(s.rv&&part!=='far'){const y1=h*.71,P=new Path2D;P.moveTo(0,hz);P.lineTo(w,hz);P.lineTo(w,y1);for(let i=20;i>=0;i--)P.lineTo(w*i/20,y1+Math.sin(i*1.3)*h*.008);P.closePath();g.fillStyle='#4a8c9a';g.fill(P);const pt=pat(g,'water',.6);if(pt){g.save();g.clip(P);g.translate(0,hz);g.scale(1,.5);g.fillStyle=pt;g.fillRect(0,0,w,h);g.restore()}g.strokeStyle='#e8f6f2';g.lineWidth=3;g.globalAlpha=.7;g.beginPath();for(let i=0;i<=20;i++)g.lineTo(w*i/20,y1+Math.sin(i*1.3)*h*.008);g.stroke();g.globalAlpha=1}
 const pr=part?[]:[...s.pr];if(extra!=null&&PALS[extra]){const[k,n]=PALS[extra];pr.unshift([k,.5,.635,.34,n])}
 pr.sort((a,b)=>a[2]-b[2]).forEach(([k,x,y,z,n])=>{if(!ART[k]||!ready(k))return;const im=crop(k,n!=null?{id:'n'+n,paint:roofTint(n)}:{}),H_=Math.min(h*z,w*z*1.5),W_=H_*im.width/im.height,X=w*(.1+x*.8);if(!s.sea){g.fillStyle='#0a061455';g.beginPath();g.ellipse(X,h*y,W_*.42,H_*.05,0,0,7);g.fill()}g.drawImage(im,X-W_/2,h*y-H_,W_,H_)});
 if(s.dark&&part!=='gnd'){g.fillStyle=`rgba(12,8,30,${s.dark})`;g.fillRect(0,0,w,h)}
 if(full){BGC.set(key,c);if(BGC.size>7)BGC.delete(BGC.keys().next().value)}return c}
// 원화 첫 화면의 한 부분을 화면에 채운다: [가운데x, 가운데y, 너비]
function titleShot(g,W,H,r){const i=IM.title;if(!i)return;const w0=Math.min(i.width,r[2]*i.width),k=Math.max(W/w0,H/(i.height*.98)),w=W/k,h=H/k,x=Math.max(0,Math.min(i.width-w,r[0]*i.width-w/2)),y=Math.max(0,Math.min(i.height-h,r[1]*i.height-h/2));g.drawImage(i,x,y,w,h,0,0,W,H)}
/* ---------- 상영 ---------- */
// 장면 한 컷: bg 배경, c [시작 확대, 끝 확대, 가로 이동, 세로 이동], a 인물 [그림, 가로, 발 높이, 키, 들어오는 쪽, 뒤집기], f 효과, w 말하는 이, t 글, s 초
function playScene(id,done,o={}){const L=typeof id==='string'?SCENES[id]:id;if(!L||!L.length){done&&done();return}if(CUT)endScene(true);need_('title');need_('f_cast');need_('fx');for(const n of['drum','rip'])if(/open|c0/.test(typeof id==='string'?id:o.id||'')||n==='drum')need_(n);if(S)need_('c'+hKey());if(L.some(q=>(q.a||[]).some(a=>/^ride/.test(a[0]))))need_('ride');for(const q of L){if(q.pic)need_(q.pic);for(const a of q.a||[]){const m=a[0].match(/^C(\d[mf])/);if(m)need_('c'+m[1]);if(ART[a[0]])ready(a[0])}if(q.bg)setReady(q.bg,q.p)}drumFace();const d=document.createElement('div');d.id='cut';d.innerHTML='<canvas></canvas><div class="cb t"></div><div class="cb b"></div><button class="cs">건너뛰기</button><div class="ct" aria-live="polite"><b></b><p></p></div><h2 hidden></h2><h1 hidden></h1>';document.body.append(d);const c=d.querySelector('canvas');joy.x=joy.y=0;keys={};CUT={id:o.id||(typeof id==='string'?id:''),L,i:-1,d,c,g:c.getContext('2d'),done,wasP:paused,t0:0,o,raf:0};paused=true;
 d.querySelector('.cs').onclick=e=>{e.stopPropagation();endScene()};d.onclick=()=>{if(!CUT)return;audio();const s=CUT.L[CUT.i];if(s&&s.t&&CUT.n<s.t.length){CUT.n=s.t.length;CUT.full=1}else if(performance.now()-CUT.t0>350)nextShot()};
 const size=()=>{const q=Math.min(2,devicePixelRatio||1);c.width=innerWidth*q;c.height=innerHeight*q;CUT.q=q};CUT.size=size;addEventListener('resize',size);size();requestAnimationFrame(()=>d.classList.add('on'));nextShot();CUT.raf=requestAnimationFrame(cutLoop)}
// 이 컷에 드는 그림이 다 왔는가
function shotReady(s){let ok=true;const k_=k=>{if(ART[k]&&!ready(k))ok=false};if(s.r&&!IM.title){need_('title');ok=false}if(s.pic&&!IM[s.pic]){need_(s.pic);ok=false}if(s.bg&&SET[s.bg]&&!setReady(s.bg,s.p))ok=false;for(const[k]of s.a||[]){if(/^ride/.test(k)){if(!IM.ride){need_('ride');ok=false}}else if(/^hero/.test(k))k_('C'+hKey()+'d');else k_(k)}const F={grip:['KT0'],rip:['KT0','Kbits'],scatter:['Kfrag0'],drum:['Kdrum0'],mend:['Kdrum0'],tremble:['Kdrum0'],piece:['Kdrum0'],mask:['pjmask'],turtles:['m10'],gods:['gdragon','gtiger','gbird','gturtle'],hatch:['v12d'],chest6:['ichest0'],fire2:['fflame']};for(const f of s.f||[])for(const k of F[f]||[])k_(k);return ok}
function nextShot(){const C=CUT;if(!C)return;C.i++;const s=C.L[C.i];if(!s)return endScene();C.prev=C.i?C.snap:null;C.t0=performance.now();C.ok=0;C.n=0;if(C.L[C.i+1])shotReady(C.L[C.i+1]);C.full=0;C.voice=false;C.said=false;C.sf={};C.pt=null;const b=C.d.querySelector('.ct b'),p=C.d.querySelector('.ct p');b.textContent=s.w&&s.w!=='해설'?s.w.replace('북장이의딸','북장이의 딸'):'';b.hidden=!b.textContent;p.textContent='';C.d.querySelector('.ct').classList.toggle('nar',!s.w||s.w==='해설');const h=C.d.querySelector('h1');h.hidden=!s.h;h.innerHTML=s.h||'';const y=C.d.querySelector('h2');y.hidden=!s.y;y.textContent=s.y||'';hush();const nx=C.L[C.i+1],id=q=>(C.L[q]||{}).vk||C.id+'_'+q+((C.L[q]||{}).fv||'');voLoad(id(C.i));if(nx)voLoad(id(C.i+1))}
function dropPics(){for(const n in IM)if(/^(title|dark\d|throne|after|p_[a-z]+|cast|d_cast|d_fall|rip|drum|c\d[mf][A-Z]?|g(dragon|tiger|bird|turtle))$/.test(n)&&!(n[0]==='g'&&ULT)){delete IM[n];ASK[n]=0;ASKT[n]=0}for(const k of ACV.keys())if(/^(C|K[T-db])/.test(k))ACV.delete(k)}
function endScene(cut){const C=CUT;if(!C)return;CUT=null;hush();cancelAnimationFrame(C.raf);removeEventListener('resize',C.size);const d=C.d;d.classList.remove('on');d.classList.add('off');setTimeout(()=>d.remove(),450);BGC.clear();if(S)dropPics();if(C.id)try{localStorage.setItem('haeoreum3-seen-'+C.id,'1')}catch(e){}paused=!S||!$('panel').hidden||!!ED;if(!cut&&C.done)C.done()}
const shotLen=s=>Math.max(s.s||2.6,s.t?1.5+s.t.length*.13:0);
function cutLoop(){const C=CUT;if(!C)return;C.raf=requestAnimationFrame(cutLoop);const s=C.L[C.i];if(!s)return;if(!C.ok){if(shotReady(s)||performance.now()-C.t0>9000){C.ok=1;C.t0=performance.now()}else{const g=C.g;g.setTransform(C.q,0,0,C.q,0,0);g.fillStyle='#0a0614';g.fillRect(0,0,innerWidth,innerHeight);if(performance.now()-C.t0>500){g.fillStyle='#fff6de99';g.font='15px "Song Myung",serif';g.textAlign='center';g.fillText('불러오는 중',innerWidth/2,innerHeight*.5)}return}}const t=(performance.now()-C.t0)/1000;
 if(s.t&&!C.said&&t>(s.dl||.45)){C.said=true;C.tt=t;C.voice=speak(s.vk||(C.id||'x')+'_'+C.i+(s.fv||''),s.sp||s.t,s.v||s.w||'해설',()=>{if(CUT===C&&C.L[C.i]===s)C.vend=performance.now()});C.vend=0}
 if(C.said&&s.t&&!C.full){C.n=Math.min(s.t.length,Math.floor((t-C.tt)*15));}if(s.t){const p=C.d.querySelector('.ct p'),x=C.said?s.t.slice(0,C.n):'';if(p.textContent!==x)p.textContent=x}
 drawShotC(C,s,t);music();
 const len=shotLen(s),max=len+7;if(s.hold)return;if(t>len&&(!C.voice||!voOn()||C.vend&&performance.now()-C.vend>350||t>max))nextShot()}
// 인물 한 사람. 걸음은 보폭만큼 나아간 거리로 그림을 바꿔 발이 미끄러지지 않는다
const WALKH=/^C(\d[mf])s$/,VF=['s0','s','s1','s'];
const kb_=k=>/^Fs\d$/.test(k);
function drawActor(g,a,i,s,t,C,W,H,e){const[k0,x,y,h,inn,fl]=a;let k=k0==='hero'?'C'+hKey()+'b':k0==='heroU'?'C'+hKey()+'u':k0==='heroD'?'C'+hKey()+'d':k0==='heroS'?'C'+hKey()+'s':k0;const rm=k0.match(/^ride(\d[mf]|hero)$/);if(rm){const jg=rm[1]==='hero'?hKey():rm[1],hh=Math.min(H*h,W*h*1.75),V=hh*1.9,d=V*(t+i*.4),q=Math.floor(d/(hh*1.08)*4)&3,im=rideSpr(jg,'s',q,rm[1]==='hero');if(!im)return;const w=hh*im.width/im.height;let X=W*x;if(!s.go){const L=W+w*1.2;X=((X+(fl?-1:1)*V*t+w*.6)%L+L)%L-w*.6}else X+=Math.sin(t*.8+i*2)*W*.02;const Y=H*y;g.save();g.globalAlpha=.4;g.fillStyle='#0a0614';g.beginPath();g.ellipse(X,Y,hh*.42,hh*.035,0,0,7);g.fill();for(let j=0;j<5;j++){const p=(t*1.8+j*.2)%1;g.globalAlpha=.3*(1-p);g.fillStyle='#e0cfae';g.beginPath();g.arc(X-(fl?-1:1)*hh*(.25+p*.5),Y-p*hh*.09,hh*(.02+p*.05),0,7);g.fill()}g.globalAlpha=1;g.translate(X,Y);if(fl)g.scale(-1,1);g.drawImage(im,-w/2,-hh,w,hh);g.restore();const n=Math.floor(d/(hh*1.08)*4);if(C.hoof!==n&&i===0){C.hoof=n;if(sEl()){noise(AC.currentTime,.05,.07,600);tone(140,AC.currentTime,.05,.05,'triangle',80)}}return}
 const hb=k.match(/^C(\d[mf][ADC]?)([subd])$/),vb=k.match(/^v(\d+)s\d?$/);let base=k==='C'+(hb&&hb[1])+'s'?k+'1':k;if(kb_(k))base='FHs1';if(!ART[base]||!ready(base))return;const im0=hb&&S?dyed(crop(base),dyeKey()):crop(base),hh=Math.min(H*h,W*h*1.75);let X=W*x,Y=H*y,al=1,dir=fl?-1:1,sc=1,im=im0,bob=0;const kb=/^(Fs\d)$/.test(k),can=hb||vb||kb,V=hh*(vb?.92:.98),D=hh*(vb?.8:.86);
 const side=d=>{if(kb)return crop('FHs'+(Math.floor(d/D*4)&3));const q=Math.floor(d/D*4)&3;if(hb){const z=crop('C'+hb[1]+'s'+q);return S?dyed(z,dyeKey()):z}const n='v'+vb[1]+VF[q];return crop(ART[n]?n:base)};
 if(inn==='walk'&&can){const d=V*(t+i*.37);if(!s.go){const w=hh*.5,L=W+w*2;X=((X+dir*V*t+w)%L+L)%L-w}im=side(d);bob=-Math.abs(Math.sin(d/D*6.283))*hh*.012}
 else if(inn==='walk'){X=W*(x+dir*(e-.5)*.4);bob=Math.sin(t*1.5)*hh*.012}
 else if((inn==='l'||inn==='r')&&can){const from=inn==='l'?-hh*.45:W+hh*.45,L=Math.abs(X-from),d=Math.min(L,V*1.3*Math.max(0,t-i*.15)),m=inn==='l'?1:-1;X=from+m*d;if(d<L){im=side(d);dir=m;bob=-Math.abs(Math.sin(d/D*6.283))*hh*.012}}
 else if(inn==='up'&&hb&&hb[2]==='u'){const T_=2.4,u=Math.min(1,t/T_);sc=1.42-.42*u;Y+=H*.13*(1-u);if(u<1){const p=(t*1.05)%1;im=walkRig(k+'0',k,k+'2',true,RIGH[hb[1].slice(0,2)],p*12|0,12)}}
 else if(inn==='stalk'){const u=Math.min(1,t/(s.s||5)),st=Math.floor(t/.62);sc=.42+.58*u*u;Y=H*(y-.13*(1-u*u));im=crop(ready('Cking1')?'Cking'+(1+st%2):base);bob=-Math.abs(Math.sin(t/.62*3.1416))*hh*sc*.02;if(!C.sf['st'+st]){C.sf['st'+st]=1;if(sEl()){tone(62,AC.currentTime,.5,.22+.3*u,'sine',34);noise(AC.currentTime,.12,.05+.1*u,160)}}}
 else al=Math.min(1,Math.max(0,(t-i*.12)/.7));
 const talk=s.w&&i===(s.k||0)&&C.said&&!C.vend&&t%1.6<.75&&ART[k+'_1'];if(talk&&ready(k+'_1'))im=crop(k+'_1');const hs=hh*sc*(im.uh/im0.uh),w=hs*im.width/im.height,ax=(im.ax||im.uw/2)/im.uw,br=inn==='walk'?1:1+Math.sin(t*2.1+i*2)*.006;g.save();g.globalAlpha=al*.4;g.fillStyle='#0a0614';g.beginPath();g.ellipse(X,Y,hs*.2,hs*.03,0,0,7);g.fill();g.globalAlpha=al;g.translate(X,Y+bob);g.scale(dir*(2-br),br);
 if(s.sil){const o=C.sil||(C.sil=new Map),z=im;let v=o.get(z)||o.get(s.sil+(z.width*7919+z.height));if(!v){v=document.createElement('canvas');v.width=im.width;v.height=im.height;const p=v.getContext('2d');p.drawImage(im,0,0);p.globalCompositeOperation='source-atop';p.fillStyle=s.sil;p.fillRect(0,0,v.width,v.height);o.set(z,v)}im=v}g.drawImage(im,-w*ax,-hs,w,hs);g.restore()}
// 걸어가는 장면: 먼 산은 천천히, 발밑의 땅은 걷는 만큼 뒤로 흐른다
function scrollStage(g,id,W,H,q,d){const s=SET[id],w=W*1.24,h=H*1.12,x0=-W*.12,y0=-H*.06,hz=h*.6,far=backdrop(id,W,H,q,null,'far'),gd=backdrop(id,W,H,q,null,'gnd'),K=gd.width/w;g.drawImage(far,x0-Math.min(W*.11,d*.025),y0,w,h);const f=y=>.22+.78*Math.max(0,(y-hz)/(h*.83-hz)),st=7;for(let y=hz;y<h;y+=st){let o=(d*f(y))%(w*2);for(let n=0;n<3;n++){const px=x0-o+n*w;if(px>W||px+w<0)continue;const m=n%2;g.save();if(m){g.translate(px*2+w,0);g.scale(-1,1)}g.drawImage(gd,0,y*K,gd.width,st*K+1,px,y0+y,w+.6,st+1);g.restore()}}
 const L=W*1.9;[...s.pr].sort((a,b)=>a[2]-b[2]).forEach(([k,x,y,z],i)=>{if(!ART[k]||!ready(k))return;const im=crop(k),hp=Math.min(h*z,w*z*1.5),wp=hp*im.width/im.height,X=((x*L+i*37-d*f(h*y))%L+L)%L-W*.45;g.fillStyle='#0a061455';g.beginPath();g.ellipse(X,y0+h*y,wp*.42,hp*.05,0,0,7);g.fill();g.drawImage(im,X-wp/2,y0+h*y-hp,wp,hp)})}
function drawShotC(C,s,t){const g=C.g,q=C.q,W=innerWidth,H=innerHeight,len=shotLen(s)+1,u=Math.min(1,t/len),e=u*u*(3-2*u);g.setTransform(q,0,0,q,0,0);g.globalAlpha=1;g.globalCompositeOperation='source-over';g.fillStyle='#0a0614';g.fillRect(0,0,W,H);const[z0,z1,mx,my]=s.c||[1,1.07,0,0],z=z0+(z1-z0)*e,still=calmFx();let sx=0,sy=0;const F=s.f||[];
 if(!still&&F.includes('quake')){sx=Math.sin(t*70)*4*Math.max(0,1-t*.6);sy=Math.cos(t*61)*4*Math.max(0,1-t*.6)}
 g.save();g.translate(W/2+sx,H*.5+sy);g.scale(z,z);g.translate(-W/2-(mx||0)*W*(e-.5),-H/2-(my||0)*H*(e-.5)-(s.oy||0)*H);
 if(s.r){const a=s.r,b=s.r2||a,r=a.map((v,i)=>v+(b[i]-v)*e);g.save();g.setTransform(q,0,0,q,sx*q,sy*q);titleShot(g,W,H,r);if(s.dim){g.fillStyle=`rgba(14,8,34,${s.dim})`;g.fillRect(-9,-9,W+18,H+18)}g.restore()}
 else if(s.pic){const i=IM[s.pic];if(i){const k=Math.max(W/i.width,H/i.height)*1.06,w=i.width*k,h=i.height*k;const[fx_,fy_]=s.fo||[.5,.5],q_=s.stay?1:1-e;g.drawImage(i,(W-w)/2+(.5-fx_)*w*q_,(H-h)*.5+(.5-fy_)*h*q_,w,h)}else need_(s.pic)}
 else if(s.go&&SET[s.bg])scrollStage(g,s.bg,W,H,q,Math.min(H*(s.go===1?.36:s.go),W*(s.go===1?.36:s.go)*1.75)*.98*t);
 else if(s.bg&&SET[s.bg])g.drawImage(backdrop(s.bg,W,H,q,s.p),-W*.12,-H*.06,W*1.24,H*1.12);
 if(s.dimv>0){g.fillStyle=`rgba(10,8,28,${s.dimv})`;g.fillRect(-W,-H,W*3,H*3)}
 for(const k of F)cutFx(k,g,W,H,t,s,0,C);
 (s.a||[]).forEach((a,i)=>drawActor(g,a,i,s,t,C,W,H,e));
 for(const k of F)cutFx(k,g,W,H,t,s,1,C);g.restore();
 for(const k of F)cutFx(k,g,W,H,t,s,2,C);
 {const v=g.createRadialGradient(W/2,H*.46,Math.min(W,H)*.35,W/2,H*.5,Math.hypot(W,H)*.62);v.addColorStop(0,'#0a061400');v.addColorStop(1,'#0a0614aa');g.fillStyle=v;g.fillRect(0,0,W,H)}
 const fi=s.cut?0:Math.max(0,1-t/.45);if(fi>0){g.fillStyle=`rgba(${s.wh?'255,244,214':'10,6,20'},${fi})`;g.fillRect(0,0,W,H)}}
const hKey=()=>{if(!S)return'0m';const b=S.job+(S.fem?'f':'m'),v=outfit(S);return ART['C'+b+v+'d']?b+v:b};
// 효과. 층 0은 인물 뒤, 1은 인물 앞, 2는 화면에 붙은 것
const PICEYE={dark1:{e:[[.461,.179],[.535,.179]],c:[.499,.314],z:.03},throne:{e:[[.481,.287],[.524,.287]],c:[.503,.368],z:.02}};
const LAMP=[.59,.775];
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
 case'ash':{if(ly!==2)return;once('wd',.1,()=>{if(sEl())for(let i=0;i<3;i++)noise(AC.currentTime+i*1.3,2.2,.035,260+i*70)});for(let i=0;i<64;i++){const v=.03+h2(i,2,9)*.07,p=(h2(i,1,9)+t*v)%1,x=W*((h2(i,3,9)+Math.sin(t*.6+i)*.05+t*.025)%1),r=1+h2(i,4,9)*2.6;g.save();g.translate(x,H*p);g.rotate(t*.8+i);if(i%9===0)gl('#8a5cff',0,0,r*4,.5*Math.sin(p*3.14));g.globalAlpha=.75;g.fillStyle=i%3?'#0b0812':'#5a5464';g.fillRect(-r,-r*.5,r*2,r);g.restore()}return}
 case'grip':{if(ly!==1||!ready('KT0'))return;const im=crop('KT0'),h=Math.min(H*.72,W*1.3),w=h*im.width/im.height,sh=calmFx()?0:Math.sin(t*38)*Math.min(2.4,t*.7);gl('#7a3cff',W*.5,H*.5,h*.8,.35);g.drawImage(im,W*.5-w/2+sh,H*.82-h,w,h);for(let i=0;i<5;i++)once('hb'+i,.2+i*.95,()=>{if(sEl()){tone(58,AC.currentTime,.28,.42,'sine',38);tone(58,AC.currentTime+.24,.3,.3,'sine',36)}});return}
 case'rip':{if(ly!==1||!ready('KT0')||!ready('Kbits'))return;const T1=1.3,T2=2.75,T3=4.1,n=t<T1?0:t<T2?1:t<T3?2:3,im=crop('KT'+n),punch=n===1?1+Math.min(.16,(t-T1)*.13):n===2?1.2-Math.min(.12,(t-T2)*.2):1,h=Math.min(H*.72,W*1.3)*punch*(n===3?1.04:1),w=h*im.width/im.height,cy_=H*.82-h*[.25,.6,.58,.6][n],k_=calmFx()?0:n===0?Math.sin(t*46)*3*t:n===1?Math.sin(t*70)*7:n===2?Math.sin(t*60)*9*Math.max(0,1-(t-T2)):0;
  once('r0',.1,()=>{if(sEl())for(let i=0;i<7;i++)noise(AC.currentTime+i*.17,.12,.07+i*.012,900+i*160)});once('r1',T1,()=>{if(sEl()){const a=AC.currentTime;for(let i=0;i<34;i++)noise(a+i*.04+Math.random()*.02,.07,.34-.004*i,1100+Math.random()*2600);tone(70,a,1.5,.4,'sawtooth',42);noise(a,1.4,.2,240)}});once('r2',T2,()=>{crackS();if(sEl()){const a=AC.currentTime;for(let i=0;i<9;i++)noise(a+.05+i*.07+Math.random()*.05,.1,.3,500+Math.random()*2400);tone(48,a,2.2,.6,'sine',24)}});once('r3',T3,()=>{gloom();if(sEl()){tone(92,AC.currentTime,2.2,.2,'sawtooth',58);tone(139,AC.currentTime+.1,2,.12,'sawtooth',82)}});
  if(n>0)for(let j=0;j<18;j++){const a=j*.349+t*.25,q=.6+h2(j,3,3)*.8;g.save();g.translate(W*.5,cy_);g.rotate(a);g.globalCompositeOperation='lighter';g.globalAlpha=(n===1?Math.min(1,(t-T1)*1.2):n===2?1:.4)*.17;g.fillStyle=j%3?'#8a4cff':'#d8b8ff';g.beginPath();g.moveTo(0,0);g.lineTo(-W*.035*q,-H*1.1);g.lineTo(W*.035*q,-H*1.1);g.fill();g.restore()}
  gl('#7a3cff',W*.5,cy_,h*(.7+.2*n),.4);g.save();g.translate(W*.5+k_,H*.82+(n===1?Math.cos(t*63)*4:0));g.drawImage(im,-w/2,-h,w,h);if(n===1){const v=(t-T1)/(T2-T1);g.globalCompositeOperation='lighter';g.globalAlpha=.35+.4*v;g.drawImage(glow('#c89aff'),-h*.2*v-9,-h*.82,h*.4*v+18,h*.44)}g.restore();
  // 뜯겨 나온 가죽과 나뭇조각이 화면 쪽으로 날아온다
  const c=crop('Kbits'),B=4;const fly=(t0,N,sp,sd)=>{const v=t-t0;if(v<=0||v>3)return;for(let i=0;i<N;i++){const a=h2(i,1,sd)*6.283,q=(.4+h2(i,2,sd))*sp,x=W*.5+Math.cos(a)*q*v*W*.5,y=cy_+Math.sin(a)*q*v*H*.26+v*v*H*.16,z=m*(.018+h2(i,3,sd)*.034)*(1+v*1.7),u=i%B,sx=(u%2)*c.width/2,sy=(u>>1)*c.height/2;g.save();g.globalAlpha=Math.max(0,1-v/2.6);g.translate(x,y);g.rotate(v*(3+h2(i,4,sd)*7)*(i%2?1:-1));g.drawImage(c,sx,sy,c.width/2,c.height/2,-z,-z,z*2,z*2);g.restore()}};fly(T1,10,.6,3);fly(T1+.7,10,.75,5);fly(T2,34,1.25,7);return}
 case'scatter':{if(ly!==1||!ready('Kfrag0'))return;once('s0',.05,()=>{if(sEl())noise(AC.currentTime,2.4,.16,520)});for(let i=0;i<5;i++){const im=crop('Kfrag'+i),dl=.15+i*.32,v=Math.max(0,t-dl),T=2.6,p=Math.min(1,v/T),ex=W*(.06+i*.22),ey=H*(.585+(i%2)*.02),x=W*.5+(ex-W*.5)*p,y=H*.3+(ey-H*.3)*p*p-H*.16*Math.sin(p*3.14),z=m*(.42*(1-p)+.035);if(!v)continue;const co=['#c98a4a','#f0d0a0','#ff8a4a','#ff6a5a','#ffd84a'][i];if(p<1){for(let j=1;j<11;j++){const p2=Math.max(0,p-j*.022),x2=W*.5+(ex-W*.5)*p2,y2=H*.3+(ey-H*.3)*p2*p2-H*.16*Math.sin(p2*3.14);gl(co,x2,y2,z*(1.1-j*.07),.42-j*.036)}g.save();g.translate(x,y);g.rotate(v*3.4*(i%2?1:-1));g.drawImage(im,-z/2,-z/2*im.height/im.width,z,z*im.height/im.width);g.restore()}else{once('l'+i,dl+T,()=>{if(sEl()){tone(90,AC.currentTime,.7,.24,'sine',36);noise(AC.currentTime,.3,.1,240)}});const f=v-T;gl(co,ex,ey,m*.3*Math.max(.18,1-f*.9),Math.max(.25,1-f*.8));g.save();g.globalCompositeOperation='lighter';g.globalAlpha=Math.max(0,.6-f*.4);g.fillStyle=co;g.fillRect(ex-m*.012,ey-H*.6,m*.024,H*.6);g.restore()}}return}
 case'devour':{if(ly!==2)return;const p=Math.min(1,t/6.4);once('dv',.2,()=>gloom());once('dv2',3.4,()=>gloom());g.save();g.globalCompositeOperation='saturation';g.globalAlpha=Math.min(1,p*1.3);g.fillStyle='#777';g.fillRect(0,0,W,H);g.globalCompositeOperation='multiply';g.globalAlpha=Math.min(1,p*1.25);g.fillStyle='#4a3f6e';g.fillRect(0,0,W,H);g.restore();
  // 가장자리에서 검은 손길이 뻗어 와 해를 삼킨다
  for(let i=0;i<46;i++){const a=i/46*6.283+Math.sin(i*7)*.1,q=1.42-p*p*(.5+.42*h2(i,2,5))-Math.sin(t*1.1+i)*.03,x=W*.5+Math.cos(a)*W*.78*q,y=H*.46+Math.sin(a)*H*.72*q,z=m*(.2+.18*h2(i,3,5))*(1+p*.7);g.save();g.globalAlpha=.8;g.drawImage(glow('#050308'),x-z,y-z,z*2,z*2);g.restore()}
  for(let i=0;i<40;i++){const o=1.2+i*.125,al=Math.max(0,Math.min(1,(o-t)*5));if(al>0&&t>.5){gl('#ffffff',W*h2(i,1,2),H*.3*h2(i,2,2),2.4+2*Math.sin(t*4+i),al*.9);if(o-t<.12)gl('#cfe0ff',W*h2(i,1,2),H*.3*h2(i,2,2),9,.8)}}return}
 case'blackfog':{if(ly!==1)return;once('bf',.3,()=>gloom());for(let i=0;i<20;i++){const v=.02+h2(i,1,6)*.03,x=(((h2(i,2,6)+t*v*(i%2?1:-1))%1)+1)%1*W*1.5-W*.25,y=H*(.66+h2(i,3,6)*.4+Math.sin(t*.5+i)*.02),z=m*(.4+h2(i,4,6)*.36);g.save();g.globalAlpha=.42;g.drawImage(glow(i%4?'#07050d':'#3a2560'),x-z,y-z*.55,z*2,z*1.1);g.restore()}return}
 case'stare':case'ignite':{if(ly!==1)return;const i=IM[s.pic],E_=PICEYE[s.pic];if(!i||!E_)return;const u_=Math.min(1,t/(shotLen(s)+1)),q_=1-u_*u_*(3-2*u_),[fx_,fy_]=s.fo||[.5,.5],K=Math.max(W/i.width,H/i.height)*1.06,w=i.width*K,h=i.height*K,x0=(W-w)/2+(.5-fx_)*w*q_,y0=(H-h)/2+(.5-fy_)*h*q_,ig=k==='ignite',t0=ig?.7:.9;if(ig){const d=1-Math.max(0,Math.min(1,(t-1.9)/1.5));if(d>0){g.fillStyle=`rgba(3,1,8,${d})`;g.fillRect(-W,-H,W*3,H*3)}}const o=t<t0?0:Math.min(1,(t-t0)*3)*(t%4.1<.1?.25:1),z=w*E_.z;for(const[ex,ey]of E_.e){gl('#8a4cff',x0+w*ex,y0+h*ey,z*3.2,o*.6);gl('#e8d8ff',x0+w*ex,y0+h*ey,z*1.1,o*(.8+.2*Math.sin(t*9)))}
  {const b=t%1.15,p=Math.max(0,1-b*2.6)+Math.max(0,.6-Math.abs(b-.26)*5),on=ig?Math.max(0,Math.min(1,(t-1.9))):o;gl('#8a4cff',x0+w*E_.c[0],y0+h*E_.c[1],z*(6+5*p),on*(.3+.35*p));const n=Math.floor(t/1.15);if(t>1.6&&C.sf.hb!==n){C.sf.hb=n;if(sEl()){const a=AC.currentTime;tone(54,a,.3,.5,'sine',34);tone(52,a+.26,.32,.36,'sine',32)}}}
  once('st',ig?.65:1,()=>{if(sEl()){const a=AC.currentTime;tone(41,a,4.2,.5,'sawtooth',28);tone(61.5,a+.2,3.6,.22,'sawtooth',39);tone(82,a+.1,3,.14,'triangle',50);noise(a,2.4,.16,130)}});return}
 // 상인의 초록 눈이 그믐왕의 보랏빛으로 바뀌고, 부러진 빛의 고리가 한순간 드러난다
 case'mereye':{if(ly!==1)return;const i=IM.after;if(!i)return;const K=Math.max(W/i.width,H/i.height)*1.06,w=i.width*K,h=i.height*K,x0=(W-w)/2+(.5-s.fo[0])*w,y0=(H-h)/2+(.5-s.fo[1])*h,at=3.6,u=Math.max(0,Math.min(1,(t-at)/.5)),z=w*.03;if(u>0){for(const ex of[.46,.54]){gl('#8a4cff',x0+w*ex,y0+h*.278,z*2.5,u*(.6+.15*Math.sin(t*9)));gl('#c9a2ff',x0+w*ex,y0+h*.278,z*1.1,u*.9)}const r_=Math.max(0,1-Math.abs(t-at-.7)/.7);if(r_>0){g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#ffd98a';g.shadowColor='#ffb84a';g.shadowBlur=18;g.lineWidth=w*.006;g.globalAlpha=r_*.8;for(const[a,b]of[[-3.3,-2.2],[-1.9,-1.05],[-.85,.1]]){g.beginPath();g.arc(x0+w*.5,y0+h*.2,w*.23,a,b);g.stroke()}g.restore()}}for(let q=0;q<4;q++)once('mh'+q,at+q*1.15,()=>{if(!sEl())return;const a=AC.currentTime;tone(54,a,.3,.5,'sine',34);tone(52,a+.26,.32,.36,'sine',32)});once('ms',at,()=>{if(sEl()){const a=AC.currentTime;tone(41,a,3.4,.4,'sawtooth',28);tone(61.5,a+.2,2.8,.16,'sawtooth',39)}});return}
 case'rainf':{if(ly!==1)return;g.save();g.strokeStyle='#bcd8ff';g.lineWidth=1.4;for(let i=0;i<90;i++){const v=(h2(i,2,8)+t*(1.1+h2(i,3,8)*.7))%1,x=W*(h2(i,1,8)*1.3-.1)-v*W*.08,y=H*v;g.globalAlpha=.18+.4*h2(i,4,8);g.beginPath();g.moveTo(x,y);g.lineTo(x-5,y+H*.045);g.stroke()}g.restore();return}
 case'drumb':{if(ly!==1)return;const b=t%1.6;for(let i=0;i<6;i++)once('db'+i,.4+i*1.6,()=>{drumHit(1.1);if(i===0)shine()});g.save();g.globalCompositeOperation='lighter';g.strokeStyle='#ffe0a0';for(let i=0;i<3;i++){const p=((t-.4)/1.6+i*.3)%1;if(t<.4||p<0)continue;g.globalAlpha=.35*(1-p);g.lineWidth=3;g.beginPath();g.arc(W/2,H*.62,m*(.1+p*.9),0,7);g.stroke()}g.restore();return}
 case'black':{if(ly!==1)return;g.fillStyle='#020106';g.fillRect(-W,-H,W*3,H*3);return}
 case'lampout':{if(ly!==1)return;const i=IM.dark2;if(!i)return;const K=Math.max(W/i.width,H/i.height)*1.06,x=(W-i.width*K)/2+i.width*K*LAMP[0],y=(H-i.height*K)/2+i.height*K*LAMP[1],E=7,fl=t<E?.8+.2*Math.sin(t*11)*Math.sin(t*4.3):0,k=t<E?Math.max(0,(t-3)/(E-3)):1;for(const at of[3.4,5.1,6.2])once('lf'+at,at,()=>sEl()&&noise(AC.currentTime,.25,.05,700));const dip=[3.4,5.1,6.2].some(a=>t>a&&t<a+.16)?.25:1;gl('#ffb45a',x,y,m*(.42-.3*k)*fl,.55*fl*dip);g.save();const R_=Math.hypot(W,H)*(t<E?(1.1-.86*k)*(.92+.08*fl)*(dip<1?.6:1):.02),q=g.createRadialGradient(x,y,R_*.12,x,y,R_);q.addColorStop(0,'rgba(4,2,8,0)');q.addColorStop(1,`rgba(4,2,8,${Math.min(1,.22+k*.72)})`);g.fillStyle=q;g.fillRect(-W,-H,W*3,H*3);if(t>=E){g.fillStyle=`rgba(4,2,8,${Math.min(1,(t-E)*6)})`;g.fillRect(-W,-H,W*3,H*3);once('off',E,()=>{if(sEl()){noise(AC.currentTime,.6,.12,380);tone(52,AC.currentTime+.1,2.6,.4,'sine',30)}});for(let j=0;j<8;j++){const a=Math.max(0,Math.min(1,(t-E-.35-j*.16)*4)),X=W*(.1+h2(j,1,12)*.8),Y=H*(.3+h2(j,2,12)*.4);for(const d of[-1,1])gl('#ff3a2a',X+d*m*.016,Y,m*.02,a)}}g.restore();return}
 case'dawn':{if(ly!==2)return;const v=Math.max(0,1-t/2.6);g.fillStyle=`rgba(6,4,12,${v})`;g.fillRect(0,0,W,H);return}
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
  {pic:'p_star',fo:[.5,.4],c:[1.5,1.05,0,0],f:['motes'],mo:0,s:7,t:'북 하나가 다섯 나라에 같은 아침을 불러온 지, 수백 년.'},
  {bg:'gate',go:1,a:[['heroS',.5,.9,.4,'walk']],f:['petal'],s:6,t:'이제 세 나라가 남았다. 그리고 북에는, 금이 하나 남아 있었다.'},
  {pic:'p_fires',fo:[.5,.55],c:[1.5,1.05,0,0],f:['ember','motes'],mo:4,s:7.5,t:'신라의 화랑, 백제의 장인, 고구려의 궁수, 나라 없는 북지기. 넷은 벗이었다.'},
  {pic:'p_hwang',c:[1.5,1.05,0,0],f:['ash','quake'],mo:1,s:6.5,t:'전쟁은, 벗부터 갈라놓는다.'},
  {pic:'p_baek',c:[1.5,1.1,0,0],f:['ember','ash'],mo:1,s:6.5,t:'누군가는 그 두려움을, 좋은 값에 사들였다.'},
  {pic:'p_jars',fo:[.5,.45],c:[1.3,1.7,0,0],f:['ash'],mo:1,s:7,w:'갓 쓴 이',t:'하나만 더. 아침이, 딱 하나만 더 있으면 되는데.'},
  {r:[.5,.6,1],r2:[.5,.42,.96],f:['motes','warm'],mo:2,s:7,h:'해오름<br>만파식적'}],
 begin:[
  {bg:'mount',a:[['heroS',.5,.9,.38,'walk']],go:1,f:['petal','warm'],s:6.5,t:'그대는 마지막 북지기다. 나라도, 성도 없다. 지킬 것은 북 하나뿐이다.'},
  {bg:'temple',f:['tremble','motes'],s:6.5,t:'어느 새벽, 북이 저 혼자 울었다. 누군가 아주 먼 곳에서 우는 것처럼.'}],
 s0:[
  {bg:'palace',a:[['Cseon',.5,.9,.5]],f:['motes'],w:'선덕여왕',t:'북에 금이 갔네. 나무가 상한 것이 아니야. 사람들의 마음이 갈라진 게지.'},
  {bg:'palace',a:[['Cseon',.3,.9,.46],['hero',.72,.9,.4,'r',1]],w:'선덕여왕',t:'세 나라를 다 걸어 보게. 누구의 편도 아닌 눈으로.'}],
 s3:[
  {bg:'cave',f:['smoke','ash'],mo:1,s:5,t:'쓰러진 짐승의 품에서, 빈 항아리가 굴러 나왔다.'},
  {bg:'market',a:[['Cgat',.5,.9,.46]],sil:'#0a061688',f:['smoke','ash'],mo:1,w:'갓 쓴 이',t:'아직 북지기가 남아 있었군. 반갑네. 아주, 오랜만이야.'}],
 s4:[
  {bg:'mount',a:[['Chan0',.5,.9,.48]],f:['petal','warm'],w:'한별',t:'네가 그 북지기야? 나는 한별. 화랑이고, 오늘부터 네 벗이야.'},
  {bg:'mount',go:1,a:[['Fs1',.34,.9,.4,'walk'],['heroS',.66,.9,.38,'walk']],f:['petal'],w:'한별',t:'싫다고 해도 소용없어. 나, 한번 정하면 안 바꾸거든.'}],
 s7:[
  {bg:'forge',a:[['Cdaru0',.5,.9,.48]],f:['ember'],w:'다루',t:'구해 줘서 고마워. 무기 만들던 거 아니야. 이거, 피리야.'},
  {bg:'forge',a:[['Cdaru0',.34,.9,.46],['Chan0',.7,.9,.46,'',1]],f:['ember','motes'],w:'다루',t:'북은 사람을 깨우잖아. 전쟁이 끝나면, 잠들게 해 줄 소리도 있어야지.'}],
 s9:[
  {bg:'market',a:[['Cgat',.5,.9,.46]],f:['smoke','ash'],mo:1,w:'갓 쓴 이',t:'두려움을 삽니다. 밤에 잠 못 드는 까닭을, 제게 파시지요.'},
  {bg:'market',a:[['Cgat',.5,.9,.5]],f:['jars','ash'],mo:1,s:6,t:'그의 봇짐 속에서, 작은 항아리가 하나씩 불을 밝혔다.'}],
 s13:[
  {bg:'snow',a:[['Csol0',.5,.9,.48]],f:['snowf'],w:'솔매',t:'…활 거둬. 나도 저것들을 쫓고 있었어.'},
  {bg:'cave',a:[['Chan0',.2,.9,.4],['Csol0',.5,.9,.42],['Cdaru0',.8,.9,.4]],f:['motes','warm'],t:'신라와 백제와 고구려가, 처음으로 등을 맞대고 섰다.'}],
 s14:[
  {pic:'p_fires',fo:[.5,.6],c:[1.02,1.3,0,0],f:['ember','motes'],mo:4,s:7,w:'한별',t:'약속하자. 전쟁이 끝나면, 꼭 여기서 다시 만나는 거야. 넷 다.'},
  {pic:'p_fires',fo:[.5,.45],c:[1.3,1.05,0,0],f:['ember','motes'],mo:4,s:6.5,w:'솔매',t:'…약속은 잘 안 하는데.'},
  {pic:'p_fires',fo:[.5,.5],c:[1.05,1.15,0,0],f:['ember','motes'],mo:4,s:6,t:'그날 밤, 솔매도 웃었다.'}],
 s15:[
  {bg:'palace',a:[['Cgota',.5,.9,.48]],f:['motes'],w:'고타소',t:'아버지께 전해 주세요. 저는 잘 있다고요. …정말로 잘 있다고요.'}],
 s18:[
  {pic:'p_daeya',c:[1.5,1.05,0,0],f:['ember','ash','quake'],mo:1,s:7.5,t:'성문은 밖이 아니라 안에서 열렸다. 김춘추의 딸은, 그 성에서 돌아오지 못했다.'},
  {bg:'night',a:[['Cdaru0',.5,.9,.46]],f:['ash'],mo:1,w:'다루',t:'저 깃발, 우리나라 깃발이야. 나… 뭐라고 해야 해?'}],
 s19:[
  {pic:'p_chunchu',fo:[.5,.4],c:[1.7,1.15,0,0],f:['ash'],mo:1,s:7.5,t:'김춘추는 기둥에 기대어, 하루 종일 눈도 깜빡이지 않았다.'},
  {pic:'p_chunchu',fo:[.5,.35],stay:1,c:[1.7,2.1,0,0],f:['ash'],mo:1,s:6.5,w:'김춘추',t:'대장부로 태어나, 어찌 백제를 삼키지 못하겠는가.'},
  {bg:'night',a:[['Cgat',.5,.9,.44]],sil:'#0a061699',f:['ash'],mo:1,w:'갓 쓴 이',t:'좋은 값이로군. 이 슬픔 하나면, 밤이 스무 해는 가겠어.'}],
 s20:[
  {pic:'p_yeon',c:[1.5,1.05,0,0],f:['ember'],mo:1,s:7,w:'연개소문',t:'죽령 서북 땅을 내놓아라. 그러면 군사를 주마.'},
  {bg:'palace',a:[['Cchun',.5,.9,.48]],f:['ash'],dimv:.25,w:'김춘추',t:'신하 된 몸으로, 나라의 땅을 함부로 할 수는 없소.'}],
 s22:[
  {bg:'temple',a:[['Cyeon',.5,.9,.5]],f:['ember'],w:'연개소문',t:'네 눈은 누구의 편도 아니구나. 그런 눈을 가진 자가, 가장 오래 괴로운 법이다.'}],
 s23:[
  {bg:'snow',a:[['Csol0',.5,.9,.46]],f:['snowf','motes'],w:'솔매',t:'저기 연기 나는 집. 우리 집이야. 나는 저 지붕 하나 지키려고 활을 배웠어.'}],
 s27:[
  {bg:'gate',a:[['Cyang',.5,.9,.5]],f:['ember'],w:'안시성주',t:'내 이름? 아무래도 좋네. 성만 남으면 되지.'}],
 s29:[
  {pic:'p_ansi',c:[1.6,1.05,0,0],f:['ember','ash','quake'],mo:3,s:7.5,t:'여든여드레. 세상에서 가장 큰 군대가, 작은 성 하나를 넘지 못했다.'},
  {bg:'gate',a:[['Csol0',.26,.9,.42],['Cdaru0',.52,.9,.4],['Chan0',.78,.9,.42]],f:['warm','petal'],w:'한별',t:'봤지? 우리 셋, 아니 넷이면 뭐든 막을 수 있다니까!'}],
 s30:[
  {pic:'p_star',fo:[.5,.6],c:[1.5,1.15,0,0],f:['motes'],mo:3,s:7,w:'선덕여왕',t:'별을 가까이서 보고 싶었네. 저 너머 어딘가에, 문이 있다고들 하지.'}],
 s31:[
  {pic:'p_star',fo:[.5,.25],c:[1.9,1.3,0,0],f:['motes','rays'],ry:.2,mo:2,s:7,t:'김유신은 연에 불을 매달아 하늘로 올렸다. 떨어진 별이, 다시 떠올랐다.'}],
 s33:[
  {bg:'gate',a:[['m76',.5,.88,.44]],f:['ember','ash'],mo:1,w:'비담',t:'그 장사치가… 밤을 준다고 했는데. 나라를, 준다고…'}],
 s34:[
  {bg:'palace',a:[['Cseon',.5,.9,.48]],f:['motes','ash'],dimv:.3,mo:1,s:7,w:'선덕여왕',t:'북지기여. 하늘의 문은… 밖에서만 잠기는 것이 아닐세.'},
  {pic:'p_star',fo:[.5,.2],c:[1.4,1.1,0,0],f:['motes'],mo:3,s:6,t:'그 밤, 별 하나가 졌다.'}],
 s35:[
  {bg:'sea',a:[['Cchun',.5,.9,.46]],f:['fog'],w:'김춘추',t:'당나라의 손이라도 잡겠소. 내게는 이제, 잃을 딸도 없으니.'}],
 s39:[
  {pic:'p_part',c:[1.4,1.1,0,0],f:['snowf'],mo:3,s:7,w:'다루',t:'우리 아버지가 백제군이야. 가야 해. 미안.'},
  {pic:'p_part',fo:[.5,.45],c:[1.1,1.3,0,0],f:['snowf'],mo:3,s:6,w:'솔매',t:'다음에 만나면… 못 본 척해 줘.'},
  {bg:'mount',a:[['Chan1',.5,.9,.46]],f:['petal'],dimv:.25,mo:3,s:7,w:'한별',t:'바보들. 약속했잖아. 넷 다 만나기로 했잖아.'}],
 s42:[
  {pic:'p_gye',c:[1.3,1.6,0,0],f:['ember'],mo:1,s:7.5,w:'계백',t:'나는 이미 집에 작별하고 왔네. 자네는 어느 쪽에서 북을 치러 왔는가.'}],
 s43:[
  {bg:'gate',a:[['Ckwan',.5,.9,.42]],f:['ash'],mo:1,w:'관창',t:'한 번 더 보내 주십시오. 저는, 아직 지지 않았습니다.'},
  {pic:'p_hwang',c:[1.6,1.05,0,0],f:['ash','quake','ember'],mo:1,s:7.5,t:'열여섯 살이 쓰러지고, 오천 명이 쓰러지고, 마지막으로 계백이 쓰러졌다.'},
  {bg:'night',a:[['Chan1',.5,.9,.46]],f:['ash'],mo:1,s:6.5,w:'한별',t:'이겼는데… 왜 아무도 소리 지르지 않지.'}],
 s44:[
  {bg:'forge',a:[['Cdaru1',.5,.9,.46]],f:['ember','ash'],mo:3,s:7,w:'다루',t:'아버지가 그러셨네. 피리, 꼭 완성하라고.'}],
 s47:[
  {pic:'p_sabi',c:[1.5,1.05,0,0],f:['ember','ash','quake'],mo:1,s:8,t:'칠백 년 도읍이 일곱 날 동안 불탔다. 사람들은 강을 건너며, 자꾸만 뒤를 돌아보았다.'}],
 s48:[
  {bg:'water',a:[['Cuija',.5,.9,.46]],f:['fog','ash'],mo:1,s:7,w:'의자왕',t:'백성들 앞에 무릎 꿇는 것은 괜찮네. 미안하다는 말을… 못 한 것이 걸릴 뿐.'}],
 s49:[
  {bg:'forge',a:[['Cdaru1',.5,.9,.48]],f:['ember'],mo:1,s:7,w:'다루',t:'칼은 처음 만들어 봐. 나라를 되찾으면, 그때 피리를 만들게.'}],
 s50:[
  {bg:'mount',a:[['Cheuk',.5,.9,.48]],f:['ember'],w:'흑치상지',t:'성 이백을 되찾았네. 하지만 우리끼리 겨누는 칼이, 더 무섭군.'}],
 s54:[
  {pic:'p_baek',c:[1.6,1.05,0,0],f:['ember','ash','quake'],mo:1,s:7.5,t:'배 사백 척이 불탔다. 연기가 하늘을 덮고, 바닷물이 붉었다.'},
  {pic:'p_daruend',fo:[.5,.55],c:[1.02,1.18,0,0],f:['ember','ash'],mo:1,s:7.5,w:'다루',t:'받아! 피리 그림이야. 구멍은 일곱 개. 잊으면 안 돼.'},
  {pic:'p_daruend',fo:[.5,.4],stay:1,c:[1.4,1.8,0,0],f:['ember','ash'],mo:1,s:7.5,w:'다루',t:'전쟁이 끝나면… 네가, 불어 줘.'},
  {bg:'sea',f:['ash','smoke'],mo:1,s:6,dl:1,t:'불길이 배를 삼켰다. 모닥불 하나가, 그렇게 꺼졌다.'}],
 s55:[
  {bg:'palace',a:[['Cyeon',.5,.9,.46]],f:['ash'],dimv:.35,mo:1,s:7.5,w:'연개소문',t:'너희는 물과 물고기처럼 지내라. 벼슬을 두고 다투면… 이웃의 웃음거리가 된다.'}],
 s57:[
  {bg:'snow',a:[['Cnam',.5,.9,.46,'walk']],f:['snowf'],mo:1,s:6.5,w:'남생',t:'동생들이 내 목을 노린다. 그렇다면 나는… 당나라의 길잡이라도 되겠다.'}],
 s58:[
  {bg:'cave',f:['ash','motes'],mo:3,s:6.5,t:'밀서를 쓰던 탁자 위에, 마른 꽃 한 송이가 놓여 있었다. 노란 꽃이었다.'},
  {pic:'p_jars',fo:[.5,.4],c:[1.9,1.5,0,0],f:['ash'],mo:1,s:7,w:'갓 쓴 이',t:'왜 그리 보나. 나도 한때는, 아침을 나눠 주던 사람이었네.'}],
 s59:[
  {bg:'night',a:[['Csol1',.5,.9,.46]],f:['ember','motes'],mo:3,s:7.5,w:'솔매',t:'내 편이 되어 달라고 안 할게. 그냥, 이 성이 어떤 성이었는지 기억해 줘.'}],
 s62:[
  {pic:'p_pyong',c:[1.6,1.05,0,0],f:['ember','ash','quake'],mo:1,s:8,t:'칠백 년 이어진 나라가 무너지는 소리는, 이상하게도 조용했다.'},
  {bg:'night',a:[['Csol1',.5,.9,.44]],f:['ash','smoke'],mo:1,s:6.5,t:'솔매는 불타는 성문 쪽으로 걸어 들어갔다. 돌아보지 않았다.'}],
 s63:[
  {pic:'p_capt',c:[1.5,1.05,0,0],f:['snowf','ash'],mo:3,s:7.5,t:'삼만 집이 넘는 사람들이 끌려갔다. 길 위에는, 작은 신발이 가장 많았다.'}],
 s64:[
  {bg:'night',a:[['Chan1',.5,.9,.46]],f:['ember'],mo:3,s:7.5,w:'한별',t:'이겼어. 그런데 왜, 축하해 줄 벗이 하나도 없지?'}],
 s66:[
  {bg:'snow',a:[['Csol0',.5,.9,.48]],f:['snowf','rays'],ry:.35,mo:3,s:6.5,w:'솔매',t:'…못 본 척해 달라고 했는데.'},
  {bg:'snow',a:[['Chan0',.32,.9,.46],['Csol0',.7,.9,.46,'',1]],f:['snowf','warm'],mo:4,s:6.5,w:'한별',t:'싫어. 난 한번 정하면 안 바꿔.'}],
 s69:[
  {bg:'gate',a:[['Cmun',.5,.9,.5]],f:['warm','petal'],s:8,w:'문무왕',t:'백제 사람도, 고구려 사람도, 이제 내 백성이다. 아침을 함께 맞는 사람이 한 나라다.'}],
 s70:[
  {bg:'mount',a:[['Cwon',.5,.9,.48]],f:['petal'],s:7,w:'원술',t:'죽지 못해 살아 돌아온 몸이오. 이번에는 죽으러 가는 게 아니라, 지키러 가오.'}],
 s73:[
  {pic:'p_maeso',c:[1.6,1.05,0,0],f:['ember','quake','flash'],mo:2,s:8,t:'이십만 대군이 물러갔다. 세 나라 말로 부르던 노래가, 처음으로 한 곡이 되었다.'}],
 s74:[
  {bg:'cave',a:[['Cgat',.5,.9,.48]],f:['fog','ash'],mo:1,s:7,w:'갓 쓴 이',t:'이상하군. 두려움이… 모자라. 저들은 왜 떨지 않지?'}],
 s76:[
  {bg:'sea',a:[['Chan1',.34,.9,.44],['Csol1',.7,.9,.44,'',1]],f:['fog','motes'],mo:3,s:7.5,t:'널조각 하나에, 다루의 글씨가 남아 있었다. 피리 구멍 일곱 개와 함께.'}],
 s78:[
  {pic:'p_gibeol',c:[1.5,1.05,0,0],f:['ember','quake'],mo:2,s:7,t:'당나라 배가 수평선 너머로 사라졌다. 긴 전쟁이, 끝났다.'},
  {pic:'p_solend',fo:[.5,.5],c:[1.5,1.2,0,0],f:['motes','rays'],ry:.3,mo:3,s:7.5,w:'솔매',t:'들어 봐. 마지막 화살 소리야. 이거… 노래 같지 않아?'},
  {pic:'p_solend',fo:[.5,.4],stay:1,c:[1.3,1.7,0,0],f:['motes'],mo:3,s:7.5,w:'솔매',t:'기억해 줘. 그리고, 이제 좀 잘게.'},
  {bg:'sea',f:['motes'],mo:3,s:6.5,dl:1.2,t:'소리 나는 화살이 하늘 높이 울었다. 오래, 아주 오래 울었다.'}],
 s79:[
  {bg:'night',f:['tremble','ash'],mo:1,s:6.5,t:'전쟁이 끝났다. 그런데 북을 쳐도, 아침은 반만 떠오르다 멈추었다.'},
  {bg:'palace',a:[['Cmun',.34,.9,.46],['Chan1',.72,.9,.44,'',1]],f:['ash'],dimv:.3,mo:1,s:7,w:'문무왕',t:'너무 많은 아침이 팔려 나갔네. 어딘가에, 그것을 쌓아 둔 곳이 있을 게야.'}],
 s80:[
  {pic:'p_dragon',fo:[.5,.55],c:[1.5,1.05,0,0],f:['fog','rays'],ry:.25,mo:3,s:8,w:'문무왕',t:'내가 죽거든 동해에 장사 지내라. 용이 되어, 이 아침을 지키겠다.'}],
 s81:[
  {pic:'p_dragon',fo:[.5,.35],c:[1.8,1.2,0,0],f:['rays','motes'],ry:.25,mo:2,s:7,t:'바다 밑에서 용이 눈을 떴다. 그 뒤로, 밤의 창고로 가는 문이 열렸다.'}],
 s82:[
  {pic:'p_jars',c:[1.5,1.05,0,0],f:['ash','motes'],mo:3,s:8,t:'깨진 항아리에서 아침이 쏟아졌다. 황산벌의 아침, 백강의 아침, 평양성의 아침.'}],
 s84:[
  {pic:'p_unhat',fo:[.5,.35],c:[1.6,1.1,0,0],f:['ash','motes'],mo:3,s:8,w:'새벽지기',t:'문을 열려면, 아침이 하나 모자라. 딱 하나… 그 아이에게, 아침을 보여 줘야 하는데.'},
  {pic:'p_unhat',fo:[.5,.3],stay:1,c:[1.5,1.9,0,0],f:['ash'],mo:3,s:7.5,t:'갓 아래에는 괴물이 없었다. 수백 년을 울어 온, 얼굴 하나가 있을 뿐이었다.'},
  {bg:'cave',a:[['hero',.5,.9,.42]],f:['motes'],mo:3,s:7,t:'그대는 그의 품에서 떨어진 청동 거울을 주웠다. 한 번도 열어 보지 못한, 아라의 거울이었다.'}],
 s85:[
  {bg:'forge',a:[['Chan0',.5,.9,.46]],f:['ember','motes'],mo:4,s:7,w:'한별',t:'다루 글씨 진짜 못 썼다. …그래도 구멍은 일곱 개, 확실하네.'}],
 s86:[
  {bg:'snow',f:['snowf','motes','rays'],ry:.3,mo:4,s:7,t:'화살촉을 차례로 불었다. 사람을 깨우던 소리가, 사람을 재우는 노래가 되었다.'}],
 s87:[
  {pic:'p_flute',c:[1.5,1.1,0,0],f:['motes','rays'],ry:.3,mo:3,s:8,t:'북은 이제 쉬어도 된다는 듯 조용히 갈라졌다. 그 나무로, 피리를 깎았다.'}],
 s89:[
  {pic:'p_flute',fo:[.5,.4],c:[1.2,1.6,0,0],f:['motes'],mo:3,s:6.5,t:'다루의 그림으로, 솔매의 가락을, 한별이 숨을 불어 넣었다.'},
  {pic:'p_release',c:[1.7,1.05,0,0],f:['rays','motes','flash'],ry:.25,mo:0,s:9,t:'물결이 잠들었다. 밤의 창고가 열리고, 갇혀 있던 아침이 모두 하늘로 돌아갔다.'},
  {bg:'temple',a:[['Cangel',.5,.9,.48]],f:['motes','rays'],ry:.35,mo:3,s:7.5,w:'새벽지기',t:'이 소리… 그 아이의, 웃음소리와 닮았군요.'},
  {pic:'p_meet',fo:[.5,.5],c:[1.6,1.15,0,0],f:['rays','motes','warm'],ry:.3,mo:0,s:7.5,w:'아라',t:'아저씨! 늦었잖아. 나, 한참 기다렸어.'},
  {pic:'p_meet',fo:[.5,.45],c:[1.2,1.05,0,0],f:['rays','motes','warm'],ry:.3,mo:0,s:8,w:'새벽지기',t:'미안하다. 아침을… 데려오느라.'},
  {bg:'morning',a:[['Chan0',.3,.9,.44],['hero',.7,.9,.42,'',1]],f:['rays','petal','warm'],ry:.24,mo:0,s:7,w:'한별',t:'다루야. 솔매야. 보고 있지? 아침이야.'},
  {pic:'p_end',c:[1.5,1.05,0,0],f:['rays','petal','warm'],ry:.24,mo:0,s:9,t:'세 나라의 말을 쓰던 사람들이, 같은 아침 아래 밥을 지었다.'},
  {pic:'p_end',fo:[.5,.4],c:[1.2,1.05,0,0],f:['rays','warm','petal'],ry:.24,mo:2,cut:1,s:9,h:'만파식적<small>해오름, 여기서 끝납니다. 함께해 주어 고맙습니다</small>'}],
 after:[
  {pic:'p_fires',fo:[.5,.55],c:[1.05,1.5,0,0],f:['ember','motes'],mo:4,s:8,t:'삼년산성 아래, 낡은 모닥불 자리에는 지금도 돌 네 개가 둥글게 놓여 있다.'},
  {bg:'star',f:['motes'],mo:4,cut:1,s:7,h:'해오름<small>천사, 북, 그리고 피리의 이야기</small>'}],
 king1:[{bg:'cave',a:[['Cgat',.5,.9,.5]],f:['ash','smoke'],mo:1,s:4,t:'갓 쓴 그림자가 길을 막아섰다.'}],
 king2:[
  {pic:'p_jars',fo:[.5,.45],c:[1.7,1.1,0,0],f:['ash','ember','quake'],mo:1,s:7,w:'갓 쓴 이',t:'북지기여. 그대의 아침을 내게 팔지 않겠나. 값은, 얼마든지 쳐주지.'},
  {bg:'cave',a:[['m85',.5,.95,.72]],f:['ember','ash','quake','bolt'],mo:1,cut:1,s:6,w:'밤의 임금',t:'팔지 않겠다면… 빼앗는 수밖에.'}],
 rise:[{bg:'temple',a:[['heroU',.5,.86,.42]],f:['rays','motes'],s:4.5,t:'시련의 불이 꺼지고, 하늘에서 한 줄기 빛이 내려왔다.'},{bg:'temple',a:[['hero',.5,.88,.56,'up']],f:['rays','motes','flash','quake'],ry:.45,cut:1,c:[1.12,1,0,0],s:4,t:'그 이름이, 별이 되어 새겨졌다.'}]
};
// 나라에 처음 들어설 때. 해와 이름은 전해 오는 기록을 따른다
const HIST=[
 [{bg:'mount',y:'서기 640년대',f:['petal'],t:'고구려. 수나라의 백만 대군을 막아 낸 북쪽의 방패.',sp:'서기 육백사십 년대. 고구려. 수나라의 백만 대군을 막아 낸 북쪽의 방패.'},{bg:'gate',p:0,h:'고구려',c:[1,1.12,0,-.03],f:['ember'],t:'이제 막리지 연개소문이 칼 다섯 자루를 차고 이 나라를 다스린다.'}],
 [{bg:'snow',f:['snowf'],t:'부여가 사라진 들에는 말갈 사람들과 눈바람이 산다.'},{bg:'snow',p:1,h:'북녘',c:[1,1.12,0,-.03],f:['snowf'],t:'큰 나라들이 싸우는 동안에도, 이곳 사람들은 날마다 불씨를 지킨다.'}],
 [{bg:'water',f:['petal'],t:'백제. 강을 따라 절과 탑이 서고, 기와에도 꽃을 새기는 나라.'},{bg:'water',p:2,h:'백제',c:[1,1.12,0,-.03],f:['motes'],t:'사람들은 이 나라의 아름다움을 부러워했고, 그래서 더 탐냈다.'}],
 [{bg:'mount',f:['petal'],t:'신라. 세 나라 가운데 가장 늦게 눈을 뜬 나라.'},{bg:'mount',p:3,h:'신라',c:[1,1.12,0,-.03],f:['petal','warm'],t:'여왕이 다스리고, 젊은 화랑들이 산과 들을 달린다.'}],
 [{bg:'forge',f:['ember'],t:'가야는 팔십 년 전에 사라졌다. 그러나 가마의 불은 꺼지지 않았다.'},{bg:'forge',p:4,h:'옛 가야',c:[1,1.12,0,-.03],f:['ember'],t:'신라의 장수 김유신도, 이 땅 임금의 후손이다.'}],
 [{bg:'gate',f:['dust'],t:'바다 건너의 당나라. 황제는 세상의 모든 길이 제 발아래 닿기를 바란다.'},{bg:'gate',p:5,h:'당나라',c:[1,1.12,0,-.03],f:['dust'],t:'그 욕심의 값을 치르는 것은, 늘 길가의 사람들이었다.'}],
 [{bg:'sea',f:['fog'],t:'동쪽 섬나라. 백제의 글과 불상이 이 바다를 건넜다.'},{bg:'sea',p:6,h:'왜',c:[1,1.12,0,-.03],f:['petal'],t:'벗의 나라가 무너지자, 이들은 배 사백 척을 띄우기로 했다.'}]];
Object.assign(SET,{star:{sky:['#070a1c','#16204a','#3a3f6a'],ri:['#1c2148','#141838','#0d102a'],gr:['xgrass','#1a2444'],pr:[['tpine0',.02,.7,.36],['pstar',.8,.62,.18],['tpine1',.98,.72,.34]],dark:.2}});
SET.river={sky:['#2a4a5c','#8fa6a0','#e8cfa0'],ri:['#6f8a8c','#5a7674','#48625c'],gr:['xgrass','#7f9a5a'],rv:1,pr:[['tpine0',.02,.7,.34],['tpine1',.96,.72,.36],['prock0',.7,.735,.07]]};
SET.gate0={sky:['#1a1636','#6a3a5a','#e08a5a'],ri:['#5a3a5a','#4a304c','#38243c'],gr:['xcobble','#7a5a5a'],pr:[['bgate',.5,.63,.34,0],['pbeacon',.1,.66,.2],['pbeacon',.9,.66,.2],['tpine0',.0,.74,.3]],dark:.08};
HIST.forEach((h,i)=>SCENES['n'+i]=h);
const sceneSeen=k=>S&&(S.seen||(S.seen={}))[k];
// 그 성의 성주 얼굴로 장면을 튼다
function storyScene(i,done){const L=SCENES['c'+i];if(!L)return done();const s=storyAt(i,S.nat);let k='Clord0';if(s){const a=folkArt(buildings(s.c)[0].npc);if(a==='slord1')k='Clord1'}playScene(Object.assign(L.map(q=>({...q,fv:q.w==='성주'&&k==='Clord1'?'f':'',v:q.v||(q.w==='성주'?(k==='Clord1'?'여인':'사람'):q.w),a:q.a&&q.a.map(a=>a[0]==='LORD'?[k,...a.slice(1)]:a)}))),i===STORY.length-1?()=>playScene('after',done):done,{id:'c'+i})}
function sceneCheck(){if(!S||!M||paused||CUT||ED)return;if(M.king&&!M.kseen){M.kseen=1;return playScene('king'+M.king,()=>{const k=mobs.find(m=>m.king);if(k)k.nx=now+3})}if(M.k==='town'&&!M.indoor){const ni=CASTLES[M.c].ni;if(!sceneSeen('h'+ni)){S.seen['h'+ni]=1;playScene('n'+ni,()=>save())}}}
/* ---------- 두목 등장 ---------- */
function bossIn(m){m.in=1;if(CUT||BI||!P1||document.hidden)return;const d=document.createElement('div');d.id='bin';d.innerHTML='<div class="cb t"></div><div class="cb b"></div><p><small></small><b></b></p>';d.querySelector('b').textContent=m.n;d.querySelector('small').textContent='Lv.'+m.lv+' '+(M.name||'');document.body.append(d);document.body.classList.add('binon');requestAnimationFrame(()=>d.classList.add('on'));BI={m,t:performance.now(),d};d.onclick=()=>{if(BI&&performance.now()-BI.t>300)BI.t=-1e9};joy.x=joy.y=0;keys={};sfx('boss');drumHit(1.1)}
const bossCam=()=>{if(!BI)return;const t=(performance.now()-BI.t)/1000,k=Math.min(1,t/.45)*Math.min(1,Math.max(0,(2.2-t)/.4)),e=k*k*(3-2*k),m=BI.m;cam.x+=(m.x-VW/2-cam.x)*e;cam.y+=(m.y-VH*.52-cam.y)*e;if(t>.7&&!BI.r){BI.r=1;m.hitT=now;shake=calmFx()?0:.5;gloom()}if(t>.7&&t<1&&!calmFx()){cam.x+=Math.sin(t*90)*3;cam.y+=Math.cos(t*80)*3}};
function bossTick(dt){if(!BI)return false;const t=(performance.now()-BI.t)/1000;now+=dt;if(t>2.2){const b=BI;BI=null;document.body.classList.remove('binon');b.d.classList.remove('on');setTimeout(()=>b.d.remove(),350);if(P1)P1.inv=Math.max(P1.inv||0,now+.8);return false}return true}
/* ---------- 다시 보기 ---------- */
function sceneList(){const L=[['open','오프닝']];for(let i=0;i<Math.min(S?S.main:0,STORY.length);i++)L.push(['c'+i,(i+1)+'장. '+STORY[i].t]);if(S&&S.main>=STORY.length)L.push(['after','그날 밤']);if(S&&S.tier)L.push(['rise','승급']);openP('이야기 다시 보기',`<div class="acts">${btn('V','음성 '+(voOn()?'끄기':'켜기'))}</div>${L.map(([k,t])=>`<div class="row"><div><b>${t}</b></div>${btn(k,'보기','sm')}</div>`).join('')}`,el=>clicks(el,a=>{warmVoice();if(a==='V'){voSet(!voOn());return sceneList()}if(a[0]==='c')storyScene(+a.slice(1),()=>{});else playScene(a)}))}

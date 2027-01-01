// 해오름 다섯나라 — 오프닝과 이야기 장면, 음성, 보스 등장 연출
let CUT=null,BI=null;
/* ---------- 음성 ---------- */
// 녹음 파일(VO)이 있으면 그것을, 없으면 기기의 한국어 목소리를 쓴다
const VO={},VOB=new Map(),VOICE={해설:[.86,.94],새벽지기:[.95,.86],아라:[1.9,1.02],큰어른:[.8,.84],솟대무당:[.7,.86],'곰골 족장':[.85,.95],'범골 족장':[.6,1],'검은모루 족장':[.4,.9],우거왕:[.7,.95],성기:[.5,.86],대신:[1,1.05],'갓 쓴 이':[.5,.78],'바람 어른':[.4,.84],'비 어른':[1.1,.84],'구름 어른':[.2,.8],그믐왕:[.1,.72],북장이의딸:[1.35,.95],사람:[1,1],노인:[.62,.86],여인:[1.3,1]};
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
const PALS={0:['bpal'],1:['bpal'],2:['bpal'],3:['bpal'],4:['bpal'],5:['bpal'],6:['bpal6']},SCLAND=['mount','snow','water','mount','forge','gate','sea'];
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
function playScene(id,done,o={}){const L=typeof id==='string'?SCENES[id]:id;if(!L||!L.length){done&&done();return}if(CUT)endScene(true);need_('title');need_('d_cast');need_('fx');for(const n of['drum','rip'])if(/open|c0/.test(typeof id==='string'?id:o.id||'')||n==='drum')need_(n);if(S)need_('c'+hKey());if(L.some(q=>(q.a||[]).some(a=>/^ride/.test(a[0]))))need_('ride');for(const q of L){if(q.pic)need_(q.pic);for(const a of q.a||[]){const m=a[0].match(/^C(\d[mf])/);if(m)need_('c'+m[1]);if(ART[a[0]])ready(a[0])}if(q.bg)setReady(q.bg,q.p)}drumFace();const d=document.createElement('div');d.id='cut';d.innerHTML='<canvas></canvas><div class="cb t"></div><div class="cb b"></div><button class="cs">건너뛰기</button><div class="ct" aria-live="polite"><b></b><p></p></div><h2 hidden></h2><h1 hidden></h1>';document.body.append(d);const c=d.querySelector('canvas');joy.x=joy.y=0;keys={};CUT={id:o.id||(typeof id==='string'?id:''),L,i:-1,d,c,g:c.getContext('2d'),done,wasP:paused,t0:0,o,raf:0};paused=true;
 d.querySelector('.cs').onclick=e=>{e.stopPropagation();endScene()};d.onclick=()=>{if(!CUT)return;audio();const s=CUT.L[CUT.i];if(s&&s.t&&CUT.n<s.t.length){CUT.n=s.t.length;CUT.full=1}else if(performance.now()-CUT.t0>350)nextShot()};
 const size=()=>{const q=Math.min(2,devicePixelRatio||1);c.width=innerWidth*q;c.height=innerHeight*q;CUT.q=q};CUT.size=size;addEventListener('resize',size);size();requestAnimationFrame(()=>d.classList.add('on'));nextShot();CUT.raf=requestAnimationFrame(cutLoop)}
// 이 컷에 드는 그림이 다 왔는가
function shotReady(s){let ok=true;const k_=k=>{if(ART[k]&&!ready(k))ok=false};if(s.r&&!IM.title){need_('title');ok=false}if(s.pic&&!IM[s.pic]){need_(s.pic);ok=false}if(s.bg&&SET[s.bg]&&!setReady(s.bg,s.p))ok=false;for(const[k]of s.a||[]){if(/^ride/.test(k)){if(!IM.ride){need_('ride');ok=false}}else if(/^hero/.test(k))k_('C'+hKey()+'d');else k_(k)}const F={grip:['KT0'],rip:['KT0','Kbits'],scatter:['Kfrag0'],drum:['Kdrum0'],mend:['Kdrum0'],tremble:['Kdrum0'],piece:['Kdrum0'],mask:['pjmask'],turtles:['m10'],gods:['gdragon','gtiger','gbird','gturtle'],hatch:['v12d'],chest6:['ichest0'],fire2:['fflame']};for(const f of s.f||[])for(const k of F[f]||[])k_(k);return ok}
function nextShot(){const C=CUT;if(!C)return;C.i++;const s=C.L[C.i];if(!s)return endScene();C.prev=C.i?C.snap:null;C.t0=performance.now();C.ok=0;C.n=0;if(C.L[C.i+1])shotReady(C.L[C.i+1]);C.full=0;C.voice=false;C.said=false;C.sf={};C.pt=null;const b=C.d.querySelector('.ct b'),p=C.d.querySelector('.ct p');b.textContent=s.w&&s.w!=='해설'?s.w.replace('북장이의딸','북장이의 딸'):'';b.hidden=!b.textContent;p.textContent='';C.d.querySelector('.ct').classList.toggle('nar',!s.w||s.w==='해설');const h=C.d.querySelector('h1');h.hidden=!s.h;h.innerHTML=s.h||'';const y=C.d.querySelector('h2');y.hidden=!s.y;y.textContent=s.y||'';hush();const nx=C.L[C.i+1],id=q=>(C.L[q]||{}).vk||C.id+'_'+q+((C.L[q]||{}).fv||'');voLoad(id(C.i));if(nx)voLoad(id(C.i+1))}
function dropPics(){for(const n in IM)if(/^(title|dark\d|throne|after|p_[a-z]+|cast|d_cast|d_fall|rip|drum|c\d[mf][A-Z]?|g(dragon|tiger|bird|turtle))$/.test(n)&&!(n[0]==='g'&&ULT)){delete IM[n];ASK[n]=0;ASKT[n]=0}for(const k of ACV.keys())if(/^(C|K[T-db])/.test(k))ACV.delete(k)}
function endScene(cut){const C=CUT;if(!C)return;CUT=null;hush();cancelAnimationFrame(C.raf);removeEventListener('resize',C.size);const d=C.d;d.classList.remove('on');d.classList.add('off');setTimeout(()=>d.remove(),450);BGC.clear();if(S)dropPics();if(C.id)try{localStorage.setItem('haeoreum2-seen-'+C.id,'1')}catch(e){}paused=!S||!$('panel').hidden||!!ED;if(!cut&&C.done)C.done()}
const shotLen=s=>Math.max(s.s||2.6,s.t?1.5+s.t.length*.13:0);
function cutLoop(){const C=CUT;if(!C)return;C.raf=requestAnimationFrame(cutLoop);const s=C.L[C.i];if(!s)return;if(!C.ok){if(shotReady(s)||performance.now()-C.t0>9000){C.ok=1;C.t0=performance.now()}else{const g=C.g;g.setTransform(C.q,0,0,C.q,0,0);g.fillStyle='#0a0614';g.fillRect(0,0,innerWidth,innerHeight);if(performance.now()-C.t0>500){g.fillStyle='#fff6de99';g.font='15px "Song Myung",serif';g.textAlign='center';g.fillText('불러오는 중',innerWidth/2,innerHeight*.5)}return}}const t=(performance.now()-C.t0)/1000;
 if(s.t&&!C.said&&t>(s.dl||.45)){C.said=true;C.tt=t;C.voice=speak(s.vk||(C.id||'x')+'_'+C.i+(s.fv||''),s.sp||s.t,s.v||s.w||'해설',()=>{if(CUT===C&&C.L[C.i]===s)C.vend=performance.now()});C.vend=0}
 if(C.said&&s.t&&!C.full){C.n=Math.min(s.t.length,Math.floor((t-C.tt)*15));}if(s.t){const p=C.d.querySelector('.ct p'),x=C.said?s.t.slice(0,C.n):'';if(p.textContent!==x)p.textContent=x}
 drawShotC(C,s,t);music();
 const len=shotLen(s),max=len+7;if(s.hold)return;if(t>len&&(!C.voice||!voOn()||C.vend&&performance.now()-C.vend>350||t>max))nextShot()}
// 인물 한 사람. 걸음은 보폭만큼 나아간 거리로 그림을 바꿔 발이 미끄러지지 않는다
const WALKH=/^C(\d[mf])s$/,VF=['s0','s','s1','s'];
function drawActor(g,a,i,s,t,C,W,H,e){const[k0,x,y,h,inn,fl]=a;let k=k0==='hero'?'C'+hKey()+'b':k0==='heroU'?'C'+hKey()+'u':k0==='heroD'?'C'+hKey()+'d':k0==='heroS'?'C'+hKey()+'s':k0;const rm=k0.match(/^ride(\d[mf]|hero)$/);if(rm){const jg=rm[1]==='hero'?hKey():rm[1],hh=Math.min(H*h,W*h*1.75),V=hh*1.9,d=V*(t+i*.4),q=Math.floor(d/(hh*1.08)*4)&3,im=rideSpr(jg,'s',q,rm[1]==='hero');if(!im)return;const w=hh*im.width/im.height;let X=W*x;if(!s.go){const L=W+w*1.2;X=((X+(fl?-1:1)*V*t+w*.6)%L+L)%L-w*.6}else X+=Math.sin(t*.8+i*2)*W*.02;const Y=H*y;g.save();g.globalAlpha=.4;g.fillStyle='#0a0614';g.beginPath();g.ellipse(X,Y,hh*.42,hh*.035,0,0,7);g.fill();for(let j=0;j<5;j++){const p=(t*1.8+j*.2)%1;g.globalAlpha=.3*(1-p);g.fillStyle='#e0cfae';g.beginPath();g.arc(X-(fl?-1:1)*hh*(.25+p*.5),Y-p*hh*.09,hh*(.02+p*.05),0,7);g.fill()}g.globalAlpha=1;g.translate(X,Y);if(fl)g.scale(-1,1);g.drawImage(im,-w/2,-hh,w,hh);g.restore();const n=Math.floor(d/(hh*1.08)*4);if(C.hoof!==n&&i===0){C.hoof=n;if(sEl()){noise(AC.currentTime,.05,.07,600);tone(140,AC.currentTime,.05,.05,'triangle',80)}}return}
 const hb=k.match(/^C(\d[mf][ADC]?)([subd])$/),vb=k.match(/^v(\d+)s\d?$/);let base=k==='C'+(hb&&hb[1])+'s'?k+'1':k;if(!ART[base]||!ready(base))return;const im0=hb&&S?dyed(crop(base),dyeKey()):crop(base),hh=Math.min(H*h,W*h*1.75);let X=W*x,Y=H*y,al=1,dir=fl?-1:1,sc=1,im=im0,bob=0;const kb=/^(Ckeeps\d|Cara0|Cw3)$/.test(k),can=hb||vb||kb,V=hh*(vb?.92:.98),D=hh*(vb?.8:.86);
 const side=d=>{if(kb&&k[1]==='k')return crop('Ckeeps'+(Math.floor(d/D*4)&3));if(kb&&k==='Cara0')return crop('Cara'+(5+(Math.floor(d/D*4)&1)));if(kb)return im0;const q=Math.floor(d/D*4)&3;if(hb){const z=crop('C'+hb[1]+'s'+q);return S?dyed(z,dyeKey()):z}const n='v'+vb[1]+VF[q];return crop(ART[n]?n:base)};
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
 x4:[{pic:'d_cake',fo:[.5,0.5],c:[1.5,1.1,0,0],f:['motes','warm'],mo:4,s:6.5,t:'새벽지기는 도토리떡을 처음 먹어 보았다.'},{pic:'d_cake',fo:[.5,0.4],c:[1.15,1.6,0,0],stay:1,f:['motes','warm'],mo:4,s:6.5,w:'새벽지기',t:'하늘에는… 왜 이런 것이 없습니까?'}],
 x7:[{bg:'village',a:[['Cara0',.5,.86,.36]],f:['petal','warm'],mo:4,s:6.5,w:'아라',t:'이건 어제 해, 이건 그저께 해! 하나도 같은 게 없어.'}],
 x13:[{bg:'snow',a:[['Cch1',.3,.87,.44],['Cch2',.7,.87,.44]],f:['snowf','ember'],mo:2,s:5.5,t:'곰의 방패 뒤에서, 범의 화살이 날았다.'}],
 x17:[{bg:'sea',a:[['Cara0',.64,.88,.34],['Ckeepd1',.34,.9,.48]],f:['motes','warm'],mo:4,s:6.5,w:'아라',t:'들어 봐, 아저씨. 바다 소리가 나.'},{bg:'sea',a:[['Cara0',.64,.88,.34],['Ckeepd1',.34,.9,.48]],f:['motes','warm'],mo:4,s:6.5,w:'새벽지기',t:'정말이군요. 아주, 작은 아침 같습니다.'}],
 x21:[{bg:'night',a:[['Cch4',.5,.88,.46]],f:['motes'],mo:3,s:6.5,w:'별점쟁이',t:'이 아이 곁에… 오래, 있어 주시게.'}],
 x24:[{bg:'forest',f:['fog','smoke'],mo:1,s:5.5,t:'돌아보니 안개는 벌써, 집 세 채를 삼켰다.'}],
 x27:[{pic:'d_hearth',fo:[.5,0.55],c:[1.6,1.05,0,0],f:['ember','motes'],mo:3,s:8,t:'온 마을이 한 지붕 아래 모였다. 곰 부족도, 범 부족도. 남은 불은, 하나뿐이었다.'}],
 x32:[{pic:'d_stone',fo:[.5,0.55],c:[1.05,1.7,0,0],f:['motes'],mo:3,s:6.5,t:'마지막 돌에는, 해가 반만 그려져 있었다.'}],
 x48:[{pic:'d_paesu',fo:[.5,0.5],c:[1.5,1.05,0,0],f:['fog','quake'],mo:2,s:7.5,t:'강물이 사람과 말로 가득했다. 그날만큼은, 강이 조선의 편이었다.'}],
 x50:[{pic:'p_siege',fo:[.5,0.5],c:[1.6,1.1,0,0],f:['ember','ash'],mo:3,s:8.5,t:'노인도 아이도 돌을 날랐다. 해가 졌을 때, 아무도 환호하지 못했다. 모두, 잠들어 있었다.'}],
 x51:[{pic:'d_jar',fo:[.5,0.6],c:[1.5,1.1,0,0],f:['ash'],mo:1,s:6.5,t:'대신들의 문 앞에, 밤마다 작은 항아리가 하나씩 놓였다.'},{pic:'d_jar',fo:[.5,0.35],c:[1.15,1.6,0,0],stay:1,f:['ash'],mo:1,s:6.5,w:'갓 쓴 이',t:'두려움은, 제가 맡아 두겠습니다. 푹 주무시지요.'}],
 x55:[{pic:'d_cart',fo:[.5,0.55],c:[1.5,1.05,0,0],f:['snowf','motes'],mo:3,s:7,t:'바퀴는 셋뿐이었다. 나머지 하나는, 사람들이 어깨로 메었다.'}],

 open:[
  {pic:'p_gate',fo:[.5,.78],c:[1.9,1.5,0,0],f:['motes'],mo:0,s:6.5,t:'아주 먼 옛날, 아침은 저절로 오지 않았다.'},
  {pic:'p_gate',fo:[.5,.4],c:[1.7,1.05,0,0],f:['rays','motes','flash'],ry:.2,mo:0,s:7.5,t:'날마다 하늘의 문을 여는 이가 있었다. 아무도 그 이름을 몰랐다.'},
  {bg:'morning',go:1,a:[['Ckeeps1',.5,.9,.44,'walk']],f:['petal','warm'],s:6.5,t:'새벽지기. 문을 연 뒤면, 그는 몰래 땅을 거닐었다.'},
  {pic:'p_hill',fo:[.5,.55],c:[1.5,1.05,0,0],f:['rays','warm','motes'],ry:.3,mo:0,s:7.5,t:'그러다 한 아이를 만났다. 아침을 가장 좋아하는 아이였다.'},
  {bg:'star',f:['motes'],mo:1,s:4,dl:.8,t:'사랑하는 것이 생기면,'},
  {pic:'p_sick',fo:[.5,.55],c:[1.6,1.15,0,0],f:['ash'],mo:1,s:5.5,t:'두려운 것도 생긴다.'},
  {pic:'p_frost',c:[1.35,1.05,0,0],f:['ash','blackfog'],mo:1,s:7.5,t:'이것은, 아침이 오지 않았던 날들의 이야기다.'},
  {r:[.5,.6,1],r2:[.5,.42,.96],f:['motes','warm'],mo:2,s:7,h:'해오름<br>새벽지기'}],
 dark:[{pic:'p_frost',c:[1.3,1.05,0,0],f:['ash','blackfog'],s:6,t:'아침이 오지 않는다.'}],
 begin:[
  {bg:'morning',a:[['heroS',.5,.9,.38,'walk']],go:1,f:['petal','warm'],s:6,t:'그대는 아사달에서 태어났다. 해가 가장 먼저 닿는 벌판이다.'},
  {pic:'p_hill',fo:[.5,.5],c:[1.9,1.6,0,0],f:['rays','motes'],ry:.3,s:6.5,t:'새벽이면 언덕 위에 누군가 서 있곤 했다. 머리 뒤가 환한 사람이었다.'}],
 c0:[
  {bg:'hut',a:[['Cch0',.5,.9,.5]],w:'큰어른',t:'해가 뜨기 바로 전이면, 그이가 언덕에 선다네.'},
  {bg:'village',a:[['Cch0',.32,.9,.42],['hero',.72,.88,.38,'r',1]],w:'큰어른',t:'오늘은 승냥이 굴 앞에 있더군. 혼자 들어갈 셈인 게야.'},
  {bg:'cave',a:[['Ckeepd1',.5,.86,.44]],f:['rays','motes'],ry:.35,w:'새벽지기',t:'이 굴의 어둠은 아침이 닿아도 걷히지 않는군요. 같이 가 주시겠습니까?'}],
 c1:[
  {bg:'cave',a:[['Ck3',.36,.88,.46],['heroS',.74,.88,.4,'',1]],f:['motes'],w:'새벽지기',t:'고맙습니다. 저는… 새벽지기라고 합니다.'},
  {pic:'p_gate',c:[1.4,1.1,0,0],f:['rays','motes'],ry:.2,t:'날마다 하늘의 문을 열어, 아침을 땅으로 내보내는 이였다.'},
  {bg:'morning',go:1,a:[['Ckeeps1',.34,.9,.42,'walk'],['heroS',.66,.9,.38,'walk']],f:['petal','warm'],w:'새벽지기',t:'문을 열고 나면 할 일이 없답니다. 그래서 사람들이 사는 걸 보러 오지요.'}],
 c2:[
  {bg:'forest',a:[['Cch1',.5,.9,.5]],w:'곰골 족장',t:'우리 아라는 숨이 짧아. 해 뜨는 것만이 낙인 아이지.'},
  {bg:'forest',a:[['Cara0',.5,.86,.3]],f:['motes','petal'],w:'아라',t:'아저씨 머리 뒤에 해가 있어!'},
  {bg:'forest',a:[['Cara1',.34,.88,.3],['Ck3',.66,.88,.46,'',1]],f:['rays','motes','warm'],ry:.35,w:'새벽지기',t:'이걸 알아본 사람은… 네가 처음이구나.'}],
 c3:[
  {bg:'cave',a:[['m60',.5,.86,.27]],sil:'#0a061655',f:['smoke','motes'],t:'곰신령은 미친 것이 아니었다. 숲이 아파서 함께 앓고 있었을 뿐이다.'},
  {pic:'p_hill',fo:[.5,.5],c:[1.3,1.05,0,0],f:['rays','warm'],ry:.3,w:'아라',t:'아저씨, 내일도 아침 데려올 거지?'},
  {pic:'p_hill',fo:[.5,.45],c:[2,1.7,0,0],f:['rays','warm','motes'],ry:.3,w:'새벽지기',t:'그럼. 날마다 데려오마.'}],
 c4:[
  {bg:'snow',a:[['Cch2',.5,.9,.5]],f:['snowf'],w:'범골 족장',t:'곰 놈들이 산신을 노하게 했다. 흰 범이 길을 막고 있어.'},
  {bg:'snow',a:[['Cch1',.27,.9,.44],['Cch2',.75,.9,.46,'',1]],f:['snowf','smoke'],t:'두 부족은 창을 들고 마주 섰다. 말 한마디면 피가 흐를 참이었다.'},
  {bg:'snow',a:[['Ckeepd1',.5,.88,.44]],f:['rays','snowf'],ry:.35,w:'새벽지기',t:'해는 누구에게나 같은 때에 뜹니다. 제가 압니다.'}],
 c5:[
  {bg:'snow',a:[['m61',.5,.86,.25]],f:['snowf','motes'],t:'흰 범이 지키던 것은 골짜기에 드는 한 줌 햇볕이었다.'},
  {bg:'hut',a:[['Cch1',.28,.9,.46],['Cch2',.74,.9,.46,'',1]],f:['ember','warm'],t:'그날 밤, 곰 부족과 범 부족이 처음으로 한 불 앞에 앉았다.'}],
 c6:[
  {bg:'sea',a:[['m62',.5,.86,.36]],f:['fog'],sil:'#0a061644',t:'이무기가 삼킨 것은 배가 아니라 바닷길이었다. 길이 다시 열렸다.'},
  {bg:'sea',a:[['Cara1',.4,.88,.3],['Ckeepu1',.64,.88,.44]],f:['rays','warm'],ry:.35,w:'아라',t:'저기까지 전부 물이야? 그럼 아침은 물에서 나오는 거야?'},
  {bg:'sea',a:[['Cara2',.4,.88,.3],['Ck3',.66,.88,.44,'',1]],f:['fog'],t:'아이는 웃다가, 오래 기침했다.'}],
 c7:[
  {bg:'forge',a:[['Cch4',.5,.9,.5]],f:['ember'],w:'검은모루 족장',t:'거인의 심장이 식었으니, 좋은 청동이 나올 게다. 무얼 만들어 줄까.'},
  {bg:'forge',a:[['Ckeepd1',.5,.88,.44]],f:['ember','motes'],w:'새벽지기',t:'거울을요. 아이 손에 꼭 맞는, 작은 거울을.'},
  {pic:'p_hill',fo:[.5,.5],c:[1.6,1.2,0,0],f:['rays','warm','motes'],ry:.3,w:'새벽지기',t:'여기에 아침을 담아 두렴. 밤이 무서우면 꺼내 보고.'}],
 c8:[
  {bg:'hut',a:[['Cara4',.5,.84,.22]],f:['smoke'],dimv:.3,t:'아라가 쓰러졌다.'},
  {bg:'hut',a:[['Cmud',.5,.9,.48]],f:['smoke','ash'],w:'솟대무당',t:'기침안개가 숨에 붙었어. 늪에 가서 뿌리를 끊지 않으면 안 돼.'},
  {bg:'hut',a:[['Ck5',.5,.9,.46]],f:['ash'],w:'새벽지기',t:'갑시다. 지금 당장.'}],
 c9:[
  {pic:'p_sick',fo:[.5,.55],c:[1.5,1.1,0,0],f:['ash'],mo:1,w:'솟대무당',t:'안개는 걷혔네. 하지만 너무 늦었어. 다음 아침이 오면, 이 아이는 떠날 걸세.'},
  {pic:'p_sick',fo:[.5,.55],c:[2.2,1.9,0,0],f:['ash'],mo:1,w:'새벽지기',t:'다음 아침이… 오면.'},
  {pic:'p_stop',fo:[.5,.5],c:[1.9,1.1,0,0],f:['quake','ash','bolt'],mo:1,s:7.5,t:'그날 밤, 새벽지기가 사라졌다. 그리고 하늘의 문은 열리지 않았다.'},
  {pic:'p_stop',fo:[.5,.3],stay:1,c:[1.7,2,0,0],f:['ash'],mo:1,w:'새벽지기',t:'하루만. 단 하루만… 아침을 멈추자.'}],
 c10:[
  {pic:'p_frost',c:[1.5,1.05,0,0],f:['blackfog','ash','quake'],mo:1,s:8,t:'하루가 지나고, 열흘이 지났다. 아침은 오지 않았다.'},
  {bg:'hut',a:[['Cch0',.5,.9,.5]],f:['ash'],dimv:.35,mo:1,w:'큰어른',t:'그이가 문을 막은 게야. 아이 하나를 살리자고, 온 세상이 얼고 있어.'},
  {bg:'snow',a:[['heroU',.5,.9,.4]],f:['snowf','ash'],dimv:.45,mo:1,t:'강이 바닥까지 얼었다. 새들이 하늘에서 떨어졌다. 그래도 밤은 끝나지 않았다.'}],
 c11:[
  {bg:'cave',a:[['m65',.5,.88,.46]],f:['snowf','motes'],sil:'#0a061633',t:'짐승왕은 마지막 온기를 내주고 눈을 감았다.'},
  {bg:'night',a:[['Cch2',.3,.9,.42],['Cch1',.7,.9,.42,'',1]],f:['ember','snowf'],t:'곰 부족과 범 부족은 불씨 하나를 둘로 나누었다.'}],
 c12:[
  {pic:'p_sick',fo:[.5,.6],c:[1.8,1.5,0,0],f:['ash'],mo:1,w:'아라',t:'아저씨는… 왜 안 와?'},
  {pic:'p_sick',fo:[.5,.6],c:[2.3,2.1,0,0],f:['ash'],mo:1,w:'아라',t:'아저씨 만나면 전해 줘. 나, 아침이 보고 싶다고.'},
  {bg:'night',f:['snowf','ash'],mo:1,s:6,dl:1,t:'아라는 밤 속에서 떠났다. 그토록 좋아하던 아침을, 끝내 보지 못하고.'},
  {bg:'snow',a:[['heroU',.5,.9,.38]],f:['snowf'],dimv:.4,mo:1,t:'그의 마음이 아무도 살리지 못했다. 누군가는 알려 주어야 한다.'}],
 c13:[
  {bg:'temple',a:[['m68',.5,.88,.48]],f:['smoke','motes'],w:'바람 어른',t:'사람의 아이여. 우리도 그를 벌하고 싶지 않다.'},
  {bg:'temple',a:[['m68',.5,.88,.5]],f:['smoke','bolt'],w:'바람 어른',t:'그러나 하늘의 법은 하나다. 아침을 막은 자는, 하늘에 설 수 없다.'}],
 c14:[
  {bg:'temple',a:[['m69',.5,.88,.48]],f:['rainf'],w:'비 어른',t:'그 아이가 떠난 것을… 그는 아직 모른다.'},
  {bg:'temple',a:[['hero',.5,.88,.44]],f:['rainf'],t:'비 어른은 길을 비켜 주었다. 그가 우는 만큼 비가 내렸다.'}],
 c15:[
  {pic:'p_judge',fo:[.5,.5],c:[1.6,1.1,0,0],f:['bolt','quake','ash'],mo:1,s:6.5,w:'구름 어른',t:'새벽지기. 너의 고리를 거둔다.'},
  {pic:'p_judge',fo:[.5,.55],c:[2.2,1.8,0,0],f:['flash','quake','bolt'],mo:1,cut:1,s:5,w:'새벽지기',t:'아라는… 아라는 살았습니까?'},
  {bg:'night',f:['ash'],mo:1,s:4.5,dl:.9,t:'아무도 대답하지 못했다.'},
  {pic:'p_fall',fo:[.5,.4],c:[1.25,1.6,0,0],f:['quake','ash','ember'],mo:1,s:8,t:'고리가 부서졌다. 그는 하늘에서, 땅속 가장 깊은 어둠까지 떨어졌다.'}],
 c16:[
  {bg:'forge',a:[['Cch0',.5,.9,.5]],f:['ember'],w:'큰어른',t:'문을 열 이가 없다면, 우리가 해를 깨워야지.'},
  {pic:'p_drum',c:[1.45,1.05,0,0],f:['ember','snowf'],mo:3,s:8.5,t:'곰골은 나무를, 범골은 가죽을, 검은모루는 못을, 조개나루는 붉은 흙을, 하늘못은 금고리를 내놓았다.'},
  {bg:'night',f:['drum','motes'],mo:3,s:6.5,t:'첫 해오름 북이 태어났다. 그런데 땅속에서, 누군가 그 소리를 들었다.'}],
 c17:[
  {pic:'p_deep',fo:[.5,.45],c:[1.5,1.2,0,0],f:['ash','ember'],mo:1,w:'새벽지기',t:'북을 치지 마시오. 아침이 오면… 그 아이가 정말로 떠난 것이 되잖소.'},
  {bg:'cave',a:[['hero',.5,.9,.42]],f:['motes'],mo:1,t:'그대는 아라의 말을 전했다. 아저씨, 나 아침이 보고 싶어.'},
  {bg:'cave',a:[['Cfall0',.5,.9,.5]],f:['ash','ember'],sm:1,mo:1,w:'새벽지기',t:'…그런 말을, 했습니까.'},
  {pic:'p_dawn',fo:[.5,.4],c:[1.7,1.05,0,0],f:['flash','rays','drumb','warm'],ry:.25,mo:0,cut:1,s:9,t:'북이 울렸다. 하늘의 문이 열리고, 얼어붙은 세상에 첫 아침이 쏟아졌다.'},
  {bg:'morning',a:[['Cch0',.16,.88,.34],['Cch1',.38,.9,.36],['Cch2',.62,.9,.36],['Cch4',.85,.88,.36]],f:['petal','warm','rays'],ry:.24,mo:0,s:6.5,t:'그날부터 사람들은 새벽마다 번갈아 북을 쳤다.'},
  {bg:'cave',a:[['Cfall1',.5,.9,.44]],sil:'#0a061699',f:['ash','smoke'],mo:1,s:6.5,t:'하지만 땅속 깊은 곳에서는, 꽃 한 송이를 쥔 이가 잠들지 못하고 있었다.'}],
 c18:[
  {bg:'star',f:['motes'],s:5,mo:3,h:'이천 년 뒤'},
  {bg:'keep',a:[['Cw0',.5,.9,.5]],f:['ember'],w:'우거왕',t:'한나라 황제가 바다와 땅으로 군사를 보냈다. 무릎 꿇으라는구나.'},
  {bg:'keep',a:[['Cw1',.5,.9,.5]],f:['ember'],w:'성기',t:'북지기여. 성이 어찌 되든, 해오름 북만은 지켜야 하네.'},
  {pic:'p_siege',c:[1.5,1.05,0,0],f:['ash','ember'],mo:1,s:7.5,t:'강에는 배가, 들에는 깃발이 가득했다.'}],
 c19:[
  {bg:'sea',a:[['m76',.5,.88,.46]],f:['fog','smoke'],sil:'#0a061644',t:'먼저 닿은 누선장군의 군대는, 성을 얕보고 달려들다 무너졌다.'},
  {bg:'keep',a:[['Cw1',.34,.9,.44],['hero',.72,.9,.4,'r',1]],f:['ember','warm'],w:'성기',t:'첫 싸움은 이겼네. 허나 저들은 또 올 게야. 끝없이.'}],
 c20:[
  {pic:'p_siege',fo:[.5,.6],c:[1.9,1.5,0,0],f:['ash','bolt'],mo:1,s:7,t:'해가 바뀌도록 성은 버텼다. 적의 장수들은 서로를 탓하며 다투었다.'},
  {bg:'keep',a:[['Cw2',.34,.9,.44],['Cw4',.7,.9,.46,'',1]],f:['smoke'],dimv:.3,mo:1,w:'대신',t:'언제까지 버틸 셈입니까. 밖에서는… 살려 준다 합디다.'}],
 c21:[
  {pic:'p_whisper',fo:[.5,.4],c:[1.2,1.7,0,0],f:['ash'],mo:1,s:7.5,w:'갓 쓴 이',t:'두려우십니까? 그 두려움, 제가 사지요.'},
  {bg:'keep',f:['smoke','ash'],dimv:.5,mo:1,a:[['Cw4',.5,.9,.46,'walk']],t:'하나, 또 하나. 대신들이 밤을 틈타 성을 넘었다.'},
  {bg:'keep',a:[['Cw0',.5,.9,.48]],sil:'#0a061688',f:['ash'],mo:1,s:6.5,t:'우거왕은 적의 칼이 아니라, 믿었던 신하가 보낸 손에 쓰러졌다.'}],
 c22:[
  {bg:'cave',a:[['m77',.5,.9,.48]],f:['ember','ash','quake'],mo:1,sil:'#0a061633',t:'갑옷 속에는 아무도 없었다. 부러진 고리 조각만 떨어져 빛났다.'},
  {bg:'cave',a:[['Cw5',.5,.9,.46]],f:['smoke','ash'],mo:1,w:'갓 쓴 이',t:'북지기로군. 이천 년이 지나도… 그대들은 똑같은 눈을 하고 있어.'},
  {bg:'cave',f:['black'],mo:1,s:4.5,dl:.8,t:'그는 웃는 것도, 우는 것도 아닌 얼굴로 사라졌다.'}],
 c23:[
  {pic:'p_burn',fo:[.5,.55],c:[1.6,1.1,0,0],f:['ember','ash','quake'],mo:1,s:8,t:'성기는 마지막까지 성문을 지켰다. 기원전 백팔 년, 왕검성이 무너졌다.'},
  {bg:'snow',go:1,a:[['Cw3',.3,.9,.38,'walk'],['heroS',.66,.9,.38,'walk']],f:['snowf'],t:'나라는 사라졌다. 그러나 사람은, 걸었다.'},
  {pic:'p_south',fo:[.5,.55],c:[1.5,1.05,0,0],f:['rays','warm','motes'],ry:.25,mo:0,s:9,t:'그들은 해오름 북을 메고 남쪽으로 갔다. 그 길 끝에서, 다섯 나라가 태어난다.'},
  {pic:'p_south',fo:[.5,.4],c:[1.2,1.05,0,0],f:['rays','warm','drumb'],ry:.25,mo:2,s:7,h:'새벽지기<small>함께 걸어 주어 고맙습니다</small>'}],
 after:[
  {bg:'star',f:['motes'],mo:1,s:4.5,h:'<small>다시, 몇백 년 뒤</small>'},
  {pic:'p_hat',fo:[.5,.5],c:[1.6,1.15,0,0],f:['ash'],mo:1,s:8,w:'갓 쓴 이',t:'아라야. 아침은 비싸더구나.'},
  {pic:'p_hat',fo:[.5,.3],c:[1.6,2.2,0,0],stay:1,f:['ash','quake'],mo:1,s:8,w:'갓 쓴 이',t:'하지만 다 사들이면… 언젠가 그 문을 다시 열 수 있겠지.'},
  {bg:'night',f:['black'],mo:1,cut:1,s:7,h:'해오름<br>다섯나라<small>로 이어집니다</small>'}],
 king1:[{bg:'temple',f:['smoke','bolt','quake'],a:[['hero',.5,.9,.42]],s:3.6,t:'하늘의 문으로 오르는 길을, 거대한 그림자가 막아섰다.'}],
 king2:[
  {pic:'p_deep',fo:[.5,.35],c:[2.3,1.05,0,0],f:['ash','ember','quake'],mo:1,s:6.5,w:'새벽지기',t:'…왔구나, 나의 길동무.'},
  {bg:'cave',a:[['Cfall5',.5,.95,.72]],f:['ember','ash','quake','bolt'],mo:1,cut:1,s:5.5,w:'새벽지기',t:'돌아가시오. 이 밤은, 내가 그 아이에게 준 마지막 선물이오.'}],
 king3:[{bg:'cave',a:[['m77',.5,.95,.72]],f:['ember','ash','quake','bolt'],mo:1,s:5.5,t:'빈 갑옷이 일어섰다. 투구 위에서 부러진 고리가 타올랐다.'}],
 rise:[{bg:'temple',a:[['heroU',.5,.86,.42]],f:['rays','motes'],s:4.5,t:'시험의 불이 꺼지고, 하늘에서 한 줄기 빛이 내려왔다.'},{bg:'temple',a:[['hero',.5,.88,.56,'up']],f:['rays','motes','flash','quake'],ry:.45,cut:1,c:[1.12,1,0,0],s:4,t:'그 이름이, 별이 되어 새겨졌다.'}]
};
// 땅에 처음 들어설 때. 단군과 환웅 이야기, 기원전 108년의 일은 전해 오는 기록을 따르고, 나머지는 이 게임의 이야기다
const HIST=[
 [{bg:'morning',y:'기원전 2333년이라 전한다',f:['rays','petal'],ry:.25,t:'하늘의 환웅이 바람과 비와 구름을 거느리고 내려와, 신단수 아래에 첫 터를 잡았다고 한다.'},
  {bg:'village',p:0,h:'아사달',f:['petal','warm'],c:[1,1.12,0,-.03],t:'그 아들 단군왕검이 아사달에 나라를 열었다. 사람들은 그 나라를 조선이라 불렀다.'}],
 [{bg:'forest',f:['motes'],t:'곰 한 마리가 쑥과 마늘을 먹으며 어둠을 견뎌, 사람이 되었다는 옛이야기가 있다.'},
  {bg:'forest',p:1,h:'곰골',f:['motes'],c:[1,1.12,0,-.03],t:'곰을 어머니로 모시는 사람들. 깊은 숲은 느리지만, 잊지 않는다.'}],
 [{bg:'snow',f:['snowf'],t:'함께 굴에 들었던 범은, 어둠을 견디지 못하고 뛰쳐나갔다고 한다.'},
  {bg:'snow',p:2,h:'범골',f:['snowf'],c:[1,1.12,0,-.03],t:'범골 사람들은 그 이야기를 싫어한다. 범은 진 것이 아니라, 하늘을 보러 나간 것이라고 말한다.'}],
 [{bg:'sea',f:['fog'],t:'땅이 끝나는 곳에, 날마다 사라졌다 나타나는 길이 있다.'},
  {bg:'sea',p:3,h:'조개나루',f:['motes'],c:[1,1.12,0,-.03],t:'조개나루. 이곳 조개는 먼 산속에서도 값으로 통한다.'}],
 [{bg:'forge',f:['ember'],t:'돌보다 단단하고 노을보다 붉은 물. 사람들은 그것을 청동이라 불렀다.'},
  {bg:'forge',p:4,h:'검은모루',f:['ember'],c:[1,1.12,0,-.03],t:'비파를 닮은 칼과 해를 닮은 거울이 모두 이 골짜기에서 태어난다.'}],
 [{bg:'mount',f:['fog','motes'],t:'하늘과 땅이 가장 가까운 못. 물 위에 비친 하늘이 더 깊다.'},
  {bg:'mount',p:5,h:'하늘못',f:['rays','motes'],ry:.27,c:[1,1.12,0,-.03],t:'이곳 사람들은 안다. 저 구름 위에, 누군가 여닫는 문이 있다는 것을.'}],
 [{bg:'keep',y:'기원전 109년',f:['ember'],t:'조선은 바다와 대륙을 잇는 큰 나라가 되었다. 한나라 황제는 그것을 두고 보지 않았다.',sp:'기원전 백구 년. 조선은 바다와 대륙을 잇는 큰 나라가 되었다. 한나라 황제는 그것을 두고 보지 않았다.'},
  {bg:'keep',p:6,h:'왕검성',f:['ash'],c:[1,1.12,0,-.03],t:'우거왕의 도읍, 왕검성. 이제 이 성벽이 나라의 마지막 울타리다.'}]];
Object.assign(SET,{star:{sky:['#070a1c','#16204a','#3a3f6a'],ri:['#1c2148','#141838','#0d102a'],gr:['xgrass','#1a2444'],pr:[['tgod',.86,.66,.4],['pmound',.16,.64,.16],['ppagoda',.5,.61,.1]],dark:.2},hut:{sky:['#1c120e','#3a2418','#5c3a24'],ri:['#2e1d14','#26170f','#1c110b'],gr:['xdirt','#7a5a3c'],pr:[['plamp',.16,.7,.24],['plamp',.84,.7,.24],['ppots',.34,.64,.12],['pflag',.66,.62,.2],['ppots',.96,.72,.15]],dark:.1},
 forest:{sky:['#4f7f6a','#bcd8a0','#f0ecc0'],ri:['#7fa07a','#5f8a5c','#456f48'],gr:['xgrass','#6f9a55'],pr:[['bthatch0',.2,.62,.2],['tgod',.84,.64,.42],['tpine0',-.01,.72,.36],['tleaf1',1.02,.76,.32],['ptotem',.56,.61,.17]]},
 keep:{sky:['#3a2a3a','#9a5a48','#e8a868'],ri:['#6a4f50','#54403f','#3f302f'],gr:['xdirt','#9a7a58'],pr:[['bpal6',.5,.63,.34],['pflag',.18,.68,.2],['pflag',.82,.68,.2],['pbeacon',.02,.66,.22],['tpine1',1,.72,.32]]}});
SET.palace=SET.hut;SET.water={...SET.water,pr:[['pstar',.5,.6,.16],['pboat',.24,.72,.2]]};SET.temple={...SET.temple,pr:[['brise',.5,.63,.3],['plamp',.18,.68,.19],['plamp',.82,.68,.19],['ppagoda',.04,.72,.2],['ppagoda',.96,.72,.2]]};
Object.assign(SCLAND,['village','forest','snow','sea','forge','mount','keep']);
SET.river={sky:['#2a4a5c','#8fa6a0','#e8cfa0'],ri:['#6f8a8c','#5a7674','#48625c'],gr:['xgrass','#7f9a5a'],rv:1,pr:[['tpine0',.02,.7,.34],['tpine1',.96,.72,.36],['prock0',.7,.735,.07]]};
SET.gate0={sky:['#1a1636','#6a3a5a','#e08a5a'],ri:['#5a3a5a','#4a304c','#38243c'],gr:['xcobble','#7a5a5a'],pr:[['bgate',.5,.63,.34,0],['pbeacon',.1,.66,.2],['pbeacon',.9,.66,.2],['tpine0',.0,.74,.3]],dark:.08};
HIST.forEach((h,i)=>SCENES['n'+i]=h);
const sceneSeen=k=>S&&(S.seen||(S.seen={}))[k];
// 그 성의 성주 얼굴로 장면을 튼다
function storyScene(i,done){const L=SCENES['c'+i];if(!L)return done();const s=storyAt(i,S.nat);let k='Cch0';playScene(Object.assign(L.map(q=>({...q,fv:q.w==='성주'&&k==='Clord1'?'f':'',v:q.v||(q.w==='성주'?(k==='Clord1'?'여인':'사람'):q.w),a:q.a&&q.a.map(a=>a[0]==='LORD'?[k,...a.slice(1)]:a)}))),i===STORY.length-1?()=>playScene('after',done):done,{id:'c'+i})}
function sceneCheck(){if(!S||!M||paused||CUT||ED)return;if(M.king&&!M.kseen){M.kseen=1;return playScene('king'+M.king,()=>{const k=mobs.find(m=>m.king);if(k)k.nx=now+3})}if(M.k==='town'&&!M.indoor){const ni=CASTLES[M.c].ni;if(!sceneSeen('h'+ni)){S.seen['h'+ni]=1;playScene('n'+ni,()=>save())}}}
/* ---------- 두목 등장 ---------- */
function bossIn(m){m.in=1;if(CUT||BI||!P1||document.hidden)return;const d=document.createElement('div');d.id='bin';d.innerHTML='<div class="cb t"></div><div class="cb b"></div><p><small></small><b></b></p>';d.querySelector('b').textContent=m.n;d.querySelector('small').textContent='Lv.'+m.lv+' '+(M.name||'');document.body.append(d);document.body.classList.add('binon');requestAnimationFrame(()=>d.classList.add('on'));BI={m,t:performance.now(),d};d.onclick=()=>{if(BI&&performance.now()-BI.t>300)BI.t=-1e9};joy.x=joy.y=0;keys={};sfx('boss');drumHit(1.1)}
const bossCam=()=>{if(!BI)return;const t=(performance.now()-BI.t)/1000,k=Math.min(1,t/.45)*Math.min(1,Math.max(0,(2.2-t)/.4)),e=k*k*(3-2*k),m=BI.m;cam.x+=(m.x-VW/2-cam.x)*e;cam.y+=(m.y-VH*.52-cam.y)*e;if(t>.7&&!BI.r){BI.r=1;m.hitT=now;shake=calmFx()?0:.5;gloom()}if(t>.7&&t<1&&!calmFx()){cam.x+=Math.sin(t*90)*3;cam.y+=Math.cos(t*80)*3}};
function bossTick(dt){if(!BI)return false;const t=(performance.now()-BI.t)/1000;now+=dt;if(t>2.2){const b=BI;BI=null;document.body.classList.remove('binon');b.d.classList.remove('on');setTimeout(()=>b.d.remove(),350);if(P1)P1.inv=Math.max(P1.inv||0,now+.8);return false}return true}
/* ---------- 다시 보기 ---------- */
function sceneList(){const L=[['open','오프닝']];for(let i=0;i<Math.min(S?S.main:0,STORY.length);i++)L.push(['c'+i,(i+1)+'장. '+STORY[i].t]);if(S&&S.main>=STORY.length)L.push(['after','다시, 몇백 년 뒤']);if(S&&S.tier)L.push(['rise','승급']);openP('이야기 다시 보기',`<div class="acts">${btn('V','음성 '+(voOn()?'끄기':'켜기'))}</div>${L.map(([k,t])=>`<div class="row"><div><b>${t}</b></div>${btn(k,'보기','sm')}</div>`).join('')}`,el=>clicks(el,a=>{warmVoice();if(a==='V'){voSet(!voOn());return sceneList()}if(a[0]==='c')storyScene(+a.slice(1),()=>{});else playScene(a)}))}

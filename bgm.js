// 해오름 다섯나라 — 음악. 곳마다 정해진 씨앗으로 가락을 짓고 그 자리에서 연주한다
/* ---------- 악기 ---------- */
const STRB=new Map();
// 줄을 뜯는 소리 (가야금, 거문고): 한 번 만든 소리는 다시 쓴다
function strBuf(f,br){const n=Math.round(12*Math.log2(f/55)),k=n+'|'+br;let b=STRB.get(k);if(b&&b.sr===AC.sampleRate)return b;const sr=AC.sampleRate,L=sr*(f<120?2.2:1.7)|0,fr=55*2**(n/12),N=Math.max(2,Math.round(sr/fr)),d=new Float32Array(L),r=rng(n*97+5);let lp=0;for(let i=0;i<N;i++){const x=r()*2-1;lp+=(x-lp)*br;d[i]=lp}const dm=f<120?.9965:.9945;for(let i=N;i<L;i++)d[i]=(d[i-N]*.5+(i-N-1>=0?d[i-N-1]:0)*.5)*dm;let m=0;for(let i=0;i<L;i++)m=Math.max(m,Math.abs(d[i]));for(let i=0;i<L;i++)d[i]=d[i]/m*Math.min(1,(L-i)/(sr*.08));b=AC.createBuffer(1,L,sr);b.getChannelData(0).set(d);b.sr=sr;b.f=sr/N;STRB.set(k,b);if(STRB.size>90)STRB.delete(STRB.keys().next().value);return b}
const env=(t,a,l,v,out)=>{const g=AC.createGain();g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.setValueAtTime(v,Math.max(t+a,t+l*.6));g.gain.linearRampToValueAtTime(0,t+l);g.connect(out);return g};
const bnz=(t,l,v,f,q,out)=>{if(!nb||nb.sampleRate!==AC.sampleRate){nb=AC.createBuffer(1,AC.sampleRate*.4,AC.sampleRate);const d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}const s=AC.createBufferSource(),g=AC.createGain(),b=AC.createBiquadFilter();s.buffer=nb;s.loop=true;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+l);s.connect(b);b.connect(g);g.connect(out);s.start(t);s.stop(t+l)};
const INS={
 gaya(t,f,l,v,o,br=.55){const b=strBuf(f,br),s=AC.createBufferSource(),g=AC.createGain();s.buffer=b;const r=f/b.f;s.playbackRate.setValueAtTime(r,t);if(l>.7){s.playbackRate.setValueAtTime(r,t+.16);for(let i=1;i<5;i++)s.playbackRate.linearRampToValueAtTime(r*(i%2?1.013:.992),t+.16+i*.085)}g.gain.setValueAtTime(v*1.25,t);s.connect(g);g.connect(o);s.start(t)},
 geom(t,f,l,v,o){INS.gaya(t,f,.3,v*1.1,o,.22)},
 shami(t,f,l,v,o){INS.gaya(t,f,.3,v*1.1,o,.95);bnz(t,.03,v*.5,2600,1,o)},
 dae(t,f,l,v,o){const g=env(t,.07,l*1.05,v*.62,o),a=AC.createOscillator(),b=AC.createOscillator(),h=AC.createGain(),w=AC.createOscillator(),wg=AC.createGain();a.type='sine';b.type='triangle';a.frequency.setValueAtTime(f*.975,t);a.frequency.linearRampToValueAtTime(f,t+.09);b.frequency.value=f*2;h.gain.value=.16;w.frequency.value=5.1;wg.gain.setValueAtTime(0,t);wg.gain.linearRampToValueAtTime(f*.012,t+Math.min(.5,l*.6));w.connect(wg);wg.connect(a.frequency);a.connect(g);b.connect(h);h.connect(g);for(const x of[a,b,w]){x.start(t);x.stop(t+l*1.05+.05)}bnz(t,Math.min(.2,l),v*.1,f*2.2,2,o)},
 hae(t,f,l,v,o){const g=env(t,.05,l*1.04,v*.3,o),a=AC.createOscillator(),q=AC.createBiquadFilter(),w=AC.createOscillator(),wg=AC.createGain();a.type='sawtooth';a.frequency.setValueAtTime(f*.94,t);a.frequency.exponentialRampToValueAtTime(f,t+.08);q.type='bandpass';q.frequency.value=Math.min(3200,f*2.6);q.Q.value=.8;w.frequency.value=5.8;wg.gain.setValueAtTime(0,t);wg.gain.linearRampToValueAtTime(f*.016,t+Math.min(.4,l*.5));w.connect(wg);wg.connect(a.frequency);a.connect(q);q.connect(g);a.start(t);w.start(t);a.stop(t+l*1.04+.05);w.stop(t+l*1.04+.05)},
 bell(t,f,l,v,o){for(const[m,k,d]of[[1,.5,2.2],[2.76,.22,1.4],[5.4,.1,.7]]){const a=AC.createOscillator(),g=AC.createGain();a.frequency.value=f*m;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*k,t+.004);g.gain.exponentialRampToValueAtTime(.0006,t+d);a.connect(g);g.connect(o);a.start(t);a.stop(t+d)}},
 pad(t,f,l,v,o){for(const m of[1,1.004,1.5]){const a=AC.createOscillator(),g=AC.createGain(),q=AC.createBiquadFilter();a.type='triangle';a.frequency.value=f*m;q.type='lowpass';q.frequency.value=700;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*(m===1.5?.1:.2),t+l*.35);g.gain.linearRampToValueAtTime(0,t+l*1.15);a.connect(q);q.connect(g);g.connect(o);a.start(t);a.stop(t+l*1.15+.05)}}
};
const DRM={
 b(t,v,o){tone(108,t,.42,v*.95,'sine',46,o);bnz(t,.05,v*.3,320,.8,o)},      // 북
 g(t,v,o){tone(165,t,.26,v*.55,'sine',88,o)},                               // 장구 궁
 d(t,v,o){bnz(t,.07,v*.5,1900,1.4,o);tone(430,t,.05,v*.2,'triangle',300,o)}, // 장구 덕
 s(t,v,o){bnz(t,.05,v*.24,6200,.9,o)},                                      // 방울
 a(t,v,o){for(const m of[1,2.4,3.9])tone(1240*m,t,.5/m,v*.09,'sine',0,o)},  // 모루
 w(t,v,o){tone(860,t,.06,v*.28,'square',820,o)},                            // 목탁
 j(t,v,o){for(const[m,k]of[[1,.4],[1.48,.24],[2.1,.16],[2.9,.08]])tone(104*m,t,3.2,v*k,'sine',101*m,o)} // 징
};
/* ---------- 나라의 빛깔 ---------- */
// sc 음계, r 으뜸음, n 한 마디의 칸, bpm 칸의 빠르기, L 주선율, S 곁가락, dr 장단
const NB=[
 {sc:[0,3,5,7,10],r:146.8,n:8,q:.235,L:'hae',S:'geom',dr:['b..db.d.','b.gdb.db']},          // 고구려: 행진하는 북
 {sc:[0,2,5,7,10],r:164.8,n:12,q:.165,L:'dae',S:'gaya',dr:['b.sg.sb.sgds','b.sgdsb.sg.s']},  // 부여: 말 달리는 여섯 박
 {sc:[0,2,4,7,9],r:196,n:12,q:.215,L:'gaya',S:'dae',dr:['g..d.dg.g.d.','g..d..g.dgd.']},     // 백제: 굿거리
 {sc:[0,2,5,7,9],r:185,n:8,q:.25,L:'gaya',S:'bell',dr:['g..dg.d.','g.d.g.dd']},              // 신라: 종과 가야금
 {sc:[0,2,4,7,9],r:174.6,n:12,q:.18,L:'gaya',S:'gaya',dr:['b.a.d.b.ad..','b.ad.ab.a.d.']},   // 가야: 쇠 두드리는 가락
 {sc:[0,2,4,7,9],r:220,n:8,q:.24,L:'hae',S:'shami',dr:['w.w.wdw.','w..ww.d.']},              // 중국: 목탁과 활줄
 {sc:[0,1,5,7,8],r:196,n:8,q:.3,L:'shami',S:'dae',dr:['b.....d.','b..w..d.']}                // 왜: 성긴 가락
];
const RHY={8:['x...x...','x..xx...','x.x.x...','x..x..x.','x.xxx.x.','x.....x.','....x.x.'],12:['x.....x.....','x..x..x.....','x.x.x.x.....','x.....x.xx..','x..x.xx..x..','x.....x..x..','x.xx..x.....']};
const SONG=new Map();
function compose(key){let G=SONG.get(key);if(G)return G;const ty=key[0],id=+key.slice(1)||0,r=rng(ty.charCodeAt(0)*7919+id*613+29),ni=ty==='t'||ty==='f'?CASTLES[id].ni:ty==='d'?CASTLES[Math.floor(id/6)%CASTLES.length].ni:ty==='b'?id:3,B=NB[ni],P=a=>a[r()*a.length|0];
 let sc=B.sc,root=B.r,n=B.n,q=B.q,L=B.L,S=B.S,dr=P(B.dr),dens=.75,pad=0,dv=.42,lv=.5,oct=0;
 root*=2**(P([-2,-1,0,0,1,2,3])/12);q*=.94+r()*.14;
 if(ty==='t'){if(r()<.35)[L,S]=[S==='geom'?'gaya':S,L];dv=.3;pad=r()<.4?1:0}
 if(ty==='f'){q*=.86;dv=.5;dens=.85;L=P([B.L,B.L,'dae','hae']);S=P(['geom',B.S]);root*=2**(P([0,-2,5])/12)}
 if(ty==='d'){sc=P([[0,1,5,7,10],[0,3,5,6,10],[0,1,5,7,8],[0,2,3,7,8]]);root=P([110,116.5,123.5,130.8,98]);n=P([8,12]);q=P([.34,.38,.42])*(n===12?.72:1);L=P(['bell','dae','geom','hae']);S=P(['bell','geom']);dr=n===8?P(['b.......','b..b....','g.....d.']):P(['b...........','b..b........','g.....d.....']);dens=.42;pad=1;dv=.34;lv=.42}
 if(ty==='b'){sc=[0,1,5,7,10];root=B.r/1.5;n=8;q=.158;L='hae';S='geom';dr=P(['b.bdb.bd','bdb.bdbd','b.dbb.db']);dens=1;pad=1;dv=.72;lv=.55}
 if(ty==='k'){sc=[0,1,3,6,7];root=id===2?69.3:73.4;n=8;q=id===2?.148:.165;L='hae';S='geom';dr='bbdb.bbd';dens=1;pad=1;dv=.9;lv=.6}
 if(ty==='s'){sc=[0,2,5,7,9];root=174.6;n=12;q=.2;L='dae';S='gaya';dr='g..s..g..s..';pad=1;dv=.26}
 if(ty==='r'){sc=[0,3,5,7,10];root=130.8;n=8;q=.19;L='hae';S='geom';dr='b..bb.d.';pad=1;dv=.6}
 if(ty==='c'){const M_=[{sc:[0,2,4,7,9],root:196,n:12,q:.23,L:'dae',S:'gaya',dr:'............',pad:1},{sc:[0,1,5,6,10],root:98,n:8,q:.42,L:'bell',S:'geom',dr:'b.......',pad:1,dens:.35},{sc:[0,2,4,7,9],root:220,n:8,q:.24,L:'hae',S:'gaya',dr:'b...b.d.',pad:1,dens:.85},{sc:[0,3,5,7,10],root:164.8,n:12,q:.26,L:'gaya',S:'dae',dr:'............',pad:1,dens:.55},{sc:[0,2,5,7,9],root:174.6,n:12,q:.2,L:'gaya',S:'dae',dr:'g..d.dg.g.d.',pad:0,dens:.75}][id%5];({sc,root,n,q,L,S,dr,pad}=M_);dens=M_.dens||.6;dv=.34;lv=.5}
 // 가락: 네 마디 물음과 대답을 A A' B A로 엮는다
 const deg=5+(r()*3|0),phrase=(lo,hi,end)=>{const N=[];let p=deg+(r()*5|0)-2;for(let b=0;b<4;b++){if(b&&r()>dens+.25){continue}const pat=P(RHY[n]);for(let i=0;i<n;i++){if(pat[i]!=='x'||i&&r()>dens+.3)continue;p+=P([-2,-1,-1,1,1,2,0,3,-3]);p=Math.max(lo,Math.min(hi,p));let e=i+1;while(e<n&&pat[e]!=='x')e++;N.push([b*n+i,p,e-i])}}const z=N[N.length-1];if(z){z[1]=end;z[2]=Math.max(z[2],n/2)}return N};
 const A=phrase(3,11,5),A2=A.map(x=>[...x]);{const cut=n*3;const t=phrase(3,11,5).filter(x=>x[0]>=cut);for(let i=A2.length-1;i>=0;i--)if(A2[i][0]>=cut)A2.splice(i,1);A2.push(...t)}const C=phrase(5,13,7);
 const mel=[];[A,A2,C,A].forEach((ph,k)=>ph.forEach(([s,p,l])=>mel.push([s+k*4*n,p,l])));
 const sub=[];for(let b=0;b<16;b++){const d=P([0,0,2,3,1]),q_=b%4===3?0:d;sub.push([b*n,q_,n]);if(dens>.5){sub.push([b*n+(n>>1),q_+2,n>>1]);if(r()<.5)sub.push([b*n+n-2,q_+3,2])}}
 G={key,sc,root,n,q,L,S,dr,pad,dv,lv,len:16*n,mel,sub,ty,at:Array.from({length:16*n},()=>[])};mel.forEach(m=>G.at[m[0]%G.len].push(['L',m[1],m[2]]));sub.forEach(m=>G.at[m[0]].push(['S',m[1],m[2]]));SONG.set(key,G);if(SONG.size>40)SONG.delete(SONG.keys().next().value);return G}
const pit=(G,p)=>{const k=G.sc.length;return G.root*2**(Math.floor(p/k)+G.sc[((p%k)+k)%k]/12)};
function playStep(G,s,t,o){const n=G.n,b=s%n,ch=G.dr[b%G.dr.length],lp=Math.floor(s/G.len);const st=s%G.len;for(const[w,p,l]of G.at[st]){const len=l*G.q;if(w==='L'){if(lp%4===3&&st<4*n&&G.ty!=='b')continue;INS[G.L](t+Math.random()*.008,pit(G,p-(G.L==='geom'?5:0)+(G.root<120&&G.L!=='bell'?5:0)),len*(G.L==='dae'||G.L==='hae'?.98:1.2),G.lv,o)}else INS[G.S](t,pit(G,p+(G.S==='bell'?5:G.S==='geom'?-5:0)),len,G.lv*(G.S==='dae'||G.S==='hae'?.3:.46),o)}
 if(G.pad&&b===0&&(st/n)%2===0)INS.pad(t,pit(G,[0,3,1,0][(st/n>>1)%4])/(G.root>150?2:1),n*G.q*2,.8,o);
 if(ch!=='.'&&DRM[ch])DRM[ch](t,G.dv*(b===0?1:.72),o);if(G.ty!=='c'&&st===0&&lp%2===0&&G.ty!=='b')DRM.j(t,.16,o)}
/* ---------- 지금 어디인가 ---------- */
const SCMOOD={night:1,cave:1,market:1,temple:1,palace:3,water:3,river:4,snow:3,sea:3,village:4,gate:4,morning:0,mount:0,forge:2,gate0:2};
let BG={key:'',s:0,t:0,bus:null},forceK=null;
function wantSong(){if(forceK)return forceK;if(typeof CUT!=='undefined'&&CUT){const s=CUT.L[CUT.i];return s?'c'+(s.h&&!s.t?2:s.mo!=null?s.mo:s.pic?1:s.r?(s.dim?1:0):SCMOOD[s.bg]??0):BG.key}if(!S||!M)return'c0';if(M.indoor&&BG.key[0]==='t')return BG.key;const bs=mobs.find(m=>m.boss&&!m.dead&&m.in&&m.ag);if(bs&&bs.king)return'k'+bs.king;if(bs)return'b'+(M.c!=null?CASTLES[M.c].ni:3);if(M.k==='sea')return's0';if(M.k==='trial')return'r0';if(M.k==='dun')return'd'+(M.c*6+(M.d||0));if(M.k==='field')return'f'+M.c;return't'+(M.c||0)}
function song(){}
let hold='';let holdT=0;
function music(){if(!AC||AC.state!=='running'||!mus)return;const T=AC.currentTime;if(!snd.m){if(BG.bus){BG.bus.gain.cancelScheduledValues(T);BG.bus.gain.setTargetAtTime(0,T,.1);BG.bus=null;BG.key=''}return}
 const k=wantSong();if(k!==BG.key){if(k!==hold){hold=k;holdT=T}
  // 장면 사이에서 음악이 덜컥거리지 않게 잠깐 지켜본 뒤 바꾼다
  if(!BG.key||T-holdT>.35){if(BG.bus){const o=BG.bus;o.gain.cancelScheduledValues(T);o.gain.setTargetAtTime(0,T,.35);setTimeout(()=>{try{o.disconnect()}catch(e){}},2600)}const g=AC.createGain();g.gain.setValueAtTime(0,T);g.gain.linearRampToValueAtTime(1,T+1.1);g.connect(mus);BG={key:k,s:0,t:T+.5,bus:g}}}
 if(!BG.bus)return;const G=compose(BG.key);if(BG.t<T)BG.t=T+.06;while(BG.t<T+.45){playStep(G,BG.s,BG.t,BG.bus);BG.t+=G.q;BG.s++}}
// 말하는 동안에는 음악을 낮춘다
const duck=on=>{if(!AC||!mus)return;const T=AC.currentTime;mus.gain.cancelScheduledValues(T);mus.gain.setTargetAtTime(on?.075:.2,T,on?.12:.5)};

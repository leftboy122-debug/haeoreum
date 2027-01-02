// 무대 꾸밈과, 깃발에 따라 바뀌는 것(돌문, 물, 빛기둥, 등불)
import {T,scene,G,box,mat,glow,pool,lamp,lampOn,block,tex,frame} from './core.js?v=a8b826fa';
import {plantPic} from './maps.js?v=a8b826fa';
// [그림, 칸 x, y, 키]
const D={lab:[['lantern',9,3,1.5],['vase',2,3,1.5],['crate',9,8,1],['vase',12,3,1.5],['lantern',18,7,1.5],['info',9,11,1.35],['haetae',19,11,1.5]],
 hall:[['haetae',9,2,1.6],['haetae',12,2,1.6],['info',6,7,1.35],['info',14,15,1.35],['lantern',2,5,1.6],['vase',19,14,1.6],['lantern',23,14,1.6],['incense',31,7,1.4],['screen',31,10,2]],
 yard:[['jangseung',12,19,2.3],['onggi',17,19,1.3],['haetae',11,7,1.5],['haetae',17,7,1.5],['info',16,9,1.35]],
 trail:[['jangseung',9,24,2.4],['onggi',7,23,1.2],['info',16,9,1.35],['jangseung',19,11,2.3]],
 peak:[['incense',7,8,1.5],['incense',15,7,1.5],['info',6,14,1.35],['brazier',15,13,1.3]],
 deep:[['onggi',6,11,1.2],['onggi',17,8,1.2],['brazier',11,7,1.2]],
 river:[['camp',10,17,1.25],['onggi',3,19,1.2],['crate',16,16,1]],
 sunk:[['crate',3,14,1],['crate',26,12,1],['lantern',23,11,1.5]],
 plain:[['info',12,12,1.35],['haetae',11,17,1.5],['haetae',16,17,1.5],['jangseung',19,19,2.3]],
 tomb:[['onggi',11,6,1.2],['onggi',20,14,1.2],['incense',13,10,1.4],['incense',17,12,1.4],['crate',10,13,1]],
 taebaek:[['camp',14,14,1.25],['jangseung',12,11,2.4],['onggi',7,20,1.2],['jangseung',19,8,2.3]],
 bear:[['onggi',10,5,1.2],['brazier',17,12,1.2],['onggi',19,11,1.1]],
 sinsi:[['onggi',11,15,1.3],['onggi',18,19,1.3],['camp',15,20,1.3],['jangseung',11,24,2.5],['jangseung',18,24,2.5],['brazier',13,14,1.3]],
 vault:[['crate',3,5,1],['crate',16,8,1],['crate',8,18,1],['info',23,12,1.35],['haetae',24,5,1.6],['haetae',27,5,1.6],['incense',24,14,1.4]],
 morning:[['haetae',8,8,1.5],['haetae',15,8,1.5],['info',10,6,1.35],['monstera',18,9,1.4],['onggi',19,13,1.2]]};
const FIRE={lantern:['#ffd08a',3.4,.5],brazier:['#ff9040',4,.7],camp:['#ffa050',4.4,.75]};
/* 돌문: 깃발이 서면 땅으로 내려간다 */
const SL={trail:[[17,3.05,3,1.9,'b2_tower']],river:[[22.5,6.1,2.5,2.1,'b3_whale']],plain:[[20.6,9.95,2.4,2.1,'b4_tower']],taebaek:[[15.5,3.1,3,1.8,'b5_lamps']],vault:[[20,9,3,2.2,'b6_door',1]]};
let slabs=[],misc=[],LT=[];
export function dress(m){slabs=[];misc=[];LT=[];const M=G.map.M,mw=G.map.w;
 for(const[a,b,x,y,h,f,ch]of M.swap||[]){const on=()=>G.F(f)||ch&&G.after(ch),S=[a,b].map(n=>{plantPic(n,x+.5,y+.6,h);return G.bill[G.bill.length-1]});misc.push(()=>{const o=!!on();S[0].visible=!o;S[1].visible=o})}
 if(m==='sinsi'&&G.ch===22){plantPic('teatable',16.5,20.2,1.3);block(16,19);plantPic('ribbon',12.5,13.6,3.2);block(12,13);plantPic('ribbon',20.3,15.4,3.2);block(20,15);[['lotus',12.4,11.6,1.3],['canola',13.4,12.2,.9],['lotus',17.6,11.4,1.5],['camellia',19,12,1.5],['canola',18.3,12.6,.9],['lotus',11.2,12.4,1],['canola',16.2,11.7,.8]].forEach(q=>plantPic(...q))}
 if(m==='gaeunpo')misc.push(()=>{const b=G.shipM;if(b&&(G.shipGo||G.after(15))){b.visible=true;b.position.x+=(19.5-b.position.x)*.012;b.position.z+=(6.2-b.position.z)*.012}});
 for(const[x,y,w,h,f]of M.gates||[]){const g=new T.Group(),t=mat('al',{t:'w_altar'}),on=G.F(f);box(g,w,1.5,h*.6,x+w/2,0,y+h/2,t);box(g,w*.7,.2,.05,x+w/2,.8,y+h*.5+h*.33,mat('gp',{t:'x_gold'}));scene.add(g);g.position.y=on?-1.7:0;slabs.push({g,f,h:1.6});if(!on){for(let i=x;i<x+w;i++)for(let j=y;j<y+h;j++)G.map.b[j*mw+i]=1;let o=0;misc.push(()=>{if(!o&&G.F(f)){o=1;for(let i=x;i<x+w;i++)for(let j=y;j<y+h;j++)G.map.b[j*mw+i]=0}})}}
 for(const[x,y,c,r,f,h]of M.lights||[]){const l=lamp(x,h,y,c,r,1,{fl:.2,g:1.6}),s=()=>G.F(f)||M.dark&&G.ch!==M.dark;let on=!!s();lampOn(l,on);misc.push(()=>{if(!!s()!==on){on=!on;lampOn(l,on);for(const b of G.bill)b.lit=0}})}
 if(M.dark&&G.ch!==M.dark){scene.background.set(0x8fb0d0);scene.fog.color.set(0x8fb0d0);G.map.amb={c:0xfff0e0,p:.85};scene.children.forEach(o=>{if(o.isAmbientLight){o.color.set(0xfff0e0);o.intensity=2.1}})}
 if(M.fog){const q=()=>G.F(M.fog)||G.after(15);let n=q()?24:13;scene.fog.near=n;scene.fog.far=q()?46:29;misc.push(()=>{if(q()&&n<24){n+=.07;scene.fog.near=n;scene.fog.far=29+(n-13)*1.5}})}for(const[n,x,y,h]of D[m]||[]){if(G.map.b[y*G.map.w+x])continue;plantPic(n,x+.5,y+.6,h);block(x,y);const f=FIRE[n];if(f)lamp(x+.5,h*.6,y+.6,f[0],f[1],f[2],{soft:1,fl:n==='lantern'?0:.4,g:1.3})}
 for(const[x,y,w,h,f,v]of SL[m]||[]){const g=new T.Group(),t=mat('al',{t:'w_altar'});t.userData.tile=1.5;box(g,v?.34:w,h,v?w:.34,x+(v?0:w/2),0,y+(v?w/2:0),t);scene.add(g);g.position.y=G.F(f)?-h-.1:0;slabs.push({g,f,h})}
 if(m==='river'){const r=G.floor.r;misc.push(()=>{const on=G.F('b3_whale');r.position.y+=((on?-.5:0)-r.position.y)*.03})}
 if(m==='peak'){const c=new T.Mesh(new T.CylinderGeometry(.5,.9,9,18,1,true),new T.MeshBasicMaterial({color:0xffe6a0,transparent:true,opacity:0,side:2,depthWrite:false,blending:T.AdditiveBlending}));c.position.set(11,5.5,7);scene.add(c);const h=new T.Mesh(new T.CircleGeometry(.75,20),new T.MeshBasicMaterial({color:0x05050a,transparent:true}));h.rotation.x=-1.57;h.position.set(13.6,.035,9.6);scene.add(h);misc.push(()=>{const on=G.F('b2_beam')?1:0;c.material.opacity+=(on*.34-c.material.opacity)*.04;h.scale.setScalar(Math.max(.001,h.scale.x+(on-h.scale.x)*.05))})}
 if(m==='taebaek'){const L=[];for(let i=0;i<9;i++){const a=i/9*6.28,x=17+Math.cos(a)*2.15,y=11+Math.sin(a)*1.9;const g=glow(x,.35,y,.8,'#ffb040',0);scene.add(g);const c=box(new T.Group(),.16,.14,.16,x,0,y,mat('lk',{c:0x7a4a2c}));scene.add(c.parent);L.push(g)}misc.push(()=>{const on=G.F('b5_lamps')?.9:.06;L.forEach((g,i)=>g.material.opacity+=(on*(.85+.15*Math.sin(G.now*8+i))-g.material.opacity)*.08)})}
 if(m==='vault'){const g=glow(26,2,9.5,6,'#ffe6a0',0);scene.add(g);misc.push(()=>{const on=G.F('b6_light')?.7+.15*Math.sin(G.now*3):0;g.material.opacity+=(on-g.material.opacity)*.04})}}
export function dressTick(dt){for(const s of slabs){const t=G.F(s.f)?-s.h-.1:0;if(Math.abs(s.g.position.y-t)>.01)s.g.position.y+=Math.sign(t-s.g.position.y)*Math.min(Math.abs(t-s.g.position.y),dt*1.1)}for(const f of misc)f()}

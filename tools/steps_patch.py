# 세 편의 game.js, sprites.js, world.js에 큰 싸움터와 새 이야기 부품이 쓰는 고리를 심는다 (한 번만)
import sys
def ed(p,prs):
    s=open(p).read()
    for a,b in prs:
        assert s.count(a)==1,(p,a[:90],s.count(a)); s=s.replace(a,b)
    open(p,'w').write(s)
def patch(d):
    ed(d+'game.js',[
    ("if(m.st>now)continue;const dx=P1.x-m.x,dy=P1.y-m.y,d=","if(m.st>now)continue;const tg=m.tg&&!(m.tg.hp<=0)?m.tg:P1,dx=tg.x-m.x,dy=tg.y-m.y,d="),
    ("if(!P1.dead&&(m.ag===2?","if(!(tg===P1&&P1.dead)&&(m.ag===2?"),
    ("()=>{if(!m.dead&&Math.hypot(P1.x-m.x,P1.y-m.y)<rg+14)hurtMe(at)}","()=>{if(m.dead)return;if(tg!==P1)return warHit(tg,at);if(Math.hypot(P1.x-m.x,P1.y-m.y)<rg+14)hurtMe(at)}"),
    ("if(Math.hypot(s.x-P1.x,s.y+14-P1.y)<13){hurtMe(s.a);s.l=0}}else for(","if(Math.hypot(s.x-P1.x,s.y+14-P1.y)<13){hurtMe(s.a);s.l=0}else if(WAR)for(const a of WAR.al)if(Math.hypot(s.x-a.x,s.y+14-a.y)<13){warHit(a,s.a);s.l=0;break}}else for("),
    ("if(P1.hp<=0){P1.hp=0;P1.dead=1;","if(P1.hp<=0){P1.hp=0;if(WAR&&M.k==='war')return warFall();P1.dead=1;"),
    ("if(pet)L.push([pet.y,pet]);","if(pet)L.push([pet.y,pet]);warObjs(L,vis);"),
    ("  else if(e.pet){","  else if((e.ally||e.side!=null)&&drawWar(e,X,Y,sh)){}\n  else if(e.pet){"),
    ])
    ed(d+'sprites.js',[("if(M.k==='dun'||M.k==='trial')return true;","if(M.k==='dun'||M.k==='trial'||M.k==='war')return true;")])
    s=open(d+'world.js').read()
    if 'const buildMap=' in s:open(d+'world.js','w').write(s.replace('const buildMap=','let buildMap='))
    up='' if not d else '../'
    h=open(d+'index.html').read();import re
    if 'steps.js' not in h:h=re.sub(r'(<script src="ui\.js[^>]*></script>)',lambda m:m[1]+f'<script src="{up}steps.js"></script><script src="{up}war.js"></script>',h);open(d+'index.html','w').write(h)
    c=open(d+'style.css').read()
    if '#war{' not in c:open(d+'style.css','a').write("#war{position:absolute;left:50%;top:max(64px,calc(env(safe-area-inset-top) + 60px));transform:translateX(-50%);width:min(210px,46vw);text-align:center;color:#fff6de;text-shadow:0 1px 3px #000;pointer-events:none}#war b{display:block;font:20px \"Song Myung\",serif}#war i{display:block;height:11px;border-radius:6px;background:linear-gradient(#8a2f28,#b8473c);border:1.5px solid #e2b45a;overflow:hidden}#war u{display:block;height:100%;background:linear-gradient(#6fb6f0,#2f78c0);transition:width .3s}#war small{font-size:13px}#war.low i{animation:gl .5s infinite alternate}\n")
for d in sys.argv[1:]:patch('' if d=='.' else d+'/');print('심음',d)

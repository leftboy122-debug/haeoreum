# 2탄(새벽지기)의 시트를 묶는다: python3 tools/pack2.py [구간...]  결과는 dawn/img, dawn/atlas2.js
import sys,os,re,json
HERE=os.path.dirname(os.path.abspath(__file__));src=open(HERE+'/pack.py').read();parts=sys.argv[1:];__file__=HERE+'/pack.py';sys.path.insert(0,HERE)
exec(src[:src.index("PART=sys.argv[1]")]);D=ROOT+'/dawn';os.chdir(D+'/art-src');OUT=D+'/img'
grid0=grid
def grid(n,c,r):                                            # 자홍 바탕이 가장자리에 번진 것을 지운다 (보랏빛 불이 있는 시트는 그대로)
    S=grid0(n,c,r)
    return S if n in('k3','m6','ch2') else {k:(spill(v[0],1),*v[1:]) for k,v in S.items()}
def done(tag):
    global AT
    json.dump(AT,open(f'part_{tag}.json','w'));AT={}
def put(dst,key,a,uw=None,uh=None,ppu=3.6,roof=False):
    k=ppu*(uw/a.shape[1] if uw else uh/a.shape[0]);im=small(img(a),k);cx=im.width/2
    if roof:al=a[:int(a.shape[0]*.42),:,3]>120;v=np.where(al.sum(0)>al.shape[0]*.18)[0];cx=(v.min()+v.max())/2*k if len(v) else cx
    dst.append((key,im,cx,im.height,ppu))
def want(t):return t in parts           # 구간을 꼭 적는다. 마지막에 merge
def mid(im):return float(np.median(np.where(np.asarray(im)[...,3]>90)[1]))
if want('build'):
    it=[];B=[('b1',[('thatch0',112),('thatch1',118),('stilt',84),('pal',190),('gate',176),('smith',124)]),('b2',[('herb',112),('cloth',112),('inn',116),('shrine',108),('ride',116),('gem',112)]),('b3',[('tavern',112),('school',112),('fortune',108),('master',116),('rise',112),('hut',104)]),('b4',[('pal6',190),('gate6',182),('two',120),('forge6',118),('house6',110),('store6',104)])]
    for n,L in B:
        S=grid(n,3,2)
        for q,(k,w) in enumerate(L):
            if divmod(q,3) in S:put(it,'b'+k,S[divmod(q,3)][0],uw=w,ppu=3.6 if w<130 else 3.2,roof=k not in('gate',))
    sheet('d_build',it);done('build')
if want('prop'):
    it=[];S=grid('p1',4,3)
    for q,(k,w) in enumerate([('totem',26),('mound',66),('pagoda',34),('lamp',26),('flag',30),('star',58),('well',48),('stall0',72),('stall1',72),('stall2',72),('hay',42),('pots',42)]):put(it,'p'+k,S[divmod(q,4)][0],uw=w)
    S=grid('p2',3,2)
    for q,(k,w) in enumerate([('tgod',150),('pbigmound',152),('pcave',116),('pruin',112),('ptomb',118),('psewer',96)]):put(it,k,S[divmod(q,3)][0],uw=w,ppu=3.3)
    sheet('d_prop',it);done('prop')
if want('room'):
    it=[];S=grid('room',4,4)
    for q,(k,w) in enumerate([('forge',64),('anvil',40),('rack',56),('cloths',56),('drawers',60),('table',54),('shelf',56),('jars',58),('altar',72),('gems',62),('screen',96),('throne',62),('bed',62),('stove',60),('crates',58),('crystalball',48)]):
        if divmod(q,4) in S:put(it,'i'+k,S[divmod(q,4)][0],uw=w)
    sheet('d_room',it,1400);done('room')
if want('gear'):
    it=[];S=grid('gear',6,5)
    for (r,c),(a,*_) in S.items():
        k=f"tw{(0,1,2,5)[c]}_{r}" if c<4 else ('tc' if c==4 else 'tr')+str(r);z=150/max(a.shape[:2]);im=small(img(a),min(1,z));it.append((k,im,im.width/2,im.height,4))
    sheet('d_gear',it,1024);done('gear')
if want('folk'):
    it=[];SZ=[1,.97,.94,.74,1,1.02,1,.7,1.05,.97,.98,1.02];N=0
    for n in('v1','v2','v3'):
        S=grid(n,5,4)
        if not S:continue
        for r in range(4):
            for c in range(5):                            # 못 찾은 칸은 자리로 잘라 온다
                if (r,c) not in S:
                    from cut import load
                    L_=load(find(n));hh,ww=L_.shape[:2];q_=L_[hh*r//4:hh*(r+1)//4,ww*c//5:ww*(c+1)//5];al=q_[...,3]>90;ys=np.where(al.any(1))[0];xs=np.where(al.any(0))[0];S[(r,c)]=(spill(q_[ys[0]:ys[-1]+1,xs[0]:xs[-1]+1],1),)
            k=PH*57*SZ[N]/S[(r,0)][0].shape[0]
            for c,ks in enumerate([['d','d0','d1'],['s'],['s0'],['s1'],['u','u0','u1']]):
                a=S[(r,c)][0];im=small(img(a),k);cx=(feet(a) if c!=2 and c!=3 else torso(a))*k
                for q in ks:it.append((f'v{N}{q}',im,cx,im.height,PH))
            N+=1
    sheet('d_folk',it);done('folk')
if want('shop'):
    it=[];KD='lord smith cloth herb inn ride master rise gem tavern shrine store school fortune sail home'.split()
    for v,n in enumerate(('s1','s2')):
        S=grid(n,4,2);H=np.median([x[0].shape[0] for x in S.values()])
        for (r,c),(a,_) in S.items():
            k=4.2*57/H;im=small(img(a),k)
            for z in(0,1):it.append((f's{KD[v*8+r*4+c]}{z}',im,feet(a)*k,im.height,4.2))
    S=grid('ch',3,2);H=np.median([x[0].shape[0] for x in S.values()])
    for (r,c),(a,_) in S.items():k=4.2*62/H;im=small(img(a),k);it.append((f'slordn{r*3+c}',im,feet(a)*k,im.height,4.2))
    S=grid('ch2',3,2)
    if (0,0) in S:a=S[(0,0)][0];k=4.2*62/a.shape[0];im=small(img(a),k);it.append(('slordn6',im,feet(a)*k,im.height,4.2))
    S=grid('ara',4,2);a=S[(0,0)][0];k=4.2*38/a.shape[0]
    for q,key in((0,'sara0'),):im=small(img(a),k);it.append((key,im,feet(a)*k,im.height,4.2))
    sheet('d_shop',it);done('shop')
if want('cast'):
    it=[]
    def big(k,a,h,p=9):z=h/a.shape[0];im=small(img(a),z) if z<1 else img(a);it.append((k,im,feet(a)*min(z,1),im.height,p))
    S=grid('ch',3,2)
    for (r,c),(a,_) in S.items():big(f'Cch{r*3+c}',a,520)
    S=grid('s2',4,2);big('Cmud',S[(0,2)][0],500)
    S=grid('ch2',3,2)
    for (r,c),(a,_) in S.items():big(f'Cw{r*3+c}',a,520)
    S=grid('ara',4,2);H=S[(0,0)][0].shape[0]
    for (r,c),(a,_) in S.items():big(f'Cara{r*4+c}',a,360*a.shape[0]/H)
    S=grid('t1',4,3)
    for r in range(3):
        for c in range(4):big(f"Ckeep{'dsu'[r]}{c}",S[(r,c)][0],460)
    S=grid('k2',3,2)
    for (r,c),(a,_) in S.items():big(f'Ck{r*3+c}',a,min(520,a.shape[0]))
    sheet('d_cast',it,2048,84);done('cast')
for n in('xwall','xcobble'):
    if find(n) and want('pic'):t=Image.open(find(n)).convert('RGB').resize((512,512),Image.LANCZOS);t.save(f'{OUT}/{n}.webp',quality=82,method=6)
if want('keeper'):
    it=[];S=grid('t1',4,3);H=np.median([S[(1,c)][0].shape[0] for c in range(4)]);k=PH*64/H
    for r in range(3):
        for c in range(4):a=S[(r,c)][0];im=small(img(a),k);it.append((f"K{'dsu'[r]}{c}",im,torso(a)*k,im.height,PH))
    S=grid('k2',3,2);H2=S[(1,0)][0].shape[0]
    for q in(0,1,2):a=S[(0,q)][0];im=small(img(a),PH*64/H2);it.append((f'Ka{q}',im,(torso(a)*.4+feet(a)*.6)*PH*64/H2,im.height,PH))
    sheet('d_keep',it,1400);done('keeper')
if want('boss'):
    n=59
    for b,zs in(('m1',(92,112,100)),('m2',(124,122,118)),('m3',(124,112,122)),('m4',(118,116,122))):
        S=grid(b,4,3);it=[]
        for r in range(3):
            if (r,0) not in S:continue
            k=4*zs[r]/S[(r,0)][0].shape[0]
            for c in range(4):
                if (r,c) not in S:continue
                im=small(img(S[(r,c)][0]),k);it.append((f'm{n+r}_{c}',im,mid(im),im.height,4))
                if c==0:it.append((f'm{n+r}',im,mid(im),im.height,4))
        if it:sheet('d_'+b,it,2048,84)
        n+=3
    for b,i0,zs in(('m5',72,(66,64,84)),('m6',75,(104,100,126))):
        S=grid(b,4,3);it=[]
        for r in range(3):
            if (r,0) not in S:continue
            k=4*zs[r]/S[(r,0)][0].shape[0]
            for c in range(4):
                if (r,c) not in S:continue
                im=small(img(S[(r,c)][0]),k);it.append((f'm{i0+r}_{c}',im,mid(im),im.height,4))
                if c==0:it.append((f'm{i0+r}',im,mid(im),im.height,4))
        if it:sheet('d_'+b,it,2048,84)
    S=grid('k3',3,2)
    if len(S)==6:
        it=[];k=4*126/S[(0,0)][0].shape[0]
        for q,ks in enumerate([['m71'],['m71_0'],['m71_1'],['m71_2'],['m71_3'],['m71_r']]):
            im=small(img(S[divmod(q,3)][0]),k)
            for key in ks:it.append((key,im,mid(im),im.height,4))
        sheet('d_keepb',it);
        it=[]
        for q in range(6):a=S[divmod(q,3)][0];z=min(1,720/S[(0,0)][0].shape[0]);im=small(img(a),z);it.append((f'Cfall{q}',im,feet(a)*z,im.height,9))
        sheet('d_fall',it)
    done('boss')
if want('wild'):                                           # 들짐승과 굴 우두머리 (78~119)
    Z_=[26,28,36,36,38,42,34,34,42,40,36,42, 46,34,40,38,38,44,44,48,48,30,30,46, 38,40,40,42,54,38,54,38,46,42,52,46, 104,92,100,84,106,112]
    for n in range(1,15):
        S=grid(f'n{n}',4,3);it=[]
        for r in range(3):
            if (r,0) not in S:continue
            i0=78+(n-1)*3+r;k=4*Z_[i0-78]/S[(r,0)][0].shape[0]
            for c in range(4):
                if (r,c) not in S:print('빠짐',n,r,c);continue
                im=small(img(S[(r,c)][0]),k);it.append((f'm{i0}_{c}',im,mid(im),im.height,4))
                if c==0:it.append((f'm{i0}',im,mid(im),im.height,4))
        if it:sheet(f'd_n{n}',it,2048 if n>12 else 1400,85)
    done('wild')
if want('ride'):
    PA=ROOT+'/art-src/'
    for v,V in(('m','M'),('d','N')):
        it=[]
        for g in 'mf':
            S=grid(f'ride{g}_{v}',6,3);os.chdir(ROOT+'/art-src');B=grid0('ride'+g,6,3);wb=Image.open(find('ride'+g)).width;os.chdir(D+'/art-src')
            if not S:continue
            W0=wb/Image.open(find(f'ride{g}_{v}')).width
            for j in(0,1,2,5):
                k=3.4*51/np.median([B[(r,j)][0].shape[0] for r in range(3)])
                for r,d in enumerate('dsu'):
                    if (r,j) not in S:print('빠짐',g,v,r,j);continue
                    a=S[(r,j)][0];b=B[(r,j)][0];k1=k*W0;im=small(img(a),k1);cx=feet(a)*k1-(.13*b.shape[0]*k if d=='s' else 0);it.append((f'R{j}{g}{V}{d}',im,cx,im.height-b.shape[0]*k*.31,3.4))
        if it:sheet('ride'+V,it,1400,84);done('ride'+V)
REFC=[('w',0,c)for c in range(4)]+[('k',0,0),('b',0,0),('k',2,0)]+[('w',1,c)for c in range(4)]+[('b',1,0),('b',2,0),('k',1,0)]+[('w',2,c)for c in range(4)]+[('k',1,1),('k',1,2),('k',1,3)]+[('a',r,c)for r in range(3)for c in range(4)]
ZS=json.load(open(ROOT+'/art-src/ref/scale.json'))
for jg in[a+b for a in'0125'for b in'mf']:
    for v,V in(('m','M'),('d','N')):
        t=f'h{jg}{V}'
        if not(want('hero') or t in parts) or not find(f'h{jg}_{v}'):continue
        S=grid(f'h{jg}_{v}',7,5);BA=json.load(open(ROOT+f'/art-src/part_hero{jg[0]}.json'));BI=Image.open(ROOT+f'/img/h{jg}.webp').convert('RGBA');zs=ZS[jg];W0=Image.open(find(f'h{jg}_{v}')).width;it=[];ct=[]
        for i,(T_,r,c)in enumerate(REFC):
            key='dsu'[r]+T_+str(c);q=divmod(i,7)
            if q not in S:print('빠짐',t,key);continue
            _,x,y,w_,h,ax,ay,p=BA[f'h{jg}{key}'];b=np.asarray(BI.crop((x,y,x+w_,y+h))).astype(float);a=S[q][0];k=h/zs[i]*2400/W0;im=small(img(a),k);it.append((t+key,im,feet(a)*k+ax-feet(b),im.height,p))
            ck={'dw1':'d','uw0':'u0','uw1':'u','uw2':'u2','sw0':'s0','sw1':'s1','sw2':'s2','sw3':'s3','sb0':'b'}.get(key)
            if ck:z=262/zs[1]*2400/W0;z=min(1,z);im=small(img(a),z);ct.append((f'C{jg}{V}{ck}',im,(torso(a) if ck[0] in 'us' else feet(a))*z,im.height,5.6))
        sheet(t,it,1400,86);sheet('c'+t[1:],ct,1024,82);done(t)
for n in('title','gate','hill','sick','stop','frost','judge','fall','drum','deep','dawn','hat','siege','whisper','burn','south'):
    if find(n) and (want('pic') or n in parts):t=Image.open(find(n)).convert('RGB');t.thumbnail((1100,1960));t.save(f'{OUT}/{"title" if n=="title" else "p_"+n}.webp',quality=84,method=6)
A={}
import glob
for f in sorted(glob.glob('part_*.json')):A.update(json.load(open(f)))
own=sorted({f[:-5] for f in os.listdir(OUT) if f.endswith('.webp')})
open(D+'/atlas2.js','w').write('// tools/pack2.py가 만든 자리표. 본편 자리표 위에 덮는다\nconst OWN=new Set('+json.dumps(own)+');\nconst D2='+json.dumps(A,separators=(',',':'),ensure_ascii=False)+';\nObject.assign(ART,D2);\nfor(const[a,b]of[["bpal1","bpal"],["bgate5","bgate"],["bplain","bthatch1"],["bstore","bstilt"],["bstoneh","bhut"]])if(ART[b]&&!(a in D2))ART[a]=ART[b];\nfor(const k in ART)if(/^s[a-z]+\\d_1$/.test(k))delete ART[k];\nfor(let i=12;i<24;i++)for(const q of["d","s","u","d0","d1","s0","s1","u0","u1"])if(ART["v"+(i-12)+q])ART["v"+i+q]=ART["v"+(i-12)+q];\n')
print('묶음',len(own),'칸',len(A))

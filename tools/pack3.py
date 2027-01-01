# 3탄(만파식적)의 시트를 묶는다: python3 tools/pack3.py [구간...]  결과는 flute/img, flute/atlas2.js
# 군사와 밤의 무리(f_a*, f_g*, f_m*, f_y*)는 본편 싸움터도 함께 쓴다: 자리표는 army.js
import sys,os,json,glob
HERE=os.path.dirname(os.path.abspath(__file__));src=open(HERE+'/pack.py').read();parts=sys.argv[1:];__file__=HERE+'/pack.py';sys.path.insert(0,HERE)
exec(src[:src.index("PART=sys.argv[1]")]);D=ROOT+'/flute';os.chdir(D+'/art-src');OUT=D+'/img'
grid0=grid
def grid(n,c,r):
    S=grid0(n,c,r)
    return S if n in('z1','y1','y2','y4','y5','g1') else {k:(spill(v[0],1),*v[1:]) for k,v in S.items()}
def done(tag):
    global AT
    json.dump(AT,open(f'part_{tag}.json','w'));AT={}
def want(t):return t in parts or 'all' in parts
def mid(im):return float(np.median(np.where(np.asarray(im)[...,3]>90)[1]))
def need(S,n,c,r):
    for y in range(r):
        for x in range(c):
            if (y,x) not in S:print('빠짐',n,y,x)
def unit(n,out,i0,zs,q=85):
    if not find(n):return
    S=grid(n,4,3);need(S,n,4,3);it=[]
    for r in range(3):
        if (r,0) not in S:continue
        k=4*zs[r]/S[(r,0)][0].shape[0]
        for c in range(4):
            if (r,c) not in S:continue
            im=small(img(S[(r,c)][0]),k);it.append((f'm{i0+r}_{c}',im,mid(im),im.height,4))
            if c==0:it.append((f'm{i0+r}',im,mid(im),im.height,4))
    sheet(out,it,2048 if max(zs)>90 else 1400,q)
if want('army'):
    for n,i0,zs in(('a1',60,(62,60,82)),('a2',63,(62,60,82)),('a3',66,(62,60,86)),('a4',69,(64,60,82)),('a5',72,(60,80,84))):unit(n,'f_'+n,i0,zs)
    done('army')
if want('gen'):
    for n,i0,zs in(('g1',75,(96,96,100)),('g2',78,(100,104,98)),('g3',81,(100,100,108)),('z1',84,(92,138,100))):unit(n,'f_'+('m1' if n=='z1' else n),i0,zs,84)
    # z1의 셋째 줄(군대의 갑옷으로 된 거인)은 빈 갑옷의 장군(99)으로도 쓴다
    done('gen')
if want('night'):
    for n,i0,zs in(('y1',86,(40,58,46)),('y2',89,(56,56,54)),('y3',92,(36,44,36)),('y4',95,(46,44,40)),('y5',98,(104,104,110))):unit(n,'f_'+n,i0,zs)
    done('night')
if want('mate'):
    it=[]
    for n,K,z in(('fh','FH',57),('fd','FD',54),('fs','FS',54)):
        S=grid(n,4,3);need(S,n,4,3);H=np.median([S[(1,c)][0].shape[0] for c in range(4) if (1,c) in S]);k=PH*z/H
        for r in range(3):
            for c in range(4):
                if (r,c) in S:a=S[(r,c)][0];im=small(img(a),k);it.append((f"{K}{'dsu'[r]}{c}",im,torso(a)*k,im.height,PH))
    S=grid('fa',3,2);need(S,'fa',3,2)
    for c,(K,z) in enumerate((('FH',60),('FD',58),('FS',56))):
        k=PH*z/S[(0,c)][0].shape[0] if c!=1 else PH*z/S[(0,c)][0].shape[0]*1.12
        for r in(0,1):a=S[(r,c)][0];im=small(img(a),k);it.append((f'{K}a{r}',im,(torso(a)*.4+feet(a)*.6)*k,im.height,PH))
    sheet('f_mate',it,1400);done('mate')
if want('cast'):
    it=[]
    def big(k,a,h,p=9):z=h/a.shape[0];im=small(img(a),z) if z<1 else img(a);it.append((k,im,feet(a)*min(z,1),im.height,p))
    for n,KS in(('fc','Chan0 Cdaru0 Csol0 Chan1 Cdaru1 Csol1'),('k1','Cseon Cchun Cyeon Cuija Cgye Cmun'),('k2','Cyang Cnam Cwon Ckwan Cgota Cheuk'),('k3','Cgat Cangel Cara Csmith Cgeom Cmin')):
        S=grid(n,3,2);need(S,n,3,2)
        for q,k in enumerate(KS.split()):
            if divmod(q,3) in S:big(k,S[divmod(q,3)][0],{'Cara':360,'Ckwan':470}.get(k,520))
    sheet('f_cast',it,2048,84);done('cast')
if want('prop'):                                           # 윗줄 앞 둘은 3탄 도성(첨성대, 아홉 층 탑), 나머지는 싸움터 소품
    S=grid('b5',3,2);need(S,'b5',3,2);L=[('pstar',62),('ppagodaBig',88),('ptent',96),('psiege',96),('pcata',88),('pwship',170)]
    for tag,sh,a_,b_ in(('city','f_city',0,2),('war','f_war',2,6)):
        it=[]
        for q in range(a_,b_):
            k,w=L[q]
            if divmod(q,3) in S:a=S[divmod(q,3)][0];k_=3.3*w/a.shape[1];im=small(img(a),k_);it.append((k,im,im.width/2,im.height,3.3))
        sheet(sh,it);done(tag)
if want('own'):                                            # 2탄 싸움터의 고조선 군사
    os.chdir(D+'/art-src');SO=OUT;OUT=ROOT+'/dawn/img';unit('u1','d_u1',120,(60,60,78));json.dump(AT,open(ROOT+'/dawn/art-src/part_u1.json','w'));AT={};OUT=SO
if want('pic'):
    for f in sorted(glob.glob('pic_*.webp'))+['title.webp']:
        if not os.path.exists(f):continue
        t=Image.open(f).convert('RGB');t.thumbnail((1100,1960));t.save(f'{OUT}/{"title" if f=="title.webp" else "p_"+f[4:-5]}.webp',quality=82,method=6)
A={};R={}
for f in sorted(glob.glob('part_*.json')):(R if f in('part_army.json','part_gen.json','part_night.json','part_war.json') else A).update(json.load(open(f)))
own=sorted({f[:-5] for f in os.listdir(OUT) if f.endswith('.webp')})
J=lambda o:json.dumps(o,separators=(',',':'),ensure_ascii=False)
open(ROOT+'/army.js','w').write('// tools/pack3.py가 만든 자리표: 세 나라와 당, 왜, 밤의 무리 (그림은 flute/img). 본편과 3탄이 함께 쓴다\nObject.assign(ART,'+J(R)+');\n')
open(D+'/atlas2.js','w').write('// tools/pack3.py가 만든 자리표\nconst OWN=new Set('+J(own)+');\nObject.assign(ART,'+J(A)+');\n')
print('묶음',len(own),'칸',len(A),'군사',len(R))

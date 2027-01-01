# 시트를 잘라 게임용 묶음(webp)과 자리표(atlas.js)를 만든다
import json,os,sys,numpy as np
from PIL import Image
from cut import load,cells
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)));os.chdir(ROOT+'/art-src');OUT=ROOT+'/img';os.makedirs(OUT,exist_ok=True);AT={}
def find(n):
    for e in('png','webp','jpg'):
        if os.path.exists(n+'.'+e):return n+'.'+e
def grid(n,c,r):
    p=find(n)
    if not p:print('없음',n);return {}
    res=cells(load(p),c,r)
    if len(res)!=c*r:print('!!',n,len(res),'/',c*r)
    return res
def img(a):return Image.fromarray(np.clip(a,0,255).astype('uint8'),'RGBA')
def small(im,k):
    # 투명한 곳의 색이 번지지 않게 곱한 알파로 줄인다
    a=np.asarray(im).astype(float);al=a[...,3:]/255;p=np.concatenate([a[...,:3]*al,a[...,3:]],2)
    w,h=max(1,round(im.width*k)),max(1,round(im.height*k));ch=[np.asarray(Image.fromarray(p[...,i].astype('float32')).resize((w,h),Image.LANCZOS)) for i in range(4)]
    A=np.clip(ch[3],0,255);q=np.maximum(A/255,1e-3);return img(np.dstack([ch[0]/q,ch[1]/q,ch[2]/q,A]))
def sheet(name,items,W=2048,q=86):
    # items: [(이름, 그림, 기준x, 기준y, 칸당 픽셀)]
    items=sorted(items,key=lambda t:-t[1].height);x=y=rh=0;pos=[]
    for t in items:
        w,h=t[1].width+4,t[1].height+4
        if x+w>W:x=0;y+=rh;rh=0
        pos.append((x+2,y+2));x+=w;rh=max(rh,h)
    im=Image.new('RGBA',(W,y+rh))
    for t,(px,py) in zip(items,pos):
        im.paste(t[1],(px,py));AT[t[0]]=[name,px,py,t[1].width,t[1].height,round(t[2],1),round(t[3],1),round(t[4],3)]
    im.save(f'{OUT}/{name}.webp',quality=q,method=6);print(name,im.size,len(items),os.path.getsize(f'{OUT}/{name}.webp')//1024,'KB')
def spill(a,who):                                         # 자홍 바탕에서 번진 분홍빛을 지운다
    from scipy import ndimage as nd
    a=a.copy();R,G,B=a[...,0],a[...,1],a[...,2];ed=nd.binary_dilation(a[...,3]<200,iterations=4 if who else 60);m=np.clip(np.minimum(R,B)-G,0,None)*ed
    if who==0:B[:]=np.minimum(B,G*.98);R[:]=np.where(m>12,np.minimum(R,G*1.35),R)
    else:R-=m*.9;B-=m*.9
    return a
def torso(a):                                             # 몸 가운데: 위쪽 절반에서 넓은 줄의 중앙
    al=a[...,3]>90;h=al.shape[0];xs=[]
    for y in range(int(h*.3),int(h*.6)):
        v=np.where(al[y])[0]
        if len(v):xs.append(np.median(v))
    return float(np.median(xs))
def feet(a):                                              # 발 가운데
    al=a[...,3]>90;h=al.shape[0];v=np.where(al[int(h*.9):])[1];return float((v.min()+v.max())/2) if len(v) else a.shape[1]/2
PH=3.5
PART=sys.argv[1]
KD_='lord smith cloth herb inn ride master rise gem tavern shrine store school fortune sail home'.split()
HK={5:.97}
for j in range(6):
    for g in 'mf':
        if PART!='hero' and PART!=f'hero{j}':continue
        w=grid(f'n{j}{g}',4,3);at=grid(f'a{j}{g}',4,3);old=grid(f'w{j}{g}',4,3)
        if not w:continue
        def sc(S,q):return PH*58/(np.median([S[(1,c)][0].shape[0] for c in range(4)])*q)
        it=[]
        for tag,S in(('w',w),('a',at)):
            for r in range(3):
                for c in range(4):
                    if (r,c) not in S:continue
                    k=sc(w,HK.get(j,1)) if tag=='w' else sc(old,.965 if j==5 else 1);a=S[(r,c)][0];im=small(img(a),k);cx=torso(a) if tag=='w' else (torso(a)*.35+feet(a)*.65)
                    it.append((f"h{j}{g}{'dsu'[r]}{tag}{c}",im,cx*k,im.height,PH))
        # 뒷모습의 두 걸음이 같은 팔이면, 팔만 좌우로 뒤집어 반대 걸음을 만든다
        if j<2 and g=='m':
            q={t[0]:n for n,t in enumerate(it)};A0=it[q[f'h{j}muw0']];N=it[q[f'h{j}muw1']];K=0 if j==0 else 0
            H=N[1].height;W=N[1].width+60;ox=W/2
            def on(t,fl=False):
                c=Image.new('RGBA',(W,H+8));c.paste(t[1],(round(ox-t[2]),H+4-t[1].height));return np.asarray(c.transpose(Image.FLIP_LEFT_RIGHT) if fl else c).astype(float)
            a,b=on(N),on(A0,True);yy,xx=np.mgrid[0:H+8,0:W];d=np.abs(xx-ox)/H;m=np.clip((d-(.125 if j==0 else .15))/.02,0,1)*(yy<H*.72)*(yy>H*.33)
            it[q[f'h{j}muw2']]=(f'h{j}muw2',img(a*(1-m[...,None])+b*m[...,None]),ox,H+4,PH)
        B=grid(f'b{j}{g}',4,3)
        if B:                                             # 전투 자세: 얼굴 크기를 재서 키를 맞춘다
            import cv2
            def flat(a):
                a=np.asarray(a).astype('float32');al=a[...,3:]/255;return (a[...,:3]*al+np.array([120,150,100],'float32')*(1-al)).astype('uint8')
            P={t[0]:t for t in it};ks=[];hx={}
            for r in range(3):
                _,wi,wx,wh,_=P[f"h{j}{g}{'dsu'[r]}w1"];F=flat(wi);hh=int(wh*.25);x0=max(0,int(wx-wh*.13));hd=F[int(wh*.02):hh,x0:int(wx+wh*.13)]
                for c in range(4):
                    best=(-1,)
                    raw=B[(r,c)][0];k0=PH*58/B[(1,3)][0].shape[0]
                    for z in np.arange(.8,1.36,.03):
                        f=cv2.copyMakeBorder(flat(small(img(raw),k0*z)),8,8,30,30,cv2.BORDER_CONSTANT,value=(120,150,100));m=cv2.matchTemplate(f[:int(f.shape[0]*.62)],hd,cv2.TM_CCOEFF_NORMED);_,v,_,p=cv2.minMaxLoc(m)
                        if v>best[0]:best=(v,k0*z,(p[0]-30+wx-x0)/(k0*z))
                    ks.append((best[0],best[1]));hx[(r,c)]=best[2]
            ks.sort(reverse=True);k=float(np.median([q[1] for q in ks[:7]]));print('전투',j,g,round(k/(PH*58/B[(1,3)][0].shape[0]),2),[round(q[0],2) for q in ks[:7:3]],[round(q[1]/k,2) for q in ks])
            kw=sc(old,.965 if j==5 else 1)                # 무기를 쥐고 걷기: 앞뒤는 한 장(다리는 코드가 움직인다), 옆은 네 장
            for r,c in[(0,0),(2,0),(1,0),(1,1),(1,2),(1,3)]:
                a=old[(r,c)][0];a=spill(a,1) if (j,g)==(0,'m') else a;im=small(img(a),kw);cx=torso(a);it.append((f"h{j}{g}{'dsu'[r]}k{c}",im,cx*kw,im.height,PH))
            for (r,c),(a,_) in B.items():
                im=small(img(a),k);t=feet(a);h_=hx[(r,c)];w_=.7 if r!=1 else .35
                if abs(h_-t)>a.shape[0]*.3:h_=t
                it.append((f"h{j}{g}{'dsu'[r]}b{c}",im,(h_*w_+t*(1-w_))*k,im.height,PH))
        sheet(f'h{j}{g}',it,1400,88)
if PART=='folk':
    # 마을 사람
    it=[];N=0;SM={2*2+0:.72,3*0+99:1}
    VS={'npc0':[1,.96,.97,.92],'npc1':[1,1.05,.96,.97],'npc2':[.98,.98,1,.97],'npc3':[.7,.66,1.02,.9],'npc4':[1.06,1,.96,.96],'npc5':[1.06,1,.98,.95]}
    FW=grid('walk2',6,4) if find('walk2') else {};FN=[5,6,7,8,9,10,11,14,15,16,20,22]
    for n in range(6):
        S=grid(f'npc{n}',6,2)
        for i in range(4):
            r,c=i//2,(i%2)*3;H=S[(r,c)][0].shape[0];k=PH*57*VS[f'npc{n}'][i]/H
            for d in range(3):
                a=S[(r,c+d)][0];a=spill(a,n*4+i) if n==0 else a;im=small(img(a),k);it.append((f"v{N}{'dsu'[d]}",im,feet(a)*k,im.height,PH))
            N+=1
        W=grid(f'g{n}',6,4)
        for i in range(4):
            base=[S[(i//2,(i%2)*3+d)][0].shape[0]*PH*57*VS[f'npc{n}'][i]/S[(i//2,(i%2)*3)][0].shape[0] for d in range(3)]
            for c in range(6):
                if (i,c) not in W:continue
                a=W[(i,c)][0];d=c//2;k=base[d]/np.median([W[(i,q)][0].shape[0] for q in(d*2,d*2+1) if (i,q) in W]);z=n*4+i
                if d==0 and len(FW)==24 and z in FN and z not in(9,10,11,15,20):
                    q=FN.index(z);rw,cl=q//3,q%3*2;a=FW[(rw,cl+c)][0];k=base[0]/np.median([FW[(rw,cl+e)][0].shape[0] for e in(0,1)])
                im=small(img(a),k);it.append((f"v{n*4+i}{'dsu'[d]}{c%2}",im,(torso(a) if d==1 else (torso(a)+feet(a))/2)*k,im.height,PH))
    sheet('folk',it)
    KD='lord smith cloth herb inn ride master rise gem tavern shrine store school fortune sail home'.split();it=[]
    for v in range(2):
        S=grid(f'shop{v}',8,2);H=np.median([x[0].shape[0] for x in S.values()])
        for (r,c),(a,_) in S.items():
            k=4.2*57/H;im=small(img(a),k);it.append((f's{KD[r*8+c]}{v}',im,feet(a)*k,im.height,4.2))
    for v in range(2):
        S=grid(f'shopb{v}',8,2);B=grid(f'shop{v}',8,2)
        if len(S)!=16:continue
        H=np.median([x[0].shape[0] for x in B.values()]);R=np.median([S[c][0].shape[0]/B[c][0].shape[0] for c in S])
        for (r,c),(a,_) in S.items():
            k=4.2*57/H/R;im=small(img(a),k);it.append((f's{KD[r*8+c]}{v}_1',im,feet(a)*k,im.height,4.2))
    sheet('shop',it)
if PART=='wander':                                         # 나그네(v11)의 뒷모습 걸음
    it=[];S=grid('v11u',4,1);A0=json.load(open('part_folk.json'))['v11u'];k=A0[4]/S[(0,1)][0].shape[0]
    for c,key in((0,'v11u0'),(1,'v11u'),(2,'v11u1')):a=S[(0,c)][0];im=small(img(a),k);it.append((key,im,torso(a)*k,im.height,PH))
    sheet('folk2',it,700)
if PART=='mobs':
    # 몬스터: 번호 차례. 뒤집을 것은 오른쪽을 보게
    BASE={};MV={}
    FLYK={'m5','m7','m17','m19','m27','m35','m44','pet1'}
    def mass(im):return float((np.asarray(im)[...,3]>90).sum())
    def mid(im):
        v=np.where(np.asarray(im)[...,3]>90)[1];return float(np.median(v))
    def cen(im):                                          # 바닥에서 몸 가운데까지
        v=np.where(np.asarray(im)[...,3]>90)[0];return im.height-float(np.median(v))
    for n in range(18):
        S=grid(f'x{n}',4,3)
        if len(S)==12:
            for q in range(3):MV[f'm{n*3+q}']=[S[(q,c)][0] for c in range(4)]
    order=['m54','m55','m56','m57','m58','pet0','pet1','pet2','pet3','pet4','ahen','ahen2','adog','adog2','ahorse','aox']
    for n in range(4):
        S=grid(f'y{n}',4,4)
        if len(S)==16:
            for q in range(4):MV[order[n*4+q]]=[S[(q,c)][0] for c in ([0,1,2,3] if n*4+q<8 else [0,1,2] if n*4+q<12 else [0,1,3])]
    FL={(3,0,2)};it=[];big=[];i=0
    def mob(key,a,size,ppu,dst,flip=False):
        if flip:a=a[:,::-1]
        m=max(a.shape[0],a.shape[1]);k=ppu*size/m;im=small(img(a),k);area=mass(im);dst.append((key,im,mid(im),im.height,ppu));BASE[key]=area
        fr=MV.get(key)
        if fr:                                            # 동작 그림: 넓이가 같도록 크기를 맞춘다
            q=np.sqrt(area/np.median([mass(img(f)) for f in fr]));fly=key in FLYK;hy=cen(im) if fly else 0
            for n,f in enumerate(fr):
                g=small(img(f),q)
                if fly:                                   # 나는 것은 몸 가운데 높이를 맞춘다
                    d=round(hy-cen(g))
                    if d>0:c=Image.new('RGBA',(g.width,g.height+d));c.paste(g,(0,0));g=c
                dst.append((f'{key}_{n}',g,mid(g),g.height,ppu))
    Z=[.6,.7,.7,1,.8,.7,.75,.65,1,.8,.9,.95,1,.9,.95,1.1,.95,.6,1,.6,1.05,1.3,1.1,1,.9,1.2,1.35,1,.8,1.25,1,1.2,1.1,1,1.1,.95,1.15,1,1.35,1.4,1.2,1.25,1.5,1.25,1.3,1.15,1.35,1.6,1.45,1.3,1.45,1.4,1.4,1.35,1.35,1.4,1.5,1.4,1.5]
    for n in range(6):
        S=grid(f'mob{n}',3,3)
        for r in range(3):
            for c in range(3):
                z=Z[i];mob(f'm{i}',S[(r,c)][0],max(40,z*62),5 if i>=45 else 3.6,big if i>=45 else it,(n,r,c) in FL);i+=1
    S=grid('mob6',4,4)
    for n,k in enumerate([54,55,56,57]):mob(f'm{k}',S[(0,n)][0],Z[k]*62,5,big)
    mob('m58',S[(1,0)][0],Z[58]*62,5,big)
    for n,(k,z) in enumerate([('pet0',36),('pet1',30),('pet2',38)]):mob(k,S[(1,n+1)][0],z,4.5,it)
    for n,(k,z) in enumerate([('pet3',38),('pet4',40),('ahen',19),('ahen2',22)]):mob(k,S[(2,n)][0],z,4.5,it)
    for n,(k,z) in enumerate([('adog',33),('adog2',33),('ahorse',62),('aox',60)]):mob(k,S[(3,n)][0],z,4.5 if z<40 else 3.6,it)
    num=lambda t:int(t[0][1:].split('_')[0]) if t[0][0]=='m' else -1
    for n,(lo,hi) in enumerate([(0,9),(9,18),(18,27),(27,36),(36,45)]):sheet(f'mob{n}',[t for t in it if lo<=num(t)<hi])
    sheet('ani',[t for t in it if num(t)<0])
    for n,(lo,hi) in enumerate([(45,48),(48,51),(51,54),(54,59)]):sheet(f'boss{n}',[t for t in big if lo<=num(t)<hi])
if PART=='gods':
    # 사신수: 어두운 바탕을 걷어 낸다
    def god(n,w):
        a=np.asarray(Image.open(find(n)).convert('RGB')).astype(float);bg=np.median(np.concatenate([a[:8].reshape(-1,3),a[-8:].reshape(-1,3)]),0);d=np.sqrt(((a-bg)**2).sum(-1));al=np.clip((d-9)/46,0,1)
        from scipy import ndimage as nd
        solid=nd.binary_fill_holes(nd.binary_closing(al>.55,iterations=5));solid=nd.binary_erosion(solid,iterations=3);al=np.maximum(al,nd.gaussian_filter(solid.astype(float),2.5));H,W=al.shape;yy,xx=np.mgrid[0:H,0:W];e=np.minimum(np.minimum(xx,W-xx)/(W*.04),np.minimum(yy,H-yy)/(H*.04));al*=np.clip(e,0,1)
        im=img(np.dstack([a,al*255]));k=w/im.width;im=small(im,k) if k<1 else im;im.save(f'{OUT}/{n}.webp',quality=86,method=6);AT['g'+n]=[n,0,0,im.width,im.height,im.width/2,im.height/2,3];print(n,im.size,os.path.getsize(f'{OUT}/{n}.webp')//1024,'KB')
    god('dragon',1300);god('tiger',1024);god('bird',1024);god('turtle',1024)
if PART=='scene':
    # 건물과 소품. 지붕의 가운데를 중심으로 삼는다
    def put(dst,key,a,uw=None,uh=None,ppu=3.6,axis='box'):
        k=ppu*(uw/a.shape[1] if uw else uh/a.shape[0]);im=small(img(a),k);cx=im.width/2
        if axis=='roof':
            al=a[:int(a.shape[0]*.42),:,3]>120;v=np.where(al.sum(0)>al.shape[0]*.18)[0];cx=(v.min()+v.max())/2*k if len(v) else cx
        dst.append((key,im,cx,im.height,ppu))
    if find('bld2'):
        it=[];S=grid('bld1',3,3)
        for n,k in enumerate('smith cloth herb inn ride master gem tavern shrine'.split()):put(it,'b'+k,S[divmod(n,3)][0],uw=122,axis='roof')
        S=grid('bld2',3,3)
        for n,k in enumerate('store school fortune rise plain thatch0 thatch1 stoneh hut'.split()):put(it,'b'+k,S[divmod(n,3)][0],uw=116 if n<5 else 106,axis='roof')
        S=grid('bld3',3,3)
        for n,(k,w) in enumerate([('stilt',108),('two',108),('steep',108),('pal',206),('pal1',196),('pal6',176),('gate',162),('gate5',162),('gate6',158)]):put(it,'b'+k,S[divmod(n,3)][0],uw=w,ppu=3.6 if w<120 else 3.2,axis='roof')
        sheet('build',it)
        it=[];S=grid('tree',4,4)
        for n,(k,h) in enumerate([('pine0',88),('pine1',96),('leaf0',78),('leaf1',72),('plum0',74),('plum1',78),('maple0',76),('maple1',76),('snowy0',92),('snowy1',86),('bamboo0',66),('bamboo1',82),('dead0',70),('dead1',66),('god',142),('willow',94)]):put(it,'t'+k,S[divmod(n,4)][0],uh=h,ppu=3.3)
        S=grid('prop1',4,4)
        for n,(k,w) in enumerate([('rock0',34),('rock1',36),('pots',42),('lamp',24),('well',46),('pagoda',40),('stall0',68),('stall1',68),('stall2',68),('totem',30),('flag',30),('hay',40),('fence',52),('dam',54),('boat',78),('foe',78)]):put(it,'p'+k,S[divmod(n,4)][0],uw=w)
        S=grid('prop2',4,4)
        for n,(k,w) in enumerate([('cave',112),('sewer',108),('ruin',112),('tomb',122),('mound',68),('bigmound',152),('star',62),('pagodaBig',92),('beacon',76),('furnace',74),('tower',108),('redgate',90),('garden',124),('jeongja',112),('lotus',40),('wheel',66)]):put(it,'p'+k,S[divmod(n,4)][0],uw=w,ppu=3.2)
        sheet('nature',it)
        it=[];S=grid('prop3',5,5)
        for n,(k,w) in enumerate([('forge',64),('anvil',38),('rack',56),('cloths',58),('drawers',58),('table',50),('shelf',56),('jars',58),('altar',72),('gems',64),('screen',104),('throne',58),('bed',60),('stove',62),('crates',60),('crystalball',50),('chest0',32),('chest1',34),('pillar0',26),('pillar1',24),('cry0',30),('cry1',30),('cry2',30),('down',42),('up',42)]):put(it,'i'+k,S[divmod(n,5)][0],uw=w,ppu=4)
        sheet('indoor',it,1600)
    if find('more'):
        it=[];S=grid('more',3,3)
        for n,(k,w) in enumerate([('bridgeh',150),('bridgev',60),('dock',72),('gar0',62),('gar1',62),('gar2',62),('rice',26),('boatd',62),('mist',46)]):put(it,'p'+k,S[divmod(n,3)][0],uw=w,ppu=3.4)
        sheet('more',it,1100)
if PART=='fx':
    it=[]
    def fit(k,a,w,dst):
        a=a.copy();H,W=a.shape[:2];yy,xx=np.mgrid[0:H,0:W]
        if k=='fmeteor':a[...,3]*=np.clip(np.minimum((W-xx)/(W*.3),yy/(H*.3)),0,1)   # 잘린 가장자리를 흐린다
        if k=='fpillar':a[...,3]*=np.clip(yy/(H*.35),0,1)
        if k in('fthrust','pjarrow','pjspear'):a[...,3]*=np.clip(xx/(W*.2),0,1) if k=='fthrust' else 1
        if k=='fbcharm':e=np.hypot((xx-W/2)/(W/2),(yy-H/2)/(H/2));a[...,3]*=np.clip((1-e)/.3,0,1)
        z=w/max(a.shape[:2]);im=small(img(a),z);dst.append((k,im,im.width/2,im.height,4))
    S=grid('fx1',4,4)
    for n,k in enumerate('slash thrust ring star bfire bice bbolt bdark bcharm bwind bsteel flame meteor shards pillar sigil'.split()):fit('f'+k,S[divmod(n,4)][0],{'sigil':300,'ring':300,'slash':280,'thrust':300}.get(k,230),it)
    S=grid('fx2',4,3)
    for n,k in enumerate('pjarrow pjspear pjwave pjcharm pjice pjmask pjball pjfire pjblue pjdark fclaw pjsmoke'.split()):fit(k,S[divmod(n,4)][0],240 if k=='fclaw' else 170,it)
    sheet('fx',it,1400);it=[];S=grid('flora',4,4)
    for n,k in enumerate('gr0 gr1 gr2 clover fl0 fl1 fl2 fl3 fl4 peb0 peb1 fern leaf mush moss reed'.split()):fit('l'+k,S[divmod(n,4)][0],84,it)
    sheet('flora',it,512)
if PART=='icons':
    if find('gear'):
        it=[]
        def ic(k,a):
            z=104/max(a.shape[:2]);im=small(img(a),z);it.append((k,im,im.width/2,im.height,4))
        A=load(find('gear'));gh,gw=A.shape[0]/7,A.shape[1]/6;S={}
        for q in range(42):
            r_,c_=divmod(q,6);t=A[int(r_*gh):int(r_*gh+gh),int(c_*gw):int(c_*gw+gw)];ys,xs=np.where(t[...,3]>24);S[(r_,c_)]=(t[ys.min():ys.max()+1,xs.min():xs.max()+1],0)
        for (r,c),(a,_) in S.items():ic(f'tw{c}_{r}' if r<5 else ('tp0' if r==5 else 'tp1') if c==5 else ('tc' if r==5 else 'tr')+str(c),a)
        for j in range(6):
            S=grid(f'sk{j}',5,4)
            for (r,c),(a,_) in S.items():ic(f'k{j}_{r*5+c}',a)
        sheet('icons',it,1300)
if PART=='tex':
    # 바닥: 이어 붙여도 티 나지 않게 가장자리를 겹쳐 섞는다
    def tile(a):
        H,W=a.shape[:2];m=int(W*.16);b=a.copy()
        w=np.linspace(0,1,m)[None,:,None];b=a[:,m//2:W-m//2].copy();b[:, :m]=a[:,m//2:m//2+m]*w+a[:,W-m//2-m:W-m//2]*(1-w);b=b[:,:-m]
        w=np.linspace(0,1,m)[:,None,None];c=b[m//2:H-m//2].copy();c[:m]=b[m//2:m//2+m]*w+b[H-m//2-m:H-m//2]*(1-w);return c[:-m]
    for f,ns in(('tex1',['grass','dirt','cobble','water']),('tex2',['slab','rock','wood','wall'])):
        a=np.asarray(Image.open(f+'.jpg').convert('RGB')).astype(float);h=a.shape[0]//2
        for n,k in enumerate(ns):
            y,x=divmod(n,2);t=a[y*h+7:y*h+h-7,x*h+7:x*h+h-7];t=tile(t);lo=np.asarray(Image.fromarray(t.astype('uint8')).resize((3,3),Image.BOX).resize((t.shape[1],t.shape[0]),Image.BICUBIC)).astype(float);t=t-lo+t.mean((0,1))
            Image.fromarray(np.clip(t,0,255).astype('uint8')).resize((320,320),Image.LANCZOS).save(f'{OUT}/x{k}.webp',quality=84)
    t=Image.open('title.jpg').convert('RGB');t.thumbnail((1200,2100));t.save(f'{OUT}/title.webp',quality=84,method=6)
if PART=='cast':                                           # 이야기 장면에 쓰는 큰 인물
    it=[]
    def big(k,a,h,p):
        z=h/a.shape[0];im=small(img(a),z) if z<1 else img(a);dst=(k,im,feet(a)*min(z,1),im.height,p);it.append(dst)
    for v in range(2):
        A,B=grid(f'shop{v}',8,2),grid(f'shopb{v}',8,2)
        for k in(['lord','smith','ride','rise','sail','shrine']):
            n=KD_.index(k);c=divmod(n,8);big(f'C{k}{v}',A[c][0],520,9);big(f'C{k}{v}_1',B[c][0],520*B[c][0].shape[0]/A[c][0].shape[0],9)
    S=grid('x17',4,3);big('Cmer0',S[(2,0)][0],520,9)
    S=grid('kingn',2,2);K0=S[(0,0)][0].shape[0]
    for c in range(4):a=S[divmod(c,2)][0];big(f'Cking{c}',a,760*a.shape[0]/K0,9)
    S=grid('reveal',2,1)
    for c in range(2):big(f'Cold{c}',S[(0,c)][0],620 if c==0 else 480,9)
    sheet('cast',it,2048,84)
    for j in range(6):
        for g in 'mf':
            it.clear();N=grid(f'n{j}{g}',4,3);B=grid(f'b{j}{g}',4,3)
            for k,a in(('d',N[(0,1)]),('u0',N[(2,0)]),('u',N[(2,1)]),('u2',N[(2,2)]),('s0',N[(1,0)]),('s1',N[(1,1)]),('s2',N[(1,2)]),('s3',N[(1,3)]),('b',B[(1,0)])):
                a=a[0];im=img(a);cx=(torso(a) if k[0] in 'us' else feet(a));it.append((f'C{j}{g}{k}',im,cx,im.height,5.6))
            sheet(f'c{j}{g}',it,1024,84)
if PART=='drum':                                           # 북과 북을 찢는 그믐왕, 어둠에 잠긴 세상
    it=[];S=grid('drum',3,3)
    for n,k in enumerate(['Kdrum0','Kdrum1','Kdrum2']+[f'Kfrag{i}' for i in range(5)]+['Kbits']):
        a=S[divmod(n,3)][0];h=560 if n<3 else 330;z=min(1,h/max(a.shape[:2]));im=small(img(a),z);it.append((k,im,im.width/2,im.height,9))
    sheet('drum',it,1700,86);it=[];S=grid('rip',2,2)
    for n in range(4):
        a=S[divmod(n,2)][0];z=min(1,820/a.shape[0]);im=small(img(a),z);it.append((f'KT{n}',im,im.width/2,im.height,9))
    sheet('rip',it,1900,86)
    for n,o in((1,'dark1'),(2,'dark2'),(3,'throne'),(4,'after')):t=Image.open(find('dark1b' if n==1 else o)).convert('RGB');t.thumbnail((1200,2100));t.save(f'{OUT}/{o}.webp',quality=84,method=6);print(n,t.size)
if PART=='ride':                                           # 말과 말 탄 사람. 기준점은 말은 안장, 사람은 엉덩이
    it=[];S=grid('horse',4,3);P=3.4;HT=62
    hs=np.median([S[(0,c)][0].shape[0] for c in range(4)])
    for r,d in enumerate('sdu'):
        for c in range(4):
            a=S[(r,c)][0];k=P*HT/(hs if r==0 else np.median([S[(r,q)][0].shape[0] for q in range(4)]));im=small(img(a),k);it.append((f'H{d}{c}',im,im.width*(.535 if r==0 else torso(a)/a.shape[1]),im.height,P))
    I=grid('horse2',2,1) if find('horse2') else {}
    for c in range(2):
        if (0,c) in I:a=I[(0,c)][0];k=P*HT*1.0/I[(0,0)][0].shape[0];im=small(img(a),k);it.append((f'Hi{c}',im,im.width*.52,im.height,P))
    for g in 'mf':
        S=grid('ride'+g,6,3)
        for j in range(6):
            k=P*51/np.median([S[(r,j)][0].shape[0] for r in range(3)])
            for r,d in enumerate('dsu'):
                a=S[(r,j)][0];im=small(img(a),k);cx=feet(a)-(.13*a.shape[0] if d=='s' else 0);it.append((f'R{j}{g}{d}',im,cx*k,im.height*.69,P))
    sheet('ride',it,2000,86)
if PART[:3]=='fit' and PART!='fitride':                                        # 옷 갈아입은 직업: fit0m 처럼 부른다 (A 초보, D 고급, C 승급)
    REFC=[('w',0,c)for c in range(4)]+[('k',0,0),('b',0,0),('k',2,0)]+[('w',1,c)for c in range(4)]+[('b',1,0),('b',2,0),('k',1,0)]+[('w',2,c)for c in range(4)]+[('k',1,1),('k',1,2),('k',1,3)]+[('a',r,c)for r in range(3)for c in range(4)]
    jg=PART[3:];BA=json.load(open(f'part_hero{jg[0]}.json'));R_=grid(f'ref/o{jg}',7,5) if 0 else None
    BI=Image.open(f'{OUT}/h{jg}.webp').convert('RGBA');zs=json.load(open('ref/scale.json'))[jg]
    for v in 'ADC':
        S=grid(f'o{jg}_{v.lower()}',7,5)
        if not S:continue
        if jg+v=='1fC':S[(2,1)]=S[(2,3)]                  # 이 칸만 망토가 빠졌다
        W0=Image.open(find(f'o{jg}_{v.lower()}')).width;it=[];ct=[]
        for i,(t,r,c)in enumerate(REFC):
            key='dsu'[r]+t+str(c);q=divmod(i,7)
            if q not in S:continue
            _,x,y,w,h,ax,ay,p=BA[f'h{jg}{key}'];b=np.asarray(BI.crop((x,y,x+w,y+h))).astype(float);a=S[q][0];k=h/zs[i]*2400/W0;im=small(img(a),k)
            it.append((f'h{jg}{v}{key}',im,feet(a)*k+ax-feet(b),im.height,p))
            ck={'dw1':'d','uw0':'u0','uw1':'u','uw2':'u2','sw0':'s0','sw1':'s1','sw2':'s2','sw3':'s3','sb0':'b'}.get(key)
            if ck:z=262/zs[i]*2400/W0*(zs[i]/zs[1]);z=min(1,z);im=small(img(a),z);ct.append((f'C{jg}{v}{ck}',im,(torso(a) if ck[0] in 'us' else feet(a))*z,im.height,5.6))
        sheet(f'h{jg}{v}',it,1400,86);sheet(f'c{jg}{v}',ct,1024,82)
if PART=='fitride':
    for v in 'ADC':
        it=[]
        for g in 'mf':
            S=grid(f'ride{g}_{v.lower()}',6,3);B=grid('ride'+g,6,3)
            if not S:continue
            W0=Image.open(find('ride'+g)).width/Image.open(find(f'ride{g}_{v.lower()}')).width
            for j in range(6):
                k=3.4*51/np.median([B[(r,j)][0].shape[0] for r in range(3)])
                for r,d in enumerate('dsu'):
                    a=S[(r,j)][0];b=B[(r,j)][0];k1=k*W0;im=small(img(a),k1);cx=feet(a)*k1-(.13*b.shape[0]*k if d=='s' else 0);it.append((f'R{j}{g}{v}{d}',im,cx,im.height-b.shape[0]*k*.31,3.4))
        if it:sheet('ride'+v,it,2000,84)
if PART=='king':                                           # 싸우는 그믐왕
    it=[];S=grid('kingb',3,2);a0=S[(0,0)][0];k=4*128/a0.shape[0]
    def md(im):v=np.where(np.asarray(im)[...,3]>90)[1];return float(np.median(v))
    for n,(key,c) in enumerate([('m59',0),('m59_0',1),('m59_1',2),('m59_2',3),('m59_3',4),('m59_r',5)]):im=small(img(S[divmod(c,3)][0]),k);it.append((key,im,md(im),im.height,4))
    sheet('boss4',it,2048,86)
if PART=='merge':
    import glob
    for f in sorted(glob.glob('part_*.json')):AT.update(json.load(open(f)))
    j=json.dumps(AT,separators=(',',':'));open(ROOT+'/atlas.js','w').write('// tools/pack.py가 만든 자리표: 이름 → [묶음, x, y, 너비, 높이, 기준x, 기준y, 한 단위의 픽셀]\nconst ART='+j.replace('],"','],\n"')+';\n')
    print('합계',sum(os.path.getsize(f'{OUT}/{f}') for f in os.listdir(OUT))//1024,'KB',len(AT))
else:json.dump(AT,open(f'part_{PART}.json','w'))

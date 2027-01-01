# 천부인 그림 묶기: python3 tools/pack_cb.py (원본은 cheonbu/art-src, 결과는 cheonbu/img)
import sys,os,glob
HERE=os.path.dirname(os.path.abspath(__file__));src=open(HERE+'/pack.py').read();__file__=HERE+'/pack.py';sys.path.insert(0,HERE)
exec(src[:src.index("PART=sys.argv[1]")]);D=ROOT+'/cheonbu';os.chdir(D+'/art-src');OUT=D+'/img/'
def need(S,n,c,r):
    for y in range(r):
        for x in range(c):
            if (y,x) not in S:print('빠짐',n,y,x)
cut=lambda n,c,r:{k:spill(v[0],1) for k,v in grid(n,c,r).items()}
for f in sorted(glob.glob('s_*.webp')):                    # 사람: 5방향 x 4동작, 칸 200 x 250, 발은 칸 바닥
    n=f[:-5];S=cut(n,5,4);need(S,n,5,4);k=238/np.median([S[(0,c)].shape[0] for c in range(5) if (0,c) in S]);im=Image.new('RGBA',(1000,1000))
    for (r,c),a in S.items():
        q=small(img(a),k);cx=torso(a)*k;im.alpha_composite(q,(max(c*200,min(c*200+200-q.width,round(c*200+100-cx))),max(r*250,r*250+248-q.height)))
    im.save(OUT+n+'.webp',quality=90,method=6,exact=True)
if find('p_face'):
    S=cut('p_face',3,2)
    for k,n in zip([(r,c) for r in range(2) for c in range(3)],'haram haram2 guard baek agent dojin'.split()):
        a=img(S[k]);z=440/a.height;small(a,z).save(OUT+f'p_{n}.webp',quality=90,method=6)
if find('i_clue'):
    S=cut('i_clue',4,3)
    for k,n in zip([(r,c) for r in range(3) for c in range(4)],'mirror dagger bell rubbing book cup watch photo phone uv key note'.split()):
        if k not in S:print('빠짐',n);continue
        a=img(S[k]);z=min(1,300/max(a.size));small(a,z).save(OUT+f'i_{n}.webp',quality=90,method=6)
if find('t_tex'):
    I=Image.open(find('t_tex')).convert('RGB');W,H=I.width/4,I.height/3
    for i,n in enumerate('f_wood f_marble w_green w_beige f_grass f_stone f_rock x_wood x_books f_carpet x_metal x_window'.split()):
        x,y=i%4*W,i//4*H;I.crop((round(x+5),round(y+5),round(x+W-5),round(y+H-5))).resize((512,512),Image.LANCZOS).save(OUT+n+'.webp',quality=86,method=6)
for f in sorted(glob.glob('c_*.webp')):t=Image.open(f).convert('RGB');t.thumbnail((1080,1920));t.save(OUT+f,quality=84,method=6)
print(sorted(os.listdir(OUT)))

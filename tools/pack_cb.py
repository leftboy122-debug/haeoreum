# 천부인 그림 묶기: python3 tools/pack_cb.py (원본은 cheonbu/art-src, 결과는 cheonbu/img)
import sys,os,glob
HERE=os.path.dirname(os.path.abspath(__file__));src=open(HERE+'/pack.py').read();__file__=HERE+'/pack.py';sys.path.insert(0,HERE)
exec(src[:src.index("PART=sys.argv[1]")]);D=ROOT+'/cheonbu';os.chdir(D+'/art-src');OUT=D+'/img/'
def need(S,n,c,r):
    for y in range(r):
        for x in range(c):
            if (y,x) not in S:print('빠짐',n,y,x)
cut=lambda n,c,r:{k:spill(v[0],1) for k,v in grid(n,c,r).items()}
only=sys.argv[1:] if len(sys.argv)>1 else []
for f in sorted(glob.glob('s_*.webp')):                    # 사람: 5방향 x 4동작, 칸 200 x 250, 발은 칸 바닥
    n=f[:-5]
    if os.path.exists(OUT+n+'.webp') and os.path.getmtime(OUT+n+'.webp')>os.path.getmtime(f):continue
    S=cut(n,5,4);need(S,n,5,4);k=238/np.median([S[(0,c)].shape[0] for c in range(5) if (0,c) in S]);im=Image.new('RGBA',(1000,1000))
    for (r,c),a in S.items():
        q=small(img(a),k);cx=torso(a)*k;im.alpha_composite(q,(max(c*200,min(c*200+200-q.width,round(c*200+100-cx))),max(r*250,r*250+248-q.height)))
    im.save(OUT+n+'.webp',quality=90,method=6,exact=True)
for sh,N in(('p_face','haram haram2 guard baek agent dojin'),('p_face2','dojin2 baek2 hwan ung seook agent2')):
    if not find(sh):continue
    S=cut(sh,3,2);need(S,sh,3,2)
    for k,n in zip([(r,c) for r in range(2) for c in range(3)],N.split()):
        if k in S:a=img(S[k]);small(a,440/a.height).save(OUT+f'p_{n}.webp',quality=90,method=6)
for sh,N in(('i_clue','mirror dagger bell rubbing book cup watch photo phone uv key note'),('i_clue2','tablet diary bell2 dagger2 whale star jade herb reg pin emblem letters')):
    if not find(sh):continue
    S=cut(sh,4,3);need(S,sh,4,3)
    for k,n in zip([(r,c) for r in range(3) for c in range(4)],N.split()):
        if k in S:a=img(S[k]);small(a,min(1,300/max(a.size))).save(OUT+f'i_{n}.webp',quality=90,method=6)
if find('t_tree') and not os.path.exists(OUT+'n_pine.webp'):
    S=cut('t_tree',4,2);need(S,'t_tree',4,2)
    for k,n in zip([(r,c) for r in range(2) for c in range(4)],'pine zelkova cherry maple sacred boulder reed fir'.split()):
        if k in S:a=img(S[k]);small(a,min(1,(620 if n=='sacred' else 420)/a.height)).save(OUT+f'n_{n}.webp',quality=88,method=6)
for sh,N in(('t_tex','f_wood f_marble w_green w_beige f_grass f_stone f_rock x_wood x_books f_carpet x_metal x_window'),('t_tex2','f_dirt w_cliff w_altar f_cave w_cave f_water f_pebble f_earth w_whale w_star x_thatch f_conc')):
    if not find(sh):continue
    I=Image.open(find(sh)).convert('RGB');W,H=I.width/4,I.height/3
    for i,n in enumerate(N.split()):
        x,y=i%4*W,i//4*H;I.crop((round(x+5),round(y+5),round(x+W-5),round(y+H*(.42 if n=='f_conc' else 1)-5))).resize((512,512),Image.LANCZOS).save(OUT+n+'.webp',quality=86,method=6)
for f in sorted(glob.glob('c*_*.webp')):t=Image.open(f).convert('RGB');t.thumbnail((1080,1920));t.save(OUT+f,quality=84,method=6)
print(sorted(os.listdir(OUT)))

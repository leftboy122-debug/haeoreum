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
    if only and n not in only:continue
    if os.path.exists(OUT+n+'.webp') and os.path.getmtime(OUT+n+'.webp')>os.path.getmtime(f):continue
    S=cut(n,5,4);need(S,n,5,4);k=238/np.median([S[(0,c)].shape[0] for c in range(5) if (0,c) in S]);im=Image.new('RGBA',(1000,1000))
    for (r,c),a in S.items():
        q=small(img(a),k);cx=torso(a)*k;im.alpha_composite(q,(max(c*200,min(c*200+200-q.width,round(c*200+100-cx))),max(r*250,r*250+248-q.height)))
    im.save(OUT+n+'.webp',quality=90,method=6,exact=True)
for sh,N in(('p_face','haram haram2 guard baek agent dojin'),('p_face2','dojin2 baek2 hwan ung seook agent2'),('p_face3','haram3 haram4 haram5 guard3 dojin3 baek3'),('p_face4','al yu heo seo cheo seol'),('p_face5','mago bari cha cha2 king agent3'),('p_face6','jumong suro ala heoy hana cheoyong'),('p_face7','vil fisher father guard4 haram6 dojin4'),('p_face8','mo tal yuri yeon mu dae'),('p_face9','so byeok gu granny nam hana2'),('p_face10','hwany seol4 yu4 mago3 bari3 al3'),('p_face11','emp seven hul ryu bank seven2'),('p_face12','jang sejong anp angy sohy gang'),('p_face13','schall jeongjo sim chang smith kimjh'),('p_face14','sinh halmi myodeok plancy ryuin ma')):
    if not find(sh) or (only and sh not in only):continue
    S=cut(sh,3,2);need(S,sh,3,2)
    for k,n in zip([(r,c) for r in range(2) for c in range(3)],N.split()):
        if k in S:a=img(S[k]);small(a,440/a.height).save(OUT+f'p_{n}.webp',quality=90,method=6)
for sh,N in(('i_clue','mirror dagger bell rubbing book cup watch photo phone uv key note'),('i_rel1','r1 r2 r3 r4 r5 r6 r7 r8 r9 r10 r11 r12'),('i_rel2','r13 r14 r15 r16 r17 r18 r19 r20 r21 r22 r23 r24'),('i_ep1','cradle well comb stone2 willow bow raft grain sail pasai goldbox teatree'),('i_ep2','silk shuttle searock lens cmask mortar scroll dragon goggle skirt stonegf lampshell'),('i_ep3','suns moons chart tusk flw flr flb iron boat9 map9 bell9 hat'),('i_rel4','r25 r26 r27 r28 r29 r30 r31 r32 r33 r34 r35 r36'),('i_rel5','r37 r38 r39 r40 r41 r42 r43 r44 r45 r46 r47 r48'),('i_ep4','hawkf six ruler snake egg2 needle deer blade fish pants coal pond7'),('i_ep5','sunpond seaweed sealetter bkey stupaf seven frost nlamp peakst ladle seedbag silk99'),('i_ep6','flint bloom mtooth wallst jadeb ninework gkey draw fortune frog magnest petalglass'),('i_ep7','plumseal deputation ledger receipt codebook tunnelmap goldbar uvpaper trunk sunmoon brasskey listscroll'),('i_s1','ironball jujeon brokenwheel ilseong royalorder toolroll dreamscroll inkstick brushp peachb redstamp oldphoto'),('i_s2','blackcloth celglobe seeds4 acuneedle babyshoe pulley kletter foldfort mercury medchest redbook starchart'),('i_s3','burner phoenix mudlump beeswax crownfl wanham mapblock mapfold compass carveknife dotruler textbook'),('i_s4','jikji movtype beehive halfbook expoticket libcards gloves paddle blankdisc scratchdisc invitation namebook'),('i_s5','waterkey peachkey starkey moonkey lotuskey roadkey typekey eightkeys oillamp keybox tramcap paperboat'),('i_clue2','tablet diary bell2 dagger2 whale star jade herb reg pin emblem letters')):
    if not find(sh) or (only and sh not in only):continue
    S=cut(sh,4,3);need(S,sh,4,3)
    for k,n in zip([(r,c) for r in range(3) for c in range(4)],N.split()):
        if k in S:
            a=img(S[k])
            if n=='sunmoon':a=a.transpose(Image.FLIP_LEFT_RIGHT)   # 실제 그림은 해가 오른쪽
            small(a,min(1,300/max(a.size))).save(OUT+f'i_{n}.webp',quality=90,method=6)
if find('i_rel3') and (not only or 'i_rel3' in only):              # 고증을 고쳐 다시 그린 두 점
    S=cut('i_rel3',2,1);need(S,'i_rel3',2,1)
    for k,n in zip([(0,0),(0,1)],('r5','r20')):
        if k in S:a=img(S[k]);small(a,min(1,300/max(a.size))).save(OUT+f'i_{n}.webp',quality=90,method=6)
for sh,N in(('t_prop','monstera lantern crate screen haetae incense onggi vase brazier jangseung info camp'),('t_prop2','well willow boat pasa loom lighthouse masks dolh canola camellia lotus teabush'),('t_prop3','target drum handwall coral arch teatable netrack candle firelit firecold dolfall ribbon'),('t_prop4','hawkaltar horse nest sword7 snakestone pond cauldron jadebox gatered fishstone stupa forge'),('t_prop5','mammothx flintfire springs tombdoor childbed silkrack firewood flowerpots pier sixstones granary peakstone'),('t_prop6','ilwol bigsafe telegraph rickshaw goldcrate gaslamp gravest thronest gramo filecab archgate worktable'),('t_prop7','redlib throneb bankb shophouse warehouse steamer crane newsstand press stonelamp palwall waterclock'),('t_prop8','ballclock palanquin armillary raingauge digjar sundial easel mugyerock peachtree inkstone scrollrack pavilion'),('t_prop9','celestial ger oxcart stall medtable telescope geojung brickgate letterchest herbpot floatbridge beacon'),('t_prop10','incburner kiln waxmodel excavpit excavtent stonebox woodblocks carvedesk bigmap prisonjail schooldesk signpost'),('t_prop11','typemold typeset templebell templehall eiffel bookstall readingdesk auctionpod glasscase mosaicdoor theatre expopav')):
    if not find(sh) or (only and sh not in only):continue
    S=cut(sh,4,3);need(S,sh,4,3)
    for k,n in zip([(r,c) for r in range(3) for c in range(4)],N.split()):
        if k in S:a=img(S[k]);small(a,min(1,(300 if sh=='t_prop' else 420)/a.height)).save(OUT+f'n_{n}.webp',quality=88,method=6)
if find('t_tree') and not os.path.exists(OUT+'n_pine.webp'):
    S=cut('t_tree',4,2);need(S,'t_tree',4,2)
    for k,n in zip([(r,c) for r in range(2) for c in range(4)],'pine zelkova cherry maple sacred boulder reed fir'.split()):
        if k in S:a=img(S[k]);small(a,min(1,(620 if n=='sacred' else 420)/a.height)).save(OUT+f'n_{n}.webp',quality=88,method=6)
for sh,N in(('t_tex','f_wood f_marble w_green w_beige f_grass f_stone f_rock x_wood x_books f_carpet x_metal x_window'),('t_tex3','x_lacq x_danc x_tile x_gold x_top f_moss x_basalt x_velvet f_mat f_snow f_blue x_pearl'),('t_tex4','f_sand f_tea f_basalt f_deck w_goguryeo w_plaster f_seabed f_spirit f_petal w_brick w_sky f_marb2'),('t_tex5','f_cobble w_redbrick w_palace w_bank f_herring f_palstone w_damask f_harbor w_tunnel f_tunnel w_drawers f_redcarpet'),('t_tex6','w_work w_qing w_library w_velvet f_checker f_paris f_shaving f_baekje f_steppe w_lattice w_fort f_lacq'),('t_tex2','f_dirt w_cliff w_altar f_cave w_cave f_water f_pebble f_earth w_whale w_star x_thatch f_conc')):
    if not find(sh) or (only and sh not in only):continue
    I=Image.open(find(sh)).convert('RGB');W,H=I.width/4,I.height/3
    for i,n in enumerate(N.split()):
        x,y=i%4*W,i//4*H;I.crop((round(x+5),round(y+5),round(x+W-5),round(y+H*(.42 if n=='f_conc' else 1)-5))).resize((512,512),Image.LANCZOS).save(OUT+n+'.webp',quality=86,method=6)
for n in 'digjar waterclock pavilion armillary scrollrack templebell ribbon letterchest beacon templehall stonebox typeset glasscase mosaicdoor'.split():   # 단서 그림으로도 쓰는 소품
    if os.path.exists(OUT+f'n_{n}.webp'):a=Image.open(OUT+f'n_{n}.webp');a.thumbnail((300,300));a.save(OUT+f'i_{n}9.webp',quality=90,method=6)
for f in sorted(glob.glob('c*_*.webp')+glob.glob('e[0-9]_*.webp')+glob.glob('x[0-9][0-9].webp')+glob.glob('x[0-9][0-9][0-9].webp')):
    if os.path.exists(OUT+f) and os.path.getmtime(OUT+f)>os.path.getmtime(f):continue
    t=Image.open(f).convert('RGB');t.thumbnail((1080,1920));t.save(OUT+f,quality=84,method=6)
print(sorted(os.listdir(OUT)))

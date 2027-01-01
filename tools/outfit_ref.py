# 옷 갈아입히기용 견본: 한 직업의 모든 동작을 7 x 5 한 장에 모은다
import sys,os
REF=os.path.abspath('art-src/ref');os.makedirs(REF,exist_ok=True)
src=open('tools/pack.py').read();a=sys.argv;sys.argv=['x','none'];exec(src[:src.index("PART=sys.argv[1]")]);sys.argv=a
CELLS=[('n',0,c)for c in range(4)]+[('k',0,0),('b',0,0),('k',2,0)]+[('n',1,c)for c in range(4)]+[('b',1,0),('b',2,0),('k',1,0)]+[('n',2,c)for c in range(4)]+[('k',1,1),('k',1,2),('k',1,3)]+[('a',r,c)for r in range(3)for c in range(4)]
if __name__=='__main__':
    import json;ZZ={}
    for j in range(6):
        for g in'mf':
            S={'n':grid(f'n{j}{g}',4,3),'a':grid(f'a{j}{g}',4,3),'b':grid(f'b{j}{g}',4,3),'k':grid(f'w{j}{g}',4,3)}
            W,H=2400,1792;cw,ch=W/7,H/5;out=Image.new('RGBA',(W,H),(128,140,128,255))
            for i,(t,r,c)in enumerate(CELLS):
                im=img(S[t][(r,c)][0]);z=min(1.12,(cw-16)/im.width,(ch-16)/im.height);im=im.resize((round(im.width*z),round(im.height*z)),Image.LANCZOS)
                ZZ.setdefault(f'{j}{g}',[]).append(im.height);out.alpha_composite(im,(round((i%7+.5)*cw-im.width/2),round((i//7+1)*ch-10-im.height)))
            out.convert('RGB').save(f'{REF}/o{j}{g}.jpg',quality=93);print(j,g)
    json.dump(ZZ,open(f'{REF}/scale.json','w'))

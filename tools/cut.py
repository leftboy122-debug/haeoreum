# 시트 한 장을 칸별로 잘라 투명 배경 그림으로 만든다
import sys,numpy as np
from PIL import Image
from scipy import ndimage as nd
def load(path):
    im=Image.open(path);a=np.asarray(im.convert('RGBA')).astype(float)
    if im.mode=='RGBA' and (a[...,3]<20).mean()>.15: return a
    r,g,b=a[...,0],a[...,1],a[...,2]                      # 자홍 배경 걷어내기
    k=np.clip((np.minimum(r,b)-g)/255,0,1)                # 자홍 정도
    bg=np.median(np.concatenate([a[:6].reshape(-1,4),a[-6:].reshape(-1,4)]),0)
    d=np.sqrt(((a[...,:3]-bg[:3])**2).sum(-1))
    al=np.clip((d-60)/110,0,1);spill=(1-al)
    m=np.minimum(r,b);lim=g+(m-g)*np.clip((d-60)/260,0,1)
    edge=al<.98
    a[...,0]=np.where(edge&(m>g),np.minimum(r,lim+(r-m)),r);a[...,2]=np.where(edge&(m>g),np.minimum(b,lim+(b-m)),b)
    a[...,3]=al*255;return a
def cells(a,cols,rows):
    H,W=a.shape[:2];al=a[...,3]>40;lab,n=nd.label(nd.binary_dilation(al,iterations=2))
    if n==0:return []
    size=nd.sum(al,lab,range(1,n+1));big=[i+1 for i in range(n) if size[i]>W*H*.0025]
    com=nd.center_of_mass(al,lab,big);sl=nd.find_objects(lab)
    out={}
    for i,(cy,cx) in zip(big,com):
        c=min(cols-1,int(cx/W*cols));r=min(rows-1,int(cy/H*rows));out.setdefault((r,c),[]).append(i)
    res={}
    small=[i+1 for i in range(n) if (i+1) not in big and size[i]>12]
    cs=nd.center_of_mass(al,lab,small) if small else []
    for i,(cy,cx) in zip(small,cs):                       # 작은 조각은 가장 가까운 큰 덩어리에 붙인다
        best=min(out,key=lambda k:min(abs(cx-np.clip(cx,sl[j-1][1].start,sl[j-1][1].stop))+abs(cy-np.clip(cy,sl[j-1][0].start,sl[j-1][0].stop)) for j in out[k]))
        out[best].append(i)
    for k,ids in out.items():
        y0=min(sl[i-1][0].start for i in ids);y1=max(sl[i-1][0].stop for i in ids);x0=min(sl[i-1][1].start for i in ids);x1=max(sl[i-1][1].stop for i in ids)
        m=np.isin(lab[y0:y1,x0:x1],ids);ys,xs=np.where(m&al[y0:y1,x0:x1]);b=a[y0:y1,x0:x1].copy();b[...,3]*=m
        res[k]=(b[ys.min():ys.max()+1,xs.min():xs.max()+1],(x0+xs.min(),y0+ys.min(),x0+xs.max()+1,y0+ys.max()+1))
    return res
if __name__=='__main__':
    p,c,r=sys.argv[1],int(sys.argv[2]),int(sys.argv[3]);res=cells(load(p),c,r);print(p,len(res),'/',c*r,[k for k in [(j,i) for j in range(r) for i in range(c)] if k not in res],[ (k,v[0].shape[:2]) for k,v in sorted(res.items())][:12])

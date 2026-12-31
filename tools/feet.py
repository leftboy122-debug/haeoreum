# 다리가 시작되는 높이를 재기 위한 확대 그림: 5% 눈금
import json,sys,os
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from PIL import Image,ImageDraw as D
t=open('atlas.js').read();A=json.loads(t[t.index('{'):t.rindex('}')+1])
K=sys.argv[1].split(',');W=int(sys.argv[2]);s=Image.new('RGB',(W*200,((len(K)+W-1)//W)*250),(120,150,100));d=D.Draw(s);I={}
for q,k in enumerate(K):
  n,x,y,w,h,ax,ay,p=A[k];im=I.setdefault(n,Image.open(f'img/{n}.webp').convert('RGBA'));z=600/h;i=im.crop((x,y,x+w,y+h)).resize((int(w*z),600))
  X=q%W*200+100;Y=q//W*250;i=i.crop((int(ax*z)-98,360,int(ax*z)+98,600));s.paste(i,(X-98,Y+5),i);d.line((X,Y,X,Y+245),fill=(255,0,0))
  for r in range(60,100,5):d.line((X-98,Y+5+r*6-360,X-86,Y+5+r*6-360),fill=(255,255,0));d.text((X-84,Y+r*6-360),str(r),fill=(255,255,0))
  d.text((X-90,Y+232),k,fill=(255,255,255))
s.save('chk.png')

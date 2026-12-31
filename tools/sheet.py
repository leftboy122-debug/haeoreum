import sys,os,glob
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))+'/art-src')
from PIL import Image
c,w,h=int(sys.argv[1]),int(sys.argv[2]),int(sys.argv[3]);N=sys.argv[4:]
s=Image.new('RGB',(c*w,((len(N)+c-1)//c)*h),(120,150,100))
for k,n in enumerate(N):
  i=Image.open(glob.glob(n+'.*')[0]).convert('RGBA');i.thumbnail((w,h));s.paste(i,(k%c*w,k//c*h),i)
s.save('../chk.png')

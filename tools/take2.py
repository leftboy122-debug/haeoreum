# GPT가 그린 그림을 가져와 부분마다 동시에 묶는다
import glob,os,subprocess
from PIL import Image
os.chdir(os.path.dirname(os.path.abspath(__file__))+'/..');P={'b':'build','p':'prop','v':'folk','s':'shop cast','c':'shop cast','a':'shop cast','k':'keeper boss cast','m':'boss'};T=set()
for f in glob.glob('/tmp/claude-0/s/853731810109/scratchpad/cx/w/out/*.png'):
    n=os.path.basename(f)[:-4];d='dawn/art-src/'+n
    if os.path.exists(d+'.png') or os.path.exists(d+'.webp'):continue
    Image.open(f).convert('RGB').save(d+'.png')
    if n in('title','gate','hill','sick','stop','frost','judge','fall','drum','deep','dawn','hat','siege','whisper','burn','south','xwall'):T.add('pic')
    elif n[0]=='h' and n[1].isdigit():T.add('h'+n[1:3]+{'m':'M','d':'N'}[n[-1]])
    else:T.update(P[n[0]].split())
print('묶을 것',sorted(T));R=[(t,subprocess.Popen(['python3','tools/pack2.py',t],stdout=subprocess.PIPE,stderr=subprocess.STDOUT,text=True)) for t in sorted(T)]
for t,p in R:
    o=p.communicate()[0];[print(t,l) for l in o.splitlines() if ('!!' in l and '33 / 35' not in l) or 'Error' in l or '빠짐' in l]
print(subprocess.run(['python3','tools/pack2.py','merge'],capture_output=True,text=True).stdout.splitlines()[-1])

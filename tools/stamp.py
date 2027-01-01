# 파일 주소 뒤에 판 번호를 붙인다. 올리기 전에 돌리면 옛 파일과 새 파일이 섞이지 않는다
import re,os,hashlib,subprocess
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
F=sorted(f for f in subprocess.run(['git','ls-files','-co','--exclude-standard'],capture_output=True,text=True).stdout.split('\n') if re.match(r'^([a-z]+\.(js|css)|img/.*|voice/.*)$',f) and os.path.exists(f))
h=hashlib.sha1()
for f in F:h.update(f.encode());h.update(open(f,'rb').read())
v=h.hexdigest()[:8];s=open('index.html').read()
s=re.sub(r'(src|href)="((?:voice/)?[a-z]+\.(?:js|css))(?:\?v=\w+)?"',lambda m:f'{m[1]}="{m[2]}?v={v}"',s)
s=re.sub(r'href="img/title\.webp(?:\?v=\w+)?"',f'href="img/title.webp?v={v}"',s)
s=re.sub(r"<script>window\.VER='[^']*'</script>",'',s);s=s.replace('<script src="data.js',f"<script>window.VER='?v={v}'</script><script src=\"data.js",1)
open('index.html','w').write(s);print('판',v,len(F),'파일')

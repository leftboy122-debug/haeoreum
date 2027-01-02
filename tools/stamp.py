# 파일 주소 뒤에 판 번호를 붙인다. 올리기 전에 돌리면 옛 파일과 새 파일이 섞이지 않는다 (본편과 2탄 모두)
import re,os,hashlib,subprocess
os.chdir(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
A=[f for f in subprocess.run(['git','ls-files','-co','--exclude-standard'],capture_output=True,text=True).stdout.split('\n') if os.path.exists(f)]
def stamp(page,F):
    h=hashlib.sha1()
    for f in sorted(F):h.update(f.encode());h.update(open(f,'rb').read())
    v=h.hexdigest()[:8];s=open(page).read()
    s=re.sub(r'(src|href)="((?:\.\./)?(?:voice/)?[a-z]+\d?\.(?:js|css))(?:\?v=\w+)?"',lambda m:f'{m[1]}="{m[2]}?v={v}"',s)
    s=re.sub(r'href="img/title\.webp(?:\?v=\w+)?"',f'href="img/title.webp?v={v}"',s)
    s=re.sub(r"<script>window\.VER='[^']*'</script>",'',s);s=s.replace('<script src="data.js',f"<script>window.VER='?v={v}'</script><script src=\"data.js",1)
    open(page,'w').write(s);print(page,'판',v,len(F),'파일')
M=[f for f in A if re.match(r'^([a-z]+\.(js|css)|img/.*|voice/.*|flute/img/f_.*)$',f)]
stamp('index.html',M)
for d in('dawn','flute'):
    if os.path.exists(d+'/index.html'):stamp(d+'/index.html',[f for f in A if re.match(rf'^({d}/([a-z]+\d?\.(js|css)|img/.*|voice/.*)|img/.*|(steps|war|army|acts|worldmap)\.js)$',f)])
# 천부인은 모듈이라 불러오는 주소와 그림 주소(VER)에 함께 붙인다
if os.path.exists('cheonbu/index.html'):
    F=[f for f in A if re.match(r'^cheonbu/([a-z]+\d?\.(js|css)|img/.*|voice/.*|lib/.*)$',f)];h=hashlib.sha1()
    for f in sorted(F):
        b=open(f,'rb').read()
        if f.endswith('.js'):b=re.sub(rb'\?v=\w+',b'',b)
        h.update(f.encode());h.update(b)
    v=h.hexdigest()[:8]
    for f in F:
        if re.match(r'^cheonbu/[a-z]+\d?\.js$',f):t=open(f).read();open(f,'w').write(re.sub(r"(from|import) '(\./(?!lib)[a-z]+\d?\.js)(?:\?v=\w+)?'",lambda m:f"{m[1]} '{m[2]}?v={v}'",t))
    p='cheonbu/index.html';t=open(p).read();t=re.sub(r'(src|href)="(game\.js|style\.css|voice/list\.js)(?:\?v=\w+)?"',lambda m:f'{m[1]}="{m[2]}?v={v}"',t);t=re.sub(r"<script>window\.VER='[^']*'</script>",'',t).replace('<script src="voice/list.js',f"<script>window.VER='?v={v}'</script><script src=\"voice/list.js",1);open(p,'w').write(t);print(p,'판',v,len(F),'파일')
    # 황제의 서고는 천부인 폴더를 밑동으로 삼는 쪽이라 같은 판 번호를 쓴다
    p='seogo/index.html'
    if os.path.exists(p):t=open(p).read();t=re.sub(r'(game\.js|style\.css|voice/list\.js)(?:\?v=\w+)?"',rf'\1?v={v}"',t);t=re.sub(r"VER='[^']*'",f"VER='?v={v}'",t);open(p,'w').write(t);print(p,'판',v)

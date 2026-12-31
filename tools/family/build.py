#!/usr/bin/env python3
"""조각 파일들을 합쳐 index.html(배포본)을 만든다.
index.html을 조각 말고 직접 고쳐 둔 흔적이 있으면 멈춘다(덮어쓰기 사고 방지)."""
import re,os,sys,hashlib,colorsys
ROOT=os.path.dirname(os.path.abspath(__file__));REPO=os.path.abspath(os.path.join(ROOT,'..','..'))
# ---- 베이지 테마(패드·컴퓨터 기본, 폰은 html.th-be): 옛 연보라 배경·테두리를 분홍으로. 규칙 바로 뒤에 짝 규칙을 붙여 우선순위가 그대로 유지된다 ----
SKIP=re.compile(r'monthCalendar|cal-cell|tkc|det-dot|tile|cv-|dy-|stk|sp-|frp-col|th-lav|body\.p[acv]|::-webkit|db-pin')
def _split(sel):
    out=[];d=0;cur=''
    for ch in sel:
        if ch in '([':d+=1
        elif ch in ')]':d-=1
        if ch==',' and d==0:out.append(cur);cur=''
        else:cur+=ch
    return out+[cur]
def _pink(c,ink):
    r,g,b=[v/255 for v in c];h,l,s=colorsys.rgb_to_hls(r,g,b);h*=360
    if not 232<=h<=308 or max(c)-min(c)<5:return None
    if ink:
        if l>.78:return None
        r,g,b=colorsys.hls_to_rgb(337/360,l,s*.5)
    else:
        if l<.62:return None
        r,g,b=colorsys.hls_to_rgb(343/360,min(.985,l+.006),min(.82,s*.95))
    return tuple(round(v*255) for v in (r,g,b))
def _val(v,ink):
    hit=[0]
    def hx(m):
        t=m.group(1)
        if len(t)==3:t=''.join(c*2 for c in t)
        p=_pink(tuple(int(t[i:i+2],16) for i in (0,2,4)),ink)
        if not p:return m.group(0)
        hit[0]=1;return '#%02x%02x%02x'%p
    def rg(m):
        p=_pink(tuple(int(float(x)) for x in m.group(2,3,4)),ink)
        if not p and not ink and m.group(5):# 그림자처럼 진한 보라의 옅은 비침
            c=tuple(int(float(x)) for x in m.group(2,3,4));h=colorsys.rgb_to_hls(*[x/255 for x in c])[0]*360
            if 232<=h<=308 and max(c)-min(c)>=12:p=(180,120,140) if float(m.group(5).strip(' ,'))<=.28 else (92,76,84)
        if not p:return m.group(0)
        hit[0]=1;return m.group(1)+'(%d,%d,%d'%p+(m.group(5) or '')+')'
    n=re.sub(r'#([0-9a-fA-F]{6}|[0-9a-fA-F]{3})(?![0-9a-zA-Z_-])',hx,v)
    n=re.sub(r'(rgba?)\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(\s*,\s*[\d.]+)?\s*\)',rg,n)
    return n if hit[0] else None
def _rule(m):
    sel,body=m.group(1),m.group(2);clean=re.sub(r'/\*.*?\*/','',sel,flags=re.S).strip()
    if not clean or clean[0]=='@' or re.match(r'(from|to|[\d.]+%)',clean) or 'svg' in clean:return m.group(0)
    decl=[];bg=False
    for d in re.split(r';(?![^(]*\))',body):
        if ':' not in d:continue
        p,v=d.split(':',1);p=p.strip().lower()
        if p.startswith(('background','border','box-shadow','outline')) and 'text' not in v:
            n=_val(v,False)
            if n:decl.append(p+':'+n.strip());bg=bg or p.startswith('background')
    if not decl:return m.group(0)
    if bg:
        for d in re.split(r';(?![^(]*\))',body):
            if ':' in d and d.split(':',1)[0].strip().lower()=='color':
                n=_val(d.split(':',1)[1],True)
                if n:decl.append('color:'+n.strip())
    sels=[]
    for x in _split(clean):
        x=x.strip()
        if not x or SKIP.search(x) or re.match(r'(html|:root)',x):continue
        if re.match(r'body(?![\w-])',x):
            r=x[4:]
            if not re.search(r'[\s>]',r):continue
            sels.append('body:where(html:not(.th-lav) .pc3,html.th-be *)'+r)
        else:sels.append(':where(html:not(.th-lav) body.pc3,html.th-be body) '+x)
    return m.group(0)+(','.join(sels)+'{'+';'.join(decl)+'}' if sels else '')
def pink(css):return re.sub(r'([^{}]+)\{([^{}]*)\}',_rule,css)
def inc(m):
    f=m.group(1);t=open(os.path.join(ROOT,f),encoding='utf8').read()
    return pink(t) if f.endswith('.css') and '152-pc' not in f else t
def build():
    t=open(os.path.join(ROOT,'index.src.html'),encoding='utf8').read()
    return re.sub(r'<!--@inc ([^>]+?)-->',inc,t)
def main():
    ix=os.path.join(REPO,'index.html');cur=open(ix,encoding='utf8').read()
    last=open(os.path.join(ROOT,'.built')).read().strip() if os.path.exists(os.path.join(ROOT,'.built')) else ''
    if hashlib.sha1(cur.encode()).hexdigest()!=last and '--force' not in sys.argv:
        sys.exit('index.html이 조각과 따로 고쳐져 있어요. 먼저 python3 tools/family/split.py 로 다시 나누세요.')
    s=build()
    open(ix,'w',encoding='utf8',newline='').write(s)
    open(os.path.join(ROOT,'.built'),'w').write(hashlib.sha1(s.encode()).hexdigest())
    print('index.html 만들었어요',len(s))
if __name__=='__main__':main()

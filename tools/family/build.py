#!/usr/bin/env python3
"""조각 파일들을 합쳐 index.html(배포본)을 만든다.
index.html을 조각 말고 직접 고쳐 둔 흔적이 있으면 멈춘다(덮어쓰기 사고 방지)."""
import re,os,sys,hashlib
ROOT=os.path.dirname(os.path.abspath(__file__));REPO=os.path.abspath(os.path.join(ROOT,'..','..'))
def build():
    t=open(os.path.join(ROOT,'index.src.html'),encoding='utf8').read()
    return re.sub(r'<!--@inc ([^>]+?)-->',lambda m:open(os.path.join(ROOT,m.group(1)),encoding='utf8').read(),t)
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

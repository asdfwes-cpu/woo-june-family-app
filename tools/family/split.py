#!/usr/bin/env python3
"""index.html(배포본)을 기능별 조각 파일로 나눈다.
결과: index.src.html(뼈대) + js/NN-이름.js + css/NN-이름.css
build.py로 다시 합치면 index.html과 글자 하나까지 똑같다."""
import re,os,sys,shutil,hashlib
ROOT=os.path.dirname(os.path.abspath(__file__));REPO=os.path.abspath(os.path.join(ROOT,'..','..'))
KEYS=[('일기','diary'),('famDy','diary'),('할 일','tasks'),('famTask','tasks'),('냉장고','fridge'),('fridge','fridge'),('식단','meals'),('장보기','shopping'),
 ('Firebase','sync'),('firebase','sync'),('성장','growth'),('육아','childcare'),('TV','tv'),('투약','meds'),('등원복','clothes'),('생리','period'),('가계부','ledger'),
 ('위젯','widget'),('알람','alarm'),('음성','voice'),('NEWS','news'),('작은부엌','kitchen'),('kitchen','kitchen'),('캘린더','calendar'),('calendar','calendar'),('홈','home'),('설정','settings'),('font-face','font')]
def name(body,kind):
    sc={}
    for k,v in KEYS:sc[v]=sc.get(v,0)+body.count(k)*(3 if k in body[:600] else 1)*(.2 if v in ('calendar','home','settings') else 1)
    v,c=max(sc.items(),key=lambda x:x[1])
    return v if c>=2 else ('font' if 'font-face' in body else 'base')
def main():
    s=open(os.path.join(REPO,'index.html'),encoding='utf8').read()
    for d in ('js','css'):
        p=os.path.join(ROOT,d);shutil.rmtree(p,ignore_errors=True);os.makedirs(p)
    n=[0];out=[];pos=0
    pat=re.compile(r'(<script(?![^>]*\bsrc=)[^>]*>)(.*?)(</script>)|(<style[^>]*>)(.*?)(</style>)',re.S)
    for m in pat.finditer(s):
        if m.group(1):op,body,cl,kind,ext=m.group(1),m.group(2),m.group(3),'js','js'
        else:op,body,cl,kind,ext=m.group(4),m.group(5),m.group(6),'css','css'
        if len(body)<400:continue
        if kind=='css':body=re.sub(r'(?:body)?:where\(html:not\(\.th-lav\)[^{}]*\{[^{}]*\}','',body) # build.py가 붙인 분홍 짝 규칙은 빼고 나눔
        n[0]+=1;fn=f'{kind}/{n[0]:03d}-{name(body,kind)}.{ext}'
        open(os.path.join(ROOT,fn),'w',encoding='utf8',newline='').write(body)
        out.append(s[pos:m.start()]+op+'<!--@inc '+fn+'-->'+cl);pos=m.end()
    out.append(s[pos:])
    open(os.path.join(ROOT,'index.src.html'),'w',encoding='utf8',newline='').write(''.join(out))
    open(os.path.join(ROOT,'.built'),'w').write(hashlib.sha1(s.encode()).hexdigest())
    print('조각',n[0],'개로 나눴어요')
if __name__=='__main__':main()

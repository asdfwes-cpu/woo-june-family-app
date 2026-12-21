import re,time,hashlib,glob,os
D='/home/claude/woo-june-family-app/yeonwoo/'
s=open('/home/claude/woo-june-family-app/tools/village/base.html').read()
V=str(int(time.time()))
s2=s.replace("const B='1797829200'","const B='"+V+"'")
open('/tmp/연우빌리지_현재.html','w').write(s2)  # 한 파일짜리(보내기용)
# 동물 그림은 따로 파일로 (바뀌지 않으면 다시 받지 않음)
i=s2.find('window.PET_ART={');j=s2.find('};',i)+2
art='window.PET_ART='+s2[i+len('window.PET_ART='):j]+'\n'
h=hashlib.md5(art.encode()).hexdigest()[:10];name=f'petart.{h}.js'
for f in glob.glob(D+'petart.*.js'):
    if not f.endswith(name):os.remove(f)
open(D+name,'w').write(art)
s2=s2[:i]+'window.PET_ART=window.PET_ART||{};'+s2[j:]
k=s2.find('<script')
s2=s2[:k]+f'<script src="{name}"></script>\n'+s2[k:]
open(D+'index.html','w').write(s2)
open(D+'ver.json','w').write('{"v":"'+V+'"}')
print(V, s2.count(V), 'index', len(s2)//1024, 'KB, art', len(art)//1024, 'KB')

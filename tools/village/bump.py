import re,time
s=open('/home/claude/woo-june-family-app/tools/village/base.html').read()
V=str(int(time.time()))
s2=s.replace("const B='1797829200'","const B='"+V+"'")
open('/home/claude/woo-june-family-app/yeonwoo/index.html','w').write(s2)
open('/home/claude/woo-june-family-app/yeonwoo/ver.json','w').write('{"v":"'+V+'"}')
print(V, s2.count(V))

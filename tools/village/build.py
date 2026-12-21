import re
app=open('/home/claude/woo-june-family-app/tools/village/app.html').read()
icons=open('/home/claude/woo-june-family-app/tools/village/icons.js').read().replace('/*FRUITS*/',open('/home/claude/woo-june-family-app/tools/village/fruits.js').read())
css=open('/home/claude/woo-june-family-app/tools/village/study.css').read()
mod=open('/home/claude/woo-june-family-app/tools/village/study_module.html').read()
inner=re.search(r'<script[^>]*>([\s\S]*)</script>',mod).group(1)
assert inner.count("const KEY='family_todayStudyV1';")==1
inner=inner.replace("const KEY='family_todayStudyV1';","const KEY='yw_study';")
pets=open('/home/claude/woo-june-family-app/tools/village/pets.js').read()
inner=inner.replace('\nrenderHome();\n})();','\nwindow.YW_STUDY={home:renderHome,cur:()=>session,subjects,days:()=>streak(),say:t=>speak(t),quiz:()=>startQuiz(\'daily\'),art:listenIllustration,ls:listenStages,pool:poolFor,max:ywMax,start:startQuiz};\nrenderHome();\n})();')
assert 'YW_STUDY' in inner
inner=inner.replace("const playProverb=()=>speak(pp[0]+'. '+pp[1]);","const playProverb=()=>speak('오늘의 속담이에요. '+pp[0]+'. '+pp[1]);")
assert '오늘의 속담이에요' in inner
inner="function renderStudyQuestionText(value){const safe=String(value??'').replace(/[&<>\"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','\"':'&quot;',\"'\":'&#39;'}[c]));return safe.replace(/&lt;b class=&quot;study-red&quot;&gt;/gi,'<b class=\"study-red\">').replace(/&lt;\\/b&gt;/gi,'</b>')}\n"+inner
import sys;sys.path.insert(0,'/home/claude/woo-june-family-app/tools/village');import patch_study;inner=patch_study.patch(inner)
out=app.replace('/*HOUSE*/',open('/home/claude/woo-june-family-app/tools/village/house.js').read()).replace('/*PETS*/',pets).replace('/*ICONS*/',icons).replace('/*STUDYCSS*/',css).replace('/*STUDY*/',inner)
import os;os.makedirs('/home/claude/woo-june-family-app/yeonwoo',exist_ok=True)
import time
V=str(int(time.time()))
out=out.replace('/*BUILD_V*/',V)
open('/home/claude/woo-june-family-app/yeonwoo/index.html','w').write(out)
open('/home/claude/woo-june-family-app/yeonwoo/ver.json','w').write('{"v":"'+V+'"}');print(len(out))

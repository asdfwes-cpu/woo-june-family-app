import re
app=open('/home/claude/woo-june-family-app/tools/village/app.html').read()
icons=open('/home/claude/woo-june-family-app/tools/village/icons.js').read()
css=open('/home/claude/woo-june-family-app/tools/village/study.css').read()
mod=open('/home/claude/woo-june-family-app/tools/village/study_module.html').read()
inner=re.search(r'<script[^>]*>([\s\S]*)</script>',mod).group(1)
assert inner.count("const KEY='family_todayStudyV1';")==1
inner=inner.replace("const KEY='family_todayStudyV1';","const KEY='yw_study';")
pets=open('/home/claude/woo-june-family-app/tools/village/pets.js').read()
inner=inner.replace('\nrenderHome();\n})();','\nwindow.YW_STUDY={home:renderHome,cur:()=>session,subjects};\nrenderHome();\n})();')
assert 'YW_STUDY' in inner
out=app.replace('/*PETS*/',pets).replace('/*ICONS*/',icons).replace('/*STUDYCSS*/',css).replace('/*STUDY*/',inner)
import os;os.makedirs('/home/claude/woo-june-family-app/yeonwoo',exist_ok=True)
open('/home/claude/woo-june-family-app/yeonwoo/index.html','w').write(out);print(len(out))

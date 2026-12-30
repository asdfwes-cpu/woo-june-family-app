from playwright.sync_api import sync_playwright
import subprocess,time,base64,io
from PIL import Image,ImageOps
K='/home/claude/knit/'
def rope(dark,light):
 im=Image.open(K+'yarn-3o.webp').convert('RGBA');a=im.getchannel('A');g=ImageOps.autocontrast(im.convert('L'),mask=a.point(lambda v:255 if v>200 else 0));c=ImageOps.colorize(g,dark,light).convert('RGBA');c.putalpha(a);b=io.BytesIO();c.save(b,'PNG');return 'url(data:image/png;base64,'+base64.b64encode(b.getvalue()).decode()+')'
CREAM=rope('#cbbda9','#fbf6ee');PINK=rope('#e79db5','#fff0f5');SAGE=rope('#8ea583','#f1f6ec')
NONE="#app .rs mark,.say mark{font-weight:400!important}mark,mark.rg{background:none!important;padding:0!important;color:inherit!important;font-weight:700}"
FLATNAV="nav button{background:transparent!important}nav button::before{display:none!important}.btn[aria-pressed=true]::before{display:none!important}"
A=NONE+FLATNAV+f"""
.card{{--y:{CREAM}!important;--c:#fffdf9!important}}.ring{{stroke:#cf6d8c!important}}
#app .gi button,#app .gi .gb,#app .gi .mg{{background:#f6f1ea!important}}
#app .nt{{background:none!important;box-shadow:inset 0 0 0 1px #ddd0bf!important;color:#6d6257!important}}
.tk.c{{background:#fdecf1!important;box-shadow:inset 0 0 0 1.5px #f0a9bf!important}}#app .now .tk.c .stn{{background:#ec8fab!important;color:#fff!important}}#app .stn{{box-shadow:inset 0 0 0 1.5px #d8cbb9!important;color:#6d6257!important}}
.say b{{color:#6d6257!important}}.nr{{background:#f3ece2!important;color:#6d6257!important}}
#app .rs .rd .ck{{box-shadow:inset 0 0 0 1.5px #d8cbb9!important}}#app .rd.done .ck,#app .pth.done .ck{{background:#d8cbb9!important}}#app .ck svg,#app .ck svg *{{stroke:#fff!important;color:#fff!important}}
#app .rs .rd .k,#app .rph{{background:none!important;color:#8c8176!important}}#app .rs .rd.cur{{background:#fdecf1!important}}#app .rs li.h,#app .rs li.h *,#app .fob{{color:#574f63!important}}
.btn[aria-pressed=true]{{background:#efe6da!important;box-shadow:none!important}}nav button.on{{background:#fdecf1!important;box-shadow:none!important}}
#app .btn.go{{background:#f3a5bb!important;color:#5a2437!important}}"""
B=NONE+FLATNAV+"""
body{background:#fff!important}.pages{background:#fff!important;box-shadow:none!important}.pages::after{background:linear-gradient(90deg,transparent 49.5%,#ececec 49.5%,#ececec 50.5%,transparent 50.5%)!important}
.card{border-image:none!important;border:0!important;--c:#fff!important;padding:14px 20px!important}.card::before{inset:0!important;box-shadow:none!important;border-radius:0!important;background:none!important}
.card::after{display:none!important}.card.k0{border-top:1px solid #ececec!important}body{--ink:#2b2b31;--mute:#85858e}
.ring{stroke:#c2265a!important}#app .gi button,#app .gi .gb,#app .gi .mg{background:none!important;box-shadow:inset 0 0 0 1px #e3e3e6!important}
#app .nt{background:none!important;color:#c2265a!important;padding:0!important;font-weight:700!important}
.tk.c{background:none!important;box-shadow:none!important;border-left:4px solid #c2265a;border-radius:0!important;padding-left:12px!important}.big{font-size:18px!important}#app .now .tk.c .stn{background:#c2265a!important;color:#fff!important}#app .stn{box-shadow:inset 0 0 0 1px #cfcfd4!important;color:#55555c!important}
.say,.mkb,.abx,.now p[class]{background:none!important}.say{padding:10px 0!important}.mkb{padding:2px 0!important}.say b{color:#2b2b31!important}.nr{background:none!important;color:#c2265a!important}
#app .btn{background:#f4f4f5!important;color:#2b2b31!important;border-radius:8px!important}#app .btn.go{background:#c2265a!important;color:#fff!important}
#app .rs .rd .ck{box-shadow:inset 0 0 0 1.5px #cfcfd4!important;background:#fff!important}#app .rd.done .ck{background:#fff!important}#app .ck svg,#app .ck svg *{color:#2b2b31!important;stroke:#2b2b31!important}
#app .rs .rd .k,#app .rph{background:none!important;color:#85858e!important}#app .rs .rd.cur{background:none!important;border-left:4px solid #c2265a;border-radius:0}#app .rs li.h,#app .rs li.h *,#app .fob{color:#2b2b31!important}
#app .btn[aria-pressed=true]{background:#2b2b31!important;color:#fff!important;box-shadow:none!important}nav .card{border:1px solid #ececec!important;border-radius:20px!important;padding:5px!important}nav .card::before{background:#fff!important;border-radius:20px!important}nav button.on{box-shadow:none!important;color:#c2265a!important}"""
C=FLATNAV+f"""
.card{{--y:{CREAM}!important;--c:#fffdf9!important}}
mark{{background:#e0effa!important}}mark.rg{{background:none!important;color:#d0642c!important;font-weight:700;padding:0!important}}#app .gi button,#app .gi .gb{{background:#e0effa!important}}#app .gi .mg{{background:#e0effa!important}}
#app .nt{{background:none!important;color:#d0642c!important;font-weight:700!important;padding:2px 0!important}}
.tk.c{{background:none!important;box-shadow:inset 0 0 0 2px #7fb4da!important}}#app .now .tk.c .stn{{background:#5f9dc9!important;color:#fff!important}}#app .stn{{box-shadow:inset 0 0 0 1.5px #a9cbe3!important;color:#3f6d8f!important}}
.say b{{color:#574f63!important}}.nr{{background:#e0effa!important;color:#3f6d8f!important}}
#app .rs .rd .ck{{box-shadow:inset 0 0 0 1.5px #a9cbe3!important}}#app .rd.done .ck{{background:#a9cbe3!important}}#app .ck svg,#app .ck svg *{{color:#fff!important;stroke:#fff!important}}
#app .rs .rd .k,#app .rph{{background:none!important;color:#5f7f97!important}}#app .rs .rd.cur{{background:#eef6fc!important}}#app .rs li.h,#app .rs li.h *,#app .fob{{color:#574f63!important}}
.btn[aria-pressed=true]{{background:#efe6da!important;box-shadow:none!important}}nav button.on{{background:#fbd3df!important;box-shadow:none!important}}"""
D=NONE+FLATNAV+f"""
.card{{--y:{SAGE}!important;--c:#fffefb!important}}.ring{{stroke:#3f6b4a!important}}
.now .gi,.now .say,.now .abx,.now p.mute,.now .hid0{{display:none!important}}
.nhd h2{{font-size:26px!important}}.nln .mute{{font-size:15px!important}}#app .now .nt{{background:none!important;color:#3f6b4a!important;font-size:16px!important;font-weight:700!important;padding:0 4px!important}}
.now .big{{font-size:20px!important}}.tk{{padding:10px 12px!important}}.tk.c{{background:#e9f1e5!important;box-shadow:none!important}}#app .now .tk.c .stn{{background:#3f6b4a!important;color:#fff!important}}#app .stn{{box-shadow:inset 0 0 0 1.5px #b9cbb3!important;color:#3f6b4a!important}}
#app .crow{{grid-template-columns:minmax(0,1fr) 84px!important;margin-top:16px!important}}#app .crow .rgb1{{min-height:56px!important}}#app .crow .cnt b{{font-size:25px!important;letter-spacing:-1px!important}}#app .crow .cnt [data-a=st]{{min-height:56px!important;font-size:18px!important}}#app .brow .btn{{min-height:50px!important;font-size:15px!important}}
#app .btn{{background:#f1f1ea!important}}#app .btn.go{{background:#3f6b4a!important;color:#fff!important;font-size:18px!important}}.nr{{background:#e9f1e5!important;color:#3f6b4a!important}}
#app .rs .gi,.rs .stp .stn{{}}#app .rs .nt,#app .rs .rd .k,#app .rph{{background:none!important;color:#7d8a76!important;font-weight:400!important}}
#app .rs .rd .ck{{box-shadow:inset 0 0 0 1.5px #b9cbb3!important}}#app .rd.done .ck{{background:#b9cbb3!important}}#app .ck svg,#app .ck svg *{{color:#fff!important;stroke:#fff!important}}#app .rs .rd.cur{{background:#e9f1e5!important}}#app .rs li.h,#app .rs li.h *,#app .fob{{color:#3f6b4a!important}}
#app .btn[aria-pressed=true]{{background:#dde8d8!important;box-shadow:none!important}}nav button.on{{background:#dde8d8!important;box-shadow:none!important}}"""

COM="""
#app .now{display:flex!important;flex-direction:column}#app .now>.gi,#app .now>.say,#app .now>.abb,#app .now>.abx,#app .now>p.mute,#app .now .hid0{display:none!important}
#app .dtl9{align-self:stretch;border:0;background:none;font:inherit;font-size:14px;color:var(--mute);padding:8px 0 0;text-align:center}
#app .rs .rd.done .t{display:none!important}#app .rs .rd .ck svg *{stroke-width:3!important}
#app .rs .rd{padding-top:9px!important;padding-bottom:9px!important;flex-wrap:nowrap}#app .rs .rd.cur,#app .rs .rd:not(.done):not(.pth){flex-wrap:wrap}
"""
DT="const N=document.querySelector('.now');N.querySelectorAll('p').forEach(p=>{if(/^\\s*약어/.test(p.textContent))p.classList.add('hid0')});[...N.children].forEach(e=>{if(/이렇게 떠요/.test(e.textContent)&&!e.classList.contains('big'))e.classList.add('hid0')});const d=document.createElement('button');d.className='dtl9';d.textContent='그림기호 · 약어 · 설명 보기 ▾';N.append(d);"
FIN="document.querySelectorAll('.pg').forEach(p=>p.scrollTop=0);const c=document.querySelector('.rs .rd.cur')||[...document.querySelectorAll('.rs .rd:not(.done):not(.pth)')][0];"
HP="border:0;border-radius:0"

import json
def q(css,js):return (css,"(()=>{"+DT+js+FIN+"})()")
OLD4="N.querySelector('.b3').append(N.querySelector('.rgb1').cloneNode(true));"
ROSE=rope('#a8234f','#f3c3d2')
RINGCSS="""
.pg:last-child .card::after{display:none!important}.pg:last-child .card::before{background:none!important;box-shadow:none!important}
#app .now .crow{display:block!important;margin:10px 0 4px!important}#app .crow .rgb1{display:none!important}
#app .crow .cnt{display:flex!important;justify-content:center!important;align-items:center!important;gap:14px!important}#app .crow .ch{display:flex!important;gap:8px!important}
#app .crow .cnt [data-a=st]{width:54px!important;height:54px!important;min-height:54px!important;border-radius:50%!important;font-size:17px!important;flex:none}
.rg0{position:relative;flex:none;display:grid;place-content:center;text-align:center;justify-items:center}.rg0 svg{position:absolute;inset:0;width:100%;height:100%}.rg0>*{position:relative}.rg0 svg{position:absolute}
.rg0 strong{line-height:1;font-weight:700;letter-spacing:-2px}.rg0 small{font-size:14px;color:var(--mute);margin-top:4px}.rg0 em{font-style:normal;font-size:15px;font-weight:700;margin-bottom:4px}
.now .crow{order:-1}.now .nhd{order:-3}.now .nln{order:-2}
#app .now .nln{display:block!important;text-align:center!important}.now .nhd{justify-content:center}.now .nhd>.mute{display:none}
.tk.c{box-shadow:none!important}
#app .now .brow{grid-template-columns:1fr!important}#app .now .brow .b3{order:2;grid-template-columns:repeat(4,1fr)!important}#app .now .brow .btn.go{min-height:54px!important;font-size:18px!important}
"""
BEAD="const b=N.querySelector('.cnt>b'),r=document.createElement('div');r.className='rg0';let s='';for(let i=0;i<76;i++){const a=i*360/76;s+=`<g transform=\"rotate(${a+2.4} 110 110)\"><path d=\"M106.6 10.5 L110 17 L113.4 10.5\" fill=\"none\" stroke=\"${i<5?CD:CL}\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></g>`}[1,5].forEach(k=>{const a=(k-1)*360/76+2.4;s+=`<g transform=\"rotate(${a} 110 110)\"><circle cx=\"110\" cy=\"27\" r=\"4.2\" fill=\"#fff\" stroke=\"${CM}\" stroke-width=\"2.4\"/></g>`});r.innerHTML=`<svg viewBox=\"0 0 220 220\">${s}</svg><em>바디 12단</em><strong>5</strong><small>76코 중</small>`;b.replaceWith(r);"
V=dict(
c1=q(A+COM+f".now.card{{--y:{PINK}!important}}"+RINGCSS+"""
.rg0{width:204px;height:204px}.rg0 strong{font-size:64px}
.nhd h2{display:none}.nhd .nt{font-size:14px!important}.now .big{font-size:17px!important;margin-top:6px}
#app .crow .cnt{gap:12px!important}#app .crow .ch{flex-direction:column}#app .crow .cnt [data-a=st]{width:62px!important}#app .crow .ch:first-child{flex-direction:column-reverse}
#app .now .brow .btn.go{border-radius:27px!important}#app .now .brow .b3 .btn{background:none!important;border-radius:20px!important;box-shadow:inset 0 0 0 1px #e6dccf!important;padding:5px 2px!important}
""","const CD='#ec7f9f',CL='#ebe1d4',CM='#cf6d8c';"+BEAD+OLD4),
c2=q(A+COM+RINGCSS+f"""
.now.card{{--y:{CREAM}!important}}.ring{{stroke:#b3204f!important}}
.nhd h2{{font-size:26px!important;flex:1 1 100%;text-align:center}}#app .now .nt{{box-shadow:none!important;color:#b3204f!important;font-weight:700!important;font-size:15px!important;padding:0 3px!important}}
.rg0{{width:150px;height:150px;border-radius:50%;background:#b3204f;color:#fff}}.rg0 strong{{font-size:62px}}.rg0 small{{color:#fff;opacity:.9}}
.now .big{{font-size:18px!important;margin-top:8px}}.tk.c{{background:none!important;color:#b3204f!important}}#app .now .tk.c .stn{{background:#b3204f!important}}#app .now .tk:not(.c){{color:#857b70!important}}
#app .now .brow{{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)!important}}#app .now .brow .b3{{order:0;grid-template-columns:repeat(4,1fr)!important;gap:5px!important}}#app .now .brow .b3 .btn{{min-height:54px!important;padding:2px!important;font-size:13px!important}}#app .now .brow .btn.go{{background:#b3204f!important;color:#fff!important}}
nav button.on{{background:#f3ece2!important;color:#b3204f!important}}
""","const b=N.querySelector('.cnt>b'),r=document.createElement('div');r.className='rg0';r.innerHTML='<strong>5</strong><small>76코 중</small>';b.replaceWith(r);const x=N.querySelector('.rgb1').cloneNode(true);x.innerHTML='단수링';N.querySelector('.b3').append(x);"),
d1=q(B+COM+"""
.now .nhd,.now .nln,#app .now .crow{display:none!important}
.duo{display:grid;grid-template-columns:1fr 1fr;border-bottom:2px solid #2b2b31;padding-bottom:12px}.duo>div+div{border-left:1px solid #e3e3e6;padding-left:22px}.duo small{display:block;color:#85858e;font-size:14px}.duo strong{font-size:88px;line-height:1;letter-spacing:-5px;font-weight:700;margin-right:8px}.duo span{font-size:19px;font-weight:600}.duo .r{color:#c2265a}.duo i{display:block;height:5px;background:#eeeef0;margin-top:8px;margin-right:18px}.duo i u{display:block;height:100%;background:#2b2b31}.duo .r i u{background:#c2265a}
.nts{color:#c2265a;font-weight:700;font-size:16px;margin:12px 0 2px}
.now .big{font-size:20px!important}.tk{padding:10px 0!important;margin:0!important;width:100%!important}.tk.c{border-left:0!important}#app .now .tk:not(.c){color:#85858e!important}
.pad{display:grid;grid-template-columns:1fr 1fr 2.2fr 1fr;gap:8px;margin-top:10px}#app .pad .btn{min-height:62px!important;font-size:19px!important;width:auto!important}#app .pad .p1{background:#2b2b31!important;color:#fff!important;font-size:24px!important;font-weight:700}
#app .now .brow{grid-template-columns:1fr!important;margin-top:8px!important}#app .now .brow .b3{order:2;grid-template-columns:repeat(4,1fr)!important}#app .now .brow .btn.go{min-height:56px!important;font-size:19px!important}#app .now .brow .b3 .btn{background:none!important;padding:4px 0!important}
#app .rs .rd .nt{color:#85858e!important;font-weight:400!important}
""","const d9=document.createElement('div');d9.className='duo';d9.innerHTML='<div><small>바디 · 18단 중</small><strong>12</strong><span>단</span><i><u style=\"width:66%\"></u></i></div><div class=\"r\"><small>76코 중</small><strong>5</strong><span>코</span><i><u style=\"width:7%\"></u></i></div>';const nt=document.createElement('div');nt.className='nts';nt.textContent='고리 3개 걸기 · 실 1cm 당겨 빼기';N.prepend(d9,nt);const pd=document.createElement('div');pd.className='pad';pd.innerHTML='<button class=\"btn\">−5</button><button class=\"btn\">−1</button><button class=\"btn p1\">+1코</button><button class=\"btn\">+5</button>';N.querySelector('.brow').before(pd);"+OLD4),
d2=q(A+COM+f"""
.card{{--y:{CREAM}!important}}.pg:last-child .card::after{{display:none!important}}.pg:last-child .card::before{{background:none!important;box-shadow:none!important}}
.now .nhd>.mute{{display:none}}.nhd h2{{font-size:19px!important;display:flex;align-items:baseline;gap:8px;line-height:1!important;flex:1 1 100%}}.nhd h2 strong{{font-size:82px;letter-spacing:-4px;color:#e0668a;line-height:.95}}.nhd h2 em{{margin-left:auto;font-style:normal;font-size:15px;color:var(--mute);font-weight:400}}
#app .now .nt{{box-shadow:none!important;color:#d2527a!important;font-weight:700!important;font-size:15.5px!important;padding:0 8px 0 0!important}}#app .now .nln{{display:none!important}}
.knt{{display:grid;grid-template-columns:repeat(18,1fr);gap:4px;margin:12px 0 8px}}.knt i{{height:14px;border-radius:5px;background:#efe7dc}}.knt i.o{{background:#f3b3c6}}.knt i.n{{background:#e0668a;box-shadow:0 0 0 2px #fff,0 0 0 4px #e0668a}}
.now .big{{font-size:19px!important}}.tk{{padding:9px 12px!important}}.tk.c{{box-shadow:none!important;border-radius:16px!important;padding:13px 12px!important}}#app .now .tk.c .stn{{background:#e0668a!important}}
#app .now .crow{{display:block!important;margin-top:12px!important}}#app .crow .rgb1{{display:none!important}}#app .crow .cnt{{grid-template-columns:122px 1fr 122px!important}}#app .crow .cnt b{{font-size:34px!important;letter-spacing:-1.5px!important;white-space:nowrap}}#app .crow .cnt [data-a=st]{{min-height:54px!important;border-radius:16px!important;font-size:18px!important}}
#app .now .brow{{grid-template-columns:1fr!important}}#app .now .brow .b3{{order:2;grid-template-columns:repeat(4,1fr)!important}}#app .now .brow .btn.go{{min-height:54px!important;font-size:19px!important;border-radius:18px!important;background:#e0668a!important;color:#fff!important}}#app .now .brow .b3 .btn{{background:none!important;padding:4px 0!important}}
""","N.querySelector('h2').innerHTML='<strong>12</strong>단 · 바디<em>18단 중</em>';const k9=document.createElement('div');k9.className='knt';k9.innerHTML=[...Array(18)].map((_,i)=>`<i class=\"${i<11?'o':i==11?'n':''}\"></i>`).join('');N.querySelector('.nhd').after(k9);"+OLD4),
)

SY="const gg=[...N.querySelectorAll(':scope>.gi>button')],cut=[[0,5],[5,6],[6,7]];N.querySelectorAll('.big .tk').forEach((k,z)=>{const w=document.createElement('span');w.className='gi syg';gg.slice(...cut[z]).forEach(x=>{const s=document.createElement('span');s.className='sy1';s.innerHTML=x.innerHTML;const m=s.querySelector('em');if(m){const q=m.textContent.match(/^(.*?)\\s*(\\d+)?$/);m.innerHTML=q[1]+(q[2]?' <b>'+q[2]+'</b>':'')}w.append(s)});k.querySelector('.stb').replaceWith(w)});"
SC="""
#app .now .tk{display:flex!important;align-items:center!important;gap:12px!important}#app .now .syg{display:flex!important;flex-wrap:wrap;gap:4px 14px!important;flex:1;margin:0!important;background:none!important}
.sy1{display:flex;flex-direction:column;align-items:center;gap:1px}#app .now .syg svg,#app .now .syg .sy1 .ring{width:34px!important;height:34px!important;margin:0!important}#app .now .syg .sy1 .ring{padding:3px}#app .now .syg em{font-style:normal;font-size:13px!important;white-space:nowrap;font-weight:400}#app .now .syg em b{font-weight:700;font-size:15px}
#app .now .tk:not(.c) .sy1{flex-direction:row;gap:6px}#app .now .tk:not(.c) .syg svg,#app .now .tk:not(.c) .syg .ring{width:26px!important;height:26px!important}#app .now .tk:not(.c) .syg em{font-size:15px!important}
"""
for k9 in ['c1','c2','d1','d2']:
 c9,j9=V[k9];V[k9+'s']=(c9+SC,j9.replace("(()=>{"+DT,"(()=>{"+DT.replace('그림기호 · 약어','글 · 약어')+SY,1))
s=subprocess.Popen(['python3','-m','http.server','8851','-d',K],stderr=-3,stdout=-3);time.sleep(.6)
try:
 with sync_playwright() as p:
  g=p.chromium.launch().new_page(viewport={'width':1106,'height':829},device_scale_factor=2);er=[];g.on('pageerror',lambda e:er.append(str(e)));g.goto('http://127.0.0.1:8851/');g.click('[data-a=pop]')
  g.evaluate("""(()=>{const x='기둥코 1, 뒤집기, 뒤에서 짧은뜨기 1, 단수링, 뒤에서 헤링본 짧은뜨기 75, 빼뜨기, 코이동 (76)',y='기둥코 1, 뒤집기, 짧은뜨기 1, 단수링, 헤링본 짧은뜨기 75, 빼뜨기, 코이동 (76)';const p=newPat({title:'헤링본 가방',join:'',raw:'# 바닥\\n1단: sc 8 (8)\\n2단: sc 8 (8)\\n# 바디\\n1단: sc 76 (76)\\n'+[...Array(17)].map((_,i)=>`${i+2}단: ${i%2?y:x}`).join('\\n'),nts:{'바디|2|0':'고리 3개 걸기\\n실 1cm 당겨 빼기','바디|3|0':'실 1cm 당겨 빼기'}});p.id='pbag';p.done=13;p.st=5;p.start='2026-12-29';p.mk={'바디|12|0':[{s:5,m:'손잡이 자리'}]};S.pats=S.pats.slice(0,1);S.pats.unshift(p);save()})()""")
  g.goto('http://127.0.0.1:8851/#p-pbag');g.wait_for_timeout(500)

  BASE=g.evaluate("[document.querySelector('.now').outerHTML,document.querySelector('.rs').outerHTML]")
  for n,(css,js) in V.items():
   g.evaluate("b=>{document.querySelector('.now').outerHTML=b[0];document.querySelector('.rs').outerHTML=b[1]}",BASE)
   h=g.add_style_tag(content=css);g.evaluate(js);g.wait_for_timeout(400);g.screenshot(path=f'/tmp/th/{n}.png');h.evaluate('e=>e.remove()')
  print(er)
finally:s.kill()
o=Image.new('RGB',(2212+20,1658+20),'white')
for k,n in enumerate(['c1','c2','d1','d2']):o.paste(Image.open(f'/tmp/th/{n}.png').convert('RGB').resize((1106,829)),((k%2)*1126,(k//2)*849))
o.save('/tmp/th/all.png')

o=Image.new('RGB',(2232,1678),'white')
for k,n in enumerate(['c1s','c2s','d1s','d2s']):o.paste(Image.open(f'/tmp/th/{n}.png').convert('RGB').resize((1106,829)),((k%2)*1126,(k//2)*849))
o.save('/tmp/th/alls.png')

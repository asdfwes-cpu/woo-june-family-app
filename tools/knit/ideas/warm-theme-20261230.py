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

W=A+f"""
.now.card,.pk.card{{--y:{PINK}!important;--c:#fffdfb!important}}
.pg:last-child .card:not(.pk)::after{{display:none!important}}.pg:last-child .card:not(.pk)::before{{background:none!important;box-shadow:none!important}}
nav button.on{{background:#fbd3df!important}}
"""+"""
#app .now>.gi,#app .now .hid0{display:none!important}
#app .rs .rd.done .t{display:none!important}#app .rs .rd.done{padding-top:9px!important;padding-bottom:9px!important;flex-wrap:nowrap}#app .rs .rd .ck svg *{stroke-width:3!important}
.tk.c{box-shadow:none!important;background:#fdeaf0!important;border-radius:16px!important;padding:10px 12px!important}.now .big,.pk .big{font-size:17px!important;margin:0!important}.tk{padding:5px 12px!important}
#app .now .tk.c .stn,#app .pk .tk.c .stn{background:#ec8fab!important;color:#fff!important}
.ab9{font-size:12px;letter-spacing:-.35px;white-space:nowrap;color:#574f63;margin:8px 0 0}.ab9 i,.sy9 b.h{font-style:normal;color:#b5637e;font-weight:700;margin-right:7px;font-size:12.5px}
.sy9{font-size:14px;line-height:1.62;margin:7px 0 0;color:#574f63}.sy9 mark{font-weight:400!important}.sy9 b.h{display:inline}
.sy9 .ring{width:15px!important;height:15px!important;vertical-align:-2px;margin:0 1px;fill:none;stroke-width:2.6}
.pk .big{font-weight:700}.pk .gi{flex-wrap:nowrap!important;gap:4px!important}.pk .gi button{min-height:44px!important;padding:4px 4px!important;flex:1 1 auto;border-radius:10px}.pk .gi svg{width:24px!important;height:24px!important;margin:0 -3px}.pk .gi svg.ring{width:20px!important;height:20px!important}.pk .gi em{font-size:11.5px!important;letter-spacing:-.5px;white-space:nowrap}
.box9{background:#fbf5ee;border-radius:16px;padding:10px 14px;margin-top:9px}.box9 .ab9{margin:0}.box9 .sy9{margin-top:5px}
.rg0{position:relative;flex:none;display:grid;place-content:center;text-align:center;justify-items:center}.rg0 svg{position:absolute;inset:0;width:100%;height:100%}.rg0 strong{line-height:1;font-weight:700;letter-spacing:-2px}.rg0 small{font-size:13.5px;color:var(--mute);margin-top:4px}.rg0 em{font-style:normal;font-size:15px;font-weight:700;margin-bottom:4px}
.r9 .btn{border-radius:50%!important;width:52px!important;height:52px!important;min-height:52px!important;padding:0!important;font-size:16px!important;flex:none}
.pl9{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-top:8px}.pl9 .btn{background:#fff!important;box-shadow:inset 0 0 0 1px #e6dccf!important;border-radius:20px!important;padding:6px 2px!important;min-height:36px!important;font-size:13.5px!important}
#app .go{border-radius:27px!important;min-height:52px!important;font-size:18px!important;width:100%!important;margin:9px 0 0!important;background:#f3a5bb!important;color:#5a2437!important}
#app .mkb{padding:0 6px!important;margin-top:7px!important;background:none!important}
.now .nhd,.pk .nhd{align-items:center}#app .nhd h2{font-size:25px!important}#app .nhd>.mute{display:none}
"""
PRE=r"""const N=document.querySelector('.now'),$=q=>N.querySelector(q),E=(t,c,h)=>{const e=document.createElement(t);e.className=c;if(h)e.innerHTML=h;return e},D=(c,...k)=>{const e=E('div',c);k.forEach(x=>x&&e.append(x));return e};
const P=[...N.querySelectorAll('*')].filter(e=>/^\s*약어/.test(e.textContent)).pop();const abs=[...N.children].find(e=>/^\s*약어/.test(e.textContent)),say=[...N.children].find(e=>/^\s*이렇게 떠요/.test(e.textContent)&&!e.classList.contains('big'));
const ab=E('p','ab9','<i>약어</i>'+abs.textContent.replace(/^\s*약어\s*/,''));const sy=E('div','sy9',say.innerHTML.replace(/<b[^>]*>\s*이렇게 떠요\s*<\/b>|이렇게 떠요/,''));sy.innerHTML='<b class="h">이렇게 떠요</b>'+sy.innerHTML.replace(/<\/?(p|br|div)\b[^>]*>/g,' ');abs.remove();say.remove();
const CD='#ec7f9f',CL='#ebe1d4',CM='#cf6d8c';let s='';for(let i=0;i<76;i++){const a=i*360/76;s+=`<g transform="rotate(${a+2.4} 110 110)"><path d="M106.6 10.5 L110 17 L113.4 10.5" fill="none" stroke="${i<5?CD:CL}" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"/></g>`}[1,5].forEach(k=>{const a=(k-1)*360/76+2.4;s+=`<g transform="rotate(${a} 110 110)"><circle cx="110" cy="27" r="4.2" fill="#fff" stroke="${CM}" stroke-width="2.4"/></g>`});
const ring=(sz,f,nm)=>{const r=E('div','rg0',`<svg viewBox="0 0 220 220">${s}</svg>${nm?'<em>바디 12단</em>':''}<strong style="font-size:${f}px">5</strong><small>76코 중</small>`);r.style.width=r.style.height=sz+'px';return r};
const st=[...N.querySelectorAll('[data-a=st]')],[m5,m1,p1,p5]=st,nhd=$('.nhd'),nln=$('.nln'),big=$('.big'),mkb=$('.mkb'),go=$('.go'),four=D('pl9',...$('.b3').children,$('.rgb1'));
const hint=[...N.children].filter(e=>e.matches('p.mute'));hint.forEach(e=>e.remove());const crow=$('.crow'),brow=$('.brow');const clean=()=>{crow.remove();brow.remove()};
"""
FF="document.querySelectorAll('.pg').forEach(p=>p.scrollTop=0);"
def w(css,js):return (W+css,"(()=>{"+PRE+js+FF+"})()")
V=dict(
e1=w("""
.tp{display:grid;grid-template-columns:172px minmax(0,1fr);gap:18px;align-items:center;margin-bottom:10px}.tp .nhd{display:block}.tp .nhd h2{margin-bottom:6px!important}.tp .nhd .nt{margin:0 3px 3px 0}.r9{display:flex;gap:8px;margin-top:10px}.tp .nln{margin:4px 0 0!important}
""","const r=D('tp',ring(172,54),D('',nhd,nln,D('r9',m5,m1,p1,p5)));N.append(r,big,D('box9',ab,sy),go,four,mkb);clean();"),
e2=w("""
.nhd{justify-content:center}.now .nln{display:block!important;text-align:center!important}.cc{display:grid;grid-template-columns:72px 50px minmax(0,1fr) 50px 72px;justify-items:center;align-items:center;gap:7px;margin:8px 0 10px}.cc .r9{display:flex;flex-direction:column;gap:8px}
.two{display:grid;grid-template-columns:repeat(2,64px);gap:8px;align-content:center}.cc .sb{display:grid;gap:7px;width:100%}.sb .btn{background:#fff!important;box-shadow:inset 0 0 0 1px #e6dccf!important;border-radius:20px!important;min-height:37px!important;padding:4px 0!important;font-size:12.5px!important;letter-spacing:-.4px;white-space:nowrap;min-width:0!important;width:100%!important}
.nhd h2{display:none}.cc .r9 .btn{width:50px!important;height:50px!important;min-height:50px!important}
""","const b=[...four.children];const c=D('cc',D('sb',b[0],b[1]),D('r9',m1,m5),ring(170,54,1),D('r9',p1,p5),D('sb',b[2],b[3]));N.append(nhd,nln,c,go,big,D('box9',ab,sy),mkb);go.style.setProperty('margin','0 0 11px','important');clean();"),
e3=w("""
.bt{display:grid;grid-template-columns:minmax(0,1fr) 168px minmax(0,1fr);gap:12px;align-items:center;margin-top:12px}.bt .r9{display:flex;gap:7px;justify-content:center}.sd9{display:grid;gap:9px}.sd9 .btn:not([data-a=st]){background:#fff!important;box-shadow:inset 0 0 0 1px #e6dccf!important;border-radius:20px!important;min-height:36px!important;font-size:13.5px!important;width:100%!important;padding:4px 0!important}
.now .nln{margin:2px 0 8px!important}
""","const b=[...four.children];N.append(nhd,nln,big,D('box9',ab,sy),D('bt',D('sd9',D('r9',m5,m1),b[0],b[1]),ring(168,54),D('sd9',D('r9',p1,p5),b[2],b[3])),go,mkb);clean();"),
e4=w("""
.nhd{justify-content:center}.nhd h2{flex:1 1 100%;text-align:center}.now .nln{display:block!important;text-align:center!important}
.cc{display:flex;justify-content:center;align-items:center;gap:12px;margin:14px 0 12px}.cc .r9{display:flex;flex-direction:column;gap:10px}.cc .r9 .btn{width:62px!important;height:62px!important;min-height:62px!important;font-size:18px!important}
.pk.card{margin-bottom:0!important}.pk h3{margin:0 0 6px;font-size:16px}.pk .gi{display:flex!important;margin:8px 0 0!important}.pk .gi button{background:#f8f1e9!important}#app .now .mkb{margin-top:10px!important}
#app .now .go{min-height:62px!important;font-size:21px!important;border-radius:31px!important}
""","const g=N.querySelector(':scope>.gi'),R=document.querySelector('.rs').closest('.card'),K=E('section','card pk k3');const nw=D('now0',big,g,D('box9',ab,sy));nw.className='nw9';K.append(nw);R.before(K);N.append(nhd,nln,D('cc',D('r9',m1,m5),ring(262,84),D('r9',p1,p5)),go,four,mkb);clean();"),
)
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
  g.add_style_tag(content=W);ims=[]
  for q,c in enumerate(['#fbd3df','#ffd9b8','#fdeaa6','#dcefb8','#cfe8f8']):
   g.evaluate("([q,c])=>document.querySelectorAll('nav button').forEach((b,i)=>{b.classList.toggle('on',i==q);b.style.setProperty('background',i==q?c:'transparent','important');b.style.fontWeight=i==q?700:400})",[q,c]);g.wait_for_timeout(350);bb=g.locator('nav').bounding_box()
   g.screenshot(path='/tmp/th/n.png',clip=dict(x=270,y=735,width=570,height=94));ims.append(Image.open('/tmp/th/n.png').convert('RGB'))
  o=Image.new('RGB',(ims[0].width,ims[0].height*5),'white')
  for q,m in enumerate(ims):o.paste(m,(0,q*m.height))
  o.save('/tmp/th/nav.png')
  print(er)
finally:s.kill()
o=Image.new('RGB',(2232,1678),'white')
for k,n in enumerate(['e1','e2','e3','e4']):o.paste(Image.open(f'/tmp/th/{n}.png').convert('RGB').resize((1106,829)),((k%2)*1126,(k//2)*849))
o.save('/tmp/th/alle.png')

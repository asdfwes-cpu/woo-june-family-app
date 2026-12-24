#!/usr/bin/env python3
"""연우빌리지 자동 점검: python3 tools/village/test.py  (서버 8766, 저장소 루트에서 실행)"""
import sys,subprocess,time,re,os,socket
ROOT=os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
URL='http://localhost:8766/yeonwoo/'
def up():
    try:socket.create_connection(('localhost',8766),1).close();return
    except Exception:pass
    subprocess.Popen([sys.executable,'-m','http.server','8766'],cwd=ROOT,stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL);time.sleep(1)
R=[]
def ok(name,cond,info=''):
    R.append((name,bool(cond),info));print(('PASS ' if cond else 'FAIL ')+name+(' · '+str(info) if info and not cond else ''))
def syntax():
    s=open(os.path.join(ROOT,'yeonwoo/index.html')).read();bad=[]
    for i,m in enumerate(re.findall(r'<script>([\s\S]*?)</script>',s)):
        p=f'/tmp/_ywchk{i}.js';open(p,'w').write(m)
        r=subprocess.run(['node','--check',p],capture_output=True,text=True)
        if r.returncode:bad.append(r.stderr[:300])
    ok('자바스크립트 문법',not bad,bad[:1])
def main():
    syntax();up()
    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        b=p.chromium.launch();pg=b.new_page(viewport={'width':400,'height':800})
        errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
        clean=lambda:pg.evaluate("document.querySelectorAll('.mo').forEach(m=>m.remove())")
        def fresh(extra=''):
            pg.goto(URL);pg.evaluate("localStorage.clear();localStorage.setItem('yw_newsSeen',JSON.stringify('x'));"+extra);pg.reload();pg.wait_for_timeout(1200);clean()
        fresh()
        ok('마을 열림',pg.query_selector('#scene') and pg.query_selector('#tme'))
        ok('목장·마을·밭 3칸 지도',pg.evaluate("!!document.querySelector('#world .pl')&&!!document.querySelector('#world .fl')"))
        # 걷기
        sc=pg.query_selector('#scene').bounding_box()
        pg.mouse.move(sc['x']+8,sc['y']+sc['height']*.8);pg.mouse.down();pg.wait_for_timeout(2500);pg.mouse.up();pg.wait_for_timeout(300)
        x=pg.evaluate("JSON.parse(localStorage.getItem('yw_tpos')||'{}').w?.x");ok('왼쪽으로 걷기',x is not None and x<45,x)
        # 물 친구는 물 안
        fresh("localStorage.setItem('yw_pets',JSON.stringify([{id:'a1',sp:'fish',lv:1,x:30,y:60},{id:'a2',sp:'crocodile',lv:1,x:60,y:50},{id:'a3',sp:'cow',lv:1,x:50,y:70}]))")
        ys=pg.evaluate("__ywv.pets().filter(p=>['fish','crocodile'].includes(p.sp)).map(p=>p.y)");ok('물 친구는 물 안에',all(y>=90 for y in ys),ys)
        ok('동물 그림 나옴',pg.evaluate("[...document.querySelectorAll('.pet')].every(p=>/data:image|<image|<img/.test(p.innerHTML))"))
        cow=pg.evaluate("__ywv.pets().find(p=>p.sp==='cow')");ok('소는 목장 울타리 안',cow['x']<-5 and 44<cow['y']<73,cow)
        # 밭
        fresh("localStorage.setItem('yw_tpos',JSON.stringify({w:{x:150,y:70}}))")
        n=pg.evaluate("document.querySelectorAll('.plot').length");ok('열린 밭만 보임(3칸)',n==3,n)
        pg.evaluate("__ywv.tapPlot(0)");pg.wait_for_timeout(1400)
        ok('밭 갈기',pg.evaluate("__ywv.farm()[0].st")=='tilled')
        pg.evaluate("localStorage.setItem('yw_seeds',JSON.stringify({carrot:1}));__ywv.render()");pg.wait_for_timeout(300)
        pg.evaluate("__ywv.tapPlot(0)");pg.wait_for_timeout(300);pg.evaluate("document.querySelector('[data-seed=\"carrot\"]').click()");pg.wait_for_timeout(300)
        ok('씨앗 심기',pg.evaluate("__ywv.farm()[0].st")=='planted')
        pg.evaluate("__ywv.tapPlot(0)");pg.wait_for_timeout(1400);d1=pg.evaluate("__ywv.farm()[0].d")
        pg.evaluate("__ywv.tapPlot(0)");pg.wait_for_timeout(1400);d2=pg.evaluate("__ywv.farm()[0].d")
        ok('물은 하루 한 번',d1==1 and d2==1,(d1,d2))
        # 물주기 동작 중 캐릭터 자리 유지
        fresh("localStorage.setItem('yw_tpos',JSON.stringify({w:{x:150,y:70}}));localStorage.setItem('yw_farm',JSON.stringify([{st:'grass'}].concat(Array(11).fill({st:'grass'}))))")
        pg.query_selector('[data-plot="1"]').click();pg.wait_for_timeout(2200)
        me=pg.query_selector('#tme').bounding_box();pl=pg.query_selector('[data-plot="1"]').bounding_box() if pg.query_selector('[data-plot="1"]') else None
        ok('밭 옆에 서서 일하기',pl and pl['width']*0.35<abs((me['x']+me['width']/2)-(pl['x']+pl['width']/2))<pl['width']*1.3 and abs((me['y']+me['height'])-(pl['y']+pl['height']/2))<pl['height']*1.5,(me,pl))
        # 집
        fresh("localStorage.setItem('yw_owned',JSON.stringify(['sofa']));localStorage.setItem('yw_rooms',JSON.stringify({living:[{id:'sofa',x:30,y:70}]}))")
        pg.click('#house',force=True);pg.wait_for_timeout(700);clean()
        ok('집 열림',pg.query_selector('#room'))
        rr=pg.query_selector('#room').bounding_box()
        pg.mouse.move(rr['x']+rr['width']*.97,rr['y']+rr['height']*.72);pg.mouse.down();pg.wait_for_timeout(3000);pg.mouse.up();pg.wait_for_timeout(1500)
        hx=pg.evaluate("JSON.parse(localStorage.getItem('yw_hpos')).x");ok('문으로 부엌 가기',hx>200,hx)
        hy=pg.evaluate("JSON.parse(localStorage.getItem('yw_hpos')).y");ok('벽 위로 안 걷기',hy>=54,hy)
        fresh();pg.click('#house',force=True);pg.wait_for_timeout(700);clean()
        fr=pg.query_selector('[data-fi="frame"]')
        if fr:
            bb=fr.bounding_box();pg.mouse.click(bb['x']+bb['width']/2,bb['y']+bb['height']/2);pg.wait_for_timeout(300)
        ok('액자 누르면 사진 고르기',fr and pg.evaluate("!!document.querySelector('.mo')"));clean()
        pg.click('#hsEdit');pg.wait_for_timeout(200);pg.click('#hsSave');pg.wait_for_timeout(200);ok('배치 수정·저장',pg.query_selector('#hsEdit'))
        # 러그는 가구 아래, 나는 가구 앞
        fresh("localStorage.setItem('yw_owned',JSON.stringify(['sofa','rug','tv']));localStorage.setItem('yw_rooms',JSON.stringify({living:[{id:'sofa',x:70,y:62},{id:'rug',x:70,y:66},{id:'tv',x:30,y:56}]}));localStorage.setItem('yw_hpos',JSON.stringify({x:130,y:62}))")
        pg.click('#house',force=True);pg.wait_for_timeout(700);clean()
        z=pg.evaluate("Object.fromEntries([...document.querySelectorAll('#hworld .fi')].map(e=>[e.dataset.fi||e.id,+getComputedStyle(e).zIndex||0]))")
        ok('러그는 맨 아래',z.get('rug',0)<z.get('sofa',0),z);ok('나는 뒤쪽 가구 앞',z.get('hme',0)>z.get('tv',0),z)
        # 상점: 여러 개 사기
        fresh("localStorage.setItem('yw_test',JSON.stringify(true));localStorage.setItem('yw_bonus','100')")
        pg.click('#nav [data-v="shop"]');pg.wait_for_timeout(400)
        for k in range(2):
            pg.evaluate("document.querySelector('[data-buy=\"sofa\"]').click()");pg.wait_for_timeout(250);pg.evaluate("document.querySelector('.mo .ok').click()");pg.wait_for_timeout(350)
        c=pg.evaluate("JSON.parse(localStorage.getItem('yw_fcnt')||'{}').sofa");ok('가구 여러 개 사기',c==2,c)
        pg.evaluate("document.querySelector('[data-stab=\"seed\"]').click()");pg.wait_for_timeout(200);ok('씨앗 탭',pg.query_selector('[data-seedbuy]'))

        # 하루 흐름 · 도감 · 부모 모드
        fresh()
        ok('오늘 할 일 카드',pg.query_selector('.daycard'))
        ok('손님 동물',pg.query_selector('#guest'))
        pg.evaluate("document.querySelector('#guest').click()");pg.wait_for_timeout(200)
        ok('공부 전 손님 선물 없음',pg.evaluate("!localStorage.getItem('yw_guestDay')"))
        pg.evaluate("ywLog('math',true)");pg.evaluate("__ywv.render()");pg.wait_for_timeout(200)
        pg.evaluate("document.querySelector('#guest').click()");pg.wait_for_timeout(200)
        ok('공부 후 손님 씨앗 선물',pg.evaluate("Object.values(JSON.parse(localStorage.getItem('yw_seeds')||'{}')).reduce((a,b)=>a+b,0)")==1)
        pg.screenshot(path='/tmp/yw_town.png')
        pg.evaluate("document.querySelector('#dexBtn').click()");pg.wait_for_timeout(300)
        ok('도감 열림',pg.query_selector('.dex .dexg'));pg.screenshot(path='/tmp/yw_dex.png')
        pg.evaluate("document.querySelector('[data-dt=\"w\"]').click()");pg.wait_for_timeout(200);ok('도감 낱말',pg.query_selector('.dxw button'))
        clean()
        pg.evaluate("document.querySelector('#setb, [data-set], .setbtn')&&0")
        ok('공부 기록',pg.evaluate("ywLogRead()[Object.keys(ywLogRead())[0]].math.ok")==1)
        # 문제은행 검사
        bad=pg.evaluate("""()=>{const out=[];const T=__ywt,B=T.YWB();for(const id of ['korean','readwrite','math','thinking','listen']){let max=B[id]?B[id].base()+(B[id].stages||[]).length:10;for(let l=1;l<=max;l++){let P=[];try{P=T.poolFor(id,l)}catch(e){out.push(id+l+' 오류 '+e.message);continue}
          if(!P.length)out.push(id+l+' 문제 없음');P.forEach(q=>{const o=(q.opts||[]).map(String);if(o.length&&!o.includes(String(q.answer)))out.push(id+l+' 정답이 보기에 없음: '+String(q.q).slice(0,40));if(o.some(v=>/^보기 [A-Z]$/.test(v)))out.push(id+l+' 빈 보기: '+String(q.q).slice(0,40));if(/undefined|NaN/.test(String(q.q)+o.join()))out.push(id+l+' undefined: '+String(q.q).slice(0,40))})}}return out}""")
        ok('문제은행(정답·보기·빈칸)',not bad,bad[:5]+(['…외 %d개'%(len(bad)-5)] if len(bad)>5 else []))
        # 공부 화면
        fresh();pg.click('#nav [data-v="study"]');pg.wait_for_timeout(500);clean()
        for sid in ['readwrite','math','korean','thinking','listen']:
            el=pg.query_selector(f'[data-study="{sid}"]')
            if not el:ok(f'공부 {sid} 버튼',False);continue
            el.click();pg.wait_for_timeout(700);clean()
            ok(f'공부 {sid} 열림',len(pg.inner_text('#studyApp') if pg.query_selector('#studyApp') else pg.inner_text('body'))>20)
            pg.click('#nav [data-v="study"]');pg.wait_for_timeout(400);clean()
        ok('화면 오류 없음',not errs,errs[:3])
        b.close()
    f=[r for r in R if not r[1]];print(f"\n{len(R)-len(f)}/{len(R)} 통과");return 1 if f else 0
if __name__=='__main__':sys.exit(main())

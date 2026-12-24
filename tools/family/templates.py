#!/usr/bin/env python3
"""일기 종이 템플릿 만들기.
템플릿마다 종이 배경(css)과 위쪽 칸(html)을 적어 두면
- css/150-templates.css (종이 배경, 칸 모양)
- js/151-templates.js (window.DY_TPL = {아이디: [이름, html]})
를 만든다. html 안의 px 는 em 으로 바뀐다(1em = 일기장 폭 371 기준 10px, 폭에 맞춰 커지고 작아짐).
칸: <i class="tc" data-ck="이름"></i> 누르면 체크 / <div class="tf" data-tf="이름" data-ph="안내"></div> 글 쓰는 칸
"""
import re, json, os
ROOT = os.path.dirname(os.path.abspath(__file__))

def em(s):
    return re.sub(r'(-?\d+(?:\.\d+)?)px', lambda m: f"{float(m.group(1))/10:g}em", s)

def ck(n, k, cls=''):
    return ''.join(f'<div class="tr {cls}"><i class="tc" data-ck="{k}{i}"></i><div class="tf" data-tf="{k}{i}"></div></div>' for i in range(n))

def box(k, title, h, st='', ph=''):
    return f'<div class="tb" style="{st}"><b>{title}</b><div class="tf tfm" data-tf="{k}" data-ph="{ph}" style="min-height:{h}px"></div></div>'

T = []  # (id, 이름, 종이css, 변수css, html)

# ---------- 두 번째 묶음 (다양한 색) ----------
T.append(('t_gingham', '깅엄 할 일',
 'background-color:#fff;background-image:linear-gradient(90deg,rgba(230,70,70,.13) 50%,transparent 50%),linear-gradient(rgba(230,70,70,.13) 50%,transparent 50%);background-size:calc(var(--pw) * .0755) calc(var(--pw) * .0755)',
 '--tc:#e04848;--tl:#f3cccc;--tcard:#fff;--ttx:#5a2a2a',
 '<div style="background:#fff;border:3px solid #e04848;border-radius:10px;padding:12px 14px 8px">'
 '<div style="font-size:24px;font-weight:900;color:#e04848;letter-spacing:-1px">TO DO LIST</div>'
 '<div style="font-size:11px;color:#c77;margin-bottom:6px">오늘 꼭 할 일</div><div style="border-top:2px solid #e04848"></div>'
 + ck(8, 'g') + '<div style="text-align:right;margin-top:4px"><span style="display:inline-block;width:50px;height:50px;border-radius:50%;background:#e04848;color:#fff;font-weight:900;font-size:11px;line-height:50px;text-align:center;transform:rotate(-12deg)">DONE!</span></div></div>'))

T.append(('t_night', '밤하늘 감사',
 'background:radial-gradient(circle at 80% 6%,#3b4a8a,#1d2452 55%);background-color:#1d2452',
 '--tc:#fff3b0;--tl:#4b58a0;--tcard:rgba(255,255,255,.06);--ttx:#fff7d6',
 '<svg style="position:absolute;right:0;top:-6px;width:40px;height:40px" viewBox="0 0 46 46"><path d="M30 6a18 18 0 1 0 10 30A15 15 0 0 1 30 6z" fill="#fff3b0"/></svg>'
 '<div style="color:#fff3b0;font-size:21px;font-weight:700">오늘 밤 고마운 것들</div><div style="color:#aab3e6;font-size:10px;letter-spacing:2px;margin-bottom:10px">GOOD NIGHT NOTE</div>'
 + ''.join(f'<div class="tb" style="border:1.5px dashed #8c96d4;background:transparent;color:#fff3b0;margin-bottom:8px"><b style="color:#fff3b0">★ {n}</b><div class="tf tfm" data-tf="n{i}" style="min-height:36px;color:#fff7d6"></div></div>' for i, n in enumerate(['하나', '둘', '셋']))))

T.append(('t_kraft', '크라프트 여행',
 'background-color:#d9b98f;background-image:radial-gradient(rgba(120,80,40,.12) 1px,transparent 1.2px);background-size:6px 6px',
 '--tc:#6b4423;--tl:#d8c3a0;--tcard:#f6ecd8;--ttx:#5a3a1c',
 '<div style="background:#f6ecd8;border-radius:6px;padding:12px 14px;border:2px dashed #a8794a;position:relative">'
 '<div style="font-family:Georgia,serif;font-size:22px;color:#6b4423;font-weight:700">TRAVEL TICKET</div>'
 '<div class="tr2"><span>출발</span><div class="tf" data-tf="from"></div><span>→ 도착</span><div class="tf" data-tf="to"></div></div>'
 '<div class="tr2"><span>함께한 사람</span><div class="tf" data-tf="who"></div></div></div>'
 '<div style="display:flex;gap:10px;margin-top:10px"><div style="flex:1;background:#fffaf0;height:96px;transform:rotate(-2deg);padding:6px;box-shadow:0 2px 5px rgba(0,0,0,.15)"><div style="background:#e8dcc6;height:100%;display:flex;align-items:center;justify-content:center;color:#a8794a;font-size:10px">사진</div></div>'
 '<div style="flex:1;background:#fffaf0;height:96px;transform:rotate(2deg);padding:6px;box-shadow:0 2px 5px rgba(0,0,0,.15)"><div style="background:#e8dcc6;height:100%;display:flex;align-items:center;justify-content:center;color:#a8794a;font-size:10px">사진</div></div></div>'
 '<div style="font-size:12px;color:#6b4423;font-weight:700;margin:12px 0 0">오늘의 여행 이야기</div>'))

T.append(('t_mintweek', '민트 주간',
 'background-color:#f2fbf8;background-image:linear-gradient(#cdebe1 1px,transparent 1px),linear-gradient(90deg,#cdebe1 1px,transparent 1px);background-size:calc(var(--pw) * .0377) calc(var(--pw) * .0377)',
 '--tc:#2fa58a;--tl:#bfe3d7;--tcard:#fff;--ttx:#1f5a4c',
 '<div><span style="display:inline-block;background:#2fa58a;color:#fff;font-weight:900;font-size:17px;padding:5px 12px;border-radius:4px">WEEKLY</span></div>'
 + ''.join(f'<div style="display:flex;gap:7px;margin-top:6px"><b style="width:32px;flex:0 0 auto;background:{c};color:#fff;border-radius:6px;display:flex;align-items:center;justify-content:center;font-size:12px">{d}</b><div class="tf tfm" data-tf="w{i}" style="flex:1;background:#fff;border-radius:6px;border:1px solid #bfe3d7;min-height:34px;padding:5px 8px"></div></div>' for i, (d, c) in enumerate(zip(['월', '화', '수', '목', '금', '주말'], ['#2fa58a', '#45b89c', '#5cc9ad', '#76d4bb', '#8fdcc7', '#f5a25d'])))
 + '<div style="font-size:12px;color:#c08a2a;font-weight:700;margin-top:10px">이번 주 한 줄</div>'))

T.append(('t_spring', '스프링 루틴',
 'background-color:#fffbea;background-image:linear-gradient(90deg,#f6c344 0 calc(var(--pw) * .03),transparent calc(var(--pw) * .03))',
 '--tc:#c49a33;--tl:#f3e3b0;--tcard:transparent;--ttx:#6a4f10',
 '<div style="padding-left:6px"><div style="font-size:21px;font-weight:800;color:#8d6a1a">Daily Routine</div>'
 + ''.join(f'<div style="display:flex;gap:6px;align-items:flex-end;border-bottom:1px solid #f3e3b0;min-height:26px"><span style="width:38px;flex:0 0 auto;font-size:11px;color:#c49a33;padding-bottom:4px">{t}</span><div class="tf" data-tf="r{i}"></div></div>' for i, t in enumerate(['아침', '10시', '점심', '2시', '4시', '저녁', '밤']))
 + '<div class="tb" style="background:#fff;border:2px solid #f6c344;margin-top:10px"><b style="color:#8d6a1a">잘한 일 ✓</b><div class="tf tfm" data-tf="good" style="min-height:40px"></div></div></div>'))

T.append(('t_mono', '흑백 노트',
 'background-color:#fff',
 '--tc:#222;--tl:#d6d6d6;--tcard:transparent;--ttx:#222',
 '<div style="display:flex;justify-content:space-between;align-items:flex-end;border-bottom:3px solid #222;padding-bottom:5px"><div style="font-size:28px;font-weight:900;color:#222;letter-spacing:-1px">NOTE.</div><div style="font-size:10px;color:#777">DATE ___/___</div></div>'
 '<div style="display:flex;margin-top:10px;border:1.5px solid #222"><div style="flex:1;border-right:1.5px solid #222;padding:6px 8px"><b style="font-size:10px">KEYWORD</b><div class="tf tfm" data-tf="kw" style="min-height:70px"></div></div><div style="flex:1;padding:6px 8px"><b style="font-size:10px">IDEA</b><div class="tf tfm" data-tf="idea" style="min-height:70px"></div></div></div>'))

T.append(('t_melon', '수박 식단',
 'background-color:#fff;background-image:repeating-linear-gradient(90deg,#fff 0 calc(var(--pw) * .0485),#fff0f2 calc(var(--pw) * .0485) calc(var(--pw) * .097))',
 '--tc:#ff5a6e;--tl:#ffd6dc;--tcard:#fff;--ttx:#5a2a30',
 '<div style="text-align:center"><svg style="width:80px;height:42px" viewBox="0 0 90 48"><path d="M5 5a40 40 0 0 0 80 0z" fill="#3fae5f"/><path d="M10 5a35 35 0 0 0 70 0z" fill="#e9f7d9"/><path d="M14 5a31 31 0 0 0 62 0z" fill="#ff5a6e"/><g fill="#2b2b2b"><ellipse cx="32" cy="14" rx="1.6" ry="2.6"/><ellipse cx="45" cy="20" rx="1.6" ry="2.6"/><ellipse cx="58" cy="14" rx="1.6" ry="2.6"/><ellipse cx="40" cy="28" rx="1.6" ry="2.6"/><ellipse cx="51" cy="28" rx="1.6" ry="2.6"/></g></svg>'
 '<div style="font-size:20px;font-weight:900;color:#ff5a6e">오늘 뭐 먹었지?</div></div>'
 + ''.join(f'<div style="display:flex;border-radius:10px;overflow:hidden;border:2px solid {c};margin-top:7px"><b style="width:50px;flex:0 0 auto;background:{c};color:#fff;display:flex;align-items:center;justify-content:center;font-size:12px">{m}</b><div class="tf tfm" data-tf="m{i}" style="flex:1;background:#fff;min-height:34px;padding:5px 8px"></div></div>' for i, (m, c) in enumerate(zip(['아침', '점심', '저녁', '간식'], ['#3fae5f', '#ff5a6e', '#3fae5f', '#ff5a6e'])))))

T.append(('t_cloud', '구름 성장',
 'background:linear-gradient(#9fd3f5,#d9effc calc(var(--pw) * .7),#fff calc(var(--pw) * 1.2));background-color:#fff',
 '--tc:#2b6ea6;--tl:#dcecf7;--tcard:#fff;--ttx:#1f4a70',
 '<svg style="position:absolute;left:-26px;top:-10px;width:120px;height:52px" viewBox="0 0 140 60"><path d="M20 50a18 18 0 0 1 10-34 24 24 0 0 1 44-4 18 18 0 0 1 30 14 14 14 0 0 1 6 24z" fill="#fff"/></svg>'
 '<svg style="position:absolute;right:-20px;top:34px;width:96px;height:42px" viewBox="0 0 140 60"><path d="M20 50a18 18 0 0 1 10-34 24 24 0 0 1 44-4 18 18 0 0 1 30 14 14 14 0 0 1 6 24z" fill="#fff"/></svg>'
 '<div style="position:relative;text-align:center;font-size:21px;font-weight:900;color:#2b6ea6">쑥쑥 자라는 날</div>'
 '<div style="position:relative;display:flex;gap:8px;margin-top:44px">'
 + ''.join(f'<div style="flex:1;background:#fff;border-radius:14px;padding:6px 8px;text-align:center;box-shadow:0 3px 8px rgba(43,110,166,.15)"><b style="font-size:11px;color:#2b6ea6">{n}</b><div class="tf" data-tf="g{i}" data-ph="{u}" style="text-align:center"></div></div>' for i, (n, u) in enumerate([('키', 'cm'), ('몸무게', 'kg'), ('이', '개')]))
 + '</div><div style="font-size:12px;color:#2b6ea6;font-weight:700;margin-top:12px">오늘 새로 한 것 ☁</div>'))

# ---------- 첫 번째 묶음 (파스텔) ----------
P = '--tc:#b49be0;--tl:#e9dff4;--tcard:transparent;--ttx:#5d4a7e'
T.append(('a_routine', '파스텔 루틴', 'background-color:#fffaf3', P,
 '<div class="th">오늘의 루틴 ☁</div><div class="ts">DAILY ROUTINE</div><div style="display:flex;gap:8px;margin-top:8px">'
 '<div class="tb" style="flex:1;background:#fff1f6"><b>꼭 할 일</b>' + ck(6, 'r') + '</div>'
 '<div class="tb" style="flex:1;background:#eef6ff"><b>시간표</b>' + ''.join(f'<div style="display:flex;gap:4px;align-items:flex-end;border-bottom:1px dashed #d6e4f6;min-height:22px"><span style="font-size:10px;color:#9db6d8;width:24px;flex:0 0 auto">{t}</span><div class="tf" data-tf="h{i}"></div></div>' for i, t in enumerate(['7시', '9시', '11시', '1시', '3시', '5시', '7시']))
 + '</div></div><div class="tw" style="margin-top:8px">물 ' + ''.join(f'<i class="tc tdrop" data-ck="w{i}"></i>' for i in range(8)) + '</div><div class="tt">메모</div>'))
T.append(('a_todo', '파스텔 할 일', 'background-color:#fff;background-image:radial-gradient(#f3e3ee 1.2px,transparent 1.3px);background-size:calc(var(--pw) * .043) calc(var(--pw) * .043)', P,
 '<div><span style="background:#ffe3ee;border-radius:999px;padding:6px 14px;display:inline-block" class="th">To Do ♡</span></div><div style="margin-top:8px">' + ck(10, 't') + '</div><div class="tt">잊지 말기!</div>'))
T.append(('a_week', '파스텔 주간', 'background-color:#fbf8ff', P,
 '<div class="th">이번 주 <span class="ts">WEEKLY</span></div><div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px">'
 + ''.join(f'<div class="tb" style="width:calc(50% - 3px);box-sizing:border-box;background:#fff;border:1.5px solid {c}"><b>{d}</b><div class="tf tfm" data-tf="d{i}" style="min-height:52px"></div></div>' for i, (d, c) in enumerate(zip(['월', '화', '수', '목', '금', '토·일'], ['#e6dcf6', '#f6d6e4', '#f6e6b5', '#cdeedf', '#cfe4fa', '#e6dcf6'])))
 + '</div><div class="tt">이번 주 목표</div>'))
T.append(('a_travel', '파스텔 여행', 'background-color:#f2f9ff', P,
 '<div style="display:flex;align-items:center;gap:8px"><svg style="width:36px;height:36px" viewBox="0 0 40 40"><rect x="6" y="12" width="28" height="22" rx="5" fill="#ffd9e6" stroke="#8a76ad" stroke-width="2"/><path d="M15 12V8h10v4" fill="none" stroke="#8a76ad" stroke-width="2"/><path d="M6 21h28" stroke="#8a76ad" stroke-width="2"/></svg><div><div class="th">여행 준비</div><div class="ts">TRAVEL CHECK</div></div></div>'
 '<div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">' + ''.join(f'<div class="tb" style="width:calc(50% - 4px);box-sizing:border-box;background:#fff"><b>{n}</b>' + ck(4, f'v{j}') + '</div>' for j, n in enumerate(['옷·짐', '아이 짐', '세면·약', '꼭 챙길 것'])) + '</div><div class="tt">여행 메모</div>'))
T.append(('a_thanks', '파스텔 감사', 'background-color:#fff6f9', P,
 '<div class="th">오늘 고마운 일 <span style="color:#f3a9c7">♥</span></div><div class="ts">THANKFUL DIARY</div>'
 + ''.join(f'<div class="tb" style="background:#fff;border:1.5px dashed #f6c7da;margin-top:8px"><b><span style="color:#f3a9c7">♥</span> {n}</b><div class="tf tfm" data-tf="k{i}" style="min-height:30px"></div></div>' for i, n in enumerate(['하나', '둘', '셋'])) + '<div class="tt">오늘 나에게 한마디</div>'))
T.append(('a_scrap', '사진 스크랩', 'background-color:#f6f3ee', '--tc:#a8794a;--tl:#e7ded2;--tcard:transparent;--ttx:#6b5040',
 '<div class="th" style="color:#8a6f5a">우리의 하루</div><div class="ts">PHOTO SCRAP</div><div style="position:relative;height:200px">'
 '<div style="position:absolute;left:2px;top:8px;width:140px;height:156px;background:#fff;transform:rotate(-5deg);box-shadow:0 3px 8px rgba(0,0,0,.08);padding:8px;box-sizing:border-box"><div style="background:#efe9f6;height:108px"></div><div class="tf" data-tf="c1" data-ph="한 줄"></div><span style="position:absolute;top:-8px;left:40px;width:56px;height:16px;background:rgba(243,169,199,.55)"></span></div>'
 '<div style="position:absolute;right:2px;top:40px;width:140px;height:156px;background:#fff;transform:rotate(4deg);box-shadow:0 3px 8px rgba(0,0,0,.08);padding:8px;box-sizing:border-box"><div style="background:#fdeef3;height:108px"></div><div class="tf" data-tf="c2" data-ph="한 줄"></div><span style="position:absolute;top:-8px;left:40px;width:56px;height:16px;background:rgba(156,200,242,.55)"></span></div></div>'))
T.append(('a_food', '파스텔 식단', 'background-color:#fffdf4', P,
 '<div class="th">오늘 뭐 먹었지? 🍚</div><div class="ts">FOOD DIARY</div><div style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">'
 + ''.join(f'<div class="tb" style="width:calc(50% - 4px);box-sizing:border-box;background:{c}"><b>{n}</b><div class="tf tfm" data-tf="f{i}" style="min-height:62px"></div></div>' for i, (n, c) in enumerate(zip(['아침 ☀', '점심 🍱', '저녁 🌙', '간식 🍓'], ['#fff3d6', '#ffe8ef', '#e9f4ff', '#eaf7ef'])))
 + '</div><div class="tt">제일 맛있었던 것</div>'))
T.append(('a_grow', '파스텔 성장', 'background-color:#f4fbf7', '--tc:#7cc4a0;--tl:#d6ecdf;--tcard:transparent;--ttx:#3f6e5d',
 '<div class="th">오늘 우리 아기 🌱</div><div class="ts">GROWING DIARY</div><div style="display:flex;gap:8px;margin-top:8px">'
 + ''.join(f'<div class="tb" style="flex:1;background:#fff;text-align:center"><b>{n}</b><div class="tf" data-tf="g{i}" data-ph="{u}" style="text-align:center"></div></div>' for i, (n, u) in enumerate([('키', 'cm'), ('몸무게', 'kg')]))
 + '</div>' + box('first', '오늘 처음 해 본 것 ⭐', 40, 'background:#fffbe3;margin-top:8px') + box('smile', '제일 많이 웃은 순간', 40, 'background:#fff1f6;margin-top:8px') + '<div class="tt">엄마·아빠가 하고 싶은 말</div>'))
T.append(('a_book', '책 읽기', 'background-color:#fbf7ff', P,
 '<div style="display:flex;gap:12px;align-items:center"><svg style="width:46px;height:58px;flex:0 0 auto" viewBox="0 0 56 70"><rect x="6" y="4" width="44" height="62" rx="5" fill="#e3d6f7" stroke="#8a76ad" stroke-width="2"/><path d="M14 4v62" stroke="#8a76ad" stroke-width="2"/><path d="M38 4v16l5-4 5 4V4" fill="#f3a9c7"/></svg>'
 '<div style="flex:1"><div class="th">책 읽은 날</div><div class="tr2"><span>제목</span><div class="tf" data-tf="title"></div></div><div class="tr2"><span>지은이</span><div class="tf" data-tf="by"></div></div></div></div>'
 '<div class="tw" style="margin-top:8px">별점 ' + ''.join(f'<i class="tc tstar" data-ck="s{i}"></i>' for i in range(5)) + '</div>'
 + box('quote', '기억에 남는 문장', 40, 'background:#fff;border:1.5px solid #ece3f6;margin-top:8px') + '<div class="tt">느낀 점</div>'))

# ---------- 공통 모양 ----------
BASE = '''
.dy-tpl{position:relative;z-index:1;font-size:calc(var(--pw) * .026954);line-height:1.35;color:var(--ttx,#5d4a7e);margin-bottom:calc(var(--pw) * .02);word-break:keep-all}
.dy-tpl *{box-sizing:border-box}
.dy-tpl b{font-weight:700}
.dy-tpl .th{font-size:1.9em;font-weight:700;letter-spacing:-.04em;color:#6c4fa3}
.dy-tpl .ts{font-size:1em;color:#a594bf;letter-spacing:.05em;font-weight:400}
.dy-tpl .tt{font-size:1.2em;font-weight:700;margin-top:1em;color:var(--tc)}
.dy-tpl .tb{border-radius:1.2em;padding:.7em .9em;font-size:1em}
.dy-tpl .tb>b{display:block;font-size:1.15em;margin-bottom:.2em;color:inherit}
.dy-tpl .tr{display:flex;align-items:center;gap:.7em;min-height:2.6em;border-bottom:1px dashed var(--tl)}
.dy-tpl .tr2{display:flex;align-items:flex-end;gap:.5em;margin-top:.5em;font-size:1.05em}
.dy-tpl .tr2 span{flex:0 0 auto;opacity:.75}
.dy-tpl .tr2 .tf{border-bottom:1px solid var(--tl)}
.dy-tpl .tw{display:flex;align-items:center;gap:.5em;font-size:1.1em}
.dy-tpl .tf{flex:1;min-width:0;min-height:1.6em;font-size:1.25em;line-height:1.45;outline:none;white-space:pre-wrap;overflow-wrap:anywhere;color:var(--ttx)}
.dy-tpl .tfm{display:block}
.dy-tpl [contenteditable="true"].tf{background:rgba(255,255,255,.35);border-radius:.4em}
.dy-tpl .tf:empty::before{content:attr(data-ph);opacity:.4}
.dy-tpl .tc{flex:0 0 auto;width:1.35em;height:1.35em;border:.16em solid var(--tc);border-radius:.3em;cursor:pointer;position:relative;display:inline-block;-webkit-tap-highlight-color:transparent}
.dy-tpl .tc.on{background:var(--tc)}
.dy-tpl .tc.on::after{content:'';position:absolute;left:.32em;top:.08em;width:.38em;height:.7em;border:solid #fff;border-width:0 .16em .16em 0;transform:rotate(45deg)}
.dy-tpl .tc.tdrop{border-radius:50% 50% 50% 0;transform:rotate(-45deg);width:1.2em;height:1.2em;border-color:#9fd0f0}
.dy-tpl .tc.tdrop.on{background:#9fd0f0}.dy-tpl .tc.tdrop.on::after{display:none}
.dy-tpl .tc.tstar{border:0;width:1.5em;height:1.5em;background:none!important;clip-path:none}
.dy-tpl .tc.tstar::before{content:'☆';font-size:1.5em;line-height:1;color:#f2c84b;position:absolute;left:0;top:-.1em}
.dy-tpl .tc.tstar.on::before{content:'★'}.dy-tpl .tc.tstar.on::after{display:none}
.dy-tplp .dy-txt,.dy-tplp .dy-ta{color:var(--ttx);background:var(--tcard,transparent) repeating-linear-gradient(transparent 0 calc(var(--pw) * .07547 - 1px),var(--tl) calc(var(--pw) * .07547 - 1px) calc(var(--pw) * .07547));border-radius:calc(var(--pw) * .02);padding:0 calc(var(--pw) * .015)}
.dy-pp.dy-tplp{background-size:auto!important}
'''

def build():
    css = ['/* 일기 종이 템플릿 (templates.py 로 만듦) */', BASE]
    js = {}
    for tid, name, bg, var, html in T:
        css.append(f'.dy-p-{tid}{{{bg};{var};border:1px solid rgba(0,0,0,.06)}}')
        js[tid] = [name, em(html)]
    open(os.path.join(ROOT, 'css', '150-templates.css'), 'w', encoding='utf8').write('\n'.join(css) + '\n')
    open(os.path.join(ROOT, 'js', '151-templates.js'), 'w', encoding='utf8').write('\n/* 일기 종이 템플릿 (templates.py 로 만듦) */\nwindow.DY_TPL=' + json.dumps(js, ensure_ascii=False) + ';\n')
    print('템플릿', len(T), '개')

if __name__ == '__main__':
    build()


(function(){
 const $=id=>document.getElementById(id);
 const E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const R=(k,d)=>{try{if(typeof read==='function')return read(k,d)}catch(e){}try{const v=JSON.parse(localStorage.getItem('family_'+k)||'null');return v==null?d:v}catch(e){return d}};
 const S=(k,v)=>{try{if(typeof save==='function')return save(k,v)}catch(e){}localStorage.setItem('family_'+k,JSON.stringify(v))};
 const T=m=>{try{window.toast&&toast(m)}catch(e){}};
 const DK=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 const TD=()=>DK(new Date());
 const AD=(ymd,n,u)=>{const d=new Date((ymd||TD())+'T12:00');if(u==='m')d.setMonth(d.getMonth()+n);else d.setDate(d.getDate()+n);return DK(d)};
 const DD=(a,b)=>Math.round((new Date(b+'T12:00')-new Date(a+'T12:00'))/864e5);
 const MD=ymd=>ymd?(+ymd.slice(5,7))+'.'+(+ymd.slice(8,10)):'';

 /* ---------- 그림 (앱 파스텔 톤) ---------- */
 const SV=b=>`<svg viewBox="0 0 48 48" fill="none" stroke="#8b6fc9" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${b}</svg>`;
 const L='#e6dcfa',P='#f8d3e3',Y='#fbe6a8',W='#fff',G='#cfe8c6',B='#dbe8f8';
 const IC={
  egg:SV(`<path d="M24 7c7 0 12 10 12 18a12 12 0 0 1-24 0c0-8 5-18 12-18z" fill="${W}" transform="rotate(-8 24 26)"/><circle cx="24.5" cy="28" r="5.5" fill="${Y}" stroke="none"/><path d="M18 17q1.5-3 4-4" stroke="${L}"/>`),
  dairy:SV(`<path d="M15 17l3-8h12l3 8v23H15z" fill="${W}"/><path d="M15 25h18v15H15z" fill="${L}" stroke="none"/><path d="M15 17l3-8h12l3 8v23H15zM15 17h18"/><path d="M24 33.5c-2.5-2-4-3.2-4-4.7 0-1.3 1-2.1 2-2.1.9 0 1.6.5 2 1.2.4-.7 1.1-1.2 2-1.2 1 0 2 .8 2 2.1 0 1.5-1.5 2.7-4 4.7z" fill="${P}" stroke="none"/>`),
  meat:SV(`<path d="M19 26l-8.5 8.5" stroke="#8b6fc9" stroke-width="8.5"/><path d="M19 26l-8.5 8.5" stroke="#fff8ec" stroke-width="5"/><circle cx="7.5" cy="34" r="3.6" fill="#fff8ec"/><circle cx="11" cy="39.5" r="3.6" fill="#fff8ec"/><path d="M24 7c8-3.5 18 2 18 11 0 7-6 12-12 13-3 .5-6 2-8 4l-6-6c2-2 3.5-5 4-8 .5-6 1.5-12 4-14z" fill="#f4b49c"/><path d="M28 12c4-1.5 8 1 8.5 5" stroke="#fff" stroke-width="2.6"/><path d="M33 24c2 0 3.5-1 4-2.5" stroke="#e58f78" stroke-width="2"/>`),
  proc:SV(`<path d="M24 4v40" stroke="#c9a77a" stroke-width="2.6"/><path d="M16 10q4-2 8 0t8 0v8q-4 2-8 0t-8 0z" fill="#fbe6a8"/><path d="M16 21q4-2 8 0t8 0v8q-4 2-8 0t-8 0z" fill="${P}"/><path d="M16 32q4-2 8 0t8 0v6q-4 2-8 0t-8 0z" fill="#fbe6a8"/>`),
  sea:SV(`<path d="M7 24c5-7 13-9 21-5l9-6v22l-9-6c-8 4-16 2-21-5z" fill="${L}"/><circle cx="15" cy="22.5" r="1.6" fill="#8b6fc9" stroke="none"/><path d="M21 24q3 3 6 0" stroke="${P}" stroke-width="2.6"/>`),
  veg:SV(`<path d="M30 17C36 22 23 40 11 42 12 30 24 14 30 17z" fill="${Y}"/><path d="M21 28l4 1.5M18 34l4 1" stroke="${W}" stroke-width="2.6"/><path d="M31 15c-1-6 3-9 8-9 0 4-3 8-8 9z" fill="${G}"/><path d="M31 15c-5-5-4-9-1-11 3 3 3 7 1 11z" fill="${G}"/>`),
  fruit:SV(`<path d="M24 15c-6-4-15 0-15 9s6 17 11 17c2 0 2.5-1 4-1s2 1 4 1c5 0 11-8 11-17s-9-13-15-9z" fill="${P}"/><path d="M24 15q0-5 4-8" /><path d="M28 11c3-3 7-3 9-1-3 3-6 3-9 1z" fill="${G}"/><path d="M15 22q1-3 4-4" stroke="${W}" stroke-width="2.6"/>`),
  kimchi:SV(`<path d="M13 14h22v4c3 2 4 5 4 9v10a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4V27c0-4 1-7 4-9z" fill="${W}"/><path d="M11 29h26v8a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2z" fill="${P}" stroke="none"/><rect x="12" y="8" width="24" height="6" rx="2" fill="${L}"/>`),
  side:SV(`<path d="M7 27h34c0 8-8 13-17 13S7 35 7 27z" fill="${L}"/><path d="M10 27c1-8 27-8 28 0" fill="${Y}"/><path d="M24 15v4"/><circle cx="24" cy="13.5" r="2" fill="${W}"/>`),
  soup:SV(`<path d="M8 22h32v8c0 7-6 11-12 11h-8c-6 0-12-4-12-11z" fill="${P}"/><path d="M4 22h4M40 22h4"/><path d="M18 8q-3 3 0 6M26 7q-3 3 0 7M33 9q-2.5 3 0 6" stroke="#b9a6e6"/>`),
  grain:SV(`<path d="M7 24h34c0 9-7 15-17 15S7 33 7 24z" fill="${L}"/><path d="M10 24c0-6 6-10 14-10s14 4 14 10" fill="${W}"/><path d="M17 19l1 1M23 17l1 1M29 19l1 1M21 21l1 1" stroke="#c9b8ea"/><path d="M15 42h18"/>`),
  baby:SV(`<path d="M8 24h32c0 9-7 15-16 15S8 33 8 24z" fill="${L}"/><path d="M11 24c2-5 24-5 26 0" fill="${Y}"/><path d="M30 8c3 0 4 3 3 5l-5 9" /><ellipse cx="31.5" cy="9" rx="3" ry="4" fill="${W}" transform="rotate(25 31.5 9)"/><circle cx="19" cy="21" r="1.3" fill="#f2a5c0" stroke="none"/>`),
  bread:SV(`<path d="M10 21c0-6 6-10 14-10s14 4 14 10c0 2-1.3 3.3-3 3.8V39H13V24.8c-1.7-.5-3-1.8-3-3.8z" fill="${Y}"/><path d="M18 19q2 2 1 4M27 18q2 2 1 4" stroke="${W}" stroke-width="2.6"/>`),
  mealkit:SV(`<rect x="8" y="17" width="32" height="21" rx="5" fill="${Y}"/><path d="M8 24h32" /><rect x="8" y="17" width="32" height="21" rx="5"/><path d="M17 11q-2 3 0 5M24 9q-2 3 0 7M31 11q-2 3 0 5" stroke="#b9a6e6"/><circle cx="18" cy="31" r="2.2" fill="${P}" stroke="none"/><circle cx="26" cy="31" r="2.2" fill="${G}" stroke="none"/>`),
  ready:SV(`<path d="M19 11q-2 2.5 0 5M25 9.5q-2 3 0 6" stroke="#c9b6ec" stroke-width="2"/><path d="M8 22h32l-2.6 14.5a3.5 3.5 0 0 1-3.4 2.9H14a3.5 3.5 0 0 1-3.4-2.9z" fill="${W}"/><path d="M9.4 30h29.2l-1.2 6.5a3.5 3.5 0 0 1-3.4 2.9H14a3.5 3.5 0 0 1-3.4-2.9z" fill="${P}" stroke="none"/><path d="M8 22h32l-2.6 14.5a3.5 3.5 0 0 1-3.4 2.9H14a3.5 3.5 0 0 1-3.4-2.9z"/><path d="M10 22q2-5 7-5q3-2.6 7-.5q4-2.2 7 .5q5 0 7 5" fill="${W}"/><path d="M15 20.6l1.4-.7M20.5 18.8l1.4.4M26.5 18.9l1.3-.6M31.5 20.3l1.4.4" stroke="#d8cbea" stroke-width="1.6"/><path d="M30 22l6-9 5 3.2-3.6 5.8" fill="${B}" stroke-width="2"/><circle cx="20.5" cy="34" r="1.1" fill="#8b6fc9" stroke="none"/><circle cx="27.5" cy="34" r="1.1" fill="#8b6fc9" stroke="none"/><path d="M22.6 35.6q1.4 1.1 2.8 0" stroke-width="1.4"/>`),
  noodle:SV(`<path d="M7 23h34c0 9-7 15-17 15S7 32 7 23z" fill="${P}"/><path d="M12 23c0-5 2-9 4-9s2 4 4 4 2-6 4-6 2 6 4 6 2-4 4-4 2 4 4 9" fill="${Y}"/><path d="M31 5l-7 15M37 7l-9 13" stroke-width="2"/><path d="M15 42h18"/>`),
  alcohol:SV(`<path d="M14 5h6v8c3 1.5 4 4 4 7v19a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2V20c0-3 1-5.5 4-7z" fill="${L}"/><path d="M10 25h14v8H10z" fill="${P}" stroke="none"/><path d="M14 5h6v8c3 1.5 4 4 4 7v19a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2V20c0-3 1-5.5 4-7z"/><path d="M29 22h11l-1 6a4.5 4.5 0 0 1-9 0z" fill="${Y}"/><path d="M34.5 32.5V40M31 40h7"/>`),
  frozen:SV(`<rect x="9" y="9" width="30" height="30" rx="8" fill="${B}" transform="rotate(-4 24 24)"/><path d="M24 15v18M16.5 19.5l15 9M31.5 19.5l-15 9" stroke="#7d9fd0"/>`),
  ice:SV(`<path d="M15 25l8 17.2q1 1.8 2 0L33 25z" fill="#f7d8a4"/><path d="M19.5 26l7 12M28.5 26l-7 12" stroke="#dba869" stroke-width="1.8"/><path d="M12.5 21.5C12.5 12.5 17 6 24 6s11.5 6.5 11.5 15.5q0 4.3-3.6 4.3-2 0-3-1.6-1.3 3.6-4.6 3.6t-4.6-3.4q-1 1.4-3.2 1.4-4 0-4-4.3z" fill="${P}"/><path d="M17.5 17q1-4.4 4.6-6" stroke="${W}" stroke-width="2.6"/><path d="M27 12.5l1.6.9M30 18.5l-.4 1.8M23.5 18.5l1.6-.8" stroke="#f0c04f" stroke-width="2.2"/>`),
  drink:SV(`<path d="M14 15h20l-3 26H17z" fill="${W}"/><path d="M15.5 24h17l-1.8 17H17.3z" fill="${Y}" stroke="none"/><path d="M14 15h20l-3 26H17z"/><path d="M27 15l4-9h4"/>`),
  sauce:SV(`<path d="M20 6h8v7c4 2 6 5 6 10v15a3 3 0 0 1-3 3H17a3 3 0 0 1-3-3V23c0-5 2-8 6-10z" fill="${P}"/><path d="M19 27h10" stroke="${W}" stroke-width="2.6"/><path d="M20 6h8"/>`),
  snack:SV(`<circle cx="24" cy="24" r="15" fill="${Y}"/><circle cx="19" cy="19" r="2" fill="#b98a3a" stroke="none"/><circle cx="28" cy="18" r="2" fill="#b98a3a" stroke="none"/><circle cx="27" cy="29" r="2" fill="#b98a3a" stroke="none"/><circle cx="18" cy="28" r="1.6" fill="#b98a3a" stroke="none"/>`),
  can:SV(`<path d="M6 19v12c0 3.3 8.1 6 18 6s18-2.7 18-6V19" fill="${L}"/><path d="M6 23.5c0 3.3 8.1 6 18 6s18-2.7 18-6v4.5c0 3.3-8.1 6-18 6S6 31.3 6 28z" fill="${P}" stroke="none"/><path d="M6 19v12c0 3.3 8.1 6 18 6s18-2.7 18-6V19"/><ellipse cx="24" cy="19" rx="18" ry="6" fill="${W}"/><ellipse cx="24" cy="19" rx="13" ry="3.6" stroke="#c9b8ea" stroke-width="1.6"/><path d="M29 17.5l4-1.2" stroke-width="2"/>`),
  etc:SV(`<path d="M8 16l16-8 16 8v17l-16 8-16-8z" fill="${L}"/><path d="M8 16l16 8 16-8M24 24v17"/><path d="M16 12l16 8" stroke="${W}" stroke-width="2.6"/>`),
  fr:SV(`<rect x="12" y="5" width="24" height="38" rx="6" fill="${L}"/><path d="M12 19h24"/><path d="M17 11v4M17 24v7"/><circle cx="29" cy="31" r="3" fill="${P}" stroke="none"/>`),
  fz:SV(`<circle cx="24" cy="24" r="17" fill="${B}" stroke="none"/><path d="M24 11v26M12.7 17.5l22.6 13M35.3 17.5l-22.6 13" stroke="#7d9fd0"/><path d="M20.5 13l3.5 3 3.5-3M20.5 35l3.5-3 3.5 3" stroke="#7d9fd0"/>`),
  kc:SV(`<path d="M13 14h22v4c3 2 4 5 4 9v10a4 4 0 0 1-4 4H13a4 4 0 0 1-4-4V27c0-4 1-7 4-9z" fill="${W}"/><path d="M11 29h26v8a2 2 0 0 1-2 2H13a2 2 0 0 1-2-2z" fill="${P}" stroke="none"/><rect x="12" y="8" width="24" height="6" rx="2" fill="${L}"/>`),
  rt:SV(`<path d="M7 20h34l-3 18a3 3 0 0 1-3 2.5H13a3 3 0 0 1-3-2.5z" fill="${Y}"/><path d="M15 20l6-12M33 20l-6-12"/><path d="M17 27v7M24 27v7M31 27v7" stroke="${W}" stroke-width="2.6"/>`)};
 /* 음식 그림: 보라 선은 그대로, 채우는 색만 살짝 그 음식답게 */
 (()=>{const M={dairy:{[L]:'#dceafa'},sea:{[L]:'#d3e7f6'},veg:{[Y]:'#ffd2ad'},fruit:{[P]:'#ffc9cf'},kimchi:{[P]:'#ffc6b8'},soup:{[P]:'#ffd9c6'},grain:{[L]:'#f1ead9'},
  bread:{[Y]:'#f7d8a4'},mealkit:{[Y]:'#e8f0cc'},ready:{[L]:'#fde6c9'},noodle:{[P]:'#fde3cc'},alcohol:{[L]:'#d9efe3'},drink:{[Y]:'#ffdc9e'},sauce:{[P]:'#ffcabd'},can:{[L]:'#e4e9f0'},side:{[L]:'#f2e6d3'}};
  Object.entries(M).forEach(([k,rp])=>{if(!IC[k])return;let v=IC[k];Object.entries(rp).forEach(([a,b])=>{v=v.split('"'+a+'"').join('"'+b+'"')});IC[k]=v})})();
 /* ---------- 칸·분류 ---------- */
 const PL=[['fr','냉장실'],['fz','냉동실'],['kc','김치냉장고'],['rt','실온']],PN=k=>(PL.find(p=>p[0]===k)||PL[0])[1];
 const OLD={fr:14,fz:90,kc:60,rt:30};
 const RO=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return w+((c>=0&&c<11172&&c%28&&c%28!==8)?'으로':'로')};
 /* 분류 → 칸별 보관 기간(일) [냉장, 냉동, 김치냉장고, 실온] · 0 = 그 칸에 안 맞음 */
 const ICE=/아이스\s*크림|아이스\s*(바|콘)|빙수|젤라[또토]|샤베트|셔벗|소르베|하겐다즈|메로나|비비빅|(누가|돼지|죠스|스크류|수박|쌍쌍)바$|싸만코|(월드|부라보|구구)콘|투게더|설레임|폴라포|탱크보이|더위사냥|빠삐코|빵빠레/;
 const CATS=[
  ['baby','이유식',[2,14,2,0],/이유식|죽$|미음|퓨레|퓌레|아기 ?반찬|유아식/],
  ['egg','계란',[21,0,21,7],/계란|달걀|메추리/],
  ['dairy','유제품',[7,30,7,0],/우유|두유|요거트|요구르트|요플레|치즈|버터|생크림|크림치즈/],
  ['meat','고기',[3,90,4,0],/소고기|돼지|삼겹|목살|갈비|불고기|등심|안심|차돌|고기|닭|오리|육포/],
  ['sea','해산물',[2,90,2,0],/연어|고등어|갈치|생선|오징어|새우|조개|굴$|낙지|문어|회$|전복|멸치|명태|동태|게$|꽃게/],
  ['proc','가공식품',[5,60,5,0],/어묵|오뎅|맛살|햄$|햄\s|소시지|비엔나|베이컨|스팸|두부|유부|곤약|묵$/],
  ['veg','채소',[7,30,10,5],/상추|고사리|두릅|달래|냉이|쑥갓|미나리|깻잎|시금치|부추|청경채|쌈|샐러드|양상추|애호박|호박|오이|가지|파프리카|피망|고추|버섯|브로콜리|양배추|배추|무$|당근|연근|우엉|파$|대파|쪽파|마늘|생강|양파|감자|고구마|콩나물|숙주|채소|야채/],
  ['fruit','과일',[7,60,10,4],/딸기|블루베리|체리|포도|샤인|사과|배$|귤|오렌지|한라봉|레몬|바나나|수박|참외|멜론|토마토|아보카도|키위|복숭아|망고|과일/],
  ['kimchi','김치·절임',[60,0,180,2],/김치|깍두기|섞박지|동치미|열무|총각|장아찌|젓갈|피클|단무지/],
  ['side','반찬',[4,30,5,0],/반찬|볶음|무침|조림|나물|전$|부침|잡채|계란말이/],
  ['soup','국·찌개',[3,30,3,0],/국$|찌개|탕$|수프|스프|카레|짜장|육수/],
  ['grain','밥',[3,30,3,1],/밥$|볶음밥|주먹밥|쌀|잡곡|현미|누룽지/],
  ['noodle','면',[3,30,3,180],/국수|면$|파스타|라면|우동|소면|냉면|쫄면|스파게티/],
  ['bread','빵',[4,30,4,3],/빵|식빵|베이글|케이크|케익|머핀|와플|크로와상|도넛|토스트/],
  ['mealkit','밀키트',[3,30,3,0],/밀키트|볶음밥 ?키트/],
  ['ready','간편식',[5,90,5,180],/간편식|즉석|컵밥|햇반|도시락|레토르트|삼각김밥|컵라면|간편/],
  ['frozen','냉동식품',[2,180,2,0],/만두|돈까스|너겟|동그랑땡|떡갈비|냉동|얼음|피자/],
  ['ice','아이스크림',[1,365,1,0],ICE],
  ['drink','음료',[7,0,7,30],/주스|음료|식혜|콜라|사이다|생수|커피|탄산|우롱|차$/],
  ['alcohol','술',[30,0,30,365],/술$|소주|맥주|와인|막걸리|양주|위스키|사케|하이볼|청주|매실주|샴페인/],
  ['sauce','소스·양념',[90,0,90,180],/소스|케첩|마요|드레싱|잼|고추장|된장|쌈장|간장|식초|참기름|들기름|올리브|꿀|설탕|소금|양념|조미료|맛술/],
  ['snack','간식',[14,60,14,60],/떡(?!갈비)|과자|시리얼|초콜릿|초코|쿠키|젤리|사탕|분유|견과|간식|푸딩/],
  ['can','통조림',[3,0,3,365],/통조림|참치캔|캔$|옥수수캔|꽁치캔|골뱅이/],
  ['etc','기타',[5,60,14,14],null]];
 const CN=k=>CATS.find(c=>c[0]===k)||CATS[CATS.length-1];
 const catList=()=>{let o=[];try{o=R('fridgeCatOrder',[])||[]}catch(e){}const ks=o.filter(k=>CATS.some(c=>c[0]===k));CATS.forEach(c=>{if(!ks.includes(c[0])){const i=CATS.indexOf(c);ks.splice(Math.min(i,ks.length),0,c[0])}});return ks.map(k=>CN(k))};
 /* 이름이 더 구체적이면 그쪽 기간을 우선 [이름, 냉장, 냉동, 김치, 실온] */
 const SHELF=[
  [/이유식/,2,10,2,0],[/다진|간 ?고기/,1,60,1,0],[/닭|오리/,2,90,2,0],[/햄|소시지|베이컨|스팸/,7,60,7,0],[/어묵|맛살/,5,60,5,0],
  [/요거트|요구르트|요플레/,10,0,10,0],[/치즈/,21,90,21,0],[/버터/,60,180,60,0],[/두부|순두부|유부/,5,30,5,0],[/콩나물|숙주/,3,0,3,0],
  [ICE,0,365,0,0],[/얼음/,0,365,0,0],[/떡/,2,60,2,1],[/빵|식빵|베이글/,5,30,5,3],[/라면|국수|파스타|쌀|잡곡|현미|밀가루/,0,0,0,180],
  [/딸기|블루베리|체리|산딸기/,3,60,3,1],[/사과|배$/,30,0,30,7],[/귤|오렌지|한라봉|레몬/,14,0,14,10],[/바나나/,0,30,0,5],[/수박|참외|멜론/,5,0,5,2],
  [/상추|깻잎|시금치|부추|청경채|쌈|샐러드|양상추/,4,0,4,0],[/버섯|브로콜리/,5,30,5,0],[/양배추|배추|무$/,14,0,21,3],[/당근|연근|우엉/,14,30,14,3],[/대파|쪽파|파$/,10,60,10,0],[/마늘|생강/,14,90,14,7],[/양파|감자|고구마/,30,0,30,21]];
 const PI={fr:0,fz:1,kc:2,rt:3};
 const catOf=n=>{n=(n||'').trim();if(/^(오뎅|어묵|맛살)$/.test(n))return 'proc';if(/김치|깍두기|섞박지|동치미|소박이|묵은지/.test(n)&&!/볶음밥|만두|전$/.test(n))return 'kimchi';if(ICE.test(n))return 'ice';if(/튀김|볶음밥|피자|돈가스|돈까스|너겟|해시\s*브라운|핫도그|만두|동그랑땡|떡갈비|크로켓|고로케|호떡|붕어빵|치킨|군고구마|칵테일\s*새우|꼬치/.test(n))return 'frozen';const c=CATS.find(c=>c[3]&&c[3].test(n));return c?c[0]:''};
 function sugg(name,cat,place){const n=(name||'').trim(),i=PI[place]||0;let d=0,src='';
  const r=n&&SHELF.find(x=>x[0].test(n));if(r&&r[i+1]){d=r[i+1];src='name'}
  if(!d){const c=CN(cat||catOf(n)||'etc');d=c[2][i];src=cat||catOf(n)?'cat':'etc'}
  if(!d)d=place==='fz'?30:place==='rt'?1:3;return {days:d,src}}
 const placeFor=(cat,name)=>{const n=name||'';if(ICE.test(n))return 'fz';if(/라면|과자|통조림|참치캔|시리얼|쌀$|잡곡|감자|고구마|양파|바나나|국수|파스타|분유|생수/.test(n))return 'rt';return cat==='frozen'||cat==='ice'?'fz':cat==='kimchi'?'kc':cat==='can'?'rt':null};
 const NOTFOOD=/기저귀|물티슈|휴지|화장지|세제|샴푸|린스|치약|칫솔|비누|건전지|배터리|봉투|비닐|랩$|호일|키친타[월올]|로션|크림$|수세미|고무장갑|마스크|면봉|생리대|섬유유연제|락스|방향제|양말|속옷|장난감|약$|밴드|테이프/;
 /* ---------- 저장 ---------- */
 const data=()=>{const d=R('fridge',null)||{};d.items=Array.isArray(d.items)?d.items:[];d.items.forEach(x=>{{const nm=String(x&&x.name||'').trim();if(x&&(x.cat==='side'&&/^(오뎅|어묵|맛살)$/.test(nm)||x.cat==='veg'&&/두부|유부|곤약|묵$/.test(nm))){x.cat='proc'}else if(x&&x.cat==='etc'&&/^(미나리|쑥갓|냉이|달래|두릅|고사리)$/.test(nm))x.cat='veg';else if(x&&x.cat==='frozen'&&ICE.test(nm))x.cat='ice'}});d.log=Array.isArray(d.log)?d.log:[];return d};
 const put=d=>{d.log=d.log.slice(-600);S('fridge',d)};
 const off=()=>{try{const h=(typeof familyProfile!=='undefined'&&familyProfile&&familyProfile.hidden)||{};return !!h.t_fridge}catch(e){return false}};
 const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,5);
 const icOf=x=>IC[x.kimchi?'kimchi':(x.cat||catOf(x.name)||'etc')]||IC.etc;
 function stat(x,t){t=t||TD();const st={};if(x.exp){st.left=DD(t,x.exp)}st.age=x.in?DD(x.in,t):0;st.pa=x.mv?DD(x.mv,t):st.age;st.old=!x.exp&&!x.kimchi&&st.pa>=(OLD[x.place]||14);return st}
 function badge(x,t){const s=stat(x,t);if(x.exp){const l=s.left;
   if(l<0)return `<span class="fr-d over">${-l}일 지남</span>`;if(l===0)return `<span class="fr-d now">오늘까지</span>`;if(l<=3)return `<span class="fr-d soon">D-${l}</span>`;if(l<=7)return `<span class="fr-d week">D-${l}</span>`;return `<span class="fr-d">D-${l}</span>`}
  if(x.kimchi)return x.in?`<span class="fr-d kim">${s.age?s.age+'일째':'오늘'}</span>`:'';if(s.old)return `<span class="fr-d old">${s.age}일째</span>`;return ''}
 const urgent=x=>{const s=stat(x);return (x.exp&&s.left<=3)||s.old};
 const PIN='<svg class="fr-pin" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 8.6v5.8" stroke="#b9a7c9" stroke-width="1.4" stroke-linecap="round"/><circle cx="8" cy="5.4" r="3.9" fill="#ef7f8f"/><circle cx="6.7" cy="4.2" r="1.15" fill="#fff" opacity=".75"/></svg>';
 const order=(a,b)=>{if(!!a.first!==!!b.first)return a.first?-1:1;const sa=stat(a),sb=stat(b),ka=a.exp?sa.left:(sa.old?50:9999),kb=b.exp?sb.left:(sb.old?50:9999);return ka-kb||(a.in||'').localeCompare(b.in||'')};

 /* ---------- 냉장고 화면 ---------- */
 let sec=$('fridge');if(!sec){sec=document.createElement('section');sec.id='fridge';sec.className='panel hidden';(document.querySelector('main')||document.body).append(sec)}
 let cur='fr',openId=null,mv=false,sel=[],panel=null,view='home';
 function askHTML(d){const t=TD(),q=d.items.filter(x=>stat(x,t).old&&(!x.asked||DD(x.asked,t)>=7)).sort(order).slice(0,2);
  return q.map(x=>`<div class="fr-ask"><b>${E(x.name)}</b> · ${PN(x.place)}에 들어간 지 ${stat(x,t).pa}일 됐어요. 아직 있나요?<div class="fr-seg" style="margin-top:8px"><button type="button" data-fra="eat" data-id="${x.id}">다 먹음</button><button type="button" data-fra="keep" data-id="${x.id}">아직 있음</button><button type="button" data-fra="toss" data-id="${x.id}">버림</button></div></div>`).join('')}
 function tile(x,t){return `<div class="fz-tile${x.first?' first':''}${openId===x.id?' on':''}${mv&&sel.includes(x.id)?' sel':''}" data-frt="${x.id}">${mv?'<i class="ck"></i>':x.first?PIN:''}<div class="n">${icOf(x)}<b>${E(x.name).length>7?(()=>{const n=String(x.name),a=n.slice(0,7),b=n.slice(7,14);return E(a)+'<br>'+E(b)+(n.length>14?'…':'')})():E(x.name)}</b></div><div class="m"><span>${x.in?MD(x.in):''}</span>${badge(x,t)}</div></div>`}
 function moreHTML(x,t){const s=stat(x,t),bd=String(badge(x,t)||''),st=(bd.match(/fr-d ([a-z]+)/)||[])[1]||'none';return `<div class="fr-more st-${st}"><div class="i">${x.in?`<span>넣은 날</span>${MD(x.in)}${s.age?` (${s.age}일째)`:' (오늘)'}`:''}${x.mv?`<span>${RO(PN(x.place))} 옮긴 날</span>${MD(x.mv)}`:''}${x.kimchi||!x.exp?'':`<span>기한</span>${MD(x.exp)}${x.auto?' (추천)':''}`}${x.cat&&!x.kimchi?`<span>분류</span>${CN(x.cat)[1]}`:''}${x.memo?`<span>메모</span>${E(x.memo)}`:''}</div>
  <div class="fr-seg fr-seg4 fr-seg5"><button type="button" data-fra="eat" data-id="${x.id}">다 먹음</button><button type="button" data-fra="toss" data-id="${x.id}">버림</button><button type="button" data-fra="edit" data-id="${x.id}">수정</button><button type="button" class="fr-mv1" data-frmv1="${x.id}">옮기기</button><button type="button" data-frext="${x.id}" class="fr-extb${window.__frExt===x.id?' on':''}">기간 연장</button></div><div class="fr-ext">${window.__frExt===x.id?[1,3,7,14].map(n=>`<button type="button" data-frextd="${n}" data-id="${x.id}">+${n}일</button>`).join(''):''}</div></div>`}
 /* ---------- 추천 요리 ---------- */
 const ING={계란:/계란|달걀/,돼지고기:/돼지|삼겹|목살|앞다리|제육|대패/,소고기:/소고기|불고기|차돌|등심|안심|국거리|다짐육|간 ?고기/,닭:/닭/,두부:/두부/,애호박:/애호박/,감자:/감자/,양파:/양파/,대파:/대파|쪽파|^파$/,당근:/당근/,김치:/김치|깍두기|섞박지|묵은지/,햄:/햄|스팸|소시지/,어묵:/어묵/,콩나물:/콩나물/,시금치:/시금치/,버섯:/버섯/,우유:/우유/,치즈:/치즈/,떡:/떡(?!갈비)/,라면:/라면/,참치:/참치/,새우:/새우/,오징어:/오징어/,고등어:/고등어/,연어:/연어/,배추:/배추(?!김치)/,무:/^무$|무우|^무 /,양배추:/양배추/,브로콜리:/브로콜리/,토마토:/토마토/,사과:/사과/,바나나:/바나나/,딸기:/딸기/,요거트:/요거트|요구르트|요플레/,식빵:/식빵|빵$/,고구마:/고구마/,단호박:/단호박/,가지:/가지/,오이:/오이/,부추:/부추/,미역:/미역/};
 const RCP=[
  ['계란말이',['계란'],['당근','대파','햄']],['계란찜',['계란'],['대파','당근']],['치즈 오믈렛',['계란','치즈'],['양파','햄']],['프렌치토스트',['식빵','계란','우유'],[]],['토마토 계란볶음',['토마토','계란'],['대파']],
  ['김치볶음밥',['김치'],['햄','계란','대파','양파']],['김치찌개',['김치','돼지고기'],['두부','대파','양파']],['참치김치찌개',['참치','김치'],['두부','양파','대파']],
  ['된장찌개',['두부','애호박'],['감자','양파','대파','버섯']],['순두부찌개',['두부','계란'],['대파','애호박','새우']],['두부조림',['두부'],['대파','양파']],
  ['감자조림',['감자'],['양파','당근']],['감자채볶음',['감자'],['양파','당근','햄']],['카레라이스',['감자','양파'],['당근','돼지고기','소고기']],
  ['애호박볶음',['애호박'],['양파','새우']],['애호박전',['애호박','계란'],[]],['부추전',['부추'],['계란','오징어','새우']],
  ['제육볶음',['돼지고기'],['양파','대파','양배추','당근']],['불고기',['소고기'],['양파','당근','대파','버섯']],['소고기무국',['소고기','무'],['대파']],['소고기미역국',['소고기','미역'],[]],['브로콜리 소고기볶음',['브로콜리','소고기'],['양파']],
  ['닭볶음탕',['닭'],['감자','당근','양파','대파']],['닭죽',['닭'],['당근','양파','애호박']],
  ['어묵볶음',['어묵'],['양파','당근']],['어묵탕',['어묵','무'],['대파']],['떡볶이',['떡','어묵'],['대파','양배추','계란']],['라볶이',['라면','떡'],['어묵','계란']],
  ['콩나물국',['콩나물'],['대파']],['콩나물무침',['콩나물'],['대파']],['시금치나물',['시금치'],[]],['버섯볶음',['버섯'],['양파']],['가지볶음',['가지'],['양파']],['오이무침',['오이'],['양파']],['배추된장국',['배추'],['두부','대파']],
  ['참치마요덮밥',['참치'],['계란','양파']],['연어덮밥',['연어'],['양파']],['새우볶음밥',['새우'],['계란','대파','당근','양파']],['오징어볶음',['오징어'],['양파','양배추','대파','당근']],['고등어조림',['고등어','무'],['양파','대파']],
  ['양배추쌈',['양배추'],['돼지고기']],['군고구마',['고구마'],[]],['단호박찜',['단호박'],[]],['과일 요거트볼',['요거트'],['사과','바나나','딸기']],['바나나 스무디',['바나나','우유'],['딸기']]];
 const NZ=v=>String(v||'').replace(/\s+/g,'').replace(/^(우리집|우리|엄마표|아빠표|할머니표|초간단|간단|백종원|아이용|아기용|유아용)/,'').replace(/(레시피|만들기)$/,'');
 const sameDish=(a,b)=>{a=NZ(a);b=NZ(b);return a.length>=2&&a===b};
 const myRecipes=()=>{try{return (R('recipes',[])||[]).filter(r=>r&&r.title)}catch(e){return []}};
 function reactRows(){const recs=R('mealsByDate',{})||{},nn=R('mealNotes',{})||{},rows=[];
  Object.keys(nn).forEach(k=>{const n=nn[k];if(!n||!n.r)return;const p=k.split('|'),[d,who,tm]=p,v=recs[d]&&recs[d][who]&&recs[d][who][tm];const menu=n.menu||p.slice(3).join('|')||v||'';if(menu)rows.push({date:d,who,menu,r:n.r,m:n.m||''})});
  return rows.sort((a,b)=>b.date.localeCompare(a.date))}
 const NEUN=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return w+((c>=0&&c<11172&&c%28)?'은':'는')};
 const saidTxt=r=>/[었겼였했]어요$/.test(r)?r.replace(/어요$/,'다고'):/이에요$/.test(r)?r.replace(/이에요$/,'이었다고'):/예요$/.test(r)?r.replace(/예요$/,'였다고'):`‘${r}’라고`;
 function reactLine(x){const md=x.date?`${+x.date.slice(5,7)}월 ${+x.date.slice(8,10)}일`:'';const said=saidTxt(x.r);
  return `${md} ${x.who?NEUN(x.who)+' ':''}${x.menu}${JS2(x.menu)} ${said} 했어요${x.m?` (${x.m})`:''}`}
 const JS2=w=>{const c=w.charCodeAt(w.length-1)-0xAC00;return (c>=0&&c<11172&&c%28)?'을':'를'};
 function recs(items){const t=TD(),have={};items.forEach(x=>{Object.keys(ING).forEach(k=>{if(ING[k].test(x.name)){const s=stat(x,t),u=x.exp?s.left:99;if(!have[k]||u<have[k].u)have[k]={x,u}}})});
  const mine=myRecipes(),reacts=reactRows(),ings=(()=>{try{return JSON.parse(localStorage.getItem('family_ingredients')||'[]')||[]}catch(e){return []}})();
  const score=(m,o,bonus)=>{const hm=m.filter(k=>have[k]),ho=o.filter(k=>have[k]);if(!hm.length)return null;const used=hm.concat(ho),miss=m.filter(k=>!have[k]);let sc=hm.length*3+ho.length-miss.length*2.5+bonus;used.forEach(k=>{const u=have[k].u;if(u<=3)sc+=4;else if(u<=7)sc+=2;if(have[k].x.first)sc+=3});return {used:used.map(k=>({k,x:have[k].x,u:have[k].u})),miss,sc}};
  const out=[],usedRc=new Set();
  RCP.forEach(([n,m,o])=>{const rc=mine.find(r=>sameDish(r.title,n));if(rc)usedRc.add(rc.id||rc.title);const s=score(m,o,rc?3:0);if(s)out.push({n,rc,...s})});
  mine.forEach(r=>{if(usedRc.has(r.id||r.title))return;const txt=r.title+' '+(r.ing||'');const ks=Object.keys(ING).filter(k=>ING[k].test(txt)||txt.includes(k));if(!ks.length)return;const s=score(ks,[],3);if(s)out.push({n:r.title,rc:r,...s})});
  out.forEach(x=>{x.re=reacts.filter(r=>sameDish(r.menu,x.n)).slice(0,2);if(x.re.some(r=>/맛있게/.test(r.r)))x.sc+=2;if(x.re.length&&x.re.every(r=>/안 먹/.test(r.r)))x.sc-=2;
   x.alg=[...new Set(ings.filter(g=>g&&g.allergy&&x.used.concat(x.miss.map(k=>({k}))).some(u=>ING[u.k]&&ING[u.k].test(g.name||''))).map(g=>{const fp=window.familyProfile||{},c=g.child,kids=[fp.firstName,fp.secondName,fp.thirdName,fp.fourthName].filter(Boolean),nm=c==='first'?fp.firstName:c==='second'?fp.secondName:c==='third'?fp.thirdName:c==='fourth'?fp.fourthName:(c||kids[kids.length-1]||'');return g.name+(nm?`(${nm})`:'')}))]});
  const hid=(()=>{try{const h=(R('fridge',{})||{}).recHide||{},lim=AD(TD(),-14);return new Set(Object.keys(h).filter(k=>h[k]>=lim))}catch(e){return new Set()}})();
  return out.filter(x=>!hid.has(x.n)).sort((a,b)=>b.sc-a.sc).slice(0,6)}

 /* ---- 내가 해 먹기로 한 요리: 재료 중 냉장고에 있는 것 맞춰 보기 ---- */
 function planIngs(pl){const txt=String(pl.n||'');if(pl.ingSet||(pl.ing&&String(pl.ing).trim()))return String(pl.ing||'').split(/[,，、\n]|\s+(?:그리고|랑|이랑|하고)\s+/).map(x=>x.trim()).filter(Boolean);
  const rc=myRecipes().find(r=>sameDish(r.title,txt));if(rc&&String(rc.ing||'').trim()){/* 내 레시피 재료 이름 그대로(양·단위는 빼고) */const ns=String(rc.ing).split(/\n|,|，|·/).map(x=>x.replace(/\(.*?\)/g,'').replace(/\s*[\d½¼¾.\/~]+\s*(g|kg|ml|l|개|봉지?|컵|큰술|작은술|스푼|T|t|줌|장|쪽|알|마리|모|단|통|팩|캔|조각|cm)?\s*$/i,'').replace(/\s*(약간|조금|적당히|한\s*줌|반\s*개)$/,'').trim()).filter(x=>x&&x.length<=12);if(ns.length)return [...new Set(ns)]}
  const b=RCP.find(r=>sameDish(r[0],txt));if(b)return b[1].concat(b[2]);
  const out=[];Object.keys(ING).forEach(k=>{const m=txt.match(ING[k]);if(m){const w=m[0].length>=2?m[0]:k;if(!out.includes(w))out.push(w)}else if(txt.includes(k)&&!out.includes(k))out.push(k)});
  try{data().items.forEach(x=>{const nm=String(x.name||'').trim();[nm,nm.replace(/(박이|살|채|나물)$/,'')].some(w=>{if(w.length>=2&&txt.includes(w)&&!out.some(o=>o.includes(w)||w.includes(o))){out.push(w);return true}})})}catch(e){}
  return out}
 function planMatch(pl,items){const t=TD();return planIngs(pl).map(k=>{const pick=f=>{let best=null;items.forEach(x=>{const nm=String(x.name||'');if(f(nm)){const s=stat(x,t),u=x.exp?s.left:99;if(!best||u<best.u)best={x,u}}});return best};let best=pick(nm=>nm.includes(k)||(nm.length>=2&&k.includes(nm)));if(!best&&ING[k])best=pick(nm=>ING[k].test(nm));return {k,have:best}})}
 const MEMO_IC='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h9l3.5 3.5v13.5H6z" fill="#fff6c9" stroke="#c9a24a" stroke-width="1.6" stroke-linejoin="round"/><path d="M15 3.5V7h3.5" fill="#f3e3a6" stroke="#c9a24a" stroke-width="1.6" stroke-linejoin="round"/><path d="M8.6 11h6.8M8.6 14h6.8M8.6 17h4.4" stroke="#c9a24a" stroke-width="1.5" stroke-linecap="round"/></svg>';
 const rcKey=rc=>rc?(rc.id||rc.title):'';
 const memoBtn=rc=>rc?`<button type="button" class="fr-memo${rcOpen===rcKey(rc)?' on':''}" data-frrc="${E(rcKey(rc))}" aria-label="내 레시피 보기">${MEMO_IC}</button>`:'';
 function rcMini(rc){if(!rc||rcOpen!==rcKey(rc))return '';const ing=String(rc.ing||'').split(/\n|,|，/).map(x=>x.trim()).filter(Boolean),st=String(rc.steps||'').split('\n').map(x=>x.replace(/^\s*\d+[.)]\s*/,'').trim()).filter(Boolean);
  return `<div class="fr-rcv mini">${ing.length?`<div class="i1"><b>재료</b> ${E(ing.join(' · '))}</div>`:''}${st.length?`<ol>${st.map(v=>`<li>${E(v.length>60?v.slice(0,58)+'…':v)}</li>`).join('')}</ol>`:''}${rc.memo?`<div class="i1"><b>메모</b> ${E(String(rc.memo).slice(0,80))}</div>`:''}${!ing.length&&!st.length&&!rc.memo?'<div class="i1">적어 둔 내용이 없어요.</div>':''}</div>`}
 function chipPlace(v){return `${E(v.k)}${v.have.x.name!==v.k?` <small>(${E(v.have.x.name)})</small>`:''} <small class="pl">${E(PN(v.have.x.place))}</small>${v.have.x.exp&&v.have.u<=7?` <em class="${v.have.u<=3?'r':'g'}">${v.have.u<0?'지남':v.have.u===0?'오늘':'D-'+v.have.u}</em>`:''}`}
 function planCards(d){const pls=Array.isArray(d.plans)?d.plans:[];
  return pls.map(pl=>{const m=planMatch(pl,d.items),ok=m.filter(v=>v.have),no=m.filter(v=>!v.have),ed=!!pl.editing,X=k=>ed?`<button type="button" class="plx" data-plx="${E(pl.id)}|${E(k)}" aria-label="빼기">×</button>`:'';
   const rc=myRecipes().find(r=>sameDish(r.title,pl.n));
   return `<div class="fr-rc fr-plc" data-rcate="${E(pl.n)}" data-plid="${E(pl.id)}"><div class="t"><b class="fr-nb">${E(pl.n)}</b>${memoBtn(rc)}${m.length?`<span class="fr-chip2 cnt">${ok.length}/${m.length} 있어요</span>`:''}${ok.some(v=>v.have.u<=3)?'<span class="fr-chip2 soon">곧</span>':''}</div>
   ${m.length?`<div class="g">${ok.map(v=>`<span class="ok">${chipPlace(v)}${X(v.k)}</span>`).join('')}${no.map(v=>`<span class="no">${E(v.k)} 없음${X(v.k)}</span>`).join('')}</div>`:`<div class="fr-say">재료를 몰라서 맞춰 보지 못했어요. ‘수정’을 눌러 재료를 넣어 주세요.</div>`}
   ${rcMini(rc)}
   ${ed?`<div class="fr-pled"><input data-plingv="${E(pl.id)}" value="" placeholder="더할 재료 예) ${E(planIngs(pl).slice(0,3).join(', ')||'감자, 간장, 양파')}"></div>`:''}
   <div class="fr-chips">${ed?`<button type="button" class="btn fr-mainb" data-plings="${E(pl.id)}">저장</button>`:`<button type="button" class="fr-cp" data-pling="${E(pl.id)}">수정</button>`}${no.length&&!ed?`<button type="button" class="fr-cp" data-frshop="${E(no.map(v=>v.k).join(','))}">없는 재료 장보기</button>`:''}</div></div>`}).join('')}
 function planHTML(d){return `<div class="fr-pn fr-pladdbox"><div class="fr-pnh">해 먹을 요리 넣기 <small>재료 중 냉장고에 있는 걸 맞춰 봐요</small></div><div class="fr-pladd"><input id="frPlanN" placeholder="예) 감자조림" enterkeyhint="done"><button type="button" class="btn fr-mainb" data-planadd>추가</button></div></div>`}
 /* 누가 언제 먹었나요 → 식단표 */
 function atePeople(){const fp=window.familyProfile||{};return ['엄마·아빠',fp.firstName,fp.secondName,fp.thirdName,fp.fourthName].filter(Boolean)}
 function ateSheet(menu,planId){const h=new Date().getHours(),slot=h<10?'아침':h<15?'점심':'저녁';let who=[],sl=slot,dt=TD();
  const draw=()=>{const sh=ov&&ov.querySelector('.fr-sheet');if(!sh)return;sh.innerHTML=`<div class="fr-grab"></div><div class="fr-sh-t">오늘 누가 먹었나요?</div><div class="fr-ate-m">${E(menu)}</div>
   <div class="fr-lb">누가</div><div class="fr-chips">${atePeople().map(p=>`<button type="button" class="fr-cp ${who.includes(p)?'on':''}" data-atw="${E(p)}">${E(p)}</button>`).join('')}</div>
   <div class="fr-lb">언제</div><div class="fr-chips">${['아침','점심','저녁','간식'].map(x=>`<button type="button" class="fr-cp ${sl===x?'on':''}" data-ats="${x}">${x}</button>`).join('')}<input type="date" class="fr-atd" value="${dt}"></div>
   <div class="fr-sh-b"><button type="button" class="fr-cp" data-atx>취소</button><button type="button" class="fr-cp on" data-atok>식단표에 넣기</button></div>`};
  sheet('',e=>{const t=e.target;let b;const di=ov&&ov.querySelector('.fr-atd');if(di)dt=di.value||dt;
   if(b=t.closest('[data-atw]')){const p=b.dataset.atw;who=who.includes(p)?who.filter(x=>x!==p):who.concat(p);return draw()}
   if(b=t.closest('[data-ats]')){sl=b.dataset.ats;return draw()}
   if(t.closest('[data-atx]'))return close();
   if(t.closest('[data-atok]')){if(!who.length){T('누가 먹었는지 골라 주세요');return}
    try{const all=R('mealsByDate',{})||{},day=(typeof mealsForDate==='function'?mealsForDate(dt):all[dt])||{};who.forEach(p=>{day[p]=day[p]||{};const parts=String(day[p][sl]||'').split(/[,，]/).map(x=>x.trim()).filter(Boolean);if(!parts.includes(menu))parts.push(menu);day[p][sl]=parts.join(', ')});all[dt]=day;S('mealsByDate',all);if(dt===TD())S('meals',day);try{window.renderHomeMeals&&renderHomeMeals()}catch(x){}}catch(x){}
    if(planId){const d=data();d.plans=(d.plans||[]).filter(p=>p.id!==planId);put(d);try{homeRender()}catch(x){}}
    close();T(`식단표에 넣었어요: ${who.join(', ')} · ${sl}`);try{render()}catch(x){}}});
  draw()}
 setTimeout(()=>{try{sec.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target&&e.target.id==='frPlanN'){e.preventDefault();const b=sec.querySelector('[data-planadd]');b&&b.click()}})}catch(e){}},0);
 window.famFridgePlans=()=>{try{const d=data();return (d.plans||[]).map(p=>({n:p.n,m:planMatch(p,d.items)}))}catch(e){return []}};
 let rcOpen=null,recNew=new Set(),recPrev=null;
 function recHTML(d){return planHTML(d)+recHTML0(d)}
 function recHTML0(d){const r=recs(d.items),pc=planCards(d);if(!r.length)return `<div class="fr-pn fr-recbox"><div class="fr-pnh">오늘 뭐 해 먹지?</div>${pc}<div class="fr-empty" style="padding:8px 0">냉장고에 넣은 재료로 만들 수 있는 요리를 찾지 못했어요. 계란·두부·감자 같은 재료를 넣어 두면 추천해 드려요.</div></div>`;
  return `<div class="fr-pn fr-recbox"><div class="fr-pnh">오늘 뭐 해 먹지? <small>눌러서 누가 먹었는지 적어요</small></div>${pc}${r.map((x,i)=>{const key=x.rc?(x.rc.id||x.rc.title):'';const ing=x.rc&&x.rc.ing?String(x.rc.ing).split('\n').filter(Boolean):[],st=x.rc&&x.rc.steps?String(x.rc.steps).split('\n').filter(Boolean):[];
   return `<div class="fr-rc${recNew.has(x.n)?' in':''}" data-rcate="${E(x.n)}"><button type="button" class="fr-rcx" data-rchide="${E(x.n)}" aria-label="이 추천 빼기">×</button><div class="t"><b>${E(x.n)}</b>${memoBtn(x.rc)}${x.used.some(u=>u.u<=3)?'<span class="fr-chip2 soon">곧</span>':''}${x.used.some(u=>u.x.first)?'<span class="fr-chip2 first">먼저</span>':''}</div>
   <div class="g">${x.used.map(u=>`<span class="ok">${E(u.k)}${u.x.exp&&u.u<=7?` <em class="${u.u<=3?'r':'g'}">${u.u<0?'지남':u.u===0?'오늘':'D-'+u.u}</em>`:''}</span>`).join('')}${x.miss.map(k=>`<span class="no">${E(k)} 없음</span>`).join('')}</div>
   ${x.alg.length?`<div class="fr-alg">알레르기 · ${E(x.alg.join(', '))}</div>`:''}
   ${x.re.map(r=>`<div class="fr-say">${E(reactLine(r))}</div>`).join('')}
   ${rcMini(x.rc)}
   <div class="fr-chips">${x.miss.length?`<button type="button" class="fr-cp" data-frshop="${E(x.miss.join(','))}">없는 재료 장보기</button>`:''}</div>
</div>`}).join('')}</div>`}
 /* ---------- 버린 음식 통계 ---------- */
 let stP='m';
 const TIP={veg:'채소를 자주 버려요. 조금씩 사거나, 손질해서 냉동해 두면 오래가요.',fruit:'과일을 자주 버려요. 한 번에 적게 사고, 무른 건 스무디·잼으로 써 보세요.',dairy:'유제품을 자주 버려요. 작은 용량으로 사 보세요.',meat:'고기를 자주 버려요. 사 온 날 한 번 먹을 만큼 나눠 냉동해 두세요.',sea:'해산물을 자주 버려요. 사 온 날 바로 냉동해 두세요.',side:'반찬을 자주 버려요. 조금씩 만들거나 덜어서 보관해 보세요.',soup:'국·찌개를 자주 버려요. 한 번 먹을 만큼 나눠 냉동해 두세요.',grain:'밥·빵을 자주 버려요. 남으면 바로 냉동해 두세요.'};
 function statHTML(d){const t=TD(),from=stP==='m'?t.slice(0,8)+'01':stP==='q'?AD(t.slice(0,8)+'01',-2,'m'):'0000';
  const L=d.log.filter(l=>(l.date||'')>=from),eat=L.filter(l=>l.how==='eat'),toss=L.filter(l=>l.how==='toss'),tot=eat.length+toss.length,rate=tot?Math.round(toss.length/tot*100):0;
  const top=(arr,key)=>{const m={};arr.forEach(l=>{const k=key(l);if(k)m[k]=(m[k]||0)+1});return Object.entries(m).sort((a,b)=>b[1]-a[1])};
  const byName=top(toss,l=>l.name).slice(0,5),byCat=top(toss,l=>l.cat||catOf(l.name)||'etc').slice(0,4),byPl=top(toss,l=>l.place);
  const ages=toss.filter(l=>l.in).map(l=>DD(l.in,l.date)),avg=ages.length?Math.round(ages.reduce((a,b)=>a+b,0)/ages.length):0,late=toss.filter(l=>l.exp&&l.exp<l.date).length;
  const mx=byName.length?byName[0][1]:1,bar=(n,v,ic)=>`<div class="fr-br">${ic||''}<span>${E(n)}</span><i><b style="width:${Math.max(8,v/mx*100)}%"></b></i><em>${v}</em></div>`;
  return `<div class="fr-pn"><div class="fr-pnh">버린 음식 통계</div>
  <div class="fr-per">${[['m','이번 달'],['q','최근 3달'],['a','전체']].map(([k,n])=>`<button type="button" class="cp-chip${stP===k?' on':''}" data-frper="${k}">${n}</button>`).join('')}</div>
  ${tot?`<div class="fr-sum"><div><b>${eat.length}</b><span>다 먹음</span></div><div><b>${toss.length}</b><span>버림</span></div><div><b>${rate}%</b><span>버린 비율</span></div></div>
  <div class="fr-ratio"><b style="width:${100-rate}%"></b></div>
  ${toss.length?`<div class="fr-sh">자주 버린 음식</div>${byName.map(([n,v])=>bar(n,v)).join('')}
  <div class="fr-sh">분류별</div><div class="fr-cats2">${byCat.map(([k,v])=>`<span>${IC[k]||IC.etc}${CN(k)[1]} <b>${v}</b></span>`).join('')}</div>
  <div class="fr-sh">어디서 버렸나</div><div class="fr-cats2">${byPl.map(([k,v])=>`<span>${IC[k]}${PN(k)} <b>${v}</b></span>`).join('')}</div>
  <div class="fr-tipl">넣고 버리기까지 평균 ${avg}일${late?` · 기한이 지나서 버린 것 ${late}개`:''}</div>
  ${byCat[0]&&TIP[byCat[0][0]]?`<div class="fr-tip">${TIP[byCat[0][0]]}</div>`:''}`:'<div class="fr-tip">이 기간엔 버린 음식이 없어요. 잘하고 있어요!</div>'}`
  :'<div class="fr-empty" style="padding:8px 0">아직 기록이 없어요. 냉장고에서 다 먹음·버림을 누르면 여기에 쌓여요.</div>'}</div>`}
 const BACK=`<button type="button" class="fr-back" data-frview="home">‹</button>`;
 function homeHTML(d){const t=TD(),cnt=k=>d.items.filter(x=>x.place===k).length,urg=k=>d.items.filter(x=>x.place===k&&urgent(x)).length;
  const soon=d.items.filter(x=>x.exp&&stat(x,t).left<=3).sort((a,b)=>stat(a,t).left-stat(b,t).left),old=d.items.filter(x=>stat(x,t).old),first=d.items.filter(x=>x.first).sort(order);
  const row=x=>`<button type="button" class="fh-it" data-frgo="${x.id}">${icOf(x)}<b>${E(x.name)}</b>${badge(x,t)}</button>`;
  const lst=(a,empty)=>a.length?a.slice(0,4).map(row).join('')+(a.length>4?`<div class="fh-more">외 ${a.length-4}개</div>`:''):`<div class="fh-empty">${empty}</div>`;
  const r=recs(d.items).slice(0,3),ms=t.slice(0,8)+'01',L=d.log.filter(l=>(l.date||'')>=ms),tz=L.filter(l=>l.how==='toss'),rate=L.length?Math.round(tz.length/L.length*100):0;
  const tc={};tz.forEach(l=>tc[l.name]=(tc[l.name]||0)+1);const topT=Object.entries(tc).sort((a,b)=>b[1]-a[1])[0];
  return `<div class="fr-head"><h2>🧊 냉장고</h2><div class="fr-hbtn"><button type="button" class="btn" data-fr="add">+ 추가</button></div></div>
  ${askHTML(d)}
  <div class="fh-grid">
   <div class="fh-box soon"><div class="fh-h">${PIN2('soon')}곧 먹어야 해요<small>${soon.length+old.length}</small></div>${lst(soon.concat(old),'급한 음식이 없어요')}</div>
   <div class="fh-box first"><div class="fh-h">${PIN}먼저 먹기<small>${first.length}</small></div>${lst(first,'추가할 때 ‘먼저 먹기’를<br>체크해 보세요')}</div>
   <button type="button" class="fh-fridge" data-frview="box"><div class="fh-fh"><span>${IC.fr}냉장고 열기</span><small>모두 ${d.items.length}개 ›</small></div>
    <div class="fh-pl">${PL.map(([k,n])=>`<span class="fh-p" data-frplace="${k}">${IC[k]}<b>${n}</b><small>${cnt(k)}개${urg(k)?` · <em>곧 ${urg(k)}</em>`:''}</small></span>`).join('')}</div></button>
   <button type="button" class="fh-box rec" data-frview="rec"><div class="fh-h">${IC.side}추천 요리<small>›</small></div>${r.length?r.map(x=>`<div class="fh-r"><b>${E(x.n)}</b>${x.used.some(u=>u.u<=3)?'<span class="fr-chip2 soon">곧</span>':''}${x.used.some(u=>u.x.first)?'<span class="fr-chip2 first">먼저</span>':''}${x.rc?'<i class="mine">내 레시피</i>':''}</div>`).join(''):'<div class="fh-empty">재료를 넣으면<br>추천해 드려요</div>'}</button>
   <button type="button" class="fh-box stat" data-frview="stat"><div class="fh-h">${IC.etc}버린 음식<small>›</small></div><div class="fh-st"><div><b>${tz.length}</b><span>이번 달 버림</span></div><div><b>${rate}%</b><span>버린 비율</span></div></div>${topT?`<div class="fh-top">자주 버림 · ${E(topT[0])} ${topT[1]}번</div>`:'<div class="fh-top">아직 버린 음식이 없어요</div>'}</button>
  </div>`}
 const PIN2=()=>'<svg class="fr-pin" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.2" fill="#ffe9cc" stroke="#e8a85c" stroke-width="1.3"/><path d="M8 4.8V8.4l2.2 1.4" stroke="#b0670f" stroke-width="1.4" stroke-linecap="round" fill="none"/></svg>';
 function render(){const d=data();
  if(view==='home'){sec.innerHTML=homeHTML(d);return}
  if(view==='rec'){sec.innerHTML=`<div class="fr-head"><h2>${BACK}추천 요리</h2></div>${recHTML(d)}`;return}
  if(view==='stat'){sec.innerHTML=`<div class="fr-head"><h2>${BACK}버린 음식 통계</h2></div>${statHTML(d)}`;return}
  boxRender()}
 let fcat='';
 function boxRender(){const d=data(),cnt=k=>d.items.filter(x=>x.place===k).length,urg=k=>d.items.filter(x=>x.place===k&&urgent(x)).length,t=TD();
  const ckey=x=>x.kimchi?'kimchi':(x.cat||catOf(x.name)||'etc'),all=d.items.filter(x=>x.place===cur),cks=catList().map(c=>c[0]).filter(k=>all.some(x=>ckey(x)===k));if(fcat&&!cks.includes(fcat))fcat='';
  let srt='exp';try{srt=localStorage.getItem('famFrSort')||'exp'}catch(e){}
  const cord=catList().map(c=>c[0]),byName=(a,b)=>String(a.name||'').localeCompare(String(b.name||''),'ko');
  const list=all.filter(x=>!fcat||ckey(x)===fcat).sort(srt==='name'?byName:srt==='cat'?((a,b)=>(cord.indexOf(ckey(a))-cord.indexOf(ckey(b)))||order(a,b)):order);if(openId&&!list.some(x=>x.id===openId))openId=null;sel=sel.filter(id=>list.some(x=>x.id===id));
  const COLS=matchMedia('(min-width:760px)').matches?5:4;
  const groups=[];if(srt==='cat'&&!fcat){list.forEach(x=>{const k=ckey(x);let g=groups[groups.length-1];if(!g||g.k!==k){g={k,a:[]};groups.push(g)}g.a.push(x)})}else groups.push({k:'',a:list});
  let cells=[];groups.forEach(g=>{if(g.k)cells.push(`<div class="fr-gh">${IC[g.k]||IC.etc}<b>${E(CN(g.k)[1])}</b><small>${g.a.length}</small></div>`);g.a.forEach((x,i)=>{cells.push(tile(x,t));const last=i%COLS===COLS-1||i===g.a.length-1;if(last&&!mv){const row=g.a.slice(i-(i%COLS),i+1).find(y=>y.id===openId);if(row)cells.push(moreHTML(row,t))}})});
  sec.innerHTML=`<div class="fr-head"><h2>${BACK}냉장고</h2><div class="fr-hbtn">${list.length?`<button type="button" class="btn${mv?' on':''}" data-fr="move">${mv?'완료':'옮기기'}</button>`:''}<button type="button" class="btn" data-fr="add">+ 추가</button></div></div>
  <div class="fr-tabs">${PL.map(([k,n])=>`<button type="button" class="fr-tab${cur===k?' on':''}" data-frtab="${k}">${IC[k]}${n}<small>${cnt(k)}개${urg(k)?' · 곧 '+urg(k):''}</small></button>`).join('')}</div>
  ${cks.length>1&&!mv?`<div class="fr-cf${fcat?' pick':''}"><button type="button" class="fr-cfc all${fcat?'':' on'}" data-frcf="">전체</button>${cks.map(k=>`<button type="button" class="fr-cfc${fcat===k?' on':''}" data-frcf="${k}" aria-label="${E(CN(k)[1])}" title="${E(CN(k)[1])}">${IC[k]||IC.etc}<em>${all.filter(x=>ckey(x)===k).length}</em></button>`).join('')}</div>${fcat?`<div class="fr-cfn">${E(CN(fcat)[1])} ${list.length}개</div>`:''}`:''}
  <div class="fr-div"><i></i><span>✦</span><i></i></div>
  ${list.length>1&&!mv?`<div class="fr-sort">${[['exp','기한 임박순'],['name','이름순'],['cat','분류별']].map(([k,n])=>`<button type="button" data-frsort="${k}" class="${srt===k?'on':''}">${n}</button>`).join('')}</div>`:''}
  ${mv?'':askHTML(d)}
  ${list.length?`<div class="fr-grid">${cells.join('')}</div>`:`<div class="fr-empty">비어 있어요. + 추가로 넣거나, 장보기에서 산 걸 체크하면 바로 넣을 수 있어요.</div>`}
  ${mv?`<div class="fr-mvbar">${sel.length?`${sel.length}개를 어디로 옮길까요?`:'옮길 음식을 눌러 골라 주세요'}${sel.length?`<div class="fr-seg">${PL.filter(p=>p[0]!==cur).map(([k,n])=>`<button type="button" data-frmv="${k}">${n}</button>`).join('')}</div>`:''}</div>`:''}
  ${mv?'':`<div class="fr-legend">기한 <span class="fr-d over">지남</span><span class="fr-d now">오늘</span><span class="fr-d soon">3일 안</span><span class="fr-d week">7일 안</span><span class="fr-d">그 뒤</span></div>
`}
  ${mv?'':`<div class="fr-note">기한을 안 적은 음식은 냉장실 ${OLD.fr}일, 냉동실 ${OLD.fz}일, 김치냉장고 ${OLD.kc}일, 실온 ${OLD.rt}일이 지나면 아직 있는지 물어봐요.</div>`}`}
 window.famFridgeRender=render;
 window.familyPageRender=window.familyPageRender||{};window.familyPageRender.fridge=()=>{if(barEl&&barEl.dataset.notice){barEl.remove();barEl=null}view='home';mv=false;openId=null;render()};
 sec.addEventListener('click',e=>{const t=e.target;let b;
  if(b=t.closest('[data-frplace]')){cur=b.dataset.frplace;view='box';openId=null;mv=false;render();return}
  if(b=t.closest('[data-frview]')){view=b.dataset.frview;mv=false;openId=null;render();sec.scrollIntoView({block:'start'});return}
  if(b=t.closest('[data-frgo]')){const y=data().items.find(i=>i.id===b.dataset.frgo);if(y){cur=y.place;openId=y.id;view='box';mv=false;render()}return}
  if(b=t.closest('[data-frtab]')){cur=b.dataset.frtab;fcat='';openId=null;sel=[];return render()}
  if(b=t.closest('[data-frcf]')){fcat=fcat===b.dataset.frcf?'':b.dataset.frcf;openId=null;return render()}
  if(t.closest('[data-fr="add"]')){mv=false;return openForm()}
  if(b=t.closest('[data-frpanel]')){panel=panel===b.dataset.frpanel?null:b.dataset.frpanel;return render()}
  if(b=t.closest('[data-frper]')){stP=b.dataset.frper;return render()}
  if(b=t.closest('[data-frfirst]')){const d=data(),y=d.items.find(i=>i.id===b.dataset.frfirst);if(y){y.first=!y.first;put(d);T(y.first?'먼저 먹기로 맨 앞에 두었어요':'먼저 먹기를 풀었어요')}return render()}
  if(b=t.closest('[data-planadd]')){const i=document.getElementById('frPlanN'),n=(i&&i.value||'').trim();if(!n){i&&i.focus();return}const d=data();d.plans=Array.isArray(d.plans)?d.plans:[];if(!d.plans.some(p=>p.n===n))d.plans.push({id:uid(),n,ing:'',at:TD()});put(d);try{homeRender()}catch(e){}T(`‘${n}’ 계획에 넣었어요`);return render()}
  if(b=t.closest('[data-plx]')){const [id,k]=b.dataset.plx.split('|');const d=data();(d.plans||[]).forEach(p=>{if(p.id===id){p.ing=planIngs(p).filter(x=>x!==k).join(', ');p.ingSet=true}});put(d);try{homeRender()}catch(e){}return render()}
  if(b=t.closest('[data-rchide]')){const nm=b.dataset.rchide,card=b.closest('.fr-rc');const before=new Set(recs(data().items).map(x=>x.n));const d=data();d.recHide=d.recHide||{};d.recHide[nm]=TD();put(d);const go=()=>{recNew=new Set(recs(data().items).map(x=>x.n).filter(n=>!before.has(n)));try{homeRender()}catch(e){}render();setTimeout(()=>{recNew=new Set()},700)};if(card){card.style.height=card.offsetHeight+'px';card.classList.add('out');setTimeout(go,330)}else go();return}
  if(b=t.closest('[data-pldone]')){const d=data(),pl=(d.plans||[]).find(p=>p.id===b.dataset.pldone);if(pl)ateSheet(pl.n,pl.id);return}

  if(b=t.closest('[data-pling]')){const d=data();(d.plans||[]).forEach(p=>{if(p.id===b.dataset.pling)p.editing=!p.editing});put(d);return render()}
  if(b=t.closest('[data-plings]')){const d=data(),v=(sec.querySelector(`[data-plingv="${b.dataset.plings}"]`)||{}).value||'';(d.plans||[]).forEach(p=>{if(p.id===b.dataset.plings){if(v.trim()){const add=v.split(/[,，、\n]/).map(x=>x.trim()).filter(Boolean),cur=planIngs(p);p.ing=cur.concat(add.filter(x=>!cur.includes(x))).join(', ');p.ingSet=true}p.editing=false}});put(d);try{homeRender()}catch(e){}return render()}
  if(b=t.closest('[data-frrc]')){rcOpen=rcOpen===b.dataset.frrc?null:b.dataset.frrc;return render()}
  if((b=t.closest('[data-rcate]'))&&!t.closest('button,input,a,.fr-rcv')){const pid=b.dataset.plid||'';ateSheet(b.dataset.rcate,pid||null);return}
  if(b=t.closest('[data-frshop]')){const a=R('shopping',[]);let n=0;b.dataset.frshop.split(',').forEach(k=>{if(!a.some(x=>!x.done&&(x.text||'').trim()===k)){a.push({text:k,done:false,date:TD()});n++}});S('shopping',a);try{window.renderShop&&renderShop()}catch(e){}try{window.renderHomeTasks&&renderHomeTasks()}catch(e){}T(n?`장보기에 ${n}개 넣었어요`:'이미 장보기에 있어요');return}
  if(t.closest('[data-fr="move"]')){mv=!mv;sel=[];openId=null;return render()}
  if(b=t.closest('[data-frmv]')){return moveSheet(sel.slice(),b.dataset.frmv)}
  if(b=t.closest('[data-frmv1]'))return moveSheet([b.dataset.frmv1],'')
  if(b=t.closest('[data-frt]')){const id=b.dataset.frt;if(mv){sel=sel.includes(id)?sel.filter(x=>x!==id):sel.concat(id)}else openId=openId===id?null:id;return render()}
  if(b=t.closest('[data-frsort]')){try{localStorage.setItem('famFrSort',b.dataset.frsort)}catch(e){}openId=null;return render()}
  if(b=t.closest('[data-frext]')){window.__frExt=window.__frExt===b.dataset.frext?'':b.dataset.frext;return render()}
  if(b=t.closest('[data-frextd]')){const d=data(),y=d.items.find(i=>i.id===b.dataset.id),n=+b.dataset.frextd;if(y){const base=y.exp&&y.exp>TD()?y.exp:TD();y.exp=AD(base,n);y.auto=false;put(d);window.__frExt='';T(`기한을 ${n}일 늘렸어요 (${MD(y.exp)}까지)`)}return render()}
  if(b=t.closest('[data-fra]')){const a=b.dataset.fra,id=b.dataset.id;if(a==='edit'){e.preventDefault();e.stopPropagation();const x=data().items.find(i=>i.id===id);if(x)setTimeout(()=>{try{openForm(x)}catch(er){console.error(er);T('수정 창을 못 열었어요')}},0);return}return act(a,id)}
 });

 /* ---------- 새 창 (추가·수정·상세) ---------- */
 let ov=null,F=null;
 function close(){if(ov){ov.remove();ov=null}F=null;document.documentElement.style.overflow=''}
 function sheet(html,onClick){if(ov){ov.remove();ov=null}ov=document.createElement('div');ov.className='fr-ov';ov.innerHTML=`<div class="fr-sheet" role="dialog"><div class="fr-grab"></div>${html}</div>`;
  ov.__t=Date.now();ov.addEventListener('click',e=>{if(e.target===ov){if(Date.now()-ov.__t<450)return;return close()}onClick&&onClick(e)});document.body.append(ov);document.documentElement.style.overflow='hidden';return ov.querySelector('.fr-sheet')}
 window.addEventListener('popstate',()=>{if(ov&&Date.now()-ov.__t>700)close()});
 /* ---------- 칸 옮기기: 옮긴 날부터 기한을 다시 정한다 (뜯어서 냉장, 남아서 냉동) ---------- */
 let MV=null;
 const mvExp=(y,pl)=>{const r=AD(TD(),sugg(y.name,y.cat,pl).days);return pl!=='fz'&&y.exp&&y.exp>=TD()&&y.exp<r?y.exp:r}; /* 냉동이 아니면 원래 기한보다 길게 잡지 않음 */
 const MVC={fr:[[1,'d','1일'],[2,'d','2일'],[3,'d','3일'],[7,'d','1주']],kc:[[3,'d','3일'],[7,'d','1주'],[14,'d','2주'],[1,'m','1달']],fz:[[14,'d','2주'],[1,'m','1달'],[2,'m','2달'],[3,'m','3달']],rt:[[1,'d','1일'],[7,'d','1주'],[1,'m','1달'],[12,'m','1년']]};
 function moveHTML(){const t=TD(),L=data().items.filter(y=>MV.ids.includes(y.id)),one=MV.one,from=L[0]&&L[0].place;
  return `<h3>${IC[MV.pl||from||'fr']}${one&&L[0]?E(L[0].name)+' ':''}${MV.pl&&!one?RO(PN(MV.pl))+' ':''}옮기기</h3>${one?`<span class="k">어디로 옮길까요?</span><div class="fr-places fr-mvp">${PL.filter(p=>p[0]!==from).map(([k,n])=>`<button type="button" class="fr-cat${MV.pl===k?' on':''}" data-mvp="${k}">${IC[k]}<span>${n}</span></button>`).join('')}</div>`:''}
  ${MV.pl?`<span class="k">기한 <small>오늘부터 다시 정해요</small></span>${L.map((y,i)=>{if(y.kimchi)return `<div class="fr-mvr"><div class="h"><b>${E(y.name)}</b><small>김치는 기한 없이 옮겨요</small></div></div>`;const v=MV.exp[y.id]||'',rd=mvExp(y,MV.pl),late=y.exp&&y.exp<t;let hit=false;const ch=(d,l)=>{const on=!hit&&d===v;if(on)hit=true;return `<button type="button" class="cp-chip${on?' on':''}" data-mvd="${d}" data-id="${y.id}">${l}</button>`};
    return `<div class="fr-mvr"><div class="h">${one?'':`<b>${E(y.name)}</b>`}<small>지금 기한 ${y.exp?String(y.exp).replace(/-/g,'.')+(late?' (지남)':''):'없음'}</small></div><input id="frMvD${i}" type="date" class="field" data-mvi="${y.id}" value="${E(v)}"><div class="fr-quick">${ch(rd,'추천')}${(MVC[MV.pl]||MVC.fr).map(([n,u,l])=>ch(AD(t,n,u),l)).join('')}${y.exp?ch(y.exp,'그대로'):''}</div>${late?'<div class="fr-sug">이미 기한이 지났어요. 상태를 꼭 보고 정해 주세요.</div>':''}</div>`}).join('')}`:''}
  <div class="fr-save"><button type="button" class="btn sub" data-mv="cancel">취소</button><button type="button" class="btn pri" data-mv="save"${MV.pl?'':' disabled'}>옮기기</button></div>`}
 function moveDraw(){const sh=ov&&ov.querySelector('.fr-sheet');if(!sh)return;const st=sh.scrollTop;sh.innerHTML='<div class="fr-grab"></div>'+moveHTML();sh.querySelectorAll('[data-mvi]').forEach(i=>{if(window.FamilyPickers)try{FamilyPickers.date({input:i,triggerId:i.id+'Pick',label:'기한'});i.value=MV.exp[i.dataset.mvi]||''}catch(e){}});sh.scrollTop=st}
 function mvFill(){data().items.forEach(y=>{if(MV.ids.includes(y.id)&&!y.kimchi)MV.exp[y.id]=mvExp(y,MV.pl)})}
 function moveSheet(ids,pl){if(!ids.length)return;MV={ids,pl,one:!pl,exp:{}};if(pl)mvFill();
  sheet('',e=>{const t=e.target;let b;
   if(b=t.closest('[data-mvp]')){MV.pl=b.dataset.mvp;MV.exp={};mvFill();return moveDraw()}
   if(b=t.closest('[data-mvd]')){MV.exp[b.dataset.id]=b.dataset.mvd;return moveDraw()}
   if(b=t.closest('[data-mv]')){if(b.dataset.mv==='cancel')return close();if(!MV.pl)return;
    const d=data();let n=0,nm='';d.items.forEach(y=>{if(!MV.ids.includes(y.id))return;y.place=MV.pl;y.mv=TD();if(!y.kimchi){const v=MV.exp[y.id]||'';y.exp=v;y.auto=false}n++;nm=y.name});put(d);
    T(`${n===1?nm:n+'개'} · ${RO(PN(MV.pl))} 옮겼어요`);sel=[];mv=false;openId=null;close();render();homeRender()}});
  ov.addEventListener('change',e=>{const i=e.target;if(i.dataset&&i.dataset.mvi&&MV.exp[i.dataset.mvi]!==i.value){MV.exp[i.dataset.mvi]=i.value;moveDraw()}});
  moveDraw()}
 const fBase=()=>F.mv||F.in||TD(),fSug=()=>sugg(F.mv?F.name:'',F.cat,F.place);
 const sugText=()=>{if(!F)return '';if(!F.cat&&!F.exp)return '분류를 고르면 기한을 맞춰 드려요';if(!F.auto||!F.exp)return '';const g=fSug();if(F.p0&&F.place!==F.p0)return `${RO(PN(F.place))} 옮겨서 오늘부터 약 ${g.days}일로 다시 잡았어요 · 다르면 바꿔 주세요`;return `추천 기한 · ${CN(F.cat)[1]} ${PN(F.place)} 약 ${g.days}일 · 다르면 바꿔 주세요`};
 function autoExp(){if(!F||!F.auto)return;if(!F.cat){F.exp='';return}F.exp=AD(fBase(),fSug().days)}
 const KIMS=['배추김치','깍두기','총각김치','열무김치','갓김치','파김치','백김치','동치미','나박김치','섞박지','오이소박이','묵은지'];
 function kimHTML(){const f=F;return `<div class="fr-kt">${[['1','김치'],['0','다른 음식']].map(([k,n])=>`<button type="button" class="${(f.kim?'1':'0')===k?'on':''}" data-frkim="${k}">${k==='1'?IC.kimchi:IC.etc}${n}</button>`).join('')}</div>`}
 function formHTML(){const f=F;if(f.kim)return `<h3>${IC.kimchi}${f.id?'김치 수정':'김치 넣기'}</h3>${kimHTML()}
  <span class="k">무슨 김치인가요?</span><div class="fr-kims">${KIMS.map(n=>`<button type="button" class="cp-chip${f.name===n?' on':''}" data-frkn="${n}">${n}</button>`).join('')}</div>
  <input id="frName" class="field" style="margin-top:7px" placeholder="직접 입력 (예: 엄마 배추김치)" value="${E(f.name)}" autocomplete="off">
  <span class="k">넣은 날</span><div class="fr-inrow"><input id="frInDate" type="date" class="field" value="${E(f.in)}"><button type="button" class="cp-chip" data-frq="in1">어제</button><button type="button" class="cp-chip${f.in?'':' on'}" data-frq="inx">모름</button></div>
  <div class="fr-sug">김치는 기한 없이, 넣은 지 며칠째인지로 보여 드려요.</div>
  <span class="k">메모 <small>(선택)</small></span><input id="frMemo" class="field" placeholder="" value="${E(f.memo)}">
<label class="fr-fchk"><input type="checkbox" id="frFirst"${f.first?' checked':''}>${PIN}<span>먼저 먹기 <small>목록 맨 앞에 표시해요</small></span></label>
    <div class="fr-save"><button type="button" class="btn sub" data-fr="cancel">취소</button><button type="button" class="btn pri" data-fr="save">${f.id?'수정':'추가'}</button></div>`;
  return `<h3>${IC[f.cat||'etc']}${f.id?'수정하기':'냉장고에 추가'}${f.id?'':'<button type="button" class="cp-chip fr-bkgo" data-frbulk>여러 개 한 번에</button>'}</h3>${f.place==='kc'?kimHTML():''}
  <input id="frName" class="field" placeholder="무엇을 넣나요? 예: 계란, 배추" value="${E(f.name)}" autocomplete="off">
  <span class="k">분류 <small>고르면 기한을 맞춰 드려요 · 꾹 눌러 옮기면 순서가 바뀌어요</small></span>
  <div class="fr-cats" id="frCats">${catList().map(([k,n])=>`<button type="button" class="fr-cat${f.cat===k?' on':''}" data-frc="${k}">${IC[k]}<span>${n}</span></button>`).join('')}</div>
  <span class="k">칸</span><div class="fr-places">${PL.map(([k,n])=>`<button type="button" class="fr-cat${f.place===k?' on':''}" data-frp="${k}">${IC[k]}<span>${n}</span></button>`).join('')}</div>
  <div class="fr-two"><div><span class="k">넣은 날</span><input id="frInDate" type="date" class="field" value="${E(f.in)}"></div><div><span class="k">기한</span><input id="frExp" type="date" class="field" value="${E(f.exp)}"></div></div>
  <div class="fr-quick"><span class="k" style="display:inline;margin:0 2px 0 0;align-self:center">넣은 날</span><button type="button" class="cp-chip" data-frq="in1">어제</button><button type="button" class="cp-chip${f.in?'':' on'}" data-frq="inx">모름</button><span class="k" style="display:inline;margin:0 2px 0 8px;align-self:center">기한</span>${[['3','d','+3일'],['7','d','+1주'],['1','m','+1달']].map(([n,u,l])=>`<button type="button" class="cp-chip" data-frq="${n}${u}">${l}</button>`).join('')}<button type="button" class="cp-chip${f.exp?'':' on'}" data-frq="clear">없음</button></div>
  <div class="fr-sug" id="frSug">${sugText()}</div>
  <span class="k">메모 <small>(선택)</small></span><input id="frMemo" class="field" placeholder="" value="${E(f.memo)}">
<label class="fr-fchk"><input type="checkbox" id="frFirst"${f.first?' checked':''}>${PIN}<span>먼저 먹기 <small>목록 맨 앞에 표시해요</small></span></label>
    <div class="fr-save"><button type="button" class="btn sub" data-fr="cancel">취소</button><button type="button" class="btn pri" data-fr="save">${f.id?'수정':'추가'}</button></div>`}
 function pickers(el){['frInDate','frExp'].forEach(id=>{const i=el.querySelector('#'+id);if(i&&window.FamilyPickers)try{FamilyPickers.date({input:i,triggerId:id+'Pick',label:id==='frInDate'?'모름':'기한'});i.value=F[id==='frInDate'?'in':'exp']}catch(e){}})}
 function drawForm(keepFocus){if(!ov)return;const sh=ov.querySelector('.fr-sheet'),st=sh.scrollTop;sh.innerHTML='<div class="fr-grab"></div>'+formHTML();pickers(sh);sh.scrollTop=st}
 function openForm(x,pre){F=x?{id:x.id,name:x.name||'',cat:x.cat||catOf(x.name),place:x.place,in:x.in||TD(),exp:x.exp||'',memo:x.memo||'',auto:!!x.auto,catSet:!!x.cat,kim:!!x.kimchi,first:!!x.first,mv:x.mv||'',p0:x.place,mv0:x.mv||'',e0:x.exp||'',a0:!!x.auto}
   :{id:'',name:pre||'',cat:pre?catOf(pre):'',place:cur,in:TD(),exp:'',memo:'',auto:true,catSet:false,kim:cur==='kc'&&!pre,first:false};
  if(!x&&pre){const p=placeFor(F.cat,F.name);if(p)F.place=p;autoExp()}
  const sh=sheet('',formClick);sh.innerHTML='<div class="fr-grab"></div>'+formHTML();pickers(sh);
  ov.addEventListener('input',formInput);ov.addEventListener('change',formInput);
  if(!x&&!pre)setTimeout(()=>{const n=$('frName');n&&n.focus()},80)}
 function formInput(e){if(!F)return;const id=e.target.id;
  if(id==='frFirst'){F.first=e.target.checked;return}
  if(F.kim){if(id==='frName'){F.name=e.target.value;ov.querySelectorAll('[data-frkn]').forEach(b=>b.classList.toggle('on',b.dataset.frkn===F.name.trim()))}else if(id==='frInDate'){if(F.in!==e.target.value){F.in=e.target.value||'';drawForm()}}else if(id==='frMemo')F.memo=e.target.value;return}
  if(id==='frName'){F.name=e.target.value;return} /* 이름은 기한에 쓰지 않아요 — 고른 분류·칸으로만 계산 (글자 치는 중에 화면이 다시 그려지면 한글 입력이 끊겨요) */
  if(id==='frExp'){if(F.exp!==e.target.value){F.exp=e.target.value;F.auto=false;const h=$('frSug');if(h)h.textContent=''}return}
  if(id==='frInDate'){if(F.in!==e.target.value){F.in=e.target.value||'';autoExp();drawForm()}return}
  if(id==='frMemo')F.memo=e.target.value}
 function redrawKeepName(){const n=$('frName'),pos=n?n.selectionStart:null;drawForm();const m=$('frName');if(m){m.focus();try{m.setSelectionRange(pos,pos)}catch(e){}}}
 function formClick(e){if(e.target.closest('[data-frbulk]')){const pl=F&&F.place;close();return setTimeout(()=>bulkSheet(null,pl),0)}const t=e.target;let b;
  if(b=t.closest('[data-frkim]')){F.kim=b.dataset.frkim==='1';if(F.kim){F.place='kc';F.cat='kimchi';F.exp='';F.auto=false;if(F.name&&!/김치|깍두기|동치미|섞박지|소박이|묵은지/.test(F.name))F.name=''}else{if(KIMS.includes((F.name||'').trim()))F.name='';F.place='kc';F.placeSet=true;F.auto=true;F.catSet=false;F.cat=catOf(F.name);F.exp='';if(F.name)autoExp()}return drawForm()}
  if(b=t.closest('[data-frkn]')){F.name=b.dataset.frkn;return drawForm()}
  if(b=t.closest('[data-frc]')){F.cat=F.cat===b.dataset.frc&&F.catSet?'':b.dataset.frc;F.catSet=!!F.cat;if(!F.placeSet){const p=placeFor(F.cat,F.name);if(p)F.place=p}F.auto=true;autoExp();return drawForm()}
  if(b=t.closest('[data-frp]')){F.place=b.dataset.frp;F.placeSet=true;
   if(F.p0){if(F.place===F.p0){F.mv=F.mv0;F.exp=F.e0;F.auto=F.a0}else{F.mv=TD();F.auto=true;if(!F.cat)F.cat=catOf(F.name)||'etc';F.exp=mvExp({name:F.name,cat:F.cat,exp:F.e0},F.place)}return drawForm()}
   autoExp();return drawForm()}
  if(b=t.closest('[data-frq]')){const q=b.dataset.frq;
   if(q==='in0'||q==='in1'){F.in=AD(TD(),q==='in1'?-1:0);autoExp();return drawForm()}
   if(q==='inx'){F.in='';autoExp();return drawForm()}
   F.auto=false;if(q==='clear')F.exp='';else{F.exp=AD(fBase(),parseInt(q,10),q.slice(-1))}return drawForm()}
  if(b=t.closest('[data-fr]')){const a=b.dataset.fr;if(a==='cancel')return close();
   if(a==='save'){const n=(F.name||'').trim();if(!n){T(F.kim?'무슨 김치인지 골라 주세요':'이름을 적어 주세요');return}
    const fc=ov&&ov.querySelector('#frFirst');if(fc)F.first=fc.checked;
    const d=data(),v=F.kim?{name:n,cat:'kimchi',place:F.place||'kc',in:F.in||'',exp:'',memo:(F.memo||'').trim(),auto:false,kimchi:true,first:!!F.first}:{name:n,cat:F.cat||'',place:F.place,in:F.in||'',exp:F.exp||'',memo:(F.memo||'').trim(),auto:!!(F.auto&&F.exp),kimchi:false,first:!!F.first};
    if(F.id){const x=d.items.find(i=>i.id===F.id);if(x){Object.assign(x,v);if(F.place!==F.p0)x.mv=TD()}}else d.items.push(Object.assign({id:uid()},v));
    put(d);cur=F.place;if(view!=='home')view='box';T(F.id?'수정했어요':PN(F.place)+'에 넣었어요');close();render();homeRender()}}}

 /* 분류 칸 순서 바꾸기: 꾹 눌러서 좌우로 옮기기 */
 (function(){let tm=null,drag=null,sx=0,sy=0,moved=false,justDragged=0;
  const grid=()=>ov&&ov.querySelector('#frCats');
  const save=()=>{const g=grid();if(!g)return;S('fridgeCatOrder',[...g.querySelectorAll('[data-frc]')].map(b=>b.dataset.frc))};
  document.addEventListener('pointerdown',e=>{const b=e.target.closest&&e.target.closest('#frCats [data-frc]');if(!b)return;sx=e.clientX;sy=e.clientY;moved=false;clearTimeout(tm);
   tm=setTimeout(()=>{drag=b;b.classList.add('drag');grid().classList.add('sorting');try{navigator.vibrate&&navigator.vibrate(15)}catch(x){}},380)},true);
  document.addEventListener('pointermove',e=>{if(!drag){if(tm&&(Math.abs(e.clientX-sx)>8||Math.abs(e.clientY-sy)>8)){clearTimeout(tm);tm=null}return}
   e.preventDefault();moved=true;const el=document.elementFromPoint(e.clientX,e.clientY),t=el&&el.closest&&el.closest('#frCats [data-frc]');if(!t||t===drag)return;
   const g=grid(),all=[...g.children],a=all.indexOf(drag),i=all.indexOf(t);if(a<i)t.after(drag);else t.before(drag)},{passive:false});
  document.addEventListener('touchmove',e=>{if(drag)e.preventDefault()},{passive:false});
  const end=()=>{clearTimeout(tm);tm=null;if(!drag)return;drag.classList.remove('drag');const g=grid();g&&g.classList.remove('sorting');drag=null;justDragged=Date.now();save();T('분류 순서를 바꿨어요')};
  document.addEventListener('pointerup',end,true);document.addEventListener('pointercancel',end,true);
  document.addEventListener('click',e=>{if(Date.now()-justDragged<400&&e.target.closest&&e.target.closest('#frCats')){e.stopPropagation();e.preventDefault()}},true);
  document.addEventListener('contextmenu',e=>{if(e.target.closest&&e.target.closest('#frCats'))e.preventDefault()},true)})();
 function out(id,how){const d=data(),x=d.items.find(i=>i.id===id);if(!x)return null;d.items=d.items.filter(i=>i.id!==id);
  d.log.push({id:x.id,name:x.name,cat:x.cat||catOf(x.name),place:x.place,in:x.in||'',exp:x.exp||'',date:TD(),how});put(d);return x}
 function act(a,id){const d=data(),x=d.items.find(i=>i.id===id);if(!x)return;openId=null;
  if(a==='keep'){x.asked=TD();put(d);T('7일 뒤에 다시 물어볼게요')}
  else if(a==='toss'){out(id,'toss');T(`${x.name} 버림으로 기록했어요`)}
  else if(a==='eat'){out(id,'eat');if(!off())bar(`<b>${E(x.name)}</b> 다 먹었어요. 장보기에 다시 넣을까요?`,[['장보기에 넣기',1,()=>addShop(x.name)],['괜찮아요',0,null]])}
  if(!sec.classList.contains('hidden'))render();homeRender()}
 function addShop(n){const a=R('shopping',[]);if(a.some(s=>!s.done&&(s.text||'').trim()===n)){T('이미 장보기에 있어요');return}
  a.push({text:n,done:false,date:TD()});S('shopping',a);try{window.renderShop&&renderShop()}catch(e){}try{window.renderHomeTasks&&renderHomeTasks()}catch(e){}T('장보기에 넣었어요')}

 /* ---------- 아래쪽 질문 막대 (팝업 대신) ---------- */
 let barEl=null,barT=null;
 function bar(html,btns){if(barEl)barEl.remove();clearTimeout(barT);barEl=document.createElement('div');barEl.className='fr-bar';
  barEl.innerHTML=html+`<div class="fr-pair">${btns.map((b,i)=>`<button type="button" class="fz-box${b[1]?'':' plain'}" data-i="${i}">${b[0]}</button>`).join('')}</div>`;
  barEl.addEventListener('click',e=>{const k=e.target.closest('[data-i]');if(!k)return;const f=btns[+k.dataset.i][2];barEl.remove();barEl=null;try{f&&f()}catch(x){}});
  document.body.append(barEl);barT=setTimeout(()=>{if(barEl){barEl.remove();barEl=null}},15000)}
 window.famFridgeBar=bar;

 /* ---------- 장보기에서 산 것 체크 → 냉장고에 넣을까요? ---------- */
 const queue=[];let asking=false;
 function next(){if(asking||!queue.length)return;const n=queue.shift(),cat=catOf(n),g=placeFor(cat,n)||'fr';asking=true;
  const fin=()=>{asking=false;setTimeout(next,250)};
  const putIn=k=>{const d=data(),s=sugg(n,cat,k),kim=k==='kc'&&cat==='kimchi';d.items.push(kim?{id:uid(),name:n,cat,place:k,in:TD(),exp:'',memo:'',auto:false,kimchi:true}:{id:uid(),name:n,cat,place:k,in:TD(),exp:AD(TD(),s.days),memo:'',auto:true});put(d);homeRender();try{if(!sec.classList.contains('hidden'))render()}catch(e){}T(`${PN(k)}에 넣었어요 · 기한은 ${s.days}일 뒤로 추천했어요`);fin()};
  bar(`<b>${E(n)}</b> 냉장고에 넣어 둘까요? 둘 곳을 골라 주세요`,[...[g,...PL.map(p=>p[0]).filter(k=>k!==g)].map(k=>[PN(k),k===g,()=>putIn(k)]),['아니요',0,fin]]);
  setTimeout(()=>{if(asking&&!barEl)fin()},15200)}
 document.addEventListener('change',e=>{const c=e.target;if(!c||c.type!=='checkbox'||!c.checked)return;
  if(!(c.matches('[data-shop],[data-home-shop],[data-independent-shop]')))return;if(off())return;
  let n='';{const a=R('shopping',[]),i=+(c.dataset.shop||c.dataset.homeShop||c.dataset.independentShop);n=a[i]&&a[i].text||''}
  if(!n){const sp=c.parentElement&&c.parentElement.querySelector('span');n=(sp&&sp.firstChild&&sp.firstChild.textContent||'').trim()}
  n=n.replace(/\s+/g,' ').trim();if(!n||NOTFOOD.test(n))return;
  const d=data();if(d.items.some(x=>x.name===n&&x.in===TD()))return;
  if(!queue.includes(n))queue.push(n);setTimeout(next,350)},true);

 /* ---------- 홈 위젯 + 하루 한 번 알림 + 일요일 정리 ---------- */
 function homeRender(){const host=$('homeFridgeList');if(!host)return;const d=data(),t=TD();
  const list=d.items.filter(urgent).sort(order).slice(0,5);let wk='';
  if(new Date().getDay()===0){const soon=d.items.filter(x=>x.exp&&stat(x,t).left<=7).length,old=d.items.filter(x=>stat(x,t).old).length,ws=AD(t,-7),toss=d.log.filter(l=>l.how==='toss'&&l.date>ws).length,eat=d.log.filter(l=>l.how==='eat'&&l.date>ws).length;
   wk=`<div class="fr-wk">이번 주 정리 · 7일 안에 기한 ${soon}개, 오래된 음식 ${old}개 · 지난 7일 다 먹음 ${eat} · 버림 ${toss}</div>`}
  host.innerHTML=wk+(list.length?list.map(x=>`<div class="fr-h" data-frhome="${x.id}">${icOf(x)}<span>${E(x.name)} <small>${PN(x.place)}</small></span>${badge(x,t)}</div>`).join(''):'<div class="muted">곧 먹어야 할 음식이 없어요.</div>')}
 window.famFridgeHome=homeRender;
 window.famFridgeRecs=()=>{try{return recs(data().items)}catch(e){return []}};
 window.famFridgeSoon=()=>{try{const d=data(),t=TD();return d.items.filter(urgent).sort(order).map(x=>{const st=stat(x,t);return {name:x.name,left:x.exp?st.left:null,old:!!st.old}})}catch(e){return []}};
 document.addEventListener('click',e=>{const h=e.target.closest('[data-frhome]'),p=e.target.closest('#homeFridgePanel>b');if(!h&&!p)return;
  let x=null;if(h){x=data().items.find(i=>i.id===h.dataset.frhome);if(x){cur=x.place;openId=x.id}}window.show&&show('fridge');window.scrollTo({top:0,behavior:'smooth'});if(x){openId=x.id;cur=x.place;view='box';mv=false;render()}});
 function dailyNotice(){const t=TD();let k='';try{k=localStorage.getItem('fridge_notice')||''}catch(e){}if(k===t||off())return;
  const d=data(),n0=d.items.filter(x=>x.exp&&stat(x,t).left<=0),n1=d.items.filter(x=>x.exp&&stat(x,t).left===1),n3=d.items.filter(x=>x.exp&&stat(x,t).left>1&&stat(x,t).left<=3);
  if(!n0.length&&!n1.length&&!n3.length)return;try{localStorage.setItem('fridge_notice',t)}catch(e){}
  const nm=a=>a.slice(0,2).map(x=>x.name).join(', ')+(a.length>2?` 외 ${a.length-2}개`:'');
  const parts=[n0.length?`오늘까지·지남: ${E(nm(n0))}`:'',n1.length?`내일까지: ${E(nm(n1))}`:'',n3.length?`3일 안: ${E(nm(n3))}`:''].filter(Boolean);
  bar(`<b>냉장고 확인</b><br>${parts.join('<br>')}`,[['냉장고 보기',1,()=>{window.show&&show('fridge')}],['닫기',0,null]]);if(barEl)barEl.dataset.notice='1'}
 window.famFridgeView=v=>{view=v;render()};
 /* ---------- 음성: “냉장고에 계란, 우유, 두부 넣어 줘” ---------- */
 const VPL=[[/김치\s*냉장고|김냉|김치통/,'kc'],[/냉동\s*(실|시|씰|질|칸|고)|냉동(?=\s*(에|엔|에다|에는|안|으로))/,'fz'],[/실온|찬장|팬트리/,'rt'],[/냉장\s*(고|실|시|씰|칸)|냉장(?=\s*(에|엔|에다|에는|안|으로))/,'fr'],[/냉동/,'fz']];
 const VPLACE=/(김치\s*냉장고|김냉|김치통|냉장\s*고|(냉장|냉동)\s*(실|시|씰|질|칸|고)|(냉장|냉동)(?=\s*(에|엔|에다|에는|안|으로))|실온|찬장|팬트리)/;
 function fridgeVoice(t){t=String(t||'').trim();/* “언제 샀는지 모르는 ~”, “산 날 모르는 ~” → 넣은 날 모름 · “어제 샀어/넣었어” → 어제 */const UNK=/언제\s*(샀|산|넣었|넣은|사\s*왔|들어왔|들어온)\S*\s*(지|는지|건지)?\s*(잘\s*)?모르\S*|(산|넣은|들어온)\s*(날|날짜|때)\s*(는|을|를|도)?\s*모르\S*|날짜\s*(는|를|도)?\s*모르\S*|언제\s*(건지|껀지|것인지)\s*모르\S*/;let dIn=null;if(UNK.test(t)){dIn='';t=t.replace(UNK,' ').replace(/\s+/g,' ').trim()}else if(/어제/.test(t)&&/(샀|사\s*왔|넣었|넣어\s*놨)/.test(t)){dIn='Y';t=t.replace(/어제/,' ').replace(/\s+/g,' ').trim()}const unkAny=dIn==='';/* “계란이랑 감자 샀어”처럼 장소 없이 샀다고 하면 분류대로 냉장고에 */const bought=/(샀|사\s*왔|사옴)\S*\s*$/.test(t)&&!/(사야|살\s*거|사러|살게|사자)/.test(t);if(!VPLACE.test(t)&&!bought&&!(unkAny&&/(있어|있다|있음|있는|넣어|넣었)/.test(t)))return false;if(VPLACE.test(t)&&!/(넣|추가|담|보관|채워|있어|있다|있음|있는|있고|샀|사\s*왔)/.test(t))return false;if(off())return false;
  let pl=null;for(const [re,k] of VPL){if(re.test(t)){pl=k;break}}
  let body=t.replace(/(김치\s*냉장고|김냉|김치통|냉장\s*고|(냉장|냉동)\s*(실|시|씰|질|칸|고)|(냉장|냉동)(?=\s*(에|엔|에다|에는|안|으로))|실온|찬장|팬트리)\s*(안에|에다가|에다|에는|에|엔|으로|로|칸에)?/g,' ').replace(/(좀|다|전부|모두)?\s*(추가|넣어|넣|담아|담|보관|채워|있어|있다|있음|있는|있고|샀|사\s*왔)\S*/g,' ').replace(/꽃이|꼬지/g,'꼬치').replace(/[.。]/g,' ').replace(/(해\s*줘|줘|했어|할게|해)\s*$/,' ');
  const UNIT=/^(\d+|한|두|세|네|다섯|여섯)?\s*(개|팩|봉지|봉|병|모|통|캔|줄|판|마리|근|g|kg|키로|그램|알|송이|단|포기)$/;
  let names=body.split(/\s*[,，、]\s*|\s+(?:이랑|랑|하고|그리고|및)\s+|(?<=[가-힣])(?:이랑|랑|하고)\s+|\s+/).map(x=>x.trim().replace(/(을|를|이랑|랑|하고|도|은|는)$/,'')).filter(x=>x&&!UNIT.test(x)&&!/^(그리고|및|또|오늘|방금|지금|나|내가|우리)$/.test(x));
  {const PRE=/^(냉동|칵테일|꼬마|미니|훈제|양념|크림|오징어|새우|감자|치즈|해시|고구마|김치|소고기|돼지|닭|떡|어묵)$/,SUF=/^(꼬치|튀김|볶음밥|피자|돈가스|돈까스|새우|만두|브라운|볶음|구이|너겟|어묵|오뎅|소시지|떡볶이|핫도그|볶음밥|맛탕)$/,o=[];names.forEach(w=>{const p=o[o.length-1];if(p&&PRE.test(p)&&SUF.test(w))o[o.length-1]=p+w;else o.push(w)});names=o.filter(x=>!/^(냉동|냉장|있|있어)$/.test(x))}
  names=[...new Set(names)].slice(0,20);if(!names.length)return false;
  const DIN=dIn===null?TD():dIn==='Y'?AD(TD(),-1):'';
  if(names.length>1){window.show&&show('fridge');setTimeout(()=>bulkSheet(names,pl,DIN),120);return true}
  const d=data(),added=[];names.forEach(n=>{const cat=catOf(n),k=pl||placeFor(cat,n)||'fr',kim=k==='kc'&&cat==='kimchi';const g=sugg(n,cat||'etc',k);
   const it=kim?{id:uid(),name:n,cat,place:k,in:DIN,exp:'',memo:'',auto:false,kimchi:true}:{id:uid(),name:n,cat,place:k,in:DIN,exp:AD(DIN||TD(),g.days),memo:'',auto:true};d.items.push(it);added.push(it)});
  put(d);homeRender();try{if(!sec.classList.contains('hidden'))render()}catch(e){}
  const by={};added.forEach(x=>(by[x.place]=by[x.place]||[]).push(x.name));
  bar(`<b>냉장고에 넣었어요</b><br>${Object.entries(by).map(([k,a])=>`${PN(k)}: ${E(a.join(', '))}`).join('<br>')}<br><small style="color:var(--muted)">기한은 분류에 맞춰 넣었어요</small>`,[['냉장고 보기',1,()=>{window.show&&show('fridge')}],['되돌리기',0,()=>{const dd=data(),ids=added.map(x=>x.id);dd.items=dd.items.filter(x=>!ids.includes(x.id));put(dd);homeRender();try{render()}catch(e){}T('넣은 걸 취소했어요')}]]);
  return true}

 /* ---------- 음성: 이유식 만들었어 / 이유식 먹였어 ---------- */
 const BABY=/이유식|미음|퓨레|퓌레|유아식|아기\s*반찬/;
 const KIDS=()=>{try{const p=familyProfile||{},a=[{k:'first',n:p.firstName||'첫째'},{k:'second',n:p.secondName||'둘째'}];if(p.thirdName)a.push({k:'third',n:p.thirdName});if(p.fourthName)a.push({k:'fourth',n:p.fourthName});return a}catch(e){return [{k:'first',n:'첫째'},{k:'second',n:'둘째'}]}};
 const kidIn=t=>{const f=KIDS().find(x=>x.n&&t.includes(x.n));if(f)return f.k;const tl=R('timeline',[])||[];const last=tl.filter(x=>x.type==='food').sort((a,b)=>((b.date||'')+(b.time||'')).localeCompare((a.date||'')+(a.time||'')))[0];return last?last.child:(KIDS()[1]||KIDS()[0]).k};
 const NUMK={한:1,하나:1,두:2,둘:2,세:3,셋:3,네:4,넷:4,다섯:5,여섯:6,일곱:7,여덟:8,아홉:9,열:10};
 const cntOf=t=>{const m=t.match(/(\d+|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)\s*(개|통|팩|봉|그릇|칸|큐브)/);return m?(+m[1]||NUMK[m[1]]||1):1};
 const nowHM=()=>{const d=new Date();return String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0')};
 let BM=null;
 function bmDraw(){const sh=ov&&ov.querySelector('.fr-sheet');if(!sh)return;const g=sugg(BM.n,'baby',BM.pl);
  sh.innerHTML=`<div class="fr-grab"></div><h3>${IC.baby||IC.etc}이유식 냉장고에 넣기</h3>
  <span class="k">이름</span><input class="field" data-bmn value="${E(BM.n)}" placeholder="예: 소고기 애호박죽">
  <span class="k">어디에 넣을까요?</span><div class="fr-bm2">${[['fr','냉장실'],['fz','냉동실']].map(([k,n])=>`<button type="button" class="${BM.pl===k?'on':''}" data-bmpl="${k}">${n}<small>${sugg(BM.n,'baby',k).days}일 보관</small></button>`).join('')}</div>
  <span class="k">개수</span><div class="fr-bmc"><button type="button" data-bmc="-1">−</button><b>${BM.c}개</b><button type="button" data-bmc="1">＋</button></div>
  <div class="fr-hint" style="font-size:11.5px;color:#a79bb3;margin:4px 0 10px">기한은 ${AD(TD(),g.days).slice(5).replace('-','.')}까지로 넣어요</div>
  <div class="fr-save"><button type="button" class="btn sub" data-bm="cancel">취소</button><button type="button" class="btn pri" data-bm="save">넣기</button></div>`}
 function babyMadeSheet(name,cnt){BM={n:name||'이유식',pl:'',c:Math.max(1,Math.min(30,cnt||1))};
  sheet('',e=>{const t=e.target;let b;const ni=ov&&ov.querySelector('[data-bmn]');if(ni)BM.n=ni.value;
   if(b=t.closest('[data-bmpl]')){BM.pl=b.dataset.bmpl;return bmDraw()}
   if(b=t.closest('[data-bmc]')){BM.c=Math.max(1,Math.min(30,BM.c+(+b.dataset.bmc)));return bmDraw()}
   if(b=t.closest('[data-bm]')){if(b.dataset.bm==='cancel')return close();const n=(BM.n||'').trim()||'이유식';if(!BM.pl){T('냉장실인지 냉동실인지 골라 주세요');return}
    const d=data(),g=sugg(n,'baby',BM.pl),it={id:uid(),name:n,cat:'baby',place:BM.pl,in:TD(),exp:AD(TD(),g.days),memo:BM.c>1?BM.c+'개':'',auto:true,cnt:BM.c};d.items.push(it);put(d);close();homeRender();try{if(!sec.classList.contains('hidden'))render()}catch(x){}
    bar(`<b>${E(n)}</b> ${BM.c>1?BM.c+'개를 ':''}${PN(BM.pl)}에 넣었어요`,[['냉장고 보기',1,()=>{window.show&&show('fridge')}],['되돌리기',0,()=>{const dd=data();dd.items=dd.items.filter(x=>x.id!==it.id);put(dd);homeRender();try{render()}catch(x){}T('넣은 걸 취소했어요')}]])}});
  bmDraw();setTimeout(()=>{const i=ov&&ov.querySelector('[data-bmn]');if(i&&BM.n==='이유식')i.select()},80)}
 let BF=null;
 const babyItems=()=>data().items.filter(x=>(x.cat||catOf(x.name))==='baby'||BABY.test(x.name||'')).sort((a,b)=>(a.exp||'9').localeCompare(b.exp||'9'));
 function bfDraw(){const sh=ov&&ov.querySelector('.fr-sheet');if(!sh)return;const L=babyItems(),t=TD();
  sh.innerHTML=`<div class="fr-grab"></div><h3>${IC.baby||IC.etc}이유식 먹였어요</h3>
  <span class="k">누가 먹었어요?</span><div class="fr-bkpl">${KIDS().map(k=>`<button type="button" class="cp-chip${BF.kid===k.k?' on':''}" data-bfk="${k.k}">${E(k.n)}</button>`).join('')}</div>
  <span class="k">냉장고에서 꺼냈어요 <small>여러 개 골라도 돼요</small></span>
  ${L.length?`<div class="fr-bfl">${L.map(x=>{const on=BF.sel.includes(x.id),lf=x.exp?DD(t,x.exp):null;return `<button type="button" class="${on?'on':''}" data-bfi="${x.id}"><b>${E(x.name)}</b><small>${PN(x.place)}${(x.cnt||0)>1?' · '+x.cnt+'개':''}${lf!=null?` · ${lf<0?'기한 지남':lf===0?'D-day':'D-'+lf}`:''}</small></button>`}).join('')}</div>`:'<div class="fr-hint" style="font-size:12px;color:#a79bb3;margin:2px 0 8px">냉장고에 이유식이 없어요</div>'}
  <span class="k">직접 입력</span><input class="field" data-bfm value="${E(BF.menu)}" placeholder="냉장고에 없는 메뉴 (예: 바나나 퓨레)">
  <span class="k">먹은 양 <small>모르면 비워 두세요</small></span><div class="fr-bfa"><input class="field" data-bfa inputmode="decimal" value="${E(BF.amt)}" placeholder="양"><span>g</span></div>
  <div class="fr-save"><button type="button" class="btn sub" data-bf="cancel">취소</button><button type="button" class="btn pri" data-bf="save">기록하기</button></div>`}
 function babyFedSheet(kid,amt){BF={kid,sel:[],menu:'',amt:amt||''};
  sheet('',e=>{const t=e.target;let b;const g=k=>ov&&ov.querySelector(k);if(g('[data-bfm]'))BF.menu=g('[data-bfm]').value;if(g('[data-bfa]'))BF.amt=g('[data-bfa]').value;
   if(b=t.closest('[data-bfk]')){BF.kid=b.dataset.bfk;return bfDraw()}
   if(b=t.closest('[data-bfi]')){const id=b.dataset.bfi;BF.sel=BF.sel.includes(id)?BF.sel.filter(x=>x!==id):BF.sel.concat(id);return bfDraw()}
   if(b=t.closest('[data-bf]')){if(b.dataset.bf==='cancel')return close();
    const d=data(),picked=BF.sel.map(id=>d.items.find(x=>x.id===id)).filter(Boolean),names=picked.map(x=>x.name),m=(BF.menu||'').trim();if(m)names.push(m);
    if(!names.length){T('먹인 이유식을 고르거나 적어 주세요');return}
    const amount=String(BF.amt||'').replace(/[^\d.]/g,''),tl=R('timeline',[])||[],rec={id:'v'+Date.now().toString(36),child:BF.kid,date:TD(),time:nowHM(),end:'',dur:'',detail:[],type:'food',sub:'',amount,memo:'',foodMenu:names.join(', '),prog:''};tl.push(rec);S('timeline',tl);
    const outs=[];picked.forEach(x=>{const dd=data(),y=dd.items.find(i=>i.id===x.id);if(!y)return;if((y.cnt||0)>1){y.cnt--;y.memo=y.cnt>1?y.cnt+'개':'';put(dd);outs.push(`${y.name} ${y.cnt}개 남음`)}});/* 개수를 모르면 한 번 먹었다고 냉장고에서 빼지 않아요 */
    close();homeRender();try{if(!sec.classList.contains('hidden'))render()}catch(x){}
    try{const RR=window.familyPageRender;if(RR&&RR.timeline&&!document.getElementById('timeline').classList.contains('hidden'))RR.timeline()}catch(x){}
    const kn=(KIDS().find(k=>k.k===BF.kid)||{n:''}).n;
    bar(`<b>${E(kn)} 이유식</b> ${E(names.join(', '))}${amount?' '+E(amount)+'g':''} 기록했어요${outs.length?`<br><small style="color:var(--muted)">${E(outs.join(' · '))}</small>`:''}${picked.length?'<br><small style="color:var(--muted)">냉장고에는 그대로 두었어요</small>':''}`,picked.length?[['확인',1,null],['다 먹었어요 · 냉장고에서 빼기',0,()=>{picked.forEach(x=>out(x.id,'eat'));homeRender();try{if(!sec.classList.contains('hidden'))render()}catch(x){}T('냉장고에서 뺐어요')}]]:[['확인',1,null]])}});
  bfDraw()}
 function babyVoice(t){t=String(t||'').trim();if(!BABY.test(t))return false;
  if(/(만들|만듦|만들어\s*놨|해\s*놨|해\s*뒀|쒔|끓였|준비했)/.test(t)&&!/(먹|줬)/.test(t)){if(off())return false;
   let n=t.replace(/(오늘|방금|지금|아까|내가|우리)\s*/g,'').replace(/(\d+|한|두|세|네|다섯|여섯|일곱|여덟|아홉|열)\s*(개|통|팩|봉|그릇|칸|큐브)/g,'').replace(/(을|를)?\s*(만들|만듦|만들어|해\s*놨|해\s*뒀|쒔|끓였|준비했)\S*.*$/,'').replace(/\s+/g,' ').trim();if(!n||n==='이유식')n='이유식';
   window.show&&show('fridge');setTimeout(()=>babyMadeSheet(n,cntOf(t)),150);return true}
  if(/(먹였|먹였어|먹임|먹었|줬|먹여)/.test(t)&&!/(남겼|남김|남았|남은)/.test(t)){if(off())return false;const am=(t.match(/(\d+(?:\.\d+)?)\s*(g|그램|그람)/)||[])[1]||'';setTimeout(()=>babyFedSheet(kidIn(t),am),80);return true}
  return false}

 /* ---------- 음성: ○○ 버렸어 / ○○ 다 먹었어 → 이럴 때만 냉장고에서 빼요 ---------- */
 const GONE=/(다\s*먹었|다\s*먹음|다\s*먹어\s*버렸|다\s*썼|다\s*씀|다\s*쓰고|버렸|버림|버려|갖다\s*버|폐기)/;
 function goneVoice(t){t=String(t||'').trim();const m=t.match(GONE);if(!m||off())return false;const toss=/(버렸|버림|버려|갖다\s*버|폐기)/.test(m[0]);
  const body=t.slice(0,m.index).replace(/(냉장\s*고|냉동\s*실|냉장\s*실|김치\s*냉장고|김냉|실온)\s*(에|에서|에\s*있던|에\s*있는|안에|의)?/g,' ').replace(/(오늘|방금|지금|아까|어제|내가|우리|있던|있는|남은|전부|모두|좀)\s*/g,' ');
  const words=body.split(/\s*[,，、]\s*|\s+(?:이랑|랑|하고|그리고|및|와|과)\s+|(?<=[가-힣])(?:이랑|랑|하고)\s+|\s+/).map(x=>x.trim().replace(/(을|를|은|는|이|가|도|이랑|랑|하고)$/,'')).filter(x=>x&&x.length>0&&!/^(그리고|및|또|다)$/.test(x));
  if(!words.length)return false;
  const d=data(),items=d.items.slice().sort((a,b)=>(a.exp||'9').localeCompare(b.exp||'9')),hit=[],miss=[];const ns=x=>String(x||'').replace(/\s+/g,'');
  {const ws=[];for(let i=0;i<words.length;i++){const two=words[i+1]?words[i]+words[i+1]:'';if(two&&items.some(x=>ns(x.name)===two)){ws.push(two);i++}else ws.push(words[i])}
   ws.forEach(w=>{const pool=items.filter(x=>!hit.includes(x));const f=pool.find(x=>ns(x.name)===w)||pool.find(x=>ns(x.name).includes(w))||pool.find(x=>w.length>1&&w.includes(ns(x.name)));if(f)hit.push(f);else miss.push(w)})}
  if(!hit.length)return false;
  const how=toss?'toss':'eat',snap=JSON.stringify(data());hit.forEach(x=>out(x.id,how));homeRender();try{if(!sec.classList.contains('hidden'))render()}catch(e){}
  bar(`<b>냉장고에서 뺐어요</b> <small style="color:var(--muted)">${toss?'버림':'다 먹음'}으로 기록</small><br>${E(hit.map(x=>x.name).join(', '))}${miss.length?`<br><small style="color:var(--muted)">냉장고에 없어요: ${E(miss.join(', '))}</small>`:''}`,[...(toss?[]:[['장보기에 다시 넣기',1,()=>{hit.forEach(x=>addShop(x.name))}]]),['되돌리기',0,()=>{try{S('fridge',JSON.parse(snap))}catch(e){}homeRender();try{render()}catch(e){}T('되돌렸어요')}],['확인',toss?1:0,null]]);
  return true}
 window.famGoneVoice=goneVoice;
 window.famBabyVoice=babyVoice;
 /* ---------- 음성: 오늘 메뉴 추천 / 일기 쓸게 ---------- */
 function goVoice(t){t=String(t||'').replace(/\s+/g,' ').trim();
  if(/(메뉴|뭐\s*(해\s*)?먹|요리|반찬|저녁|점심|아침).{0,8}(추천|골라|정해)|뭐\s*(해\s*)?먹지|뭐\s*(해\s*)?먹을까/.test(t)){if(window.famKitchenGo)famKitchenGo('rec');else{window.show&&show('fridge');try{view='rec';render()}catch(e){}}return true}
  if(/일기.{0,4}(쓸|쓰|적을|적|써)/.test(t)){try{window.famDiaryNew&&famDiaryNew()}catch(e){console.error(e)}return true}
  return false}
 window.famGoVoice=goVoice;
 window.famFridgeVoice=fridgeVoice;
 /* ---------- 여러 개 한 번에 넣기 (음성·직접) : 줄마다 이름·넣은 날 ---------- */
 let BK=null;
 function bulkHTML(){const rows=BK.rows;return `<h3>${IC.etc}여러 개 한 번에</h3>
  <span class="k">칸</span><div class="fr-bkpl">${[['','알아서'],['fr','냉장실'],['fz','냉동실'],['kc','김치냉장고'],['rt','실온']].map(([k,n])=>`<button type="button" class="cp-chip${BK.pl===k?' on':''}" data-bkpl="${k}">${n}</button>`).join('')}</div>
  <span class="k">넣은 날 <small>모두 같게</small></span><div class="fr-bkpl">${[['t','오늘'],['y','어제'],['u','모름']].map(([k,n])=>`<button type="button" class="cp-chip" data-bkall="${k}">${n}</button>`).join('')}</div>
  <div class="fr-bkl">${rows.map((r,i)=>`<div class="fr-bkr" data-i="${i}"><button type="button" class="fr-bkic" data-bkic="${i}" aria-label="분류 바꾸기">${icOf({cat:r.c||catOf(r.n),name:r.n})}</button><input class="field" data-bkn="${i}" value="${E(r.n)}" placeholder="이름">${i?`<button type="button" class="fr-bkm" data-bkm="${i}" title="위와 합치기">⤒</button>`:'<span class="fr-bkm0"></span>'}<input type="date" class="field fr-bkd" data-bkd="${i}" value="${r.d}"><button type="button" class="fr-bkx" data-bkx="${i}">✕</button></div>${BK.ic===i?`<div class="fr-bkcp">${CATS.map(([k,n])=>`<button type="button" data-bkcat="${k}" class="${(r.c||catOf(r.n))===k?'on':''}" title="${n}">${icOf({cat:k,name:''})}<i>${n}</i></button>`).join('')}</div>`:''}`).join('')}</div>
  <button type="button" class="cp-chip fr-bkadd" data-bkadd>＋ 한 줄 더</button>
  <div class="fr-hint" style="font-size:11px;color:#a79bb3;line-height:1.5;margin:2px 0 8px">⤒ 누르면 위 줄과 이름을 합쳐요 (예: 칵테일 + 새우). 날짜를 비우면 ‘넣은 날 모름’</div>
  <div class="fr-save"><button type="button" class="btn sub" data-bk="cancel">취소</button><button type="button" class="btn pri" data-bk="save">${rows.filter(r=>r.n.trim()).length}개 넣기</button></div>`}
 function bulkDraw(){const sh=ov&&ov.querySelector('.fr-sheet');if(!sh)return;const y=sh.scrollTop;sh.innerHTML='<div class="fr-grab"></div>'+bulkHTML();sh.scrollTop=y}
 function bulkSheet(names,pl,din){const D0=din===undefined?TD():din;BK={pl:pl||'',rows:(names&&names.length?names:['','','']).map(n=>({n,d:D0}))};
  sheet('',e=>{const t=e.target;let b;
   if(b=t.closest('[data-bkic]')){const i=+b.dataset.bkic;BK.ic=BK.ic===i?null:i;return bulkDraw()}
   if(b=t.closest('[data-bkcat]')){if(BK.ic!=null&&BK.rows[BK.ic])BK.rows[BK.ic].c=b.dataset.bkcat;BK.ic=null;return bulkDraw()}
   if(b=t.closest('[data-bkpl]')){BK.pl=b.dataset.bkpl;return bulkDraw()}
   if(b=t.closest('[data-bkall]')){const k=b.dataset.bkall,d=k==='t'?TD():k==='y'?AD(TD(),-1):'';BK.rows.forEach(r=>r.d=d);return bulkDraw()}
   if(b=t.closest('[data-bkm]')){const i=+b.dataset.bkm,a=BK.rows[i-1],c=BK.rows[i];a.n=(a.n+c.n).replace(/\s+/g,'');BK.rows.splice(i,1);return bulkDraw()}
   if(b=t.closest('[data-bkx]')){BK.rows.splice(+b.dataset.bkx,1);if(!BK.rows.length)BK.rows.push({n:'',d:TD()});return bulkDraw()}
   if(t.closest('[data-bkadd]')){BK.rows.push({n:'',d:BK.rows.length?BK.rows[BK.rows.length-1].d:TD()});bulkDraw();setTimeout(()=>{const l=ov.querySelectorAll('[data-bkn]');l[l.length-1]&&l[l.length-1].focus()},50);return}
   if(t.closest('[data-bk="cancel"]'))return close();
   if(t.closest('[data-bk="save"]')){const rows=BK.rows.filter(r=>r.n.trim());if(!rows.length)return T('이름을 적어 주세요');const d=data(),added=[];
    rows.forEach(r=>{const n=r.n.trim(),cat=r.c||catOf(n),k=BK.pl||placeFor(cat,n)||'fr',kim=k==='kc'&&cat==='kimchi',g=sugg(n,cat||'etc',k);
     const it=kim?{id:uid(),name:n,cat,place:k,in:r.d||'',exp:'',memo:'',auto:false,kimchi:true}:{id:uid(),name:n,cat,place:k,in:r.d||'',exp:AD(r.d||TD(),g.days),memo:'',auto:true};d.items.push(it);added.push(it)});
    put(d);close();homeRender();try{render()}catch(er){}
    const by={};added.forEach(x=>(by[x.place]=by[x.place]||[]).push(x.name));T(Object.entries(by).map(([k,a])=>`${PN(k)} ${a.length}개`).join(' · ')+' 넣었어요');return}});
  ov.addEventListener('input',e=>{const t=e.target;if(t.dataset.bkn!==undefined)BK.rows[+t.dataset.bkn].n=t.value;if(t.dataset.bkd!==undefined)BK.rows[+t.dataset.bkd].d=t.value});
  ov.addEventListener('change',e=>{const t=e.target;if(t.dataset.bkd!==undefined){BK.rows[+t.dataset.bkd].d=t.value}if(t.dataset.bkn!==undefined){BK.rows[+t.dataset.bkn].n=t.value;bulkDraw()}});
  bulkDraw()}
 window.famFridgeBulk=bulkSheet;

 {const hook=()=>{const V=window.FamilyVoiceExtra;if(!V||V.__fr)return;const oh=V.handle;V.handle=function(t){try{if(goVoice(t)||goneVoice(t)||babyVoice(t)||fridgeVoice(t))return true}catch(e){console.error(e)}return oh.apply(this,arguments)};V.__fr=1};hook();setTimeout(hook,1500)}

 /* 식단표에도 냉장고 추천 요리 (같은 내용) */
 function mealRec(){const m=$('meals');{const ob=$('mealFridgeRec');if(ob)ob.remove()}if(m)return; /* 뭐 해 먹지는 작은부엌에서 따로 열어요 */if(!m||off())return;let box=$('mealFridgeRec');if(!box){box=document.createElement('div');box.id='mealFridgeRec';const h=m.querySelector('.row'),pm=h&&h.nextElementSibling&&h.nextElementSibling.matches('p')?h.nextElementSibling:h;if(pm)pm.after(box);else m.prepend(box);
   box.addEventListener('click',e=>{const t=e.target;let b;
    if(b=t.closest('[data-frrc]')){rcOpen=rcOpen===b.dataset.frrc?null:b.dataset.frrc;return mealRec()}
    if(b=t.closest('[data-frshop]')){const a=R('shopping',[]);let n=0;b.dataset.frshop.split(',').forEach(k=>{if(!a.some(x=>!x.done&&(x.text||'').trim()===k)){a.push({text:k,done:false,date:TD()});n++}});S('shopping',a);try{window.renderShop&&renderShop()}catch(x){}T(n?`장보기에 ${n}개 넣었어요`:'이미 장보기에 있어요');return}
    if(t.closest('[data-mrgo]')){window.show&&show('fridge');view='rec';render();window.scrollTo({top:0})}})}
  box.innerHTML=recHTML(data()).replace('<div class="fr-pnh">오늘 뭐 해 먹지?','<div class="fr-pnh">냉장고 추천 요리 <button type="button" class="fr-link" data-mrgo style="float:right;padding:0">냉장고 ›</button><br><span style="font-weight:400">오늘 뭐 해 먹지?</span>');{const dv=$('dietEntryView');box.style.display=dv&&dv.hidden?'none':''}}
 {const prev=window.familyPageRender.meals;window.familyPageRender.meals=function(){try{prev&&prev.apply(this,arguments)}catch(e){}try{mealRec()}catch(e){}}}


 /* 이유식 메뉴 여러 개: 메뉴마다 양 */
 (()=>{const add=()=>{const box=$('tlFoodMore');if(!box)return;const d=document.createElement('div');d.className='tl-frow';d.innerHTML='<input class="field" data-fm maxlength="40" placeholder="메뉴"><input class="field" data-fa inputmode="decimal" placeholder="양 (g)"><button type="button" class="tl-fx" aria-label="빼기">×</button>';box.append(d);d.querySelector('[data-fm]').focus()};
  const boot=()=>{const b=$('tlFoodAdd'),box=$('tlFoodMore');if(!b||b._on)return;b._on=1;b.addEventListener('click',add);box.addEventListener('click',e=>{const x=e.target.closest('.tl-fx');if(x)x.closest('.tl-frow').remove()})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot()})();
 /* ---------- 육아 기록: 냉장고에서 고르기 ---------- */
 function pickHTML(kind){const t=TD(),its=data().items.filter(x=>!x.kimchi&&(x.cat||catOf(x.name))!=='sauce');
  const pri=kind==='food'?['baby','veg','meat','sea','egg','grain']:['snack','fruit','ice','dairy','bread','baby','drink'];
  const rk=x=>{const c=x.cat||catOf(x.name)||'etc',i=pri.indexOf(c);return (i<0?50:i)*100+(x.exp?Math.min(stat(x,t).left,99):99)};
  const dk=x=>x.exp?stat(x,t).left:9999,ak=x=>String(x.date||x.added||x.at||''),G=[['fz','냉동'],['fr','냉장'],['rt','실온']],grp=k=>its.filter(x=>(k==='fr'?['fr','kc'].includes(x.place)||!['fz','rt'].includes(x.place):x.place===k)).sort((a,b)=>dk(a)-dk(b)||ak(a).localeCompare(ak(b)));
  const card=x=>{const s=stat(x,t),u=x.exp&&s.left<=3;return `<button type="button" class="frp-c${u?' u':''}" data-frpick="${E(x.name)}">${icOf(x)}${E(x.name)}${x.exp?`<em>${s.left<0?'지남':s.left===0?'오늘':'D-'+s.left}</em>`:''}</button>`};
  return `<div class="frp-h">냉장고에 있는 것 <small>유통기한 가까운 순</small><button type="button" class="frp-x" data-frpx>닫기</button></div>${its.length?`<div class="frp-g3">${G.map(([k,n])=>{const L=grp(k);return `<div class="frp-col ${k}"><b class="frp-ch">${n} <i>${L.length}</i></b><div class="frp-cl">${L.length?L.map(card).join(''):'<span class="frp-e">없어요</span>'}</div></div>`}).join('')}</div>`:'<div class="frp-e">냉장고가 비어 있어요</div>'}`}
 function pickBtn(wrapId,inputId,kind){const w=$(wrapId),inp=$(inputId);if(!w||!inp||w.querySelector('.frp-b'))return;const lab=w.querySelector('label');if(!lab)return;
  const row=document.createElement('div');row.className='frp-row';lab.before(row);row.append(lab);
  const b=document.createElement('button');b.type='button';b.className='frp-b';b.innerHTML=IC.fr+'냉장고에서';row.append(b);
  const box=document.createElement('div');box.className='frp-box';box.hidden=true;inp.after(box);
  /* 이유식: 버튼은 하나, 마지막으로 커서를 둔 메뉴 칸에 들어감(없어졌으면 첫 칸). 상자는 그 칸 바로 밑에 */
  let tgt=inp;const more=kind==='food'&&$('tlFoodMore'),cur=()=>(tgt=tgt.isConnected?tgt:inp),mark=()=>{document.querySelectorAll('.frp-t').forEach(e=>e.classList.remove('frp-t'));if(!box.hidden)cur().classList.add('frp-t')};
  const hide=()=>{box.hidden=true;mark()},place=()=>{const c=cur();(c.closest('.tl-frow')||c).after(box);mark()};
  if(more)[w,more].forEach(p=>p.addEventListener('focusin',e=>{const t=e.target;if(t!==inp&&!t.matches('[data-fm]'))return;tgt=t;if(!box.hidden)place()}));
  b.addEventListener('click',()=>{if(off())return T('설정에서 냉장고가 꺼져 있어요');if(!box.hidden&&box.isConnected)return hide();box.hidden=false;box.innerHTML=pickHTML(kind);place()});
  box.addEventListener('click',e=>{if(e.target.closest('[data-frpx]')){hide();return}const c=e.target.closest('[data-frpick]');if(!c)return;const n=c.dataset.frpick,to=cur(),v=to.value.trim();
   if(kind==='snack'){const parts=v?v.split(/\s*,\s*/):[];if(!parts.includes(n))parts.push(n);to.value=parts.join(', ')}else to.value=v&&!v.includes(n)?v+', '+n:n;
   to.dispatchEvent(new Event('input',{bubbles:true}));c.classList.add('on');setTimeout(hide,180)});
  document.addEventListener('click',e=>{if(!box.hidden&&!box.contains(e.target)&&e.target!==b&&!b.contains(e.target)&&!(more&&e.target.matches&&(e.target===inp||e.target.matches('#tlFoodMore [data-fm]'))))hide()})}
 const pickBoot=()=>{pickBtn('tlFoodMenuWrap','tlFoodMenu','food');pickBtn('tlSnackWrap','tlSnack','snack')};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',pickBoot);else pickBoot();
 /* ---------- 입력칸 자동 완성: 예전에 적은 것 불러오기 (가계부 최근 내역처럼) ---------- */
 const SUGSRC={
  tlHospN:a=>a.map(x=>x.hosp),tlHospDx:a=>a.map(x=>x.dx),tlFoodMenu:a=>a.map(x=>x.foodMenu),tlProg:a=>a.map(x=>x.prog),
  tlSnack:a=>a.flatMap(x=>String(x.item||'').split(/\s*,\s*/)),tlMemo:a=>a.map(x=>x.memo),vac:a=>a.flatMap(x=>Array.isArray(x.vac)?x.vac:[]),
  frName:()=>{const d=data();return d.items.map(x=>x.name).concat(d.log.map(x=>x.name))}};
 let sgBox=null,sgIn=null;
 function sgList(inp){const k=inp.matches('[data-vac]')?'vac':inp.id,f=SUGSRC[k];if(!f)return [];let a=[];try{a=k==='frName'?f():f((R('timeline',[])||[]).slice().sort((x,y)=>String(x.date||'').localeCompare(String(y.date||''))))}catch(e){}
  const q=inp.value.trim().split(/\s*,\s*/).pop().replace(/\s+/g,''),cnt={},last={};if(!q)return [];
  a.forEach((v,i)=>{v=String(v||'').trim();if(!v)return;cnt[v]=(cnt[v]||0)+1;last[v]=i});
  return Object.keys(cnt).filter(v=>{const z=v.replace(/\s+/g,'');return z!==q&&z.includes(q)}).sort((x,y)=>(y.replace(/\s+/g,'').startsWith(q)-x.replace(/\s+/g,'').startsWith(q))||cnt[y]-cnt[x]||last[y]-last[x]).slice(0,6)}
 function sgHide(){if(sgBox){sgBox.remove();sgBox=null;sgIn=null}}
 function sgShow(inp){const L=sgList(inp);if(!L.length)return sgHide();if(!sgBox){sgBox=document.createElement('div');sgBox.className='fam-sug';
   sgBox.addEventListener('mousedown',e=>e.preventDefault());sgBox.addEventListener('touchstart',e=>{},{passive:true});
   sgBox.addEventListener('click',e=>{const b=e.target.closest('[data-sg]');if(!b||!sgIn)return;const v=b.dataset.sg,inp=sgIn;
    if(inp.id==='tlSnack'){const p=inp.value.split(/\s*,\s*/);p[p.length-1]=v;inp.value=p.join(', ')}else inp.value=v;
    sgHide();inp.dispatchEvent(new Event('input',{bubbles:true}));inp.dispatchEvent(new Event('change',{bubbles:true}));sgHide()})}
  sgIn=inp;sgBox.innerHTML=`<div class="fam-sug-h">예전에 적은 것</div>`+L.map(v=>`<button type="button" data-sg="${E(v)}">${E(v)}</button>`).join('');
  if(sgBox.previousElementSibling!==inp)inp.after(sgBox)}
 document.addEventListener('input',e=>{const t=e.target;if(!(t instanceof HTMLInputElement))return;if(t===sgIn&&sgBox&&!document.activeElement)return;
  if(SUGSRC[t.id]||t.matches('[data-vac]'))sgShow(t)},true);
 document.addEventListener('focusout',e=>{if(e.target===sgIn)setTimeout(()=>{if(document.activeElement!==sgIn)sgHide()},150)},true);
 window.addEventListener('family-data-changed',e=>{const k=e.detail&&e.detail.key;if(k&&!/fridge/.test(k))return;homeRender();if(!sec.classList.contains('hidden'))render()});
 const boot=()=>{homeRender();setTimeout(()=>{const home=$('home');if(home&&!home.classList.contains('hidden'))dailyNotice()},2500)};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* 투약 하나로: 어른(엄마·아빠) ↔ 아이 칩을 오가며 같은 투약 메뉴 안에서 */
(function(){
 const kids=()=>{try{return (window.__medKids&&__medKids())||[]}catch(e){return []}};
 const kidOff=()=>{try{const h=(typeof familyProfile!=='undefined'&&familyProfile&&familyProfile.hidden)||{};return !!h.t_meds||(typeof familyProfile!=='undefined'&&familyProfile&&familyProfile.kidsOn===false)}catch(e){return false}};
 const E=x=>String(x==null?'':x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 function fixPm(){const w=document.getElementById('pmWho');if(!w||w.querySelector('.fr-kid')||kidOff())return;
  kids().forEach(k=>{const b=document.createElement('button');b.type='button';b.className='cp-chip fr-kid';b.dataset.medKid=k.k;b.innerHTML=(k.i||'')+E(k.n);w.append(b)})}
 function fixMd(){const w=document.getElementById('mdKids');if(!w||w.querySelector('.fr-adult'))return;
  [['dad','아빠'],['mom','엄마']].forEach(([k,n])=>{const b=document.createElement('button');b.type='button';b.className='cp-chip fr-adult';b.dataset.medAdult=k;b.textContent=n;w.prepend(b)})}
 document.addEventListener('click',e=>{const k=e.target.closest('[data-med-kid]');if(k){e.stopPropagation();window.show('meds');try{__medKidGo(k.dataset.medKid)}catch(x){}window.scrollTo({top:0});return}
  const a=e.target.closest('[data-med-adult]');if(a){e.stopPropagation();window.show('pmeds');const c=document.querySelector('#pmWho [data-pmw="'+a.dataset.medAdult+'"]');c&&c.click();window.scrollTo({top:0})}},true);
 const os=window.show;if(typeof os==='function')window.show=function(tab){const r=os.apply(this,arguments);if(tab==='meds'){const t=document.querySelector('#homeAppGrid [data-open="pmeds"]');t&&t.classList.add('selected')}return r};
 const mo=new MutationObserver(()=>{fixPm();fixMd()});
 const boot=()=>{const m=document.querySelector('main')||document.body;mo.observe(m,{childList:true,subtree:true});fixPm();fixMd()};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

/* 기념일 및 일정: 날짜·종류 칸 너비를 가장 긴 것에 맞춰 제목이 한 세로줄에서 시작하게 */
(function(){
 function eq(){const h=document.getElementById('homeAnniversaries');if(!h||!h.offsetParent)return;
  ['.anv-date','.anv-type'].forEach(q=>{const els=[...h.querySelectorAll(q)];if(!els.length)return;els.forEach(e=>{e.style.minWidth='0';e.style.width='auto'});
   const w=Math.ceil(Math.max(...els.map(e=>e.getBoundingClientRect().width)));els.forEach(e=>{e.style.width=w+'px';e.style.minWidth=w+'px'})})}
 let busy=false;const run=()=>{if(busy)return;busy=true;requestAnimationFrame(()=>{eq();busy=false})};
 const boot=()=>{const h=document.getElementById('homeAnniversaries');if(!h)return;new MutationObserver(run).observe(h,{childList:true});run();window.addEventListener('resize',run);document.addEventListener('click',()=>setTimeout(run,450))};
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot);else boot();
})();

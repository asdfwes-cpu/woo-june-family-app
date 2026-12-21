/* ---------- 펫 (단계마다 자라는 모습 · 입체감 · 사는 곳) ---------- */
const SP=[
 /* [코드, 이름, 몸색, 배색, 사는 곳, 말] */
 ['rabbit','토끼','#fdfbff','#f7c6d6','meadow',['깡총깡총!','당근 먹고 싶어요']],
 ['cat','고양이','#f7d9a6','#f9c4cf','roof',['야옹~ 지붕 위가 좋아','햇볕이 따뜻해요']],
 ['dog','강아지','#f3d3a4','#b8875a','meadow',['멍멍! 같이 놀자','꼬리 흔들흔들']],
 ['bear','곰돌이','#c99a66','#ecc99c','meadow',['꿀이 제일 좋아','안아 줄래요?']],
 ['chick','병아리','#fbe07a','#f6c14a','meadow',['삐약삐약!','엄마 어디 있어요?']],
 ['penguin','펭귄','#5f6b8c','#ffffff','pond',['뒤뚱뒤뚱','물놀이 할래요']],
 ['fox','여우','#f6a55a','#ffffff','meadow',['꼬리가 폭신해요','숨바꼭질 하자']],
 ['panda','판다','#ffffff','#4c4560','meadow',['대나무 맛있어','데굴데굴']],
 ['koala','코알라','#c4c8d4','#f2f2f6','tree',['나무에서 쿨쿨','졸려요~']],
 ['hamster','햄스터','#f4ca92','#fff6ea','meadow',['볼에 해바라기씨!','쳇바퀴 돌릴래']],
 ['squirrel','다람쥐','#c98d5c','#f5dcbd','trunk',['도토리 숨겨 놨어','나무 구멍이 내 집이야']],
 ['duck','오리','#fff8d4','#f4a24e','pond',['꽥꽥!','헤엄치는 거 봐요']],
 ['frog','개구리','#93d48f','#dcf2cc','pond',['개굴개굴','폴짝!']],
 ['pig','아기돼지','#f9c6d4','#f4a3bb','fence',['꿀꿀~','진흙 놀이 좋아']],
 ['sheep','양','#fffbf2','#efe2d0','fence',['메에~','털이 보송보송']],
 ['goat','염소','#f5f1ea','#d9cbb4','fence',['음매~ 풀 맛있다','울타리 안이 편해']],
 ['lion','사자','#f8d78e','#e9a24e','meadow',['어흥! 무섭지 않아','갈기 멋있죠?']],
 ['tiger','호랑이','#f7ba62','#fff8ea','meadow',['어흥~','줄무늬 예쁘죠']],
 ['elephant','코끼리','#bcc6dc','#aab4ca','meadow',['뿌우~','코로 물 뿌려 줄게']],
 ['owl','부엉이','#c99a66','#f5e2c2','branch',['부엉부엉','밤에 더 잘 보여요']],
 ['turtle','거북이','#b2dfa6','#6fbe6d','pond',['천천히 가도 괜찮아','등껍질 튼튼해']],
 ['unicorn','유니콘','#fffcff','#f9bcdc','meadow',['무지개 타고 왔어','소원을 말해 봐']],
 ['dino','공룡','#9edaa9','#6fbe7b','meadow',['크앙!','나 사실 착해']],
 ['mouse','생쥐','#dcd6e2','#f7c3d2','meadow',['찍찍!','치즈 있어요?']],
 ['seal','물범','#dce7f1','#ffffff','pond',['물속이 시원해','박수 짝짝']],
 ['deer','아기사슴','#dcab7b','#fff4e2','meadow',['숲이 좋아요','살금살금']],
 ['otter','수달','#bb8a5d','#eed5b7','pond',['조개 깨 먹자','둥둥 떠 있어']],
 ['hedgehog','고슴도치','#ecd4b4','#9c7c5c','meadow',['가시는 안 아파','굴러가요~']],
 ['bird','파랑새','#8ec6f0','#ffffff','sky',['짹짹! 하늘 산책','바람이 좋아요']],
 ['bee','꿀벌','#fbd85a','#4c4560','flower',['윙윙~ 꿀 모으는 중','꽃이 좋아']],
 ['butterfly','나비','#f8b4d0','#bfe0f8','flower',['팔랑팔랑','꽃향기 맡아요']],
 ['ladybug','무당벌레','#f26f6f','#4c4560','flower',['점이 일곱 개!','잎사귀 위가 좋아']],
 ['snail','달팽이','#f0d6b0','#d79a6a','meadow',['느릿느릿','집을 등에 지고 다녀']],
 ['monkey','원숭이','#b9855a','#f3d6b4','tree',['우끼끼!','바나나 주세요']],
 ['cow','젖소','#ffffff','#f7c6d2','fence',['음메~','우유 마실래?']],
 ['horse','조랑말','#c98d5c','#7a4f32','fence',['히힝!','달리기 시합 하자']]];
const SPM=Object.fromEntries(SP.map(s=>[s[0],s]));
const INSECT=new Set(['bee','butterfly','ladybug','snail']);
/* 색 밝게·어둡게 */
const shade=(h,p)=>{const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=p<0?0:255,t=Math.abs(p);r=Math.round((f-r)*t+r);g=Math.round((f-g)*t+g);b=Math.round((f-b)*t+b);return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)};
let PUID=0;
function petSVG(sp,lv){const s=SPM[sp]||SP[0],[k,,C,A]=s,o='#4a4058',u='p'+(++PUID),L=Math.max(1,Math.min(3,lv||1));
 const G=(id,c)=>`<radialGradient id="${u}${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${shade(c,.55)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${shade(c,-.16)}"/></radialGradient>`;
 const defs=`<defs>${G('b',C)}${G('a',A)}<linearGradient id="${u}gd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6c4"/><stop offset="1" stop-color="#f2c232"/></linearGradient></defs>`;
 const fB=`url(#${u}b)`,fA=`url(#${u}a)`,ln=shade(C,-.28);
 const E=(x,y,rx,ry,f,st)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f}"${st?` stroke="${st}" stroke-width="1.1"`:''}/>`;
 const Ci=(x,y,r,f,st)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${st?` stroke="${st}" stroke-width="1.1"`:''}/>`;
 const P=(d,f,st,w)=>`<path d="${d}" fill="${f||'none'}"${st?` stroke="${st}" stroke-width="${w||1.2}" stroke-linecap="round" stroke-linejoin="round"`:''}/>`;
 const shadow=E(32,61,L===1?13:L===2?16:19,2.6,'#5a4a7a22');
 /* 곤충 */
 if(INSECT.has(k)){const z=L===1?.8:L===2?.95:1.1,T=`translate(32 36) scale(${z}) translate(-32 -36)`;let g='';
  if(k==='bee')g=E(20,24,9,7,'#ffffffcc','#b8d8f0')+E(44,24,9,7,'#ffffffcc','#b8d8f0')+E(32,38,14,12,fB,ln)+P('M22 34h20M21 40h22',0,A,3.2)+Ci(32,24,9,fB,ln)+P('M28 16q-3-6-6-6M36 16q3-6 6-6',0,A,1.4)+Ci(22,10,1.6,A)+Ci(42,10,1.6,A)+P('M32 50l0 5',0,A,2);
  if(k==='butterfly')g=E(20,26,12,11,fB,ln)+E(44,26,12,11,fB,ln)+E(22,44,9,8,fA,shade(A,-.3))+E(42,44,9,8,fA,shade(A,-.3))+Ci(18,24,3,'#fff8')+Ci(46,24,3,'#fff8')+E(32,35,3,13,'#6a5a7a')+Ci(32,21,4.2,'#6a5a7a')+P('M30 18q-4-6-7-6M34 18q4-6 7-6',0,'#6a5a7a',1.2);
  if(k==='ladybug')g=E(32,38,17,15,fB,ln)+P('M32 24v29',0,A,1.4)+[[24,33],[40,33],[23,43],[41,43],[32,48],[27,39],[37,39]].map(([x,y])=>Ci(x,y,2.4,A)).join('')+Ci(32,23,8,A)+E(27,20,3,2,'#fff6')+P('M28 17q-3-5-6-5M36 17q3-5 6-5',0,A,1.2);
  if(k==='snail')g=E(30,50,20,6,fA,shade(A,-.3))+Ci(36,36,14,fB,ln)+P('M36 36m-9 0a9 9 0 1 0 9-9a6 6 0 1 0 6 6a3 3 0 1 0-3 3',0,ln,1.6)+P('M14 48q-2-10 2-16M18 47q0-10 4-15',0,fA,4);
  const face=k==='snail'?Ci(16,31,2,o)+Ci(22,31,2,o)+P('M16 37q3 2 6 0',0,o,1.1):k==='butterfly'?'':Ci(28.5,k==='bee'?24:23,1.8,'#fff')+Ci(35.5,k==='bee'?24:23,1.8,'#fff')+Ci(28.7,k==='bee'?24:23,.9,o)+Ci(35.7,k==='bee'?24:23,.9,o);
  let acc='';if(L>=2)acc+=P('M24 52q8 4 16 0',0,'#f48fb8',2.6);if(L>=3)acc+=P('M23 13l3-7 4 4 2-6 2 6 4-4 3 7z',`url(#${u}gd)`,'#d4a020',1);
  return `<svg viewBox="0 0 64 64" aria-hidden="true">${defs}${shadow}<g transform="${T}">${g}${face}${acc}</g></svg>`}
 /* 동물: 1단계 아기(머리 크게) → 2단계 어린이 → 3단계 다 큰 모습 */
 const hx=32,hy=L===1?30:L===2?27:24,hr=L===1?16:L===2?14:12.5,by=L===1?50:L===2?46:44,bw=L===1?12:L===2?15:17,bh=L===1?10:L===2?13:16;
 const sx=x=>hx+(x-32)*hr/16,sy=y=>hy+(y-29)*hr/16,sr=r=>r*hr/16;
 let back='',ear='',top='',feat='',extra='';
 switch(k){
  case'rabbit':{const h=L===1?10:L===2?11:11.5;ear=E(sx(25),hy-hr-h*.25,sr(4.6),h,fB,ln)+E(sx(39),hy-hr-h*.25,sr(4.6),h,fB,ln)+E(sx(25),hy-hr-h*.2,sr(2.2),h*.7,fA)+E(sx(39),hy-hr-h*.2,sr(2.2),h*.7,fA);break}
  case'cat':case'tiger':case'fox':{const tip=k==='fox'?12:9;ear=P(`M${sx(17)} ${sy(22)}L${sx(18)} ${sy(22)-tip-4}L${sx(28)} ${sy(15)}z`,fB,ln)+P(`M${sx(47)} ${sy(22)}L${sx(46)} ${sy(22)-tip-4}L${sx(36)} ${sy(15)}z`,fB,ln)+P(`M${sx(19.5)} ${sy(20)}L${sx(20)} ${sy(20)-tip}L${sx(26)} ${sy(16)}z`,'#f9c4cf');if(k==='fox')back=P(`M${hx+bw-2} ${by+4}q16-2 14-16q-2-6-8-4q4 10-8 14z`,fB,ln)+P(`M${hx+bw+9} ${by-12}q3 2 2 6`,0,'#fff',3);if(k==='cat')back=P(`M${hx+bw-2} ${by+5}q12 0 10-14`,0,C,4);break}
  case'dog':ear=E(sx(15),sy(29),sr(5.5),sr(11),fA,shade(A,-.2))+E(sx(49),sy(29),sr(5.5),sr(11),fA,shade(A,-.2));back=P(`M${hx+bw-1} ${by}q9-6 8-13`,0,C,4);break;
  case'bear':case'panda':case'hamster':case'mouse':case'koala':{const r=k==='mouse'||k==='koala'?9.5:6.5,ec=k==='panda'?A:fB;ear=Ci(sx(18),sy(16),sr(r),ec,ln)+Ci(sx(46),sy(16),sr(r),ec,ln)+Ci(sx(18),sy(16),sr(r*.5),k==='panda'?shade(A,.2):fA);break}
  case'squirrel':ear=P(`M${sx(18)} ${sy(19)}l${sr(2)} ${-sr(11)} ${sr(8)} ${sr(8)}z`,fB,ln)+P(`M${sx(46)} ${sy(19)}l${-sr(2)} ${-sr(11)} ${-sr(8)} ${sr(8)}z`,fB,ln);back=P(`M${hx+bw-3} ${by+6}q18-4 13-26q-3-9-12-6q7 11-3 24z`,fB,ln)+P(`M${hx+bw+6} ${by-15}q4 4 2 10`,0,fA,3);break;
  case'sheep':case'goat':if(k==='sheep')top=[-12,-6,0,6,12,-9,-3,3,9].map((dx,i)=>Ci(hx+dx*hr/16,hy-hr*.55+(i>4?-5:0),sr(6.5),'#fffdf7','#e9dccb')).join('');else{ear=E(sx(14),sy(26),sr(6),sr(3),fB,ln)+E(sx(50),sy(26),sr(6),sr(3),fB,ln);top=P(`M${sx(25)} ${sy(15)}q-4-${8+L*2} -10-${9+L*2}M${sx(39)} ${sy(15)}q4-${8+L*2} 10-${9+L*2}`,0,'#b89b72',2.6);feat=P(`M${hx-2} ${hy+hr-1}q2 ${4+L*2} 4 0`,'#e8dcc8')}break;
  case'lion':back=Ci(hx,hy,hr+5+L*2,`url(#${u}a)`)+[0,30,60,90,120,150,180,210,240,270,300,330].map(a=>{const R=a*Math.PI/180;return Ci(hx+Math.cos(R)*(hr+4+L*2),hy+Math.sin(R)*(hr+4+L*2),sr(4.5),A)}).join('');break;
  case'elephant':ear=E(sx(11),sy(31),sr(10),sr(13),fA,ln)+E(sx(53),sy(31),sr(10),sr(13),fA,ln)+E(sx(11),sy(31),sr(6),sr(9),'#f4c6d6');break;
  case'owl':ear=P(`M${sx(15)} ${sy(17)}l${sr(2)} ${-sr(10)} ${sr(8)} ${sr(7)}z`,fB,ln)+P(`M${sx(49)} ${sy(17)}l${-sr(2)} ${-sr(10)} ${-sr(8)} ${sr(7)}z`,fB,ln);back=E(hx-bw,by,5,bh*.8,fB,ln)+E(hx+bw,by,5,bh*.8,fB,ln);break;
  case'unicorn':ear=P(`M${sx(19)} ${sy(19)}l${sr(2)} ${-sr(9)} ${sr(7)} ${sr(6)}z`,fB,ln)+P(`M${sx(45)} ${sy(19)}l${-sr(2)} ${-sr(9)} ${-sr(7)} ${sr(6)}z`,fB,ln);top=P(`M${hx} ${hy-hr-6-L*3}l-${sr(4)} ${sr(15)+L*2}h${sr(8)}z`,`url(#${u}gd)`,'#d4a020',1)+P(`M${sx(20)} ${sy(15)}q-8 8-5 ${18+L*3}M${sx(44)} ${sy(15)}q8 8 5 ${18+L*3}`,0,'#b9a3e8',3.4)+P(`M${sx(22)} ${sy(14)}q-6 8-3 ${16+L*3}`,0,'#f7b8d0',2.4);back=P(`M${hx+bw-2} ${by}q12-2 10 12`,0,'#9fc3e8',4);break;
  case'dino':extra=[-10,-3,4,11].map(dx=>P(`M${hx+dx-3} ${hy-hr+3}l3-${6+L*2} 3 ${6+L*2}z`,fA)).join('');back=P(`M${hx+bw-3} ${by+4}q14 2 16-6q-8 0-14-4z`,fB,ln);break;
  case'deer':ear=E(sx(15),sy(22),sr(7),sr(3.5),fB,ln)+E(sx(49),sy(22),sr(7),sr(3.5),fB,ln);if(L>=2)top=P(`M${sx(25)} ${sy(15)}q-2-${6+L*2} -6-${9+L*2}M${sx(23)} ${sy(9)}l-5 -1M${sx(39)} ${sy(15)}q2-${6+L*2} 6-${9+L*2}M${sx(41)} ${sy(9)}l5 -1`,0,'#a8784a',2.2);extra=Ci(hx-6,by-2,1.4,'#fff')+Ci(hx+5,by+3,1.2,'#fff')+Ci(hx+1,by-5,1.1,'#fff');break;
  case'otter':case'seal':ear=Ci(sx(16),sy(22),sr(3.6),fB,ln)+Ci(sx(48),sy(22),sr(3.6),fB,ln);if(k==='seal')back=P(`M${hx+bw-2} ${by+4}l9 -4v10z`,fB,ln);else back=P(`M${hx+bw-2} ${by+6}q12 2 13-10`,0,C,5);break;
  case'hedgehog':extra=[-14,-9,-4,1,6,11,15].map((dx,i)=>P(`M${hx+dx*hr/16-4} ${hy-hr*.2-Math.sin(i/6*Math.PI)*hr*.55}l4-${8+L*2} 4 ${8+L*2}z`,A)).join('');break;
  case'monkey':ear=Ci(sx(13),sy(29),sr(6),fB,ln)+Ci(sx(51),sy(29),sr(6),fB,ln)+Ci(sx(13),sy(29),sr(3.4),fA)+Ci(sx(51),sy(29),sr(3.4),fA);feat=P(`M${hx+bw-2} ${by+4}q14 0 12-14q-2-6-6-3`,0,C,3.4);extra='';break;
  case'cow':ear=E(sx(14),sy(24),sr(6),sr(3),fB,ln)+E(sx(50),sy(24),sr(6),sr(3),fB,ln);top=P(`M${sx(22)} ${sy(15)}q-3-6 1-8M${sx(42)} ${sy(15)}q3-6-1-8`,0,'#e8d8b8',2.6);break;
  case'horse':ear=P(`M${sx(20)} ${sy(17)}l${sr(1)} ${-sr(11)} ${sr(6)} ${sr(8)}z`,fB,ln)+P(`M${sx(44)} ${sy(17)}l${-sr(1)} ${-sr(11)} ${-sr(6)} ${sr(8)}z`,fB,ln);top=P(`M${hx-6} ${hy-hr+1}q6-6 12 0q-2 6-6 8q-4-2-6-8z`,A);back=P(`M${hx+bw-2} ${by-4}q10 2 9 14`,0,A,4);break;
  case'chick':top=P(`M${hx-2} ${hy-hr+1}q2-6 4 0q2-5 3 1`,0,'#e0b830',2);break;
  case'frog':ear=Ci(sx(21),sy(16),sr(7.5),fB,ln)+Ci(sx(43),sy(16),sr(7.5),fB,ln);break;
  case'pig':ear=P(`M${sx(17)} ${sy(20)}l${sr(1)} ${-sr(9)} ${sr(8)} ${sr(5)}z`,fA,ln)+P(`M${sx(47)} ${sy(20)}l${-sr(1)} ${-sr(9)} ${-sr(8)} ${sr(5)}z`,fA,ln);back=P(`M${hx+bw-1} ${by}q6-2 4-6q-3 0-1 3`,0,A,1.6);break;
  case'turtle':back=E(hx,by-2,bw+6,bh+2,fA,shade(A,-.3))+P(`M${hx-bw} ${by-2}h${bw*2}M${hx} ${by-bh}v${bh*1.6}M${hx-bw*.6} ${by-bh*.6}l${bw*1.2} ${bh*1.2}`,0,shade(A,-.35),1.2);break;
  case'bird':ear='';back=P(`M${hx-bw-6} ${by-6}q-8 4-4 12q6-2 10-8z`,fB,ln)+P(`M${hx+bw+4} ${by-8}q10-2 12 4q-8 4-12 2z`,fB,ln);top=P(`M${hx-3} ${hy-hr+1}q3-7 6-1`,0,shade(C,-.2),2);break;
 }
 const isBird=k==='penguin'||k==='chick'||k==='duck'||k==='owl'||k==='bird';
 /* 몸 */
 const belly=k==='panda'?'#fff':['duck','chick','bird','lion','tiger','fox','dog','bear','owl','penguin','seal','otter','hamster','squirrel','deer','unicorn','goat','sheep','mouse'].includes(k)&&!['penguin','seal','fox','tiger','hamster','otter','squirrel','deer','owl'].includes(k)?shade(C,.55):fA;
 const body=E(hx,by,bw,bh,fB,ln)+E(hx,by+bh*.18,bw*.62,bh*.68,belly)+
  (L>=2?E(hx-bw*.55,by+bh-1,bw*.32,3,fB,ln)+E(hx+bw*.55,by+bh-1,bw*.32,3,fB,ln):E(hx-bw*.45,by+bh-1,bw*.28,2.4,fB,ln)+E(hx+bw*.45,by+bh-1,bw*.28,2.4,fB,ln))+
  (L>=3&&!isBird?E(hx-bw-1,by-2,3,bh*.45,fB,ln)+E(hx+bw+1,by-2,3,bh*.45,fB,ln):'')+
  (isBird&&k!=='bird'?E(hx-bw+1,by,3.4,bh*.6,fB,ln)+E(hx+bw-1,by,3.4,bh*.6,fB,ln):'');
 const head=k==='turtle'?Ci(hx,hy+4,hr*.8,fB,ln):Ci(hx,hy,hr,fB,ln);
 const hl=E(hx-hr*.38,hy-hr*.45,hr*.35,hr*.22,'#ffffff70');
 const pandaEye=k==='panda'?E(sx(25),sy(29),sr(4.6),sr(5.6),A)+E(sx(39),sy(29),sr(4.6),sr(5.6),A):'';
 const ey=k==='turtle'?hy+3:sy(29.5),er=L===1?2.9:L===2?2.4:2.1,eyeC=k==='panda'?'#fff':o;
 const eyes=k==='owl'?Ci(sx(25),sy(28),sr(6.5),'#fff',ln)+Ci(sx(39),sy(28),sr(6.5),'#fff',ln)+Ci(sx(25),sy(28),sr(3.4),o)+Ci(sx(39),sy(28),sr(3.4),o)+Ci(sx(26),sy(26.8),sr(1.2),'#fff')+Ci(sx(40),sy(26.8),sr(1.2),'#fff')
  :Ci(sx(26),ey,er,eyeC)+Ci(sx(38),ey,er,eyeC)+Ci(sx(26)+er*.35,ey-er*.4,er*.38,'#fff')+Ci(sx(38)+er*.35,ey-er*.4,er*.38,'#fff')+Ci(sx(26)-er*.35,ey+er*.4,er*.18,'#ffffffcc')+Ci(sx(38)-er*.35,ey+er*.4,er*.18,'#ffffffcc');
 const my=sy(34);
 const mouth=isBird?P(`M${hx-3} ${my-1}l3 ${k==='duck'?3:4} 3-${k==='duck'?3:4}z`,'#f4a24e',shade('#f4a24e',-.2),.8)+(k==='duck'?E(hx,my,4.5,2,'#f4a24e'):'')
  :k==='pig'?E(hx,my,sr(5),sr(3.6),fA,shade(A,-.25))+Ci(hx-1.6,my,.9,o)+Ci(hx+1.6,my,.9,o)
  :k==='elephant'?P(`M${hx} ${my-2}q0 ${8+L*2} ${5+L} ${10+L*2}`,0,shade(C,-.05),sr(5))
  :E(hx,my-1,1.9,1.3,o)+P(`M${hx-2.4} ${my+.6}q2.4 1.8 4.8 0`,0,o,1);
 const cheek=Ci(sx(20.5),sy(34),sr(2.6),'#f7a0bc88')+Ci(sx(43.5),sy(34),sr(2.6),'#f7a0bc88');
 const mam=!isBird&&!['turtle','frog','dino','elephant','sheep','hedgehog','lion','panda'].includes(k);
 const tuft=mam?P(`M${hx-3} ${hy-hr+1.5}q1.5-${3+L} 3 0q1.5-${2+L} 3 .5`,0,ln,1):'';
 const paws=`${P(`M${hx-bw*.55-1.4} ${by+bh-.5}v1.6M${hx-bw*.55+1.4} ${by+bh-.5}v1.6M${hx+bw*.55-1.4} ${by+bh-.5}v1.6M${hx+bw*.55+1.4} ${by+bh-.5}v1.6`,0,ln,.7)}`;
 const fur=mam?P(`M${hx-bw*.35} ${by-bh*.1}q2 1.5 4 0M${hx+bw*.05} ${by+bh*.15}q2 1.5 4 0M${hx-bw*.15} ${by+bh*.45}q2 1.5 4 0`,0,shade(C,-.12),.8):'';
 const nose=!isBird&&k!=='pig'&&k!=='elephant'?Ci(hx-.6,my-1.5,.55,'#ffffffaa'):'';
 const spots=k==='cow'?E(hx-hr*.45,hy-hr*.35,hr*.32,hr*.24,'#4c4560')+E(hx+bw*.4,by-2,bw*.3,bh*.25,'#4c4560')+E(hx,my+.5,sr(6),sr(4),fA):k==='monkey'?E(hx,hy+hr*.22,hr*.72,hr*.62,'#f3d6b4'):k==='horse'?E(hx,my+.5,sr(6.5),sr(4.6),shade(C,.3)):'';
 const stripes=k==='tiger'?P(`M${hx} ${hy-hr+2}v${sr(5)}M${hx-sr(8)} ${hy-hr+4}l2 4M${hx+sr(8)} ${hy-hr+4}l-2 4M${hx-hr} ${hy}h${sr(4)}M${hx+hr} ${hy}h-${sr(4)}M${hx-bw+2} ${by-3}h5M${hx+bw-2} ${by-3}h-5`,0,'#6a4a2a',1.8):'';
 /* 단계별 소품: 2단계 스카프, 3단계 망토·왕관 */
 let acc='';
 if(L===2)acc+=P(`M${hx-bw*.8} ${by-bh+2}q${bw*.8} ${5} ${bw*1.6} 0l-1 4q-${bw*.7} 4-${bw*1.4} 0z`,'#f48fb8',shade('#f48fb8',-.2),.8)+Ci(hx,by-bh+5,2,'#ffe27a');
 if(L>=3){back=P(`M${hx-bw*.7} ${by-bh+2}q-6 ${bh+6} -2 ${bh*2}h${bw*1.4+4}q4-${bh} -2-${bh*2}z`,'#b9d4f6',shade('#b9d4f6',-.25),.8)+back;acc+=P(`M${hx-bw*.8} ${by-bh+2}q${bw*.8} 4 ${bw*1.6} 0`,0,'#f6c232',2.6)+P(`M${hx-9} ${hy-hr+1}l2-8 4 4 3-7 3 7 4-4 2 8z`,`url(#${u}gd)`,'#d4a020',1)+Ci(hx,hy-hr-5,1.5,'#f48fb8')}
 return `<svg viewBox="0 0 64 64" aria-hidden="true">${defs}${shadow}${back}${feat}${ear}${body}${extra}${fur}${paws}${head}${hl}${spots}${tuft}${stripes}${pandaEye}${eyes}${cheek}${mouth}${nose}${top}${acc}</svg>`}

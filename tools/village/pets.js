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
 ['horse','조랑말','#c98d5c','#7a4f32','fence',['히힝!','달리기 시합 하자']],
 ['fish','금붕어','#f6a35e','#f7d27a','pond',['뻐끔뻐끔','물속이 제일 좋아']],
 ['crab','꽃게','#f08a7a','#f6c2a8','pond',['옆으로 걸어요','집게 조심!']]];
const SPM=Object.fromEntries(SP.map(s=>[s[0],s]));
const INSECT=new Set(['bee','butterfly','ladybug','snail']);
/* 색 밝게·어둡게 */
const shade=(h,p)=>{const n=parseInt(h.slice(1),16);let r=n>>16,g=n>>8&255,b=n&255;const f=p<0?0:255,t=Math.abs(p);r=Math.round((f-r)*t+r);g=Math.round((f-g)*t+g);b=Math.round((f-b)*t+b);return '#'+((1<<24)|(r<<16)|(g<<8)|b).toString(16).slice(1)};
let PUID=0;
/* 펫 그림: 몸 구조(네발·앉은 자세·새·물속·곤충)에 맞춰 그린다. 얼굴은 정면을 본다. */
function petSVG(sp,lv){const s=SPM[sp]||SP[0],[k,,C,A]=s,o='#4a4058',u='p'+(++PUID),L=Math.max(1,Math.min(3,lv||1));
 const G=(id,c,cx='35%',cy='28%')=>`<radialGradient id="${u}${id}" cx="${cx}" cy="${cy}" r="78%"><stop offset="0" stop-color="${shade(c,.6)}"/><stop offset=".5" stop-color="${c}"/><stop offset="1" stop-color="${shade(c,-.2)}"/></radialGradient>`;
 const LG=(id,a,b)=>`<linearGradient id="${u}${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient>`;
 const fB=`url(#${u}b)`,fA=`url(#${u}a)`,fD=`url(#${u}d)`,GOLD=`url(#${u}gd)`,ln=shade(C,-.34),lnA=shade(A,-.34);
 const E=(x,y,rx,ry,f,st,w,rot)=>`<ellipse cx="${x.toFixed?x.toFixed(2):x}" cy="${y.toFixed?y.toFixed(2):y}" rx="${rx}" ry="${ry}" fill="${f}"${st?` stroke="${st}" stroke-width="${w||1}"`:''}${rot?` transform="rotate(${rot} ${x} ${y})"`:''}/>`;
 const Ci=(x,y,r,f,st,w)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"${st?` stroke="${st}" stroke-width="${w||1}"`:''}/>`;
 const P=(d,f,st,w,ex='')=>`<path d="${d}" fill="${f||'none'}"${st?` stroke="${st}" stroke-width="${w||1}" stroke-linecap="round" stroke-linejoin="round"`:''}${ex}/>`;
 const N=v=>+v.toFixed(2);
 const big=L===1?1.18:L===2?1.06:1;
 /* 정면 얼굴 */
 const eyes=(x,y,sep,r)=>[-1,1].map(d=>Ci(N(x+d*sep),N(y),N(r),o)+Ci(N(x+d*sep+r*.34),N(y-r*.38),N(r*.42),'#fff')+Ci(N(x+d*sep-r*.32),N(y+r*.38),N(r*.17),'#ffffffcc')).join('');
 const blush=(x,y,sep,r)=>[-1,1].map(d=>E(N(x+d*sep),N(y),N(r),N(r*.62),'#f59ab880')).join('');
 const wmouth=(x,y,w)=>P(`M${N(x-w)} ${N(y)}q${N(w/2)} ${N(w*.75)} ${N(w)} 0q${N(w/2)} ${N(w*.75)} ${N(w)} 0`,0,o,.85);
 const whisk=(x,y,w)=>P(`M${N(x-w*.5)} ${N(y)}l${N(-w)} ${N(-w*.18)}M${N(x-w*.5)} ${N(y+w*.2)}l${N(-w)} ${N(w*.15)}M${N(x+w*.5)} ${N(y)}l${N(w)} ${N(-w*.18)}M${N(x+w*.5)} ${N(y+w*.2)}l${N(w)} ${N(w*.15)}`,0,shade(C,-.45),.5,' opacity=".7"');
 const hiL=(x,y,rx,ry)=>E(N(x),N(y),N(rx),N(ry),'#ffffff66');
 let defs=`${G('b',C)}${G('a',A)}${G('d',shade(C,-.14))}${LG('gd','#fff3b8','#efbd2c')}`;
 let out='',neck=[32,40],topP=[32,14],sc=1;
 /* ---------- 네발 동물: 옆모습 몸 + 정면 얼굴 ---------- */
 const Q={
  dog:{rx:13,ry:8,legH:9,legW:5.2,hr:10.5,mz:'dog',tail:'wag',ear:'flop',belly:1},
  cat:{rx:13,ry:7.5,legH:9,legW:4.4,hr:10,mz:'cat',tail:'cat',ear:'cat',belly:1},
  fox:{rx:13,ry:7.5,legH:9,legW:4.2,hr:10,mz:'fox',tail:'fox',ear:'fox',belly:0},
  tiger:{rx:15,ry:8.5,legH:9,legW:5.4,hr:10.5,mz:'cat',tail:'tiger',ear:'round',belly:1},
  lion:{rx:15,ry:8.5,legH:9.5,legW:5.4,hr:9.5,mz:'cat',tail:'lion',ear:'round',belly:0},
  pig:{rx:14,ry:9.5,legH:6,legW:5,hr:10.5,mz:'pig',tail:'curl',ear:'pig',belly:0,hoof:'#d98aa2'},
  sheep:{rx:14,ry:9.5,legH:8,legW:4,hr:9,mz:'long',tail:'puff',ear:'side',wool:1,leg:'#7a6a72',hoof:'#4c4560',face:'#f3e2d2'},
  goat:{rx:13.5,ry:8,legH:10,legW:3.8,hr:9,mz:'long',tail:'goat',ear:'side',horn:'goat',hoof:'#6a5a52',beard:1},
  cow:{rx:15.5,ry:9.5,legH:10,legW:4.8,hr:9.5,mz:'long',tail:'tuft',ear:'side',horn:'cow',hoof:'#5a4a52',patch:1,muz:'#f7c6d2'},
  horse:{rx:15,ry:8.5,legH:12,legW:4.4,hr:8.6,mz:'long',tail:'mane',ear:'horse',mane:1,hoof:'#5a4038'},
  unicorn:{rx:15,ry:8.5,legH:12,legW:4.4,hr:8.6,mz:'long',tail:'rainbow',ear:'horse',mane:2,horn:'uni',hoof:'#e8b8d0'},
  deer:{rx:13,ry:7.5,legH:12,legW:3.4,hr:8.8,mz:'long',tail:'deer',ear:'deer',horn:'antler',spots:1,hoof:'#5a4038'},
  elephant:{rx:16,ry:11,legH:9,legW:6.6,hr:10.5,mz:'trunk',tail:'rope',ear:'ele',belly:0},
  bear:{rx:14.5,ry:9.5,legH:7.5,legW:6,hr:10,mz:'bear',tail:'ball',ear:'round',belly:0},
  panda:{rx:14.5,ry:9.5,legH:7.5,legW:6,hr:10,mz:'bear',tail:'ball',ear:'panda',belly:0,leg:'#4c4560',band:1},
  mouse:{rx:11,ry:7,legH:4,legW:3.4,hr:9,mz:'mouse',tail:'mouse',ear:'mouse',belly:1},
  hedgehog:{rx:13,ry:9,legH:3.5,legW:3.6,hr:8.5,mz:'mouse',tail:'',ear:'tiny',spikes:1,belly:0},
  dino:{rx:15,ry:10,legH:8,legW:6,hr:9,mz:'dino',tail:'dino',ear:'',plates:1,belly:1}
 };
 if(Q[k]){const c=Q[k];const legH=c.legH*(L===1?.78:L===2?.9:1),rx=c.rx*(L===1?.88:1),ry=c.ry,bx=37,by=58-legH-ry*.55,hr=c.hr*big,hx=bx-rx*.9,hy=by-ry-hr*.4-(c.mz==='long'?2.5:0);
  const legF=c.leg||null,lc=legF?legF:null;
  const leg=(x,far)=>{const w=far?c.legW*.9:c.legW,f=lc?(far?shade(lc,-.25):lc):(far?fD:fB),yb=far?56.4:58,w2=w*.82;return P(`M${N(x-w/2)} ${N(by-ry*.3)}L${N(x-w2/2)} ${yb-2}q0 2 2 2h${N(w2-4)}q2 0 2-2L${N(x+w/2)} ${N(by-ry*.3)}z`,f,far?shade(C,-.45):ln,.9)+(c.hoof?P(`M${N(x-w2/2)} ${yb-3}h${N(w2)}v1q0 2-2 2h${N(-(w2-4))}q-2 0-2-2z`,c.hoof):P(`M${N(x-w*.18)} ${yb-.4}v-1.4M${N(x+w*.18)} ${yb-.4}v-1.4`,0,ln,.6))};
  const tx=bx+rx-1.5,ty=by-ry*.35;let tail='';
  switch(c.tail){
   case'wag':tail=P(`M${tx} ${ty}q7-1 8-10`,0,ln,4.6)+P(`M${tx} ${ty}q7-1 8-10`,0,C,3.2);break;
   case'cat':tail=P(`M${tx} ${ty+1}c7 1 9-6 6-12c-2-4 1-7 4-5`,0,ln,4)+P(`M${tx} ${ty+1}c7 1 9-6 6-12c-2-4 1-7 4-5`,0,C,2.7);break;
   case'fox':tail=P(`M${tx-2} ${ty}c8-4 16-2 17 8c-3 4-9 4-13 1c-2-2-4-5-4-9z`,fB,ln,.9)+P(`M${tx+13} ${ty+6}c1 2 1 3 2 3c-2 1-4 1-6 0c2-1 3-2 4-3z`,'#fff',ln,.6);break;
   case'tiger':tail=P(`M${tx} ${ty}c8 0 10 6 8 13`,0,ln,4.2)+P(`M${tx} ${ty}c8 0 10 6 8 13`,0,C,2.9)+P(`M${tx+5} ${ty-.5}v3M${tx+8} ${ty+3}h-3M${tx+8.6} ${ty+8}h-3`,0,'#5a3a22',1.4)+Ci(tx+8.2,ty+13,1.6,'#4a3022');break;
   case'lion':tail=P(`M${tx} ${ty}c7 0 9 6 9 12`,0,C,2.4)+E(tx+9,ty+13,2.2,3.2,fA,lnA,.7);break;
   case'curl':tail=P(`M${tx} ${ty}c3-1 5 1 4 3c-1 2-4 1-3-1c1-2 4-2 5 0`,0,shade(C,-.15),1.4);break;
   case'puff':tail=Ci(tx+1,ty,3.2,'#fffdf7',shade('#fffdf7',-.15),.8);break;
   case'goat':tail=P(`M${tx-1} ${ty+1}l5-5l-1 6z`,fB,ln,.8);break;
   case'tuft':tail=P(`M${tx} ${ty}q4 4 3 13`,0,ln,1.6)+P(`M${tx+3} ${ty+12}q-2 4 0 5q2-1 2-5z`,o);break;
   case'mane':tail=P(`M${tx-1} ${ty-1}c8 0 10 8 8 17c-2 1-4 0-5-1c1-5 0-10-4-13z`,fA,lnA,.8);break;
   case'rainbow':tail=['#f7a8c8','#c9b6f2','#9fd0f0','#ffe29a'].map((cc,i)=>P(`M${tx-1} ${ty-1+i}c8 0 ${10-i} 8 ${8-i} ${17-i}`,0,cc,2.4)).join('');break;
   case'deer':tail=P(`M${tx-1} ${ty}q3-4 4-1q-1 3-4 2z`,'#fff',ln,.6);break;
   case'rope':tail=P(`M${tx} ${ty+1}q3 4 2 10`,0,ln,1.4)+E(tx+2,ty+11.5,1.2,2,o);break;
   case'ball':tail=Ci(tx,ty,2.6,c.leg?c.leg:fB,ln,.8);break;
   case'mouse':tail=P(`M${tx} ${ty+2}c6 2 9-2 12 3c2 3 1 6-2 6`,0,'#f2a8c0',1.3);break;
   case'dino':tail=P(`M${tx-3} ${by-ry*.5}c8-2 14 4 20 10c-8 1-16-1-20-4z`,fB,ln,.9)+[0,1,2].map(i=>P(`M${tx+4+i*5} ${by-ry*.5+1+i*2.5}l2-4 2 4.5z`,fA)).join('');break;
  }
  /* 몸 무늬 */
  defs+=`<clipPath id="${u}cb"><ellipse cx="${bx}" cy="${N(by)}" rx="${rx}" ry="${ry}"/></clipPath>`;
  let mark='';
  if(c.patch)mark=`<g clip-path="url(#${u}cb)" fill="#4c4560">${P(`M${bx-4} ${N(by-ry)}c5 1 7 5 4 8c-3 3-8 1-9-3c0-3 2-5 5-5z`,'#4c4560')}${P(`M${bx+8} ${N(by-2)}c4 0 7 3 6 7c-3 2-8 2-9-1c-1-3 0-6 3-6z`,'#4c4560')}</g>`;
  if(k==='tiger')mark=`<g clip-path="url(#${u}cb)">${[-8,-3,2,7,12].map(d=>P(`M${bx+d} ${N(by-ry)}q-2 4 1 7`,0,'#5a3a22',1.6)).join('')}</g>`;
  if(c.spots)mark=[[-4,-4],[1,-5],[6,-3.5],[-1,-1.5],[4,-1]].map(([x,y])=>E(bx+x,by+y,1.2,.9,'#fff')).join('');
  if(c.band)mark=`<g clip-path="url(#${u}cb)">${P(`M${bx-rx} ${N(by-ry)}h${rx*.75}c-2 4-2 12 0 ${ry*2}h${-rx*.75}z`,'#4c4560')}</g>`;
  let wool='';if(c.wool){for(let i=0;i<14;i++){const a=i/14*Math.PI*2;wool+=Ci(N(bx+Math.cos(a)*rx*.9),N(by+Math.sin(a)*ry*.85),3.6,'#fffdf7',shade('#fffdf7',-.14),.7)}wool+=E(bx,by,rx*.85,ry*.8,'#fffdf7')+[[-5,-3],[2,-4],[7,0],[-2,2],[4,4]].map(([x,y])=>P(`M${bx+x-1.4} ${by+y}a1.5 1.5 0 1 1 2.8 0`,0,'#e9dccb',.7)).join('')}
  let spk='';if(c.spikes){for(let i=0;i<11;i++){const a=Math.PI*(1.02+i/10*.98),x=bx+Math.cos(a)*rx*.95,y=by+Math.sin(a)*ry*.95;spk+=P(`M${N(x-2.2)} ${N(y+1)}L${N(bx+Math.cos(a)*(rx+5))} ${N(by+Math.sin(a)*(ry+5))}L${N(x+2.2)} ${N(y+1)}z`,fA,lnA,.6)}for(let i=0;i<7;i++){const a=Math.PI*(1.1+i/6*.8);spk+=P(`M${N(bx+Math.cos(a)*rx*.55-1.6)} ${N(by+Math.sin(a)*ry*.55)}l${N(Math.cos(a)*3+1.6)} ${N(Math.sin(a)*3-2)}l1.6 2z`,shade(A,-.2))}}
  let plates='';if(c.plates)plates=[-9,-4,1,6].map((d,i)=>P(`M${bx+d-3} ${N(by-ry*.8+Math.abs(d)*.05)}q3-${7+i%2*2} 6 0z`,i%2?fA:shade(A,.2),lnA,.7)).join('');
  /* 머리: 긴 얼굴(말·소·사슴·염소·양)은 세로로 길게 */
  const tall=c.mz==='long',hrx=tall?hr*.82:hr,hry=tall?hr*1.12:hr;
  let earB='',earF='',horn='',mane='',face='';
  const ex=hrx*.62,ey=hy-hry*.62;
  switch(c.ear){
   case'flop':earB=[-1,1].map(d=>P(`M${N(hx+d*hrx*.55)} ${N(hy-hry*.75)}c${N(d*7)} -1 ${N(d*8)} 9 ${N(d*4.5)} 14c${N(-d*3)} 1 ${N(-d*4)} -4 ${N(-d*4.5)} -10z`,fA,lnA,.9)).join('');break;
   case'cat':case'fox':{const h=c.ear==='fox'?10:8;earB=[-1,1].map(d=>P(`M${N(hx+d*hrx*.25)} ${N(hy-hry*.88)}Q${N(hx+d*hrx*.75)} ${N(hy-hry-h)} ${N(hx+d*hrx*.92)} ${N(hy-hry*.3)}z`,fB,ln,.9)+P(`M${N(hx+d*hrx*.38)} ${N(hy-hry*.8)}Q${N(hx+d*hrx*.72)} ${N(hy-hry-h*.65)} ${N(hx+d*hrx*.82)} ${N(hy-hry*.42)}z`,c.ear==='fox'?'#4c4560':'#f8b8c8')).join('');break}
   case'round':case'panda':earB=[-1,1].map(d=>Ci(N(hx+d*hrx*.72),N(hy-hry*.72),N(hr*.36),c.ear==='panda'?'#4c4560':fB,c.ear==='panda'?0:ln,.9)+Ci(N(hx+d*hrx*.72),N(hy-hry*.7),N(hr*.18),c.ear==='panda'?'#6a6078':k==='tiger'?'#fff':fA)).join('');break;
   case'pig':earF=[-1,1].map(d=>P(`M${N(hx+d*hrx*.3)} ${N(hy-hry*.85)}q${N(d*6)} -5 ${N(d*8.5)} -2q${N(-d*1)} 5 ${N(-d*4)} 8z`,fB,ln,.9)+P(`M${N(hx+d*hrx*.42)} ${N(hy-hry*.78)}q${N(d*4)} -3 ${N(d*6)} -1.5q${N(-d*1)} 3 ${N(-d*3)} 5z`,fA)).join('');break;
   case'side':earB=[-1,1].map(d=>E(N(hx+d*(hrx+3)),N(hy-hry*.38),4.2,1.9,k==='sheep'?'#f3e2d2':fB,ln,.8,d*-22)+E(N(hx+d*(hrx+3)),N(hy-hry*.38),2.6,.9,'#f8b8c8',0,0,d*-22)).join('');break;
   case'horse':earB=[-1,1].map(d=>P(`M${N(hx+d*hrx*.3)} ${N(hy-hry*.8)}q${N(d*1)} -7 ${N(d*4)} -8q${N(d*1)} 5 ${N(-d*.6)} 8z`,fB,ln,.9)).join('');break;
   case'deer':earB=[-1,1].map(d=>E(N(hx+d*(hrx+3.5)),N(hy-hry*.55),5.2,2.4,fB,ln,.8,d*-28)+E(N(hx+d*(hrx+3.5)),N(hy-hry*.55),3.4,1.2,'#fff1e0',0,0,d*-28)).join('');break;
   case'ele':earB=P(`M${N(hx+hrx*.4)} ${N(hy-hry*.7)}c9-6 17 0 15 9c-1 7-7 10-12 7c-2-1-3-3-3-5z`,fB,ln,1)+P(`M${N(hx+hrx*.7)} ${N(hy-hry*.4)}c6-3 11 1 10 7c-1 4-5 6-8 4z`,'#f4c6d6')+P(`M${N(hx-hrx*.4)} ${N(hy-hry*.7)}c-9-6-17 0-15 9c1 7 7 10 12 7c2-1 3-3 3-5z`,fB,ln,1)+P(`M${N(hx-hrx*.7)} ${N(hy-hry*.4)}c-6-3-11 1-10 7c1 4 5 6 8 4z`,'#f4c6d6');break;
   case'mouse':earB=[-1,1].map(d=>Ci(N(hx+d*hrx*.78),N(hy-hry*.7),N(hr*.5),fB,ln,.9)+Ci(N(hx+d*hrx*.78),N(hy-hry*.68),N(hr*.32),'#f7b8cc')).join('');break;
   case'tiny':earB=[-1,1].map(d=>Ci(N(hx+d*hrx*.6),N(hy-hry*.75),2.2,fB,ln,.8)).join('');break;
  }
  if(c.horn==='goat')horn=[-1,1].map(d=>P(`M${N(hx+d*hrx*.25)} ${N(hy-hry*.85)}c${N(d*1)} -6 ${N(d*7)} -9 ${N(d*10)} -5c${N(-d*3)} -1 ${N(-d*6)} 1 ${N(-d*7)} 6z`,'#d9c2a0',shade('#d9c2a0',-.35),.8)+P(`M${N(hx+d*hrx*.5)} ${N(hy-hry*1.2)}l${N(d*1.4)} -1M${N(hx+d*hrx*.8)} ${N(hy-hry*1.38)}l${N(d*1)} -1.4`,0,shade('#d9c2a0',-.35),.6)).join('');
  if(c.horn==='cow')horn=[-1,1].map(d=>P(`M${N(hx+d*hrx*.55)} ${N(hy-hry*.78)}q${N(d*5)} -1 ${N(d*5)} -6q${N(-d*1)} 4 ${N(-d*4.4)} 4z`,'#f6ead2',shade('#f6ead2',-.35),.8)).join('');
  if(c.horn==='uni')horn=`<g>${P(`M${N(hx-2.4)} ${N(hy-hry*.86)}L${N(hx+1)} ${N(hy-hry-12-L*2)}L${N(hx+2.4)} ${N(hy-hry*.86)}z`,GOLD,'#c99a20',.8)}${[1,2,3].map(i=>P(`M${N(hx-2.4+i*.55)} ${N(hy-hry*.86-i*3.2)}l${N(4.8-i*1.1)} -1.6`,0,'#c99a20',.7)).join('')}</g>`;
  if(c.horn==='antler'&&L>=2)horn=[-1,1].map(d=>P(`M${N(hx+d*hrx*.35)} ${N(hy-hry*.88)}q${N(d*1)} -5 ${N(d*4)} -9M${N(hx+d*hrx*.35+d*1.6)} ${N(hy-hry*.88-4)}l${N(d*3.6)} -1.4M${N(hx+d*hrx*.35+d*3)} ${N(hy-hry*.88-7)}l${N(-d*1.4)} -3`,0,'#a8784a',1.8)).join('');
  if(c.mane){const mc=c.mane===2?null:fA;mane=c.mane===2?['#f7a8c8','#c9b6f2','#9fd0f0'].map((cc,i)=>P(`M${N(hx+hrx*.2+i)} ${N(hy-hry*.95+i*1.2)}c7 2 10 6 ${N(bx-rx*.35-hx-hrx*.2)} ${N(by-ry-hy+hry*.95+2)}`,0,cc,2.6)).join(''):P(`M${N(hx-hrx*.1)} ${N(hy-hry*1.02)}c6-1 13 4 ${N(bx-rx*.25-hx)} ${N(by-ry*1.05-hy+hry)}l-3 4c-3-6-7-9-13-10z`,mc,lnA,.8)}
  if(k==='lion')mane=Array.from({length:14},(_,i)=>{const a=i/14*Math.PI*2,R=hr+3.4+L;return P(`M${N(hx+Math.cos(a-.25)*hr*.8)} ${N(hy+Math.sin(a-.25)*hr*.8)}Q${N(hx+Math.cos(a)*(R+2.5))} ${N(hy+Math.sin(a)*(R+2.5))} ${N(hx+Math.cos(a+.25)*hr*.8)} ${N(hy+Math.sin(a+.25)*hr*.8)}z`,i%2?fA:shade(A,-.12),lnA,.6)}).join('');
  /* 얼굴 */
  const er=hr*.16*(L===1?1.18:1),eyY=tall?hy-hry*.18:hy+hr*.02,sep=tall?hrx*.46:hr*.4;
  let muz='';
  switch(c.mz){
   case'dog':muz=E(hx,hy+hr*.46,hr*.44,hr*.32,shade(C,.5))+E(hx,hy+hr*.3,hr*.15,hr*.1,o)+Ci(N(hx-hr*.05),N(hy+hr*.27),N(hr*.04),'#fff')+wmouth(hx,hy+hr*.42,hr*.16)+(k==='dog'?E(N(hx+hr*.42),N(hy-hr*.25),hr*.28,hr*.24,fA):'');break;
   case'cat':muz=E(hx,hy+hr*.44,hr*.4,hr*.28,k==='tiger'?'#fff8ea':shade(C,.45))+P(`M${N(hx-hr*.1)} ${N(hy+hr*.27)}h${N(hr*.2)}l${N(-hr*.1)} ${N(hr*.12)}z`,'#f08aa8')+wmouth(hx,hy+hr*.4,hr*.14)+whisk(hx,hy+hr*.4,hr*.42);break;
   case'fox':muz=P(`M${N(hx-hr*.95)} ${N(hy+hr*.05)}Q${N(hx)} ${N(hy+hr*1.25)} ${N(hx+hr*.95)} ${N(hy+hr*.05)}Q${N(hx)} ${N(hy+hr*.55)} ${N(hx-hr*.95)} ${N(hy+hr*.05)}z`,'#fff')+E(hx,hy+hr*.34,hr*.13,hr*.09,o)+wmouth(hx,hy+hr*.46,hr*.12);break;
   case'pig':muz=E(hx,hy+hr*.4,hr*.36,hr*.25,fA,lnA,.8)+E(N(hx-hr*.13),N(hy+hr*.4),hr*.06,hr*.1,shade(A,-.4))+E(N(hx+hr*.13),N(hy+hr*.4),hr*.06,hr*.1,shade(A,-.4))+P(`M${N(hx-hr*.18)} ${N(hy+hr*.75)}q${N(hr*.18)} ${N(hr*.12)} ${N(hr*.36)} 0`,0,o,.7);break;
   case'long':muz=E(hx,hy+hry*.55,hrx*.66,hry*.38,c.muz||(k==='sheep'?'#f8d8c8':shade(C,.35)),shade(c.muz||C,-.2),.6)+E(N(hx-hrx*.26),N(hy+hry*.52),hrx*.1,hrx*.07,shade(c.muz||C,-.45))+E(N(hx+hrx*.26),N(hy+hry*.52),hrx*.1,hrx*.07,shade(c.muz||C,-.45))+P(`M${N(hx-hrx*.18)} ${N(hy+hry*.74)}q${N(hrx*.18)} ${N(hrx*.12)} ${N(hrx*.36)} 0`,0,o,.7);break;
   case'bear':muz=E(hx,hy+hr*.42,hr*.4,hr*.3,k==='panda'?'#fff':shade(C,.45))+E(hx,hy+hr*.3,hr*.15,hr*.1,o)+wmouth(hx,hy+hr*.43,hr*.13);break;
   case'mouse':muz=Ci(hx,N(hy+hr*.3),N(hr*.12),'#f08aa8')+wmouth(hx,hy+hr*.42,hr*.12)+whisk(hx,hy+hr*.35,hr*.4);break;
   case'trunk':muz=P(`M${N(hx-hr*.2)} ${N(hy+hr*.2)}c0 6 -1 11 -4 15c-2 2 0 4 2 3c4-3 6-9 6-18z`,fB,ln,.9)+P(`M${N(hx-hr*.22)} ${N(hy+hr*.7)}h3M${N(hx-hr*.3)} ${N(hy+hr*.95)}h3`,0,ln,.6)+[-1,1].map(d=>P(`M${N(hx+d*hr*.3)} ${N(hy+hr*.55)}q${N(d*1)} 4 ${N(d*3.6)} 5`,0,'#fffdf2',1.8)).join('');break;
   case'dino':muz=E(hx,hy+hr*.45,hr*.55,hr*.3,shade(C,.4))+Ci(N(hx-hr*.18),N(hy+hr*.35),.8,ln)+Ci(N(hx+hr*.18),N(hy+hr*.35),.8,ln)+wmouth(hx,hy+hr*.52,hr*.2);break;
  }
  const pandaE=k==='panda'?[-1,1].map(d=>E(N(hx+d*sep),N(eyY+.4),hr*.24,hr*.3,'#4c4560',0,0,d*-20)).join(''):'';
  const headShape=E(hx,hy,hrx,hry,c.face||fB,ln,1);
  const tuft=['dog','cat','fox','mouse','bear','deer','goat'].includes(k)?P(`M${N(hx-2)} ${N(hy-hry+.8)}q1-3 2.2 0q1.2-2.6 2.2.4`,0,ln,.8):'';
  const forelock=c.mane===1?P(`M${N(hx-3)} ${N(hy-hry*.9)}q3-4 6 0q-1 4-3 5q-2-1-3-5z`,fA):c.mane===2?P(`M${N(hx-3)} ${N(hy-hry*.9)}q3-4 6 0q-1 4-3 5q-2-1-3-5z`,'#f7a8c8'):'';
  const wtop=c.wool?[-4,0,4].map(d=>Ci(N(hx+d),N(hy-hry*.92),3.2,'#fffdf7',shade('#fffdf7',-.14),.7)).join(''):'';
  const beard=c.beard?P(`M${N(hx-2)} ${N(hy+hry*.88)}q2 6 4 0z`,'#efe6d8',ln,.6):'';
  const stripesH=k==='tiger'?P(`M${hx} ${N(hy-hr*.95)}v3M${N(hx-hr*.35)} ${N(hy-hr*.88)}l1 2.6M${N(hx+hr*.35)} ${N(hy-hr*.88)}l-1 2.6M${N(hx-hr)} ${N(hy+hr*.05)}h3M${N(hx+hr)} ${N(hy+hr*.05)}h-3`,0,'#5a3a22',1.4):'';
  const cowH=c.patch?E(N(hx+hrx*.45),N(hy-hry*.4),hrx*.35,hry*.28,'#4c4560',0,0,20):'';
  face=headShape+hiL(hx-hrx*.38,hy-hry*.5,hrx*.32,hry*.18)+cowH+stripesH+pandaE+eyes(hx,eyY,sep,er)+blush(hx,eyY+hr*.42,sep*1.32,hr*.16)+muz+tuft+forelock+wtop+beard;
  const neckS=P(`M${N(hx+hr*.1)} ${N(hy+hr*.4)}L${N(bx-rx*.55)} ${N(by-ry*.1)}`,0,c.wool?'#fffdf7':fB,hr*1.05);
  const bellyS=c.belly?E(bx-1,by+ry*.42,rx*.7,ry*.42,shade(C,.42)):'';
  const fur=c.wool||c.spikes?'':P(`M${bx-4} ${N(by-ry*.2)}q1.8 1.4 3.6 0M${bx+3} ${N(by+ry*.05)}q1.8 1.4 3.6 0M${bx+8} ${N(by-ry*.45)}q1.8 1.4 3.6 0`,0,shade(C,-.16),.7);
  out=tail+leg(bx+rx*.62+3.4,1)+leg(bx-rx*.5+3.4,1)+leg(bx+rx*.6,0)+leg(bx-rx*.58,0)+mane+neckS+(c.wool?wool:E(bx,by,rx,ry,fB,ln,1)+hiL(bx-rx*.2,by-ry*.55,rx*.55,ry*.22))+bellyS+mark+fur+spk+plates+earB+horn+face+earF;
  neck=[hx+hr*.35,hy+hry*.92];topP=[hx,hy-hry-(c.horn==='uni'?4:0)];
 }
 /* ---------- 앉은 동물 ---------- */
 const S={rabbit:{bw:11,bh:11.5,hr:10},hamster:{bw:13,bh:12,hr:11},squirrel:{bw:9.5,bh:11.5,hr:9.5},monkey:{bw:10,bh:11,hr:10},koala:{bw:11,bh:12,hr:11},otter:{bw:9.5,bh:12,hr:9.5},frog:{bw:14,bh:9,hr:11},chick:{bw:12,bh:12,hr:9.5},penguin:{bw:11,bh:14,hr:10},owl:{bw:12,bh:13,hr:11}};
 if(S[k]){const c=S[k];const bw=c.bw*(L===1?.9:1),bh=c.bh*(L===1?.85:L===2?.95:1),bx=32,by=58-bh,hr=c.hr*big,hx=32,hy=by-bh*.62-hr*.55;
  let back='',front='',ears='',muz='',acc2='',bodyF=fB,bodyS=E(bx,by,bw,bh,fB,ln,1),bel=E(bx,by+bh*.2,bw*.62,bh*.68,shade(C,.45));
  const feet=E(bx-bw*.5,57,bw*.42,2.8,fB,ln,.9)+E(bx+bw*.5,57,bw*.42,2.8,fB,ln,.9);
  const arms=E(bx-bw*.6,by-bh*.1,2.6,4.6,fB,ln,.8,20)+E(bx+bw*.6,by-bh*.1,2.6,4.6,fB,ln,.8,-20);
  switch(k){
   case'rabbit':ears=[-1,1].map(d=>E(N(hx+d*hr*.42),N(hy-hr-6.5),3.6,9,fB,ln,.9,d*10)+E(N(hx+d*hr*.42),N(hy-hr-6),1.8,6.6,'#f7b8cc',0,0,d*10)).join('');back=Ci(bx+bw*.85,by+bh*.45,3.6,'#ffffff','#d9d2e0',.8);front=E(bx+bw*.55,56.5,6,3,fB,ln,.9)+E(bx-bw*.55,56.5,6,3,fB,ln,.9);muz=E(hx,hy+hr*.34,hr*.1,hr*.07,'#f08aa8')+wmouth(hx,hy+hr*.45,hr*.12)+whisk(hx,hy+hr*.4,hr*.4);break;
   case'hamster':ears=[-1,1].map(d=>Ci(N(hx+d*hr*.66),N(hy-hr*.7),hr*.26,fB,ln,.8)+Ci(N(hx+d*hr*.66),N(hy-hr*.68),hr*.14,'#f7b8cc')).join('');muz=[-1,1].map(d=>Ci(N(hx+d*hr*.6),N(hy+hr*.4),hr*.3,shade(C,.5))).join('')+Ci(hx,hy+hr*.28,hr*.08,'#f08aa8')+wmouth(hx,hy+hr*.4,hr*.12)+whisk(hx,hy+hr*.35,hr*.36);bel=E(bx,by+bh*.12,bw*.72,bh*.75,'#fff6ea');front=E(bx,by-bh*.25,4,3,'#c99a50',shade('#c99a50',-.3),.7)+E(bx-3,by-bh*.22,2,2.4,fB,ln,.7)+E(bx+3,by-bh*.22,2,2.4,fB,ln,.7);break;
   case'squirrel':back=P(`M${bx+bw*.3} ${by+bh*.8}c14 0 18-14 10-24c-6-7-16-4-14 4c6-1 9 4 6 9c-3 5-6 6-6 11z`,fB,ln,.9)+P(`M${bx+bw+5} ${by-bh*.5}c3 3 2 8-1 11`,0,shade(C,.35),1.6);ears=[-1,1].map(d=>P(`M${N(hx+d*hr*.3)} ${N(hy-hr*.8)}l${N(d*3)} -8l${N(d*3.4)} 7z`,fB,ln,.8)+P(`M${N(hx+d*(hr*.3+3))} ${N(hy-hr*.8-8)}l${N(d*1)} -2`,0,ln,1.2)).join('');muz=E(hx,hy+hr*.42,hr*.38,hr*.28,shade(C,.5))+E(hx,hy+hr*.32,hr*.1,hr*.07,o)+wmouth(hx,hy+hr*.44,hr*.1);front=E(bx,by-bh*.2,3.2,3.8,'#b07a44',ln,.7)+P(`M${bx-3.2} ${N(by-bh*.3)}q3.2-3 6.4 0z`,'#7a5232')+E(bx-3.4,by-bh*.12,2,2.2,fB,ln,.7)+E(bx+3.4,by-bh*.12,2,2.2,fB,ln,.7);break;
   case'monkey':back=P(`M${bx+bw*.7} ${by+bh*.5}c10 2 14-6 10-12c-3-4-8-2-7 2c1 3 4 3 4 1`,0,ln,3.4)+P(`M${bx+bw*.7} ${by+bh*.5}c10 2 14-6 10-12c-3-4-8-2-7 2c1 3 4 3 4 1`,0,C,2.2);ears=[-1,1].map(d=>Ci(N(hx+d*hr*1.02),N(hy+hr*.05),hr*.3,fB,ln,.9)+Ci(N(hx+d*hr*1.02),N(hy+hr*.05),hr*.17,fA)).join('');muz=P(`M${hx} ${N(hy-hr*.55)}c-4-3-9-1-8 5c-2 3-1 9 8 10c9-1 10-7 8-10c1-6-4-8-8-5z`,fA)+E(N(hx-hr*.08),N(hy+hr*.32),hr*.05,hr*.04,o)+E(N(hx+hr*.08),N(hy+hr*.32),hr*.05,hr*.04,o)+wmouth(hx,hy+hr*.5,hr*.18);bel=E(bx,by+bh*.18,bw*.6,bh*.65,fA);break;
   case'koala':ears=[-1,1].map(d=>Ci(N(hx+d*hr*.92),N(hy-hr*.45),hr*.45,fB,ln,.9)+Ci(N(hx+d*hr*.95),N(hy-hr*.42),hr*.28,'#fbf6f9')).join('');muz=E(hx,hy+hr*.25,hr*.2,hr*.28,'#4c4560')+hiL(hx-hr*.06,hy+hr*.12,hr*.06,hr*.1)+wmouth(hx,hy+hr*.6,hr*.1);back=`<rect x="44" y="18" width="6" height="42" rx="3" fill="#b48a5a" stroke="#8a6a44" stroke-width=".8"/>`;break;
   case'otter':back=P(`M${bx+bw*.5} ${by+bh*.7}c8 1 13-1 15-6c-5 0-10 1-15 2z`,fB,ln,.9);ears=[-1,1].map(d=>Ci(N(hx+d*hr*.78),N(hy-hr*.55),hr*.2,fB,ln,.8)).join('');muz=E(hx,hy+hr*.42,hr*.5,hr*.32,shade(C,.5))+E(hx,hy+hr*.28,hr*.14,hr*.1,o)+wmouth(hx,hy+hr*.44,hr*.12)+whisk(hx,hy+hr*.4,hr*.5);front=P(`M${bx-5} ${N(by-bh*.25)}a5 4 0 0 1 10 0z`,'#f7c6d6',shade('#f7c6d6',-.3),.7)+P(`M${bx-3} ${N(by-bh*.25)}l1-3M${bx} ${N(by-bh*.25)}v-3.6M${bx+3} ${N(by-bh*.25)}l-1-3`,0,shade('#f7c6d6',-.3),.6);bel=E(bx,by+bh*.15,bw*.62,bh*.7,fA);break;
   case'frog':bodyS=E(bx,by+2,bw,bh,fB,ln,1);back=[-1,1].map(d=>P(`M${bx+d*bw*.55} ${by+bh*.4}c${d*9} -6 ${d*12} 4 ${d*10} 9h${-d*9}z`,fB,ln,.9)+P(`M${bx+d*bw*.9} ${57}l${d*4} 1l${-d*1} -2.6l${d*3} 0`,0,ln,1.2)).join('');ears=[-1,1].map(d=>Ci(N(hx+d*hr*.52),N(hy-hr*.62),hr*.38,fB,ln,.9)).join('');muz=P(`M${N(hx-hr*.55)} ${N(hy+hr*.35)}q${N(hr*.55)} ${N(hr*.4)} ${N(hr*1.1)} 0`,0,o,.9);bel=E(bx,by+bh*.4,bw*.65,bh*.6,fA);break;
   case'chick':bodyS=Ci(bx,by-2,bw,fB,ln,1);back=P(`M${bx+bw-1} ${by-4}l6-3-1 6z`,fB,ln,.8);front=E(bx+bw*.45,by,4,6,shade(C,-.1),ln,.8,-25);ears='';muz=P(`M${hx-2.6} ${N(hy+hr*.32)}l2.6 2.6 2.6-2.6z`,'#f4a24e',shade('#f4a24e',-.3),.6);bel='';break;
   case'penguin':bodyS=E(bx,by,bw,bh,fB,ln,1);bel=E(bx,by+bh*.12,bw*.7,bh*.82,'#fff');front=E(bx-bw*.95,by-bh*.1,3,8,fB,ln,.8,15)+E(bx+bw*.95,by-bh*.1,3,8,fB,ln,.8,-15);muz=P(`M${hx-2.6} ${N(hy+hr*.3)}l2.6 3 2.6-3z`,'#f4a24e',shade('#f4a24e',-.3),.6);break;
   case'owl':bodyS=E(bx,by,bw,bh,fB,ln,1);bel=E(bx,by+bh*.15,bw*.62,bh*.68,fA)+[0,1,2].map(r=>[-1,0,1].map(cc=>P(`M${bx+cc*4-1.6} ${by-bh*.1+r*4.5}q1.6 1.6 3.2 0`,0,shade(A,-.3),.7)).join('')).join('');front=E(bx-bw*.92,by,3.4,8.5,fB,ln,.8,12)+E(bx+bw*.92,by,3.4,8.5,fB,ln,.8,-12);ears=[-1,1].map(d=>P(`M${N(hx+d*hr*.35)} ${N(hy-hr*.82)}l${N(d*4.6)} -6l${N(d*.6)} 7.4z`,fB,ln,.8)).join('');muz=P(`M${hx-1.8} ${N(hy+hr*.22)}l1.8 3.6 1.8-3.6z`,'#f2b84e',shade('#f2b84e',-.3),.6);break;
  }
  const isBird=['chick','penguin','owl'].includes(k);
  const ft=isBird?[-1,1].map(d=>P(`M${bx+d*4-2} 58l2-3 2 3M${bx+d*4} 55v3`,0,'#e8963a',1.3)).join(''):k==='frog'?'':feet;
  const head=k==='chick'?'':Ci(hx,hy,hr,fB,ln,1);
  const owlDisc=k==='owl'?[-1,1].map(d=>Ci(N(hx+d*hr*.4),N(hy),hr*.42,fA)).join(''):'';
  const pengFace=k==='penguin'?P(`M${hx} ${N(hy-hr*.4)}c-4-3-9 0-8 5c0 5 4 7 8 7s8-2 8-7c1-5-4-8-8-5z`,'#fff'):'';
  const chickFluff=k==='chick'?P(`M${hx-2} ${N(by-bw-1)}q2-5 4 0q1-4 3 1`,0,'#e0b830',1.4):'';
  const fhy=k==='chick'?by-bw*.35:hy,fhr=k==='chick'?bw*.8:hr;
  const ey=k==='owl'?fhy:fhy+fhr*.02,sep=fhr*.4,er=fhr*(k==='owl'?.22:.16)*(L===1?1.15:1);
  out=back+ft+bodyS+bel+front+(['koala','monkey','squirrel','hamster','otter'].includes(k)?arms:'')+head+hiL(hx-hr*.38,(k==='chick'?by-bw*.6:hy-hr*.5),hr*.32,hr*.18)+ears+owlDisc+pengFace+eyes(hx,ey,sep,er)+blush(hx,ey+fhr*.42,sep*1.3,fhr*.16)+muz+chickFluff;
  if(k==='chick')out=back+ft+bodyS+hiL(bx-bw*.4,by-bw*.6,bw*.32,bw*.18)+front+eyes(hx,fhy,sep,er)+blush(hx,fhy+fhr*.4,sep*1.3,fhr*.16)+muz.replace(`${N(hy+hr*.32)}`,`${N(fhy+fhr*.28)}`)+chickFluff;
  neck=[hx,hy+hr*.95];topP=[hx,hy-hr-(k==='rabbit'?2:0)];
 }
 /* ---------- 오리: 옆모습 (넓은 부리 · 물갈퀴) ---------- */
 if(k==='duck'){const z=L===1?.86:1;out=P(`M16 44c0-8 8-11 18-10c10 1 16-3 18-8c2 5 1 15-6 20c-8 6-24 6-30-2z`,fB,ln,1)+P(`M24 38c6-2 14-1 18 3c-6 4-14 4-18-3z`,shade(C,-.08),ln,.7)+P(`M28 39q4 1 8 0M27 41q5 1.6 10 0`,0,ln,.5)+P(`M22 37c-1-6 0-12 2-16`,0,fB,7)+Ci(22,18,7.5*big,fB,ln,1)+hiL(19.5,15,2.6,1.4)+P(`M16.5 19.5c-4 0-8 1-8 3c0 2 4 2.6 8 1.4z`,'#f4a24e',shade('#f4a24e',-.3),.7)+P(`M9 22.5q4 .6 7.4-.6`,0,shade('#f4a24e',-.35),.6)+Ci(20,17,1.9,o)+Ci(20.6,16.3,.8,'#fff')+E(23,20.6,1.8,1.1,'#f59ab880')+[[26,52],[33,52]].map(([x,y])=>P(`M${x} 49v${y-49+3}M${x-3} ${y+3.4}l3-1.6 3 1.6l-3 .6z`,'#f4a24e','#e08a30',1)).join('');neck=[22,26];topP=[22,10]}
 /* ---------- 파랑새: 나뭇가지에 앉은 새 ---------- */
 if(k==='bird'){out=P(`M44 40l12 6l-1-7-11-3z`,fB,ln,.8)+P(`M44 41l13 2`,0,ln,.5)+E(34,38,13,10,fB,ln,1)+E(32,42,8,6,'#fff')+P(`M36 34c6-1 11 2 12 7c-6 1-11-1-12-7z`,shade(C,-.12),ln,.7)+P(`M39 36l5 2M40 38.6l5 1.4`,0,ln,.5)+Ci(24,28,9*big,fB,ln,1)+hiL(21,24,3,1.6)+P(`M15.5 28l-5 1.6 5 1.4z`,'#f2b84e',shade('#f2b84e',-.3),.6)+Ci(21,27,2,o)+Ci(21.7,26.3,.8,'#fff')+E(23,31,2,1.2,'#f59ab880')+P(`M22 19.5q2-4 4 0`,0,shade(C,-.2),1.4)+P(`M28 47v6M34 47v6M26 53h4M32 53h4`,0,'#c98d5c',1.1)+`<rect x="10" y="54" width="44" height="3" rx="1.5" fill="#b48a5a"/>`;neck=[25,36];topP=[24,18]}
 /* ---------- 물속·물가 ---------- */
 if(k==='turtle'){out=E(46,50,3,1.6,fB,ln,.8)+[[22,52],[42,52],[27,53],[38,53]].map(([x,y],i)=>E(x,y,3.4,4,i<2?fD:fB,ln,.8)).join('')+P(`M14 50c0-14 10-20 22-20s20 6 20 20z`,fA,lnA,1)+P(`M20 50c1-8 7-13 15-13s15 5 16 13`,0,shade(A,-.25),.8)+P(`M28 37l-3 13M42 37l3 13M35 36v14M20 44h30`,0,shade(A,-.25),.8)+hiL(30,36,7,2.2)+P(`M14 50h42`,0,lnA,1.4)+P(`M17 46c-6-1-7-6-6-9`,0,fB,6)+Ci(10,34,7.5*big,fB,ln,1)+hiL(8,31,2.4,1.3)+eyes(10,34,2.8,1.4)+wmouth(10,37.5,1.1);neck=[13,41];topP=[10,26]}
 if(k==='seal'){out=P(`M12 46c0-10 10-16 22-14c10 2 16 10 18 16c4 1 8-2 10-4c0 6-4 9-10 9H18c-4 0-6-3-6-7z`,fB,ln,1)+hiL(28,36,8,2.4)+P(`M24 50c2 4 6 5 8 3c-3-1-5-3-6-6z`,fD,ln,.8)+Ci(16,30,9*big,fB,ln,1)+hiL(13,26,3,1.6)+eyes(16,29.5,3.4,1.6)+E(16,33.2,1.5,1,o)+wmouth(16,34.6,1.3)+whisk(16,34,3.6)+blush(16,33,4.6,1.4);neck=[18,37];topP=[16,21]}
 if(k==='fish'){out=P(`M46 36l12-8c-1 6-1 12 0 18z`,fA,lnA,.8)+P(`M30 26c4-5 9-5 11 0z`,fA,lnA,.7)+P(`M30 46c3 4 7 4 9 0z`,fA,lnA,.7)+E(32,36,16,11,fB,ln,1)+P(`M38 28q-3 8 0 16M43 30q-2 6 0 12`,0,shade(C,-.15),.8)+[[28,32],[33,34],[28,38],[33,39],[38,36]].map(([x,y])=>P(`M${x} ${y}q2 2 0 3`,0,shade(C,-.12),.6)).join('')+hiL(26,30,7,2.4)+eyes(22,35,3.6,1.9)+wmouth(20,40,1.2)+blush(21,39,5,1.4);neck=[30,44];topP=[30,24]}
 if(k==='crab'){out=[-1,1].map(d=>[0,1,2].map(i=>P(`M${32+d*9} ${42+i*2.4}l${d*7} ${-2+i*2}l${d*3} ${5}`,0,ln,1.6)).join('')).join('')+[-1,1].map(d=>P(`M${32+d*8} 36q${d*6}-6 ${d*9}-12`,0,ln,2)+P(`M${32+d*17} 26c${d*4}-2 ${d*5} 4 ${d*2} 6c${-d*2} 1 ${-d*4}-1 ${-d*5}-3c${d*2} 0 ${d*3}-1 ${d*3}-3z`,fB,ln,.9)).join('')+E(32,42,13,9,fB,ln,1)+hiL(27,37,5,2)+[-1,1].map(d=>P(`M${32+d*4} 34v-6`,0,ln,1.2)).join('')+eyes(32,28,4,1.8)+wmouth(32,44,1.4)+blush(32,43,6,1.4);neck=[32,49];topP=[32,22]}
 /* ---------- 곤충: 다리 여섯 개 ---------- */
 if(k==='bee'){defs+=`<linearGradient id="${u}wg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff" stop-opacity=".95"/><stop offset="1" stop-color="#bfe0f8" stop-opacity=".7"/></linearGradient>`;const legs=[[24,44],[30,46],[36,45]].map(([x,y],i)=>P(`M${x} ${y}l${-2+i} 4l${-1+i} 4`,0,'#4c4560',1.2)).join('');out=legs+E(28,22,7,11,`url(#${u}wg)`,'#9cc4e4',.7,-25)+E(38,23,6,9,`url(#${u}wg)`,'#9cc4e4',.7,25)+P(`M28 14l2 9M27 19l3 1M38 16l-1 8`,0,'#a8c8e8',.5)+E(40,40,10,8,fB,ln,1)+`<clipPath id="${u}ab"><ellipse cx="40" cy="40" rx="10" ry="8"/></clipPath><g clip-path="url(#${u}ab)">${P('M35 31v18M42 31v18',0,'#4c4560',3.2)}</g>`+P(`M50 40l4 1-4 1.4z`,'#4c4560')+hiL(38,35,4,1.6)+E(28,40,6,5.4,fB,ln,.9)+Ci(20,38,7*big,fB,ln,1)+P(`M16 32q-3-6-6-6M21 31q0-6 3-8`,0,'#4c4560',1)+Ci(10,26,1.4,'#4c4560')+Ci(24,23,1.4,'#4c4560')+eyes(20,38.5,2.8,1.4)+wmouth(20,41.6,1.1)+blush(20,41,4,1.1);neck=[22,45];topP=[20,30]}
 if(k==='butterfly'){defs+=G('w1',C,'70%','70%')+G('w2',A,'70%','30%');const wing=(d)=>`<g transform="translate(32 34) scale(${d} 1)">${P(`M1 -2c4-12 14-20 24-17c6 2 5 10 1 15c-4 4-14 6-25 4z`,`url(#${u}w1)`,ln,1)}${P(`M1 1c8 0 18 2 20 9c2 6-3 11-9 10c-6-1-10-7-11-12z`,`url(#${u}w2)`,lnA,1)}${P(`M3 -2c6-6 12-10 18-12M3 0l15-4M3 2l14 6M3 3l8 12`,0,shade(C,-.3),.5)}${Ci(19,-9,3.4,'#fff')}${Ci(19,-9,1.8,'#a283d6')}${Ci(14,11,2.4,'#fff8')}${[[8,-14],[14,-17],[21,-16]].map(([x,y])=>Ci(x,y,1.1,'#fff')).join('')}${P(`M25 -16c1 1 1 2 0 3`,0,'#fff',.8)}${P(`M14 19l2 5`,0,lnA,1.2)}</g>`;out=wing(-1)+wing(1)+[-1,1].map(d=>[0,1,2].map(i=>P(`M${32+d*1.4} ${32+i*3}l${d*3} 1.6l${d*1} 2.4`,0,'#4c4560',.8)).join('')).join('')+E(32,37,2.6,11,'#6a5a7a',ln,.6)+P(`M30 33h4M30 37h4M30 41h4`,0,'#8a7a9a',.5)+Ci(32,24,4.2*big,'#6a5a7a')+P(`M30.5 21q-3-7-7-8M33.5 21q3-7 7-8`,0,'#6a5a7a',.9)+Ci(23.5,13,1.4,'#6a5a7a')+Ci(40.5,13,1.4,'#6a5a7a')+Ci(30.6,23.6,1.1,'#fff')+Ci(33.4,23.6,1.1,'#fff')+Ci(30.7,23.8,.55,o)+Ci(33.5,23.8,.55,o);neck=[32,30];topP=[32,18]}
 if(k==='ladybug'){out=[-1,1].map(d=>[0,1,2].map(i=>P(`M${32+d*10} ${32+i*6}l${d*5} ${-2+i*2}l${d*3} ${3}`,0,'#4c4560',1.4)).join('')).join('')+E(32,40,14,13,fB,ln,1)+P(`M32 27v26`,0,'#4c4560',1.2)+[[25,34,2.6],[39,34,2.6],[24,43,2.3],[40,43,2.3],[28,49,1.8],[36,49,1.8]].map(([x,y,r])=>Ci(x,y,r,'#4c4560')).join('')+hiL(26,32,4,2.4)+hiL(38,32,3,1.6)+P(`M20 31c3-5 21-5 24 0c-3 2-21 2-24 0z`,'#4c4560')+Ci(32,24,7*big,'#4c4560')+Ci(27.5,25,1.6,'#fff')+Ci(36.5,25,1.6,'#fff')+P(`M29 18q-3-5-6-5M35 18q3-5 6-5`,0,'#4c4560',1.1)+Ci(23,13,1.2,'#4c4560')+Ci(41,13,1.2,'#4c4560')+Ci(29.4,23,1.5,'#fff')+Ci(34.6,23,1.5,'#fff')+Ci(29.6,23.2,.8,o)+Ci(34.8,23.2,.8,o)+wmouth(32,27,1)+blush(32,26.5,4.6,1.1);neck=[32,30];topP=[32,17]}
 if(k==='snail'){out=P(`M8 54c0-6 4-12 10-12h20c6 0 14 4 18 12z`,fA,lnA,.9)+P(`M14 44c-2-6-1-12 2-16M19 43c0-6 2-11 5-14`,0,fA,3)+Ci(16,28,1.8,lnA)+Ci(24,29,1.8,lnA)+Ci(40,37,14,fB,ln,1)+P(`M40 37m-10 0a10 10 0 1 0 10-10a7 7 0 1 0 7 7a4 4 0 1 0-4 4a1.6 1.6 0 1 0 1.6-1.6`,0,ln,1.4)+hiL(34,29,4,2)+eyes(17,45,3.2,1.6)+wmouth(17,48.6,1.2)+blush(17,48,4.4,1.1);neck=[18,50];topP=[20,26]}
 /* ---------- 단계별 소품: 2단계 스카프, 3단계 왕관과 메달 ---------- */
 let acc='';const [nx,ny]=neck,[tx2,ty2]=topP;
 if(L===2)acc+=P(`M${N(nx-5)} ${N(ny-1)}q5 3 10 0l-1 2.4q-4 2-8 0z`,'#f48fb8',shade('#f48fb8',-.25),.6)+P(`M${N(nx+2)} ${N(ny+1)}l3 5 2-4z`,'#f48fb8',shade('#f48fb8',-.25),.6);
 if(L>=3)acc+=P(`M${N(nx-5)} ${N(ny-1)}q5 3 10 0`,0,'#f2c232',2)+Ci(N(nx),N(ny+2.6),2.2,GOLD,'#c99a20',.6)+P(`M${N(tx2-6)} ${N(ty2+1)}l1.4-6.4 3 3.2 1.6-5 1.6 5 3-3.2 1.4 6.4z`,GOLD,'#c99a20',.8)+Ci(N(tx2),N(ty2-4.4),1.1,'#f48fb8');
 sc=L===1?.82:L===2?.92:1;
 const shadow=E(32,59.5,L===1?14:L===2?17:20,2.4,'#5a4a7a26');
 return `<svg viewBox="0 0 64 64" aria-hidden="true"><defs>${defs}</defs>${shadow}<g transform="translate(32 59) scale(${sc}) translate(-32 -59)">${out}${acc}</g></svg>`}
window.YW_PET={SP,petSVG};

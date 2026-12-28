# 털실 그림 만들기: 테두리 yarn-0~8.webp, 실뭉치 ball-0~3.webp, 앱 아이콘
# yarn-3o, ball-3o는 노랑(3번)을 귤색 쪽으로 조금 돌린 것. 다시 만들면 색도 다시 맞추기
# ball-s는 ball-1을 작게 줄여 진하게 한 것(고른 버튼, 자주 쓰는 기호 표시)
# yarn-9, ball-9는 처음에 만든 노랑(도안 색 순서: 1 4 9 2 0 7 8)
from playwright.sync_api import sync_playwright
import base64,os
OUT=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','knit')
JS=r"""()=>{
let seed=7;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296},gs=()=>(rnd()+rnd()+rnd()-1.5)/1.5;
const C=[[196,228,248],[253,208,223],[212,236,170],[253,234,150],[255,214,182],[180,232,216],[243,226,201],[158,176,216],[221,208,244]],D=[[146,196,228],[238,160,186],[168,206,112],[236,203,88],[240,170,118],[112,200,174],[214,186,146],[104,126,178],[180,158,222]];
const col=(i,f,a)=>{const m=C[i].map((v,k)=>Math.round(f<0?v+(D[i][k]-v)*-f:v+(255-v)*f));return`rgba(${m},${a})`};
const cv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};const out={};
const hair=(x,X,Y,a,l,b,c,w)=>{x.strokeStyle=c;x.lineWidth=w;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X+Math.cos(a)*l*.6,Y+Math.sin(a)*l*.6,X+Math.cos(a+b)*l,Y+Math.sin(a+b)*l);x.stroke()};
// 테두리: 288px, 자르는 폭 96, 곧은 부분 한 주기 96
for(let i=0;i<9;i++){const N=288,S=96,M=24,R=52,c=cv(N,N),x=c.getContext('2d');x.lineCap='round';seed=11;
 const arc=Math.PI/2*R,strLen=N-2*M-2*R,puff=24,hs=[];
 for(let k=0;k<2100;k++)hs.push([rnd()*S,gs(),rnd()*6.28,rnd(),gs(),rnd()]);
 const side=(q,u,off)=>{// u: 변을 따라 왼쪽에서 잰 거리
  const p=[[u,M+off],[N-M-off,u],[N-u,N-M-off],[M+off,N-u]][q];return p};
 const tone=(u,o)=>{const t=((u%puff)+puff)%puff/puff*2-1;return .55-1.15*Math.pow(Math.abs(t),3)-Math.max(0,o)*.55};
 // 바탕 폭신이
 const blob=(X,Y,r)=>{const g=x.createRadialGradient(X-2,Y-3,1,X,Y,r);g.addColorStop(0,col(i,.5,1));g.addColorStop(.6,col(i,.05,1));g.addColorStop(1,col(i,-.55,.0));x.fillStyle=g;x.beginPath();x.arc(X,Y,r,0,7);x.fill()};
 const pts=[];for(let q=0;q<4;q++){for(let u=M+R-(M+R-S+S)%puff;u<=N-M-R+puff;u+=puff){}
  for(let u=S-puff+12;u<S*2+puff;u+=puff)pts.push(side(q,u,0));
  const cc=[[N-M-R,M+R],[N-M-R,N-M-R],[M+R,N-M-R],[M+R,M+R]][q];for(let k=0;k<4;k++){const a=-Math.PI/2+q*Math.PI/2+(k+.5)/4*Math.PI/2;pts.push([cc[0]+Math.cos(a)*R,cc[1]+Math.sin(a)*R])}}
 pts.forEach(p=>blob(p[0],p[1],17));
 // 털
 const draw=(X,Y,nx,ny,h,t)=>{const halo=h[3]>.72,l=halo?7+h[5]*9:4+h[5]*6;hair(x,X,Y,h[2],l,h[4]*1.5,col(i,Math.max(-.7,Math.min(.85,t+h[4]*.35)),halo?.3:.62),halo?.8:1.15)};
 for(let q=0;q<4;q++){for(const h of hs)for(let d=-S;d<=S*1;d+=S){const u=S+h[0]+d;if(u<M+R||u>N-M-R)continue;const o=h[1],p=side(q,u,o*13);draw(p[0],p[1],0,0,h,tone(u-S,q===2?-o:o))}
  const cc=[[N-M-R,M+R],[N-M-R,N-M-R],[M+R,N-M-R],[M+R,M+R]][q];
  for(let k=0;k<1750;k++){const f=rnd(),a=-Math.PI/2+q*Math.PI/2+f*Math.PI/2,o=gs(),r=R-o*13;draw(cc[0]+Math.cos(a)*r,cc[1]+Math.sin(a)*r,0,0,[0,0,rnd()*6.28,rnd(),gs(),rnd()],tone(f*4*puff,o*(q===1?-1:1)*.6))}}
 out['yarn-'+i+'.webp']=c.toDataURL('image/webp',.9)}
// 실뭉치
const ball=(i,N,tl=1)=>{const c=cv(N,N),x=c.getContext('2d'),k=N/240;x.scale(k,k);x.lineCap='round';seed=23;const cx=116,cy=112,R=84;
 const tail=[];for(let t=0;t<=1;t+=.02){const a=1-t;tail.push([a*a*a*150+3*a*a*t*200+3*a*t*t*250+t*t*t*170,a*a*a*188+3*a*a*t*186+3*a*t*t*214+t*t*t*217])}
 if(tl)for(const p of tail){x.fillStyle=col(i,-.25,1);x.beginPath();x.arc(p[0],p[1],6.5,0,7);x.fill()}
 if(tl)for(let n=0;n<1500;n++){const p=tail[Math.floor(rnd()*tail.length)],o=gs()*7,h=rnd()*6.28;hair(x,p[0]+gs()*3,p[1]+o,h,3+rnd()*5,gs(),col(i,.3-o*.09+gs()*.3,.6),1)}
 let g=x.createRadialGradient(cx-26,cy-32,8,cx,cy,R);g.addColorStop(0,col(i,.45,1));g.addColorStop(.7,col(i,-.05,1));g.addColorStop(1,col(i,-.6,1));x.fillStyle=g;x.beginPath();x.arc(cx,cy,R-3,0,7);x.fill();
 for(let n=0;n<15000;n++){const a=rnd()*6.28,r=Math.sqrt(rnd())*R,X=cx+Math.cos(a)*r,Y=cy+Math.sin(a)*r,dx=(X-cx)/R,dy=(Y-cy)/R;
  // 세 방향으로 감긴 실
  const z=dx<-.15+dy*.4?0:dx>.25-dy*.3?1:2,an=[-1.0,.95,-.12][z]+(z===2?dx*.5:dy*.5),v=(-Math.sin(an)*dx+Math.cos(an)*dy)*R/19,s=Math.abs(((v%1)+1)%1*2-1);
  const t=.5-1.0*Math.pow(s,3.2)-(dx*.25+dy*.35)-r/R*.15;hair(x,X,Y,an+gs()*.75,5+rnd()*8,gs()*.9,col(i,Math.max(-.85,Math.min(.85,t+gs()*.25)),.5),1.1)}
 for(let n=0;n<1300;n++){const a=rnd()*6.28;hair(x,cx+Math.cos(a)*(R-5),cy+Math.sin(a)*(R-5),a+gs()*.9,7+rnd()*11,gs(),col(i,.15+gs()*.3,.38),.9)}
 g=x.createRadialGradient(cx,cy+16,4,cx,cy+16,52);g.addColorStop(0,col(i,.45,.9));g.addColorStop(.6,col(i,.4,.6));g.addColorStop(1,col(i,.3,0));x.fillStyle=g;x.beginPath();x.ellipse(cx,cy+16,54,38,0,0,7);x.fill();
 x.fillStyle='#4f434e';for(const e of[-22,22]){x.beginPath();x.ellipse(cx+e,cy+10,6.6,7.6,0,0,7);x.fill()}x.fillStyle='#fff';for(const e of[-22,22]){x.beginPath();x.arc(cx+e+2,cy+7,2.2,0,7);x.fill()}
 x.strokeStyle='#4f434e';x.lineWidth=3.6;x.beginPath();x.moveTo(cx-8,cy+21);x.quadraticCurveTo(cx-4,cy+27,cx,cy+21);x.quadraticCurveTo(cx+4,cy+27,cx+8,cy+21);x.stroke();
 for(const e of[-38,38]){g=x.createRadialGradient(cx+e,cy+23,1,cx+e,cy+23,13);g.addColorStop(0,'rgba(248,130,160,.6)');g.addColorStop(1,'rgba(248,130,160,0)');x.fillStyle=g;x.fillRect(cx+e-14,cy+9,28,28)}
 return c};
for(const i of[0,1,2,3,4,7,8])out['ball-'+i+'.webp']=ball(i,240).toDataURL('image/webp',.9);
// 아이콘: 하늘색 털뭉치만 크게(꼬리 실 없음). r = 그림 크기에 대한 뭉치 반지름, bg = 배경이 꼭 필요한 곳에서 모서리에 비치는 색
const N0=1440,big=ball(0,N0,0),icon=(n,r,bg)=>{const c=cv(n,n),x=c.getContext('2d');if(bg){x.fillStyle=bg;x.fillRect(0,0,n,n)}x.imageSmoothingQuality='high';const k=r*n/84,z=240*k;x.drawImage(big,n/2-116*k,n/2-112*k,z,z);return c.toDataURL('image/png')};
out['icon-192.png']=icon(192,.435);out['icon-512.png']=icon(512,.435);
out['icon-apple.png']=icon(180,.52,'#d9eefb');out['icon-maskable.png']=icon(512,.52,'#d9eefb');out['icon-fg.png']=icon(432,.36);
return out}"""
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page();g.set_default_timeout(90000)
    for k,v in g.evaluate(JS).items():
        d=base64.b64decode(v.split(',')[1]);open(os.path.join(OUT,k),'wb').write(d);print(k,len(d))

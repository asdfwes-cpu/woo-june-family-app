
(()=>{
 const $=id=>document.getElementById(id);
 const GEO_KEY='fw_geo2',CACHE_KEY='fw_cache2',POS_KEY='fw_pos'; // family_ 접두어가 없어 클라우드 동기화 대상이 아님
 const rd=(k)=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
 const wr=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch{}};
 const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function kind(code,wind){
  if([95,96,99].includes(code))return{icon:'⛈️',name:'천둥번개',rain:true};
  if([71,73,75,77,85,86].includes(code))return{icon:'❄️',name:'눈',snow:true};
  if([51,53,55,56,57,61,63,65,66,67,80,81,82].includes(code))return{icon:'🌧️',name:'비',rain:true};
  if(wind>=8)return{icon:'💨',name:'바람'};
  if([3,45,48].includes(code))return{icon:'☁️',name:'먹구름'};
  if([1,2].includes(code))return{icon:'⛅',name:'해·구름'};
  return{icon:'☀️',name:'맑음'};
 }
 function outfit(w,k){
  const t=w.cur,tips=[];
  if(t<=-5)tips.push('롱패딩','모자','장갑','목도리','기모 내복');
  else if(t<=0)tips.push('롱패딩','모자','장갑','목도리');
  else if(t<=5)tips.push('두꺼운 패딩이나 코트','목도리','장갑');
  else if(t<=10)tips.push('코트','니트','따뜻한 양말');
  else if(t<=16)tips.push('가디건이나 자켓','맨투맨');
  else if(t<=22)tips.push('얇은 긴팔','가벼운 가디건');
  else if(t<=27)tips.push('반팔','얇은 겉옷 하나');
  else tips.push('반팔·반바지','모자','선크림','물통');
  if(k.rain)tips.push('우산');
  if(k.snow)tips.push('우산','미끄럽지 않은 신발');
  if(w.wind>=8&&!k.rain&&!k.snow)tips.push('바람막이');
    return '추천 옷차림: '+[...new Set(tips)].join(', ');
 }
 const fmt=n=>Math.round(n)+'°';
 const pmLv=v=>v<=30?'좋음':v<=80?'보통':v<=150?'나쁨':'매우나쁨';
 const SNOW=[71,73,75,77,85,86];
 function subHtml(w){const a=[];if(w.pm10!=null)a.push('미세먼지 '+pmLv(w.pm10));if(w.rain!=null)a.push((SNOW.includes(w.code)?'눈올확률 ':'비올확률 ')+Math.round(w.rain)+'%');return a.length?`<span class="wx-sub">${a.map(x=>`<span>${x}</span>`).join('')}</span>`:''}
 function card(region,w,here){
  const t=w.tom,t2=w.d2,day=(lb,x)=>x?`<div class="wx-d"><div class="wx-dh"><span>${lb}</span><i>${kind(x.code,0).icon}</i></div><span class="wx-dt">${fmt(x.min)}/${fmt(x.max)}</span></div>`:'<i></i>';
  const k=kind(w.code,w.wind);
  return `<div class="wx-top"><div class="wx-icon" title="${k.name}">${k.icon}</div><div class="wx-main"><div class="wx-region"><span class="wx-reg${here?' wx-here':''}">${esc(region)}</span><span class="wx-cs"><span class="wx-c1"><span class="wx-cond">${k.name}</span>${w.max-w.min>=10?'<span class="wx-cond">일교차 큼</span>':''}</span>${subHtml(w)}</span></div>${day('내일',t)}<i class="wx-hr"></i><div class="wx-line"><div class="wx-now">${fmt(w.cur)}</div><div class="wx-mm"><span class="wx-min">최저 ${fmt(w.min)}</span><span class="wx-max">최고 ${fmt(w.max)}</span></div></div>${day('모레',t2)}</div></div><div class="wx-outfit">${esc(outfit(w,k))}</div>`;
 }
 function msg(t){const b=$('familyWeatherBody');b.className='muted';b.textContent=t}
 async function geocode(region){
  const m=rd(GEO_KEY)||{};if(m[region])return m[region];
  const j=await (await fetch('https://geocoding-api.open-meteo.com/v1/search?count=1&language=ko&name='+encodeURIComponent(region))).json();const x=j.results&&j.results[0];if(!x)return null;
  const geo={lat:x.latitude,lon:x.longitude};m[region]=geo;wr(GEO_KEY,m);return geo;
 }
 async function fetchW(lat,lon){
  const u=`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,weather_code,wind_speed_10m&hourly=temperature_2m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&wind_speed_unit=ms&forecast_days=3`;
  const j=await (await fetch(u)).json();
  let pm=null;try{const aq=await (await fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=pm10`)).json();if(aq&&aq.current&&aq.current.pm10!=null)pm=aq.current.pm10}catch(e){}
  return {hr:j.hourly?j.hourly.time.map((t,i)=>[t,j.hourly.temperature_2m[i],j.hourly.weather_code[i]]).slice(0,48):[],rain:j.daily.precipitation_probability_max?j.daily.precipitation_probability_max[0]:null,pm10:pm,cur:j.current.temperature_2m,code:j.current.weather_code,wind:j.current.wind_speed_10m,max:j.daily.temperature_2m_max[0],min:j.daily.temperature_2m_min[0],tom:{code:j.daily.weather_code[1],max:j.daily.temperature_2m_max[1],min:j.daily.temperature_2m_min[1]},d2:j.daily.weather_code.length>2?{code:j.daily.weather_code[2],max:j.daily.temperature_2m_max[2],min:j.daily.temperature_2m_min[2]}:null};
 }
 /* 아이패드 사파리는 열 때마다 위치 허용을 물어서, 한 번 받은 위치를 12시간 동안 다시 씀 */const getPos=()=>new Promise(ok=>{if(!navigator.geolocation||localStorage.getItem('famPermOff_geo')==='1')return ok(null);try{const c=JSON.parse(localStorage.getItem('famGeoCache')||'null');if(c&&Date.now()-c.at<12*3600e3)return ok({lat:c.lat,lon:c.lon});if(c&&c.deny&&Date.now()-c.at<24*3600e3)return ok(null)}catch(e){}navigator.geolocation.getCurrentPosition(p=>{const v={lat:p.coords.latitude,lon:p.coords.longitude};try{localStorage.setItem('famGeoCache',JSON.stringify({...v,at:Date.now()}))}catch(e){}ok(v)},er=>{try{if(er&&er.code===1){const o=JSON.parse(localStorage.getItem('famGeoCache')||'null');localStorage.setItem('famGeoCache',JSON.stringify(o&&o.lat?{...o,at:o.at}:{deny:1,at:Date.now()}))}}catch(e){}let o=null;try{o=JSON.parse(localStorage.getItem('famGeoCache')||'null')}catch(e){}ok(o&&o.lat?{lat:o.lat,lon:o.lon}:null)},{timeout:9000,maximumAge:1800000})});
 async function placeName(lat,lon){try{const j=await (await fetch(`https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=ko`)).json();return j.locality||j.city||j.principalSubdivision||'현재 위치'}catch(e){return '현재 위치'}}
 let slides=[];window.famWxNow=()=>{const x=slides.find(s=>s.w);return x?x.w:null};window.famWxName=()=>{const x=slides.find(s=>s.w);return x?x.name:''};window.famWxFit=w=>{const r=w.rain!=null?Math.round(w.rain):null;return {fit:outfit(w,kind(w.code,w.wind)).replace('추천 옷차림: ',''),rain:r!=null?(SNOW.includes(w.code)?'눈 ':'비 ')+r+'%':'',dust:w.pm10!=null?'미세먼지 '+pmLv(w.pm10):''}};
 function render(){try{setTimeout(()=>window.famPcWx&&famPcWx(),0)}catch(e){}
  const body=$('familyWeatherBody');if(!slides.length){msg('⚙️ 설정에서 날씨 지역을 입력하거나 위치 권한을 허용해 주세요.');return}
  const prev=body.querySelector('.wx-track'),at=prev?Math.round(prev.scrollLeft/Math.max(1,prev.clientWidth)):0;
  body.className='';
  body.innerHTML=`<div class="wx-track">${slides.map(x=>`<div class="wx-slide">${x.w?card(x.name,x.w,x.here):`<div class="muted wx-wait">${esc(x.name)} 날씨를 불러오는 중…</div>`}</div>`).join('')}</div>${slides.length>1?`<div class="wx-dots">${slides.map((x,i)=>`<i class="${i===at?'on':''}"></i>`).join('')}</div>`:''}`;
  const tr=body.querySelector('.wx-track');if(at)tr.scrollLeft=at*tr.clientWidth;const fitH=()=>{const c=tr.children[Math.round(tr.scrollLeft/Math.max(1,tr.clientWidth))];if(c&&c.offsetHeight)tr.style.height=c.offsetHeight+'px'};/* 다른 지역의 긴 옷차림 때문에 빈 칸이 생기지 않게 */if(slides.length>1){fitH();try{document.fonts.ready.then(fitH)}catch(e){}try{const o=new ResizeObserver(fitH);[...tr.children].forEach(c=>o.observe(c))}catch(e){}}
  tr.addEventListener('scroll',()=>{const i=Math.round(tr.scrollLeft/Math.max(1,tr.clientWidth));body.querySelectorAll('.wx-dots i').forEach((d,j)=>d.classList.toggle('on',i===j));fitH()},{passive:true});
 }
 async function fill(x,force){
  const cache=rd(CACHE_KEY)||{},c=cache[x.key];
  if(c){x.w=c.w;if(c.name)x.name=c.name}
  if(!force&&c&&c.w.tom&&c.w.d2&&c.w.hr&&Date.now()-c.at<1800000)return;
  try{let lat,lon;if(x.here){lat=x.lat;lon=x.lon;if(!c||!c.name||force)x.name=await placeName(lat,lon)}else{const g=await geocode(x.name);if(!g){x.err=1;return}lat=g.lat;lon=g.lon}
   x.w=await fetchW(lat,lon);const m=rd(CACHE_KEY)||{};m[x.key]={at:Date.now(),w:x.w,name:x.name};wr(CACHE_KEY,m)}catch(e){}
 }
 async function load(force){
  const P=typeof familyProfile!=='undefined'?familyProfile:{},regs=[P.weatherRegion,P.weatherRegion2].map(x=>String(x||'').trim()).filter(Boolean).filter((x,i,a)=>a.indexOf(x)===i).slice(0,2);
  const last=rd(POS_KEY);slides=[];
  if(last)slides.push({key:'here',here:1,name:'현재 위치',lat:last.lat,lon:last.lon});
  regs.forEach(r=>slides.push({key:'r:'+r,name:r}));
  await Promise.all(slides.map(x=>fill(x,force)));render();
  const pos=await getPos();
  if(pos){wr(POS_KEY,pos);let h=slides.find(x=>x.here);const moved=!h||Math.abs(h.lat-pos.lat)+Math.abs(h.lon-pos.lon)>0.02;if(!h){h={key:'here',here:1,name:'현재 위치'};slides.unshift(h)}h.lat=pos.lat;h.lon=pos.lon;await fill(h,force||moved);render()}
  slides.filter(x=>x.err&&!x.w).forEach(x=>x.name+=' (지역을 찾지 못했어요)');
  if(slides.some(x=>!x.w))render();
 }
 window.refreshFamilyWeather=load;
 load(false);setInterval(()=>load(false),1800000);
})();

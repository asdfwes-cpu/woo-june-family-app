
/* ===== 다른 캘린더 가져오기: 구글·삼성 캘린더에서 내보낸 .ics (또는 .zip) 파일 ===== */
(function(){
 const $=id=>document.getElementById(id),E=x=>String(x).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
 const pad=n=>String(n).padStart(2,'0'),ymdL=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
 /* zip 안의 .ics 꺼내기 (구글 캘린더 내보내기는 zip으로 옴) */
 async function unzip(buf){const v=new DataView(buf),u8=new Uint8Array(buf),out=[];let e=-1;for(let i=u8.length-22;i>=Math.max(0,u8.length-66000);i--)if(v.getUint32(i,true)===0x06054b50){e=i;break}if(e<0)throw new Error('zip 파일을 읽지 못했어요');
  let p=v.getUint32(e+16,true);const n=v.getUint16(e+10,true);
  for(let k=0;k<n;k++){if(v.getUint32(p,true)!==0x02014b50)break;const meth=v.getUint16(p+10,true),cs=v.getUint32(p+20,true),fl=v.getUint16(p+28,true),xl=v.getUint16(p+30,true),cl=v.getUint16(p+32,true),off=v.getUint32(p+42,true);
   const name=new TextDecoder().decode(u8.subarray(p+46,p+46+fl));p+=46+fl+xl+cl;if(!/\.ics$/i.test(name))continue;
   const lf=v.getUint16(off+26,true),lx=v.getUint16(off+28,true),data=u8.subarray(off+30+lf+lx,off+30+lf+lx+cs);let txt;
   if(meth===0)txt=new TextDecoder().decode(data);else if(meth===8){const ds=new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw'));txt=await new Response(ds).text()}else continue;
   out.push({name:name.split('/').pop(),txt})}return out}
 function parse(txt,calName){const lines=txt.replace(/\r\n/g,'\n').replace(/\n[ \t]/g,'').split('\n');const ev=[];let cur=null,depth=0,cal=calName;
  const un=s=>String(s||'').replace(/\\n/gi,'\n').replace(/\\([,;\\])/g,'$1').trim();
  for(const ln of lines){if(/^X-WR-CALNAME:/i.test(ln)&&!cur)cal=un(ln.split(':').slice(1).join(':'));
   if(ln==='BEGIN:VEVENT'){cur={};continue}if(ln==='END:VEVENT'){if(cur)ev.push({...cur,cal});cur=null;continue}if(!cur)continue;
   if(/^BEGIN:/.test(ln)){depth++;continue}if(/^END:/.test(ln)){depth--;continue}if(depth>0)continue;
   const i=ln.indexOf(':');if(i<0)continue;const head=ln.slice(0,i),val=ln.slice(i+1),[key,...ps]=head.split(';'),P={};ps.forEach(x=>{const [a,b]=x.split('=');P[String(a).toUpperCase()]=b});
   const K=key.toUpperCase();if(K==='EXDATE'){(cur.ex=cur.ex||[]).push(...val.split(',').map(x=>({v:x,P})))}else cur[K]={v:val,P}}
  return ev}
 /* 시각 → 한국 날짜·시각 */
 function dt(o){if(!o)return null;const v=o.v.trim(),m=v.match(/^(\d{4})(\d{2})(\d{2})(?:T(\d{2})(\d{2})(\d{2})?(Z)?)?$/);if(!m)return null;
  if(!m[4]||(o.P&&o.P.VALUE==='DATE'))return {date:`${m[1]}-${m[2]}-${m[3]}`,allDay:true};
  let d;if(m[7])d=new Date(Date.UTC(+m[1],m[2]-1,+m[3],+m[4],+m[5])+9*3600e3);else d=new Date(Date.UTC(+m[1],m[2]-1,+m[3],+m[4],+m[5])); /* TZID 있는 시각은 대부분 한국 시간이라 그대로 */
  return {date:`${d.getUTCFullYear()}-${pad(d.getUTCMonth()+1)}-${pad(d.getUTCDate())}`,time:`${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`,allDay:false}}
 function toRec(e,color){if(e.STATUS&&/CANCELLED/i.test(e.STATUS.v))return null;if(e['RECURRENCE-ID'])return null;const s=dt(e.DTSTART);if(!s)return null;const en=dt(e.DTEND);
  let endDate=s.date;if(en){if(s.allDay){const d=new Date(en.date+'T12:00:00');d.setDate(d.getDate()-1);const x=ymdL(d);endDate=x>=s.date?x:s.date}else endDate=en.date>=s.date?en.date:s.date}
  let repeat='none',repeatEnd='';const rr=e.RRULE&&e.RRULE.v;if(rr){const R={};rr.split(';').forEach(x=>{const [a,b]=x.split('=');R[a]=b});if(!R.INTERVAL||R.INTERVAL==='1'){repeat={DAILY:'daily',WEEKLY:'weekly',MONTHLY:'monthly',YEARLY:'yearly'}[R.FREQ]||'none';if(R.UNTIL){const u=dt({v:R.UNTIL,P:{}});repeatEnd=u?u.date:''}if(R.COUNT&&repeat!=='none'){const d=new Date(s.date+'T12:00:00'),c=+R.COUNT-1;({daily:()=>d.setDate(d.getDate()+c),weekly:()=>d.setDate(d.getDate()+7*c),monthly:()=>d.setMonth(d.getMonth()+c),yearly:()=>d.setFullYear(d.getFullYear()+c)})[repeat]();repeatEnd=ymdL(d)}}}
  const text=String(e.SUMMARY?e.SUMMARY.v:'').replace(/\\n/gi,' ').replace(/\\([,;\\])/g,'$1').trim()||'(제목 없음)';
  const memo=e.DESCRIPTION?String(e.DESCRIPTION.v).replace(/\\n/gi,'\n').replace(/\\([,;\\])/g,'$1').trim().slice(0,300):'',loc=e.LOCATION?String(e.LOCATION.v).replace(/\\([,;\\])/g,'$1').trim():'';
  const excl=(e.ex||[]).map(x=>{const d=dt({v:x.v,P:x.P});return d&&d.date}).filter(Boolean);
  const t=s.allDay?'':s.time,et=!s.allDay&&en?en.time:'';
  return {type:'event',text,date:s.date,endDate,time:t?(et?`${t}~${et}`:t):'',startTime:t,endTime:et,allDay:s.allDay,color,memo,location:loc,visibility:'shared',repeat,repeatEnd,excludedDates:excl,src:'ics'}}
 let found=[],opt={old:false,color:'#9FC3E8'};
 function sheet(){let w=$('icsSheet');if(!w){w=document.createElement('div');w.id='icsSheet';w.className='fam-sheet-bg';document.body.append(w)}
  const now=new Date(),cut=ymdL(new Date(now.getFullYear()-1,now.getMonth(),now.getDate()));const ex=new Set((JSON.parse(localStorage.getItem('family_calendarEntries')||'[]')||[]).map(x=>x.date+'|'+x.text));
  const use=found.filter(r=>(opt.old||r.repeat!=='none'||r.endDate>=cut)),dup=use.filter(r=>ex.has(r.date+'|'+r.text)),add=use.filter(r=>!ex.has(r.date+'|'+r.text));
  const cals=[...new Set(found.map(r=>r._cal).filter(Boolean))];
  w.innerHTML=`<div class="ics-box"><h3>📥 캘린더 가져오기</h3>
   <div class="ics-sum"><b>${found.length}개</b> 일정을 찾았어요${cals.length?`<small>${E(cals.slice(0,3).join(' · '))}${cals.length>3?' 외':''}</small>`:''}</div>
   <label class="ics-opt"><input type="checkbox" id="icsOld" ${opt.old?'checked':''}> 1년보다 지난 일정도 가져오기</label>
   <div class="ics-lbl">가져온 일정 색</div><div class="ics-cols">${['#9FC3E8','#C9B6F2','#F4A7C6','#F6D98A','#A8D8C8','#F2B8A2','#829FB8'].map(c=>`<button type="button" data-icsc="${c}" class="${opt.color===c?'on':''}" style="background:${c}"></button>`).join('')}</div>
   <div class="ics-list">${add.slice(0,40).map(r=>`<div><span>${r.date.slice(2).replace(/-/g,'.')}${r.endDate!==r.date?'~':''}</span><b>${E(r.text)}</b>${r.repeat!=='none'?'<em>반복</em>':''}</div>`).join('')}${add.length>40?`<div class="t">외 ${add.length-40}개</div>`:''}${!add.length?'<div class="t">새로 넣을 일정이 없어요</div>':''}</div>
   ${dup.length?`<div class="ics-dup">이미 있는 일정 ${dup.length}개는 빼고 넣어요</div>`:''}
   <div class="ics-acts"><button type="button" class="btn" data-icsx>닫기</button><button type="button" class="btn ics-go" data-icsgo ${add.length?'':'disabled'}>${add.length}개 넣기</button></div></div>`;
  w.onclick=e=>{const t=e.target;if(t===w||t.closest('[data-icsx]')){w.remove();return}const c=t.closest('[data-icsc]');if(c){opt.color=c.dataset.icsc;return sheet()}
   if(t.closest('[data-icsgo]')){const a=JSON.parse(localStorage.getItem('family_calendarEntries')||'[]')||[];add.forEach(r=>{const {_cal,...x}=r;a.push({...x,color:opt.color})});localStorage.setItem('family_calendarEntries',JSON.stringify(a));w.remove();try{renderMonthPage()}catch(_){}alert(`${add.length}개 일정을 넣었어요.`)}};
  w.onchange=e=>{if(e.target.id==='icsOld'){opt.old=e.target.checked;sheet()}}}
 async function pick(){const f=document.createElement('input');f.type='file';f.accept='.ics,.zip,text/calendar,application/zip';f.multiple=true;
  f.onchange=async()=>{found=[];try{for(const file of f.files){let files=[];if(/\.zip$/i.test(file.name)||file.type.includes('zip'))files=await unzip(await file.arrayBuffer());else files=[{name:file.name,txt:await file.text()}];
    for(const x of files)parse(x.txt,x.name.replace(/\.ics$/i,'').replace(/_[^_]*@.*$/,'')).forEach(e=>{const r=toRec(e,opt.color);if(r){r._cal=e.cal;found.push(r)}})}}catch(err){alert('파일을 읽지 못했어요: '+(err.message||err));return}
   if(!found.length){alert('일정을 찾지 못했어요. 구글 캘린더에서 내보낸 .ics 또는 .zip 파일인지 확인해 주세요.');return}
   found.sort((a,b)=>a.date.localeCompare(b.date));sheet()};f.click()}
 window.famIcsImport=pick;window.__icsTest={parse,toRec,unzip};
 document.addEventListener('click',e=>{if(e.target.closest&&e.target.closest('#icsImportBtn'))pick()});
})();

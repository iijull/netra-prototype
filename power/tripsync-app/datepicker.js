/* ================= DATE PICKER gaya iPhone ================= */
const BULAN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const HARI=['Minggu','Senin','Selasa','Rabu','Kamis','Jumat','Sabtu'];
const ROW=40; /* tinggi satu baris roda */
const toIso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const todayIso=()=>toIso(new Date());
/* saat mengubah tanggal trip yang sudah berjalan, kalender boleh mundur sampai tanggal berangkat lama */
const dpNow=()=>{const n=new Date();return S.form&&S.form.edit&&S.form.start&&dt(S.form.start)<n?dt(S.form.start):n;};
const span=(a,b)=>Math.round((dt(b)-dt(a))/864e5);
const dShort=s=>`${dt(s).getDate()} ${MON[dt(s).getMonth()]}`;
const dLong=s=>s?`${DAYNAME[dt(s).getDay()]}, ${dShort(s)} ${dt(s).getFullYear()}`:'Pilih tanggal';
const lama=(a,b)=>{const n=span(a,b);return n?`${n+1} hari · ${n} malam`:'1 hari';};
const years=()=>{const y=new Date().getFullYear();return [y,y+1,y+2,y+3];};

/* kartu tanggal di form */
function dateField(){const f=S.form;
 if(f.tpl){const e=f.start?addDays(f.start,f.tn-1):'';
  return `<div class="field"><label>Tanggal trip</label><div class="datecard"><button data-act="openDates" data-v="start"><small>Berangkat</small><b>${f.start?dShort(f.start):'Pilih'}</b><small>${f.start?HARI[dt(f.start).getDay()]+' · '+dt(f.start).getFullYear():'tanggal'}</small></button><span class="nights">${f.tn} hari</span><div style="flex:1;text-align:right;padding:8px 12px"><small>Pulang</small><b style="${e?'':'color:var(--tertiary)'}">${e?dShort(e):'Otomatis'}</b><small>${e?HARI[dt(e).getDay()]+' · '+dt(e).getFullYear():'ikut durasi'}</small></div></div><div class="t-cap c2" style="margin-top:6px">Lama trip mengikuti template (${f.tn} hari). Pilih tanggal berangkat saja.</div></div>`;}
 const side=(k,label)=>`<button data-act="openDates" data-v="${k}"><small>${label}</small><b>${f[k]?dShort(f[k]):'Pilih'}</b><small>${f[k]?HARI[dt(f[k]).getDay()]+' · '+dt(f[k]).getFullYear():'tanggal'}</small></button>`;
 return `<div class="field"><label>Tanggal trip</label><div class="datecard">${side('start','Berangkat')}<span class="nights">${f.start&&f.end?span(f.start,f.end)+1+' hari':ic(P.cal,'#0072b1',16)}</span>${side('end','Pulang')}</div></div>`;}

function dpGrid(){const p=S.dp,min=toIso(dpNow()),first=new Date(p.y,p.m,1).getDay(),len=new Date(p.y,p.m+1,0).getDate();
 const range=p.start&&p.end&&p.start!==p.end;let cells='';
 for(let i=0;i<42;i++){const d=i-first+1;if(d<1||d>len){cells+='<span></span>';continue;}
  const s=toIso(new Date(p.y,p.m,d)),a=s===p.start,b=s===p.end;
  const cls=[a||b?'sel':'',range&&s>p.start&&s<p.end?'mid':'',range&&a?'from':'',range&&b?'to':'',s===min?'today':''].join(' ');
  cells+=`<button class="${cls}" data-act="dpDay" data-v="${s}" ${s<min?'disabled':''} aria-label="${d} ${BULAN[p.m]} ${p.y}" aria-pressed="${a||b}"><i>${d}</i></button>`;}
 return `<div class="dp-week">${DAYNAME.map(x=>`<span>${x}</span>`).join('')}</div><div class="dp-grid ${p.dir}">${cells}</div>`;}

function dpWheel(){return `<div class="wheel"><div class="band"></div>
 <div class="col" data-wheel="m">${BULAN.map((x,i)=>`<button data-act="dpSpin" data-v="${i}">${x}</button>`).join('')}</div>
 <div class="col" data-wheel="y">${years().map((x,i)=>`<button data-act="dpSpin" data-v="${i}">${x}</button>`).join('')}</div></div>`;}

SH.dates=()=>{const p=S.dp,now=dpNow(),atMin=p.y*12+p.m<=now.getFullYear()*12+now.getMonth();
 const end=(k,label)=>S.form.tpl&&k==='end'?`<button class="" disabled style="opacity:.6"><small>${label} · otomatis</small><b>${p.end?dLong(p.end):'Ikut durasi'}</b></button>`:`<button class="${p.mode===k?'on':''}" data-act="dpMode" data-v="${k}"><small>${label}</small><b>${dLong(p[k])}</b></button>`;
 return {title:p.mode==='start'?'Kapan berangkat?':'Kapan pulang?',sub:p.start&&p.end?lama(p.start,p.end):p.start?'Sekarang pilih tanggal pulang':'Pilih tanggal berangkat',body:`
 <div class="dp-ends">${end('start','Berangkat')}${end('end','Pulang')}</div>
 <div class="dp-bar"><button class="dp-title ${p.wheel?'open':''}" data-act="dpToggle" aria-expanded="${p.wheel}"><span id="dpTitle">${BULAN[p.m]} ${p.y}</span>${ic(P.chev,'#0089d0',18,3)}</button>
  ${p.wheel?'':`<button class="dp-nav" data-act="dpNav" data-v="-1" ${atMin?'disabled':''} aria-label="Bulan sebelumnya">${ic(P.back,'#0089d0',22,2.6)}</button><button class="dp-nav" data-act="dpNav" data-v="1" aria-label="Bulan berikutnya">${ic(P.chev,'#0089d0',22,2.6)}</button>`}</div>
 <div class="dp-body">${p.wheel?dpWheel():dpGrid()}</div>
 ${bp('Simpan tanggal','data-act="dpApply"',!(p.start&&p.end))}`};};

/* ---------- roda bulan & tahun ---------- */
function paintWheel(col){const at=col.scrollTop/ROW;[...col.children].forEach((b,i)=>{const d=i-at;
 b.style.transform=`perspective(500px) rotateX(${Math.max(-70,Math.min(70,-d*20))}deg)`;b.style.opacity=Math.max(.2,1-Math.abs(d)*.27);b.classList.toggle('on',Math.abs(d)<.5);});}
function bindWheel(col,start,onPick){col.scrollTop=start*ROW;paintWheel(col);
 col.addEventListener('scroll',()=>{paintWheel(col);onPick(Math.max(0,Math.min(col.children.length-1,Math.round(col.scrollTop/ROW))));},{passive:true});
 /* geser pakai mouse di desktop */
 let y0=null,top0=0,moved=false;
 col.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;y0=e.clientY;top0=col.scrollTop;moved=false;});
 col.addEventListener('pointermove',e=>{if(y0===null)return;if(Math.abs(e.clientY-y0)>4){moved=true;col.style.scrollSnapType='none';col.scrollTop=top0-(e.clientY-y0);}});
 const lepas=()=>{if(y0===null)return;y0=null;if(moved){col.scrollTo({top:Math.round(col.scrollTop/ROW)*ROW,behavior:'smooth'});setTimeout(()=>col.style.scrollSnapType='',250);}};
 col.addEventListener('pointerup',lepas);col.addEventListener('pointerleave',lepas);
 col.addEventListener('click',e=>{if(moved){e.stopPropagation();moved=false;}},true);}
function initWheel(){document.querySelectorAll('#sheet .wheel .col').forEach(col=>{const k=col.dataset.wheel;
 bindWheel(col,k==='m'?S.dp.m:Math.max(0,years().indexOf(S.dp.y)),i=>{S.dp[k]=k==='m'?i:years()[i];const t=$('#dpTitle');if(t)t.textContent=`${BULAN[S.dp.m]} ${S.dp.y}`;});});}
function dpDraw(){drawSheet();if(S.dp.wheel)initWheel();}
function dpMove(step){const p=S.dp,now=dpNow(),d=new Date(p.y,p.m+step,1);if(d<new Date(now.getFullYear(),now.getMonth(),1))return;p.y=d.getFullYear();p.m=d.getMonth();p.dir=step>0?'next':'prev';dpDraw();}
function dpShow(k){const p=S.dp;p.mode=k;const s=p[k]||p.start;if(s){p.y=dt(s).getFullYear();p.m=dt(s).getMonth();}p.wheel=false;p.dir='';}

const DP={
 openDates(d){const f=S.form,now=new Date();S.dp={start:f.start,end:f.end,mode:d.v,y:now.getFullYear(),m:now.getMonth(),wheel:false,dir:''};dpShow(d.v);openSheet('dates');},
 dpMode(d){dpShow(d.v);dpDraw();},
 dpNav(d){dpMove(+d.v);},
 dpToggle(){const p=S.dp,now=new Date();p.wheel=!p.wheel;p.dir='';if(!p.wheel&&p.y*12+p.m<now.getFullYear()*12+now.getMonth())p.m=now.getMonth();dpDraw();},
 dpSpin(d,el){el.parentElement.scrollTo({top:+d.v*ROW,behavior:'smooth'});},
 dpDay(d){const p=S.dp,v=d.v;p.dir='';
  if(S.form.tpl){p.start=v;p.end=addDays(v,S.form.tn-1);p.mode='start';dpDraw();return;}
  if(p.mode==='start'||!p.start||v<p.start){p.start=v;if(p.end&&p.end<v)p.end='';p.mode='end';if(S.form.tpl)p.end=addDays(v,S.form.tn-1);}else p.end=v;
  dpDraw();},
 dpApply(){if(S.form.edit){const a=S.dp.start,b=S.dp.end;closeSheet();applyDates(T(),a,b);return;}S.form.start=S.dp.start;S.form.end=S.dp.end;closeSheet();refresh();}
};

/* geser kiri/kanan di kalender untuk ganti bulan */
(()=>{let x0=null;const sh=document.getElementById('sheet');
 sh.addEventListener('touchstart',e=>{x0=e.target.closest('.dp-grid')?e.touches[0].clientX:null;},{passive:true});
 sh.addEventListener('touchend',e=>{if(x0===null)return;const dx=e.changedTouches[0].clientX-x0;x0=null;if(Math.abs(dx)>50)dpMove(dx<0?1:-1);});})();

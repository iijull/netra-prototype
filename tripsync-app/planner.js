/* ================= SUSUN KEGIATAN: banyak tempat & beberapa hari sekaligus ================= */
let rowUid=0;
const blankRow=()=>({id:++rowUid,n:'',addr:'',t:'',spot:'',note:'',open:false,openSpot:false,pl:null,place:false});
const filled=day=>(S.draft?.days[day]||[]).filter(r=>r.n.trim());
const draftCount=()=>S.draft?Object.keys(S.draft.days).reduce((a,d)=>a+filled(d).length,0):0;
const draftRows=()=>S.draft.days[S.draft.day];
const rowById=id=>draftRows().find(r=>r.id===+id);
const attr=s=>esc(s).replace(/"/g,'&quot;');
const noTime=()=>S.draft?Object.keys(S.draft.days).map(Number).sort((a,b)=>a-b).flatMap(day=>filled(day).filter(r=>!r.t).map(r=>({day,id:r.id}))):[];

/* semua kegiatan wajib berjam, jadi urutan selalu menurut jam */
function arrange(list){return list.sort((a,b)=>a.t.localeCompare(b.t));}

/* jam ditulis dalam waktu negara tujuan */
function zona(t,day){const c=t.id==='jpkr'?(day>=5?'kr':'jp'):t.countries.length===1?t.countries[0]:null;return c&&BIAS[c]?`waktu ${BIAS[c][2]}`:'waktu setempat';}

/* tujuan kumpul = kegiatan berikutnya di jadwal (tidak perlu ditandai) */
const hasPlace=e=>!!(e.place||e.spot||e.pl||e.addr);
const schedule=t=>Object.keys(t.days).map(Number).sort((a,b)=>a-b).flatMap(day=>t.days[day].map(e=>({day,e})));
function nowOf(t){if(t.id==='jpkr')return {day:1,t:'13.30'};/* data contoh: Hari 1 pukul 13.30 */
 const d=new Date(),day=Math.floor((new Date(d.getFullYear(),d.getMonth(),d.getDate())-dt(t.start))/864e5)+1;
 return {day,t:`${String(d.getHours()).padStart(2,'0')}.${String(d.getMinutes()).padStart(2,'0')}`};}
function kumpulSched(t=T()){const all=schedule(t),now=nowOf(t);if(!all.length)return null;
 let i=all.findIndex(x=>x.day>now.day||(x.day===now.day&&x.e.t>=now.t));if(i<0)i=all.length-1;
 const g=all.findIndex(x=>x.e===t.goto);if(g>=0)i=g;
 /* kegiatan tanpa tempat: tetap di tempat sebelumnya */
 let j=i;while(j>=0&&!hasPlace(all[j].e))j--;if(j<0)j=all.findIndex(x=>hasPlace(x.e));if(j<0)return null;
 const m=all[j];return {e:m.e,n:esc(m.e.spot||m.e.n),s:esc(m.e.addr||''),a:esc(m.e.n),t:m.e.t,day:m.day,manual:g>=0,demo:!!m.e.demo,waiting:j!==i?esc(all[i].e.n):'',nday:all[i].day,nt:all[i].e.t};}
/* Meeting Point (meeting.js) bersaing dengan kegiatan berikutnya: yang jamnya paling dekat jadi tujuan */
function kumpul(t=T()){const s=kumpulSched(t),m=typeof mpActive==='function'?mpActive(t)[0]:null;if(!m)return s;
 const n=nowOf(t),up=s&&(s.nday>n.day||(s.nday===n.day&&mpTm(s.nt)>=mpTm(n.t)));
 if(!up||m.day<s.nday||(m.day===s.nday&&mpTm(m.t)<=mpTm(s.nt)))return {e:null,n:esc(m.n),s:esc(m.note||''),a:esc(m.n),t:m.t,day:m.day,manual:false,demo:false,waiting:'',mp:m,ll:m.ll||null};
 return s;}

/* ---------- form ---------- */
const tchip=(act,id,on,icon,label,cls='')=>`<button class="tchip ${cls} ${on?'on':''}" data-act="${act}" data-id="${id}">${ic(P[icon],on?'#fff':cls==='need'?'#b25e00':'#0072b1',15,2.4)}${label}</button>`;
function rowCard(r,i){const k=`draft.days.${S.draft.day}.${i}`;return `<div class="card drow">
 <div class="row" style="gap:10px"><span class="num">${i+1}</span>
  <button class="dfield" data-act="findFor" data-id="${r.id}">${r.n?`<b>${esc(r.n)}</b>${r.addr?`<small>${esc(r.addr)}</small>`:''}`:'<span>Cari tempat atau tulis kegiatan…</span>'}</button>
  <button class="rowbtn" data-act="rowDel" data-id="${r.id}" aria-label="Hapus kegiatan ${i+1}">${ic(P.x,'#8a92a6',18)}</button></div>
 <div class="tchips">${tchip('rowTime',r.id,!!r.t,'clock',r.t||'Isi jam',r.n&&!r.t?'need':'')}${tchip('rowSpot',r.id,!!r.spot,'pin','Ketemu di')}${tchip('rowNote',r.id,!!r.note,'plus','Catatan')}</div>
 ${r.openSpot?`<input class="input" data-bind="${k}.spot" value="${attr(r.spot)}" placeholder="Contoh: depan pintu masuk" aria-label="Ketemu di" maxlength="60">`:''}
 ${r.open?`<input class="input" data-bind="${k}.note" value="${attr(r.note)}" placeholder="Contoh: beli tiket sehari sebelumnya" aria-label="Catatan" maxlength="80">`:''}
</div>`;}

V.add=()=>{const t=T(),d=S.draft,n=draftCount(),kosong=noTime().length,hari=Object.keys(d.days).filter(x=>filled(x).length).length,old=(t.days[d.day]||[]).length;
 return page(hdr('Tambah kegiatan'),`
 <div class="hscroll days">${Array.from({length:nDays(t)},(_,i)=>{const day=i+1,c=filled(day).length,dd=dayDate(t,day);return `<button class="${d.day===day?'on':''}" data-act="draftDay" data-v="${day}">Hari ${day}<small>${dd.getDate()} ${MON[dd.getMonth()]}</small>${c?`<em>${c}</em>`:''}</button>`;}).join('')}</div>
 ${old?`<div class="t-cap c2">Hari ${d.day} sudah berisi ${old} kegiatan. Yang baru ditambahkan ke daftar itu.</div>`:''}
 ${draftRows().map(rowCard).join('')}
 <button class="addrow" data-act="rowAdd">${ic(P.plus,'#0072b1',18,2.6)}Tambah kegiatan lagi</button>
 <div class="list"><div class="li"><span class="grow"><span class="t-sub b" style="display:block">Beri tahu squad</span><span class="t-cap c2">Satu notifikasi untuk semua kegiatan</span></span>${sw(d.notify,'draft.notify')}</div></div>
 <div class="t-cap c2">Jam ditulis dalam ${zona(t,d.day)}. Squad diingatkan 30 menit sebelumnya.</div>`,
 kosong?bp(ic(P.clock,'#fff',18,2.4)+`Isi jam ${kosong} kegiatan lagi`,'data-act="fillTimes"'):bp(n?`Simpan ${n} kegiatan${hari>1?` · ${hari} hari`:''}`:'Simpan kegiatan','data-act="saveDraft"',!n));};

function openForm(pl){const t=T(),row=blankRow();let day=Math.min(S.day,nDays(t));
 if(pl){const p=PL[pl];Object.assign(row,{n:p.n,addr:`${p.area}, ${p.city}`,pl,place:true});if(p.c==='kr'&&t.id==='jpkr')day=Math.max(day,5);}
 S.draft={day,days:{[day]:[row]},notify:true};if(!t.countries.includes(S.mc))S.mc=t.countries[0];push('add');}

/* ---------- cari tempat (OpenStreetMap), bisa centang beberapa ---------- */
const isPicked=p=>S.find.sel.some(x=>x.n===p.n&&x.addr===p.addr);
const squadPicks=()=>Object.entries(PL).filter(([k,p])=>likers(k).length&&p.c===S.mc&&T().countries.includes(p.c)).map(([k,p])=>({n:p.n,addr:`${p.area}, ${p.city}`,pl:k,place:true}));
function findResults(){const q=S.mq.trim();
 const own=q?`<button class="addrow" data-act="pickOwn">${ic(P.plus,'#0072b1',18,2.6)}Tulis sendiri: “${esc(q)}”</button>`:'';
 const box=t=>`<div class="card t-sub c2">${t}</div>`;
 let list,head='';
 if(q.length>=3){if(S.mres===null)return own+box('Mencari…');if(S.mres==='error')return own+box('Pencarian tidak tersambung. Periksa internet, atau tulis sendiri.');if(!S.mres.length)return own+box('Tempat tidak ditemukan. Coba nama lain, atau tulis sendiri.');list=S.mres;}
 else{list=squadPicks();head='<div class="caps">Disukai squad</div>';if(!list.length)return own+box('Ketik minimal 3 huruf untuk mencari tempat. Untuk kegiatan seperti “Makan malam”, ketik lalu pilih Tulis sendiri.');}
 S.shown=list;
 return `${own}${head}<div class="list">${list.map((p,i)=>`<button class="li" data-act="pick" data-i="${i}" aria-pressed="${isPicked(p)}">${ib('pin',1)}<span class="grow"><span class="t-sub b" style="display:block">${esc(p.n)}</span><span class="t-cap c2">${esc(p.addr||'')}</span></span><span class="check ${isPicked(p)?'on':''}">${ic(P.check,'#fff',14,3)}</span></button>`).join('')}</div>
 ${q.length>=3?'<div class="t-cap c3" style="text-align:center">Hasil pencarian © kontributor OpenStreetMap</div>':''}`;}
V.find=()=>{const cs=T().countries,sel=S.find.sel;return page(hdr(`Cari tempat · Hari ${S.draft.day}`),`
 <label class="es-search">${ic(P.search,'#8a92a6',18)}<input data-bind="mq" value="${attr(S.mq)}" placeholder="Cari tempat atau tulis kegiatan" aria-label="Cari tempat" autocomplete="off" enterkeyhint="search" maxlength="60"></label>
 ${cs.length>1?`<div class="hscroll" style="align-items:center"><span class="t-cap c2">Cari di</span>${cs.map(c=>`<button class="es-chip ${S.mc===c?'on':''}" data-act="findC" data-v="${c}">${CN[c]}</button>`).join('')}</div>`:''}
 ${sel.length?`<div class="row" style="flex-wrap:wrap;gap:8px">${sel.map((p,i)=>`<button class="selchip on" data-act="unpick" data-i="${i}" aria-label="Hapus ${attr(p.n)}">${esc(p.n)} ✕</button>`).join('')}</div>`:''}
 <div id="findRes" class="stack">${findResults()}</div>`,
 bp(sel.length?`Masukkan ${sel.length} ke Hari ${S.draft.day}`:'Pilih tempat','data-act="pickDone"',!sel.length));};

let findTimer,findCtl;
function toPlaces(features){const seen=new Set();return features.map(f=>f.properties).filter(p=>p.name&&!['information','junction'].includes(p.osm_key)).map(p=>{const parts=[/^\d*$/.test(p.street||'')?'':p.street,p.district,p.city,p.country].filter(x=>x&&x!==p.name);return {n:p.name,addr:[...new Set(parts)].join(', '),place:true};}).filter(p=>{const k=p.n+'|'+p.addr;if(seen.has(k))return false;seen.add(k);return true;}).slice(0,6);}
function searchPlaces(){clearTimeout(findTimer);findCtl?.abort();const q=S.mq.trim(),show=()=>{const x=$('#findRes');if(x)x.innerHTML=findResults();};
 S.mres=null;show();if(q.length<3)return;
 findTimer=setTimeout(async()=>{findCtl=new AbortController();const near=BIAS[S.mc]?`&lat=${BIAS[S.mc][0]}&lon=${BIAS[S.mc][1]}`:'';
  try{const r=await fetch(`https://photon.komoot.io/api/?q=${encodeURIComponent(q)}${near}&countrycode=${OSM_CC[S.mc]||S.mc.toUpperCase()}&limit=10&lang=en`,{signal:findCtl.signal});if(!r.ok)throw new Error(r.status);S.mres=toPlaces((await r.json()).features);}
  catch(e){if(e.name==='AbortError')return;S.mres='error';}
  show();},450);}

/* ---------- roda jam ---------- */
const JAM=Array.from({length:24},(_,i)=>String(i).padStart(2,'0')),MENIT=Array.from({length:12},(_,i)=>String(i*5).padStart(2,'0'));
const twValue=()=>`${JAM[S.tw.h]}.${MENIT[S.tw.m]}`;
SH.time=()=>{const w=S.tw,urut=w.queue&&w.queue.length>1,lanjut=urut&&w.pos<w.queue.length-1;
 const col=(k,list)=>`<div class="col" data-t="${k}">${list.map((x,i)=>`<button data-act="dpSpin" data-v="${i}">${x}</button>`).join('')}</div>`;
 return {title:'Jam berapa?',sub:[esc(w.label||''),urut?`${w.pos+1} dari ${w.queue.length}`:'',zona(T(),w.day)].filter(Boolean).join(' · '),body:`<div class="wheel" style="margin-bottom:12px"><div class="band"></div>${col('h',JAM)}${col('m',MENIT)}</div>
 ${bp(`Pakai <span id="twLabel">${twValue()}</span>${lanjut?' · Lanjut':''}`,'data-act="timeSet"')}`};};
function openTime(now,fallback,target){const v=now||fallback;S.tw={h:+v.slice(0,2),m:Math.round(+v.slice(3)/5)%12,...target};openSheet('time');
 document.querySelectorAll('#sheet [data-t]').forEach(col=>bindWheel(col,S.tw[col.dataset.t],i=>{S.tw[col.dataset.t]=i;const l=$('#twLabel');if(l)l.textContent=twValue();}));}
/* saran jam: dua jam setelah kegiatan sebelumnya (tetap harus dikonfirmasi) */
function suggestTime(day,upto){const prev=(S.draft?.days[day]||[]).slice(0,upto).reverse().find(x=>x.t)||(T().days[day]||[]).slice(-1)[0];
 return prev?`${JAM[Math.min(23,+prev.t.slice(0,2)+2)]}.00`:'09.00';}
/* buka roda untuk satu baris; queue = antrean pengisian berantai */
function timeStep(queue,pos){const {day,id}=queue[pos];if(S.draft.day!==day){S.draft.day=day;refresh();}
 const rows=S.draft.days[day],r=rows.find(x=>x.id===id);openTime(r.t,suggestTime(day,rows.indexOf(r)),{for:'row',queue,pos,day,label:r.n});}
function timeDone(v){const w=S.tw;
 if(w.for==='ev'){S.ev.t=v;openSheet('ev');return;}
 if(w.for==='prop'){const t=T(),x=t.props[w.i],p=PL[x.pl],list=t.days[w.day]=t.days[w.day]||[];
  list.push({t:v,n:p.n,s:p.area+' · usulan '+PEOPLE[x.by].n,addr:`${p.area}, ${p.city}`,i:'pin',bell:true,pl:x.pl,place:true});arrange(list);t.props.splice(w.i,1);closeSheet();refresh();toast(`${p.n} masuk Hari ${w.day} pukul ${v}.`);return;}
 S.draft.days[w.day].find(x=>x.id===w.queue[w.pos].id).t=v;refresh();
 w.pos<w.queue.length-1?timeStep(w.queue,w.pos+1):closeSheet();}

/* ---------- ubah kegiatan yang sudah tersimpan ---------- */
SH.ev=()=>{const v=S.ev,e=T().days[v.day][v.i];return {title:'Ubah kegiatan',sub:`Hari ${v.day} · ${zona(T(),v.day)}`,body:`<div class="stack">
 ${field('Tempat atau kegiatan','ev.n',v.n,'maxlength="60"')}
 <div class="tchips" style="padding:0">${tchip('evTime',0,true,'clock',v.t)}</div>
 ${field('Ketemu di (opsional)','ev.spot',v.spot,'placeholder="Contoh: depan pintu masuk" maxlength="60"')}
 ${field('Catatan (opsional)','ev.note',v.note,'maxlength="80"')}
 <div class="row" style="gap:8px;justify-content:flex-end">${e.pl?`<button class="mini" data-act="go" data-to="place" data-id="${e.pl}">Detail tempat</button>`:''}<button class="mini danger" data-act="evDel">Hapus kegiatan</button></div>
 ${bp('Simpan','data-act="evSave"')}</div>`};};

/* host mengganti tujuan saat jadwal bergeser */
SH.goto=()=>{const t=T(),k=kumpul(t);return {title:'Ganti tujuan',sub:'Dipakai saat jadwal bergeser. Squad diberi tahu.',body:`<div class="list">
 <button class="li" data-act="setGoto" data-v="-1"><span class="grow"><span class="t-sub b" style="display:block">Ikuti jadwal</span><span class="t-cap c2">Otomatis ke kegiatan berikutnya</span></span><span class="radio ${k&&!k.manual?'on':''}"></span></button>
 ${(t.days[k.day]||[]).map((e,i)=>hasPlace(e)?`<button class="li" data-act="setGoto" data-v="${i}"><span class="grow"><span class="t-sub b" style="display:block">${esc(e.spot||e.n)}</span><span class="t-cap c2">${e.t} · ${esc(e.n)}</span></span><span class="radio ${k.manual&&k.e===e?'on':''}"></span></button>`:'').join('')}</div>`};};

SH.discard=()=>({title:'Buang isian?',sub:`${draftCount()} kegiatan belum disimpan.`,body:`<div class="stack"><button class="btn" style="background:var(--error-soft);color:var(--error)" data-act="discardYes">Buang isian</button>${bs('Lanjut mengisi','data-act="closeSheet"')}</div>`});

/* kembali ke tab Rencana */
function backToPlan(){S.tab='plan';const i=S.stack.findIndex(r=>r.n==='trip');resetTo(i<0?[{n:'home'},{n:'trips'},{n:'trip'}]:S.stack.slice(0,i+1));}

const PLANNER={
 addNew(){openForm();},
 addPlace(d){openForm(d.id);},
 draftDay(d){const x=S.draft;x.day=+d.v;x.days[x.day]??=[blankRow()];refresh();},
 rowAdd(){draftRows().push(blankRow());refresh();const sc=app.lastElementChild.querySelector('.scroll');sc.scrollTo({top:sc.scrollHeight,behavior:'smooth'});},
 rowDel(d){const rows=draftRows();rows.splice(rows.findIndex(r=>r.id===+d.id),1);if(!rows.length)rows.push(blankRow());refresh();},
 rowSpot(d){const r=rowById(d.id);r.openSpot=!r.openSpot;refresh();if(r.openSpot)app.lastElementChild.querySelector(`[data-bind$=".${draftRows().indexOf(r)}.spot"]`)?.focus();},
 rowNote(d){const r=rowById(d.id);r.open=!r.open;refresh();if(r.open)app.lastElementChild.querySelector(`[data-bind$=".${draftRows().indexOf(r)}.note"]`)?.focus();},
 rowTime(d){timeStep([{day:S.draft.day,id:+d.id}],0);},
 fillTimes(){const q=noTime();if(q.length)timeStep(q,0);},
 findFor(d){const r=rowById(d.id);S.find={row:r.id,sel:r.n?[{n:r.n,addr:r.addr,pl:r.pl,place:r.place}]:[]};S.mq='';S.mres=null;push('find');},
 findC(d){S.mc=d.v;refresh();searchPlaces();},
 pick(d){const p=S.shown[+d.i],i=S.find.sel.findIndex(x=>x.n===p.n&&x.addr===p.addr);i<0?S.find.sel.push(p):S.find.sel.splice(i,1);refresh();},
 unpick(d){S.find.sel.splice(+d.i,1);refresh();},
 pickOwn(){const n=S.mq.trim();if(!n)return;S.find.sel.push({n,addr:''});S.mq='';S.mres=null;refresh();},
 pickDone(){const rows=draftRows(),at=rows.findIndex(r=>r.id===S.find.row),val=p=>({n:p.n,addr:p.addr||'',pl:p.pl||null,place:!!p.place});const [first,...rest]=S.find.sel;if(!first)return;
  Object.assign(rows[at],val(first));const baru=rest.map(p=>Object.assign(blankRow(),val(p)));rows.splice(at+1,0,...baru);pop();
  /* langsung minta jam untuk yang belum terisi */
  const queue=[rows[at],...baru].filter(r=>!r.t).map(r=>({day:S.draft.day,id:r.id}));if(queue.length)setTimeout(()=>{if(cur().n==='add'&&S.draft)timeStep(queue,0);},380);},
 timeSet(){timeDone(twValue());},
 saveDraft(){const t=T(),d=S.draft,n=draftCount();if(!n||noTime().length)return;const used=Object.keys(d.days).map(Number).sort((a,b)=>a-b).filter(x=>filled(x).length);
  used.forEach(day=>{const list=t.days[day]=t.days[day]||[];
   filled(day).forEach(r=>{list.push({t:r.t,n:r.n.trim(),s:r.addr||'Ditambahkan '+PEOPLE[S.me].n,addr:r.addr,spot:r.spot.trim(),note:r.note.trim(),i:'pin',bell:true,pl:r.pl||undefined,place:r.place});if(r.pl)t.props=t.props.filter(x=>x.pl!==r.pl);});
   arrange(list);});
  S.day=used.includes(d.day)?d.day:used[0];S.draft=null;backToPlan();toast(`${n} kegiatan disimpan.${d.notify?' Squad diberi tahu.':''}`);},
 discardYes(){S.draft=null;closeSheet();pop();},
 editEv(d){const e=T().days[S.day][+d.i];S.ev={day:S.day,i:+d.i,n:e.n,t:e.t,spot:e.spot||'',note:e.note||''};openSheet('ev');},
 evTime(){openTime(S.ev.t,S.ev.t,{for:'ev',day:S.ev.day,label:S.ev.n});},
 evDel(){const v=S.ev,[e]=T().days[v.day].splice(v.i,1);closeSheet();refresh();toast(`${e.n} dihapus.`);},
 evSave(){const v=S.ev,list=T().days[v.day],e=list[v.i],n=v.n.trim()||e.n;if(n!==e.n){delete e.pl;e.addr='';e.s='';e.place=false;}
  Object.assign(e,{n,t:v.t,spot:v.spot.trim(),note:v.note.trim()});arrange(list);closeSheet();refresh();toast('Kegiatan disimpan.');},
 changeGoto(){openSheet('goto');},
 setGoto(d){const t=T(),k=kumpul(t);t.goto=+d.v<0?null:t.days[k.day][+d.v];closeSheet();refresh();toast(`Tujuan: ${kumpul(t).n}. Squad diberi tahu.`);},
 gotoDay(d){S.day=+d.v;backToPlan();}
};

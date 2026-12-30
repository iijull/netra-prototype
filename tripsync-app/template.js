/* ================= TEMPLATE ITINERARY: bagikan trip sebagai template, pakai lagi tanpa susun dari awal ================= */
/* Yang ikut tersalin: hari, kegiatan, jam, catatan, titik kumpul. Tidak ikut: anggota, lokasi live, check-in, pengingat. */
const E=(t,n,s,i,extra={})=>({t,n,s,i,...extra});
const SEED_TPLS=()=>({
 UMRAH9:{code:'UMRAH9',name:'9-Day Umrah · Regular',countries:['sa'],cover:2,by:'Nusantara Umrah Tour',byRole:'Organizer',sample:true,
  days:{
   1:[E('19.00','Meet at Soekarno-Hatta Airport','Group check-in and kit handout','plane'),E('22.30','Fly to Madinah','Direct flight','plane')],
   2:[E('06.00','Arrive in Madinah','Prince Mohammad bin Abdulaziz Airport','plane'),E('09.00','Hotel check-in','Near the Prophet’s Mosque','bed'),E('12.30','Zuhr prayer together','The Prophet’s Mosque','temple'),E('19.30','Group dinner','Hotel','food')],
   3:[E('05.00','Fajr prayer and Rawdah visit','The Prophet’s Mosque','temple'),E('09.00','Visit Quba Mosque','With the guide','temple'),E('11.00','Visit Mount Uhud','With the guide','pin'),E('19.00','Briefing from the tour leader','Getting ready for Makkah','star')],
   4:[E('08.00','Date farm and souvenirs','Shopping with the group','bag'),E('13.00','Personal worship','Free time','temple')],
   5:[E('08.00','Sunnah bath and ihram','Miqat at Bir Ali','temple'),E('09.30','Drive to Makkah','Group bus','route'),E('15.00','Hotel check-in in Makkah','Near Masjid al-Haram','bed'),E('20.00','Umrah: tawaf, sai, tahallul','Led by the guide','temple')],
   6:[E('05.00','Fajr prayer','Masjid al-Haram','temple'),E('10.00','Rest and personal worship','Free time','bed'),E('19.30','Group dinner','Hotel','food')],
   7:[E('08.00','Visit Mount Thawr and Mount Rahmah','With the guide','pin'),E('13.00','Personal worship','Free time','temple'),E('16.00','Souvenir shopping','Free time','bag')],
   8:[E('08.00','Farewell tawaf','Masjid al-Haram','temple'),E('10.00','Hotel check-out','Meet in the lobby','bed'),E('21.00','Leave for Jeddah Airport','Group bus','route')],
   9:[E('02.00','Fly home to Jakarta','Direct flight','plane'),E('15.00','Arrive in Jakarta','Soekarno-Hatta Airport','plane')]}}
});
const tpls=()=>S.tpls||(S.tpls=SEED_TPLS());
const cloneDays=(days,n)=>Object.fromEntries(Object.entries(days).filter(([d])=>+d<=n).map(([d,l])=>[d,l.map(e=>{const {bell,demo,...r}=e;return {...r};})]));
const tplN=x=>x.n||Math.max(1,...Object.keys(x.days).map(Number));
const tplEv=x=>Object.values(x.days).reduce((a,l)=>a+l.length,0);
const tplCode=t=>t.id==='jpkr'?'JPKR7H':('T'+String(t.id).replace(/\D/g,'').slice(-5)).toUpperCase();
const tplUrl=x=>'netra.app/tpl/'+x.code;
/* ambil snapshot template dari trip */
function tplFromTrip(t){const x={code:tplCode(t),name:t.name,countries:[...t.countries],cover:t.cover,by:PEOPLE[t.host].n,byRole:'Creator',n:nDays(t),days:cloneDays(t.days,nDays(t))};tpls()[x.code]=x;return x;}
const isoOf=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const addDays=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return isoOf(d);};

/* halaman template (yang dibuka penerima link) */
V.tpl=r=>{const x=tpls()[r.id];const n=tplN(x);
 return page(hdr('Itinerary template'),`
 <div class="trip-hero cv${x.cover}"><div class="row">${flags(x.countries,28)}<span class="grow"></span><span class="pill lime">${x.byRole}</span></div>
  <div class="t-title2">${esc(x.name)}</div><div class="t-foot" style="opacity:.9">${n} days · ${tplEv(x)} activities · from ${esc(x.by)}</div></div>
 <div class="card stack"><div class="t-head">What you get</div>
  ${[['cal','A full day-by-day itinerary','Activities and times already set'],['pin','Meeting points and notes','Still editable to suit you'],['users','Your own squad','Members and locations aren’t copied']].map(y=>`<div class="row">${ib(y[0],1)}<span class="grow"><span class="t-sub b" style="display:block">${y[1]}</span><span class="t-cap c2">${y[2]}</span></span></div>`).join('')}</div>
 <div class="t-cap c2" style="text-align:center">Dates aren’t copied. You pick the departure date and each day follows. Check anything tied to a weekday, such as Friday prayer.</div>
 ${Array.from({length:n},(_,i)=>{const l=x.days[i+1]||[];return l.length?`<div class="caps">Day ${i+1}</div><div class="list">${l.map(e=>`<div class="ev"><time>${e.t}</time>${ib(e.i,1)}<span class="grow"><span class="t-sub b" style="display:block">${esc(e.n)}</span><span class="t-cap c2 clip">${esc(e.note||e.s||'')}</span></span></div>`).join('')}</div>`:'';}).join('')}`,
 bp(ic(P.copy,'#fff',20)+'Use this itinerary',`data-act="tplUse" data-id="${x.code}"`));};

/* sheet bagikan template (dari halaman trip) */
SH.tplshare=()=>{const t=T(),x=tplFromTrip(t);const n=tplN(x);
 return {title:'Share as template',sub:'Others can use this itinerary without starting from scratch.',body:`<div class="stack">
  <div class="card row">${ib('cal')}<span class="grow"><span class="t-sub b" style="display:block">${esc(x.name)}</span><span class="t-cap c2">${n} days · ${tplEv(x)} activities</span></span></div>
  <div class="oid"><span class="t-sub b">${tplUrl(x)}</span><button class="copy" data-act="tplCopy" data-id="${x.code}">${ic(P.copy,'#0089d0',14)}Copy</button></div>
  <div class="row" style="gap:8px"><button class="es-btn es-lime" data-act="tplWa" data-id="${x.code}">${ic(P.chat,'#0a1a3c',18)}WhatsApp</button><button class="es-btn es-soft" data-act="tplUse" data-id="${x.code}" data-own="1">${ic(P.copy,'#0072b1',18)}Duplicate trip</button></div>
  <div class="t-cap c2"><b>Copied:</b> days, activities, times and notes.<br><b>Not copied:</b> squad members, live location, check-ins and reminders.</div></div>`};};
SH.tplwa=p=>{const x=tpls()[p.id];return {title:'WhatsApp message',sub:'Preview of the message',body:`<div class="stack"><div class="chatbubble">Use the itinerary <b>${esc(x.name)}</b> on NETRA TripSync, no planning from scratch.<br><span class="cp b">${tplUrl(x)}</span></div>
 ${bp('Send','data-act="closeToast" data-msg="Template link sent (demo)."')}${bs('View as recipient','data-act="tplOpen" data-id="'+x.code+'"')}</div>`};};

const TPLA={
 tplCopy(d){navigator.clipboard?.writeText(tplUrl(tpls()[d.id])).catch(()=>{});toast('Template link copied.');},
 tplWa(d){openSheet('tplwa',{id:d.id});},
 tplOpen(d){closeSheet();push('tpl',{id:d.id});},
 /* pakai template: isi form trip baru, tanggal bergeser otomatis */
 tplUse(d){const x=tpls()[d.id];const n=tplN(x);
  S.form={name:d.own?x.name+' (copy)':x.name,countries:[...x.countries],start:'',end:'',cover:x.cover,tpl:x.code,tn:n};S.squadAgain=false;closeSheet();push('create');}
};

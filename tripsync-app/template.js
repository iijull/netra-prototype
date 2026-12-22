/* ================= TEMPLATE ITINERARY: bagikan trip sebagai template, pakai lagi tanpa susun dari awal ================= */
/* Yang ikut tersalin: hari, kegiatan, jam, catatan, titik kumpul. Tidak ikut: anggota, lokasi live, check-in, pengingat. */
const E=(t,n,s,i,extra={})=>({t,n,s,i,...extra});
const SEED_TPLS=()=>({
 UMRAH9:{code:'UMRAH9',name:'Umrah 9 Hari · Reguler',countries:['sa'],cover:2,by:'Nusantara Umrah Tour',byRole:'Penyelenggara',sample:true,
  days:{
   1:[E('19.00','Kumpul di Bandara Soekarno-Hatta','Check-in rombongan dan pembagian perlengkapan','plane'),E('22.30','Terbang menuju Madinah','Penerbangan langsung','plane')],
   2:[E('06.00','Tiba di Madinah','Bandara Prince Mohammad bin Abdulaziz','plane'),E('09.00','Check-in hotel','Dekat Masjid Nabawi','bed'),E('12.30','Salat Zuhur berjamaah','Masjid Nabawi','temple'),E('19.30','Makan malam rombongan','Hotel','food')],
   3:[E('05.00','Salat Subuh dan ziarah Raudhah','Masjid Nabawi','temple'),E('09.00','Ziarah Masjid Quba','Bersama pembimbing','temple'),E('11.00','Ziarah Jabal Uhud','Bersama pembimbing','pin'),E('19.00','Taklimat dari tour leader','Persiapan perjalanan ke Makkah','star')],
   4:[E('08.00','Kebun kurma dan oleh-oleh','Belanja bersama rombongan','bag'),E('13.00','Ibadah mandiri','Waktu bebas','temple')],
   5:[E('08.00','Mandi sunah dan berihram','Miqat Bir Ali','temple'),E('09.30','Perjalanan ke Makkah','Bus rombongan','route'),E('15.00','Check-in hotel di Makkah','Dekat Masjidil Haram','bed'),E('20.00','Umrah: tawaf, sai, tahalul','Dipandu pembimbing','temple')],
   6:[E('05.00','Salat Subuh','Masjidil Haram','temple'),E('10.00','Istirahat dan ibadah mandiri','Waktu bebas','bed'),E('19.30','Makan malam rombongan','Hotel','food')],
   7:[E('08.00','Ziarah Jabal Tsur dan Jabal Rahmah','Bersama pembimbing','pin'),E('13.00','Ibadah mandiri','Waktu bebas','temple'),E('16.00','Belanja oleh-oleh','Waktu bebas','bag')],
   8:[E('08.00','Tawaf wada','Masjidil Haram','temple'),E('10.00','Check-out hotel','Kumpul di lobi','bed'),E('21.00','Berangkat ke Bandara Jeddah','Bus rombongan','route')],
   9:[E('02.00','Terbang pulang ke Jakarta','Penerbangan langsung','plane'),E('15.00','Tiba di Jakarta','Bandara Soekarno-Hatta','plane')]}}
});
const tpls=()=>S.tpls||(S.tpls=SEED_TPLS());
const cloneDays=(days,n)=>Object.fromEntries(Object.entries(days).filter(([d])=>+d<=n).map(([d,l])=>[d,l.map(e=>{const {bell,demo,...r}=e;return {...r};})]));
const tplN=x=>x.n||Math.max(1,...Object.keys(x.days).map(Number));
const tplEv=x=>Object.values(x.days).reduce((a,l)=>a+l.length,0);
const tplCode=t=>t.id==='jpkr'?'JPKR7H':('T'+String(t.id).replace(/\D/g,'').slice(-5)).toUpperCase();
const tplUrl=x=>'netra.app/tpl/'+x.code;
/* ambil snapshot template dari trip */
function tplFromTrip(t){const x={code:tplCode(t),name:t.name,countries:[...t.countries],cover:t.cover,by:PEOPLE[t.host].n,byRole:'Pembuat',n:nDays(t),days:cloneDays(t.days,nDays(t))};tpls()[x.code]=x;return x;}
const isoOf=d=>[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');
const addDays=(s,n)=>{const d=dt(s);d.setDate(d.getDate()+n);return isoOf(d);};

/* halaman template (yang dibuka penerima link) */
V.tpl=r=>{const x=tpls()[r.id];const n=tplN(x);
 return page(hdr('Template itinerary'),`
 <div class="trip-hero cv${x.cover}"><div class="row">${flags(x.countries,28)}<span class="grow"></span><span class="pill lime">${x.byRole}</span></div>
  <div class="t-title2">${esc(x.name)}</div><div class="t-foot" style="opacity:.9">${n} hari · ${tplEv(x)} kegiatan · dari ${esc(x.by)}</div></div>
 <div class="card stack"><div class="t-head">Yang kamu dapat</div>
  ${[['cal','Itinerary lengkap per hari','Kegiatan dan jam sudah tersusun'],['pin','Titik kumpul dan catatan','Tetap bisa kamu ubah sesuai kebutuhan'],['users','Squad tetap milikmu','Anggota dan lokasi tidak ikut tersalin']].map(y=>`<div class="row">${ib(y[0],1)}<span class="grow"><span class="t-sub b" style="display:block">${y[1]}</span><span class="t-cap c2">${y[2]}</span></span></div>`).join('')}</div>
 <div class="t-cap c2" style="text-align:center">Tanggal tidak ikut. Kamu memilih sendiri tanggal berangkat, lalu tiap hari menyesuaikan. Cek lagi jadwal yang bergantung hari, misalnya salat Jumat.</div>
 ${x.sample?dnote('Isi itinerary ini contoh. Jadwal asli ditentukan penyelenggara.'):''}
 ${Array.from({length:n},(_,i)=>{const l=x.days[i+1]||[];return l.length?`<div class="caps">Hari ${i+1}</div><div class="list">${l.map(e=>`<div class="ev"><time>${e.t}</time>${ib(e.i,1)}<span class="grow"><span class="t-sub b" style="display:block">${esc(e.n)}</span><span class="t-cap c2 clip">${esc(e.note||e.s||'')}</span></span></div>`).join('')}</div>`:'';}).join('')}`,
 bp(ic(P.copy,'#fff',20)+'Pakai itinerary ini',`data-act="tplUse" data-id="${x.code}"`));};

/* sheet bagikan template (dari halaman trip) */
SH.tplshare=()=>{const t=T(),x=tplFromTrip(t);const n=tplN(x);
 return {title:'Bagikan sebagai template',sub:'Orang lain bisa memakai itinerary ini tanpa menyusun dari awal.',body:`<div class="stack">
  <div class="card row">${ib('cal')}<span class="grow"><span class="t-sub b" style="display:block">${esc(x.name)}</span><span class="t-cap c2">${n} hari · ${tplEv(x)} kegiatan</span></span></div>
  <div class="oid"><span class="t-sub b">${tplUrl(x)}</span><button class="copy" data-act="tplCopy" data-id="${x.code}">${ic(P.copy,'#0089d0',14)}Salin</button></div>
  <div class="row" style="gap:8px"><button class="es-btn es-lime" data-act="tplWa" data-id="${x.code}">${ic(P.chat,'#0a1a3c',18)}WhatsApp</button><button class="es-btn es-soft" data-act="tplUse" data-id="${x.code}" data-own="1">${ic(P.copy,'#0072b1',18)}Duplikat trip</button></div>
  <div class="t-cap c2"><b>Ikut tersalin:</b> hari, kegiatan, jam, dan catatan.<br><b>Tidak ikut:</b> anggota squad, lokasi live, check-in, dan pengingat.</div></div>`};};
SH.tplwa=p=>{const x=tpls()[p.id];return {title:'Pesan WhatsApp',sub:'Pratinjau pesan yang dikirim',body:`<div class="stack"><div class="chatbubble">Pakai itinerary <b>${esc(x.name)}</b> di NETRA TripSync, tanpa susun dari awal.<br><span class="cp b">${tplUrl(x)}</span></div>
 ${bp('Kirim','data-act="closeToast" data-msg="Link template dikirim (simulasi)."')}${bs('Lihat sebagai penerima','data-act="tplOpen" data-id="'+x.code+'"')}</div>`};};

const TPLA={
 tplCopy(d){navigator.clipboard?.writeText(tplUrl(tpls()[d.id])).catch(()=>{});toast('Link template disalin.');},
 tplWa(d){openSheet('tplwa',{id:d.id});},
 tplOpen(d){closeSheet();push('tpl',{id:d.id});},
 /* pakai template: isi form trip baru, tanggal bergeser otomatis */
 tplUse(d){const x=tpls()[d.id];const n=tplN(x);
  S.form={name:d.own?x.name+' (salinan)':x.name,countries:[...x.countries],start:'',end:'',cover:x.cover,tpl:x.code,tn:n};S.squadAgain=false;closeSheet();push('create');}
};

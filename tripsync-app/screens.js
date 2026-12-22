/* ================= HELPERS ================= */
const $=s=>document.querySelector(s);
const cur=()=>S.stack[S.stack.length-1];
const T=()=>S.trips[S.tid];
const isHost=()=>T().host===S.me;
const canPlan=()=>isHost()||T().co.includes(S.me);
const joined=t=>t.members.filter(k=>!t.pending.includes(k));
const nm=k=>PEOPLE[k].n+(k===S.me?' (kamu)':'');
const av=(k,lg)=>`<span class="av ${lg?'lg':''}" style="background:${PEOPLE[k].c}">${k}</span>`;
const avs=ks=>`<span class="avs">${ks.map(k=>av(k)).join('')}</span>`;
const flags=(arr,s=22)=>`<span class="flags">${arr.map(c=>`<img src="${FLAG(c)}" alt="${CN[c]||c}" style="width:${s}px;height:${s}px">`).join('')}</span>`;
const dt=s=>new Date(s+'T00:00:00');
const nDays=t=>Math.max(1,Math.round((dt(t.end)-dt(t.start))/864e5)+1);
const range=t=>{const a=dt(t.start),b=dt(t.end);return a.getMonth()===b.getMonth()?`${a.getDate()}–${b.getDate()} ${MON[b.getMonth()]} ${b.getFullYear()}`:`${a.getDate()} ${MON[a.getMonth()]} – ${b.getDate()} ${MON[b.getMonth()]} ${b.getFullYear()}`;};
const dayDate=(t,i)=>{const d=dt(t.start);d.setDate(d.getDate()+i-1);return d;};
const readyN=t=>t.members.filter(k=>t.esim[k]==='ok').length;

const hdr=(title,right='')=>`<div class="status-pad"></div><div class="hdr"><button class="back" data-act="back" aria-label="Kembali">${ic(P.back,'#fff',22,2.4)}</button><div class="title">${title}</div>${right}</div>`;
const page=(head,body,bottom='')=>`${head}<div class="scroll"><div class="pad stack">${body}</div><div style="height:16px"></div></div>${bottom?`<div class="bottombar">${bottom}</div>`:''}`;
const bp=(label,attrs,dis)=>`<button class="btn btn-p" ${attrs} ${dis?'disabled':''}>${label}</button>`;
const bs=(label,attrs)=>`<button class="btn btn-s" ${attrs}>${label}</button>`;
const note=(t,icon=P.info)=>`<div class="banner">${ic(icon,'#0089d0',18)}<span>${t}</span></div>`;
const dnote=t=>`<div class="data-note">PERLU DATA · ${t}</div>`;
const ib=(icon,sm,c='#0089d0')=>`<span class="ibub ${sm?'sm':''}">${ic(P[icon],c,sm?18:20)}</span>`;
const li=(icon,t,s,attrs,right)=>`<button class="li" ${attrs}>${ib(icon)}<span class="grow"><span class="t-sub b" style="display:block">${t}</span><span class="t-cap c2">${s}</span></span>${right??ic(P.chev,'#8a92a6',18)}</button>`;
const sw=(on,key)=>`<button class="sw ${on?'on':''}" data-act="toggle" data-k="${key}" aria-pressed="${on}" aria-label="Ubah"></button>`;
const empty=(icon,t,s,btn='')=>`<div class="es-empty">${ib(icon)}<div class="t-head">${t}</div><div class="t-sub c2">${s}</div>${btn}</div>`;
const field=(label,bind,val,attrs='')=>`<div class="field"><label>${label}</label><input class="input" data-bind="${bind}" value="${String(val).replace(/"/g,'&quot;')}" ${attrs}></div>`;
const esc=s=>String(s).replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]));

const planCard=(id,act,cta)=>{const p=PLANS[id];return `<div class="pkg" data-act="${act}" data-id="${id}">
 <div class="row">${flags(p.flags)}<span class="t-foot b c2 grow">${p.name}</span></div>
 <div class="main"><span class="quota">${p.quota}</span><span class="days">${p.days} hari</span><span class="price">${idr(p.price)}</span></div>
 <div class="chips"><span class="chip">${ic(P.zap,'#5b6478',13)}5G</span><span class="chip">${ic(P.globe,'#5b6478',13)}${p.cov}</span><span class="chip">${ic(P.signal,'#5b6478',13)}2 operator</span></div>
 <div class="divider"></div><div class="foot"><span class="link t-foot">${cta} ${ic(P.chev,'#0089d0',14)}</span></div></div>`;};

/* ================= SCREENS ================= */
const V={};

V.home=()=>{const mine=S.order.map(i=>S.trips[i]).filter(Boolean)[0];return `<div class="scroll">
 <div class="hero hero-home hero-plain" style="height:calc(250px + var(--sat))">
  <div class="hero-home-bg"></div><div style="position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(0,45,100,.65),rgba(0,45,100,.15) 70%)"></div>
  <div class="sat"></div>
  <div class="row" style="padding:8px 16px 0"><button class="circle-btn" data-act="toast" data-msg="Kembali ke menu NETRA (di luar prototype ini).">${ic(P.back,'#fff',20,2.4)}</button><span class="t-body b grow">eSIM Travel</span><button class="circle-btn" data-act="toast" data-msg="Riwayat eSIM ada di prototype eSIM Travel.">${ic(P.receipt,'#fff',18)}</button></div>
  <div style="position:relative;z-index:2;padding:14px 16px 0;text-shadow:0 2px 10px rgba(0,30,80,.6)"><div class="t-title1" style="font-weight:900">Mau ke mana?</div><div class="t-sub b">190+ negara. Siap dalam 1 menit.</div></div>
 </div>
 <div class="pad stack">
  <div class="ts-banner" data-act="go" data-to="trips">
   <div class="row"><span class="ts-ic">${ic(P.route,'#0a1a3c',22)}</span><span class="grow"><span class="t-head" style="display:block">TripSync</span><span class="t-cap" style="opacity:.8">Rencanakan trip bersama squad</span></span><span class="pill lime">Baru</span></div>
   ${mine?`<div class="row" style="padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.12)">${flags(mine.countries)}<span class="grow"><span class="t-sub b" style="display:block">${esc(mine.name)}</span><span class="t-cap" style="opacity:.8">${range(viewOf(mine))}</span></span>${ic(P.chev,'#fff',18)}</div>`:`<div class="t-foot" style="opacity:.85">Itinerary bersama, posisi teman di peta, dan momen perjalanan dalam satu tempat.</div>`}
   <div class="row">${avs(['R','D','B','S'])}<span class="grow"></span><button class="mini lime" data-act="newTrip">${ic(P.plus,'#0a1a3c',16,2.6)}Buat trip</button></div>
  </div>
  <div class="t-head">Destinasi populer</div>
  <div class="tiles">${['jp','sg','tw','my'].map(c=>`<button class="tile" data-act="toast" data-msg="Daftar paket ${CN[c]} ada di prototype eSIM Travel."><img src="${FLAG(c)}" alt=""><span class="t-cap b">${CN[c]}</span></button>`).join('')}</div>
  <div class="t-head">Paket populer</div>
  ${['jk5','a10','a20'].map(i=>planCard(i,'buyFrom','Lihat detail')).join('')}
 </div></div>`;};

V.trips=()=>{const list=S.order.map(i=>S.trips[i]).filter(Boolean);return page(hdr('TripSync'),`
 <div class="caps">Trip berjalan &amp; akan datang</div>
 ${list.length?list.map(t=>`<div class="trip-hero cv${t.cover}" data-act="openTrip" data-id="${t.id}"><div class="row">${flags(t.countries,28)}<span class="grow"></span><span class="pill">${t.id==='jpkr'?'12 hari lagi':'Akan datang'}</span></div>
   <div class="t-title2">${esc(t.name)}</div><div class="t-foot" style="opacity:.9">${range(viewOf(t))} · ${t.countries.length} negara</div>
   <div class="row">${avs(joined(t))}<span class="grow"></span><span class="t-cap b">${t.host===S.me?'Kamu host':'Host: '+PEOPLE[t.host].n}</span></div>
   <div class="row t-cap b" style="gap:6px;padding:8px 12px;border-radius:12px;background:rgba(255,255,255,.14)">${ic(P.check,'#a4ea6b',15,3)}${readyN(t)} dari ${t.members.length} anggota sudah siap eSIM</div></div>`).join('')
  :`<div class="card">${empty('route','Belum ada trip','Buat trip pertamamu, lalu ajak squad lewat link.')}</div>`}
 ${S.invite==='open'?`<div class="caps">Undangan</div><div class="card stack"><div class="row">${flags(['th'],32)}<span class="grow"><span class="t-body b" style="display:block">Liburan Bangkok</span><span class="t-cap c2">Dari Yoga · 14–18 Jan 2027 · 3 anggota</span></span></div>
   <div class="row" style="gap:8px"><button class="es-btn es-soft" data-act="invite" data-v="no">Tolak</button><button class="es-btn es-pri" data-act="invite" data-v="yes">Gabung</button></div></div>`:''}
 <button class="card row" style="text-align:left" data-act="go" data-to="tpl" data-id="UMRAH9">${ib('copy')}<span class="grow"><span class="t-body b" style="display:block">Punya link template?</span><span class="t-cap c2">Pakai itinerary dari penyelenggara atau teman. Contoh: Umrah 9 Hari.</span></span>${ic(P.chev,'#8a92a6',18)}</button>
 <div class="caps">Selesai</div>
 <button class="card row" style="text-align:left" data-act="go" data-to="recap" data-id="sg">${flags(['sg'],32)}<span class="grow"><span class="t-body b" style="display:block">Weekend Singapura</span><span class="t-cap c2">7–9 Nov 2026 · 4 anggota · 86 foto</span></span><span class="link t-foot">Lihat recap</span></button>`,
 bp(ic(P.plus,'#fff',20,2.6)+'Buat trip baru','data-act="newTrip"'));};

V.create=()=>{const f=S.form;const tp=f.tpl&&tpls()[f.tpl];return page(hdr(tp?'Trip dari template':'Buat trip'),`
 ${tp?note('Itinerary <b>'+esc(tp.name)+'</b> ('+f.tn+' hari, '+tplEv(tp)+' kegiatan) ikut tersalin. Tanggal tidak ikut. Pilih tanggal berangkat, tanggal pulang mengikuti durasi.',P.copy):''}
 <div class="t-sub c2">Beri nama trip, pilih negara tujuan, dan tanggalnya. Kamu otomatis menjadi host.</div>
 ${field('Nama trip','form.name',f.name,'maxlength="40"')}
 <div class="field"><label>Negara tujuan</label><div class="row" style="flex-wrap:wrap;gap:8px">${[...POPULER,...f.countries.filter(c=>!POPULER.includes(c))].map(c=>`<button class="selchip ${f.countries.includes(c)?'on':''}" data-act="country" data-v="${c}">${flags([c],18)}${CN[c]}</button>`).join('')}<button class="selchip" style="border-style:dashed;color:var(--link-strong)" data-act="openCountries">${ic(P.search,'#0072b1',16)}Cari negara lain</button></div></div>
 ${dateField()}
 <div class="field"><label>Warna sampul</label><div class="row" style="gap:10px">${[0,1,2,3,4].map(i=>`<button class="swatch cv${i} ${f.cover===i?'on':''}" data-act="cover" data-v="${i}" aria-label="Sampul ${i+1}">${f.cover===i?ic(P.check,'#fff',18,3):''}</button>`).join('')}</div></div>
 ${note('Sebagai host, kamu dapat menyusun itinerary, mengundang, dan mengatur anggota. Anggota dapat mengusulkan tempat.')}`,
 bp('Buat trip &amp; undang squad','data-act="createTrip" id="createBtn"',!createOk()));};
function countryRow(c){const on=S.form.countries.includes(c);return `<button class="li" data-act="country" data-v="${c}" aria-pressed="${on}">${flags([c],28)}<span class="grow t-sub b">${CN[c]}</span><span class="check ${on?'on':''}">${ic(P.check,'#fff',14,3)}</span></button>`;}
function countryResults(){const q=S.cq.trim().toLowerCase();const all=Object.keys(CN).sort((a,b)=>CN[a].localeCompare(CN[b],'id'));
 if(!q)return `<div class="caps">Contoh sering dipilih</div><div class="list">${POPULER.map(countryRow).join('')}</div><div class="caps">Semua negara</div><div class="list">${all.map(countryRow).join('')}</div>`;
 const hit=all.filter(c=>cKey(c).includes(q)).sort((a,b)=>CN[b].toLowerCase().startsWith(q)-CN[a].toLowerCase().startsWith(q));
 return hit.length?`<div class="list">${hit.map(countryRow).join('')}</div>`:`<div class="card">${empty('search','Negara tidak ditemukan','Coba tulis nama negaranya, bukan nama kota.')}</div>`;}
V.countries=()=>{const n=S.form.countries.length;return page(hdr('Pilih negara tujuan'),`
 <label class="es-search">${ic(P.search,'#8a92a6',18)}<input data-bind="cq" value="${esc(S.cq).replace(/"/g,'&quot;')}" placeholder="Cari negara" aria-label="Cari negara" autocomplete="off" enterkeyhint="search"></label>
 ${n?`<div class="row" style="flex-wrap:wrap;gap:8px">${S.form.countries.map(c=>`<button class="selchip on" data-act="country" data-v="${c}" aria-label="Hapus ${CN[c]}">${flags([c],18)}${CN[c]} ✕</button>`).join('')}</div>`:''}
 <div id="ctyRes" class="stack">${countryResults()}</div>`,
 bp(n?`Selesai · ${n} negara`:'Selesai','data-act="back"'));};
const createOk=()=>S.form.name.trim()&&S.form.countries.length&&S.form.start&&S.form.end&&S.form.end>=S.form.start;

V.invitePage=()=>{const t=T();return page(hdr('Undang squad'),`
 <div class="trip-hero cv${t.cover}"><div class="row">${flags(t.countries,28)}<span class="grow"></span><span class="pill">Kamu host</span></div><div class="t-title2">${esc(t.name)}</div><div class="t-foot">${range(t)}</div></div>
 <div class="card stack"><div class="t-head">Bagikan link undangan</div>
  <div class="oid"><span class="t-sub b">netra.app/t/JPKR7H2Q</span><button class="copy" data-act="copyLink">${ic(P.copy,'#0089d0',14)}Salin</button></div>
  <div class="row" style="gap:8px"><button class="es-btn es-lime" data-act="sheet" data-s="wa">${ic(P.chat,'#0a1a3c',18)}WhatsApp</button><button class="es-btn es-soft" data-act="sheet" data-s="qr">${ic(P.qr,'#0072b1',18)}Kode QR</button></div>
  <div class="t-cap c2">Teman yang belum punya aplikasi NETRA akan diarahkan untuk mengunduhnya terlebih dahulu.</div></div>
 <div class="caps">Status undangan · ${joined(t).length}/${t.members.length} bergabung</div>
 <div class="list">${t.members.filter(k=>k!==t.host).map(k=>{const wait=t.pending.includes(k);return `<div class="li">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${PEOPLE[k].n}</span><span class="t-cap ${wait?'c2':'cok'}">${wait?'Belum membuka link':'Bergabung'}</span></span>${wait?`<button class="link t-foot" data-act="toast" data-msg="Link dikirim ulang ke ${PEOPLE[k].n}.">Kirim ulang</button>`:ic(P.check,'#0e8a45',18,3)}</div>`;}).join('')||`<div class="li"><span class="t-sub c2">Belum ada yang diundang. Bagikan link di atas.</span></div>`}</div>`,
 bp('Lanjut ke trip','data-act="toTrip"'));};

V.web=()=>`<div class="scroll">
 <div class="web"><div class="sat"></div><div class="urlbar">${ic(P.lock,'#fff',13)}netra.app/t/JPKR7H2Q</div>
  <div style="margin-top:26px;display:flex;justify-content:center">${av('R',1)}</div>
  <div class="t-sub" style="margin-top:10px;opacity:.85">Raka mengajak kamu ikut</div><div class="t-title1">Trip Jepang–Korea</div>
  <div class="row" style="justify-content:center;margin-top:8px">${flags(['jp','kr'])}<span class="t-foot">20–27 Des 2026</span></div></div>
 <div class="pad stack" style="margin-top:-34px">
  <div class="card row">${avs(['R','D','B','S'])}<span class="grow"></span><span class="t-foot c2">4 orang sudah bergabung</span></div>
  <div class="card stack"><div class="t-head">Di TripSync kamu bisa</div>
   ${[['cal','Itinerary bersama','Jadwal per hari dan pengingat sebelum berangkat'],['pin','Peta squad','Lihat posisi teman dan titik kumpul'],['camera','Momen','Bagikan foto ke squad dan media sosial']].map(x=>`<div class="row">${ib(x[0],1)}<span class="grow"><span class="t-sub b" style="display:block">${x[1]}</span><span class="t-cap c2">${x[2]}</span></span></div>`).join('')}</div>
  <div class="t-cap c2" style="text-align:center">Setelah aplikasi NETRA terpasang, buka link ini lagi. Kamu akan langsung masuk ke trip.</div>
 </div></div>
 <div class="bottombar">${bp(ic(P.download,'#fff',20)+'Unduh aplikasi NETRA','data-act="go" data-to="who"')}${bs('Sudah punya? Buka di aplikasi','data-act="go" data-to="join"')}</div>`;

V.who=()=>page(hdr('Kenalan dulu'),`
 <div class="t-sub c2">Supaya squad tahu siapa yang bergabung.</div>
 ${field('Nama panggilan','who.name',S.who.name,'maxlength="20"')}
 ${field('Nomor HP','who.phone',S.who.phone,'inputmode="tel" maxlength="20"')}
 ${note('Nomor HP hanya terlihat oleh anggota trip ini, untuk saling menelepon jika ada yang nyasar.')}`,
 bp('Lanjut','data-act="go" data-to="join" id="whoBtn"',!whoOk()));
const whoOk=()=>S.who.name.trim()&&S.who.phone.replace(/\D/g,'').length>=9;

V.join=()=>{const t=S.trips.jpkr;const has=t.esim.Y!=='none';return page(hdr('Gabung trip'),`
 <div class="card row">${flags(['jp','kr'],26)}<span class="grow"><span class="t-sub b" style="display:block">Trip Jepang–Korea</span><span class="t-cap c2">Host: Raka · 20–27 Des 2026</span></span>${avs(['R','D','B','S'])}</div>
 <div class="t-head">Bagaimana kamu ingin berbagi lokasi?</div>
 ${[['live','target','Live','Posisimu diperbarui otomatis selama tanggal trip (20–27 Des).'],['checkin','flag','Check-in','Posisimu dibagikan hanya saat kamu menekan tombol Check-in.'],['off','eyeOff','Tidak sekarang','Kamu tetap bisa melihat itinerary dan momen. Bisa diubah nanti.']].map(o=>`<button class="opt ${S.pick===o[0]?'on':''}" data-act="pickShare" data-v="${o[0]}">${ib(o[1],1)}<span class="grow"><span class="t-sub b" style="display:block">${o[2]}</span><span class="t-cap c2">${o[3]}</span></span><span class="radio ${S.pick===o[0]?'on':''}"></span></button>`).join('')}
 ${note('Lokasi hanya terlihat oleh anggota trip ini dan hanya selama tanggal trip. Kamu bisa menjeda kapan saja.',P.shield)}
 <div class="card stack" style="gap:8px"><div class="t-head">Kesiapan eSIM kamu</div>
  <div class="row" style="gap:8px">${ic(P.check,'#0e8a45',18,3)}<span class="t-sub">HP kamu mendukung eSIM</span></div>
  <div class="row" style="gap:8px">${ic(has?P.check:P.sim,has?'#0e8a45':'#b25e00',18,has?3:2.2)}<span class="t-sub grow">${has?'eSIM sudah dibeli, cek email untuk memasang':'Belum ada eSIM untuk Jepang &amp; Korea'}</span>${has?'':`<button class="link t-foot" data-act="buyStart" data-for="self">Lihat paket</button>`}</div></div>`,
 bp('Gabung trip','data-act="doJoin"',!S.pick));};

/* ---------- Trip (5 tab) ---------- */
V.trip=()=>{const t=T();const body={plan:tabPlan,explore:tabExplore,map:tabMap,moment:tabMoment,squad:tabSquad}[S.tab](t);
 return page(hdr(esc(t.name),`<button class="back" data-act="sheet" data-s="tplshare" aria-label="Bagikan sebagai template">${ic(P.share,'#fff',19)}</button><button class="back" data-act="go" data-to="ready" aria-label="Kesiapan eSIM">${ic(P.sim,'#fff',20)}</button>`),
 `${S.tab==='plan'?`<div class="trip-hero cv${t.cover}" data-act="go" data-to="ready"><div class="row">${flags(t.countries,28)}<span class="grow"></span><span class="pill lime">${t.id==='jpkr'?'12 hari lagi':'Akan datang'}</span></div><div class="row" style="align-items:baseline;gap:8px"><span class="t-title2">${range(viewOf(t))}</span><span class="t-cap">· ${visDays(t).length} hari</span></div><div class="row">${avs(joined(t))}<span class="grow"></span><span class="t-cap b">${readyN(t)}/${t.members.length} siap eSIM</span></div><div class="es-bar dark"><i style="width:${readyN(t)/t.members.length*100}%"></i></div></div>`:''}
 <div class="tabs">${[['plan','Rencana'],['explore','Jelajah'],['map','Peta'],['moment','Momen'],['squad','Squad']].map(x=>`<button class="${S.tab===x[0]?'on':''}" data-act="tab" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>
 ${body.html}`,body.bar||'');};

function tabPlan(t){const vis=visDays(t);const n=nDays(t);if(!vis.includes(S.day))S.day=vis[0];const ev=t.days[S.day]||[],next=t.id==='jpkr'?kumpul(t):null;
 const upd=(t.updates||[]).map((u,i)=>({...u,k:t.id+'u'+i})).filter(u=>u.by!==S.me&&(!u.to||u.to.includes(S.me))&&!(S.seen||{})[u.k]).slice(-1)[0];
 const tap=(e,i)=>canPlan()?`data-act="editEv" data-i="${i}"`:e.pl?`data-act="go" data-to="place" data-id="${e.pl}"`:'';
 return {html:`
 ${upd?`<div class="banner">${ic(P.bell,'#0089d0',18)}<span><b>${PEOPLE[upd.by].n}</b> ${upd.text}.</span><button class="link t-foot" data-act="ackUpdate" data-k="${upd.k}">Oke</button></div>`:''}
 <div class="hscroll days">${vis.map(day=>{const d=dayDate(t,day),lim=canPlan()&&t.only&&t.only[day];return `<button class="${S.day===day?'on':''}" data-act="day" data-v="${day}">Hari ${day}<small>${DAYNAME[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}</small>${lim?`<em title="Hanya anggota terpilih">${t.only[day].length}</em>`:''}</button>`;}).join('')}${canPlan()&&n<30?`<button class="addday" data-act="addDay" aria-label="Tambah hari">+<small>Hari</small></button>`:''}</div>
 ${canPlan()&&t.members.length>1&&((t.n0&&S.day>t.n0)||(t.only&&t.only[S.day]))?`<button class="card row" style="text-align:left" data-act="who">${ib('users',1)}<span class="grow"><span class="t-sub b" style="display:block">Peserta Hari ${S.day}</span><span class="t-cap c2">${whoNames(t,t.only&&t.only[S.day]?t.only[S.day]:t.members)}</span></span><span class="link t-foot">Ubah</span></button>`:''}
 ${canPlan()?`<div style="text-align:right;margin-top:-6px"><button class="link t-foot" data-act="editDates">Ubah tanggal trip</button></div>`:''}
 ${ev.length?`<div class="list">${ev.map((e,i)=>`<div class="ev" ${tap(e,i)}><time>${e.t}</time>${ib(e.i,1)}<span class="grow"><span class="t-sub b" style="display:block">${esc(e.n)}</span><span class="t-cap c2 clip">${esc(e.note||e.s)}</span>${e.spot&&e.spot!==e.s?`<span class="t-cap clip cp b">Ketemu di ${esc(e.spot)}</span>`:''}${next&&next.e===e?`<span class="flagtag">${ic(P.flag,'#2f6b17',11,2.6)}Tujuan berikutnya</span>`:''}</span><button class="rowbtn" data-act="bell" data-i="${i}" aria-label="Pengingat">${ic(P.bell,e.bell?'#0089d0':'#c5cddb',18)}</button></div>`).join('')}</div>
  <div class="t-cap c3" style="text-align:center">Jam dalam ${zona(t,S.day)}.${canPlan()?' Ketuk kegiatan untuk mengubah.':''}</div>`
  :`<div class="card">${empty('cal','Belum ada kegiatan di Hari '+S.day,canPlan()?'Tambahkan beberapa tempat sekaligus, atau cari ide di tab Jelajah.':'Usulkan tempat, lalu host yang memasukkannya ke itinerary.')}</div>`}
 ${t.props.length?`<button class="card row" style="text-align:left" data-act="go" data-to="props">${ib('star',1)}<span class="grow"><span class="t-sub b" style="display:block">${t.props.length} usulan tempat menunggu</span><span class="t-cap c2">Dari ${[...new Set(t.props.map(p=>PEOPLE[p.by].n))].join(' dan ')}</span></span>${ic(P.chev,'#8a92a6',18)}</button>`:''}
 ${t.id==='jpkr'?`<div class="list">${li('bell','Lihat contoh pengingat','Tampilan di layar kunci saat hari H','data-act="go" data-to="lock"')}</div>`:''}`,
 bar:canPlan()?bp(ic(P.plus,'#fff',20,2.6)+'Tambah kegiatan','data-act="addNew"'):bp(ic(P.plus,'#fff',20,2.6)+'Usulkan tempat','data-act="tab" data-v="explore"')};}

const CITIES={jp:['Tokyo','Kyoto','Osaka'],kr:['Seoul','Busan']};
function expPlaces(){const x=S.exp;const q=x.q.trim().toLowerCase();return Object.entries(PL).filter(([,p])=>p.c===x.c&&p.city===x.city&&(!x.cat||p.tags.includes(x.cat))&&(!q||(p.n+' '+p.area+' '+p.type).toLowerCase().includes(q)));}
function expResults(){const list=expPlaces();if(!list.length)return `<div class="card">${empty('search','Belum ada rekomendasi','Isi untuk kota atau kategori ini belum tersedia.')}</div>`;
 const filtering=S.exp.cat||S.exp.q.trim();const must=filtering?[]:list.filter(([,p])=>p.tags.includes('Wajib'));const rest=filtering?list:list.filter(([,p])=>!p.tags.includes('Wajib'));
 return `${must.length?`<div class="row"><span class="caps grow">Wajib dikunjungi di ${S.exp.city}</span>${S.exp.city==='Tokyo'?`<button class="link t-foot" data-act="go" data-to="exmap">Lihat peta</button>`:''}</div>
  <div class="hscroll">${must.map(([k,p])=>`<button class="pcard" data-act="go" data-to="place" data-id="${k}">${art(p.art,96)}<span class="t-sub b">${p.n}</span><span class="t-cap c2">${p.area} · ${p.type}</span><span class="row" style="gap:6px;min-height:26px">${likers(k).length?avs(likers(k))+`<span class="t-cap cp b">${likers(k).length} ingin ke sini</span>`:''}</span></button>`).join('')}</div>`:''}
 ${rest.length?`<div class="list">${rest.map(([k,p])=>`<button class="li" data-act="go" data-to="place" data-id="${k}">${art(p.art,48,'thumb')}<span class="grow"><span class="t-sub b" style="display:block">${p.n}</span><span class="t-cap c2">${p.area} · ${p.type}</span></span>${ic(P.chev,'#8a92a6',18)}</button>`).join('')}</div>`:''}`;}
function tabExplore(t){const cs=t.countries.filter(c=>CITIES[c]);
 if(!cs.length)return {html:`<div class="card">${empty('search','Rekomendasi belum tersedia','Contoh di prototype ini hanya untuk Jepang dan Korea Selatan.')}</div>`};
 if(!cs.includes(S.exp.c)){S.exp.c=cs[0];S.exp.city=CITIES[cs[0]][0];}
 const x=S.exp;const wish=Object.keys(PL).filter(k=>likers(k).length&&cs.includes(PL[k].c)).length;
 return {html:`<div class="row" style="gap:8px">${cs.map(c=>`<button class="selchip ${x.c===c?'on':''}" data-act="exC" data-v="${c}">${flags([c],18)}${CN[c]}</button>`).join('')}</div>
 <div class="hscroll">${CITIES[x.c].map(c=>`<button class="es-chip ${x.city===c?'on':''}" data-act="exCity" data-v="${c}">${c}</button>`).join('')}</div>
 <label class="es-search">${ic(P.search,'#8a92a6',18)}<input data-bind="exp.q" value="${esc(x.q)}" placeholder="Cari tempat, kuliner, atau area"></label>
 <div class="cats">${[['Wajib','star'],['Kuliner','food'],['Belanja','bag'],['Alam','tree'],['Budaya','temple']].map(c=>`<button class="${x.cat===c[0]?'on':''}" data-act="exCat" data-v="${c[0]}">${ib(c[1],1)}${c[0]}</button>`).join('')}<button data-act="go" data-to="important">${ib('shield',1)}Penting</button></div>
 <div id="exRes" class="stack">${expResults()}</div>
 <div class="list">${li('shield','Tempat penting','Hotel, bandara, stasiun, kontak darurat','data-act="go" data-to="important"')}${li('heart','Ingin dikunjungi squad · '+wish,'Dikumpulkan dari usulan dan suka','data-act="go" data-to="wish"')}</div>
 ${dnote('sumber rekomendasi tempat (kurasi NETRA atau partner) belum ditentukan. Isi di layar ini contoh.')}`};}

const POS={R:[27,70],D:[58,33],B:[82,50],S:[20,39],Y:[84,84]};
const WHERE={D:'Kaminarimon Gate',B:'Nakamise-dori',S:'Asakusa Station',R:'Hotel Asakusa',Y:'Ueno Park'};
const DIST={D:'120 m',B:'240 m',S:'300 m',R:'650 m',Y:'1,2 km'};
const mapBg=`<i class="park" style="left:55%;top:6%;width:30%;height:26%"></i><i class="park" style="left:6%;top:70%;width:24%;height:22%"></i><i class="blk" style="left:8%;top:6%;width:17%;height:18%"></i><i class="blk" style="left:38%;top:4%;width:12%;height:22%"></i><i class="blk" style="left:75%;top:36%;width:19%;height:18%"></i><i class="blk" style="left:36%;top:34%;width:16%;height:12%"></i><i class="river" style="left:-10%;top:66%;width:120%;height:17%"></i><i class="road" style="left:0;top:28%;width:100%;height:14px"></i><i class="road" style="left:0;top:52%;width:100%;height:10px"></i><i class="road" style="left:30%;top:0;width:15px;height:100%"></i><i class="road" style="left:72%;top:0;width:12px;height:100%;transform:rotate(-7deg)"></i>`;
const meetPin=name=>`<i class="zone" style="left:57%;top:41%"></i><span class="mlabel dark" style="left:57%;top:56%">${ic(P.flag,'#a4ea6b',13)}<span class="mname">${name}</span></span>`;
function modeOf(t,k){return t.pending.includes(k)?'off':t.share[k];}
function destCard(t){const k=kumpul(t);if(!k)return note('Belum ada tujuan. Tambahkan kegiatan di tab Rencana.',P.flag);
 return `<div class="card row">${ib('flag',1)}<span class="grow" style="min-width:0"><span class="t-cap c2" style="display:block">Tujuan sekarang${k.manual?' · diganti manual':''}</span><span class="t-sub b" style="display:block">${k.n}</span><span class="t-cap c2">Hari ${k.day} · ${k.t}${k.a!==k.n?' · '+k.a:''}</span>${k.waiting?`<span class="t-cap" style="display:block;color:var(--warning)">Tempat “${k.waiting}” belum diisi.</span>`:''}</span>${canPlan()?'<button class="mini" data-act="changeGoto">Ganti</button>':''}</div>`;}
function tabMap(t){
 if(t.id!=='jpkr')return {html:`${kumpul(t)?destCard(t):''}<div class="card">${empty('pin','Peta aktif saat trip berjalan','Posisi squad muncul setelah anggota bergabung dan memilih cara berbagi lokasi.')}</div>`};
 const me=S.me,mine=modeOf(t,me);const mem=joined(t);const cnt=m=>mem.filter(k=>modeOf(t,k)===m).length;
 const pins=mem.map(k=>{const m=modeOf(t,k);const chk=S.checkin[k];if(m==='off'&&k!==me)return '';
  const tg=k===me?'Kamu':m==='live'?DIST[k]:chk||'13.20';
  return `<span class="pin ${k===me?'me':''} ${m==='checkin'&&k!==me?'old':''}" style="left:${POS[k][0]}%;top:${POS[k][1]}%">${av(k)}<span class="tg">${tg}</span></span>`;}).join('');
 const banner=mine==='live'?`<div class="es-note" style="background:var(--success-soft);color:var(--success)">${ic(P.target,'#0e8a45',16)}Kamu pakai Live · posisimu diperbarui otomatis</div>`
  :mine==='checkin'?(S.checkin[me]?`<div class="es-note" style="background:var(--success-soft);color:var(--success)">${ic(P.check,'#0e8a45',16,3)}Kamu check-in pukul ${S.checkin[me]}</div>`:`<div class="ts-banner" style="gap:10px"><div><div class="t-head">Kamu belum check-in</div><div class="t-cap" style="opacity:.8">Posisimu baru dibagikan setelah tombol ditekan.</div></div><button class="es-btn es-lime" data-act="checkin">${ic(P.pin,'#0a1a3c',18)}Check-in di sini</button></div>`)
  :`<div class="es-note" style="background:var(--warning-soft);color:var(--warning)">${ic(P.eyeOff,'#b25e00',16)}<span class="grow">Lokasimu tidak dibagikan</span><button class="link t-foot" data-act="tab" data-v="squad">Ubah</button></div>`;
 return {html:`<div class="t-cap b c2">${cnt('live')} Live · ${cnt('checkin')} Check-in · ${cnt('off')} tidak berbagi</div>
 ${banner}
 ${destCard(t)}
 <div class="map">${mapBg}${kumpul(t)?meetPin(kumpul(t).n):''}${pins}</div>
 <div class="list">${mem.filter(k=>k!==me).map(k=>{const m=modeOf(t,k);return `<div class="li">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${PEOPLE[k].n}</span><span class="t-cap c2">${m==='live'?WHERE[k]+' · Live':m==='checkin'?'Check-in · '+WHERE[k]:'Tidak berbagi lokasi'}</span></span><span class="t-cap c3 b">${m==='live'?'baru saja':m==='checkin'?(S.checkin[k]||'13.20'):'—'}</span></div>`;}).join('')}</div>
 <button class="es-btn es-soft" style="flex:none;min-height:46px" data-act="toast" data-msg="Permintaan check-in dikirim ke squad.">${ic(P.flag,'#0072b1',16)}Minta squad check-in</button>`,
 bar:`<div class="row" style="gap:8px"><button class="es-btn" style="height:56px;background:var(--ink);color:#fff" data-act="sheet" data-s="lost">${ic(P.alert,'#fff',18)}Aku nyasar</button><button class="es-btn es-pri" style="height:56px" data-act="goWay">${ic(P.nav,'#fff',18)}Ke titik kumpul</button></div>`};}

function tabMoment(t){return {html:t.moments.length?`
 <div class="row"><span class="caps grow">${t.id==='jpkr'?'Hari 1 · Minggu, 20 Des · Tokyo':'Momen squad'}</span>${t.id==='jpkr'?'<button class="link t-foot" data-act="go" data-to="recap" data-id="jpkr">Contoh recap ›</button>':''}</div>
 ${t.moments.map((m,i)=>{const on=S.likes[t.id+i];return `<div class="card stack" style="padding:12px;gap:10px"><div class="row">${av(m.by,1)}<span class="grow"><span class="t-sub b" style="display:block">${PEOPLE[m.by].n}</span><span class="t-cap c2">${m.where}</span></span></div>${art(m.art,230)}<div class="t-sub">${esc(m.text)}</div>
  <div class="row"><button class="row t-foot b" style="gap:5px" data-act="like" data-i="${i}">${ic(P.heart,on?'#d92d2d':'#8a92a6',18)}${m.likes+(on?1:0)}</button><button class="row t-foot b" style="gap:5px" data-act="toast" data-msg="Komentar belum dibuat di prototype ini.">${ic(P.chat,'#8a92a6',18)}${m.cm}</button><span class="grow"></span><button class="link t-foot" data-act="story" data-art="${m.art}">${ic(P.share,'#0089d0',15)} Jadikan story</button></div></div>`;}).join('')}`
 :`<div class="card">${empty('camera','Belum ada momen','Unggah foto pertama dari trip ini.')}</div>`,
 bar:bp(ic(P.camera,'#fff',20)+'Unggah momen','data-act="sheet" data-s="upload"')};}

const ML={live:'Live',checkin:'Check-in',off:'Tidak berbagi'};
function tabSquad(t){const me=S.me;return {html:`
 <div class="list">${t.members.map(k=>{const wait=t.pending.includes(k);const role=k===t.host?'Host':t.co.includes(k)?'Co-host':'Anggota';
  return `<button class="li" ${isHost()&&k!==me?`data-act="sheet" data-s="member" data-id="${k}"`:k!==me&&!wait?`data-act="call" data-id="${k}"`:''}>${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${nm(k)}</span><span class="t-cap c2">${wait?'Diundang · belum membuka link':role+' · '+ML[t.share[k]]}</span></span>${k===t.host?'<span class="pill warn">Host</span>':ic(isHost()?P.chev:P.phone,'#8a92a6',18)}</button>`;}).join('')}</div>
 <button class="es-btn es-soft" style="flex:none;min-height:46px" data-act="copyLink">${ic(P.link,'#0072b1',16)}Salin link undangan</button>
 <div class="caps">Privasi lokasi kamu</div>
 <div class="list">${[['live','Live','Posisi diperbarui otomatis selama trip berlangsung'],['checkin','Check-in saja','Posisi hanya dibagikan saat kamu menekan Check-in'],['off','Jeda berbagi lokasi','Squad tidak melihat posisimu']].map(o=>`<button class="li" data-act="share" data-v="${o[0]}"><span class="grow"><span class="t-sub b" style="display:block">${o[1]}</span><span class="t-cap c2">${o[2]}</span></span><span class="radio ${t.share[me]===o[0]?'on':''}"></span></button>`).join('')}</div>
 ${note('Lokasi hanya terlihat oleh anggota trip ini dan berhenti dibagikan otomatis saat trip selesai.',P.lock)}
 ${t.id==='jpkr'?`<div class="caps">Demo prototype · lihat sebagai</div><div class="row" style="flex-wrap:wrap;gap:8px">${['R','D','B','S'].map(k=>`<button class="selchip ${S.me===k?'on':''}" data-act="viewAs" data-id="${k}">${PEOPLE[k].n}</button>`).join('')}</div>`:''}
 ${t.id==='jpkr'&&!t.pending.includes('Y')?`<button class="card row" style="text-align:left;border-style:dashed" data-act="switchMe">${ib('users',1)}<span class="grow"><span class="t-sub b" style="display:block">Demo: lihat sebagai ${me==='R'?'Yoga (anggota)':'Raka (host)'}</span><span class="t-cap c2">Hanya untuk prototype</span></span></button>`:''}`,
 bar:`<button class="btn" style="background:var(--error-soft);color:var(--error)" data-act="sheet" data-s="leave">${ic(P.out,'#d92d2d',18)}Keluar dari trip</button>`};}

/* ---------- Rencana ---------- */
const ESIM={ok:['eSIM terpasang','cok'],bought:['Sudah beli · belum dipasang',''],gift:['Hadiah terkirim · belum dipasang',''],none:['Belum punya eSIM untuk trip ini','c2']};
V.ready=()=>{const t=T();const buyer=t.members.find(k=>k!==S.me&&t.esim[k]==='none');return page(hdr('Kesiapan squad'),`
 <div class="es-hero"><div class="es-big">${readyN(t)} dari ${t.members.length} anggota siap</div><div class="t-foot">Pastikan semua sudah punya eSIM untuk ${new Intl.ListFormat('id').format(t.countries.map(c=>CN[c]))} sebelum berangkat.</div><div class="es-bar dark"><i style="width:${readyN(t)/t.members.length*100}%"></i></div></div>
 ${t.n0&&nDays(t)>t.n0?note('Trip diperpanjang jadi '+nDays(t)+' hari (awalnya '+t.n0+'). Cek masa aktif eSIM tiap anggota. Paket yang lebih pendek dari trip perlu diperpanjang.',P.alert):''}
 <div class="list">${t.members.map(k=>{const st=t.esim[k]||'none';let r='';
  if(st==='ok')r=ic(P.check,'#0e8a45',18,3);
  else if(k===S.me)r=st==='none'?`<button class="mini pri" data-act="buyStart" data-for="self">Beli eSIM</button>`:`<button class="mini" data-act="installed">Sudah pasang</button>`;
  else if(st==='none')r=`<button class="mini lime" data-act="buyStart" data-for="${k}">${ic(P.gift,'#0a1a3c',15)}Belikan</button>`;
  else r=S.reminded[k]?`<button class="mini" disabled>Terkirim</button>`:`<button class="mini" data-act="remind" data-id="${k}">Ingatkan</button>`;
  return `<div class="li">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${nm(k)}</span><span class="t-cap ${ESIM[st][1]}" ${st==='bought'||st==='gift'?'style="color:var(--warning)"':''}>${ESIM[st][0]}</span></span>${r}</div>`;}).join('')}</div>
 ${note('“Belikan” mengirim eSIM sebagai hadiah. QR dikirim ke email anggota tersebut.',P.gift)}`,
 buyer?bp(ic(P.gift,'#fff',20)+'Belikan eSIM untuk '+PEOPLE[buyer].n,`data-act="buyStart" data-for="${buyer}"`):'');};

const planIds=t=>['jk5','a10','a20'].filter(i=>t.countries.every(c=>PLANS[i].cc.includes(c)));
V.packs=()=>{const g=S.buy.for!=='self';const t=T();return page(hdr(g?'Belikan untuk '+PEOPLE[S.buy.for].n:'Paket eSIM trip ini'),`
 <div class="t-sub c2">${g?`Hadiah untuk ${PEOPLE[S.buy.for].n}. QR eSIM dikirim ke emailnya.`:`${esc(t.name)} · ${range(t)} (${nDays(t)} hari).`}</div>
 ${planIds(t).map(i=>planCard(i,'pickPlan','Pilih paket')).join('')||`<div class="card">${empty('sim','Paket belum diisi','Contoh paket di prototype ini belum mencakup semua negara trip. Di aplikasi, daftarnya diambil dari katalog NETRA.')}</div>`}
 ${dnote('paket, harga, dan cakupan negara di layar ini contoh.')}`);};

const mailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const buyOk=()=>mailOk(S.buy.e1)&&S.buy.e1===S.buy.e2&&S.buy.agree;
const buyHint=()=>!S.buy.e2?'':S.buy.e1===S.buy.e2?`<span class="cok">${ic(P.check,'#0e8a45',14,3)} Email sama</span>`:`<span class="cerr">Email belum sama</span>`;
V.checkout=()=>{const g=S.buy.for!=='self';const who=g?PEOPLE[S.buy.for].n:'';const p=PLANS[S.buy.plan];return page(hdr(g?'Data hadiah':'Data pemesan'),`
 ${planCard(S.buy.plan,'back','Ganti paket')}
 ${field(g?'Email '+who:'Email','buy.e1',S.buy.e1,'type="email" placeholder="nama@email.com"')}
 <div>${field(g?'Ketik ulang email '+who:'Ketik ulang email','buy.e2',S.buy.e2,'type="email" placeholder="nama@email.com"')}<div class="hint" id="buyHint">${buyHint()}</div></div>
 ${note(g?`Pastikan email ${who} benar. QR eSIM hadiah dikirim ke sana.`:'QR eSIM dikirim ke email ini setelah pembayaran.',P.mail)}
 <button class="row" style="text-align:left" data-act="agree">${check(S.buy.agree)}<span class="t-foot">Saya setuju dengan Syarat &amp; Ketentuan.</span></button>
 <div class="card row"><span class="grow t-sub c2">Total</span><span class="t-head">${idr(p.price)}</span></div>`,
 bp('Lanjut ke pembayaran','data-act="pay" id="payBtn"',!buyOk()));};
const check=on=>`<span class="check ${on?'on':''}">${ic(P.check,'#fff',14,3)}</span>`;

V.paying=()=>`<div class="paying"><div class="sat"></div><div class="spinner"></div><div class="t-head">Memproses pembayaran…</div><div class="t-sub c2">Simulasi. Di aplikasi asli, halaman ini milik payment gateway.</div></div>`;
V.done=()=>{const g=S.buy.for!=='self';return page(hdr(g?'eSIM hadiah':'eSIM trip'),`
 <div class="result-icon" style="background:var(--success-soft)">${ic(P.check,'#0e8a45',48,3)}</div>
 <div class="t-title2" style="text-align:center">${g?'Hadiah terkirim':'Pembayaran berhasil'}</div>
 <div class="t-sub c2" style="text-align:center">QR eSIM dikirim ke <b>${esc(S.buy.e1)}</b>. ${g?`Status ${PEOPLE[S.buy.for].n} berubah setelah eSIM dipasang.`:'Pasang sebelum berangkat saat tersambung Wi-Fi.'}</div>
 <div class="oid"><span class="t-foot"><span class="c2">Order ID</span><br><b>${S.buy.oid}</b></span><button class="copy" data-act="toast" data-msg="Order ID disalin.">${ic(P.copy,'#0089d0',14)}Salin</button></div>`,
 bp({join:'Lanjut gabung trip',home:'Kembali ke beranda'}[S.buy.back]||'Kembali ke trip','data-act="afterBuy"'));};

V.props=()=>{const t=T();return page(hdr('Usulan tempat'),`
 <div class="t-sub c2">Semua anggota dapat mengusulkan tempat. Host memutuskan mana yang masuk itinerary.</div>
 <div class="caps">Menunggu keputusan host · ${t.props.length}</div>
 ${t.props.map((x,i)=>{const p=PL[x.pl];const likes=likers(x.pl);return `<div class="card stack"><div class="row">${ib('pin',1)}<span class="grow"><span class="t-body b" style="display:block">${p.n}</span><span class="t-cap c2">${p.city} · diusulkan ${PEOPLE[x.by].n}</span></span></div>
  <div class="row">${avs(likes)}<div class="es-bar grow"><i style="width:${likes.length/t.members.length*100}%"></i></div><span class="t-cap b c2">${likes.length}/${t.members.length} suka</span></div>
  ${canPlan()?`<div class="row" style="gap:8px"><button class="es-btn es-soft" data-act="prop" data-v="no" data-i="${i}">Tolak</button><button class="es-btn es-pri" data-act="prop" data-v="yes" data-i="${i}">${ic(P.plus,'#fff',16,2.6)}Tambah ke Hari ${x.day}</button></div>`
  :`<button class="es-btn ${liked(x.pl)?'es-pri':'es-soft'}" style="flex:none;min-height:44px" data-act="likePlace" data-id="${x.pl}">${ic(P.heart,liked(x.pl)?'#fff':'#0072b1',16)}${liked(x.pl)?'Disukai':'Suka'}</button>`}</div>`;}).join('')||`<div class="card">${empty('check','Semua usulan sudah diputuskan','Cari ide baru di tab Jelajah.')}</div>`}`,
 bp('Usulkan tempat','data-act="toExplore"'));};
/* suka tempat: data awal hanya milik trip contoh (jpkr); trip baru mulai kosong. Hanya anggota trip yang dihitung. */
const seedLikes=k=>T().id==='jpkr'?PL[k].likes:[];
const likeKey=k=>'pl'+S.tid+S.me+k;
const liked=k=>S.likes[likeKey(k)]??seedLikes(k).includes(S.me);
const likers=k=>{const o=seedLikes(k).filter(m=>m!==S.me&&T().members.includes(m));return liked(k)?[...o,S.me]:o;};

V.lock=()=>`<div class="lock"><div class="t-body b">Minggu, 20 Desember</div><div class="clk">13.30</div><div style="flex:1"></div>
 <button class="notif" data-act="fromLock">${ib('route',1)}<span class="grow"><span class="t-cap c2">NETRA · TripSync · sekarang</span><span class="t-sub b" style="display:block">30 menit lagi: Senso-ji</span><span class="t-foot">${kumpul()?`Titik kumpul di ${kumpul().n}${kumpul().t?' pukul '+kumpul().t:''}. `:''}Ketuk untuk lihat peta.</span></span></button>
 <button class="notif" data-act="fromLock">${ib('route',1)}<span class="grow"><span class="t-cap c2">NETRA · TripSync · 2 mnt lalu</span><span class="t-sub b" style="display:block">Dinda sudah check-in</span><span class="t-foot">Dinda di Kaminarimon Gate · 120 m dari kamu</span></span></button>
 <button class="t-foot b" style="color:#fff;opacity:.8;margin-top:22px" data-act="back">Tutup contoh</button></div>`;

/* ---------- Peta ---------- */
const helper=()=>S.me===T().host?(T().co[0]||'B'):T().host;
const wayBody=()=>{const k=kumpul(),me=POS[S.me];return `<div class="map">${mapBg}${k?`<svg class="route" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M ${me[0]} ${me[1]} Q 32 46 57 41" vector-effect="non-scaling-stroke"/></svg>${meetPin(k.n)}`:''}<span class="pin me" style="left:${me[0]}%;top:${me[1]}%">${av(S.me)}<span class="tg">Kamu</span></span></div>
 <div class="card stack"><div class="caps">Tujuan kumpul${k?` · Hari ${k.day} pukul ${k.t}`:''}</div><div class="row">${ib('flag',1)}<span class="grow"><span class="t-body b" style="display:block">${k?k.n:'Belum ada tujuan'}</span><span class="t-cap c2">${!k?'Hubungi teman satu trip.':k.demo?`± ${DIST[S.me]} · jalan kaki ± 9 menit`:k.s||'Tanpa alamat'}</span></span></div>
  <div class="row" style="gap:8px"><button class="es-btn es-soft" data-act="call" data-id="${helper()}">${ic(P.phone,'#0072b1',16)}Telepon ${PEOPLE[helper()].n}</button><button class="es-btn es-pri" data-act="toast" data-msg="Membuka aplikasi Maps (simulasi).">${ic(P.nav,'#fff',16)}Buka di Maps</button></div></div>
 <div class="caps">Info darurat · Jepang</div>
 <div class="list">${li('phone','Polisi 110 · Ambulans 119','Nomor darurat lokal Jepang','data-act="toast" data-msg="Menghubungi 110 (simulasi)."')}${li('shield','KBRI Tokyo','Kontak dan alamat menunggu data resmi','data-act="toast" data-msg="Data kontak KBRI belum diisi."')}</div>`;};
V.way=()=>page(hdr('Ke titik kumpul'),wayBody(),bp('Kembali ke peta','data-act="back"'));
V.lost=()=>page(hdr('Aku nyasar'),`<div class="es-note" style="background:var(--error-soft);color:var(--error)">${ic(P.alert,'#d92d2d',18)}Squad sudah diberi tahu dan posisimu dibagikan sementara selama 1 jam.</div>${wayBody()}`,bp(ic(P.check,'#fff',20,3)+'Aku sudah aman','data-act="safe"'));

/* ---------- Jelajah ---------- */
V.place=r=>{const p=PL[r.id];const t=T();const inDay=Object.entries(t.days).find(([,l])=>l.some(e=>e.pl===r.id));const likes=likers(r.id);
 return page(hdr('Detail tempat'),`${art(p.art,210)}<div class="t-title1">${p.n}</div>
 <div class="row" style="gap:6px;flex-wrap:wrap">${p.tags.includes('Wajib')?'<span class="pill warn">Wajib dikunjungi</span>':''}<span class="pill soft">${p.type}</span></div>
 <div class="row t-sub c2" style="gap:6px">${ic(P.pin,'#8a92a6',15)}${p.area}, ${p.city}</div>
 ${likes.length||inDay?`<div class="es-note" style="background:var(--primary-soft)">${avs(likes)}<span class="grow">${likes.length?likes.length+' anggota ingin ke sini':''}</span>${inDay?`<span class="pill ok">Di Hari ${inDay[0]}</span>`:''}</div>`:''}
 <div class="card stack" style="gap:8px"><div class="caps">Tentang tempat ini</div>${p.desc?`<div class="t-sub">${p.desc}</div>`:dnote('deskripsi tempat ini belum ada.')}</div>
 <div class="list">${li('route','Akses',p.access||'Lihat rute di Maps','data-act="toast" data-msg="Membuka aplikasi Maps (simulasi)."')}${li('clock','Jam buka','Cek jam terbaru di Maps','data-act="toast" data-msg="Membuka aplikasi Maps (simulasi)."')}</div>`,
 `<div class="row" style="gap:8px"><button class="es-btn es-soft" style="height:56px" data-act="suggest" data-id="${r.id}">${ic(P.heart,'#0072b1',18)}Usulkan</button>${canPlan()?`<button class="es-btn es-pri" style="height:56px" data-act="addPlace" data-id="${r.id}">${ic(P.cal,'#fff',18)}Ke itinerary</button>`:''}</div>`);};

const EXM={sensoji:[56,27],nakamise:[26,17],ueno:[78,12],skytree:[72,46],tsukiji:[66,78]};
V.exmap=()=>{const k=S.exp.pin,p=PL[k];return page(hdr('Peta jelajah · Tokyo'),`
 <div class="map" style="height:460px">${mapBg}<span class="mlabel" style="left:30%;top:46%">${ic(P.bed,'#0a1a3c',13)}Hotel Asakusa</span>${Object.entries(EXM).map(([id,xy])=>`<button class="mlabel ${id===k?'dark':''}" style="left:${xy[0]}%;top:${xy[1]}%" data-act="exPin" data-id="${id}">${ic(P.pin,id===k?'#a4ea6b':'#0089d0',13)}${PL[id].n.replace(' Outer Market','')}</button>`).join('')}</div>
 <div class="card stack"><div class="row">${art(p.art,56,'thumb')}<span class="grow"><span class="t-body b" style="display:block">${p.n}</span><span class="t-cap c2">${p.area} · ${p.type}</span></span></div>
 <div class="row" style="gap:8px"><button class="es-btn es-soft" data-act="suggest" data-id="${k}">Usulkan</button><button class="es-btn es-pri" data-act="go" data-to="place" data-id="${k}">Lihat detail</button></div></div>`);};

V.important=()=>{const t=T();return page(hdr('Tempat penting'),`
 <div class="es-note" style="background:var(--success-soft);color:var(--success)">${ic(P.download,'#0e8a45',16)}Disimpan di HP ini, tetap bisa dibuka saat sinyal lemah.</div>
 <div class="caps">Akomodasi &amp; transportasi</div>
 ${t.important.length?`<div class="list">${t.important.map(x=>li(x[0],esc(x[1]),esc(x[2]),'data-act="toast" data-msg="Membuka aplikasi Maps (simulasi)."')).join('')}</div>`:`<div class="card t-sub c2">Belum ada tempat yang disimpan.</div>`}
 <div class="caps">Tujuan kumpul sekarang</div>${kumpul(t)?`<div class="list">${li('flag',kumpul(t).n,`Hari ${kumpul(t).day} · ${kumpul(t).t} · mengikuti jadwal`,`data-act="gotoDay" data-v="${kumpul(t).day}"`)}</div>`:'<div class="card t-sub c2">Belum ada. Tambahkan kegiatan di tab Rencana.</div>'}
 ${t.countries.includes('jp')?`<div class="caps">Darurat</div><div class="list">${li('phone','Polisi 110 · Ambulans &amp; pemadam 119','Nomor darurat lokal Jepang','data-act="toast" data-msg="Menghubungi 110 (simulasi)."')}${li('shield','KBRI Tokyo','Kontak dan alamat menunggu data resmi','data-act="toast" data-msg="Data kontak KBRI belum diisi."')}</div>`:''}`,
 bp('Tambah tempat penting','data-act="sheet" data-s="important"'));};

V.wish=()=>{const t=T();const list=Object.entries(PL).filter(([k,p])=>likers(k).length&&t.countries.includes(p.c)&&p.c===S.exp.c);return page(hdr('Ingin dikunjungi'),`
 <div class="t-sub c2">Tempat yang disukai anggota. Host mengatur tempat ini ke hari yang cocok.</div>
 <div class="row" style="gap:8px">${t.countries.filter(c=>CITIES[c]).map(c=>`<button class="es-chip ${S.exp.c===c?'on':''}" data-act="exC" data-v="${c}">${CITIES[c][0]}</button>`).join('')}</div>
 ${list.map(([k,p])=>{const inDay=Object.entries(t.days).find(([,l])=>l.some(e=>e.pl===k));return `<div class="card stack"><div class="row" data-act="go" data-to="place" data-id="${k}">${ib('pin',1)}<span class="grow"><span class="t-sub b" style="display:block">${p.n}</span><span class="t-cap c2">${p.area} · ${p.type}</span></span>${inDay?`<span class="pill ok">Di Hari ${inDay[0]}</span>`:''}</div>
  <div class="row">${avs(likers(k))}<span class="t-cap c2 grow">${likers(k).length}/${t.members.length} anggota suka</span>${!inDay&&canPlan()?`<button class="mini" data-act="addPlace" data-id="${k}">${ic(P.cal,'#0072b1',14)}Atur ke hari</button>`:''}</div></div>`;}).join('')||`<div class="card">${empty('heart','Belum ada','Tempat yang disukai anggota muncul di sini.')}</div>`}`,
 bp('Jelajah tempat lain','data-act="toExplore"'));};

/* ---------- Momen ---------- */
const TPL=[['Hari ini','pagoda'],['Polaroid','tower'],['Peta rute','fuji'],['Squad','namsan']];
V.story=()=>{const s=S.story;const k=s.tpl===0?s.art:TPL[s.tpl][1];return page(hdr('Bagikan momen'),`
 <div class="story ${s.tpl===1?'polaroid':''}"><div class="bg">${ART(k)}</div><div class="ov">
  <div class="t-cap b" style="letter-spacing:.06em;text-transform:uppercase">${s.head}</div>${s.place?`<div class="t-title2">${s.loc}</div>`:''}
  <div style="flex:${s.tpl===1?0:1}"></div>
  ${s.names?`<div class="row" style="margin-bottom:8px">${avs(s.crew)}</div>`:''}
  ${s.stats?`<div class="row" style="gap:6px;margin-bottom:8px">${[[String(s.crew.length),'orang'],['12','foto'],['6,4 km','jalan']].map(x=>`<div class="stat" ${s.tpl===1?'style="background:var(--bg)"':''}><b>${x[0]}</b>${x[1]}</div>`).join('')}</div>`:''}
  <div class="t-cap" style="opacity:.8">dibuat dengan NETRA TripSync</div></div></div>
 <div class="caps">Pilih template</div>
 <div class="row" style="justify-content:space-between">${TPL.map((x,i)=>`<button class="tpl ${s.tpl===i?'on':''}" data-act="tpl" data-v="${i}">${art(x[1],112)}${x[0]}</button>`).join('')}</div>
 <div class="list">${[['names','Tampilkan nama anggota'],['place','Tampilkan lokasi'],['stats','Tampilkan statistik trip']].map(x=>`<div class="li"><span class="grow t-sub b">${x[1]}</span>${sw(s[x[0]],'story.'+x[0])}</div>`).join('')}</div>`,
 `<div class="row" style="gap:8px"><button class="es-btn es-soft" style="height:56px" data-act="toast" data-msg="Tersimpan ke galeri (simulasi).">${ic(P.download,'#0072b1',18)}Simpan</button><button class="es-btn es-pri" style="height:56px" data-act="toast" data-msg="Membuka menu bagikan (simulasi).">${ic(P.share,'#fff',18)}Bagikan</button></div>`);};

V.recap=r=>{const sg=r.id==='sg';const stats=sg?[['1','negara'],['3','hari'],['86','foto'],['12','tempat']]:[['2','negara'],['8','hari'],['146','foto'],['31','tempat']];
 return page(hdr('Recap trip'),`
 <div class="trip-hero cv4"><div class="t-cap b" style="opacity:.8">${sg?'TRIP SELESAI · 7–9 NOV 2026':'CONTOH SETELAH TRIP SELESAI · 20–27 DES 2026'}</div><div class="t-title1">${sg?'Weekend Singapura':'Trip Jepang–Korea'}</div>${avs(sg?['R','D','B','S']:['R','D','B','S','Y'])}
  <div class="row" style="gap:8px">${stats.map(x=>`<div class="stat"><b>${x[0]}</b>${x[1]}</div>`).join('')}</div></div>
 <div class="caps">Momen favorit squad</div><div class="row" style="gap:8px">${(sg?['city','fuji','market']:['pagoda','tower','sky']).map(k=>`<span class="grow">${art(k,140)}</span>`).join('')}</div>
 <div class="list">${li('flag','Paling rajin check-in',sg?'Bima · 9 kali':'Dinda · 24 kali','',' ')}${li('camera','Fotografer squad',sg?'Dinda · 40 foto':'Bima · 52 foto','',' ')}${li('pin','Tempat favorit',sg?'Gardens by the Bay · 4/4 suka':'Shibuya Sky · 5/5 suka','',' ')}</div>
 <div class="card stack" style="background:var(--primary-soft)"><div class="t-head">Mau jalan bersama lagi?</div><div class="t-foot c2">Buat trip baru dengan squad yang sama.</div><button class="es-btn es-lime" style="flex:none;min-height:46px" data-act="newTrip" data-squad="1">${ic(P.plus,'#0a1a3c',16,2.6)}Buat trip dengan squad ini</button></div>`,
 bp(ic(P.share,'#fff',20)+'Bagikan recap','data-act="story" data-art="pagoda"'));};

/* ================= SHEETS ================= */
const SH={};
SH.wa=()=>({title:'Pesan WhatsApp',sub:'Pratinjau pesan yang dikirim ke teman',body:`<div class="stack"><div class="chatbubble">Ikut trip aku di NETRA TripSync: <b>${esc(T().name)}</b>, ${range(T())}.<br><span class="cp b">netra.app/t/JPKR7H2Q</span></div>
 ${T().id==='jpkr'&&T().pending.includes('Y')?bp('Demo: buka link sebagai Yoga','data-act="flow" data-v="invite" data-keep="1"'):bp('Kirim','data-act="closeToast" data-msg="Link undangan dikirim (simulasi)."')}</div>`});
SH.qr=()=>({title:'Kode QR undangan',sub:'Teman cukup memindai untuk membuka link',body:`<div class="stack"><div class="qrfake" role="img" aria-label="Contoh kode QR"></div><div class="t-cap c2" style="text-align:center">QR contoh · netra.app/t/JPKR7H2Q</div></div>`});
SH.lost=()=>({title:'Beri tahu squad kalau kamu nyasar?',sub:'Squad mendapat notifikasi dan posisimu dibagikan selama 1 jam.',body:`<div class="stack">${bp('Ya, beri tahu squad','data-act="lostYes"')}${bs('Batal','data-act="closeSheet"')}</div>`});
SH.member=p=>{const k=p.id,t=T(),wait=t.pending.includes(k),co=t.co.includes(k);return {title:PEOPLE[k].n,sub:wait?'Belum membuka link':co?'Co-host · dapat mengatur itinerary dan titik kumpul':'Anggota · dapat mengusulkan tempat',body:`<div class="list">
 ${wait?li('link','Kirim ulang undangan','Lewat WhatsApp',`data-act="closeToast" data-msg="Link dikirim ulang ke ${PEOPLE[k].n}."`):li('phone','Telepon','Nomor yang diisi saat bergabung',`data-act="call" data-id="${k}"`)}
 ${wait?'':li('star',co?'Cabut peran co-host':'Jadikan co-host','Co-host dapat mengatur itinerary dan titik kumpul',`data-act="co" data-id="${k}"`)}
 ${li('out','Keluarkan dari trip','Tidak bisa lagi melihat itinerary dan peta',`data-act="kick" data-id="${k}"`)}</div>`};};
SH.leave=()=>{const t=T();const others=joined(t).filter(k=>k!==S.me);const host=isHost()&&others.length;if(host&&!others.includes(S.newHost))S.newHost=t.co.find(k=>others.includes(k))||others[0];
 return {title:'Keluar dari trip?',sub:host?'Kamu host. Pilih penggantimu terlebih dahulu.':'Kamu tidak bisa lagi melihat itinerary dan peta trip ini.',body:`<div class="stack">
 ${host?`<div class="list">${others.map(k=>`<button class="li" data-act="newHost" data-v="${k}">${av(k,1)}<span class="grow t-sub b">${PEOPLE[k].n}</span><span class="radio ${S.newHost===k?'on':''}"></span></button>`).join('')}</div>`:''}
 <button class="btn" style="background:var(--error-soft);color:var(--error)" data-act="leaveYes">Keluar dari trip</button>${bs('Batal','data-act="closeSheet"')}</div>`};};
SH.upload=()=>({title:'Unggah momen',sub:'Pilih gambar contoh',body:`<div class="stack"><div class="row" style="gap:8px">${['sky','city','market','fuji'].map(k=>`<button class="tpl grow ${S.up.art===k?'on':''}" data-act="upArt" data-v="${k}">${art(k,96)}</button>`).join('')}</div>${field('Keterangan','up.text',S.up.text,'placeholder="Tulis sesuatu" maxlength="80"')}${bp('Bagikan ke squad','data-act="upload"')}</div>`});
SH.important=()=>({title:'Tambah tempat penting',sub:'Terlihat oleh semua anggota',body:`<div class="stack">${field('Nama tempat','imq',S.imq,'placeholder="Contoh: Hotel di Seoul"')}${bp('Simpan','data-act="saveImp"')}</div>`});

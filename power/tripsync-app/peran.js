/* ================= PERAN BARU: Tour Leader · Remote Host · Home Crew + riwayat lokasi =================
   Tour Leader  = host yang ikut jalan, posisinya terlihat peserta.
   Remote Host  = host yang mengatur dari jauh, posisinya tidak dibagikan, tidak dihitung di eSIM.
   Home Crew    = keluarga di rumah, hanya melihat SATU orang (posisi, riwayat, baterai, kegiatan hari ini).
   Semua data lokasi di bawah ini hanya simulasi untuk prototype. */
const remote=(t,k)=>t.hostMode==='remote'&&k===t.host;
const crew=t=>t.members.filter(k=>!remote(t,k));
const roleOf=(t,k)=>k===t.host?(t.hostMode==='remote'?'Remote Host':'Tour Leader'):t.co.includes(k)?'Co-host':'Anggota';
const guestRow=(t=T(),k=S.me)=>(t.guests||[]).find(g=>g.k===k);
const isGuest=()=>!!guestRow();
const watchersOf=(t,k)=>(t.guests||[]).filter(g=>g.for===k);
const GUESTS=['G','H','J'];

/* ---------- data simulasi riwayat (menit yang lalu, "sekarang" = 13.20 hari 1) ---------- */
const NOW_MIN=13*60+20;
const BAT={R:77,D:84,B:62,S:28};
const UPD={R:'1 menit lalu',D:'2 menit lalu',B:'3 menit lalu',S:'11.45 (check-in)'};
const HIST={
 D:{p:[{a:0,x:58,y:31,n:'Kaminarimon Gate'},{a:15,x:45,y:31,n:'Jl. Kaminarimon'},{a:40,x:32,y:31,n:'Persimpangan Asakusa'},{a:60,x:32,y:48,n:'Stasiun Asakusa'},{a:110,x:27,y:70,n:'Hotel Asakusa'},{a:180,x:84,y:54,n:'Stasiun Ueno'},{a:330,out:1,n:'Bandara Narita'},{a:1440,out:1,n:'Jakarta'}],g:[]},
 B:{p:[{a:0,x:82,y:50,n:'Nakamise-dori'},{a:20,x:76,y:44,n:'Nakamise-dori utara'},{a:110,x:27,y:70,n:'Hotel Asakusa'},{a:180,x:84,y:54,n:'Stasiun Ueno'},{a:330,out:1,n:'Bandara Narita'},{a:1440,out:1,n:'Jakarta'}],g:[[30,95]]},
 S:{p:[{a:95,x:20,y:39,n:'Stasiun Asakusa',ck:1},{a:110,x:27,y:70,n:'Hotel Asakusa',ck:1},{a:330,out:1,n:'Bandara Narita',ck:1},{a:1440,out:1,n:'Jakarta',ck:1}],g:[]},
 R:{p:[{a:0,x:27,y:70,n:'Hotel Asakusa'},{a:110,x:27,y:70,n:'Hotel Asakusa'},{a:180,x:84,y:54,n:'Stasiun Ueno'},{a:330,out:1,n:'Bandara Narita'},{a:1440,out:1,n:'Jakarta'}],g:[]}
};
const AG=[[0,'Sekarang'],[60,'1 jam lalu'],[180,'3 jam lalu'],[1440,'Kemarin']];
const hs=()=>S.hist||(S.hist={k:null,ago:60});
const hm=a=>{let m=NOW_MIN-a,y=false;if(m<0){m+=1440;y=true;}return (y?'Kemarin ':'')+String(Math.floor(m/60)).padStart(2,'0')+'.'+String(m%60).padStart(2,'0');};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const agoTxt=a=>a===0?'sekarang':a<60?a+' menit lalu':a<1440?Math.round(a/60)+' jam lalu':'kemarin';
const hpts=(t,k)=>{const h=HIST[k];if(!h)return[];return h.p.filter(p=>modeOf(t,k)!=='checkin'||p.ck);};
const gapAt=(k,ago)=>((HIST[k]||{}).g||[]).find(g=>ago>=g[0]&&ago<=g[1]);
const posAt=(t,k,ago)=>{const pts=hpts(t,k);return pts.filter(p=>p.a>=ago).sort((a,b)=>a.a-b.a)[0]||pts[pts.length-1]||null;};

/* siapa yang riwayatnya boleh dilihat pengguna ini: host → semua peserta, Home Crew → orang yang dipantau */
function histWho(t){if(isGuest())return [guestRow(t).for];if(!isHost())return[];return joined(t).filter(x=>!remote(t,x)&&x!==S.me&&HIST[x]);}
function histKey(t){const w=histWho(t);if(!w.length)return null;const h=hs();if(!w.includes(h.k))h.k=w[0];return h.k;}

function trailSvg(t,k,ago){if(!ago||(t.cleared||{})[k])return '';
 const pts=hpts(t,k).filter(p=>!p.out&&p.a<=ago).sort((a,b)=>b.a-a.a);if(pts.length<2)return '';
 const g=HIST[k].g,seg=[];
 for(let i=0;i<pts.length-1;i++){const o=pts[i],n=pts[i+1];const dash=g.some(x=>x[1]<=o.a&&x[0]>=n.a);seg.push(`<line x1="${o.x}" y1="${o.y}" x2="${n.x}" y2="${n.y}" ${dash?'stroke-dasharray="5 5" opacity=".55"':''}/>`);}
 return `<svg class="trail" viewBox="0 0 100 100" preserveAspectRatio="none">${seg.join('')}</svg>${pts.map(p=>`<i class="tdot" style="left:${p.x}%;top:${p.y}%"></i>`).join('')}`;}
function ghost(t,k,ago){if(!ago||(t.cleared||{})[k]||gapAt(k,ago))return '';const p=posAt(t,k,ago);if(!p||p.out)return '';
 return `<span class="pin old ghost" style="left:${p.x}%;top:${p.y}%">${av(k)}<span class="tg">${agoTxt(ago)}</span></span>`;}

/* isi riwayat: ringkasan posisi pada waktu terpilih + daftar jam (dipakai layar riwayat host & kartu Home Crew) */
function histBody(t,k){
 const h=hs(),ago=h.ago,cleared=(t.cleared||{})[k],m=modeOf(t,k),nm_=PEOPLE[k].n;
 let at='',rows='';
 if(cleared){rows=`<div class="t-cap c2">${nm_} menghapus riwayat lokasinya.</div>`;}
 else{
  const g=(HIST[k]||{}).g||[],gp=gapAt(k,ago),p=posAt(t,k,ago);
  at=!ago?`<div class="t-sub b">Sekarang · ${m==='off'?'berbagi dijeda':WHERE[k]}</div>`
    :gp?`<div class="t-sub b">${cap(agoTxt(ago))} · ${nm_} menjeda berbagi lokasi</div>`
    :p?`<div class="t-sub b">${cap(agoTxt(ago))} · ${p.n}${p.out?' <span class="t-cap c2">(di luar area peta)</span>':''}</div>`
    :`<div class="t-sub b">${cap(agoTxt(ago))} · belum ada data</div>`;
  const items=[...hpts(t,k).filter(x=>x.a<=ago||x===p).map(x=>({a:x.a,h:`<div class="tl"><span class="tm">${hm(x.a)}</span><span class="grow"><span class="t-sub b" style="display:block">${x.n}</span><span class="t-cap c2">${x.out?'Di luar area peta':x.ck?'Check-in':'Live'}</span></span></div>`})),
   ...stList(t,k).filter(x=>x.a<=ago).map(x=>({a:x.a+.25,h:`<div class="tl st"><span class="tm">${hm(x.a)}</span><span class="grow"><span class="t-sub b" style="display:block">“${esc(x.text)}”</span><span class="t-cap c2">Status</span></span></div>`})),
   ...g.filter(x=>x[0]<=ago).map(x=>({a:x[0]+.5,h:`<div class="tl gap"><span class="tm">${hm(x[1])}–${hm(x[0]).replace('Kemarin ','')}</span><span class="grow"><span class="t-sub b" style="display:block">Berbagi dijeda</span><span class="t-cap c2">Tidak ada data di rentang ini</span></span></div>`}))]
   .sort((a,b)=>a.a-b.a);
  rows=items.length?items.map(x=>x.h).join(''):`<div class="t-cap c2">${m==='checkin'?'Belum ada check-in.':'Belum ada data.'}</div>`;
 }
 return `${at}${m==='off'&&!cleared?`<div class="t-cap" style="color:var(--warning)">${nm_} sedang menjeda berbagi lokasi. Yang tampil hanya titik sebelum dijeda.</div>`:''}<div class="tls">${rows}</div>`;}

/* kartu riwayat versi Home Crew: bisa dilipat (lihat ghClosed di riwayat.js) */
function histCard(t,k){
 const h=hs(),ago=h.ago,m=modeOf(t,k),nm_=PEOPLE[k].n,who=histWho(t);
 const pick=who.length>1?`<div class="row" style="flex-wrap:wrap;gap:8px">${who.map(x=>`<button class="selchip ${x===k?'on':''}" data-act="histWho" data-id="${x}">${PEOPLE[x].n}</button>`).join('')}</div>`:'';
 const chips=`<div class="row" style="flex-wrap:wrap;gap:8px">${AG.map(a=>`<button class="selchip ${ago===a[0]?'on':''}" data-act="histAgo" data-v="${a[0]}">${a[1]}</button>`).join('')}</div>`;
 return `<div class="card stack" style="gap:10px"><div class="row" style="gap:8px"><span class="t-head grow">Riwayat lokasi · ${nm_}</span>${modePill(m)}${histInfo}</div>
 ${pick}${chips}<div class="stack" style="gap:10px">${histBody(t,k)}</div>
 ${isGuest()?`<button class="link t-foot" data-act="ghToggle">Tutup riwayat</button>`:''}</div>`;}

/* ---------- pilihan peran host saat buat trip ---------- */
const HM=[['tour','Tour Leader','Ikut perjalanan. Posisimu terlihat oleh peserta.'],['remote','Remote Host','Mengatur dari jauh. Posisimu tidak dibagikan.']];
const hmRow=(o,on,act)=>`<button class="li" data-act="${act}" data-v="${o[0]}" aria-pressed="${on}"><span class="grow"><span class="t-sub b" style="display:block">${o[1]}</span><span class="t-cap c2">${o[2]}</span></span><span class="radio ${on?'on':''}"></span></button>`;
const hostModeField=f=>`<div class="field"><label>Peranmu di trip ini</label><div class="list">${HM.map(o=>hmRow(o,(f.mode||'tour')===o[0],'cmode')).join('')}</div>${f.mode==='remote'?`<div class="t-cap c2" style="margin-top:6px">Sebagai Remote Host kamu tidak ikut jalan. Undang minimal satu peserta setelah trip dibuat.</div>`:''}</div>`;
const hostModeCard=t=>`<div class="caps">Perananmu sebagai host</div><div class="list">${HM.map(o=>hmRow(o,(t.hostMode||'tour')===o[0],'hostMode')).join('')}</div>`;

/* ---------- Home Crew ---------- */
function crewSection(t){const host=isHost(),me=S.me;const list=(t.guests||[]).filter(g=>host||g.for===me);
 return `<div class="caps">${host?'Home Crew':'Dipantau oleh'}</div>
 ${list.length?`<div class="list">${list.map(g=>`<div class="li">${av(g.k,1)}<span class="grow"><span class="t-sub b" style="display:block">${PEOPLE[g.k].n}</span><span class="t-cap c2">Home Crew · memantau ${g.for===me?'kamu':PEOPLE[g.for].n}</span></span><button class="mini danger" data-act="crewRevoke" data-id="${g.k}">Cabut</button></div>`).join('')}</div>`:`<div class="t-cap c2">${host?'Belum ada Home Crew.':'Belum ada yang memantau kamu.'}</div>`}
 <button class="es-btn es-soft" style="flex:none;min-height:46px" data-act="sheet" data-s="crew">${ic(P.users,'#0072b1',16)}${host?'Undang Home Crew':'Undang keluarga untuk memantau aku'}</button>
 ${note('Home Crew tidak ikut perjalanan. Mereka hanya melihat posisi, riwayat, baterai, dan kegiatan hari ini dari orang yang mereka pantau, dan tidak bisa meneruskan peta.',P.eyeOff)}`;}

SH.crew=()=>{const t=T(),host=isHost();const opts=crew(t).filter(k=>!t.pending.includes(k));
 const w=S.cw=S.cw||{};if(!host)w.for=S.me;else if(!opts.includes(w.for))w.for=opts.find(k=>k!==S.me)||opts[0];
 const link='netra.app/hc/'+('HC'+t.id.slice(0,3)+w.for+'7K').toUpperCase();
 return {title:'Undang Home Crew',sub:host?'Pilih orang yang akan dipantau, lalu bagikan link.':'Keluarga yang kamu undang bisa melihat posisimu.',body:`<div class="stack">
  ${host?`<div class="field"><label>Memantau siapa?</label><div class="row" style="flex-wrap:wrap;gap:8px">${opts.map(k=>`<button class="selchip ${w.for===k?'on':''}" data-act="crewFor" data-id="${k}">${PEOPLE[k].n}</button>`).join('')}</div></div>`:''}
  <div class="oid"><span class="t-sub b">${link}</span><button class="copy" data-act="crewCopy">${ic(P.copy,'#0089d0',14)}Salin</button></div>
  <div class="row" style="gap:8px"><button class="es-btn es-lime" data-act="crewWa">${ic(P.chat,'#0a1a3c',18)}WhatsApp</button><button class="es-btn es-soft" data-act="crewJoin">${ic(P.users,'#0072b1',18)}Simulasi: link dibuka</button></div>
  <div class="t-cap c2">Link ini hanya untuk <b>${w.for===S.me?'kamu':PEOPLE[w.for].n}</b> dan hanya bisa dipakai satu orang. Penerima harus punya aplikasi NETRA dan login. ${PEOPLE[w.for].n} akan mendapat notifikasi saat link dipakai, dan bisa mencabut kapan saja.</div></div>`};};
SH.crewwa=()=>{const t=T(),w=S.cw;return {title:'Pesan WhatsApp',sub:'Pratinjau pesan yang dikirim ke keluarga',body:`<div class="stack"><div class="chatbubble">Pantau ${w.for===S.me?'aku':PEOPLE[w.for].n} selama trip <b>${esc(t.name)}</b> lewat NETRA TripSync. Buka link ini dengan aplikasi NETRA.<br><span class="cp b">netra.app/hc/${('HC'+t.id.slice(0,3)+w.for+'7K').toUpperCase()}</span></div>
 ${bp('Kirim','data-act="closeToast" data-msg="Link Home Crew dikirim (simulasi)."')}${bs('Simulasi: link dibuka','data-act="crewJoin"')}</div>`};};

const demoRow=t=>t.id==='jpkr'?`<div class="caps">Demo prototype · lihat sebagai</div><div class="row" style="flex-wrap:wrap;gap:8px">${['R','D','B','S',...(t.guests||[]).map(g=>g.k)].map(k=>`<button class="selchip ${S.me===k?'on':''}" data-act="viewAs" data-id="${k}">${PEOPLE[k].n}${guestRow(t,k)?' · Home Crew':''}</button>`).join('')}</div>`:'';

/* ---------- tab Squad (menggantikan versi lama) ---------- */
function privacyBlock(t){const me=S.me;return `<div class="caps">Privasi lokasi kamu</div>
 <div class="list">${[['live','Live','Posisi diperbarui otomatis selama trip berlangsung'],['checkin','Check-in saja','Posisi hanya dibagikan saat kamu menekan Check-in'],['off','Jeda berbagi lokasi','Squad tidak melihat posisimu']].map(o=>`<button class="li" data-act="share" data-v="${o[0]}"><span class="grow"><span class="t-sub b" style="display:block">${o[1]}</span><span class="t-cap c2">${o[2]}</span></span><span class="radio ${t.share[me]===o[0]?'on':''}"></span></button>`).join('')}</div>
 <button class="es-btn es-soft" style="flex:none;min-height:46px" data-act="histClear">${ic(P.out,'#0072b1',16)}Hapus riwayat lokasiku</button>
 ${note('Lokasi hanya terlihat oleh anggota trip ini dan berhenti dibagikan otomatis saat trip selesai. Riwayat hanya bisa dilihat host dan Home Crew yang kamu undang.',P.lock)}`;}
function tabSquad(t){const me=S.me,rm=remote(t,me);return {html:`
 ${myStatusCard(t)}
 ${esimNudge(t)}
 <div class="list">${t.members.map(k=>{const wait=t.pending.includes(k);const role=roleOf(t,k);
  return `<button class="li" ${isHost()&&k!==me?`data-act="sheet" data-s="member" data-id="${k}"`:k!==me&&!wait&&!remote(t,k)?`data-act="call" data-id="${k}"`:''}>${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${nm(k)}</span><span class="t-cap c2">${wait?'Diundang · belum membuka link':remote(t,k)?role+' · tidak ikut jalan':role+' · '+ML[t.share[k]]}</span>${k===me?'':stLine(t,k)}</span>${k===t.host?'<span class="pill warn">Host</span>':ic(isHost()?P.chev:P.phone,'#8a92a6',18)}</button>`;}).join('')}</div>
 <button class="es-btn es-soft" style="flex:none;min-height:46px" data-act="copyLink">${ic(P.link,'#0072b1',16)}Salin link undangan</button>
 ${isHost()?hostModeCard(t):''}
 ${crewSection(t)}
 ${rm?note('Kamu Remote Host: posisimu tidak dibagikan. Kamu tetap bisa mengatur itinerary dan melihat posisi serta riwayat peserta.',P.eyeOff):privacyBlock(t)}
 ${demoRow(t)}
 ${t.id==='jpkr'&&!t.pending.includes('Y')?`<button class="card row" style="text-align:left;border-style:dashed" data-act="switchMe">${ib('users',1)}<span class="grow"><span class="t-sub b" style="display:block">Demo: lihat sebagai ${me==='R'?'Yoga (anggota)':'Raka (host)'}</span><span class="t-cap c2">Hanya untuk prototype</span></span></button>`:''}`,
 bar:`<button class="btn" style="background:var(--error-soft);color:var(--error)" data-act="sheet" data-s="leave">${ic(P.out,'#d92d2d',18)}Keluar dari trip</button>`};}

/* ---------- tampilan Home Crew ---------- */
function guestView(t){const g=guestRow(t),k=g.for,m=modeOf(t,k),h=hs();h.k=k;
 const ev=t.days[1]||[],nxt=ev.find(e=>e.t>'13.20');
 const upd=(t.updates||[]).map((u,i)=>({...u,k:t.id+'u'+i})).filter(u=>(u.to||[]).includes(S.me)&&!(S.seen||{})[u.k]).slice(-1)[0];
 const pin=m==='off'?'':`<span class="pin" data-act="pinOpen" data-id="${k}" style="left:${POS[k][0]}%;top:${POS[k][1]}%">${stBubble(t,k)}${av(k)}<span class="tg">${m==='live'?'Live':'Check-in'}</span></span>`;
 const st=m==='live'?'Live · '+WHERE[k]:m==='checkin'?'Check-in · '+WHERE[k]:'Menjeda berbagi lokasi';
 return page(hdr(esc(t.name)),`
 <div class="trip-hero cv${t.cover}"><div class="row">${flags(t.countries,28)}<span class="grow"></span><span class="pill lime">Home Crew</span></div><div class="row" style="align-items:baseline;gap:8px"><span class="t-title2">${range(t)}</span><span class="t-cap">· Hari 1 dari ${nDays(t)}</span></div><div class="t-cap" style="opacity:.9">Kamu memantau ${PEOPLE[k].n} dari rumah.</div></div>
 ${upd?`<div class="banner">${ic(P.bell,'#0089d0',18)}<span><b>${PEOPLE[upd.by].n}</b> ${upd.text}.</span><button class="link t-foot" data-act="ackUpdate" data-k="${upd.k}">Oke</button></div>`:''}
 <div class="card row" style="gap:12px">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${PEOPLE[k].n}</span><span class="t-cap c2" style="display:block">${st}</span><span class="t-cap c2">${m==='off'?'Posisi tidak diperbarui':'Terakhir update '+UPD[k]}</span>${stLine(t,k)}${mpFor(t,k)}</span>${BAT[k]!=null?`<span class="batw"><span class="bat ${BAT[k]<=30?'low':''}"><i style="width:${BAT[k]}%"></i></span><span class="t-cap b">${BAT[k]}%</span></span>`:''}</div>
 ${BAT[k]!=null&&BAT[k]<=30?`<div class="es-note" style="background:var(--warning-soft);color:var(--warning)">${ic(P.alert,'#b25e00',16)}Baterai ${PEOPLE[k].n} tinggal ${BAT[k]}%.</div>`:''}
 <div class="map" data-rm>${(rmSet(rmGuest(t,k)),'')}${mapBg}${pin}${trailSvg(t,k,S.ghOpen?h.ago:0)}${ghost(t,k,S.ghOpen?h.ago:0)}</div>
 ${S.ghOpen?histCard(t,k):ghClosed(t,k)}
 <div class="caps">Kegiatan hari ini · Hari 1</div>
 <div class="list">${ev.length?ev.map(e=>`<div class="li"><span class="t-sub b" style="width:54px;flex:none">${e.t}</span><span class="grow"><span class="t-sub b" style="display:block">${esc(e.n)}</span><span class="t-cap c2">${esc(e.s||'')}</span></span>${e.t<='13.20'?ic(P.check,'#0e8a45',18,3):e===nxt?'<span class="pill soft">Berikutnya</span>':''}</div>`).join(''):`<div class="li t-cap c2">Belum ada kegiatan.</div>`}</div>
 ${note('Posisimu tidak dibagikan, dan peta ini tidak bisa diteruskan ke orang lain. Pemantauan berhenti otomatis saat trip selesai.',P.eyeOff)}
 ${demoRow(t)}`,
 `<button class="btn" style="background:var(--error-soft);color:var(--error)" data-act="guestLeave">Berhenti memantau ${PEOPLE[k].n}</button>`);}

/* ---------- aksi ---------- */
const PERAN_A={
 cmode(d){S.form.mode=d.v;refresh();},
 hostMode(d){if(!isHost())return;const t=T();if((t.hostMode||'tour')===d.v)return;
  if(d.v==='remote'&&!joined(t).some(k=>k!==t.host)){toast('Remote Host butuh minimal satu peserta yang sudah bergabung.');return;}
  t.hostMode=d.v;logUpdate(t,d.v==='remote'?'sekarang jadi Remote Host dan tidak ikut jalan':'sekarang jadi Tour Leader dan ikut perjalanan');
  refresh();toast('Peranmu: '+(d.v==='remote'?'Remote Host':'Tour Leader')+'.');},
 histAgo(d){hs().ago=+d.v;refresh();},
 histWho(d){hs().k=d.id;refresh();},
 histClear(){const t=T();(t.cleared=t.cleared||{})[S.me]=true;refresh();toast('Riwayat lokasimu dihapus.');},
 crewFor(d){(S.cw=S.cw||{}).for=d.id;drawSheet();},
 crewFor2(d){S.cw={for:d.id};openSheet('crew');},
 crewCopy(){const t=T(),w=S.cw;navigator.clipboard?.writeText('netra.app/hc/'+('HC'+t.id.slice(0,3)+w.for+'7K').toUpperCase()).catch(()=>{});toast('Link Home Crew disalin.');},
 crewWa(){openSheet('crewwa');},
 crewJoin(){const t=T(),w=S.cw,used=(t.guests||[]).map(g=>g.k),k=GUESTS.find(x=>!used.includes(x));
  if(!k){closeSheet();toast('Contoh Home Crew sudah terpakai semua (prototype).');return;}
  (t.guests=t.guests||[]).push({k,for:w.for});(t.updates=t.updates||[]).push({by:k,text:'bergabung sebagai Home Crew dan bisa melihat posisimu',to:[w.for]});
  closeSheet();refresh();toast(PEOPLE[k].n+' bergabung sebagai Home Crew '+(w.for===S.me?'kamu':PEOPLE[w.for].n)+'.');},
 crewRevoke(d){const t=T(),g=guestRow(t,d.id);if(!g||!(isHost()||g.for===S.me))return;t.guests=t.guests.filter(x=>x.k!==d.id);refresh();toast(PEOPLE[d.id].n+' dicabut dari Home Crew.');},
 guestLeave(){const t=T(),g=guestRow(t);if(!g)return;t.guests=t.guests.filter(x=>x.k!==S.me);S.me='R';S.tab='squad';refresh();toast('Kamu berhenti memantau '+PEOPLE[g.for].n+'.');},
 viewAs(d){S.me=d.id;S.day=1;S.hist=null;refresh();toast('Sekarang melihat sebagai '+PEOPLE[d.id].n+'.');}
};

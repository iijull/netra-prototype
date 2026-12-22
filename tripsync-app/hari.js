/* ================= TAMBAH / UBAH HARI TRIP (host & co-host) ================= */
const MAXH=30;
const dayLbl=(t,i)=>{const d=dayDate(t,i);return DAYNAME[d.getDay()]+' '+d.getDate()+' '+MON[d.getMonth()];};
/* hari tambahan bisa dibatasi untuk anggota tertentu: t.only[hari]=[kode anggota]. Host & co-host selalu melihat semua hari. */
const canPlanFor=(t,k)=>t.host===k||t.co.includes(k);
const inDay=(t,day,k)=>!t.only||!t.only[day]||t.only[day].includes(k);
const visDays=(t,k=S.me)=>{const n=nDays(t),a=[];for(let d=1;d<=n;d++)if(canPlanFor(t,k)||inDay(t,d,k))a.push(d);return a.length?a:[1];};
/* trip sebagaimana terlihat oleh pengguna saat ini (tanggal akhir tidak membocorkan hari yang disembunyikan) */
const viewOf=t=>{if(canPlanFor(t,S.me))return t;const v=visDays(t);return {...t,end:addDays(t.start,v[v.length-1]-1)};};
const whoNames=(t,sel)=>sel.length===t.members.length?'semua anggota':new Intl.ListFormat('id').format(sel.map(k=>PEOPLE[k].n));
/* catatan perubahan yang dilihat anggota lain */
function logUpdate(t,text,to){(t.updates=t.updates||[]).push({by:S.me,text,to});}
function commitDates(t,ns,ne,n,old,gone){
 gone.forEach(d=>{delete t.days[d];if(t.only)delete t.only[d];});
 const sameStart=t.start===ns;
 t.n0=t.n0||old;t.start=ns;t.end=ne;
 if(S.day>n)S.day=n;
 logUpdate(t,n>old?`memperpanjang trip jadi ${n} hari (sampai ${dShort(ne)})`:n<old?`memendekkan trip jadi ${n} hari (sampai ${dShort(ne)})`:`mengubah tanggal trip jadi ${range(t)}`);
 closeSheet();refresh();toast('Tanggal trip diperbarui. Squad diberi tahu.');}
function applyDates(t,ns,ne){
 const n=span(ns,ne)+1,old=nDays(t);
 if(n>MAXH){toast('Maksimal '+MAXH+' hari per trip.');return;}
 const gone=Object.keys(t.days).map(Number).filter(d=>d>n&&t.days[d].length);
 if(n<old&&gone.length){S.trim={ns,ne,n,old,gone};openSheet('trim');return;}
 /* hari kosong yang terpotong ikut dibuang diam-diam */
 const empty=Object.keys(t.days).map(Number).filter(d=>d>n);
 commitDates(t,ns,ne,n,old,empty);}

SH.trim=()=>{const t=T(),z=S.trim;const lines=z.gone.map(d=>`Hari ${d} · ${t.days[d].length} kegiatan`);
 return {title:'Hapus hari yang terpotong?',sub:`Trip dipendekkan dari ${z.old} jadi ${z.n} hari.`,body:`<div class="stack">
  <div class="banner warn">${ic(P.alert,'#b36b00',18)}<span>Kegiatan di hari ini ikut terhapus: <b>${lines.join(', ')}</b>.</span></div>
  <button class="btn" style="background:var(--error-soft);color:var(--error)" data-act="trimYes">Hapus dan pendekkan trip</button>${bs('Batal','data-act="closeSheet"')}</div>`};};

SH.who=()=>{const t=T(),w=S.addw;const others=t.members.filter(k=>k!==t.host);
 return {title:w.edit?`Siapa yang ikut Hari ${w.day}?`:`Siapa yang ikut di Hari ${w.day}?`,sub:`${dayLbl(t,w.day)} · hanya anggota terpilih yang melihat hari ini.`,body:`<div class="stack">
 <div class="list">${t.members.map(k=>{const host=k===t.host;const on=host||w.sel.includes(k);return `<button class="li" ${host?'':`data-act="whoTog" data-id="${k}"`} aria-pressed="${on}">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${nm(k)}</span><span class="t-cap c2">${host?'Host · selalu ikut':t.co.includes(k)?'Co-host':'Anggota'}</span></span>${check(on)}</button>`;}).join('')}</div>
 <div class="t-cap c2">${w.sel.length===others.length?'Semua anggota ikut.':`${w.sel.length} dari ${others.length} anggota lain ikut. Yang tidak dipilih tidak melihat hari ini dan tidak diberi tahu.`}</div>
 ${bp(w.edit?'Simpan peserta':`Tambah Hari ${w.day}`,'data-act="whoSave"')}${bs('Batal','data-act="closeSheet"')}</div>`};};

function pushDay(t,n,sel){
 t.n0=t.n0||n-1;t.end=addDays(t.end,1);S.day=n;
 const all=sel.length>=t.members.length;
 if(!all){(t.only=t.only||{})[n]=[...sel];}
 logUpdate(t,all?`menambah Hari ${n} (${dayLbl(t,n)})`:`menambah Hari ${n} (${dayLbl(t,n)}) untuk ${whoNames(t,sel)}`,all?undefined:sel);
 refresh();const hs=document.querySelector('#app .hscroll.days');if(hs)hs.scrollTo({left:hs.scrollWidth,behavior:'smooth'});
 toast(all?`Hari ${n} ditambahkan. Squad diberi tahu.`:`Hari ${n} ditambahkan untuk ${sel.length-(sel.includes(t.host)?1:0)} anggota terpilih.`);}

const HARI_A={
 addDay(){if(!canPlan())return;const t=T(),n=nDays(t)+1;
  if(n>MAXH){toast('Maksimal '+MAXH+' hari per trip.');return;}
  const others=t.members.filter(k=>k!==t.host);
  if(!others.length){pushDay(t,n,t.members);return;}
  S.addw={day:n,sel:[...others],edit:false};openSheet('who');},
 who(){const t=T(),day=S.day;if(!canPlan())return;S.addw={day,sel:(t.only&&t.only[day]?t.only[day]:t.members).filter(k=>k!==t.host),edit:true};openSheet('who');},
 whoTog(d){const w=S.addw,i=w.sel.indexOf(d.id);i<0?w.sel.push(d.id):w.sel.splice(i,1);drawSheet();},
 whoSave(){const t=T(),w=S.addw,sel=[t.host,...w.sel];
  if(!w.edit){closeSheet();pushDay(t,w.day,sel);return;}
  const all=sel.length>=t.members.length;if(all){if(t.only)delete t.only[w.day];}else{(t.only=t.only||{})[w.day]=sel;}
  logUpdate(t,`mengubah peserta Hari ${w.day}: ${whoNames(t,sel)}`,all?undefined:sel);
  closeSheet();refresh();toast('Peserta Hari '+w.day+' diperbarui.');},
 viewAs(d){S.me=d.id;S.day=1;refresh();toast('Sekarang melihat sebagai '+PEOPLE[d.id].n+'.');},
 editDates(){if(!canPlan())return;const t=T();S.form={edit:t.id,name:t.name,countries:t.countries,cover:t.cover,start:t.start,end:t.end};A.openDates({v:'start'});},
 trimYes(){const z=S.trim,t=T();const gone=Object.keys(t.days).map(Number).filter(d=>d>z.n);commitDates(t,z.ns,z.ne,z.n,z.old,gone);},
 ackUpdate(d){(S.seen=S.seen||{})[d.k]=true;refresh();}
};

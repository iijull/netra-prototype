/* ================= TAMBAH / UBAH HARI TRIP (host & co-host) ================= */
const MAXH=30;
const dayLbl=(t,i)=>{const d=dayDate(t,i);return DAYNAME[d.getDay()]+' '+d.getDate()+' '+MON[d.getMonth()];};
/* catatan perubahan yang dilihat anggota lain */
function logUpdate(t,text){(t.updates=t.updates||[]).push({by:S.me,text});}
function commitDates(t,ns,ne,n,old,gone){
 gone.forEach(d=>delete t.days[d]);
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

const HARI_A={
 addDay(){if(!canPlan())return;const t=T(),n=nDays(t);
  if(n>=MAXH){toast('Maksimal '+MAXH+' hari per trip.');return;}
  t.n0=t.n0||n;t.end=addDays(t.end,1);S.day=n+1;
  logUpdate(t,`menambah Hari ${n+1} (${dayLbl(t,n+1)})`);
  refresh();const h=document.querySelector('#app .hscroll.days');if(h)h.scrollTo({left:h.scrollWidth,behavior:'smooth'});
  toast(`Hari ${n+1} ditambahkan. Squad diberi tahu.`);},
 editDates(){if(!canPlan())return;const t=T();S.form={edit:t.id,name:t.name,countries:t.countries,cover:t.cover,start:t.start,end:t.end};A.openDates({v:'start'});},
 trimYes(){const z=S.trim,t=T();const gone=Object.keys(t.days).map(Number).filter(d=>d>z.n);commitDates(t,z.ns,z.ne,z.n,z.old,gone);},
 ackUpdate(d){(S.seen=S.seen||{})[d.k]=true;refresh();}
};

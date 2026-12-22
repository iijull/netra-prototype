/* ================= STATUS PESERTA (seperti Notes) =================
   Semua peserta (termasuk Tour Leader, Remote Host, Co-host) bisa menulis kabar singkat + jam update.
   Tampil di bubble atas pin peta, daftar Squad, kartu Home Crew, dan riwayat. Tidak bergantung pada mode lokasi.
   Pudar setelah 3 jam, hilang setelah 24 jam. Hanya "Aku aman" yang memberi notifikasi ke Home Crew. */
const ST_DEF=['Aku aman','Lagi makan','Lagi istirahat','Lagi antre','Otw titik kumpul','Telat 10 menit','Sinyal jelek','Lagi di perjalanan'];
const ST_UMRAH=['Aku aman','Lagi tawaf','Lagi sai','Lagi sholat','Di Masjid','Lagi istirahat','Otw titik kumpul','Sinyal jelek'];
const ST_ALL=[['Kabar diri',['Aku aman','Lagi istirahat','Capek, butuh jeda','Kurang enak badan']],['Lagi apa',['Lagi makan','Lagi ngopi','Lagi belanja','Lagi antre','Lagi foto-foto','Lagi di perjalanan','Di hotel','Di bandara']],['Koordinasi',['Otw titik kumpul','Sudah sampai','Telat 10 menit','Tunggu dulu','Lagi jalan sendiri dulu']],['Teknis',['Sinyal jelek','Baterai hampir habis']]];
const ST_ALL_UMRAH=['Lagi tawaf','Lagi sai','Lagi sholat','Di Masjid','Lagi ziarah','Di bus rombongan','Lagi ibadah'];
const stList=(t,k)=>(t.status||{})[k]||[];
const stNow=(t,k)=>stList(t,k).filter(x=>x.a<1440).sort((a,b)=>a.a-b.a)[0]||null;
const stAgo=a=>a<1?'baru saja':a<60?a+' menit lalu':a<1440?Math.round(a/60)+' jam lalu':'kemarin';
const stCut=(s,n)=>s.length>n?s.slice(0,n-1).trimEnd()+'…':s;
const stBubble=(t,k)=>{const s=stNow(t,k);return s?`<span class="sbub ${s.a>=180?'old':''}"><span>${esc(stCut(s.text,44))}</span></span>`:'';};
const stLine=(t,k)=>{const s=stNow(t,k);return s?`<span class="stline ${s.a>=180?'old':''}">“${esc(s.text)}” · ${stAgo(s.a)}</span>`:'';};
const isUmrah=t=>t.countries.includes('sa');
function stChips(t,all){
 if(all){const g=ST_ALL.map(x=>[x[0],x[1]]);if(isUmrah(t))g.unshift(['Umrah dan haji',ST_ALL_UMRAH]);return g;}
 let base=[...(isUmrah(t)?ST_UMRAH:ST_DEF)];const r=S.stRecent;
 if(r&&r!=='Aku aman'){base=base.filter(x=>x!==r);base.splice(1,0,r);}
 return [['',base.slice(0,8)]];}
function myStatusCard(t){const k=S.me,s=stNow(t,k);
 return `<button class="card row stcard" data-act="stOpen" style="text-align:left">${av(k,1)}<span class="grow"><span class="t-cap c2" style="display:block">Status kamu</span>${s?`<span class="t-sub b" style="display:block">“${esc(s.text)}”</span><span class="t-cap c2">${stAgo(s.a)} · hilang otomatis dalam 24 jam</span>`:`<span class="t-sub b c2" style="display:block">Belum ada status</span><span class="t-cap c2">Kabari squad dan Home Crew-mu</span>`}</span><span class="mini pri">${s?'Ubah':'Tulis'}</span></button>`;}

SH.status=()=>{const t=T(),k=S.me,x=S.stx||(S.stx={text:'',all:false}),cur=stNow(t,k),w=watchersOf(t,k).length;
 const groups=stChips(t,x.all);
 const chip=c=>`<button class="selchip ${x.text===c?'on':''}" data-act="stPick" data-v="${esc(c)}">${c==='Aku aman'?ic(P.bell,x.text===c?'#fff':'#0089d0',15):''}${esc(c)}</button>`;
 return {title:'Status kamu',sub:'Terlihat oleh squad'+(w?' dan Home Crew-mu':'')+'. Hilang otomatis setelah 24 jam.',body:`<div class="stack">
  <div class="field"><input class="input" data-bind="stx.text" maxlength="60" placeholder="Tulis kabarmu, misal: Lagi antre Senso-ji" value="${esc(x.text).replace(/"/g,'&quot;')}" autocomplete="off"><div class="t-cap c3" id="stCnt" style="text-align:right;margin-top:4px">${x.text.length}/60</div></div>
  ${groups.map(g=>`${g[0]?`<div class="caps">${g[0]}</div>`:''}<div class="row" style="flex-wrap:wrap;gap:8px">${g[1].map(chip).join('')}${!x.all&&!g[0]?`<button class="selchip" style="border-style:dashed;color:var(--link-strong)" data-act="stAll">Lihat semua</button>`:''}</div>`).join('')}
  <div class="t-cap c2" id="stHint">${x.text==='Aku aman'&&w?`${ic(P.bell,'#0089d0',14)} Home Crew-mu akan mendapat notifikasi.`:w?'Hanya “Aku aman” yang mengirim notifikasi ke Home Crew-mu.':''}</div>
  ${bp('Perbarui status','data-act="stSave" id="stBtn"',!x.text.trim())}
  ${cur?bs('Hapus status saya','data-act="stClear"'):''}</div>`};};

document.addEventListener('input',e=>{if(e.target.dataset.bind!=='stx.text')return;const v=e.target.value,c=document.getElementById('stCnt'),b=document.getElementById('stBtn');
 if(c)c.textContent=v.length+'/60';if(b)b.disabled=!v.trim();});

SH.pin=p=>{const t=T(),k=p.id,me=S.me,self=k===me,m=modeOf(t,k),s=stNow(t,k);
 const canH=!self&&HIST[k]&&!remote(t,k)&&(isHost()||(isGuest()&&guestRow(t).for===k));
 const seeBat=BAT[k]!=null&&(self||canH);
 const where=m==='live'?WHERE[k]+' · Live':m==='checkin'?'Check-in · '+WHERE[k]:'Tidak berbagi lokasi';
 return {title:PEOPLE[k].n+(self?' (kamu)':''),sub:roleOf(t,k)+' · '+where,body:`<div class="stack">
  ${s?`<div class="card stack" style="gap:6px"><span class="t-cap c2">Status${s.a>=180?' · mungkin sudah tidak berlaku':''}</span><span class="t-body b" style="word-break:break-word">“${esc(s.text)}”</span><span class="t-cap c2">${stAgo(s.a)} · ${hm(s.a)}</span></div>`:`<div class="card t-cap c2">${self?'Kamu belum menulis status.':PEOPLE[k].n+' belum menulis status.'}</div>`}
  ${m!=='off'?`<div class="row t-cap c2" style="gap:6px">${ic(P.pin,'#8a92a6',14)}Terakhir update ${UPD[k]||'baru saja'}${seeBat?` · Baterai ${BAT[k]}%`:''}</div>`:`<div class="row t-cap c2" style="gap:6px">${ic(P.eyeOff,'#8a92a6',14)}${PEOPLE[k].n} menjeda berbagi lokasi</div>`}
  ${self?`<button class="es-btn es-pri" data-act="stOpen">${ic(P.chat,'#fff',18)}${s?'Ubah status':'Tulis status'}</button>`
   :`<div class="row" style="gap:8px"><button class="es-btn es-soft" data-act="call" data-id="${k}">${ic(P.phone,'#0072b1',18)}Telepon</button>${m!=='off'?`<button class="es-btn es-soft" data-act="closeToast" data-msg="Rute ke posisi ${PEOPLE[k].n} dibuka di Maps (simulasi).">${ic(P.nav,'#0072b1',18)}Rute ke sini</button>`:''}</div>
   ${canH?`<button class="es-btn es-lime" data-act="pinHist" data-id="${k}">${ic(P.route,'#0a1a3c',18)}Lihat riwayat ${PEOPLE[k].n}</button>`:''}`}
  </div>`};};

const STATUS_A={
 pinOpen(d){openSheet('pin',{id:d.id});},
 pinHist(d){closeSheet();S.hist={k:d.id,ago:60};if(!isGuest())S.tab='map';refresh();setTimeout(()=>{const e=document.querySelector('#app .page [data-act="histAgo"]');if(e)e.closest('.card')?.scrollIntoView({behavior:'smooth',block:'start'});},60);},
 stOpen(){const cur=stNow(T(),S.me);S.stx={text:cur?cur.text:'',all:false};openSheet('status');},
 stPick(d){S.stx.text=d.v;drawSheet();},
 stAll(){S.stx.all=true;drawSheet();},
 stSave(){const t=T(),k=S.me,text=(S.stx.text||'').trim().slice(0,60);if(!text)return;
  const l=(t.status=t.status||{})[k]=t.status[k]||[];l.forEach(e=>{e.a+=1;});l.unshift({a:0,text});
  S.stRecent=text;const w=watchersOf(t,k).map(g=>g.k),aman=text==='Aku aman'&&w.length;
  if(aman)(t.updates=t.updates||[]).push({by:k,text:'mengabari “Aku aman”',to:w});
  closeSheet();refresh();toast('Status diperbarui.'+(aman?' Home Crew diberi tahu.':''));},
 stClear(){const t=T(),k=S.me;t.status=t.status||{};t.status[k]=stList(t,k).filter(e=>e.a>=1440);closeSheet();refresh();toast('Status dihapus.');}
};

/* ================= NETRA Power: nudge eSIM di tab Squad =================
   Host melihat siapa di squad yang belum punya eSIM, lalu bisa membelikan
   (lewat alur hadiah NETRA) atau mengirim link beli. Tanpa data, lokasi orang
   itu tidak bisa dibagikan ke squad. Hanya ada di NETRA Power. */

/* status eSIM demo. Sasa ikut status dari aplikasi induk kalau tersedia (none | link | paid) */
const NG_BASE={R:'ok',D:'ok',B:'ok',S:'none'};
function ngPw(){try{return parent&&parent.__pwState||null;}catch(e){return null;}}
function ngSt(k){if(k==='S'){const p=ngPw();return p?({paid:'ok',link:'link',none:'none'})[p.sasa]||'none':(S.ngS||'none');}return NG_BASE[k]||'ok';}
const ngWho=t=>(t.id==='jpkr'?['R','D','B','S']:[]).filter(k=>t.members.includes(k));

function esimNudge(t){
 if(!isHost()||t.id!=='jpkr')return '';
 const who=ngWho(t),ok=who.filter(k=>ngSt(k)==='ok').length,miss=who.filter(k=>ngSt(k)!=='ok');
 const row=k=>{const s=ngSt(k),n=PEOPLE[k].n;
  const tag=s==='ok'?'<span class="pill ok">Siap</span>'
   :s==='link'?`<button class="mini" data-act="sheet" data-s="esim" data-id="${k}">Link terkirim</button>`
   :`<button class="mini lime" data-act="sheet" data-s="esim" data-id="${k}">Bantu</button>`;
  return `<div class="li ng-row">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${n}${k===S.me?' (kamu)':''}</span><span class="t-cap c2">${s==='ok'?'eSIM Jepang–Korea siap':s==='link'?'Menunggu '+n+' membeli':'Belum punya eSIM · lokasinya belum bisa dibagikan'}</span></span>${tag}</div>`;};
 return `<div class="card stack ng-card" style="gap:10px"><div class="row" style="gap:8px">${ib('sim',1)}<span class="grow"><span class="t-head" style="display:block">Kesiapan eSIM squad</span><span class="t-cap c2">${ok} dari ${who.length} sudah punya data untuk trip ini</span></span></div>
 <div class="list">${who.map(row).join('')}</div>
 ${miss.length?`<div class="es-note" style="background:var(--warning-soft);color:var(--warning)">${ic(P.alert,'#b25e00',16)}Tanpa data, ${miss.map(k=>PEOPLE[k].n).join(' & ')} tidak muncul di peta squad.</div>`:`<div class="es-note" style="background:var(--success-soft);color:var(--success)">${ic(P.check,'#0e8a45',16,3)}Semua siap. Squad bisa saling terlihat saat trip.</div>`}</div>`;}

SH.esim=p=>{const k=p.id,n=PEOPLE[k].n,link=ngSt(k)==='link';
 return {title:`Bantu ${n} dapat eSIM`,sub:link?'Link beli sudah dikirim. Kamu masih bisa membelikan langsung.':`${n} belum punya eSIM untuk Jepang–Korea`,body:`<div class="list">
 ${li('gift','Belikan sekarang','Jepang · Korea · Taiwan, 10 GB · 15 hari. Dikirim ke '+n+' sebagai hadiah',`data-act="ngBuy" data-id="${k}"`)}
 ${link?'':li('link','Kirim link beli ke '+n,n+' pilih dan bayar sendiri, paket sudah sama dengan squad',`data-act="ngLink" data-id="${k}"`)}
 ${li('bell','Ingatkan saja','Kirim pengingat lewat WhatsApp',`data-act="ngRemind" data-id="${k}"`)}</div>`};};

const NG_A={
 ngBuy(d){closeSheet();try{parent.postMessage({type:'power-buy-for',who:d.id,name:PEOPLE[d.id].n},'*');}catch(e){}toast('Membuka alur hadiah eSIM untuk '+PEOPLE[d.id].n+'.');},
 ngLink(d){if(d.id==='S'){S.ngS='link';const p=ngPw();if(p&&p.sasa!=='paid')p.sasa='link';}try{parent.postMessage({type:'power-link',who:d.id},'*');}catch(e){}closeSheet();refresh();toast('Link beli dikirim ke '+PEOPLE[d.id].n+' lewat WhatsApp.');},
 ngRemind(d){closeSheet();toast('Pengingat dikirim ke '+PEOPLE[d.id].n+'.');}
};

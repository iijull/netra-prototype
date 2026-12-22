/* ================= NETRA Power: kesiapan koneksi squad di tab Squad =================
   Satu sumber data dengan layar "Kesiapan squad" TripSync (t.esim). Status berasal dari:
   - pembelian eSIM di NETRA (ok / sudah beli / hadiah), dan
   - jawaban anggota saat gabung ("Koneksimu selama trip?": eSIM NETRA, Paket lain, Belum ada).
   Host hanya melihat status siap atau belum, bukan detail pembelian. Bisa disembunyikan.
   Hanya ada di NETRA Power. */

function ngPw(){try{return parent&&parent.__pwState||null;}catch(e){return null;}}
/* status efektif: Yoga ikut aksi dari Home (link / dibelikan) lewat state aplikasi induk */
function ngSt(t,k){
 const st=t.esim[k]||'none',p=ngPw();
 if(st==='none'){
  if(k==='Y'&&p){if(p.yoga==='paid')return 'gift';if(p.yoga==='link')return 'link';}
  if((S.ngL||{})[k])return 'link';
 }
 return st;}
const ngReady=st=>st==='ok'||st==='other';

function esimNudge(t){
 if(!isHost()||t.id!=='jpkr')return '';
 const who=crew(t),sts=who.map(k=>[k,ngSt(t,k)]),ok=sts.filter(x=>ngReady(x[1])).length;
 if(S.ngHide)return `<button class="card row ng-off" data-act="ngShow"><span class="grow t-sub b">Kesiapan koneksi squad · ${ok} dari ${who.length} siap</span><span class="t-foot link">Tampilkan</span></button>`;
 const row=([k,st])=>{const n=PEOPLE[k].n;
  const lbl=st==='link'?'Link beli terkirim · menunggu '+n:(ESIM[st]||ESIM.none)[0];
  const right=ngReady(st)?'<span class="pill ok">Siap</span>'
   :st==='bought'||st==='gift'?(S.reminded[k]?'<button class="mini" disabled>Terkirim</button>':`<button class="mini" data-act="remind" data-id="${k}">Ingatkan</button>`)
   :st==='link'?`<button class="mini" data-act="sheet" data-s="esim" data-id="${k}">Link terkirim</button>`
   :k===S.me?'':`<button class="mini lime" data-act="sheet" data-s="esim" data-id="${k}">Bantu</button>`;
  return `<div class="li ng-row">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${n}${k===S.me?' (kamu)':''}</span><span class="t-cap ${ngReady(st)?'cok':'c2'}">${lbl}</span></span>${right}</div>`;};
 return `<div class="card stack ng-card" style="gap:10px"><div class="row" style="gap:8px">${ib('sim',1)}<span class="grow"><span class="t-head" style="display:block">Kesiapan koneksi squad</span><span class="t-cap c2">${ok} dari ${who.length} sudah siap untuk trip ini</span></span><button class="link t-foot" data-act="ngHide">Sembunyikan</button></div>
 <div class="list">${sts.map(row).join('')}</div>
 <div class="t-cap c2">Status dari pembelian eSIM di NETRA dan jawaban anggota saat gabung. Kamu hanya melihat siap atau belum, bukan detail pembelian.</div></div>`;}

SH.esim=p=>{const k=p.id,n=PEOPLE[k].n,link=ngSt(T(),k)==='link';
 return {title:`Bantu ${n}`,sub:link?'Link beli sudah dikirim. Kamu masih bisa membelikan langsung.':`${n} belum menyiapkan koneksi untuk Jepang–Korea. Bisa jadi ${n} sudah punya cara lain; kamu yang memutuskan.`,body:`<div class="list">
 ${li('gift','Belikan sekarang','Jepang · Korea · Taiwan, 10 GB · 15 hari. Dikirim ke '+n+' sebagai hadiah',`data-act="ngBuy" data-id="${k}"`)}
 ${link?'':li('link','Kirim link beli ke '+n,n+' pilih dan bayar sendiri, paket sudah sama dengan squad',`data-act="ngLink" data-id="${k}"`)}
 ${li('bell','Ingatkan saja','Kirim pengingat lewat WhatsApp',`data-act="ngRemind" data-id="${k}"`)}</div>`};};

const NG_A={
 ngBuy(d){closeSheet();try{parent.postMessage({type:'power-buy-for',who:d.id,name:PEOPLE[d.id].n},'*');}catch(e){}toast('Membuka alur hadiah eSIM untuk '+PEOPLE[d.id].n+'.');},
 ngLink(d){(S.ngL=S.ngL||{})[d.id]=true;if(d.id==='Y'){const p=ngPw();if(p&&p.yoga!=='paid')p.yoga='link';}try{parent.postMessage({type:'power-link',who:d.id},'*');}catch(e){}closeSheet();refresh();toast('Link beli dikirim ke '+PEOPLE[d.id].n+' lewat WhatsApp.');},
 ngRemind(d){closeSheet();toast('Pengingat dikirim ke '+PEOPLE[d.id].n+'.');},
 ngHide(){S.ngHide=true;refresh();},
 ngShow(){S.ngHide=false;refresh();},
 connPick(d){S.conn=d.v;refresh();}
};

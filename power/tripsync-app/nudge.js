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
 if(S.ngHide)return `<button class="card row ng-off" data-act="ngShow"><span class="grow t-sub b">Squad data readiness · ${ok} of ${who.length} ready</span><span class="t-foot link">Show</span></button>`;
 const row=([k,st])=>{const n=PEOPLE[k].n;
  const lbl=st==='link'?'Buy link sent · waiting '+n:(ESIM[st]||ESIM.none)[0];
  const right=ngReady(st)?'<span class="pill ok">Ready</span>'
   :st==='bought'||st==='gift'?(S.reminded[k]?'<button class="mini" disabled>Sent</button>':`<button class="mini" data-act="remind" data-id="${k}">Remind</button>`)
   :st==='link'?`<button class="mini" data-act="sheet" data-s="esim" data-id="${k}">Link sent</button>`
   :k===S.me?'':`<button class="mini lime" data-act="sheet" data-s="esim" data-id="${k}">Help</button>`;
  return `<div class="li ng-row">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${n}${k===S.me?' (you)':''}</span><span class="t-cap ${ngReady(st)?'cok':'c2'}">${lbl}</span></span>${right}</div>`;};
 return `<div class="card stack ng-card" style="gap:10px"><div class="row" style="gap:8px">${ib('sim',1)}<span class="grow"><span class="t-head" style="display:block">Squad data readiness</span><span class="t-cap c2">${ok} of ${who.length} ready for this trip</span></span><button class="link t-foot" data-act="ngHide">Hide</button></div>
 <div class="list">${sts.map(row).join('')}</div>
 <div class="t-cap c2">Status comes from eSIM purchases on NETRA and members’ answers when joining. You only see ready or not, not purchase details.</div></div>`;}

SH.esim=p=>{const k=p.id,n=PEOPLE[k].n,link=ngSt(T(),k)==='link';
 return {title:`Help ${n}`,sub:link?'Buy link sent. You can still buy it for them.':`${n} hasn’t set up data for Japan–Korea yet. ${n} may already have another way; it’s your call.`,body:`<div class="list">
 ${li('gift','Buy it now','Japan · Korea · Taiwan, 10 GB · 15 days. Sent to '+n+' sebagai hadiah',`data-act="ngBuy" data-id="${k}"`)}
 ${link?'':li('link','Send a buy link to '+n,n+' picks and pays, with the same plan as the squad',`data-act="ngLink" data-id="${k}"`)}
 ${li('bell','Just remind them','Send a reminder on WhatsApp',`data-act="ngRemind" data-id="${k}"`)}</div>`};};

const NG_A={
 ngBuy(d){closeSheet();try{parent.postMessage({type:'power-buy-for',who:d.id,name:PEOPLE[d.id].n},'*');}catch(e){}toast('Opening the eSIM gift flow for '+PEOPLE[d.id].n+'.');},
 ngLink(d){(S.ngL=S.ngL||{})[d.id]=true;if(d.id==='Y'){const p=ngPw();if(p&&p.yoga!=='paid')p.yoga='link';}try{parent.postMessage({type:'power-link',who:d.id},'*');}catch(e){}closeSheet();refresh();toast('Buy link sent to '+PEOPLE[d.id].n+' on WhatsApp.');},
 ngRemind(d){closeSheet();toast('Reminder sent to '+PEOPLE[d.id].n+'.');},
 ngHide(){S.ngHide=true;refresh();},
 ngShow(){S.ngHide=false;refresh();},
 connPick(d){S.conn=d.v;refresh();}
};

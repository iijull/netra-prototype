/* ================= RIWAYAT LOKASI: sesuai permintaan, bukan kartu tetap =================
   Host tidak lagi melihat riwayat terus-menerus di tab Peta. Pintu masuk:
   1) "Lihat riwayat" di kartu pin, 2) menu peserta di tab Squad, 3) tombol Riwayat di tab Peta (ada lencana peringatan).
   Layar riwayat: peta lengket di atas + slider waktu. Home Crew: kartu ringkas yang bisa dilipat. */

/* peringatan kecil untuk host: baterai rendah, belum check-in lama */
const dur=m=>m<60?m+' min':Math.floor(m/60)+' h'+(m%60?' '+(m%60)+' min':'');
function alertsOf(t){if(!isHost())return [];const out=[];
 histWho(t).forEach(k=>{const m=modeOf(t,k),n=PEOPLE[k].n;
  if(BAT[k]!=null&&BAT[k]<=30)out.push({k,text:`Battery ${n} tinggal ${BAT[k]}%`});
  if(m==='checkin'&&!S.checkin[k]){const p=hpts(t,k).filter(x=>!x.out).sort((a,b)=>a.a-b.a)[0];
   if(p&&p.a>=90)out.push({k,text:`${n} hasn’t checked in since ${hm(p.a)} (${dur(p.a)} ago)`});}});
 return out;}

/* peta di layar riwayat: pin orangnya + jejak, dipasang pas ke seluruh titik */
function rmHist(t,k){const m=modeOf(t,k),ll=PLACES[WHERE[k]],pins=[];
 if(m!=='off'&&ll)pins.push({k,ll,cls:'',html:`${stBubble(t,k)}${av(k)}<span class="tg">${m==='live'?'Live':'Check-in'}</span>`});
 const ago=hs().ago,fit=hpts(t,k).filter(p=>!p.out&&p.a<=ago&&PLACES[p.n]).map(p=>PLACES[p.n]);if(ll)fit.push(ll);
 return {pins,meet:null,trail:rmTrail(t,k,ago),fit,key:'hist'+k+':'+ago};}

const modePill=(m)=>m==='checkin'?'<span class="pill soft">Check-in only</span>':m==='off'?'<span class="pill warn">Paused</span>':'<span class="pill ok">Live</span>';
const histInfo=`<button class="infob" data-act="sheet" data-s="histinfo" aria-label="About location history">i</button>`;

V.hist=()=>{const t=T(),k=histKey(t);
 if(!k)return page(hdr('Location history'),empty('pin','No history yet','Participants’ history appears after they join and share their location.'));
 const ago=hs().ago,m=modeOf(t,k),idx=Math.max(0,AG.findIndex(a=>a[0]===ago)),who=histWho(t);
 const pin=m==='off'?'':`<span class="pin" style="left:${POS[k][0]}%;top:${POS[k][1]}%">${stBubble(t,k)}${av(k)}<span class="tg">${m==='live'?'Live':'Check-in'}</span></span>`;
 return page(hdr('Location history'),`
 <div class="hmap"><div class="map" data-rm>${(rmSet(rmHist(t,k)),'')}${mapBg}${pin}${trailSvg(t,k,ago)}${ghost(t,k,ago)}</div></div>
 <div class="card stack" style="gap:12px">
  <div class="row" style="gap:8px"><span class="t-head grow">${PEOPLE[k].n}</span>${modePill(m)}${histInfo}</div>
  ${who.length>1?`<div class="row" style="flex-wrap:wrap;gap:8px">${who.map(x=>`<button class="selchip ${x===k?'on':''}" data-act="histWho" data-id="${x}">${PEOPLE[x].n}</button>`).join('')}</div>`:''}
  <div class="hsl"><input type="range" class="hslider" min="0" max="${AG.length-1}" step="1" value="${idx}" data-hs="1" aria-label="History time"><div class="hlabs">${AG.map((a,i)=>`<button class="hlab ${i===idx?'on':''}" data-act="histAgo" data-v="${a[0]}">${a[1]}</button>`).join('')}</div></div>
  <div class="stack" id="hbody" style="gap:10px">${histBody(t,k)}</div>
 </div>`);};

/* slider: perbarui teks & jejak di tempat (tanpa render ulang halaman) */
function histLive(i){const t=T(),h=hs(),k=h.k;if(!k)return;h.ago=AG[i][0];
 const b=document.getElementById('hbody');if(b)b.innerHTML=histBody(t,k);
 document.querySelectorAll('.hlab').forEach((x,j)=>x.classList.toggle('on',j===i));
 if(window.L&&LM&&!LM.broken&&!RM.failed){const box=document.querySelector('.map[data-rm]');if(box){rmSet(rmHist(t,k));rmRender(box);}}}
document.addEventListener('input',e=>{if(e.target.dataset&&e.target.dataset.hs)histLive(+e.target.value);});
document.addEventListener('change',e=>{if(e.target.dataset&&e.target.dataset.hs&&(RM.failed||!window.L||(LM&&LM.broken)))refresh();});

SH.histinfo=()=>({title:'About location history',body:`<div class="stack"><div class="t-body">Only the host and that person’s Home Crew can see it. It follows the sharing mode: Live shows the full trail, Check-in only the check-in points, and paused time shows as a gap.</div><div class="t-body">Kept for 7 days after the trip ends, then deleted automatically. Points delayed by weak signal arrive when the phone reconnects.</div><div class="t-body">Participants can delete their own location history anytime.</div>${bp('Got it','data-act="closeSheet"')}</div>`});

/* menu dari tab Peta: peringatan + pilih peserta */
SH.histmenu=()=>{const t=T(),al=alertsOf(t),who=histWho(t);
 return {title:'History & alerts',sub:'Open history only when you need it.',body:`<div class="stack">
  <div class="caps">Needs attention</div>
  ${al.length?al.map(a=>`<div class="card row" style="gap:10px;align-items:center">${ic(P.alert,'#b25e00',20)}<span class="grow t-body">${esc(a.text)}</span><button class="mini" data-act="histOpen" data-id="${a.k}">View history</button></div>`).join(''):`<div class="es-note" style="background:var(--success-soft);color:var(--success)">${ic(P.check,'#0e8a45',16,3)}No alerts. Everyone looks fine.</div>`}
  <div class="caps">View participant history</div>
  <div class="list">${who.map(k=>{const m=modeOf(t,k);return `<button class="li" data-act="histOpen" data-id="${k}">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${PEOPLE[k].n}</span><span class="t-cap c2">${m==='live'?'Live · '+WHERE[k]:m==='checkin'?'Check-in · '+WHERE[k]:'Sharing paused'}</span></span>${ic(P.chev||P.back,'#8a88a6',16)}</button>`;}).join('')||'<div class="t-cap c2">No participants have joined yet.</div>'}</div></div>`};};

/* kartu ringkas Home Crew (dilipat) */
const ghClosed=(t,k)=>`<button class="card row" data-act="ghToggle" style="text-align:left">${ib('route',1)}<span class="grow"><span class="t-sub b" style="display:block">Location history · ${PEOPLE[k].n}</span><span class="t-cap c2">Tap to see the trail and times</span></span></button>`;

const HIST_A={
 histMenu(){openSheet('histmenu');},
 histOpen(d){S.hist={k:d.id,ago:60};if(cur().n==='hist'){closeSheet();refresh();return;}push('hist');},
 pinHist(d){if(!isGuest()){S.hist={k:d.id,ago:60};closeSheet();push('hist');return;}
  closeSheet();S.hist={k:d.id,ago:60};S.ghOpen=true;refresh();setTimeout(()=>{const e=document.querySelector('#app .page [data-act="histAgo"]');if(e)e.closest('.card')?.scrollIntoView({behavior:'smooth',block:'start'});},60);},
 ghToggle(){S.ghOpen=!S.ghOpen;refresh();}
};

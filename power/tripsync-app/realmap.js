/* ================= PETA NYATA =================
   Leaflet + tile OpenStreetMap (gratis, tanpa API key). Mode gelap = filter CSS pada tile.
   Untuk produksi: tile.openstreetmap.org hanya untuk pemakaian ringan, ganti ke penyedia tile sendiri (MapTiler/Stadia/dll).
   Kalau pustaka atau tile gagal dimuat (offline / diblokir), peta simulasi lama tetap tampil.
   Posisi peserta di sini masih SIMULASI (titik-titik di sekitar Asakusa, Tokyo), bukan GPS sungguhan. */
const PLACES={
 'Kaminarimon Gate':[35.71096,139.79668],
 'Nakamise-dori':[35.7126,139.79665],
 'Nakamise-dori utara':[35.7137,139.79668],
 'Jl. Kaminarimon':[35.7108,139.7952],
 'Persimpangan Asakusa':[35.7104,139.7938],
 'Stasiun Asakusa':[35.71043,139.79786],
 'Asakusa Station':[35.71043,139.79786],
 'Hotel Asakusa':[35.7089,139.7931],
 'Stasiun Ueno':[35.71378,139.77741],
 'Ueno Park':[35.7148,139.7742],
 'Senso-ji':[35.71476,139.79662],
 'Pusat Informasi Wisata Asakusa':[35.70967,139.79679],
 'Taman Sumida':[35.7123,139.8009],
 'Tokyo Skytree':[35.71006,139.8107]
};
const RM={d:null,p:null,failed:false};
let LM=null;
const rmSet=d=>{RM.d=d;};
const rmDist=(a,b)=>{const R=6371000,r=x=>x*Math.PI/180,dl=r(b[0]-a[0]),dg=r(b[1]-a[1]);const h=Math.sin(dl/2)**2+Math.cos(r(a[0]))*Math.cos(r(b[0]))*Math.sin(dg/2)**2;return 2*R*Math.asin(Math.sqrt(h));};
const rmFmt=m=>m<1000?Math.max(10,Math.round(m/10)*10)+' m':(m/1000).toFixed(1).replace('.',',')+' km';

function rmTrail(t,k,ago){if(!ago||(t.cleared||{})[k])return null;const g=(HIST[k]||{}).g||[];
 const pts=hpts(t,k).filter(p=>!p.out&&p.a<=ago&&PLACES[p.n]).sort((a,b)=>b.a-a.a);
 const segs=[];for(let i=0;i<pts.length-1;i++){const o=pts[i],n=pts[i+1];segs.push({a:PLACES[o.n],b:PLACES[n.n],dash:g.some(x=>x[1]<=o.a&&x[0]>=n.a)});}
 let gh=null;if(!gapAt(k,ago)){const p=posAt(t,k,ago);if(p&&!p.out&&PLACES[p.n])gh={ll:PLACES[p.n],html:`${av(k)}<span class="tg">${agoTxt(ago)}</span>`};}
 return {segs,dots:pts.map(p=>PLACES[p.n]),ghost:gh};}

/* tab Peta (host/peserta) */
function rmTab(t,hk){const me=S.me,mem=joined(t).filter(k=>!remote(t,k)),pins=[],my=PLACES[WHERE[me]];
 mem.forEach(k=>{const m=modeOf(t,k);if(m==='off'&&k!==me)return;const ll=PLACES[WHERE[k]];if(!ll)return;
  const tg=k===me?'Kamu':k===t.host?'Tour Leader':m==='live'?(my?rmFmt(rmDist(my,ll)):DIST[k]):(S.checkin[k]||'11.45');
  pins.push({k,ll,cls:(k===me?'me ':'')+(m==='checkin'&&k!==me?'old':''),html:`${stBubble(t,k)}${av(k)}<span class="tg">${tg}</span>`});});
 const kp=kumpul(t);
 const nv=rmNavState(t);
 return {pins,meet:kp&&(kp.ll||PLACES[kp.n])?{ll:kp.ll||PLACES[kp.n],n:kp.mp?kp.n+' · '+kp.t:kp.n}:null,trail:hk?rmTrail(t,hk,hs().ago):null,nav:nv,pickMode:!!S.mpPick,pick:(S.mpPick&&S.mpPick.ll)||null,key:'tab'+(hk||'')+':'+(hs().ago)+(nv?'|'+nv.key+(nv.route?'r':'p'):'')+(S.mpPick?'|pk'+(S.mpPick.focus||0):'')+(kp&&(kp.ll||PLACES[kp.n])?'|m'+(kp.ll||PLACES[kp.n]).join(','):'')};}
/* tampilan Home Crew */
function rmGuest(t,k){const m=modeOf(t,k),ll=PLACES[WHERE[k]],pins=[];
 if(m!=='off'&&ll)pins.push({k,ll,cls:'',html:`${stBubble(t,k)}${av(k)}<span class="tg">${m==='live'?'Live':'Check-in'}</span>`});
 return {pins,meet:null,trail:rmTrail(t,k,S.ghOpen?hs().ago:0),key:'guest'+k+':'+(S.ghOpen?hs().ago:0)};}

function rmLoad(){if(RM.p)return RM.p;
 RM.p=new Promise((res,rej)=>{if(window.L)return res();
  const l=document.createElement('link');l.rel='stylesheet';l.href='https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';l.integrity='sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=';l.crossOrigin='';document.head.appendChild(l);
  const s=document.createElement('script');s.src='https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';s.integrity='sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=';s.crossOrigin='';
  s.onload=()=>window.L?res():rej();s.onerror=()=>rej();document.head.appendChild(s);setTimeout(()=>rej(),9000);});
 return RM.p;}

const rmIcon=(html,cls='')=>L.divIcon({className:'lpin '+cls,iconSize:[0,0],iconAnchor:[0,0],html});

function mountMaps(el){const box=el.querySelector('.map[data-rm]');if(!box||!RM.d||RM.failed)return;
 rmLoad().then(()=>{if(box.isConnected)rmRender(box);}).catch(()=>{RM.failed=true;});}

function rmRender(box){const d=RM.d;if(!d)return;
 const first=!LM;
 if(first){LM={el:document.createElement('div'),key:'',tl:null,err:0,ok:0,broken:false};LM.el.className='lf';}
 box.appendChild(LM.el);
 if(first){
  LM.map=L.map(LM.el,{zoomControl:true,scrollWheelZoom:false,dragging:!L.Browser.mobile,tap:false,attributionControl:true}).setView(PLACES['Kaminarimon Gate'],16);
  LM.layer=L.layerGroup().addTo(LM.map);
  LM.map.on('click',e=>{if(RM.d&&RM.d.pickMode&&typeof mpPicked==='function')mpPicked([e.latlng.lat,e.latlng.lng]);});
  LM.hint=document.createElement('div');LM.hint.className='rm-hint';LM.hint.textContent='Pakai dua jari untuk menggeser peta';LM.el.appendChild(LM.hint);
  let ht=null;LM.el.addEventListener('touchmove',e=>{if(e.touches.length===1){LM.hint.classList.add('on');clearTimeout(ht);ht=setTimeout(()=>LM.hint.classList.remove('on'),1400);}},{passive:true});}
 if(LM.broken)return;
 box.classList.add('real');box.classList.toggle('picking',!!d.pickMode);
 const dark=document.documentElement.getAttribute('data-theme')==='dark';
 if(LM.tl!==dark){if(LM.tile)LM.map.removeLayer(LM.tile);
  LM.tile=L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png',{maxZoom:19,className:dark?'tl-dark':'',attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(LM.map);
  LM.tile.on('tileload',()=>{LM.ok++;});
  LM.tile.on('tileerror',()=>{LM.err++;if(LM.err>=4&&!LM.ok){LM.broken=true;RM.failed=true;document.querySelectorAll('.map.real').forEach(b=>b.classList.remove('real'));}});
  LM.tl=dark;}
 LM.map.invalidateSize(false);
 LM.layer.clearLayers();const bounds=[];
 if(d.meet){bounds.push(d.meet.ll);
  L.circle(d.meet.ll,{radius:60,color:'#3a8a1d',weight:2,dashArray:'6 6',fillColor:'#a4ea6b',fillOpacity:.25,interactive:false}).addTo(LM.layer);
  L.marker(d.meet.ll,{icon:rmIcon(`<span class="mlabel dark lm">${ic(P.flag,'#a4ea6b',13)}<span class="mname">${esc(d.meet.n)}</span></span>`),interactive:false,keyboard:false}).addTo(LM.layer);}
 if(d.nav){const r=d.nav.route,pts=r?r.pts:[d.nav.from,d.nav.to];pts.forEach(p=>bounds.push(p));
  L.polyline(pts,{color:'#fff',weight:11,opacity:.95,lineCap:'round',lineJoin:'round',interactive:false}).addTo(LM.layer);
  L.polyline(pts,{color:'#1f6feb',weight:6,opacity:r&&!r.fail?1:.75,dashArray:!r||r.fail?'2 10':null,lineCap:'round',lineJoin:'round',interactive:false}).addTo(LM.layer);
  if(!d.nav.meet)L.circleMarker(d.nav.to,{radius:22,color:'#1f6feb',weight:3,fillColor:'#1f6feb',fillOpacity:.12,interactive:false}).addTo(LM.layer);}
 if(d.trail){d.trail.segs.forEach(s=>L.polyline([s.a,s.b],{color:'#0089d0',weight:4,opacity:s.dash?.5:1,dashArray:s.dash?'6 8':null,lineCap:'round',interactive:false}).addTo(LM.layer));
  d.trail.dots.forEach(p=>{bounds.push(p);L.circleMarker(p,{radius:4.5,color:'#0089d0',weight:2.5,fillColor:'#fff',fillOpacity:1,interactive:false}).addTo(LM.layer);});
  if(d.trail.ghost){bounds.push(d.trail.ghost.ll);L.marker(d.trail.ghost.ll,{icon:rmIcon(`<span class="pin old ghost">${d.trail.ghost.html}</span>`),interactive:false,keyboard:false,zIndexOffset:300}).addTo(LM.layer);}}
 d.pins.forEach(p=>{bounds.push(p.ll);L.marker(p.ll,{icon:rmIcon(`<span class="pin ${p.cls}" data-act="pinOpen" data-id="${p.k}">${p.html}</span>`),interactive:false,keyboard:false,zIndexOffset:p.cls.includes('me')?1000:500}).addTo(LM.layer);});
 (d.fit||[]).forEach(p=>bounds.push(p));
 if(d.pickMode&&d.pick){bounds.push(d.pick);const mk=L.marker(d.pick,{icon:rmIcon('<span class="pickpin"></span>','pk'),draggable:true,zIndexOffset:2000}).addTo(LM.layer);mk.on('dragend',()=>{const p=mk.getLatLng();if(typeof mpPicked==='function')mpPicked([p.lat,p.lng]);});}
 if(LM.key!==d.key){LM.key=d.key;
  if(bounds.length>1)LM.map.fitBounds(L.latLngBounds(bounds),{padding:[44,44],maxZoom:17,animate:false});
  else if(bounds.length===1)LM.map.setView(bounds[0],16,{animate:false});
  if(d.pickMode&&d.pick)LM.map.setView(d.pick,Math.max(LM.map.getZoom(),16),{animate:false});}}

/* ganti tema (terang/gelap) saat peta sedang tampil: tukar tile tanpa menunggu render ulang */
new MutationObserver(()=>{if(LM&&!LM.broken&&LM.el.parentElement&&LM.el.parentElement.isConnected)rmRender(LM.el.parentElement);}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

/* ================= RUTE JALAN KAKI =================
   OSRM (routing.openstreetmap.de, profil jalan kaki, gratis). Gagal / offline -> garis lurus putus-putus.
   S.nav = {to:'meet'|kodePeserta, me, trip} diset oleh aksi navTo. */
RM.routes={};RM.pend={};
const RM_MOD={left:'kiri',right:'kanan','slight left':'kiri sedikit','slight right':'kanan sedikit','sharp left':'kiri tajam','sharp right':'kanan tajam',straight:'lurus',uturn:'putar balik'};
const RM_ARR={left:'↰',right:'↱','slight left':'↖','slight right':'↗','sharp left':'↰','sharp right':'↱',straight:'↑',uturn:'↶'};
const rmCompass=b=>['utara','timur laut','timur','tenggara','selatan','barat daya','barat','barat laut'][Math.round(((b%360)+360)%360/45)%8];
function rmStep(s,dest){const m=s.maneuver||{},ty=m.type,md=m.modifier,nm=(s.name||'').trim();
 if(ty==='arrive')return {a:'⚑',t:'Tiba di '+dest,d:0};
 if(ty==='depart')return {a:'↑',t:'Mulai jalan ke arah '+rmCompass(m.bearing_after||0)+(nm?' di '+nm:''),d:s.distance};
 if(ty==='roundabout'||ty==='rotary')return {a:'↻',t:'Masuk bundaran'+(nm?', lanjut ke '+nm:''),d:s.distance};
 if(ty==='exit roundabout'||ty==='exit rotary')return {a:'↑',t:'Keluar dari bundaran'+(nm?' ke '+nm:''),d:s.distance};
 if(md==='straight'||ty==='continue'||ty==='new name')return {a:'↑',t:'Lanjut lurus'+(nm?' di '+nm:''),d:s.distance};
 if(md&&RM_MOD[md])return {a:RM_ARR[md]||'↑',t:(ty==='fork'?'Ambil jalur ':'Belok ')+RM_MOD[md]+(nm?' ke '+nm:''),d:s.distance};
 return {a:'↑',t:'Lanjut'+(nm?' di '+nm:''),d:s.distance};}

function rmNavState(t){const nv=S.nav;if(!nv||nv.trip!==t.id||nv.me!==S.me||isGuest())return null;
 const from=PLACES[WHERE[S.me]];if(!from)return null;let to,name,meet=false;
 if(nv.to==='meet'){const kp=kumpul(t);if(!kp||!(kp.ll||PLACES[kp.n]))return null;to=kp.ll||PLACES[kp.n];name=kp.n;meet=true;}
 else{if(!PLACES[WHERE[nv.to]]||modeOf(t,nv.to)==='off'||remote(t,nv.to))return null;to=PLACES[WHERE[nv.to]];name=PEOPLE[nv.to].n;}
 const key=from.join(',')+'|'+to.join(',');return {from,to,name,meet,who:meet?null:nv.to,key,route:RM.routes[key]||null};}

function rmFetch(nv){if(RM.routes[nv.key]||RM.pend[nv.key])return;
 const fin=r=>{RM.routes[nv.key]=r;delete RM.pend[nv.key];const c=rmNavState(T());if(c&&c.key===nv.key&&typeof refresh==='function')refresh();};
 const close=rmDist(nv.from,nv.to);
 if(close<25)return fin({near:true,dist:close,dur:0,pts:[nv.from,nv.to],steps:[]});
 const u='https://routing.openstreetmap.de/routed-foot/route/v1/foot/'+nv.from[1]+','+nv.from[0]+';'+nv.to[1]+','+nv.to[0]+'?overview=full&geometries=geojson&steps=true';
 const ac=new AbortController();const to=setTimeout(()=>ac.abort(),9000);
 RM.pend[nv.key]=fetch(u,{signal:ac.signal}).then(r=>r.json()).then(j=>{clearTimeout(to);const r=j.routes&&j.routes[0];if(!r)throw 0;
  fin({dist:r.distance,dur:r.duration,pts:r.geometry.coordinates.map(c=>[c[1],c[0]]),steps:r.legs[0].steps.map(s=>rmStep(s,nv.name))});})
  .catch(()=>{clearTimeout(to);fin({fail:true,dist:close*1.25,dur:close*1.25/1.25,pts:[nv.from,nv.to],steps:[]});});}

const rmMin=s=>Math.max(1,Math.round(s/60));
function rmNavCard(t){const nv=rmNavState(t);if(!nv)return '';rmFetch(nv);const r=nv.route;
 const head=`<div class="row" style="gap:10px"><span class="navic">${ic(P.nav,'#fff',18)}</span><span class="grow"><span class="t-sub b" style="display:block">Ke ${esc(nv.name)}</span><span class="t-cap c2">${!r?'Mencari rute jalan kaki…':r.near?'Kamu sudah di lokasi ini':rmFmt(r.dist)+' · jalan kaki ± '+rmMin(r.dur)+' menit'}</span></span><button class="link t-foot" data-act="navOff">Selesai</button></div>`;
 if(!r)return `<div class="card stack navcard">${head}<div class="skel"></div></div>`;
 if(r.near)return `<div class="card stack navcard">${head}</div>`;
 const st=r.steps||[],open=S.navOpen,shown=open?st:st.slice(0,2);
 const li=s=>`<div class="nst"><span class="nar">${s.a}</span><span class="grow t-body">${esc(s.t)}</span>${s.d?`<span class="t-cap c2">${rmFmt(s.d)}</span>`:''}</div>`;
 return `<div class="card stack navcard">${head}
  ${r.fail?`<div class="es-note" style="background:var(--warning-soft);color:var(--warning)">${ic(P.alert,'#b25e00',16)}Rute detail belum bisa dimuat. Garis lurus ditampilkan sebagai perkiraan.</div>`:''}
  ${st.length?`<div class="nsteps">${shown.map(li).join('')}</div>${st.length>2?`<button class="link t-foot" data-act="navSteps">${open?'Ringkas':'Lihat semua langkah ('+st.length+')'}</button>`:''}`:''}
</div>`;}

const RM_A={
 navTo(d){const t=T();if(d.id==='meet'&&!kumpul(t)){toast('Belum ada tujuan. Tambahkan kegiatan di tab Rencana.');return;}
  closeSheet();S.nav={to:d.id,me:S.me,trip:t.id};S.navOpen=false;S.tab='map';refresh();
  setTimeout(()=>{const e=document.querySelector('#app .page .map[data-rm]');if(e)e.scrollIntoView({behavior:'smooth',block:'start'});},80);},
 navOff(){S.nav=null;S.navOpen=false;refresh();},
 navSteps(){S.navOpen=!S.navOpen;refresh();}
};

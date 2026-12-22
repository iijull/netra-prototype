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
 'Ueno Park':[35.7148,139.7742]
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
  const tg=k===me?'Kamu':k===t.host?'Tour Leader':m==='live'?(my?rmFmt(rmDist(my,ll)):DIST[k]):(S.checkin[k]||'13.20');
  pins.push({k,ll,cls:(k===me?'me ':'')+(m==='checkin'&&k!==me?'old':''),html:`${stBubble(t,k)}${av(k)}<span class="tg">${tg}</span>`});});
 const kp=kumpul(t);
 return {pins,meet:kp&&PLACES[kp.n]?{ll:PLACES[kp.n],n:kp.n}:null,trail:hk?rmTrail(t,hk,hs().ago):null,key:'tab'+(hk||'')+':'+(hs().ago)};}
/* tampilan Home Crew */
function rmGuest(t,k){const m=modeOf(t,k),ll=PLACES[WHERE[k]],pins=[];
 if(m!=='off'&&ll)pins.push({k,ll,cls:'',html:`${stBubble(t,k)}${av(k)}<span class="tg">${m==='live'?'Live':'Check-in'}</span>`});
 return {pins,meet:null,trail:rmTrail(t,k,hs().ago),key:'guest'+k+':'+hs().ago};}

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
  LM.hint=document.createElement('div');LM.hint.className='rm-hint';LM.hint.textContent='Pakai dua jari untuk menggeser peta';LM.el.appendChild(LM.hint);
  let ht=null;LM.el.addEventListener('touchmove',e=>{if(e.touches.length===1){LM.hint.classList.add('on');clearTimeout(ht);ht=setTimeout(()=>LM.hint.classList.remove('on'),1400);}},{passive:true});}
 if(LM.broken)return;
 box.classList.add('real');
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
 if(d.trail){d.trail.segs.forEach(s=>L.polyline([s.a,s.b],{color:'#0089d0',weight:4,opacity:s.dash?.5:1,dashArray:s.dash?'6 8':null,lineCap:'round',interactive:false}).addTo(LM.layer));
  d.trail.dots.forEach(p=>{bounds.push(p);L.circleMarker(p,{radius:4.5,color:'#0089d0',weight:2.5,fillColor:'#fff',fillOpacity:1,interactive:false}).addTo(LM.layer);});
  if(d.trail.ghost){bounds.push(d.trail.ghost.ll);L.marker(d.trail.ghost.ll,{icon:rmIcon(`<span class="pin old ghost">${d.trail.ghost.html}</span>`),interactive:false,keyboard:false,zIndexOffset:300}).addTo(LM.layer);}}
 d.pins.forEach(p=>{bounds.push(p.ll);L.marker(p.ll,{icon:rmIcon(`<span class="pin ${p.cls}" data-act="pinOpen" data-id="${p.k}">${p.html}</span>`),interactive:false,keyboard:false,zIndexOffset:p.cls.includes('me')?1000:500}).addTo(LM.layer);});
 if(LM.key!==d.key){LM.key=d.key;
  if(bounds.length>1)LM.map.fitBounds(L.latLngBounds(bounds),{padding:[44,44],maxZoom:17,animate:false});
  else if(bounds.length===1)LM.map.setView(bounds[0],16,{animate:false});}}

/* ganti tema (terang/gelap) saat peta sedang tampil: tukar tile tanpa menunggu render ulang */
new MutationObserver(()=>{if(LM&&!LM.broken&&LM.el.parentElement&&LM.el.parentElement.isConnected)rmRender(LM.el.parentElement);}).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});

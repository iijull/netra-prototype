/* ================= MEETING POINT (titik kumpul dadakan) =================
   Dibuat host / co-host / Remote Host. Untuk semua peserta. Beberapa boleh ada sekaligus:
   yang jamnya paling dekat (dibanding kegiatan berikutnya di itinerary) jadi "tujuan sekarang".
   Kirim butuh konfirmasi. Peserta merespons Otw / Telat / Aku sudah di sini (Live: tiba otomatis < 60 m).
   Home Crew hanya melihat info di kartu orang yang dia pantau. Berakhir 30 menit setelah jamnya.
   Data: t.mp=[{id,by,n,ll,note,day,t,rs:{kode:'otw'|'telat'|'tiba'}}] */
const MP_SPOTS=['Kaminarimon Gate','Senso-ji','Nakamise-dori','Asakusa Station','Asakusa Tourist Information Center','Asakusa Hotel','Sumida Park','Tokyo Skytree','Ueno Station','Ueno Park'];
const MP_GRACE=30,MP_LBL={tiba:'Here',otw:'On the way',telat:'Late'};
let mpUid=0;
const mpTm=s=>{const a=String(s).split('.');return (+a[0])*60+(+a[1]||0);};
const mpHm=m=>{m=((m%1440)+1440)%1440;return String(Math.floor(m/60)).padStart(2,'0')+'.'+String(m%60).padStart(2,'0');};
const mpLeft=(t,m)=>{const n=nowOf(t);if(m.day!==n.day)return 'Day '+m.day;const d=mpTm(m.t)-mpTm(n.t);
 return d>0?(d>=60?Math.floor(d/60)+' h '+(d%60?d%60+' min ':'')+'left':d+' min left'):d===0?'now':(-d)+' min ago';};
function mpActive(t){const n=nowOf(t),nm=mpTm(n.t);
 return (t.mp||[]).filter(m=>m.day>n.day||(m.day===n.day&&mpTm(m.t)+MP_GRACE>=nm)).sort((a,b)=>a.day-b.day||mpTm(a.t)-mpTm(b.t));}
const mpTo=(t,by)=>joined(t).filter(k=>k!==by);
const mpWho=(t,m)=>mpTo(t,m.by).filter(k=>!remote(t,k));
function mpEta(k,m){const a=PLACES[WHERE[k]];if(!a||!m.ll)return null;const d=rmDist(a,m.ll);return {d,min:Math.max(1,Math.round(d*1.3/75))};}
function mpSt(t,m,k){if((m.rs||{})[k]==='tiba')return 'tiba';const e=mpEta(k,m);if(modeOf(t,k)==='live'&&e&&e.d<60)return 'tiba';return (m.rs||{})[k]||null;}
const mpCur=()=>{const c=kumpul(T());return c&&c.mp?c.mp:null;};

const mpAdd=()=>canPlan()?`<button class="es-btn es-pri mpadd" data-act="mpOpen">${ic(P.flag,'#fff',18)}Create meeting point</button>`:'';
function mpCard(t,m){const me=S.me,by=PEOPLE[m.by].n,who=mpWho(t,m),mine=who.includes(me)&&!isGuest(),st=mine?mpSt(t,m,me):null;
 const cnt=s=>who.filter(k=>mpSt(t,m,k)===s).length,none=who.filter(k=>!mpSt(t,m,k)).length;
 const btn=(v,l)=>`<button class="selchip ${st===v?'on':''}" data-act="mpRs" data-v="${v}">${l}</button>`;
 return `<div class="card stack mpcard"><div class="row" style="align-items:flex-start;gap:12px">${ib('flag',1)}<span class="grow" style="min-width:0"><span class="t-cap c2" style="display:block">Meeting point · from ${by}</span><span class="t-sub b" style="display:block">${esc(m.n)}</span><span class="t-cap c2">${m.t} · ${mpLeft(t,m)}</span>${m.note?`<span class="t-cap" style="display:block;margin-top:2px">${esc(m.note)}</span>`:''}</span></div>
 ${mine?`<div class="row" style="gap:8px;flex-wrap:wrap">${btn('otw','On the way')}${btn('telat','Late')}${btn('tiba','I’m here')}</div>`:''}
 ${canPlan()&&!isGuest()?`<div class="t-cap c2">${who.length?`${cnt('tiba')} arrived · ${cnt('otw')} on the way · ${cnt('telat')} late · ${none} no reply yet`:'No participants have joined yet'}</div><div class="row" style="gap:8px"><button class="mini" data-act="mpWho">See who</button><button class="mini" data-act="mpOpen" data-id="${m.id}">Change</button><button class="mini" data-act="mpAskCancel" data-id="${m.id}">Cancel</button></div>`:''}
</div>`;}
/* Meeting Point lain yang jamnya belum jadi tujuan: tetap kelihatan & bisa diubah/dibatalkan */
function mpMini(t,m){return `<div class="card row mpmini"><span class="grow" style="min-width:0"><span class="t-cap c2" style="display:block">Next meeting point · from ${PEOPLE[m.by].n}</span><span class="t-sub b" style="display:block">${esc(m.n)}</span><span class="t-cap c2">${m.t} · ${mpLeft(t,m)}${m.note?' · '+esc(m.note):''}</span></span>${canPlan()?`<button class="mini" data-act="mpOpen" data-id="${m.id}">Change</button><button class="mini" data-act="mpAskCancel" data-id="${m.id}">Cancel</button>`:''}</div>`;}
function destCard(t){const k=kumpul(t),cur=k&&k.mp?k.mp:null;
 return (cur?mpCard(t,cur):destCard0(t))+mpActive(t).filter(x=>x!==cur).map(m=>mpMini(t,m)).join('')+mpAdd();}

/* kartu orang yang dipantau Home Crew */
function mpFor(t,k){const m=mpCur();if(!m||!mpWho(t,m).includes(k))return '';const s=mpSt(t,m,k);
 return `<span class="stline" style="display:block">${ic(P.flag,'#0089d0',13)} Asked to meet at ${esc(m.n)} · ${m.t}${s?' · '+PEOPLE[k].n+': '+MP_LBL[s]:''}</span>`;}

/* ---------- form ---------- */
const mpTime=x=>x.tin?(/^\d{1,2}:\d{2}$/.test(x.tin)?x.tin.replace(':','.').replace(/^(\d)\./,'0$1.'):''):x.t;
function mpOk(){const t=T(),x=S.mpf;if(!x)return {ok:false,msg:''};const tt=mpTime(x);
 if(!x.n.trim())return {ok:false,msg:'Pick or type a location.'};
 if(!tt)return {ok:false,msg:'Enter a valid time.'};
 if(mpTm(tt)<mpTm(nowOf(t).t))return {ok:false,msg:'That time has passed. Pick now or later.'};
 if(!mpTo(t,S.me).length)return {ok:false,msg:'No other participants have joined yet.'};
 return {ok:true,msg:''};}
SH.mp=()=>{const t=T(),x=S.mpf,now=nowOf(t),isJ=t.id==='jpkr',to=mpTo(t,S.me);
 if(x.step===2){const tt=mpTime(x);return {title:x.id?'Send the changes?':'Send meeting point?',sub:'Priority notification to '+to.length+' people.',body:`<div class="stack">
  <div class="card row">${ib('flag',1)}<span class="grow"><span class="t-sub b" style="display:block">${esc(x.n)}</span><span class="t-cap c2">Today · ${tt}${x.note.trim()?' · '+esc(x.note.trim()):''}</span></span></div>
  <div class="t-cap c2">To: ${to.map(k=>PEOPLE[k].n).join(', ')}</div>
  ${bp(`Yes, send to ${to.length} people`,'data-act="mpSend"')}${bs('Back','data-act="mpBack"')}</div>`};}
 const me=WHERE[S.me],meOk=isJ&&PLACES[me]&&!remote(t,S.me)&&modeOf(t,S.me)!=='off';
 const tchip=(l,m)=>`<button class="selchip ${!x.tin&&x.t===mpHm(mpTm(now.t)+m)?'on':''}" data-act="mpTime" data-v="${m}">${l}</button>`;
 const spot=n=>`<button class="selchip ${x.n===n?'on':''}" data-act="mpPlace" data-v="${esc(n)}">${esc(n)}</button>`;
 const v=mpOk(),custom=isJ&&x.n&&!x.me&&!MP_SPOTS.includes(x.n);
 return {title:x.id?'Change meeting point':'Meeting point',sub:'Everyone gets notified. The nearest time becomes the destination.',body:`<div class="stack">
  <div class="caps">Location</div>
  ${isJ?`<div class="row" style="flex-wrap:wrap;gap:8px"><button class="selchip ${custom?'on':''}" ${custom?'':'style="border-style:dashed;color:var(--link-strong)" '}data-act="mpPickOpen">${ic(P.pin,custom?'#fff':'#0089d0',15)}${custom?esc(x.n):'Pick on the map / find a place'}</button>${meOk?`<button class="selchip ${x.n===me&&x.me?'on':''}" data-act="mpPlace" data-v="@me">${ic(P.pin,x.n===me&&x.me?'#fff':'#0089d0',15)}My location now</button>`:''}${MP_SPOTS.map(spot).join('')}</div>`
   :`<input class="input" data-bind="mpf.n" maxlength="40" placeholder="Place name, e.g. Hotel lobby" value="${esc(x.n).replace(/"/g,'&quot;')}" autocomplete="off">`}
  <div class="caps">Time (today)</div>
  <div class="row" style="flex-wrap:wrap;gap:8px">${tchip('Now',0)}${tchip('+15 min',15)}${tchip('+30 min',30)}${tchip('+1 hour',60)}<input class="input" type="time" data-bind="mpf.tin" value="${(x.tin||x.t).replace('.',':')}" style="width:120px" aria-label="Time"></div>
  <div class="caps">Note (optional)</div>
  <input class="input" data-bind="mpf.note" maxlength="60" placeholder="e.g. by the entrance, bring your passport" value="${esc(x.note).replace(/"/g,'&quot;')}" autocomplete="off">
  <div class="t-cap c2" id="mpHint" style="min-height:18px">${v.msg}</div>
  ${bp('Continue','data-act="mpNext" id="mpBtn"',!v.ok)}</div>`};};
document.addEventListener('input',e=>{const b=e.target.dataset.bind||'';
 if(b.startsWith('mpf.')&&S.mpf){const k=b.slice(4);S.mpf[k]=e.target.value;/* listener ini jalan sebelum pengikat umum */
  const v=mpOk(),bt=document.getElementById('mpBtn'),h=document.getElementById('mpHint');if(bt)bt.disabled=!v.ok;if(h)h.textContent=v.msg;}
 if(b==='mpPick.q'&&S.mpPick){clearTimeout(RM.qt);const q=e.target.value.trim();S.mpPick.q=e.target.value;RM.qt=setTimeout(()=>mpSearch(q),600);}
 if(b==='mpPick.n'&&S.mpPick){S.mpPick.n=e.target.value;const u=document.getElementById('mpUse');if(u)u.disabled=!(S.mpPick.ll&&e.target.value.trim());}});

SH.mpwho=()=>{const t=T(),m=mpCur();if(!m)return {title:'Meeting point',body:'<div class="t-cap c2">No active meeting point.</div>'};
 const row=k=>{const s=mpSt(t,m,k),e=mpEta(k,m),md=modeOf(t,k);
  const sub=s==='tiba'?'At the location':md==='off'?'Location not shared':md==='checkin'?'Last check-in · not live':e?'± '+e.min+' min walk':'';
  return `<div class="li">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${PEOPLE[k].n}</span><span class="t-cap c2">${sub}</span></span><span class="pill ${s==='tiba'?'lime':''}">${s?MP_LBL[s]:'No reply yet'}</span></div>`;};
 return {title:'Who’s heading here?',sub:esc(m.n)+' · '+m.t,body:`<div class="list">${mpWho(t,m).map(row).join('')||'<div class="t-cap c2">No participants yet.</div>'}</div>`};};
SH.mpcancel=()=>{const t=T(),m=(t.mp||[]).find(z=>z.id===S.mpc);if(!m)return {title:'Meeting point',body:''};
 return {title:'Cancel the meeting point?',sub:esc(m.n)+' · '+m.t+'. Everyone gets notified.',body:`<div class="stack">${bp('Yes, cancel it','data-act="mpCancel"')}${bs('Never mind','data-act="closeSheet"')}</div>`};};

const MP_A={
 mpOpen(d){const t=T(),now=nowOf(t),m=d.id?(t.mp||[]).find(z=>z.id===d.id):null;
  S.mpf=m?{id:m.id,n:m.n,ll:m.ll||null,note:m.note||'',t:m.t,tin:'',step:1}:{n:'',ll:null,note:'',t:mpHm(mpTm(now.t)+15),tin:'',step:1};openSheet('mp');},
 mpPlace(d){const x=S.mpf;if(d.v==='@me'){x.n=WHERE[S.me];x.ll=PLACES[x.n]||null;x.me=true;}else{x.n=d.v;x.ll=PLACES[d.v]||null;x.me=false;}drawSheet();},
 mpTime(d){const x=S.mpf;x.tin='';x.t=mpHm(mpTm(nowOf(T()).t)+(+d.v));drawSheet();},
 mpNext(){const x=S.mpf;if(!mpOk().ok)return;x.t=mpTime(x);x.tin='';x.step=2;drawSheet();},
 mpBack(){S.mpf.step=1;drawSheet();},
 mpSend(){const t=T(),x=S.mpf,now=nowOf(t),to=mpTo(t,S.me);t.mp=t.mp||[];let text;
  if(x.id){const m=t.mp.find(z=>z.id===x.id);if(!m)return;const moved=m.n!==x.n,timed=m.t!==x.t;
   text=moved?`moved the meeting point to “${x.n}” at ${x.t}`:timed?`changed the time of meeting point “${x.n}” to ${x.t}`:`updated the note for meeting point “${x.n}”`;
   m.n=x.n.trim();m.ll=x.ll;m.note=x.note.trim();m.t=x.t;if(moved||timed)m.rs={};}
  else{t.mp.push({id:'mp'+(++mpUid),by:S.me,n:x.n.trim(),ll:x.ll,note:x.note.trim(),day:now.day,t:x.t,rs:{}});text=`created a meeting point at “${x.n.trim()}” at ${x.t}`;}
  logUpdate(t,text,to);S.nav=null;closeSheet();refresh();toast(`Meeting point sent to ${to.length} people.`);},
 mpRs(d){const m=mpCur();if(!m)return;m.rs=m.rs||{};if(m.rs[S.me]===d.v)delete m.rs[S.me];else m.rs[S.me]=d.v;refresh();
  toast(m.rs[S.me]?`Noted: ${MP_LBL[d.v].toLowerCase()}.`:'Reply removed.');},
 mpWho(){openSheet('mpwho');},
 mpAskCancel(d){S.mpc=d.id;openSheet('mpcancel');},
 mpCancel(){const t=T(),m=(t.mp||[]).find(z=>z.id===S.mpc);if(!m)return;t.mp=t.mp.filter(z=>z!==m);S.nav=null;
  logUpdate(t,`cancelled meeting point “${m.n}”`,mpTo(t,S.me));closeSheet();refresh();toast('Meeting point cancelled. Participants were told.');}
};

/* ---------- pilih lokasi bebas di peta ---------- */
RM.rid=0;
const mpCut=(s,n=40)=>String(s||'').trim().slice(0,n);
const mpResHtml=()=>{const p=S.mpPick;if(!p)return '';if(p.sbusy)return '<div class="t-cap c2">Searching…</div>';
 if(p.none)return '<div class="t-cap c2">No results. Try another word, or tap the map.</div>';
 return (p.res||[]).map((r,i)=>`<button class="li" data-act="mpPickRes" data-i="${i}" style="text-align:left"><span class="grow" style="min-width:0"><span class="t-sub b" style="display:block">${esc(r.n)}</span><span class="t-cap c2">${esc(r.sub)}</span></span></button>`).join('');};
function mpPickCard(t){const p=S.mpPick;if(!p)return '';
 return `<div class="card stack mppick"><div class="row" style="gap:10px"><span class="navic">${ic(P.pin,'#fff',18)}</span><span class="grow"><span class="t-sub b" style="display:block">Pick a meeting point</span><span class="t-cap c2">Tap the map or drag the pin. Or search below.</span></span></div>
 ${RM.failed?`<div class="es-note" style="background:var(--warning-soft);color:var(--warning)">${ic(P.alert,'#b25e00',16)}The map couldn’t load, so you can’t drop a pin. Try searching.</div>`:''}
 <input class="input" data-bind="mpPick.q" placeholder="Search, e.g. Tokyo Skytree" value="${esc(p.q||'').replace(/"/g,'&quot;')}" autocomplete="off" aria-label="Find a place">
 <div class="stack" id="mpRes" style="gap:4px">${mpResHtml()}</div>
 ${p.ll?`<div class="caps">Location name</div><input class="input" data-bind="mpPick.n" maxlength="40" value="${esc(p.n).replace(/"/g,'&quot;')}" placeholder="${p.busy?'Finding the place name…':'Location name'}" autocomplete="off" aria-label="Location name">`:`<div class="t-cap c2">No point picked yet.</div>`}
 <div class="row" style="gap:8px">${bs('Cancel','data-act="mpPickCancel" style="flex:1"')}${bp('Use this location','data-act="mpPickUse" id="mpUse" style="flex:2"',!(p.ll&&(p.n||'').trim()))}</div></div>`;}

function mpPicked(ll){const p=S.mpPick;if(!p)return;p.ll=ll;p.n='';p.busy=true;p.res=[];p.none=false;const id=++RM.rid;refresh();
 const u='https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=18&accept-language=id,en&lat='+ll[0]+'&lon='+ll[1];
 fetch(u).then(r=>r.json()).then(j=>{if(!S.mpPick||id!==RM.rid)return;const a=j.address||{};S.mpPick.n=mpCut(j.name||a.road||a.neighbourhood||a.suburb)||'Point on map';})
  .catch(()=>{if(S.mpPick&&id===RM.rid)S.mpPick.n='Point on map';})
  .finally(()=>{if(S.mpPick&&id===RM.rid){S.mpPick.busy=false;refresh();}});}
function mpSearch(q){const p=S.mpPick;if(!p)return;const id=++RM.rid;
 if(q.length<3){p.res=[];p.none=false;p.sbusy=false;const el=document.getElementById('mpRes');if(el)el.innerHTML='';return;}
 p.sbusy=true;const el=document.getElementById('mpRes');if(el)el.innerHTML=mpResHtml();
 const vb=T().id==='jpkr'?'&viewbox=139.70,35.76,139.90,35.62':'';
 fetch('https://nominatim.openstreetmap.org/search?format=jsonv2&limit=5&accept-language=id,en'+vb+'&q='+encodeURIComponent(q)).then(r=>r.json()).then(j=>{
  if(!S.mpPick||id!==RM.rid)return;const pk=S.mpPick;pk.sbusy=false;
  pk.res=j.map(r=>({n:mpCut(r.name||r.display_name.split(',')[0]),sub:r.display_name.split(',').slice(1,4).join(',').trim(),ll:[+r.lat,+r.lon]}));pk.none=!pk.res.length;
  const e2=document.getElementById('mpRes');if(e2)e2.innerHTML=mpResHtml();})
  .catch(()=>{if(!S.mpPick||id!==RM.rid)return;S.mpPick.sbusy=false;S.mpPick.res=[];S.mpPick.none=true;const e2=document.getElementById('mpRes');if(e2)e2.innerHTML=mpResHtml();});}

Object.assign(MP_A,{
 mpPickOpen(){const x=S.mpf;S.mpPick={ll:x.ll||null,n:x.n||'',q:'',res:[],none:false,busy:false,sbusy:false,focus:0};closeSheet();S.tab='map';refresh();
  setTimeout(()=>{const e=document.querySelector('#app .page .map[data-rm]');if(e)e.scrollIntoView({behavior:'smooth',block:'start'});},120);},
 mpPickRes(d){const p=S.mpPick,r=p&&p.res[+d.i];if(!r)return;p.ll=r.ll;p.n=r.n;p.res=[];p.q='';p.none=false;p.focus=(p.focus||0)+1;refresh();},
 mpPickCancel(){S.mpPick=null;refresh();openSheet('mp');},
 mpPickUse(){const p=S.mpPick;if(!p||!p.ll||!(p.n||'').trim())return;const x=S.mpf;x.n=p.n.trim();x.ll=p.ll;x.me=false;S.mpPick=null;refresh();openSheet('mp');}
});

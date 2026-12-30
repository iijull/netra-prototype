/* ================= PERAN BARU: Tour Leader · Remote Host · Home Crew + riwayat lokasi =================
   Tour Leader  = host yang ikut jalan, posisinya terlihat peserta.
   Remote Host  = host yang mengatur dari jauh, posisinya tidak dibagikan, tidak dihitung di eSIM.
   Home Crew    = keluarga di rumah, hanya melihat SATU orang (posisi, riwayat, baterai, kegiatan hari ini).
   Semua data lokasi di bawah ini hanya simulasi untuk prototype. */
const remote=(t,k)=>t.hostMode==='remote'&&k===t.host;
const crew=t=>t.members.filter(k=>!remote(t,k));
const roleOf=(t,k)=>k===t.host?(t.hostMode==='remote'?'Remote Host':'Tour Leader'):t.co.includes(k)?'Co-host':'Member';
const guestRow=(t=T(),k=S.me)=>(t.guests||[]).find(g=>g.k===k);
const isGuest=()=>!!guestRow();
const watchersOf=(t,k)=>(t.guests||[]).filter(g=>g.for===k);
const GUESTS=['G','H','J'];

/* ---------- data simulasi riwayat (menit yang lalu, "sekarang" = 13.20 hari 1) ---------- */
const NOW_MIN=13*60+20;
const BAT={R:77,D:84,B:62,S:28};
const UPD={R:'1 min ago',D:'2 min ago',B:'3 min ago',S:'11.45 (check-in)'};
const HIST={
 D:{p:[{a:0,x:58,y:31,n:'Kaminarimon Gate'},{a:15,x:45,y:31,n:'Jl. Kaminarimon'},{a:40,x:32,y:31,n:'Asakusa crossing'},{a:60,x:32,y:48,n:'Asakusa Station'},{a:110,x:27,y:70,n:'Asakusa Hotel'},{a:180,x:84,y:54,n:'Ueno Station'},{a:330,out:1,n:'Narita Airport'},{a:1440,out:1,n:'Jakarta'}],g:[]},
 B:{p:[{a:0,x:82,y:50,n:'Nakamise-dori'},{a:20,x:76,y:44,n:'North Nakamise-dori'},{a:110,x:27,y:70,n:'Asakusa Hotel'},{a:180,x:84,y:54,n:'Ueno Station'},{a:330,out:1,n:'Narita Airport'},{a:1440,out:1,n:'Jakarta'}],g:[[30,95]]},
 S:{p:[{a:95,x:20,y:39,n:'Asakusa Station',ck:1},{a:110,x:27,y:70,n:'Asakusa Hotel',ck:1},{a:330,out:1,n:'Narita Airport',ck:1},{a:1440,out:1,n:'Jakarta',ck:1}],g:[]},
 R:{p:[{a:0,x:27,y:70,n:'Asakusa Hotel'},{a:110,x:27,y:70,n:'Asakusa Hotel'},{a:180,x:84,y:54,n:'Ueno Station'},{a:330,out:1,n:'Narita Airport'},{a:1440,out:1,n:'Jakarta'}],g:[]}
};
const AG=[[0,'Now'],[60,'1 h ago'],[180,'3 h ago'],[1440,'Yesterday']];
const hs=()=>S.hist||(S.hist={k:null,ago:60});
const hm=a=>{let m=NOW_MIN-a,y=false;if(m<0){m+=1440;y=true;}return (y?'Yesterday ':'')+String(Math.floor(m/60)).padStart(2,'0')+'.'+String(m%60).padStart(2,'0');};
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const agoTxt=a=>a===0?'now':a<60?a+' min ago':a<1440?Math.round(a/60)+' h ago':'yesterday';
const hpts=(t,k)=>{const h=HIST[k];if(!h)return[];return h.p.filter(p=>modeOf(t,k)!=='checkin'||p.ck);};
const gapAt=(k,ago)=>((HIST[k]||{}).g||[]).find(g=>ago>=g[0]&&ago<=g[1]);
const posAt=(t,k,ago)=>{const pts=hpts(t,k);return pts.filter(p=>p.a>=ago).sort((a,b)=>a.a-b.a)[0]||pts[pts.length-1]||null;};

/* siapa yang riwayatnya boleh dilihat pengguna ini: host → semua peserta, Home Crew → orang yang dipantau */
function histWho(t){if(isGuest())return [guestRow(t).for];if(!isHost())return[];return joined(t).filter(x=>!remote(t,x)&&x!==S.me&&HIST[x]);}
function histKey(t){const w=histWho(t);if(!w.length)return null;const h=hs();if(!w.includes(h.k))h.k=w[0];return h.k;}

function trailSvg(t,k,ago){if(!ago||(t.cleared||{})[k])return '';
 const pts=hpts(t,k).filter(p=>!p.out&&p.a<=ago).sort((a,b)=>b.a-a.a);if(pts.length<2)return '';
 const g=HIST[k].g,seg=[];
 for(let i=0;i<pts.length-1;i++){const o=pts[i],n=pts[i+1];const dash=g.some(x=>x[1]<=o.a&&x[0]>=n.a);seg.push(`<line x1="${o.x}" y1="${o.y}" x2="${n.x}" y2="${n.y}" ${dash?'stroke-dasharray="5 5" opacity=".55"':''}/>`);}
 return `<svg class="trail" viewBox="0 0 100 100" preserveAspectRatio="none">${seg.join('')}</svg>${pts.map(p=>`<i class="tdot" style="left:${p.x}%;top:${p.y}%"></i>`).join('')}`;}
function ghost(t,k,ago){if(!ago||(t.cleared||{})[k]||gapAt(k,ago))return '';const p=posAt(t,k,ago);if(!p||p.out)return '';
 return `<span class="pin old ghost" style="left:${p.x}%;top:${p.y}%">${av(k)}<span class="tg">${agoTxt(ago)}</span></span>`;}

/* isi riwayat: ringkasan posisi pada waktu terpilih + daftar jam (dipakai layar riwayat host & kartu Home Crew) */
function histBody(t,k){
 const h=hs(),ago=h.ago,cleared=(t.cleared||{})[k],m=modeOf(t,k),nm_=PEOPLE[k].n;
 let at='',rows='';
 if(cleared){rows=`<div class="t-cap c2">${nm_} deleted their location history.</div>`;}
 else{
  const g=(HIST[k]||{}).g||[],gp=gapAt(k,ago),p=posAt(t,k,ago);
  at=!ago?`<div class="t-sub b">Now · ${m==='off'?'sharing paused':WHERE[k]}</div>`
    :gp?`<div class="t-sub b">${cap(agoTxt(ago))} · ${nm_} paused location sharing</div>`
    :p?`<div class="t-sub b">${cap(agoTxt(ago))} · ${p.n}${p.out?' <span class="t-cap c2">(outside the map)</span>':''}</div>`
    :`<div class="t-sub b">${cap(agoTxt(ago))} · no data yet</div>`;
  const items=[...hpts(t,k).filter(x=>x.a<=ago||x===p).map(x=>({a:x.a,h:`<div class="tl"><span class="tm">${hm(x.a)}</span><span class="grow"><span class="t-sub b" style="display:block">${x.n}</span><span class="t-cap c2">${x.out?'Outside the map':x.ck?'Check-in':'Live'}</span></span></div>`})),
   ...stList(t,k).filter(x=>x.a<=ago).map(x=>({a:x.a+.25,h:`<div class="tl st"><span class="tm">${hm(x.a)}</span><span class="grow"><span class="t-sub b" style="display:block">“${esc(x.text)}”</span><span class="t-cap c2">Status</span></span></div>`})),
   ...g.filter(x=>x[0]<=ago).map(x=>({a:x[0]+.5,h:`<div class="tl gap"><span class="tm">${hm(x[1])}–${hm(x[0]).replace('Yesterday ','')}</span><span class="grow"><span class="t-sub b" style="display:block">Sharing paused</span><span class="t-cap c2">No data in this range</span></span></div>`}))]
   .sort((a,b)=>a.a-b.a);
  rows=items.length?items.map(x=>x.h).join(''):`<div class="t-cap c2">${m==='checkin'?'No check-ins yet.':'No data yet.'}</div>`;
 }
 return `${at}${m==='off'&&!cleared?`<div class="t-cap" style="color:var(--warning)">${nm_} paused location sharing. Only points from before the pause are shown.</div>`:''}<div class="tls">${rows}</div>`;}

/* kartu riwayat versi Home Crew: bisa dilipat (lihat ghClosed di riwayat.js) */
function histCard(t,k){
 const h=hs(),ago=h.ago,m=modeOf(t,k),nm_=PEOPLE[k].n,who=histWho(t);
 const pick=who.length>1?`<div class="row" style="flex-wrap:wrap;gap:8px">${who.map(x=>`<button class="selchip ${x===k?'on':''}" data-act="histWho" data-id="${x}">${PEOPLE[x].n}</button>`).join('')}</div>`:'';
 const chips=`<div class="row" style="flex-wrap:wrap;gap:8px">${AG.map(a=>`<button class="selchip ${ago===a[0]?'on':''}" data-act="histAgo" data-v="${a[0]}">${a[1]}</button>`).join('')}</div>`;
 return `<div class="card stack" style="gap:10px"><div class="row" style="gap:8px"><span class="t-head grow">Location history · ${nm_}</span>${modePill(m)}${histInfo}</div>
 ${pick}${chips}<div class="stack" style="gap:10px">${histBody(t,k)}</div>
 ${isGuest()?`<button class="link t-foot" data-act="ghToggle">Close history</button>`:''}</div>`;}

/* ---------- pilihan peran host saat buat trip ---------- */
const HM=[['tour','Tour Leader','You’re on the trip. Participants can see where you are.'],['remote','Remote Host','You manage from afar. Your location isn’t shared.']];
const hmRow=(o,on,act)=>`<button class="li" data-act="${act}" data-v="${o[0]}" aria-pressed="${on}"><span class="grow"><span class="t-sub b" style="display:block">${o[1]}</span><span class="t-cap c2">${o[2]}</span></span><span class="radio ${on?'on':''}"></span></button>`;
const hostModeField=f=>`<div class="field"><label>Your role on this trip</label><div class="list">${HM.map(o=>hmRow(o,(f.mode||'tour')===o[0],'cmode')).join('')}</div>${f.mode==='remote'?`<div class="t-cap c2" style="margin-top:6px">As Remote Host you don’t travel. Invite at least one participant after creating the trip.</div>`:''}</div>`;
const hostModeCard=t=>`<div class="caps">Your role as host</div><div class="list">${HM.map(o=>hmRow(o,(t.hostMode||'tour')===o[0],'hostMode')).join('')}</div>`;

/* ---------- Home Crew ---------- */
function crewSection(t){const host=isHost(),me=S.me;const list=(t.guests||[]).filter(g=>host||g.for===me);
 return `<div class="caps">${host?'Home Crew':'Watched by'}</div>
 ${list.length?`<div class="list">${list.map(g=>`<div class="li">${av(g.k,1)}<span class="grow"><span class="t-sub b" style="display:block">${PEOPLE[g.k].n}</span><span class="t-cap c2">Home Crew · watching ${g.for===me?'you':PEOPLE[g.for].n}</span></span><button class="mini danger" data-act="crewRevoke" data-id="${g.k}">Remove</button></div>`).join('')}</div>`:`<div class="t-cap c2">${host?'No Home Crew yet.':'No one is watching you yet.'}</div>`}
 <button class="es-btn es-pri mpadd" style="flex:none" data-act="sheet" data-s="crew">${ic(P.users,'#fff',18)}${host?'Invite Home Crew':'Invite family to watch over me'}</button>
 ${note('Home Crew don’t join the trip. They only see the location, history, battery and today’s plan of the person they watch, and can’t forward the map.',P.eyeOff)}`;}

SH.crew=()=>{const t=T(),host=isHost();const opts=crew(t).filter(k=>!t.pending.includes(k));
 const w=S.cw=S.cw||{};if(!host)w.for=S.me;else if(!opts.includes(w.for))w.for=opts.find(k=>k!==S.me)||opts[0];
 const link='netra.app/hc/'+('HC'+t.id.slice(0,3)+w.for+'7K').toUpperCase();
 return {title:'Invite Home Crew',sub:host?'Pick who they’ll watch, then share the link.':'The family you invite can see where you are.',body:`<div class="stack">
  ${host?`<div class="field"><label>Who will they watch?</label><div class="row" style="flex-wrap:wrap;gap:8px">${opts.map(k=>`<button class="selchip ${w.for===k?'on':''}" data-act="crewFor" data-id="${k}">${PEOPLE[k].n}</button>`).join('')}</div></div>`:''}
  <div class="oid"><span class="t-sub b">${link}</span><button class="copy" data-act="crewCopy">${ic(P.copy,'#5233fd',14)}Copy</button></div>
  <div class="row" style="gap:8px"><button class="es-btn es-lime" data-act="crewWa">${ic(P.chat,'#1b0067',18)}WhatsApp</button><button class="es-btn es-soft" data-act="crewJoin">${ic(P.users,'#4526e0',18)}Demo: link opened</button></div>
  <div class="t-cap c2">This link is only for <b>${w.for===S.me?'you':PEOPLE[w.for].n}</b> and works for one person. They need the NETRA app and to be signed in. ${PEOPLE[w.for].n} gets a notification when the link is used, and can remove access anytime.</div></div>`};};
SH.crewwa=()=>{const t=T(),w=S.cw;return {title:'WhatsApp message',sub:'Preview of the message to family',body:`<div class="stack"><div class="chatbubble">Watch ${w.for===S.me?'aku':PEOPLE[w.for].n} during the trip <b>${esc(t.name)}</b> on NETRA TripSync. Open this link with the NETRA app.<br><span class="cp b">netra.app/hc/${('HC'+t.id.slice(0,3)+w.for+'7K').toUpperCase()}</span></div>
 ${bp('Send','data-act="closeToast" data-msg="Home Crew link sent (demo)."')}${bs('Demo: link opened','data-act="crewJoin"')}</div>`};};

const demoRow=t=>t.id==='jpkr'?`<div class="caps">Demo prototype · view as</div><div class="row" style="flex-wrap:wrap;gap:8px">${['R','D','B','S',...(t.guests||[]).map(g=>g.k)].map(k=>`<button class="selchip ${S.me===k?'on':''}" data-act="viewAs" data-id="${k}">${PEOPLE[k].n}${guestRow(t,k)?' · Home Crew':''}</button>`).join('')}</div>`:'';

/* ---------- tab Squad (menggantikan versi lama) ---------- */
function privacyBlock(t){const me=S.me;return `<div class="caps">Your location privacy</div>
 <div class="list">${[['live','Live Location','Your location updates on its own during the trip'],['checkin','Check-in only','Your location is shared only when you tap Check-in'],['off','Pause location sharing','The squad can’t see you']].map(o=>`<button class="li" data-act="share" data-v="${o[0]}"><span class="grow"><span class="t-sub b" style="display:block">${o[1]}</span><span class="t-cap c2">${o[2]}</span></span><span class="radio ${t.share[me]===o[0]?'on':''}"></span></button>`).join('')}</div>
 <button class="es-btn es-soft" style="flex:none;min-height:46px" data-act="histClear">${ic(P.out,'#4526e0',16)}Delete my location history</button>
 ${note('Only members of this trip can see your location, and sharing stops when the trip ends. History is visible only to the host and Home Crew you invite.',P.lock)}`;}
function tabSquad(t){const me=S.me,rm=remote(t,me);return {html:`
 ${myStatusCard(t)}
 ${esimNudge(t)}
 <div class="list">${t.members.map(k=>{const wait=t.pending.includes(k);const role=roleOf(t,k);
  return `<button class="li" ${isHost()&&k!==me?`data-act="sheet" data-s="member" data-id="${k}"`:k!==me&&!wait&&!remote(t,k)?`data-act="call" data-id="${k}"`:''}>${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${nm(k)}</span><span class="t-cap c2">${wait?'Invited · link not opened':remote(t,k)?role+' · not travelling':role+' · '+ML[t.share[k]]}</span>${k===me?'':stLine(t,k)}</span>${k===t.host?'<span class="pill warn">Host</span>':ic(isHost()?P.chev:P.phone,'#8a88a6',18)}</button>`;}).join('')}</div>
 <button class="es-btn es-soft" style="flex:none;min-height:46px" data-act="copyLink">${ic(P.link,'#4526e0',16)}Copy invite link</button>
 ${isHost()?hostModeCard(t):''}
 ${crewSection(t)}
 ${rm?note('You’re Remote Host: your location isn’t shared. You can still manage the itinerary and see participants’ location and history.',P.eyeOff):privacyBlock(t)}
 ${demoRow(t)}
 ${t.id==='jpkr'&&!t.pending.includes('Y')?`<button class="card row" style="text-align:left;border-style:dashed" data-act="switchMe">${ib('users',1)}<span class="grow"><span class="t-sub b" style="display:block">Demo: view as ${me==='R'?'Yoga (member)':'Raka (host)'}</span><span class="t-cap c2">Demo only</span></span></button>`:''}`,
 bar:`<button class="btn" style="background:var(--error-soft);color:var(--error)" data-act="sheet" data-s="leave">${ic(P.out,'#d92d2d',18)}Leave trip</button>`};}

/* ---------- tampilan Home Crew ---------- */
function guestView(t){const g=guestRow(t),k=g.for,m=modeOf(t,k),h=hs();h.k=k;
 const ev=t.days[1]||[],nxt=ev.find(e=>e.t>'13.20');
 const upd=(t.updates||[]).map((u,i)=>({...u,k:t.id+'u'+i})).filter(u=>(u.to||[]).includes(S.me)&&!(S.seen||{})[u.k]).slice(-1)[0];
 const pin=m==='off'?'':`<span class="pin" data-act="pinOpen" data-id="${k}" style="left:${POS[k][0]}%;top:${POS[k][1]}%">${stBubble(t,k)}${av(k)}<span class="tg">${m==='live'?'Live':'Check-in'}</span></span>`;
 const st=m==='live'?'Live · '+WHERE[k]:m==='checkin'?'Check-in · '+WHERE[k]:'Paused location sharing';
 return page(hdr(esc(t.name)),`
 <div class="trip-hero cv${t.cover}"><div class="row">${flags(t.countries,28)}<span class="grow"></span><span class="pill lime">Home Crew</span></div><div class="row" style="align-items:baseline;gap:8px"><span class="t-title2">${range(t)}</span><span class="t-cap">· Day 1 of ${nDays(t)}</span></div><div class="t-cap" style="opacity:.9">You’re watching ${PEOPLE[k].n} from home.</div></div>
 ${upd?`<div class="banner">${ic(P.bell,'#5233fd',18)}<span><b>${PEOPLE[upd.by].n}</b> ${upd.text}.</span><button class="link t-foot" data-act="ackUpdate" data-k="${upd.k}">OK</button></div>`:''}
 <div class="card row" style="gap:12px">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${PEOPLE[k].n}</span><span class="t-cap c2" style="display:block">${st}</span><span class="t-cap c2">${m==='off'?'Location not updating':'Last update '+UPD[k]}</span>${stLine(t,k)}${mpFor(t,k)}</span>${BAT[k]!=null?`<span class="batw"><span class="bat ${BAT[k]<=30?'low':''}"><i style="width:${BAT[k]}%"></i></span><span class="t-cap b">${BAT[k]}%</span></span>`:''}</div>
 ${BAT[k]!=null&&BAT[k]<=30?`<div class="es-note" style="background:var(--warning-soft);color:var(--warning)">${ic(P.alert,'#b25e00',16)}Battery ${PEOPLE[k].n} tinggal ${BAT[k]}%.</div>`:''}
 <div class="map" data-rm>${(rmSet(rmGuest(t,k)),'')}${mapBg}${pin}${trailSvg(t,k,S.ghOpen?h.ago:0)}${ghost(t,k,S.ghOpen?h.ago:0)}</div>
 ${S.ghOpen?histCard(t,k):ghClosed(t,k)}
 <div class="caps">Today’s plan · Day 1</div>
 <div class="list">${ev.length?ev.map(e=>`<div class="li"><span class="t-sub b" style="width:54px;flex:none">${e.t}</span><span class="grow"><span class="t-sub b" style="display:block">${esc(e.n)}</span><span class="t-cap c2">${esc(e.s||'')}</span></span>${e.t<='13.20'?ic(P.check,'#0e8a45',18,3):e===nxt?'<span class="pill soft">Next</span>':''}</div>`).join(''):`<div class="li t-cap c2">No activities yet.</div>`}</div>
 ${note('Your location isn’t shared, and this map can’t be forwarded. Watching stops when the trip ends.',P.eyeOff)}
 ${demoRow(t)}`,
 `<button class="btn" style="background:var(--error-soft);color:var(--error)" data-act="guestLeave">Stop watching ${PEOPLE[k].n}</button>`);}

/* ---------- aksi ---------- */
const PERAN_A={
 cmode(d){S.form.mode=d.v;refresh();},
 hostMode(d){if(!isHost())return;const t=T();if((t.hostMode||'tour')===d.v)return;
  if(d.v==='remote'&&!joined(t).some(k=>k!==t.host)){toast('Remote Host needs at least one participant who has joined.');return;}
  t.hostMode=d.v;logUpdate(t,d.v==='remote'?'is now Remote Host and isn’t travelling':'is now Tour Leader and is travelling');
  refresh();toast('Your role: '+(d.v==='remote'?'Remote Host':'Tour Leader')+'.');},
 histAgo(d){hs().ago=+d.v;refresh();},
 histWho(d){hs().k=d.id;refresh();},
 histClear(){const t=T();(t.cleared=t.cleared||{})[S.me]=true;refresh();toast('Your location history was deleted.');},
 crewFor(d){(S.cw=S.cw||{}).for=d.id;drawSheet();},
 crewFor2(d){S.cw={for:d.id};openSheet('crew');},
 crewCopy(){const t=T(),w=S.cw;navigator.clipboard?.writeText('netra.app/hc/'+('HC'+t.id.slice(0,3)+w.for+'7K').toUpperCase()).catch(()=>{});toast('Home Crew link copied.');},
 crewWa(){openSheet('crewwa');},
 crewJoin(){const t=T(),w=S.cw,used=(t.guests||[]).map(g=>g.k),k=GUESTS.find(x=>!used.includes(x));
  if(!k){closeSheet();toast('All sample Home Crew are used up.');return;}
  (t.guests=t.guests||[]).push({k,for:w.for});(t.updates=t.updates||[]).push({by:k,text:'joined as Home Crew and can see where you are',to:[w.for]});
  closeSheet();refresh();toast(PEOPLE[k].n+' joined as Home Crew '+(w.for===S.me?'you':PEOPLE[w.for].n)+'.');},
 crewRevoke(d){const t=T(),g=guestRow(t,d.id);if(!g||!(isHost()||g.for===S.me))return;t.guests=t.guests.filter(x=>x.k!==d.id);refresh();toast(PEOPLE[d.id].n+' was removed from Home Crew.');},
 guestLeave(){const t=T(),g=guestRow(t);if(!g)return;t.guests=t.guests.filter(x=>x.k!==S.me);S.me='R';S.tab='squad';refresh();toast('You stopped watching '+PEOPLE[g.for].n+'.');},
 viewAs(d){S.me=d.id;S.day=1;S.hist=null;refresh();toast('Now viewing as '+PEOPLE[d.id].n+'.');}
};

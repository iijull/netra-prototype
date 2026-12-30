/* ================= HELPERS ================= */
const $=s=>document.querySelector(s);
const cur=()=>S.stack[S.stack.length-1];
const T=()=>S.trips[S.tid];
const isHost=()=>T().host===S.me;
const canPlan=()=>isHost()||T().co.includes(S.me);
const joined=t=>t.members.filter(k=>!t.pending.includes(k));
const nm=k=>PEOPLE[k].n+(k===S.me?' (you)':'');
const av=(k,lg)=>`<span class="av ${lg?'lg':''}" style="background:${PEOPLE[k].c}">${k}</span>`;
const avs=ks=>`<span class="avs">${ks.map(k=>av(k)).join('')}</span>`;
const flags=(arr,s=22)=>`<span class="flags">${arr.map(c=>`<img src="${FLAG(c)}" alt="${CN[c]||c}" style="width:${s}px;height:${s}px">`).join('')}</span>`;
const dt=s=>new Date(s+'T00:00:00');
const nDays=t=>Math.max(1,Math.round((dt(t.end)-dt(t.start))/864e5)+1);
const range=t=>{const a=dt(t.start),b=dt(t.end);return a.getMonth()===b.getMonth()?`${a.getDate()}–${b.getDate()} ${MON[b.getMonth()]} ${b.getFullYear()}`:`${a.getDate()} ${MON[a.getMonth()]} – ${b.getDate()} ${MON[b.getMonth()]} ${b.getFullYear()}`;};
const dayDate=(t,i)=>{const d=dt(t.start);d.setDate(d.getDate()+i-1);return d;};
const readyN=t=>crew(t).filter(k=>t.esim[k]==='ok'||t.esim[k]==='other').length;

const hdr=(title,right='')=>`<div class="status-pad"></div><div class="hdr"><button class="back" data-act="back" aria-label="Back">${ic(P.back,'#fff',22,2.4)}</button><div class="title">${title}</div>${right}</div>`;
const page=(head,body,bottom='')=>`${head}<div class="scroll"><div class="pad stack">${body}</div><div style="height:16px"></div></div>${bottom?`<div class="bottombar">${bottom}</div>`:''}`;
const bp=(label,attrs,dis)=>`<button class="btn btn-p" ${attrs} ${dis?'disabled':''}>${label}</button>`;
const bs=(label,attrs)=>`<button class="btn btn-s" ${attrs}>${label}</button>`;
const note=(t,icon=P.info)=>`<div class="banner">${ic(icon,'#5233fd',18)}<span>${t}</span></div>`;
const ib=(icon,sm,c='#5233fd')=>`<span class="ibub ${sm?'sm':''}">${ic(P[icon],c,sm?18:20)}</span>`;
const li=(icon,t,s,attrs,right)=>`<button class="li" ${attrs}>${ib(icon)}<span class="grow"><span class="t-sub b" style="display:block">${t}</span><span class="t-cap c2">${s}</span></span>${right??ic(P.chev,'#8a88a6',18)}</button>`;
const sw=(on,key)=>`<button class="sw ${on?'on':''}" data-act="toggle" data-k="${key}" aria-pressed="${on}" aria-label="Change"></button>`;
const empty=(icon,t,s,btn='')=>`<div class="es-empty">${ib(icon)}<div class="t-head">${t}</div><div class="t-sub c2">${s}</div>${btn}</div>`;
const field=(label,bind,val,attrs='')=>`<div class="field"><label>${label}</label><input class="input" data-bind="${bind}" value="${String(val).replace(/"/g,'&quot;')}" ${attrs}></div>`;
const esc=s=>String(s).replace(/[<>&]/g,c=>({'<':'&lt;','>':'&gt;','&':'&amp;'}[c]));

const planCard=(id,act,cta)=>{const p=PLANS[id];return `<div class="pkg" data-act="${act}" data-id="${id}">
 <div class="row">${flags(p.flags)}<span class="t-foot b c2 grow">${p.name}</span></div>
 <div class="main"><span class="quota">${p.quota}</span><span class="days">${p.days} days</span><span class="price">${idr(p.price)}</span></div>
 <div class="chips"><span class="chip">${ic(P.zap,'#5c5a7a',13)}5G</span><span class="chip">${ic(P.globe,'#5c5a7a',13)}${p.cov}</span><span class="chip">${ic(P.signal,'#5c5a7a',13)}2 operators</span></div>
 <div class="divider"></div><div class="foot"><span class="link t-foot">${cta} ${ic(P.chev,'#5233fd',14)}</span></div></div>`;};

/* ================= SCREENS ================= */
const V={};

V.home=()=>{const mine=S.order.map(i=>S.trips[i]).filter(Boolean)[0];return `<div class="scroll">
 <div class="hero hero-home hero-plain" style="height:calc(250px + var(--sat))">
  <div class="hero-home-bg"></div><div style="position:absolute;inset:0;z-index:1;background:linear-gradient(90deg,rgba(25, 0, 100,.65),rgba(25, 0, 100,.15) 70%)"></div>
  <div class="sat"></div>
  <div class="row" style="padding:8px 16px 0"><button class="circle-btn" data-act="toast" data-msg="Back to the NETRA menu.">${ic(P.back,'#fff',20,2.4)}</button><span class="t-body b grow">eSIM Travel</span><button class="circle-btn" data-act="toast" data-msg="eSIM history lives in eSIM Travel.">${ic(P.receipt,'#fff',18)}</button></div>
  <div style="position:relative;z-index:2;padding:14px 16px 0;text-shadow:0 2px 10px rgba(20, 0, 80,.6)"><div class="t-title1" style="font-weight:900">Where to?</div><div class="t-sub b">190+ countries. Ready in 1 minute.</div></div>
 </div>
 <div class="pad stack">
  <div class="ts-banner" data-act="go" data-to="trips">
   <div class="row"><span class="ts-ic">${ic(P.route,'#1b0067',22)}</span><span class="grow"><span class="t-head" style="display:block">TripSync</span><span class="t-cap" style="opacity:.8">Plan a trip with your squad</span></span><span class="pill lime">New</span></div>
   ${mine?`<div class="row" style="padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.12)">${flags(mine.countries)}<span class="grow"><span class="t-sub b" style="display:block">${esc(mine.name)}</span><span class="t-cap" style="opacity:.8">${range(viewOf(mine))}</span></span>${ic(P.chev,'#fff',18)}</div>`:`<div class="t-foot" style="opacity:.85">A shared itinerary, friends on the map and trip moments in one place.</div>`}
   <div class="row">${avs(['R','D','B','S'])}<span class="grow"></span><button class="mini lime" data-act="newTrip">${ic(P.plus,'#1b0067',16,2.6)}Create trip</button></div>
  </div>
  <div class="t-head">Popular destinations</div>
  <div class="tiles">${['jp','sg','tw','my'].map(c=>`<button class="tile" data-act="toast" data-msg="The list of plans ${CN[c]} is in eSIM Travel."><img src="${FLAG(c)}" alt=""><span class="t-cap b">${CN[c]}</span></button>`).join('')}</div>
  <div class="t-head">Popular plans</div>
  ${['jk5','a10','a20'].map(i=>planCard(i,'buyFrom','View details')).join('')}
 </div></div>`;};

V.trips=()=>{const list=S.order.map(i=>S.trips[i]).filter(Boolean);return page(hdr('TripSync'),`
 <div class="caps">Current &amp; upcoming trips</div>
 ${list.length?list.map(t=>`<div class="trip-hero cv${t.cover}" data-act="openTrip" data-id="${t.id}"><div class="row">${flags(t.countries,28)}<span class="grow"></span><span class="pill">${t.id==='jpkr'?'3 days left':'Upcoming'}</span></div>
   <div class="t-title2">${esc(t.name)}</div><div class="t-foot" style="opacity:.9">${range(viewOf(t))} · ${t.countries.length} countries</div>
   <div class="row">${avs(joined(t).filter(k=>!remote(t,k)))}<span class="grow"></span><span class="t-cap b">${t.host===S.me?'You '+roleOf(t,t.host):roleOf(t,t.host)+': '+PEOPLE[t.host].n}</span></div>
   <div class="row t-cap b" style="gap:6px;padding:8px 12px;border-radius:12px;background:rgba(255,255,255,.14)">${ic(P.check,'#7ee2be',15,3)}${readyN(t)} of ${crew(t).length} members have eSIM ready</div></div>`).join('')
  :`<div class="card">${empty('route','No trips yet','Create your first trip, then invite your squad with a link.')}</div>`}
 ${S.invite==='open'?`<div class="caps">Invitations</div><div class="card stack"><div class="row">${flags(['th'],32)}<span class="grow"><span class="t-body b" style="display:block">Bangkok Holiday</span><span class="t-cap c2">From Yoga · 14–18 Jan 2027 · 3 members</span></span></div>
   <div class="row" style="gap:8px"><button class="es-btn es-soft" data-act="invite" data-v="no">Decline</button><button class="es-btn es-pri" data-act="invite" data-v="yes">Join</button></div></div>`:''}
 <button class="card row" style="text-align:left" data-act="go" data-to="tpl" data-id="UMRAH9">${ib('copy')}<span class="grow"><span class="t-body b" style="display:block">Got a template link?</span><span class="t-cap c2">Use an itinerary from an organizer or a friend, e.g. 9-Day Umrah.</span></span>${ic(P.chev,'#8a88a6',18)}</button>
 <div class="caps">Done</div>
 <button class="card row" style="text-align:left" data-act="go" data-to="recap" data-id="sg">${flags(['sg'],32)}<span class="grow"><span class="t-body b" style="display:block">Singapore Weekend</span><span class="t-cap c2">7–9 Nov 2026 · 4 members · 86 photos</span></span><span class="link t-foot">View recap</span></button>`,
 bp(ic(P.plus,'#fff',20,2.6)+'Create a new trip','data-act="newTrip"'));};

V.create=()=>{const f=S.form;const tp=f.tpl&&tpls()[f.tpl];return page(hdr(tp?'Trip from template':'Create trip'),`
 ${tp?note('Itinerary <b>'+esc(tp.name)+'</b> ('+f.tn+' days, '+tplEv(tp)+' activities) is copied. Dates aren’t. Pick your departure date and the return date follows the length.',P.copy):''}
 <div class="t-sub c2">Name the trip, pick countries and dates. You become the host.</div>
 ${field('Trip name','form.name',f.name,'maxlength="40"')}
 <div class="field"><label>Destination countries</label><div class="row" style="flex-wrap:wrap;gap:8px">${[...POPULER,...f.countries.filter(c=>!POPULER.includes(c))].map(c=>`<button class="selchip ${f.countries.includes(c)?'on':''}" data-act="country" data-v="${c}">${flags([c],18)}${CN[c]}</button>`).join('')}<button class="selchip" style="border-style:dashed;color:var(--link-strong)" data-act="openCountries">${ic(P.search,'#4526e0',16)}Find another country</button></div></div>
 ${dateField()}
 ${hostModeField(f)}
 <div class="field"><label>Cover colour</label><div class="row" style="gap:10px">${[0,1,2,3,4].map(i=>`<button class="swatch cv${i} ${f.cover===i?'on':''}" data-act="cover" data-v="${i}" aria-label="Cover ${i+1}">${f.cover===i?ic(P.check,'#fff',18,3):''}</button>`).join('')}</div></div>
 ${note('As host, you can build the itinerary, invite people and manage members. Members can suggest places.')}`,
 whyLine('createWhy',createWhy())+bp('Create trip &amp; invite squad','data-act="createTrip" id="createBtn"',!createOk()));};
function countryRow(c){const on=S.form.countries.includes(c);return `<button class="li" data-act="country" data-v="${c}" aria-pressed="${on}">${flags([c],28)}<span class="grow t-sub b">${CN[c]}</span><span class="check ${on?'on':''}">${ic(P.check,'#fff',14,3)}</span></button>`;}
function countryResults(){const q=S.cq.trim().toLowerCase();const all=Object.keys(CN).sort((a,b)=>CN[a].localeCompare(CN[b],'en'));
 if(!q)return `<div class="caps">Often picked</div><div class="list">${POPULER.map(countryRow).join('')}</div><div class="caps">All countries</div><div class="list">${all.map(countryRow).join('')}</div>`;
 const hit=all.filter(c=>cKey(c).includes(q)).sort((a,b)=>CN[b].toLowerCase().startsWith(q)-CN[a].toLowerCase().startsWith(q));
 return hit.length?`<div class="list">${hit.map(countryRow).join('')}</div>`:`<div class="card">${empty('search','Country not found','Try the country name, not a city.')}</div>`;}
V.countries=()=>{const n=S.form.countries.length;return page(hdr('Pick destination countries'),`
 <label class="es-search">${ic(P.search,'#8a88a6',18)}<input data-bind="cq" value="${esc(S.cq).replace(/"/g,'&quot;')}" placeholder="Search country" aria-label="Search country" autocomplete="off" enterkeyhint="search"></label>
 ${n?`<div class="row" style="flex-wrap:wrap;gap:8px">${S.form.countries.map(c=>`<button class="selchip on" data-act="country" data-v="${c}" aria-label="Delete ${CN[c]}">${flags([c],18)}${CN[c]} ✕</button>`).join('')}</div>`:''}
 <div id="ctyRes" class="stack">${countryResults()}</div>`,
 bp(n?`Done · ${n} countries`:'Done','data-act="back"'));};
const createOk=()=>S.form.name.trim()&&S.form.countries.length&&S.form.start&&S.form.end&&S.form.end>=S.form.start;
/* alasan tombol masih mati */
const whyLine=(id,text)=>`<div class="why" id="${id}" role="status">${text}</div>`;
const createWhy=()=>{const f=S.form,m=[];if(!f.name.trim())m.push('a trip name');if(!f.countries.length)m.push('a destination country');if(!(f.start&&f.end&&f.end>=f.start))m.push('your dates');return m.length?'Add '+new Intl.ListFormat('en').format(m)+' to continue.':'';};
const whoWhy=()=>{const m=[];if(!S.who.name.trim())m.push('a nickname');if(S.who.phone.replace(/\D/g,'').length<9)m.push('a phone number (9 digits or more)');return m.length?'Add '+m.join(' and ')+' to continue.':'';};

V.invitePage=()=>{const t=T();return page(hdr('Invite your squad'),`
 <div class="trip-hero cv${t.cover}"><div class="row">${flags(t.countries,28)}<span class="grow"></span><span class="pill">You ${roleOf(t,t.host)}</span></div><div class="t-title2">${esc(t.name)}</div><div class="t-foot">${range(t)}</div></div>
 <div class="card stack"><div class="t-head">Share the invite link</div>
  <div class="oid"><span class="t-sub b">netra.app/t/JPKR7H2Q</span><button class="copy" data-act="copyLink">${ic(P.copy,'#5233fd',14)}Copy</button></div>
  <div class="row" style="gap:8px"><button class="es-btn es-lime" data-act="sheet" data-s="wa">${ic(P.chat,'#1b0067',18)}WhatsApp</button><button class="es-btn es-soft" data-act="sheet" data-s="qr">${ic(P.qr,'#4526e0',18)}QR code</button></div>
  <div class="t-cap c2">Friends without the NETRA app are asked to download it first.</div></div>
 <div class="caps">Invite status · ${joined(t).filter(k=>!remote(t,k)).length}/${crew(t).length} joined</div>
 <div class="list">${t.members.filter(k=>k!==t.host).map(k=>{const wait=t.pending.includes(k);return `<div class="li">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${PEOPLE[k].n}</span><span class="t-cap ${wait?'c2':'cok'}">${wait?'Link not opened':'Joined'}</span></span>${wait?`<button class="link t-foot" data-act="toast" data-msg="Link sent again to ${PEOPLE[k].n}.">Send again</button>`:ic(P.check,'#0e8a45',18,3)}</div>`;}).join('')||`<div class="li"><span class="t-sub c2">No one invited yet. Share the link above.</span></div>`}</div>`,
 bp('Continue to trip','data-act="toTrip"'));};

V.web=()=>`<div class="scroll">
 <div class="web"><div class="sat"></div><div class="urlbar">${ic(P.lock,'#fff',13)}netra.app/t/JPKR7H2Q</div>
  <div style="margin-top:26px;display:flex;justify-content:center">${av('R',1)}</div>
  <div class="t-sub" style="margin-top:10px;opacity:.85">Raka invited you to join</div><div class="t-title1">Japan–Korea Trip</div>
  <div class="row" style="justify-content:center;margin-top:8px">${flags(['jp','kr'])}<span class="t-foot">20–27 Dec 2026</span></div></div>
 <div class="pad stack" style="margin-top:-34px">
  <div class="card row">${avs(['R','D','B','S'])}<span class="grow"></span><span class="t-foot c2">4 people have joined</span></div>
  <div class="card stack"><div class="t-head">With TripSync you can</div>
   ${[['cal','Plan together','A day-by-day schedule with reminders'],['pin','Squad map','See friends and meeting points'],['camera','Moments','Share photos with the squad and on social media']].map(x=>`<div class="row">${ib(x[0],1)}<span class="grow"><span class="t-sub b" style="display:block">${x[1]}</span><span class="t-cap c2">${x[2]}</span></span></div>`).join('')}</div>
  <div class="t-cap c2" style="text-align:center">After installing the NETRA app, open this link again. You’ll go straight to the trip.</div>
 </div></div>
 <div class="bottombar">${bp(ic(P.download,'#fff',20)+'Download the NETRA app','data-act="go" data-to="who"')}${bs('Already have it? Open in the app','data-act="go" data-to="join"')}</div>`;

V.who=()=>page(hdr('Say hello first'),`
 <div class="t-sub c2">So the squad knows who’s joining.</div>
 ${field('Nickname','who.name',S.who.name,'maxlength="20"')}
 ${field('Phone number','who.phone',S.who.phone,'inputmode="tel" maxlength="20"')}
 ${note('Only members of this trip can see your number, to call each other if someone gets lost.')}`,
 whyLine('whoWhy',whoWhy())+bp('Continue','data-act="go" data-to="join" id="whoBtn"',!whoOk()));
const whoOk=()=>S.who.name.trim()&&S.who.phone.replace(/\D/g,'').length>=9;

V.join=()=>{const t=S.trips.jpkr;const has=t.esim.Y!=='none';return page(hdr('Join trip'),`
 <div class="card row">${flags(['jp','kr'],26)}<span class="grow"><span class="t-sub b" style="display:block">Japan–Korea Trip</span><span class="t-cap c2">Host: Raka · 20–27 Dec 2026</span></span>${avs(['R','D','B','S'])}</div>
 <div class="t-head">How do you want to share your location?</div>
 ${[['live','target','Live Location','Your location updates on its own during the trip dates (20–27 Dec).'],['checkin','flag','Check-in','Your location is shared only when you tap Check-in.'],['off','eyeOff','Not now','You can still see the itinerary and moments. You can change this later.']].map(o=>`<button class="opt ${S.pick===o[0]?'on':''}" data-act="pickShare" data-v="${o[0]}">${ib(o[1],1)}<span class="grow"><span class="t-sub b" style="display:block">${o[2]}</span><span class="t-cap c2">${o[3]}</span></span><span class="radio ${S.pick===o[0]?'on':''}"></span></button>`).join('')}
 ${note('Only members of this trip can see your location, and only during the trip dates. You can pause anytime.',P.shield)}
 <div class="t-head">Your data during the trip?</div>
 <div class="t-cap c2" style="margin-top:-6px">So the host knows who needs help. The host only sees ready or not.</div>
 ${[['netra','sim','NETRA eSIM',has?'eSIM bought, check your email to install it.':'Don’t have one? Pick a Japan &amp; Korea plan in eSIM Travel.'],['other','wifi','Another plan','Local SIM, roaming or another eSIM provider. Details aren’t shared.'],['none','alert','Nothing yet','No problem. You can still join, and the host can help or remind you.']].map(o=>`<button class="opt ${S.conn===o[0]?'on':''}" data-act="connPick" data-v="${o[0]}">${ib(o[1],1)}<span class="grow"><span class="t-sub b" style="display:block">${o[2]}</span><span class="t-cap c2">${o[3]}</span></span><span class="radio ${S.conn===o[0]?'on':''}"></span></button>`).join('')}
 ${S.conn==='netra'&&!has?`<button class="link t-foot" data-act="buyStart" data-for="self">See eSIM plans</button>`:''}
 <div class="row" style="gap:8px">${ic(P.check,'#0e8a45',18,3)}<span class="t-cap c2">Your phone supports eSIM</span></div>`,
 whyLine('joinWhy',S.pick?'':'Choose how to share your location to join.')+bp('Join trip','data-act="doJoin"',!S.pick));};

/* ---------- Trip (5 tab) ---------- */
V.trip=()=>{const t=T();if(isGuest())return guestView(t);const body={plan:tabPlan,explore:tabExplore,map:tabMap,moment:tabMoment,squad:tabSquad}[S.tab](t);
 return page(hdr(esc(t.name),`<button class="back" data-act="sheet" data-s="tplshare" aria-label="Share as template">${ic(P.share,'#fff',19)}</button><button class="back" data-act="go" data-to="ready" aria-label="eSIM readiness">${ic(P.sim,'#fff',20)}</button>`),
 `${S.tab==='plan'?`<div class="trip-hero cv${t.cover}" data-act="go" data-to="ready"><div class="row">${flags(t.countries,28)}<span class="grow"></span><span class="pill lime">${t.id==='jpkr'?'3 days left':'Upcoming'}</span></div><div class="row" style="align-items:baseline;gap:8px"><span class="t-title2">${range(viewOf(t))}</span><span class="t-cap">· ${visDays(t).length} days</span></div><div class="row">${avs(joined(t).filter(k=>!remote(t,k)))}<span class="grow"></span><span class="t-cap b">${crew(t).length?readyN(t)+'/'+crew(t).length+' eSIM ready':'No participants yet'}</span></div><div class="es-bar dark"><i style="width:${(crew(t).length?readyN(t)/crew(t).length*100:0)}%"></i></div></div>`:''}
 <div class="tabs">${[['plan','Plan'],['explore','Explore'],['map','Map'],['moment','Moments'],['squad','Squad']].map(x=>`<button class="${S.tab===x[0]?'on':''}" data-act="tab" data-v="${x[0]}">${x[1]}</button>`).join('')}</div>
 ${body.html}`,body.bar||'');};

/* pembaruan dari host/co-host (mis. Meeting Point baru): tampil di tab Rencana dan Peta sampai di-Oke */
function updBanner(t){const upd=(t.updates||[]).map((u,i)=>({...u,k:t.id+'u'+i})).filter(u=>u.by!==S.me&&(!u.to||u.to.includes(S.me))&&!(S.seen||{})[u.k]).slice(-1)[0];
 return upd?`<div class="banner">${ic(P.bell,'#5233fd',18)}<span><b>${PEOPLE[upd.by].n}</b> ${upd.text}.</span><button class="link t-foot" data-act="ackUpdate" data-k="${upd.k}">OK</button></div>`:'';}
function tabPlan(t){const vis=visDays(t);const n=nDays(t);if(!vis.includes(S.day))S.day=vis[0];const ev=t.days[S.day]||[],next=t.id==='jpkr'?kumpul(t):null;
 const tap=(e,i)=>canPlan()?`data-act="editEv" data-i="${i}"`:e.pl?`data-act="go" data-to="place" data-id="${e.pl}"`:'';
 return {html:`
 ${updBanner(t)}
 <div class="hscroll days">${vis.map(day=>{const d=dayDate(t,day),lim=canPlan()&&t.only&&t.only[day];return `<button class="${S.day===day?'on':''}" data-act="day" data-v="${day}">Day ${day}<small>${DAYNAME[d.getDay()]} ${d.getDate()} ${MON[d.getMonth()]}</small>${lim?`<em title="Selected members only">${t.only[day].length}</em>`:''}</button>`;}).join('')}${canPlan()&&n<30?`<button class="addday" data-act="addDay" aria-label="Add day">+<small>Day</small></button>`:''}</div>
 ${canPlan()&&t.members.length>1&&((t.n0&&S.day>t.n0)||(t.only&&t.only[S.day]))?`<button class="card row" style="text-align:left" data-act="who">${ib('users',1)}<span class="grow"><span class="t-sub b" style="display:block">Who joins Day ${S.day}</span><span class="t-cap c2">${whoNames(t,t.only&&t.only[S.day]?t.only[S.day]:t.members)}</span></span><span class="link t-foot">Change</span></button>`:''}
 ${canPlan()?`<div style="text-align:right;margin-top:-6px"><button class="link t-foot" data-act="editDates">Change trip dates</button></div>`:''}
 ${ev.length?`<div class="list">${ev.map((e,i)=>`<div class="ev" ${tap(e,i)}><time>${e.t}</time>${ib(e.i,1)}<span class="grow"><span class="t-sub b" style="display:block">${esc(e.n)}</span><span class="t-cap c2 clip">${esc(e.note||e.s)}</span>${e.spot&&e.spot!==e.s?`<span class="t-cap clip cp b">Meet at ${esc(e.spot)}</span>`:''}${next&&next.e===e?`<span class="flagtag">${ic(P.flag,'#1b674b',11,2.6)}Next destination</span>`:''}</span><button class="rowbtn" data-act="bell" data-i="${i}" aria-label="Reminder">${ic(P.bell,e.bell?'#5233fd':'#c9c5db',18)}</button></div>`).join('')}</div>
  <div class="t-cap c3" style="text-align:center">Times in ${zona(t,S.day)}.${canPlan()?' Tap an activity to edit it.':''}</div>`
  :`<div class="card">${empty('cal','No activities yet on Day '+S.day,canPlan()?'Add several places at once, or find ideas in Explore.':'Suggest a place and the host can add it to the itinerary.')}</div>`}
 ${t.props.length?`<button class="card row" style="text-align:left" data-act="go" data-to="props">${ib('star',1)}<span class="grow"><span class="t-sub b" style="display:block">${t.props.length} place suggestions waiting</span><span class="t-cap c2">From ${[...new Set(t.props.map(p=>PEOPLE[p.by].n))].join(' and ')}</span></span>${ic(P.chev,'#8a88a6',18)}</button>`:''}
 ${t.id==='jpkr'?`<div class="list">${li('bell','See a sample reminder','How it looks on your lock screen on the day','data-act="go" data-to="lock"')}</div>`:''}`,
 bar:canPlan()?bp(ic(P.plus,'#fff',20,2.6)+'Add activity','data-act="addNew"'):bp(ic(P.plus,'#fff',20,2.6)+'Suggest a place','data-act="tab" data-v="explore"')};}

const CITIES={jp:['Tokyo','Kyoto','Osaka'],kr:['Seoul','Busan']};
function expPlaces(){const x=S.exp;const q=x.q.trim().toLowerCase();return Object.entries(PL).filter(([,p])=>p.c===x.c&&p.city===x.city&&(!x.cat||p.tags.includes(x.cat))&&(!q||(p.n+' '+p.area+' '+p.type).toLowerCase().includes(q)));}
function expResults(){const list=expPlaces();if(!list.length)return `<div class="card">${empty('search','No recommendations yet','Nothing for this city or category yet.')}</div>`;
 const filtering=S.exp.cat||S.exp.q.trim();const must=filtering?[]:list.filter(([,p])=>p.tags.includes('Must-see'));const rest=filtering?list:list.filter(([,p])=>!p.tags.includes('Must-see'));
 return `${must.length?`<div class="row"><span class="caps grow">Must-visit in ${S.exp.city}</span>${S.exp.city==='Tokyo'?`<button class="link t-foot" data-act="go" data-to="exmap">View map</button>`:''}</div>
  <div class="hscroll">${must.map(([k,p])=>`<button class="pcard" data-act="go" data-to="place" data-id="${k}">${art(p.art,96)}<span class="t-sub b">${p.n}</span><span class="t-cap c2">${p.area} · ${p.type}</span><span class="row" style="gap:6px;min-height:26px">${likers(k).length?avs(likers(k))+`<span class="t-cap cp b">${likers(k).length} want to go</span>`:''}</span></button>`).join('')}</div>`:''}
 ${rest.length?`<div class="list">${rest.map(([k,p])=>`<button class="li" data-act="go" data-to="place" data-id="${k}">${art(p.art,48,'thumb')}<span class="grow"><span class="t-sub b" style="display:block">${p.n}</span><span class="t-cap c2">${p.area} · ${p.type}</span></span>${ic(P.chev,'#8a88a6',18)}</button>`).join('')}</div>`:''}`;}
function tabExplore(t){const cs=t.countries.filter(c=>CITIES[c]);
 if(!cs.length)return {html:`<div class="card">${empty('search','No recommendations yet','Recommendations are only available for Japan and South Korea.')}</div>`};
 if(!cs.includes(S.exp.c)){S.exp.c=cs[0];S.exp.city=CITIES[cs[0]][0];}
 const x=S.exp;const wish=Object.keys(PL).filter(k=>likers(k).length&&cs.includes(PL[k].c)).length;
 return {html:`<div class="row" style="gap:8px">${cs.map(c=>`<button class="selchip ${x.c===c?'on':''}" data-act="exC" data-v="${c}">${flags([c],18)}${CN[c]}</button>`).join('')}</div>
 <div class="hscroll">${CITIES[x.c].map(c=>`<button class="es-chip ${x.city===c?'on':''}" data-act="exCity" data-v="${c}">${c}</button>`).join('')}</div>
 <label class="es-search">${ic(P.search,'#8a88a6',18)}<input data-bind="exp.q" value="${esc(x.q)}" placeholder="Search places, food or areas"></label>
 <div class="cats">${[['Must-see','star'],['Food','food'],['Shopping','bag'],['Alam','tree'],['Culture','temple']].map(c=>`<button class="${x.cat===c[0]?'on':''}" data-act="exCat" data-v="${c[0]}">${ib(c[1],1)}${c[0]}</button>`).join('')}<button data-act="go" data-to="important">${ib('shield',1)}Essentials</button></div>
 <div id="exRes" class="stack">${expResults()}</div>
 <div class="list">${li('shield','Key places','Hotels, airports, stations, emergency contacts','data-act="go" data-to="important"')}${li('heart','Squad wishlist · '+wish,'From suggestions and likes','data-act="go" data-to="wish"')}</div>`};}

const POS={R:[27,70],D:[58,33],B:[82,50],S:[20,39],Y:[84,84]};
const WHERE={D:'Kaminarimon Gate',B:'Nakamise-dori',S:'Asakusa Station',R:'Asakusa Hotel',Y:'Ueno Park'};
const DIST={D:'120 m',B:'240 m',S:'300 m',R:'650 m',Y:'1.2 km'};
const mapBg=`<i class="park" style="left:55%;top:6%;width:30%;height:26%"></i><i class="park" style="left:6%;top:70%;width:24%;height:22%"></i><i class="blk" style="left:8%;top:6%;width:17%;height:18%"></i><i class="blk" style="left:38%;top:4%;width:12%;height:22%"></i><i class="blk" style="left:75%;top:36%;width:19%;height:18%"></i><i class="blk" style="left:36%;top:34%;width:16%;height:12%"></i><i class="river" style="left:-10%;top:66%;width:120%;height:17%"></i><i class="road" style="left:0;top:28%;width:100%;height:14px"></i><i class="road" style="left:0;top:52%;width:100%;height:10px"></i><i class="road" style="left:30%;top:0;width:15px;height:100%"></i><i class="road" style="left:72%;top:0;width:12px;height:100%;transform:rotate(-7deg)"></i>`;
const meetPin=name=>`<i class="zone" style="left:57%;top:41%"></i><span class="mlabel dark" style="left:57%;top:56%">${ic(P.flag,'#7ee2be',13)}<span class="mname">${name}</span></span>`;
function modeOf(t,k){return remote(t,k)||t.pending.includes(k)?'off':t.share[k];}
function destCard0(t){const k=kumpul(t);if(!k)return note('No destination yet. Add an activity in the Plan tab.',P.flag);
 return `<div class="card row">${ib('flag',1)}<span class="grow" style="min-width:0"><span class="t-cap c2" style="display:block">Destination now${k.manual?' · set manually':''}</span><span class="t-sub b" style="display:block">${k.n}</span><span class="t-cap c2">Day ${k.day} · ${k.t}${k.a!==k.n?' · '+k.a:''}</span>${k.waiting?`<span class="t-cap" style="display:block;color:var(--warning)">Place “${k.waiting}” isn’t filled in.</span>`:''}</span>${canPlan()?'<button class="mini" data-act="changeGoto">Change</button>':''}</div>`;}
function tabMap(t){
 if(t.id!=='jpkr')return {html:`${kumpul(t)?destCard(t):mpAdd()}<div class="card">${empty('pin','The map turns on during the trip','The squad appears after members join and choose how to share their location.')}</div>`};
 const me=S.me,mine=modeOf(t,me);const mem=joined(t).filter(k=>!remote(t,k));const nal=isHost()?alertsOf(t).length:0;const cnt=m=>mem.filter(k=>modeOf(t,k)===m).length;
 const pins=mem.map(k=>{const m=modeOf(t,k);const chk=S.checkin[k];if(m==='off'&&k!==me)return '';
  const tg=k===me?'You':k===t.host?'Tour Leader':m==='live'?DIST[k]:chk||'11.45';
  return `<span class="pin ${k===me?'me':''} ${m==='checkin'&&k!==me?'old':''}" data-act="pinOpen" data-id="${k}" style="left:${POS[k][0]}%;top:${POS[k][1]}%">${stBubble(t,k)}${av(k)}<span class="tg">${tg}</span></span>`;}).join('');
 const banner=remote(t,me)?`<div class="es-note" style="background:var(--primary-soft);color:var(--link-strong)">${ic(P.eyeOff,'#4526e0',16)}You’re Remote Host · your location isn’t shared</div>`:mine==='live'?`<div class="es-note" style="background:var(--success-soft);color:var(--success)">${ic(P.target,'#0e8a45',16)}You’re on Live · your location updates on its own</div>`
  :mine==='checkin'?(S.checkin[me]?`<div class="es-note" style="background:var(--success-soft);color:var(--success)">${ic(P.check,'#0e8a45',16,3)}You checked in at ${S.checkin[me]}</div>`:`<div class="ts-banner" style="gap:10px"><div><div class="t-head">You haven’t checked in</div><div class="t-cap" style="opacity:.8">Your location is shared only after you tap the button.</div></div><button class="es-btn es-lime" data-act="checkin">${ic(P.pin,'#1b0067',18)}Check in here</button></div>`)
  :`<div class="es-note" style="background:var(--warning-soft);color:var(--warning)">${ic(P.eyeOff,'#b25e00',16)}<span class="grow">Your location isn’t shared</span><button class="link t-foot" data-act="tab" data-v="squad">Change</button></div>`;
 return {html:`${updBanner(t)}<div class="row" style="gap:8px"><div class="t-cap b c2 grow">${cnt('live')} Live · ${cnt('checkin')} Check-in · ${cnt('off')} not sharing</div>${isHost()?`<button class="mini histbtn" data-act="histMenu">${ic(P.clock,'#4526e0',14)}History${nal?`<span class="hbadge">${nal}</span>`:''}</button>`:''}</div>
 ${banner}
 ${myStatusCard(t)}
 ${destCard(t)}
 <div class="map" data-rm>${(rmSet(rmTab(t)),'')}${mapBg}${kumpul(t)?meetPin(kumpul(t).n):''}${pins}</div>
 ${rmNavCard(t)}${mpPickCard(t)}
 <div class="list">${mem.filter(k=>k!==me).map(k=>{const m=modeOf(t,k);return `<div class="li" data-act="pinOpen" data-id="${k}" style="cursor:pointer">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${PEOPLE[k].n}</span><span class="t-cap c2">${m==='live'?WHERE[k]+' · Live':m==='checkin'?'Check-in · '+WHERE[k]:'Not sharing location'}</span>${stLine(t,k)}</span><span class="t-cap c3 b">${m==='live'?'just now':m==='checkin'?(S.checkin[k]||'13.20'):'—'}</span></div>`;}).join('')}</div>
 <button class="es-btn es-soft" style="flex:none;min-height:46px" data-act="toast" data-msg="Check-in request sent to the squad.">${ic(P.flag,'#4526e0',16)}Ask squad to check in</button>`,
 bar:remote(t,me)?'':`<div class="row" style="gap:8px"><button class="es-btn" style="height:56px;background:var(--ink);color:#fff" data-act="sheet" data-s="lost">${ic(P.alert,'#fff',18)}I’m lost</button><button class="es-btn es-pri" style="height:56px" data-act="navTo" data-id="meet">${ic(P.nav,'#fff',18)}${kumpul(t)&&kumpul(t).mp?'Go to meeting point':'Go to meeting point'}</button></div>`};}

function tabMoment(t){return {html:t.moments.length?`
 <div class="row"><span class="caps grow">${t.id==='jpkr'?'Day 1 · Sunday, 20 Dec · Tokyo':'Squad moments'}</span>${t.id==='jpkr'?'<button class="link t-foot" data-act="go" data-to="recap" data-id="jpkr">Sample recap ›</button>':''}</div>
 ${t.moments.map((m,i)=>{const on=S.likes[t.id+i];return `<div class="card stack" style="padding:12px;gap:10px"><div class="row">${av(m.by,1)}<span class="grow"><span class="t-sub b" style="display:block">${PEOPLE[m.by].n}</span><span class="t-cap c2">${m.where}</span></span></div>${art(m.art,230)}<div class="t-sub">${esc(m.text)}</div>
  <div class="row"><button class="row t-foot b" style="gap:5px" data-act="like" data-i="${i}">${ic(P.heart,on?'#d92d2d':'#8a88a6',18)}${m.likes+(on?1:0)}</button><button class="row t-foot b" style="gap:5px" data-act="toast" data-msg="Comments aren’t available yet.">${ic(P.chat,'#8a88a6',18)}${m.cm}</button><span class="grow"></span><button class="link t-foot" data-act="story" data-art="${m.art}">${ic(P.share,'#5233fd',15)} Make a story</button></div></div>`;}).join('')}`
 :`<div class="card">${empty('camera','No moments yet','Post the first photo from this trip.')}</div>`,
 bar:bp(ic(P.camera,'#fff',20)+'Post a moment','data-act="sheet" data-s="upload"')};}

const ML={live:'Live',checkin:'Check-in',off:'Not sharing'};
/* ---------- Rencana ---------- */
const ESIM={ok:['eSIM installed','cok'],bought:['Bought · not installed',''],gift:['Gift sent · not installed',''],none:['No data set up for this trip yet','c2'],other:['Using another plan · no NETRA eSIM needed','cok']};
V.ready=()=>{const t=T();const buyer=crew(t).find(k=>k!==S.me&&t.esim[k]==='none');return page(hdr('Squad readiness'),`
 <div class="es-hero"><div class="es-big">${crew(t).length?readyN(t)+' of '+crew(t).length+' members ready':'No participants yet'}</div><div class="t-foot">Make sure everyone has an eSIM for ${new Intl.ListFormat('en').format(t.countries.map(c=>CN[c]))} before you leave.</div><div class="es-bar dark"><i style="width:${(crew(t).length?readyN(t)/crew(t).length*100:0)}%"></i></div></div>
 ${t.n0&&nDays(t)>t.n0?note('Trip extended to '+nDays(t)+' days (was '+t.n0+'). Check each member’s eSIM validity. Plans shorter than the trip need extending.',P.alert):''}
 <div class="list">${crew(t).map(k=>{const st=t.esim[k]||'none';let r='';
  if(st==='ok'||st==='other')r=ic(P.check,'#0e8a45',18,3);
  else if(k===S.me)r=st==='none'?`<button class="mini pri" data-act="buyStart" data-for="self">Buy eSIM</button>`:`<button class="mini" data-act="installed">Installed</button>`;
  else if(st==='none')r=`<button class="mini lime" data-act="buyStart" data-for="${k}">${ic(P.gift,'#1b0067',15)}Buy for</button>`;
  else r=S.reminded[k]?`<button class="mini" disabled>Sent</button>`:`<button class="mini" data-act="remind" data-id="${k}">Remind</button>`;
  return `<div class="li">${av(k,1)}<span class="grow"><span class="t-sub b" style="display:block">${nm(k)}</span><span class="t-cap ${ESIM[st][1]}" ${st==='bought'||st==='gift'?'style="color:var(--warning)"':''}>${ESIM[st][0]}</span></span>${r}</div>`;}).join('')}</div>
 ${note('“Buy for” sends an eSIM as a gift. The QR goes to that member’s email.',P.gift)}`,
 buyer?bp(ic(P.gift,'#fff',20)+'Buy an eSIM for '+PEOPLE[buyer].n,`data-act="buyStart" data-for="${buyer}"`):'');};

const planIds=t=>['jk5','a10','a20'].filter(i=>t.countries.every(c=>PLANS[i].cc.includes(c)));
V.packs=()=>{const g=S.buy.for!=='self';const t=T();return page(hdr(g?'Buy for '+PEOPLE[S.buy.for].n:'eSIM plans for this trip'),`
 <div class="t-sub c2">${g?`Gift for ${PEOPLE[S.buy.for].n}. The eSIM QR is sent to their email.`:`${esc(t.name)} · ${range(t)} (${nDays(t)} days).`}</div>
 ${planIds(t).map(i=>planCard(i,'pickPlan','Choose plan')).join('')||`<div class="card">${empty('sim','No plan picked','Sample plans don’t cover every country on this trip. The app pulls them from the NETRA catalogue.')}</div>`}`);};

const mailOk=v=>/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const buyOk=()=>mailOk(S.buy.e1)&&S.buy.e1===S.buy.e2&&S.buy.agree;
const buyHint=()=>!S.buy.e2?'':S.buy.e1===S.buy.e2?`<span class="cok">${ic(P.check,'#0e8a45',14,3)} Emails match</span>`:`<span class="cerr">Emails don’t match</span>`;
V.checkout=()=>{const g=S.buy.for!=='self';const who=g?PEOPLE[S.buy.for].n:'';const p=PLANS[S.buy.plan];return page(hdr(g?'Gift details':'Your details'),`
 ${planCard(S.buy.plan,'back','Change plan')}
 ${field(g?'Email '+who:'Email','buy.e1',S.buy.e1,'type="email" placeholder="name@email.com"')}
 <div>${field(g?'Type the email again '+who:'Type the email again','buy.e2',S.buy.e2,'type="email" placeholder="name@email.com"')}<div class="hint" id="buyHint">${buyHint()}</div></div>
 ${note(g?`Make sure the email ${who} is correct. The gift eSIM QR goes there.`:'The eSIM QR is sent to this email after payment.',P.mail)}
 <button class="row" style="text-align:left" data-act="agree">${check(S.buy.agree)}<span class="t-foot">I agree to the Terms &amp; Conditions.</span></button>
 <div class="card row"><span class="grow t-sub c2">Total</span><span class="t-head">${idr(p.price)}</span></div>`,
 bp('Continue to payment','data-act="pay" id="payBtn"',!buyOk()));};
const check=on=>`<span class="check ${on?'on':''}">${ic(P.check,'#fff',14,3)}</span>`;

V.paying=()=>`<div class="paying"><div class="sat"></div><div class="spinner"></div><div class="t-head">Processing payment…</div><div class="t-sub c2">Demo. In the real app, this page belongs to the payment gateway.</div></div>`;
V.done=()=>{const g=S.buy.for!=='self';return page(hdr(g?'eSIM hadiah':'Trip eSIM'),`
 <div class="result-icon" style="background:var(--success-soft)">${ic(P.check,'#0e8a45',48,3)}</div>
 <div class="t-title2" style="text-align:center">${g?'Gift sent':'Payment complete'}</div>
 <div class="t-sub c2" style="text-align:center">The eSIM QR is sent to <b>${esc(S.buy.e1)}</b>. ${g?`Status ${PEOPLE[S.buy.for].n} can’t be changed once the eSIM is installed.`:'Install it before you leave, while on Wi-Fi.'}</div>
 <div class="oid"><span class="t-foot"><span class="c2">Order ID</span><br><b>${S.buy.oid}</b></span><button class="copy" data-act="toast" data-msg="Order ID copied.">${ic(P.copy,'#5233fd',14)}Copy</button></div>`,
 bp({join:'Continue joining the trip',home:'Back to home'}[S.buy.back]||'Back to trip','data-act="afterBuy"'));};

V.props=()=>{const t=T();return page(hdr('Suggested places'),`
 <div class="t-sub c2">Any member can suggest a place. The host decides what goes into the itinerary.</div>
 <div class="caps">Waiting for the host · ${t.props.length}</div>
 ${t.props.map((x,i)=>{const p=PL[x.pl];const likes=likers(x.pl);return `<div class="card stack"><div class="row">${ib('pin',1)}<span class="grow"><span class="t-body b" style="display:block">${p.n}</span><span class="t-cap c2">${p.city} · suggested ${PEOPLE[x.by].n}</span></span></div>
  <div class="row">${avs(likes)}<div class="es-bar grow"><i style="width:${likes.length/t.members.length*100}%"></i></div><span class="t-cap b c2">${likes.length}/${t.members.length} likes</span></div>
  ${canPlan()?`<div class="row" style="gap:8px"><button class="es-btn es-soft" data-act="prop" data-v="no" data-i="${i}">Decline</button><button class="es-btn es-pri" data-act="prop" data-v="yes" data-i="${i}">${ic(P.plus,'#fff',16,2.6)}Add to Day ${x.day}</button></div>`
  :`<button class="es-btn ${liked(x.pl)?'es-pri':'es-soft'}" style="flex:none;min-height:44px" data-act="likePlace" data-id="${x.pl}">${ic(P.heart,liked(x.pl)?'#fff':'#4526e0',16)}${liked(x.pl)?'Liked':'Like'}</button>`}</div>`;}).join('')||`<div class="card">${empty('check','All suggestions are decided','Find new ideas in Explore.')}</div>`}`,
 bp('Suggest a place','data-act="toExplore"'));};
/* suka tempat: data awal hanya milik trip contoh (jpkr); trip baru mulai kosong. Hanya anggota trip yang dihitung. */
const seedLikes=k=>T().id==='jpkr'?PL[k].likes:[];
const likeKey=k=>'pl'+S.tid+S.me+k;
const liked=k=>S.likes[likeKey(k)]??seedLikes(k).includes(S.me);
const likers=k=>{const o=seedLikes(k).filter(m=>m!==S.me&&T().members.includes(m));return liked(k)?[...o,S.me]:o;};

V.lock=()=>`<div class="lock"><div class="t-body b">Sunday, 20 December</div><div class="clk">13.30</div><div style="flex:1"></div>
 <button class="notif" data-act="fromLock">${ib('route',1)}<span class="grow"><span class="t-cap c2">NETRA · TripSync · now</span><span class="t-sub b" style="display:block">In 30 minutes: Senso-ji</span><span class="t-foot">${kumpul()?`Meet at ${kumpul().n}${kumpul().t?' at '+kumpul().t:''}. `:''}Tap to see the map.</span></span></button>
 <button class="notif" data-act="fromLock">${ib('route',1)}<span class="grow"><span class="t-cap c2">NETRA · TripSync · 2 min ago</span><span class="t-sub b" style="display:block">Dinda checked in</span><span class="t-foot">Dinda is at Kaminarimon Gate · 120 m from you</span></span></button>
 <button class="t-foot b" style="color:#fff;opacity:.8;margin-top:22px" data-act="back">Close sample</button></div>`;

/* ---------- Peta ---------- */
const helper=()=>S.me===T().host?(T().co[0]||'B'):T().host;
const wayBody=()=>{const k=kumpul(),me=POS[S.me];return `<div class="map">${mapBg}${k?`<svg class="route" viewBox="0 0 100 100" preserveAspectRatio="none"><path d="M ${me[0]} ${me[1]} Q 32 46 57 41" vector-effect="non-scaling-stroke"/></svg>${meetPin(k.n)}`:''}<span class="pin me" style="left:${me[0]}%;top:${me[1]}%">${av(S.me)}<span class="tg">You</span></span></div>
 <div class="card stack"><div class="caps">Meet-up point${k?` · Day ${k.day} pukul ${k.t}`:''}</div><div class="row">${ib('flag',1)}<span class="grow"><span class="t-body b" style="display:block">${k?k.n:'No destination yet'}</span><span class="t-cap c2">${!k?'Contact a trip mate.':k.demo?`± ${DIST[S.me]} · about 9 min walk`:k.s||'No address'}</span></span></div>
  <div class="row" style="gap:8px"><button class="es-btn es-soft" data-act="call" data-id="${helper()}">${ic(P.phone,'#4526e0',16)}Call ${PEOPLE[helper()].n}</button><button class="es-btn es-pri" data-act="toast" data-msg="Opening Maps (demo).">${ic(P.nav,'#fff',16)}Open in Maps</button></div></div>
 <div class="caps">Emergency info · Japan</div>
 <div class="list">${li('phone','Police 110 · Ambulance 119','Japan’s local emergency numbers','data-act="toast" data-msg="Calling 110 (demo)."')}${li('shield','Indonesian Embassy Tokyo','Contact and address await official data','data-act="toast" data-msg="Embassy contact isn’t filled in yet."')}</div>`;};
V.way=()=>page(hdr('Go to meeting point'),wayBody(),bp('Back to map','data-act="back"'));
V.lost=()=>page(hdr('I’m lost'),`<div class="es-note" style="background:var(--error-soft);color:var(--error)">${ic(P.alert,'#d92d2d',18)}The squad was told and your location is shared for 1 hour.</div>${wayBody()}`,bp(ic(P.check,'#fff',20,3)+'I’m safe now','data-act="safe"'));

/* ---------- Jelajah ---------- */
V.place=r=>{const p=PL[r.id];const t=T();const inDay=Object.entries(t.days).find(([,l])=>l.some(e=>e.pl===r.id));const likes=likers(r.id);
 return page(hdr('Place details'),`${art(p.art,210)}<div class="t-title1">${p.n}</div>
 <div class="row" style="gap:6px;flex-wrap:wrap">${p.tags.includes('Must-see')?'<span class="pill warn">Must-visit</span>':''}<span class="pill soft">${p.type}</span></div>
 <div class="row t-sub c2" style="gap:6px">${ic(P.pin,'#8a88a6',15)}${p.area}, ${p.city}</div>
 ${likes.length||inDay?`<div class="es-note" style="background:var(--primary-soft)">${avs(likes)}<span class="grow">${likes.length?likes.length+' members want to go':''}</span>${inDay?`<span class="pill ok">On Day ${inDay[0]}</span>`:''}</div>`:''}
 ${p.desc?`<div class="card stack" style="gap:8px"><div class="caps">About this place</div><div class="t-sub">${p.desc}</div></div>`:''}
 <div class="list">${li('route','Getting there',p.access||'See route in Maps','data-act="toast" data-msg="Opening Maps (demo)."')}${li('clock','Opening hours','Check the latest hours in Maps','data-act="toast" data-msg="Opening Maps (demo)."')}</div>`,
 `<div class="row" style="gap:8px"><button class="es-btn es-soft" style="height:56px" data-act="suggest" data-id="${r.id}">${ic(P.heart,'#4526e0',18)}Suggest</button>${canPlan()?`<button class="es-btn es-pri" style="height:56px" data-act="addPlace" data-id="${r.id}">${ic(P.cal,'#fff',18)}Add to itinerary</button>`:''}</div>`);};

const EXM={sensoji:[56,27],nakamise:[26,17],ueno:[78,12],skytree:[72,46],tsukiji:[66,78]};
V.exmap=()=>{const k=S.exp.pin,p=PL[k];return page(hdr('Explore map · Tokyo'),`
 <div class="map" style="height:460px">${mapBg}<span class="mlabel" style="left:30%;top:46%">${ic(P.bed,'#1b0067',13)}Asakusa Hotel</span>${Object.entries(EXM).map(([id,xy])=>`<button class="mlabel ${id===k?'dark':''}" style="left:${xy[0]}%;top:${xy[1]}%" data-act="exPin" data-id="${id}">${ic(P.pin,id===k?'#7ee2be':'#5233fd',13)}${PL[id].n.replace(' Outer Market','')}</button>`).join('')}</div>
 <div class="card stack"><div class="row">${art(p.art,56,'thumb')}<span class="grow"><span class="t-body b" style="display:block">${p.n}</span><span class="t-cap c2">${p.area} · ${p.type}</span></span></div>
 <div class="row" style="gap:8px"><button class="es-btn es-soft" data-act="suggest" data-id="${k}">Suggest</button><button class="es-btn es-pri" data-act="go" data-to="place" data-id="${k}">View details</button></div></div>`);};

V.important=()=>{const t=T();return page(hdr('Key places'),`
 <div class="es-note" style="background:var(--success-soft);color:var(--success)">${ic(P.download,'#0e8a45',16)}Saved on your phone, so it opens with weak signal.</div>
 <div class="caps">Stay &amp; transport</div>
 ${t.important.length?`<div class="list">${t.important.map(x=>li(x[0],esc(x[1]),esc(x[2]),'data-act="toast" data-msg="Opening Maps (demo)."')).join('')}</div>`:`<div class="card t-sub c2">No saved places yet.</div>`}
 <div class="caps">Current meet-up point</div>${kumpul(t)?`<div class="list">${li('flag',kumpul(t).n,`Day ${kumpul(t).day} · ${kumpul(t).t} · following the schedule`,`data-act="gotoDay" data-v="${kumpul(t).day}"`)}</div>`:'<div class="card t-sub c2">None yet. Add an activity in the Plan tab.</div>'}
 ${t.countries.includes('jp')?`<div class="caps">Emergency</div><div class="list">${li('phone','Police 110 · Ambulance &amp; fire 119','Japan’s local emergency numbers','data-act="toast" data-msg="Calling 110 (demo)."')}${li('shield','Indonesian Embassy Tokyo','Contact and address await official data','data-act="toast" data-msg="Embassy contact isn’t filled in yet."')}</div>`:''}`,
 bp('Add a key place','data-act="sheet" data-s="important"'));};

V.wish=()=>{const t=T();const list=Object.entries(PL).filter(([k,p])=>likers(k).length&&t.countries.includes(p.c)&&p.c===S.exp.c);return page(hdr('Wishlist'),`
 <div class="t-sub c2">Places members liked. The host puts them on a suitable day.</div>
 <div class="row" style="gap:8px">${t.countries.filter(c=>CITIES[c]).map(c=>`<button class="es-chip ${S.exp.c===c?'on':''}" data-act="exC" data-v="${c}">${CITIES[c][0]}</button>`).join('')}</div>
 ${list.map(([k,p])=>{const inDay=Object.entries(t.days).find(([,l])=>l.some(e=>e.pl===k));return `<div class="card stack"><div class="row" data-act="go" data-to="place" data-id="${k}">${ib('pin',1)}<span class="grow"><span class="t-sub b" style="display:block">${p.n}</span><span class="t-cap c2">${p.area} · ${p.type}</span></span>${inDay?`<span class="pill ok">On Day ${inDay[0]}</span>`:''}</div>
  <div class="row">${avs(likers(k))}<span class="t-cap c2 grow">${likers(k).length}/${t.members.length} members like it</span>${!inDay&&canPlan()?`<button class="mini" data-act="addPlace" data-id="${k}">${ic(P.cal,'#4526e0',14)}Set a day</button>`:''}</div></div>`;}).join('')||`<div class="card">${empty('heart','Nothing yet','Places members like show up here.')}</div>`}`,
 bp('Explore other places','data-act="toExplore"'));};

/* ---------- Momen ---------- */
const TPL=[['Today','pagoda'],['Polaroid','tower'],['Route map','fuji'],['Squad','namsan']];
V.story=()=>{const s=S.story;const k=s.tpl===0?s.art:TPL[s.tpl][1];return page(hdr('Share a moment'),`
 <div class="story ${s.tpl===1?'polaroid':''}"><div class="bg">${ART(k)}</div><div class="ov">
  <div class="t-cap b" style="letter-spacing:.06em;text-transform:uppercase">${s.head}</div>${s.place?`<div class="t-title2">${s.loc}</div>`:''}
  <div style="flex:${s.tpl===1?0:1}"></div>
  ${s.names?`<div class="row" style="margin-bottom:8px">${avs(s.crew)}</div>`:''}
  ${s.stats?`<div class="row" style="gap:6px;margin-bottom:8px">${[[String(s.crew.length),'people'],['12','photos'],['6.4 km','walked']].map(x=>`<div class="stat" ${s.tpl===1?'style="background:var(--bg)"':''}><b>${x[0]}</b>${x[1]}</div>`).join('')}</div>`:''}
  <div class="t-cap" style="opacity:.8">made with NETRA TripSync</div></div></div>
 <div class="caps">Pick a template</div>
 <div class="row" style="justify-content:space-between">${TPL.map((x,i)=>`<button class="tpl ${s.tpl===i?'on':''}" data-act="tpl" data-v="${i}">${art(x[1],112)}${x[0]}</button>`).join('')}</div>
 <div class="list">${[['names','Show member names'],['place','Show location'],['stats','Show trip stats']].map(x=>`<div class="li"><span class="grow t-sub b">${x[1]}</span>${sw(s[x[0]],'story.'+x[0])}</div>`).join('')}</div>`,
 `<div class="row" style="gap:8px"><button class="es-btn es-soft" style="height:56px" data-act="toast" data-msg="Saved to gallery (demo).">${ic(P.download,'#4526e0',18)}Save</button><button class="es-btn es-pri" style="height:56px" data-act="toast" data-msg="Opening share menu (demo).">${ic(P.share,'#fff',18)}Share</button></div>`);};

V.recap=r=>{const sg=r.id==='sg';const stats=sg?[['1','countries'],['3','days'],['86','photos'],['12','places']]:[['2','countries'],['8','days'],['146','photos'],['31','places']];
 return page(hdr('Trip recap'),`
 <div class="trip-hero cv4"><div class="t-cap b" style="opacity:.8">${sg?'TRIP FINISHED · 7–9 NOV 2026':'SAMPLE AFTER THE TRIP · 20–27 DEC 2026'}</div><div class="t-title1">${sg?'Singapore Weekend':'Japan–Korea Trip'}</div>${avs(sg?['R','D','B','S']:['R','D','B','S','Y'])}
  <div class="row" style="gap:8px">${stats.map(x=>`<div class="stat"><b>${x[0]}</b>${x[1]}</div>`).join('')}</div></div>
 <div class="caps">Squad’s favourite moments</div><div class="row" style="gap:8px">${(sg?['city','fuji','market']:['pagoda','tower','sky']).map(k=>`<span class="grow">${art(k,140)}</span>`).join('')}</div>
 <div class="list">${li('flag','Most check-ins',sg?'Bima · 9 times':'Dinda · 24 times','',' ')}${li('camera','Squad photographer',sg?'Dinda · 40 photos':'Bima · 52 photos','',' ')}${li('pin','Favourite places',sg?'Gardens by the Bay · 4/4 liked':'Shibuya Sky · 5/5 liked','',' ')}</div>
 <div class="card stack" style="background:var(--primary-soft)"><div class="t-head">Travel together again?</div><div class="t-foot c2">Start a new trip with the same squad.</div><button class="es-btn es-lime" style="flex:none;min-height:46px" data-act="newTrip" data-squad="1">${ic(P.plus,'#1b0067',16,2.6)}Create a trip with this squad</button></div>`,
 bp(ic(P.share,'#fff',20)+'Share recap','data-act="story" data-art="pagoda"'));};

/* ================= SHEETS ================= */
const SH={};
SH.wa=()=>({title:'WhatsApp message',sub:'Preview of the message to friends',body:`<div class="stack"><div class="chatbubble">Join my trip on NETRA TripSync: <b>${esc(T().name)}</b>, ${range(T())}.<br><span class="cp b">netra.app/t/JPKR7H2Q</span></div>
 ${T().id==='jpkr'&&T().pending.includes('Y')?bp('Demo: open link as Yoga','data-act="flow" data-v="invite" data-keep="1"'):bp('Send','data-act="closeToast" data-msg="Invite link sent (demo)."')}</div>`});
SH.qr=()=>({title:'Invite QR code',sub:'Friends just scan it to open the link',body:`<div class="stack"><div class="qrfake" role="img" aria-label="Sample QR code"></div><div class="t-cap c2" style="text-align:center">Sample QR · netra.app/t/JPKR7H2Q</div></div>`});
SH.lost=()=>({title:'Tell the squad you’re lost?',sub:'The squad gets a notification and your location is shared for 1 hour.',body:`<div class="stack">${bp('Yes, tell the squad','data-act="lostYes"')}${bs('Cancel','data-act="closeSheet"')}</div>`});
SH.member=p=>{const k=p.id,t=T(),wait=t.pending.includes(k),co=t.co.includes(k);return {title:PEOPLE[k].n,sub:wait?'Link not opened':co?'Co-host · can manage the itinerary and meeting points':'Member · can suggest places',body:`<div class="list">
 ${wait?li('link','Send invite again','Via WhatsApp',`data-act="closeToast" data-msg="Link sent again to ${PEOPLE[k].n}."`):li('phone','Call','Number entered when joining',`data-act="call" data-id="${k}"`)}
 ${wait?'':li('star',co?'Remove co-host role':'Make co-host','A co-host can manage the itinerary and meeting points',`data-act="co" data-id="${k}"`)}
 ${!wait&&isHost()&&k!==S.me&&!remote(t,k)&&HIST[k]?li('route','View location history','Trail and times, only when you need it',`data-act="histOpen" data-id="${k}"`):''}
 ${wait?'':li('users','Invite Home Crew for '+PEOPLE[k].n,'Family watching '+PEOPLE[k].n+' from home','data-act="crewFor2" data-id="'+k+'"')}
 ${li('out','Remove from trip','They can no longer see the itinerary and map',`data-act="kick" data-id="${k}"`)}</div>`};};
SH.leave=()=>{const t=T();const others=joined(t).filter(k=>k!==S.me);const host=isHost()&&others.length;if(host&&!others.includes(S.newHost))S.newHost=t.co.find(k=>others.includes(k))||others[0];
 return {title:'Leave the trip?',sub:host?'You’re the host. Pick a new host first.':'You won’t be able to see this trip’s itinerary and map.',body:`<div class="stack">
 ${host?`<div class="list">${others.map(k=>`<button class="li" data-act="newHost" data-v="${k}">${av(k,1)}<span class="grow t-sub b">${PEOPLE[k].n}</span><span class="radio ${S.newHost===k?'on':''}"></span></button>`).join('')}</div>`:''}
 <button class="btn" style="background:var(--error-soft);color:var(--error)" data-act="leaveYes">Leave trip</button>${bs('Cancel','data-act="closeSheet"')}</div>`};};
SH.upload=()=>({title:'Post a moment',sub:'Pick a sample image',body:`<div class="stack"><div class="row" style="gap:8px">${['sky','city','market','fuji'].map(k=>`<button class="tpl grow ${S.up.art===k?'on':''}" data-act="upArt" data-v="${k}">${art(k,96)}</button>`).join('')}</div>${field('Caption','up.text',S.up.text,'placeholder="Write something" maxlength="80"')}${bp('Share with squad','data-act="upload"')}</div>`});
SH.important=()=>({title:'Add a key place',sub:'Visible to all members',body:`<div class="stack">${field('Place name','imq',S.imq,'placeholder="e.g. Hotel in Seoul"')}${bp('Save','data-act="saveImp"')}</div>`});

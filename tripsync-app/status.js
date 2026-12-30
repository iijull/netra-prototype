/* ================= STATUS PESERTA (seperti Notes) =================
   Semua peserta (termasuk Tour Leader, Remote Host, Co-host) bisa menulis kabar singkat + jam update.
   Tampil di bubble atas pin peta, daftar Squad, kartu Home Crew, dan riwayat. Tidak bergantung pada mode lokasi.
   Pudar setelah 3 jam, hilang setelah 24 jam. Hanya "Aku aman" yang memberi notifikasi ke Home Crew. */
const ST_DEF=['I’m safe','Eating','Resting','Queuing','Heading to the meet-up','10 min late','Weak signal','On the move'];
const ST_UMRAH=['I’m safe','Doing tawaf','Doing sai','Praying','At the mosque','Resting','Heading to the meet-up','Weak signal'];
const ST_ALL=[['About me',['I’m safe','Resting','Tired, need a break','Not feeling well']],['What I’m doing',['Eating','Having coffee','Shopping','Queuing','Taking photos','On the move','At the hotel','At the airport']],['Coordination',['Heading to the meet-up','I’ve arrived','10 min late','Wait for me','Exploring on my own']],['Tech',['Weak signal','Battery almost empty']]];
const ST_ALL_UMRAH=['Doing tawaf','Doing sai','Praying','At the mosque','On pilgrimage visits','On the group bus','At worship'];
const stList=(t,k)=>(t.status||{})[k]||[];
const stNow=(t,k)=>stList(t,k).filter(x=>x.a<1440).sort((a,b)=>a.a-b.a)[0]||null;
const stAgo=a=>a<1?'just now':a<60?a+' min ago':a<1440?Math.round(a/60)+' h ago':'yesterday';
const stCut=(s,n)=>s.length>n?s.slice(0,n-1).trimEnd()+'…':s;
const stBubble=(t,k)=>{const s=stNow(t,k);return s?`<span class="sbub ${s.a>=180?'old':''}"><span>${esc(stCut(s.text,18))}</span></span>`:'';};
const stLine=(t,k)=>{const s=stNow(t,k);return s?`<span class="stline ${s.a>=180?'old':''}">“${esc(s.text)}” · ${stAgo(s.a)}</span>`:'';};
const isUmrah=t=>t.countries.includes('sa');
function stChips(t,all){
 if(all){const g=ST_ALL.map(x=>[x[0],x[1]]);if(isUmrah(t))g.unshift(['Umrah and Hajj',ST_ALL_UMRAH]);return g;}
 let base=[...(isUmrah(t)?ST_UMRAH:ST_DEF)];const r=S.stRecent;
 if(r&&r!=='I’m safe'){base=base.filter(x=>x!==r);base.splice(1,0,r);}
 return [['',base.slice(0,8)]];}
function myStatusCard(t){const k=S.me,s=stNow(t,k);
 return `<button class="card row stcard" data-act="stOpen" style="text-align:left">${av(k,1)}<span class="grow"><span class="t-cap c2" style="display:block">Your status</span>${s?`<span class="t-sub b" style="display:block">“${esc(s.text)}”</span><span class="t-cap c2">${stAgo(s.a)} · disappears in 24 hours</span>`:`<span class="t-sub b c2" style="display:block">No status yet</span><span class="t-cap c2">Update your squad and Home Crew</span>`}</span><span class="mini pri">${s?'Change':'Write'}</span></button>`;}

SH.status=()=>{const t=T(),k=S.me,x=S.stx||(S.stx={text:'',all:false}),cur=stNow(t,k),w=watchersOf(t,k).length;
 const groups=stChips(t,x.all);
 const chip=c=>`<button class="selchip ${x.text===c?'on':''}" data-act="stPick" data-v="${esc(c)}">${c==='I’m safe'?ic(P.bell,x.text===c?'#fff':'#5233fd',15):''}${esc(c)}</button>`;
 return {title:'Your status',sub:'Visible to the squad'+(w?' and your Home Crew':'')+'. Disappears after 24 hours.',body:`<div class="stack">
  <div class="field"><input class="input" data-bind="stx.text" maxlength="60" placeholder="Share an update, e.g. Queuing at Senso-ji" value="${esc(x.text).replace(/"/g,'&quot;')}" autocomplete="off"><div class="t-cap c3" id="stCnt" style="text-align:right;margin-top:4px">${x.text.length}/60</div></div>
  ${groups.map(g=>`${g[0]?`<div class="caps">${g[0]}</div>`:''}<div class="row" style="flex-wrap:wrap;gap:8px">${g[1].map(chip).join('')}${!x.all&&!g[0]?`<button class="selchip" style="border-style:dashed;color:var(--link-strong)" data-act="stAll">See all</button>`:''}</div>`).join('')}
  <div class="t-cap c2" id="stHint">${x.text==='I’m safe'&&w?`${ic(P.bell,'#5233fd',14)} Your Home Crew will be notified.`:w?'Only “I’m safe” notifies your Home Crew.':''}</div>
  ${bp('Update status','data-act="stSave" id="stBtn"',!x.text.trim())}
  ${cur?bs('Clear my status','data-act="stClear"'):''}</div>`};};

document.addEventListener('input',e=>{if(e.target.dataset.bind!=='stx.text')return;const v=e.target.value,c=document.getElementById('stCnt'),b=document.getElementById('stBtn');
 if(c)c.textContent=v.length+'/60';if(b)b.disabled=!v.trim();});

SH.pin=p=>{const t=T(),k=p.id,me=S.me,self=k===me,m=modeOf(t,k),s=stNow(t,k);
 const canH=!self&&HIST[k]&&!remote(t,k)&&(isHost()||(isGuest()&&guestRow(t).for===k));
 const seeBat=BAT[k]!=null&&(self||canH);
 const where=m==='live'?WHERE[k]+' · Live':m==='checkin'?'Check-in · '+WHERE[k]:'Not sharing location';
 return {title:PEOPLE[k].n+(self?' (you)':''),sub:roleOf(t,k)+' · '+where,body:`<div class="stack">
  ${s?`<div class="card stack" style="gap:6px"><span class="t-cap c2">Status${s.a>=180?' · may be out of date':''}</span><span class="t-body b" style="word-break:break-word">“${esc(s.text)}”</span><span class="t-cap c2">${stAgo(s.a)} · ${hm(s.a)}</span></div>`:`<div class="card t-cap c2">${self?'You haven’t set a status.':PEOPLE[k].n+' hasn’t set a status.'}</div>`}
  ${m!=='off'?`<div class="row t-cap c2" style="gap:6px">${ic(P.pin,'#8a88a6',14)}Last update ${UPD[k]||'just now'}${seeBat?` · Battery ${BAT[k]}%`:''}</div>`:`<div class="row t-cap c2" style="gap:6px">${ic(P.eyeOff,'#8a88a6',14)}${PEOPLE[k].n} paused location sharing</div>`}
  ${self?`<button class="es-btn es-pri" data-act="stOpen">${ic(P.chat,'#fff',18)}${s?'Change status':'Set status'}</button>`
   :`<div class="row" style="gap:8px"><button class="es-btn es-soft" data-act="call" data-id="${k}">${ic(P.phone,'#4526e0',18)}Call</button>${m!=='off'&&!isGuest()?`<button class="es-btn es-soft" data-act="navTo" data-id="${k}">${ic(P.nav,'#4526e0',18)}Get directions</button>`:''}</div>
   ${canH?`<button class="es-btn es-lime" data-act="pinHist" data-id="${k}">${ic(P.route,'#1b0067',18)}View history ${PEOPLE[k].n}</button>`:''}`}
  </div>`};};

const STATUS_A={
 pinOpen(d){openSheet('pin',{id:d.id});},
 pinHist(d){closeSheet();S.hist={k:d.id,ago:60};if(!isGuest())S.tab='map';refresh();setTimeout(()=>{const e=document.querySelector('#app .page [data-act="histAgo"]');if(e)e.closest('.card')?.scrollIntoView({behavior:'smooth',block:'start'});},60);},
 stOpen(){const cur=stNow(T(),S.me);S.stx={text:cur?cur.text:'',all:false};openSheet('status');},
 stPick(d){S.stx.text=d.v;drawSheet();},
 stAll(){S.stx.all=true;drawSheet();},
 stSave(){const t=T(),k=S.me,text=(S.stx.text||'').trim().slice(0,60);if(!text)return;
  const l=(t.status=t.status||{})[k]=t.status[k]||[];l.forEach(e=>{e.a+=1;});l.unshift({a:0,text});
  S.stRecent=text;const w=watchersOf(t,k).map(g=>g.k),aman=text==='I’m safe'&&w.length;
  if(aman)(t.updates=t.updates||[]).push({by:k,text:'reported “I’m safe”',to:w});
  closeSheet();refresh();toast('Status updated.'+(aman?' Home Crew was told.':''));},
 stClear(){const t=T(),k=S.me;t.status=t.status||{};t.status[k]=stList(t,k).filter(e=>e.a>=1440);closeSheet();refresh();toast('Status cleared.');}
};

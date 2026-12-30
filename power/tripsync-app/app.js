/* ================= ENGINE ================= */
const EMBED=/[?&]embed=1/.test(location.search);if(EMBED)document.body.classList.add('native','embed');
/* mode tanam: keluar ke aplikasi NETRA induk */
function exitEmbed(){try{parent.postMessage({type:'tripsync-exit'},'*');}catch(e){}}
const app=$('#app');let animating=false;
function render(dir){const r=cur();const el=document.createElement('div');el.className='page';el.innerHTML=V[r.n](r);const old=app.lastElementChild;
 if(!dir||!old){app.innerHTML='';app.appendChild(el);decorate(el,true);return;}
 animating=true;el.classList.add(dir==='push'?'enter':'enter-back');app.appendChild(el);el.getBoundingClientRect();
 requestAnimationFrame(()=>{el.classList.remove('enter','enter-back');old.classList.add(dir==='push'?'leave':'leave-back');});
 setTimeout(()=>{while(app.children.length>1)app.firstElementChild.remove();animating=false;},360);decorate(el,true);}
function refresh(){const el=app.lastElementChild;if(!el)return;const top=el.querySelector('.scroll')?.scrollTop||0;
 const xs=[...el.querySelectorAll('.hscroll')].map(h=>h.scrollLeft);
 el.innerHTML=V[cur().n](cur());decorate(el,false);const sc=el.querySelector('.scroll');if(sc)sc.scrollTop=top;
 el.querySelectorAll('.hscroll').forEach((h,i)=>h.scrollLeft=xs[i]||0);}
function decorate(el,anim){if(typeof mountMaps==='function')try{mountMaps(el);}catch(e){}el.classList.toggle('has-hdr',!!el.querySelector('.hdr'));
 if(EMBED)try{parent.postMessage({type:'tripsync-theme',light:!!el.querySelector('.lock,.web')},'*');}catch(e){}const sc=el.querySelector('.scroll'),bb=el.querySelector('.bottombar');
 if(sc&&bb){sc.style.paddingBottom=(bb.offsetHeight+12)+'px';requestAnimationFrame(()=>sc.style.paddingBottom=(bb.offsetHeight+12)+'px');}
 if(anim&&sc){const st=sc.querySelector('.stack');if(st)st.classList.add('anim');}}
function push(n,p={}){if(animating)return;closeSheet();S.stack.push({n,...p});render('push');}
function pop(){if(animating)return;if(cur().n==='add'&&draftCount()){openSheet('discard');return;}
 if(EMBED&&(S.stack.length<=1||S.stack[S.stack.length-2].n==='home')){exitEmbed();return;}if(S.stack.length<=1){toast('This is the first page.');return;}S.stack.pop();render('pop');}
function resetTo(arr,dir='pop'){closeSheet();S.stack=arr;animating=false;render(dir);}
let tt;function toast(msg){const t=$('#toast');t.innerHTML=`${ic(P.check,'#a4ea6b',18,2.6)}<span>${msg}</span>`;t.classList.add('show');clearTimeout(tt);tt=setTimeout(()=>t.classList.remove('show'),2600);}
let sheet=null;
function openSheet(name,p={}){sheet={name,p};drawSheet();const d=$('#dim');d.style.pointerEvents='auto';requestAnimationFrame(()=>{if(!sheet)return;d.classList.add('show');$('#sheet').classList.add('show');});}
function drawSheet(){const s=SH[sheet.name](sheet.p);$('#sheet').innerHTML=`<div class="grab"></div><div class="sh-head"><div class="grow"><div class="t-title2">${s.title}</div>${s.sub?`<div class="t-foot c2 b" style="margin-top:2px">${s.sub}</div>`:''}</div><button class="close" data-act="closeSheet" aria-label="Close">${ic(P.x,'#0a1a3c',18)}</button></div><div class="sh-body">${s.body}</div>`;}
function closeSheet(){sheet=null;$('#dim').classList.remove('show');$('#sheet').classList.remove('show');$('#dim').style.pointerEvents='none';}
$('#dim').addEventListener('click',closeSheet);$('#dim').style.pointerEvents='none';
function confetti(){const c=document.createElement('div');c.className='confetti';const cols=['#a4ea6b','#0089d0','#ffd34d','#ff7aa8','#fff','#005eb8'];for(let i=0;i<70;i++){const b=document.createElement('i');b.style.left=Math.random()*100+'%';b.style.background=cols[i%6];b.style.animationDelay=Math.random()*.5+'s';b.style.animationDuration=1.2+Math.random()*1.2+'s';c.appendChild(b);}$('#screen').appendChild(c);setTimeout(()=>c.remove(),3000);}
let it2;function hideIsland(){clearTimeout(it2);$('#island').classList.remove('live');}
function island(text){if(document.body.classList.contains('native'))return;const i=$('#island');$('#islandL').textContent=text;i.classList.add('live');clearTimeout(it2);it2=setTimeout(()=>i.classList.remove('live'),2800);}

/* simpan isi form tanpa render ulang */
function setPath(path,v){const k=path.split('.');let o=S;while(k.length>1)o=o[k.shift()];o[k[0]]=v;}
document.addEventListener('input',e=>{const b=e.target.dataset.bind;if(!b)return;setPath(b,e.target.value);
 const en=(id,ok)=>{const x=document.getElementById(id);if(x)x.disabled=!ok;};
 const why=(id,text)=>{const x=document.getElementById(id);if(x)x.textContent=text;};
 if(b.startsWith('form.')){en('createBtn',createOk());why('createWhy',createWhy());}
 if(b.startsWith('who.')){en('whoBtn',whoOk());why('whoWhy',whoWhy());}
 if(b.startsWith('buy.')){en('payBtn',buyOk());const h=$('#buyHint');if(h)h.innerHTML=buyHint();}
 if(b==='mq')searchPlaces();
 if(b==='cq'){const r=$('#ctyRes');if(r)r.innerHTML=countryResults();}
 if(b==='exp.q'){const r=$('#exRes');if(r)r.innerHTML=expResults();}});

function startFlow(v,keep){
 closeSheet();hideIsland();$('#toast').classList.remove('show');if(!keep){S=S0();PEOPLE.Y.n='Yoga';}
 S.tid='jpkr';
 if(v==='home'){S.me='R';resetTo([{n:'home'}]);}
 if(v==='invite'){S.me='Y';S.pick=null;S.invite='no';resetTo([{n:'web'}]);}
 if(v==='tpl'){S.me='Y';resetTo([{n:'home'},{n:'trips'},{n:'tpl',id:'UMRAH9'}]);}
 if(v==='lock'){S.me='R';S.tab='map';resetTo([{n:'home'},{n:'trips'},{n:'trip'},{n:'lock'}]);}
}

const A={
 reset(){startFlow('home');},
 flow(d){startFlow(d.v,!!d.keep);},
 back(){pop();},
 go(d){push(d.to,d.id?{id:d.id}:{});},
 toast(d){toast(d.msg);},
 closeSheet(){closeSheet();},
 closeToast(d){closeSheet();toast(d.msg);},
 sheet(d){openSheet(d.s,{id:d.id});},
 newTrip(d){S.form={name:'',countries:[],start:'2027-01-14',end:'2027-01-18',cover:1,mode:'tour'};S.squadAgain=!!d.squad;if(d.squad){S.form.name='The next squad trip';S.form.countries=['jp'];}push('create');},
 country(d){const c=S.form.countries,i=c.indexOf(d.v);i<0?c.push(d.v):c.splice(i,1);refresh();},
 openCountries(){S.cq='';push('countries');},
 cover(d){S.form.cover=+d.v;refresh();},
 createTrip(){if(!createOk())return;const id='t'+Date.now();const f=S.form,me=S.me;const members=S.squadAgain?[me,...['R','D','B','S','Y'].filter(k=>k!==me)]:[me];
  S.trips[id]={id,name:f.name.trim(),countries:[...f.countries],start:f.start,end:f.end,cover:f.cover,host:me,hostMode:f.mode==='remote'?'remote':'tour',guests:[],co:[],members,pending:members.slice(1),share:Object.fromEntries(members.map(k=>[k,'off'])),esim:Object.fromEntries(members.map(k=>[k,'none'])),days:{},props:[],moments:[],important:[]};
  if(f.tpl&&tpls()[f.tpl]){S.trips[id].days=cloneDays(tpls()[f.tpl].days,nDays(S.trips[id]));}
  S.order.unshift(id);S.tid=id;S.tab='plan';S.day=1;S.stack=S.stack.filter(r=>!['create','recap','tpl'].includes(r.n));push('invitePage');if(f.tpl)toast('The template’s itinerary is now in your new trip.');},
 copyLink(){navigator.clipboard?.writeText('netra.app/t/JPKR7H2Q').catch(()=>{});toast('Invite link copied.');},
 toTrip(){S.tab='plan';S.day=1;resetTo([{n:'home'},{n:'trips'},{n:'trip'}],'push');},
 openTrip(d){S.tid=d.id;S.tab='plan';S.day=1;push('trip');},
 invite(d){if(d.v==='no'){S.invite='no';refresh();toast('Invite declined.');return;}
  const id='bkk';S.trips[id]={id,name:'Bangkok Holiday',countries:['th'],start:'2027-01-14',end:'2027-01-18',cover:2,host:'Y',co:[],members:['Y','D',S.me].filter((v,i,a)=>a.indexOf(v)===i),pending:[],share:{Y:'live',D:'live',[S.me]:'off'},esim:{Y:'ok',D:'bought',[S.me]:'none'},days:{},props:[],moments:[],important:[]};
  S.order.push(id);S.invite='yes';refresh();toast('You joined Bangkok Holiday. Your location isn’t shared yet.');},
 pickShare(d){S.pick=d.v;refresh();},
 doJoin(){const t=S.trips.jpkr;S.me='Y';S.tid='jpkr';t.pending=t.pending.filter(k=>k!=='Y');t.share.Y=S.pick;if(S.conn==='other')t.esim.Y='other';S.invite='no';if(S.who.name.trim())PEOPLE.Y.n=esc(S.who.name.trim().slice(0,20));S.tab='plan';S.day=1;
  resetTo([{n:'home'},{n:'trips'},{n:'trip'}],'push');setTimeout(confetti,250);island('You’re in');},
 goWay(){if(!kumpul()){toast('No destination yet. Add an activity in the Plan tab.');return;}push('way');},
 tab(d){S.tab=d.v;if(cur().n!=='trip'){push('trip');return;}refresh();},
 day(d){S.day=+d.v;refresh();},
 bell(d){const e=T().days[S.day][+d.i];e.bell=!e.bell;refresh();toast(e.bell?'Reminder on, 30 minutes before it starts.':'Reminder off.');},
 toggle(d){const k=d.k.split('.');S[k[0]][k[1]]=!S[k[0]][k[1]];refresh();},
 prop(d){const t=T(),i=+d.i,x=t.props[i],p=PL[x.pl];if(d.v==='yes'){const day=Math.min(x.day,nDays(t));openTime('',suggestTime(day,0),{for:'prop',i,day,label:p.n});return;}
  t.props.splice(i,1);refresh();toast(p.n+' was declined.');},
 likePlace(d){S.likes[likeKey(d.id)]=!liked(d.id);refresh();},
 suggest(d){const t=T();if(t.props.some(x=>x.pl===d.id)){toast('This place is already suggested.');return;}if(Object.values(t.days).some(l=>l.some(e=>e.pl===d.id))){toast('This place is already in the itinerary.');return;}
  t.props.push({pl:d.id,by:S.me,day:PL[d.id].c==='kr'?6:2});S.likes[likeKey(d.id)]=true;refresh();toast(canPlan()?'Added to suggestions.':'Suggestion sent to the host.');},
 toExplore(){S.tab='explore';const i=S.stack.findIndex(r=>r.n==='trip');resetTo(S.stack.slice(0,i+1));},
 exC(d){S.exp.c=d.v;S.exp.city=CITIES[d.v][0];S.exp.cat=null;S.exp.q='';refresh();},
 exCity(d){S.exp.city=d.v;refresh();},
 exCat(d){S.exp.cat=S.exp.cat===d.v?null:d.v;refresh();},
 exPin(d){S.exp.pin=d.id;refresh();},
 fromLock(){S.tab='map';S.stack.pop();render('pop');},
 checkin(){const d=new Date();S.checkin[S.me]=String(d.getHours()).padStart(2,'0')+'.'+String(d.getMinutes()).padStart(2,'0');refresh();toast('Checked in. The squad can see where you are.');},
 lostYes(){closeSheet();push('lost');},
 safe(){pop();toast('The squad knows you’re safe.');},
 call(d){closeSheet();toast('Calling '+PEOPLE[d.id].n+' (demo).');},
 like(d){const k=S.tid+d.i;S.likes[k]=!S.likes[k];refresh();},
 story(d){const sg=cur().n==='recap'&&cur().id==='sg',t=T();Object.assign(S.story,{art:sg?'city':d.art||'pagoda',tpl:0,head:sg?'Singapore Weekend':t.name.replace(/</g,'&lt;')+(t.id==='jpkr'?' · Day 1':''),loc:sg?'Singapore':t.id==='jpkr'?'Asakusa,<br>Tokyo':t.countries.map(c=>CN[c]).join(', '),crew:sg?['R','D','B','S']:joined(t)});push('story');},
 tpl(d){S.story.tpl=+d.v;refresh();},
 upArt(d){S.up.art=d.v;drawSheet();},
 upload(){T().moments.unshift({by:S.me,where:'Just now',art:S.up.art,text:S.up.text||'New moment.',likes:0,cm:0});S.likes={...Object.fromEntries(Object.entries(S.likes).filter(([k])=>!k.startsWith(S.tid)))};S.up={art:'sky',text:''};closeSheet();refresh();toast('Moment shared with the squad.');},
 share(d){T().share[S.me]=d.v;if(d.v!=='checkin')delete S.checkin[S.me];refresh();toast(d.v==='off'?'Location sharing paused.':'Location mode: '+ML[d.v]+'.');},
 switchMe(){S.me=S.me==='R'?'Y':'R';refresh();toast('Now viewing as '+PEOPLE[S.me].n+'.');},
 co(d){const c=T().co,i=c.indexOf(d.id);i<0?c.push(d.id):c.splice(i,1);closeSheet();refresh();toast(i<0?PEOPLE[d.id].n+' is now a co-host.':'Co-host role removed.');},
 kick(d){const t=T();t.members=t.members.filter(k=>k!==d.id);t.pending=t.pending.filter(k=>k!==d.id);t.co=t.co.filter(k=>k!==d.id);closeSheet();refresh();toast(PEOPLE[d.id].n+' was removed from the trip.');},
 newHost(d){S.newHost=d.v;drawSheet();},
 leaveYes(){const t=T();if(isHost()&&S.newHost){t.host=S.newHost;t.co=t.co.filter(k=>k!==S.newHost);}S.order=S.order.filter(i=>i!==t.id);resetTo([{n:'home'},{n:'trips'}]);toast('You left '+t.name+'.');},
 saveImp(){if(!S.imq.trim()){toast('Enter a place name first.');return;}T().important.push(['pin',S.imq.trim(),'Added '+PEOPLE[S.me].n]);S.imq='';closeSheet();refresh();toast('Place saved.');},
 remind(d){S.reminded[d.id]=true;refresh();toast('Reminder sent to '+PEOPLE[d.id].n+'.');},
 installed(){T().esim[S.me]='ok';refresh();toast('Status updated: eSIM installed.');},
 buyStart(d){const self=d.for==='self'||d.for===S.me;S.buy={for:self?'self':d.for,plan:'a10',e1:'',e2:'',agree:false,back:cur().n==='join'?'join':'trip'};if(cur().n==='join')S.me='Y';
  if(EMBED){buyInNetra(self?S.me:d.for,self);return;}push('packs');},
 buyFrom(d){S.buy={for:'self',plan:d.id,e1:'',e2:'',agree:false,back:'home'};S.tid='jpkr';push('checkout');},
 pickPlan(d){S.buy.plan=d.id;push('checkout');},
 agree(){S.buy.agree=!S.buy.agree;refresh();},
 pay(){if(!buyOk())return;push('paying');const ref=cur();setTimeout(()=>{if(cur()!==ref)return;const g=S.buy.for!=='self';const who=g?S.buy.for:S.me;if(T().esim[who]!=='ok')T().esim[who]=g?'gift':'bought';S.buy.oid='NTX-'+new Date().toISOString().slice(0,10).replace(/-/g,'')+'-0'+Math.floor(100+Math.random()*900);
   S.stack=S.stack.filter(r=>!['packs','checkout','paying'].includes(r.n));S.stack.push({n:'done'});animating=false;render('push');setTimeout(confetti,250);island(g?'Gift sent':'Payment complete');},1500);},
 afterBuy(){pop();}
};
Object.assign(A,DP,PLANNER,TPLA,HARI_A,PERAN_A,STATUS_A,RM_A,MP_A,HIST_A,NG_A);
document.addEventListener('click',e=>{const t=e.target.closest('[data-act]');if(!t||t.disabled)return;const f=A[t.dataset.act];if(!f)return;if(animating&&!['reset','flow'].includes(t.dataset.act))return;f(t.dataset,t);});
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn');if(!b||b.disabled)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),sc=r.width/b.offsetWidth||1,sp=document.createElement('span');sp.className='ripple';sp.style.width=sp.style.height=s/sc+'px';sp.style.left=((e.clientX-r.left)/sc-s/sc/2)+'px';sp.style.top=((e.clientY-r.top)/sc-s/sc/2)+'px';b.appendChild(sp);setTimeout(()=>sp.remove(),650);});

/* jam + skala */
function tick(){const d=new Date();$('#clock').textContent=d.getHours()+':'+String(d.getMinutes()).padStart(2,'0');}tick();setInterval(tick,15000);
function fit(){const native=EMBED||(window.innerWidth<=500&&matchMedia('(pointer:coarse)').matches);document.body.classList.toggle('native',native);if(native)return;
 const h=984,w=468,side=window.innerWidth>1000?400:0,s=Math.min(1,(window.innerHeight-40)/h,(window.innerWidth-side-40)/w);$('#deviceWrap').style.transform=`scale(${s})`;$('#deviceWrap').style.margin=`${-(h*(1-s))/2}px ${-(w*(1-s))/2}px`;$('.side').style.display=side?'block':'none';}
window.addEventListener('resize',fit);fit();
/* mode tanam: beli eSIM lewat katalog & checkout NETRA, lalu kembali ke trip yang sama */
function saveForNetra(){sessionStorage.setItem('netra-ts-state',JSON.stringify({s:S,y:PEOPLE.Y.n}));}
function buyInNetra(who,self){closeSheet();const t=T();try{sessionStorage.removeItem('netra-ts-bought');saveForNetra();
 parent.postMessage({type:'tripsync-buy',buy:{tripName:t.name,forId:who,forName:self?null:PEOPLE[who].n,countries:t.countries,days:nDays(t)}},'*');}catch(e){}}
function resumeFromNetra(){if(!(EMBED&&/[?&]resume=1/.test(location.search)))return false;
 try{const saved=JSON.parse(sessionStorage.getItem('netra-ts-state'));S=saved.s;PEOPLE.Y.n=saved.y;
  const b=JSON.parse(sessionStorage.getItem('netra-ts-bought')||'null');sessionStorage.removeItem('netra-ts-bought');
  const t=S.trips[S.tid];if(b&&t&&t.esim[b.who]!=='ok')t.esim[b.who]=b.kind;
  saveForNetra();resetTo(S.stack.slice());return true;}catch(e){return false;}}
const H0=location.hash.slice(1);
if(resumeFromNetra()){}
else if(H0==='undangan')startFlow('invite');
else if(H0==='lock')startFlow('lock');
else if(EMBED&&H0.startsWith('baru')){/* NETRA Power: buat trip baru, sudah terisi dari TripMix (#baru?c=jp,kr&d=8) */
 const q=new URLSearchParams(H0.split('?')[1]||'');S.tid='jpkr';S.me='R';S.tab='plan';S.day=1;resetTo([{n:'trips'}]);
 const cs=(q.get('c')||'jp').split(',').filter(c=>CN[c]),n=Math.max(1,+(q.get('d')||5));
 A.newTrip({});const f=S.form,d0=new Date(2027,0,14),d1=new Date(2027,0,14+n-1),iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
 f.name='Trip '+cs.map(c=>CN[c]).join('–');f.countries=cs;f.start=iso(d0);f.end=iso(d1);render();}
else if(EMBED){const tp=H0.startsWith('trip=')?H0.slice(5):'';S.tid=S.trips[tp]?tp:'jpkr';S.me='R';S.tab='plan';S.day=1;resetTo(H0==='trip'||tp?[{n:'trips'},{n:'trip'}]:[{n:'trips'}]);}
else render();
setTimeout(()=>$('#splash').classList.add('hide'),EMBED?0:1300);
/* geser dari tepi kiri untuk kembali */
(()=>{let sx=null;const sc=$('#screen');sc.addEventListener('touchstart',e=>{const x=e.touches[0].clientX-sc.getBoundingClientRect().left;sx=x<24?e.touches[0].clientX:null;},{passive:true});
 sc.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(dx>90&&!sheet&&cur().n!=='paying'&&(S.stack.length>1||EMBED))pop();});})();

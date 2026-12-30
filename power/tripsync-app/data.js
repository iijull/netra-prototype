/* ================= DATA (semua contoh) ================= */
Object.assign(P,{
 route:'<circle cx="6" cy="19" r="3"/><circle cx="18" cy="5" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15"/>',
 users:'<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
 pin:'<path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>',
 flag:'<path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1zM4 22v-7"/>',
 bell:'<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
 plane:'<path d="M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 0 0-3-3L13 8 4.8 6.2l-1.3 1.3 6.5 3.8-3.2 3.2-2.6-.5-1 1 3.5 2 2 3.5 1-1-.5-2.6 3.2-3.2 3.8 6.5z"/>',
 bed:'<path d="M2 4v16M2 8h18a2 2 0 0 1 2 2v10M2 17h20M6 8v9"/>',
 food:'<path d="M3 2v7a3 3 0 0 0 6 0V2M6 2v20M20 15V2a5 5 0 0 0-5 5v6a2 2 0 0 0 2 2h3zm0 0v7"/>',
 temple:'<path d="M3 21h18M5 21V10M19 21V10M9 21v-6h6v6M2 10h20L12 3z"/>',
 heart:'<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z"/>',
 camera:'<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
 share:'<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4"/>',
 link:'<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 11a5 5 0 0 0-7.500-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
 shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
 gift:'<path d="M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 1 1 0-5C11 2 12 7 12 7zm0 0h4.500a2.5 2.5 0 1 0 0-5C13 2 12 7 12 7z"/>',
 nav:'<path d="m3 11 19-9-9 19-2-8z"/>',
 alert:'<path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0zM12 9v4M12 17h.01"/>',
 bag:'<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4zM3 6h18M16 10a4 4 0 0 1-8 0"/>',
 tree:'<path d="M12 22v-5M12 2 6 10h3l-5 7h16l-5-7h3z"/>',
 star:'<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.2L5.8 21 7 14.2 2 9.3l6.9-1z"/>',
 cal:'<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
 out:'<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
 eyeOff:'<path d="M2 2l20 20M9.9 4.2A10 10 0 0 1 12 4c7 0 11 8 11 8a18 18 0 0 1-2.2 3.2M6.6 6.6A18 18 0 0 0 1 12s4 8 11 8a10 10 0 0 0 5.4-1.600M14.1 14.1a3 3 0 0 1-4.2-4.2"/>',
 target:'<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 1v3M12 20v3M1 12h3M20 12h3"/>'
});

/* bendera lokal (ikut ke folder assets NETRA) — tanpa CDN, jadi tetap muncul saat di-host */
const FLAG_PNG=new Set('ae au cn de fr gb hk id in jp kh kr la my ph qa sa sg th tr tw'.split(' '));
const FLAG=c=>{c=String(c).toLowerCase();return FLAG_PNG.has(c)?`../../assets/flag-${c}.png`:`../../assets/flags/${c}.svg`};
/* semua negara (kode ISO); nama diambil dari kamus bawaan perangkat. Daftar final harus ikut cakupan NETRA (PERLU DATA). */
const ISO='AD AE AF AG AI AL AM AO AR AS AT AU AW AX AZ BA BB BD BE BF BG BH BI BJ BM BN BO BR BS BT BW BY BZ CA CD CF CG CH CI CL CM CN CO CR CU CV CW CY CZ DE DJ DK DM DO DZ EC EE EG ER ES ET FI FJ FM FO FR GA GB GD GE GF GG GH GI GL GM GN GP GQ GR GT GU GW GY HK HN HR HT HU ID IE IL IM IN IQ IR IS IT JE JM JO JP KE KG KH KI KM KN KP KR KW KY KZ LA LB LC LI LK LR LS LT LU LV LY MA MC MD ME MG MH MK ML MM MN MO MQ MR MT MU MV MW MX MY MZ NA NC NE NG NI NL NO NP NR NZ OM PA PE PF PG PH PK PL PR PS PT PW PY QA RE RO RS RU RW SA SB SC SD SE SG SI SK SL SM SN SO SR SS ST SV SY SZ TC TD TG TH TJ TL TM TN TO TR TT TV TW TZ UA UG US UY UZ VA VC VE VG VI VN VU WS XK YE YT ZA ZM ZW'.split(' ');
const regionLocal=new Intl.DisplayNames(['en'],{type:'region'}),regionId=new Intl.DisplayNames(['id'],{type:'region'}),regionEn=new Intl.DisplayNames(['en'],{type:'region'});
const CN=Object.fromEntries(ISO.map(c=>[c.toLowerCase(),regionLocal.of(c)]));Object.assign(CN,{hk:'Hong Kong',mo:'Macau'});
const POPULER=['jp','kr','sg','th','tw','my'];
const ALIAS={gb:'uk inggris britain england',ae:'uae dubai abu dhabi',cn:'cina china',sa:'umroh haji',us:'usa amerika'};
const cKey=c=>`${CN[c]} ${regionId.of(c.toUpperCase())} ${ALIAS[c]||''}`.toLowerCase();
const PEOPLE={R:{n:'Raka',c:'#5233fd'},D:{n:'Dinda',c:'#e8453c'},B:{n:'Bima',c:'#0ea672'},S:{n:'Sasa',c:'#e8890c'},Y:{n:'Yoga',c:'#6c47e8'},G:{n:'Gita',c:'#d6336c'},H:{n:'Hana',c:'#0d8a8a'},J:{n:'Joko',c:'#8a5a00'}};
const idr=n=>'IDR '+n.toLocaleString('id-ID');
const PLANS={
 jk5:{name:'Japan · South Korea',flags:['jp','kr'],cc:['jp','kr'],quota:'5 GB',days:10,price:129000,cov:'2 countries'},
 a10:{name:'Asia 13 countries',flags:['jp','kr','sg'],cc:['jp','kr','sg','th','tw','my'],quota:'10 GB',days:15,price:185000,cov:'13 countries'},
 a20:{name:'Asia 13 countries',flags:['jp','kr','sg'],cc:['jp','kr','sg','th','tw','my'],quota:'20 GB',days:30,price:320000,cov:'13 countries'}};
/* titik acuan pencarian tempat per negara */
const BIAS={jp:[35.7148,139.7967,'Tokyo'],kr:[37.5665,126.978,'Seoul'],sg:[1.2903,103.852,'Singapore'],th:[13.7563,100.5018,'Bangkok'],tw:[25.033,121.5654,'Taipei'],my:[3.139,101.6869,'Kuala Lumpur'],hk:[22.3193,114.1694,'Hong Kong'],mo:[22.1987,113.5439,'Macau']};
/* data OpenStreetMap menandai Hong Kong & Makau sebagai CN */
const OSM_CC={hk:'CN',mo:'CN'};

const PL={
 sensoji:{n:'Senso-ji',c:'jp',city:'Tokyo',area:'Asakusa',type:'Culture',tags:['Must-see','Culture'],art:'pagoda',access:'Asakusa Station',likes:['D','B','R'],desc:'Tokyo’s oldest Buddhist temple. Enter through Kaminarimon gate, then walk down Nakamise-dori, lined with snack and souvenir stalls, to the main hall.'},
 shibuyax:{n:'Shibuya Crossing',c:'jp',city:'Tokyo',area:'Shibuya',type:'City icon',tags:['Must-see'],art:'city',likes:['S']},
 skytree:{n:'Tokyo Skytree',c:'jp',city:'Tokyo',area:'Sumida',type:'View',tags:['Must-see'],art:'sky',likes:['Y','R']},
 shibuyasky:{n:'Shibuya Sky',c:'jp',city:'Tokyo',area:'Shibuya',type:'View',tags:['Must-see'],art:'city',likes:['D','B','S','R']},
 tsukiji:{n:'Tsukiji Outer Market',c:'jp',city:'Tokyo',area:'Chuo',type:'Markets & snacks',tags:['Food'],art:'market',likes:['S','Y','B']},
 omoide:{n:'Omoide Yokocho',c:'jp',city:'Tokyo',area:'Shinjuku',type:'Dinner alley',tags:['Food'],art:'city',likes:[]},
 nakamise:{n:'Nakamise-dori',c:'jp',city:'Tokyo',area:'Asakusa',type:'Shopping',tags:['Shopping','Culture'],art:'market',likes:[]},
 ueno:{n:'Ueno Park',c:'jp',city:'Tokyo',area:'Taito',type:'Park',tags:['Alam'],art:'fuji',likes:[]},
 gyeong:{n:'Gyeongbokgung',c:'kr',city:'Seoul',area:'Jongno',type:'Palace',tags:['Must-see','Culture'],art:'pagoda',likes:['D']},
 namsan:{n:'N Seoul Tower',c:'kr',city:'Seoul',area:'Namsan',type:'View',tags:['Must-see','Alam'],art:'namsan',likes:['R']},
 myeong:{n:'Myeongdong Street Food',c:'kr',city:'Seoul',area:'Jung-gu',type:'Street food',tags:['Food','Shopping'],art:'market',likes:['D','B','Y']},
 lotte:{n:'Lotte World',c:'kr',city:'Seoul',area:'Songpa',type:'Theme park',tags:['Must-see'],art:'city',likes:['B','Y']}};

/* ilustrasi vektor placeholder (bukan foto) */
const ART=k=>{const sky=(a,b)=>`<defs><linearGradient id="g-${k}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="200" height="200" fill="url(#g-${k})"/>`;
 const roof=(y,w)=>`<path d="M${100-w} ${y}h${w*2}l-10-9H${110-w}z" fill="#2a2024"/><rect x="${100-w*.6}" y="${y}" width="${w*1.2}" height="13" fill="#c0392b"/>`;
 const art={
  pagoda:sky('#ffd3a1','#ff9aa2')+`<circle cx="152" cy="52" r="20" fill="#fff0c2"/><rect x="98" y="30" width="4" height="30" fill="#2a2024"/>${roof(62,30)}${roof(84,38)}${roof(106,46)}${roof(128,54)}<rect x="55" y="140" width="90" height="30" fill="#c0392b"/><rect x="90" y="148" width="20" height="22" fill="#2a2024"/><rect y="170" width="200" height="30" fill="#d98b93"/>`,
  sky:sky('#d6cff7','#9f8fe8')+`<path d="M96 24h8l6 150H90z" fill="#fff"/><ellipse cx="100" cy="62" rx="17" ry="8" fill="#f0eef8"/><ellipse cx="100" cy="92" rx="12" ry="6" fill="#f0eef8"/><path d="M0 165h40v-30h26v30h20v10h40v-26h30v-16h22v42h22v25H0z" fill="#5b4aa8"/>`,
  city:sky('#2b2a6b','#ff7a8a')+`<g fill="#20173a"><rect x="8" y="76" width="44" height="124"/><rect x="58" y="50" width="38" height="150"/><rect x="102" y="92" width="40" height="108"/><rect x="148" y="62" width="46" height="138"/></g><rect x="14" y="88" width="30" height="14" fill="#ff6b6b"/><rect x="156" y="78" width="30" height="14" fill="#613eff"/><g fill="#fff"><rect x="12" y="172" width="16" height="28"/><rect x="44" y="172" width="16" height="28"/><rect x="76" y="172" width="16" height="28"/><rect x="108" y="172" width="16" height="28"/><rect x="140" y="172" width="16" height="28"/><rect x="172" y="172" width="16" height="28"/></g>`,
  market:sky('#ffe9c7','#ffc58a')+`<path d="M12 90 56 62l44 28z" fill="#c0392b"/><path d="M100 90l44-28 44 28z" fill="#2a2024"/><rect x="18" y="90" width="76" height="80" fill="#fff4df"/><rect x="106" y="90" width="76" height="80" fill="#fff4df"/><g fill="#ff7a8a"><circle cx="36" cy="112" r="8"/><circle cx="56" cy="112" r="8"/><circle cx="76" cy="112" r="8"/></g><g fill="#ffc14d"><circle cx="124" cy="112" r="8"/><circle cx="144" cy="112" r="8"/><circle cx="164" cy="112" r="8"/></g><rect y="170" width="200" height="30" fill="#c98f5a"/>`,
  tower:sky('#2c2a63','#c86b6b')+`<path d="M100 20 62 190h18l20-40 20 40h18z" fill="#e8453c"/><rect x="88" y="78" width="24" height="9" fill="#fff"/><rect x="78" y="128" width="44" height="9" fill="#fff"/><path d="M0 150h24v-18h22v30h18v38H0zM138 160h20v-34h24v14h18v60h-62z" fill="#4b3a55"/>`,
  namsan:sky('#ffd7e0','#ffb3c4')+`<rect x="97" y="40" width="6" height="110" fill="#fff"/><ellipse cx="100" cy="64" rx="18" ry="11" fill="#f0eef8"/><path d="M0 160q60-55 120-10t80 0v50H0z" fill="#388a6c"/><path d="M0 182q70-35 200 0v18H0z" fill="#1b674b"/>`,
  fuji:sky('#e5dfff','#bfe3c0')+`<path d="M20 160 84 62h32l64 98z" fill="#5b4aa5"/><path d="M84 62h32l17 26-14-6-11 10-12-9-13 8z" fill="#fff"/><rect y="160" width="200" height="40" fill="#388a6c"/>`};
 return `<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid slice">${art[k]||art.city}</svg>`;};
const art=(k,h,cls='')=>`<span class="art ${cls}" ${h?`style="height:${h}px"`:''}>${ART(k)}</span>`;

/* ================= STATE ================= */
const DAYNAME=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const S0=()=>({
 stack:[{n:'home'}],me:'R',tid:'jpkr',tab:'plan',day:1,
 trips:{
  jpkr:{id:'jpkr',name:'Japan–Korea Trip',countries:['jp','kr'],start:'2026-12-20',end:'2026-12-27',cover:0,host:'R',co:['D'],
   hostMode:'tour',guests:[{k:'G',for:'B'}],
   status:{D:[{a:5,text:'Queuing at Senso-ji'},{a:95,text:'Having ramen'}],B:[{a:45,text:'Having coffee at Nakamise'},{a:60,text:'I’m safe'}],S:[{a:240,text:'Resting at the hotel'}],R:[{a:25,text:'Let’s meet at Kaminarimon at 14.00'}]},
   updates:[{by:'B',text:'reported “I’m safe”',to:['G']}],
   members:['R','D','B','S','Y'],pending:['Y'],
   share:{R:'live',D:'live',B:'live',S:'checkin',Y:'off'},
   esim:{R:'ok',D:'other',B:'ok',S:'bought',Y:'none'},
   days:{1:[{t:'08.00',n:'Arrive at Narita Airport',s:'All members',i:'plane',addr:'Narita Airport',place:true},{t:'11.30',n:'Hotel check-in',s:'Asakusa Hotel',i:'bed',spot:'Asakusa Hotel',place:true,demo:true},{t:'14.00',n:'Senso-ji',s:'Asakusa · Dinda’s suggestion',i:'temple',bell:true,pl:'sensoji',spot:'Kaminarimon Gate',place:true,demo:true},{t:'19.00',n:'Dinner together',s:'Shibuya',i:'food',addr:'Shibuya, Tokyo',place:true}],
         5:[{t:'09.00',n:'Fly to Seoul',s:'Incheon Airport (ICN)',i:'plane',addr:'Incheon Airport (ICN)',place:true}]},
   props:[{pl:'shibuyasky',by:'D',day:2},{pl:'lotte',by:'B',day:6}],
   moments:[{by:'D',where:'Senso-ji, Asakusa · 14.20',art:'pagoda',text:'Finally here! Queuing for omikuji first.',likes:4,cm:2},{by:'B',where:'Tokyo Tower · 19.05',art:'tower',text:'The lights came on just as we arrived.',likes:3,cm:1}],
   important:[['bed','Asakusa Hotel','Check-in 20 Dec · shared by Raka'],['plane','Narita Airport (NRT)','Arrive 20 Dec · Tokyo'],['route','Tokyo Station','Main intercity train station'],['plane','Incheon Airport (ICN)','On to Seoul · 24 Dec']]},
  fam:{id:'fam',name:'Bangkok Family Holiday',countries:['th'],start:'2026-12-20',end:'2026-12-24',cover:2,host:'H',co:[],
   hostMode:'tour',guests:[],status:{},updates:[],
   members:['H','R','J','G'],pending:[],
   share:{H:'live',R:'live',J:'live',G:'checkin'},
   esim:{H:'ok',R:'ok',J:'ok',G:'bought'},
   days:{1:[{t:'09.00',n:'Breakfast at the hotel',s:'All members',i:'bed',addr:'Sukhumvit Hotel'},{t:'11.00',n:'Hotel check-in',s:'Sukhumvit Hotel',i:'bed',addr:'Sukhumvit Hotel'}]},
   props:[],moments:[],important:[]
  },
 },
 order:['jpkr','fam'],invite:'open',recapSg:false,
 likes:{},checkin:{},reminded:{},lost:false,
 form:{name:'Japan–Korea Trip',countries:['jp','kr'],start:'2026-12-20',end:'2026-12-27',cover:0,mode:'tour'},
 who:{name:'Yoga',phone:'0812 0000 0000'},pick:null,
 buy:{for:'self',plan:'a10',e1:'',e2:'',agree:false},
 draft:null,find:null,ev:null,tw:null,shown:[],
 exp:{c:'jp',city:'Tokyo',cat:null,q:'',pin:'skytree'},
 story:{tpl:0,names:true,place:true,stats:false,art:'pagoda'},
 up:{art:'sky',text:''},imp:'jp',imq:'',mq:'',mc:'jp',mres:null,cq:''
});
let S=S0();

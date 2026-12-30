/* ============================================================================
   NETRA Power — konsep "trip-first"
   Tambahan di atas salinan NETRA 2027 (TripMix + TripSync jadi hero):
   1) Home berubah mengikuti fase trip (belum ada · akan datang · sedang trip · selesai)
   2) Serah-terima setelah beli TripMix → buat trip & undang squad (prefilled)
   3) Nudge eSIM: teman yang belum punya eSIM bisa dibelikan / dikirimi link
   Semua data di sini demo. NETRA 2027 tidak memakai file ini.
   ========================================================================== */

export const PW_PHASES = [
  ['none', 'No trip yet'],
  ['soon', 'Upcoming'],
  ['live', 'On the trip'],
  ['after', 'Finished'],
];

/* Squad demo: status koneksi, SAMA dengan data TripSync (t.esim):
   ok = eSIM NETRA terpasang · other = pakai paket lain · bought = sudah beli, belum dipasang · none = belum menyiapkan.
   Sumber: pembelian eSIM di NETRA + jawaban anggota saat gabung ("Koneksimu selama trip?"). */
const SQUAD = [
  { k: 'R', n: 'Raka', c: '#0089d0', esim: 'ok' },
  { k: 'D', n: 'Dinda', c: '#e8453c', esim: 'other' },
  { k: 'B', n: 'Bima', c: '#0ea672', esim: 'ok' },
  { k: 'S', n: 'Sasa', c: '#e8890c', esim: 'bought' },
  { k: 'Y', n: 'Yoga', c: '#6c47e8', esim: 'none' },
];
const readyCount = () => SQUAD.filter((m) => m.esim === 'ok' || m.esim === 'other').length;

const avatars = (list) => `<span class="pw-av">${list.map((m) => `<i style="background:${m.c}">${m.k}</i>`).join('')}</span>`;

/* Strip demo di atas konten Home: balik-balik fase buat presentasi */
export function renderPhaseDemo(pw) {
  return `
    <div class="pw-demo" role="group" aria-label="Demo trip phase">
      <small>DEMO · TRIP PHASE</small>
      <div class="pw-demo-chips">
        ${PW_PHASES.map(([id, label]) => `<button type="button" class="pw-chip ${pw.phase === id ? 'is-on' : ''}" data-action="pw-phase" data-phase="${id}">${label}</button>`).join('')}
      </div>
    </div>`;
}

/* Judul besar di header biru Home per fase */
export function phaseHeadline(pw, signedIn) {
  if (!signedIn) return null;
  if (pw.trips === 2) {
    const two = {
      soon: ['Two trips,<br>in three days', 'Swipe to check each squad'],
      live: ['Two trips<br>happening now', 'Swipe to see each squad'],
      after: ['Two trips done,<br>see you!', 'Your memories are saved in Moments'],
    }[pw.phase];
    if (two) return two;
  }
  return {
    none: ['Where to<br>next?', '190+ countries · One trip, from data to home'],
    soon: ['3 days until<br>Japan–Korea', 'Check the squad before you leave'],
    live: ['Day 1<br>in Asakusa', 'Squad connected · everyone on the map'],
    after: ['Trip done,<br>see you!', 'Your memories are saved in Moments'],
  }[pw.phase];
}

/* Hero utama Home. Menggantikan banner promo TripMix dan widget Live TripSync lama */
/* ---- Data trip untuk hero. Trip A = Jepang–Korea (jpkr), Trip B = Keluarga Bangkok (fam) ---- */
const FAM = [
  { k: 'H', n: 'Hana', c: '#0d8a8a' },
  { k: 'R', n: 'Raka', c: '#0089d0' },
  { k: 'J', n: 'Joko', c: '#8a5a00' },
  { k: 'G', n: 'Gita', c: '#d6336c' },
];
const TRIPS = [
  {
    id: 'jpkr', name: 'Japan–Korea Trip', squad: SQUAD.slice(0, 4), meta: '8 days · 5 people · TripMix 15 GB',
    done: 3, total: 5, checks: [['Your TripMix eSIM is ready', 'Japan + Korea · starts when you land'], ['8-day itinerary set', 'Day 1: Asakusa · Senso-ji']],
    pins: [['20%', '62%', '#0089d0', 'R'], ['52%', '40%', '#e8453c', 'D'], ['76%', '58%', '#0ea672', 'B']],
    place: 'Kaminarimon Gate · 14.00', last: ['Bima', 'Having coffee at Nakamise', '3 min ago'], next: 'Senso-ji · 14.00 · 3 Live, 1 Check-in',
    dates: '20–27 Dec 2026 · 5 people', stats: [['8', 'days'], ['6.4', 'GB used'], ['23', 'moments'], ['11', 'meeting points']],
  },
  {
    id: 'fam', name: 'Bangkok Family Holiday', squad: FAM, meta: '5 days · 4 people · Thailand 10 GB',
    done: 3, total: 4, checks: [['Your Thailand eSIM is ready', 'Starts when you land'], ['5-day itinerary set', 'Day 1: Sukhumvit · Wat Pho']],
    pins: [['26%', '56%', '#0d8a8a', 'H'], ['58%', '34%', '#8a5a00', 'J'], ['78%', '64%', '#d6336c', 'G']],
    place: 'Wat Pho · 15.30', last: ['Joko', 'Eating pad thai', '8 min ago'], next: 'Wat Pho · 15.30 · 3 Live, 1 Check-in',
    dates: '20–24 Dec 2026 · 4 people', stats: [['5', 'days'], ['2.1', 'GB used'], ['14', 'moments'], ['6', 'meeting points']],
  },
];
const tripsFor = (pw) => (pw.trips === 2 ? TRIPS : TRIPS.slice(0, 1));

function heroSoon(t, ICONS) {
  const pct = Math.round((t.done / t.total) * 100);
  const row = (icon, ti, s) => `<li class="pw-ck pw-ck--ok"><span class="pw-ck-i">${icon}</span><span class="pw-ck-t"><b>${ti}</b><small>${s}</small></span></li>`;
  return `
    <section class="pw-hero pw-hero--soon" aria-label="${t.name} readiness">
      <div class="pw-top">
        <span class="pw-pill">LEAVING IN 3 DAYS</span>
        ${avatars(t.squad)}
      </div>
      <h2>${t.name}</h2>
      <p class="pw-meta">${t.meta}</p>
      <div class="pw-prog" role="img" aria-label="${t.done} of ${t.total} ready"><i style="width:${pct}%"></i></div>
      <p class="pw-prog-t"><b>${t.done} of ${t.total}</b> ready to go</p>
      <ul class="pw-checks">
        ${t.checks.map((c) => row(ICONS.check, c[0], c[1])).join('')}
      </ul>
      <button type="button" class="btn btn--primary btn--full" data-action="pw-open-trip" data-trip="${t.id}">Open trip</button>
    </section>`;
}
function heroLive(t, ICONS) {
  return `
    <button type="button" class="pw-hero pw-hero--live" data-action="pw-open-trip" data-trip="${t.id}" aria-label="Open ${t.name}">
      <div class="pw-top">
        <span class="ts-live-pill"><i></i> LIVE TRIPSYNC · DAY 1</span>
        ${avatars(t.squad)}
      </div>
      <strong class="pw-title">${t.name}</strong>
      <div class="pw-mini-map" aria-hidden="true">
        <svg viewBox="0 0 300 96" preserveAspectRatio="none"><path class="rd" d="M0 70 C60 60 90 30 150 44 S250 70 300 30"/><path class="rd r2" d="M40 96 C70 70 120 76 160 60"/></svg>
        ${t.pins.map((p) => `<i class="pn" style="left:${p[0]};top:${p[1]};background:${p[2]}">${p[3]}</i>`).join('')}
        <span class="mp"><b>${ICONS.compass}</b>${t.place}</span>
      </div>
      <div class="pw-lines">
        <span><b>${t.last[0]}</b> “${t.last[1]}” · ${t.last[2]}</span>
        <span><b>Next</b> ${t.next}</span>
      </div>
      <span class="pw-live-cta">Open map &amp; meeting point ${ICONS.chevronRight}</span>
    </button>`;
}
function heroAfter(t) {
  return `
    <section class="pw-hero pw-hero--after" aria-label="${t.name} recap">
      <span class="pw-eyebrow">TRIP FINISHED</span>
      <h2>${t.name}</h2>
      <p class="pw-meta">${t.dates}</p>
      <div class="pw-stats">
        ${t.stats.map((s) => `<div><b>${s[0]}</b><small>${s[1]}</small></div>`).join('')}
      </div>
      <button type="button" class="btn btn--primary btn--full" data-action="pw-open-trip" data-trip="${t.id}">See Moments &amp; recap</button>
    </section>`;
}
function heroStart(ICONS) {
  return `
    <section class="pw-hero pw-hero--start" aria-label="Start a trip">
      <span class="pw-eyebrow">TRIP-FIRST</span>
      <h2>One trip, from data<br>to home.</h2>
      <p>Build a multi-country plan, then invite friends and family. Everything stays connected.</p>
      <ol class="pw-flow">
        <li><b>1</b><span>TripMix<small>Get data</small></span></li>
        <li><b>2</b><span>TripSync<small>Go together</small></span></li>
        <li><b>3</b><span>Moments<small>Look back</small></span></li>
      </ol>
      <button type="button" class="btn btn--primary btn--full" data-action="go" data-target="tripmix">Start with TripMix</button>
      <button type="button" class="btn btn--secondary btn--full" data-action="go" data-target="tripsync">Already have a plan? Create a trip with friends</button>
    </section>`;
}

/* Carousel: satu trip = kartu biasa; dua trip atau lebih = geser horizontal + titik */
function carousel(cards) {
  if (cards.length < 2) return cards[0];
  return `
    <div class="pw-car" role="region" aria-roledescription="carousel" aria-label="Your trips">
      <div class="pw-car-track">${cards.map((c, i) => `<div class="pw-slide" role="group" aria-label="Trip ${i + 1} of ${cards.length}">${c}</div>`).join('')}</div>
      <div class="pw-dots" role="tablist" aria-label="Choose trip">${cards.map((_, i) => `<button type="button" role="tab" class="pw-dot" aria-selected="${i === 0}" aria-label="Trip ${i + 1}" data-action="pw-slide" data-i="${i}"></button>`).join('')}</div>
    </div>`;
}
export function renderPhaseHero(pw, ICONS) {
  const list = tripsFor(pw);
  switch (pw.phase) {
    case 'none': return heroStart(ICONS);
    case 'soon': return carousel(list.map((t) => heroSoon(t, ICONS)));
    case 'live': return carousel(list.map((t) => heroLive(t, ICONS)));
    case 'after': return carousel(list.map((t) => heroAfter(t))) + `<button type="button" class="btn btn--secondary btn--full pw-next" data-action="go" data-target="tripmix">Plan your next trip with TripMix</button>`;
    default: return '';
  }
}

export function renderTripHandoff(ICONS, tm) {
  const names = { jp: 'Japan', sg: 'Singapore', kr: 'Korea', tw: 'Taiwan', my: 'Malaysia', th: 'Thailand', cn: 'China', id: 'Indonesia' };
  const cs = (tm.countries.length ? tm.countries : ['jp', 'sg', 'kr']).map((c) => names[c] || c.toUpperCase());
  return `
    <section class="pw-handoff" aria-label="Continue to TripSync">
      <span class="pw-eyebrow">NEXT STEP</span>
      <strong>Going together? Create a trip</strong>
      <p>Your data is ready. Now plan the itinerary and meeting points with friends or family.</p>
      <div class="pw-ho-chips">${cs.map((c) => `<span>${c}</span>`).join('')}<span>${tm.days + 1} days</span><span>${tm.dataGB + 5} GB data</span></div>
      <button type="button" class="btn btn--lime btn--full" data-action="pw-new-trip">${ICONS.users} Create trip &amp; invite squad</button>
      <small>Countries and trip length are filled in from your TripMix.</small>
    </section>`;
}

/* Hash TripSync untuk buat trip yang sudah terisi (dibaca power/tripsync-app/app.js) */
export function newTripHash(tm) {
  const c = (tm.countries.length ? tm.countries : ['jp', 'sg', 'kr']).join(',');
  return `#baru?c=${c}&d=${tm.days + 1}`;
}

/* Sheet "Bantu Yoga" */
export function renderBantuSheet(ICONS) {
  return `
    <div class="sheet-head">
      <h1 id="sheet-title">Help Yoga</h1>
      <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
    </div>
    <div class="pw-sheet">
      <p class="pw-sheet-note">${ICONS.alert}<span>Yoga hasn’t set up data for Japan–Korea yet. Yoga may already have another way, so it’s up to you whether to help.</span></p>
      <button type="button" class="sheet-option" data-action="pw-buy-for">
        <span class="opt-icon">${ICONS.gift}</span>
        <span class="opt-text"><strong>Buy it now</strong><small>Japan · Korea · Taiwan, 10 GB · 15 days. Sent to Yoga as a gift.</small></span>
      </button>
      <button type="button" class="sheet-option" data-action="pw-link-yoga">
        <span class="opt-icon">${ICONS.share}</span>
        <span class="opt-text"><strong>Send Yoga a buy link</strong><small>Yoga picks and pays. The plan matches the squad’s.</small></span>
      </button>
      <button type="button" class="sheet-option" data-action="pw-remind" data-who="Yoga" data-sheet-close>
        <span class="opt-icon">${ICONS.clock}</span>
        <span class="opt-text"><strong>Just remind Yoga</strong><small>Send a reminder on WhatsApp.</small></span>
      </button>
    </div>`;
}


/* ================= eSIM deck di Home: eSIM sendiri + eSIM yang dibelikan untuk orang lain (maks 3 kartu) =================
   Pembeli hanya melihat pemakaian (sisa kuota, masa aktif, status pasang), tanpa lokasi atau aplikasi.
   Penerima diberi tahu dan bisa berhenti berbagi kapan saja. */
const GIFTS = [
  { id: 'yoga', labelColor: '#c084fc', label: 'Squad', pkg: 'Japan · Korea eSIM', bg: '#ede9fe', countries: ['jp', 'kr'], daysTotal: 15, used: 0, name: 'Yoga', title: 'Japan · Korea Trip', total: 10, left: 10, days: 15, until: '4 Jan 2027', cover: 'Japan, South Korea', order: 'NTR-48213', since: 'just now', needsPaid: true },
  { id: 'rafi', labelColor: '#60b7eb', label: 'Cousin', pkg: 'Korea eSIM', bg: '#e0f2fe', countries: ['kr'], daysTotal: 10, used: 180, name: 'Rafi', title: 'Korea Trip', total: 5, left: 2.9, days: 6, until: '26 Dec 2026', cover: 'South Korea', order: 'NTR-47102', since: '12 Dec' },
  { id: 'sasa', labelColor: '#f472b6', label: 'Family', pkg: 'Taiwan eSIM', bg: '#fef3c7', countries: ['tw'], daysTotal: 15, used: 640, name: 'Sasa', title: 'Taiwan Trip', total: 20, left: 15.5, days: 11, until: '31 Dec 2026', cover: 'Taiwan', order: 'NTR-47955', since: '18 Dec' },
  { id: 'nadia', labelColor: '#fbbf24', label: 'Work', extra: true, pkg: 'Singapore eSIM', bg: '#dcfce7', countries: ['sg'], daysTotal: 7, used: 310, name: 'Nadia', title: 'Singapore Trip', total: 5, left: 0.8, days: 2, until: '22 Dec 2026', cover: 'Singapore', order: 'NTR-47310', since: '15 Dec' },
  { id: 'bima', labelColor: '#a4ea6b', label: 'College friend', extra: true, pkg: 'Malaysia eSIM', bg: '#fce7f3', countries: ['my'], daysTotal: 10, used: 220, name: 'Bima', title: 'Malaysia Trip', total: 10, left: 7.2, days: 8, until: '28 Dec 2026', cover: 'Malaysia', order: 'NTR-47620', since: '16 Dec' },
];
/* Badge label pembeli: warna pilihan sebagai titik dan latar tipis */
export const labelBadge = (label, color = '#a4ea6b') => (label
  ? `<span class="badge" style="background:${color}38;color:var(--text-ink);align-self:flex-start"><i style="width:8px;height:8px;border-radius:50%;background:${color};flex-shrink:0"></i>${String(label).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')}</span>`
  : '');
const giftPct = (g) => Math.round((g.left / g.total) * 100);
export const giftById = (id) => GIFTS.find((g) => g.id === id);

/* eSIM sendiri selalu ikut dan di depan, lalu hadiah. Maks 3 kartu; kalau aktif > 3, sisanya masuk tile "Lihat semua". pw.n = jumlah eSIM aktif (demo). */
export function esimDeck(pw) {
  if (pw.gifts === false) return { order: ['own'], hidden: 0, attention: 0, total: 1 };
  const core = GIFTS.filter((g) => !g.extra && (!g.needsPaid || pw.yoga === 'paid'));
  const extras = GIFTS.filter((g) => g.extra).slice(0, Math.max(0, (pw.n || 3) - 3));
  return pickDeck([...core, ...extras]);
}

/* Kartu yang mendesak (data tinggal <= 20{'p': 'pw'}tau masa aktif <= 3 hari) naik lebih dulu. */
const urgent = (g) => g.left / g.total <= 0.2 || g.days <= 3;
function pickDeck(list) {
  const total = list.length + 1;
  if (total <= 3) return { order: ['own', ...list.map((g) => g.id)], hidden: 0, attention: 0, total };
  const ranked = [...list].sort((a, b) => (urgent(b) - urgent(a)) || a.days - b.days);
  const rest = ranked.slice(2);
  return { order: ['own', ...ranked.slice(0, 2).map((g) => g.id)], hidden: rest.length, attention: rest.filter(urgent).length, total };
}

/* Tile setengah ukuran di ujung carousel, hanya ada kalau eSIM aktif lebih dari 3. */
function moreTile(deck, ICONS, p, action) {
  if (!deck || deck.hidden < 1) return '';
  return `
    <div class="pw-more" role="group" aria-label="More eSIMs">
      <button type="button" class="pw-more-btn" data-action="${action}" aria-label="See all eSIMs (${deck.total})">
        <span class="pw-more-ico">${ICONS.chevronRight}</span>
        <strong>See all</strong>
        <span class="pw-more-count">(${deck.total})</span>
        <span class="pw-more-chip">+${deck.hidden} more</span>
        ${deck.attention ? `<span class="pw-more-warn"><i></i>${deck.attention} running low</span>` : ''}
      </button>
    </div>`;
}

/* Semua eSIM hadiah yang aktif, yang paling mendesak di atas. */
export function allGifts(pw) {
  if (pw.gifts === false) return [];
  const core = GIFTS.filter((g) => !g.extra && (!g.needsPaid || pw.yoga === 'paid'));
  const extras = GIFTS.filter((g) => g.extra).slice(0, Math.max(0, (pw.n || 3) - 3));
  return [...core, ...extras].sort((a, b) => (urgent(b) - urgent(a)) || a.days - b.days);
}

/* Daftar eSIM hadiah untuk tab Sent di My eSIM: data yang sama dengan carousel Home. */
export function renderSentGift(g, action) {
  const pct = giftPct(g);
  const low = urgent(g);
  return `
    <div class="card esim-card-clickable" role="button" tabindex="0" data-action="${action}" data-gift="${g.id}" data-find="${`${g.name} ${g.label || ''} ${g.title}`.toLowerCase()}" style="display:flex;flex-direction:column;gap:10px">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <strong style="font-size:15.5px">To: ${g.name}</strong>
        <span class="badge ${low ? 'badge--warn' : 'badge--success'}">${low ? 'Running low' : 'Active'}</span>
      </div>
      ${labelBadge(g.label, g.labelColor)}
      <p style="font-size:13.5px;color:var(--text-secondary)">${g.title} · ${g.total} GB · ${g.daysTotal} days</p>
      <div style="height:6px;border-radius:99px;background:var(--surface-subtle);overflow:hidden"><i style="display:block;height:100%;width:${pct}%;background:${low ? '#f59e0b' : 'var(--brand-primary)'}"></i></div>
      <div style="display:flex;justify-content:space-between;font-size:13px;color:var(--text-secondary)"><span>${g.left.toFixed(1)} GB left</span><span>${g.days} days left · until ${g.until}</span></div>
      <button type="button" class="btn btn--lime btn--sm btn--full" data-action="pw-gift-topup" data-gift="${g.id}">+ Top up</button>
    </div>`;
}

/* Model sama dengan kartu eSIM default (ring, Active, Top up + Manage eSIM), paket berbeda. */
export function renderGiftCard(g, ICONS, ring) {
  const pct = giftPct(g);
  return `
    <section class="active-esim-card esim-card-clickable pw-gift-card" aria-label="${g.name}’s ${g.title}, open details" role="button" tabindex="0" data-action="pw-gift-detail" data-gift="${g.id}">
      <div class="active-esim-top">
        <div class="progress-ring-wrapper">
          ${ring({ pct, size: 64, thickness: 6, fillColor: '#0089d0', trackColor: '#e6ecf5' })}
          <div class="progress-ring-content" aria-hidden="true">${pct}%</div>
        </div>
        <div class="active-esim-meta">
          <div class="active-esim-title-row"><h3>${g.name}’s ${g.title}</h3><span class="badge badge--success">Active</span></div>
          <p style="font-size:14px;color:var(--text-secondary);display:flex;align-items:center;gap:6px;flex-wrap:wrap">${g.left.toFixed(1)} GB left of ${g.total} GB${labelBadge(g.label, g.labelColor)}</p>
          <p style="font-size:13px;color:var(--text-secondary);display:flex;align-items:center;gap:5px">${ICONS.clock} ${g.days} days left · until ${g.until}</p>
        </div>
      </div>
      <div class="active-esim-actions pw-one">
        <button type="button" class="btn btn--lime btn--sm" data-action="pw-gift-topup" data-gift="${g.id}">${ICONS.plus} Top up</button>
      </div>
    </section>`;
}

export function esimCarousel(cards, deck, ICONS) {
  if (cards.length < 2) return cards[0];
  return `
    <div class="pw-car pw-car--esim" role="region" aria-roledescription="carousel" aria-label="Your eSIMs">
      <div class="pw-car-track">${cards.map((c, i) => `<div class="pw-slide" role="group" aria-label="eSIM ${i + 1} of ${cards.length}">${c}</div>`).join('')}${moreTile(deck, ICONS, 'pw', 'pw-see-all')}</div>
      <div class="pw-dots" role="tablist" aria-label="Choose eSIM">${cards.map((_, i) => `<button type="button" role="tab" class="pw-dot" aria-selected="${i === 0}" aria-label="eSIM ${i + 1}" data-action="pw-slide" data-i="${i}"></button>`).join('')}</div>
    </div>`;
}

/* Bentuk eSIM penuh untuk halaman usage yang sama dengan eSIM sendiri */
export function giftEsim(id) {
  const g = giftById(id);
  if (!g) return null;
  return {
    id: `gift-${g.id}`, gift: true, giftId: g.id, who: g.name, tag: g.label || '', tagColor: g.labelColor, topupAction: 'pw-gift-topup',
    name: g.pkg, label: `${g.name}’s ${g.title}`, labelBg: g.bg, countries: g.countries, primary: false, status: 'Active',
    quotaTotalGB: g.total, quotaLeftGB: g.left, usedTodayMB: g.used, daysTotal: g.daysTotal, daysLeft: g.days, until: g.until,
    cover: g.cover, giftOrder: g.order, giftSince: g.since,
  };
}

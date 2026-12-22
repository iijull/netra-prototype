/* ============================================================================
   NETRA Power — konsep "trip-first"
   Tambahan di atas salinan NETRA 2027 (TripMix + TripSync jadi hero):
   1) Home berubah mengikuti fase trip (belum ada · akan datang · sedang trip · selesai)
   2) Serah-terima setelah beli TripMix → buat trip & undang squad (prefilled)
   3) Nudge eSIM: teman yang belum punya eSIM bisa dibelikan / dikirimi link
   Semua data di sini demo. NETRA 2027 tidak memakai file ini.
   ========================================================================== */

export const PW_PHASES = [
  ['none', 'Belum ada trip'],
  ['soon', 'Akan datang'],
  ['live', 'Sedang trip'],
  ['after', 'Selesai'],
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
    <div class="pw-demo" role="group" aria-label="Demo fase trip">
      <small>DEMO · FASE TRIP</small>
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
      soon: ['Dua trip,<br>tiga hari lagi', 'Geser untuk cek kesiapan tiap squad'],
      live: ['Dua trip<br>lagi jalan', 'Geser untuk lihat tiap squad'],
      after: ['Dua trip selesai,<br>sampai jumpa!', 'Kenangan kalian tersimpan di Momen'],
    }[pw.phase];
    if (two) return two;
  }
  return {
    none: ['Where to<br>next?', '190+ negara · Satu trip, dari koneksi sampai pulang'],
    soon: ['Tiga hari lagi<br>ke Jepang–Korea', 'Cek kesiapan squad sebelum berangkat'],
    live: ['Hari 1<br>di Asakusa', 'Squad terhubung · semua terpantau'],
    after: ['Trip selesai,<br>sampai jumpa!', 'Kenangan kalian tersimpan di Momen'],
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
    id: 'jpkr', name: 'Trip Jepang–Korea', squad: SQUAD.slice(0, 4), meta: '8 hari · 5 orang · TripMix 15 GB',
    done: 3, total: 5, checks: [['eSIM TripMix kamu siap', 'Jepang + Korea · aktif otomatis saat mendarat'], ['Itinerary 8 hari tersusun', 'Hari 1: Asakusa · Senso-ji']],
    pins: [['20%', '62%', '#0089d0', 'R'], ['52%', '40%', '#e8453c', 'D'], ['76%', '58%', '#0ea672', 'B']],
    place: 'Kaminarimon Gate · 14.00', last: ['Bima', 'Lagi ngopi di Nakamise', '3 menit lalu'], next: 'Senso-ji · 14.00 · 3 Live, 1 Check-in',
    dates: '20–27 Des 2026 · 5 orang', stats: [['8', 'hari'], ['6,4', 'GB terpakai'], ['23', 'momen'], ['11', 'Meeting Point']],
  },
  {
    id: 'fam', name: 'Liburan Keluarga Bangkok', squad: FAM, meta: '5 hari · 4 orang · Thailand 10 GB',
    done: 3, total: 4, checks: [['eSIM Thailand kamu siap', 'Aktif otomatis saat mendarat'], ['Itinerary 5 hari tersusun', 'Hari 1: Sukhumvit · Wat Pho']],
    pins: [['26%', '56%', '#0d8a8a', 'H'], ['58%', '34%', '#8a5a00', 'J'], ['78%', '64%', '#d6336c', 'G']],
    place: 'Wat Pho · 15.30', last: ['Joko', 'Lagi makan pad thai', '8 menit lalu'], next: 'Wat Pho · 15.30 · 3 Live, 1 Check-in',
    dates: '20–24 Des 2026 · 4 orang', stats: [['5', 'hari'], ['2,1', 'GB terpakai'], ['14', 'momen'], ['6', 'Meeting Point']],
  },
];
const tripsFor = (pw) => (pw.trips === 2 ? TRIPS : TRIPS.slice(0, 1));

function heroSoon(t, ICONS) {
  const pct = Math.round((t.done / t.total) * 100);
  const row = (icon, ti, s) => `<li class="pw-ck pw-ck--ok"><span class="pw-ck-i">${icon}</span><span class="pw-ck-t"><b>${ti}</b><small>${s}</small></span></li>`;
  return `
    <section class="pw-hero pw-hero--soon" aria-label="Kesiapan ${t.name}">
      <div class="pw-top">
        <span class="pw-pill">H-3 · BERANGKAT</span>
        ${avatars(t.squad)}
      </div>
      <h2>${t.name}</h2>
      <p class="pw-meta">${t.meta}</p>
      <div class="pw-prog" role="img" aria-label="${t.done} dari ${t.total} siap"><i style="width:${pct}%"></i></div>
      <p class="pw-prog-t"><b>${t.done} dari ${t.total}</b> siap berangkat</p>
      <ul class="pw-checks">
        ${t.checks.map((c) => row(ICONS.check, c[0], c[1])).join('')}
      </ul>
      <button type="button" class="btn btn--primary btn--full" data-action="pw-open-trip" data-trip="${t.id}">Buka trip</button>
    </section>`;
}
function heroLive(t, ICONS) {
  return `
    <button type="button" class="pw-hero pw-hero--live" data-action="pw-open-trip" data-trip="${t.id}" aria-label="Buka ${t.name}">
      <div class="pw-top">
        <span class="ts-live-pill"><i></i> LIVE TRIPSYNC · HARI 1</span>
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
        <span><b>Berikutnya</b> ${t.next}</span>
      </div>
      <span class="pw-live-cta">Buka peta &amp; Meeting Point ${ICONS.chevronRight}</span>
    </button>`;
}
function heroAfter(t) {
  return `
    <section class="pw-hero pw-hero--after" aria-label="Rekap ${t.name}">
      <span class="pw-eyebrow">TRIP SELESAI</span>
      <h2>${t.name}</h2>
      <p class="pw-meta">${t.dates}</p>
      <div class="pw-stats">
        ${t.stats.map((s) => `<div><b>${s[0]}</b><small>${s[1]}</small></div>`).join('')}
      </div>
      <button type="button" class="btn btn--primary btn--full" data-action="pw-open-trip" data-trip="${t.id}">Lihat Momen &amp; rekap</button>
    </section>`;
}
function heroStart(ICONS) {
  return `
    <section class="pw-hero pw-hero--start" aria-label="Mulai trip">
      <span class="pw-eyebrow">TRIP-FIRST</span>
      <h2>Satu trip, dari koneksi<br>sampai pulang.</h2>
      <p>Rakit paket multi-negara, lalu ajak teman dan keluarga. Semuanya terhubung.</p>
      <ol class="pw-flow">
        <li><b>1</b><span>TripMix<small>Siapkan data</small></span></li>
        <li><b>2</b><span>TripSync<small>Jalan bareng</small></span></li>
        <li><b>3</b><span>Momen<small>Kenang</small></span></li>
      </ol>
      <button type="button" class="btn btn--primary btn--full" data-action="go" data-target="tripmix">Mulai dengan TripMix</button>
      <button type="button" class="btn btn--secondary btn--full" data-action="go" data-target="tripsync">Sudah punya rencana? Buat trip bareng teman</button>
    </section>`;
}

/* Carousel: satu trip = kartu biasa; dua trip atau lebih = geser horizontal + titik */
function carousel(cards) {
  if (cards.length < 2) return cards[0];
  return `
    <div class="pw-car" role="region" aria-roledescription="carousel" aria-label="Trip kamu">
      <div class="pw-car-track">${cards.map((c, i) => `<div class="pw-slide" role="group" aria-label="Trip ${i + 1} dari ${cards.length}">${c}</div>`).join('')}</div>
      <div class="pw-dots" role="tablist" aria-label="Pilih trip">${cards.map((_, i) => `<button type="button" role="tab" class="pw-dot" aria-selected="${i === 0}" aria-label="Trip ${i + 1}" data-action="pw-slide" data-i="${i}"></button>`).join('')}</div>
    </div>`;
}
export function renderPhaseHero(pw, ICONS) {
  const list = tripsFor(pw);
  switch (pw.phase) {
    case 'none': return heroStart(ICONS);
    case 'soon': return carousel(list.map((t) => heroSoon(t, ICONS)));
    case 'live': return carousel(list.map((t) => heroLive(t, ICONS)));
    case 'after': return carousel(list.map((t) => heroAfter(t))) + `<button type="button" class="btn btn--secondary btn--full pw-next" data-action="go" data-target="tripmix">Rencanakan trip berikutnya dengan TripMix</button>`;
    default: return '';
  }
}

export function renderTripHandoff(ICONS, tm) {
  const names = { jp: 'Jepang', sg: 'Singapura', kr: 'Korea', tw: 'Taiwan', my: 'Malaysia', th: 'Thailand', cn: 'Tiongkok', id: 'Indonesia' };
  const cs = (tm.countries.length ? tm.countries : ['jp', 'sg', 'kr']).map((c) => names[c] || c.toUpperCase());
  return `
    <section class="pw-handoff" aria-label="Lanjut ke TripSync">
      <span class="pw-eyebrow">LANGKAH BERIKUTNYA</span>
      <strong>Jalan bareng? Buat trip &amp; undang squad</strong>
      <p>Koneksi sudah siap. Sekarang atur itinerary dan titik kumpul bersama teman atau keluarga.</p>
      <div class="pw-ho-chips">${cs.map((c) => `<span>${c}</span>`).join('')}<span>${tm.days + 1} hari</span><span>Data ${tm.dataGB + 5} GB</span></div>
      <button type="button" class="btn btn--lime btn--full" data-action="pw-new-trip">${ICONS.users} Buat trip &amp; undang squad</button>
      <small>Negara dan lama trip sudah terisi otomatis dari TripMix kamu.</small>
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
      <h1 id="sheet-title">Bantu Yoga</h1>
      <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
    </div>
    <div class="pw-sheet">
      <p class="pw-sheet-note">${ICONS.alert}<span>Yoga belum menyiapkan koneksi untuk Jepang–Korea. Bisa jadi Yoga sudah punya cara lain; kamu yang memutuskan perlu membantu atau tidak.</span></p>
      <button type="button" class="sheet-option" data-action="pw-buy-for">
        <span class="opt-icon">${ICONS.gift}</span>
        <span class="opt-text"><strong>Belikan sekarang</strong><small>Jepang · Korea · Taiwan, 10 GB · 15 hari. Dikirim ke Yoga sebagai hadiah.</small></span>
      </button>
      <button type="button" class="sheet-option" data-action="pw-link-yoga">
        <span class="opt-icon">${ICONS.share}</span>
        <span class="opt-text"><strong>Kirim link beli ke Yoga</strong><small>Yoga pilih dan bayar sendiri. Paket sudah terisi sama dengan squad.</small></span>
      </button>
      <button type="button" class="sheet-option" data-action="pw-remind" data-who="Yoga" data-sheet-close>
        <span class="opt-icon">${ICONS.clock}</span>
        <span class="opt-text"><strong>Ingatkan saja</strong><small>Kirim pengingat lewat WhatsApp.</small></span>
      </button>
    </div>`;
}


/* ================= eSIM deck di Home: eSIM sendiri + eSIM yang dibelikan untuk orang lain (maks 3 kartu) =================
   Pembeli hanya melihat pemakaian (sisa kuota, masa aktif, status pasang), tanpa lokasi atau aplikasi.
   Penerima diberi tahu dan bisa berhenti berbagi kapan saja. */
const GIFTS = [
  { id: 'yoga', name: 'Yoga', state: 'pending', plan: '10 GB · 15 days', trip: 'Japan · Korea', cover: 'Japan, South Korea, Taiwan', order: 'NTR-48213', when: 'Gifted just now', needsPaid: true },
  { id: 'rafi', name: 'Rafi', state: 'active', total: 10, left: 1.9, days: 3, until: '25 Dec 2026', since: 'Gifted 12 Dec', plan: '10 GB · 15 days', cover: 'Japan, South Korea, Taiwan', order: 'NTR-47102', started: '10 Dec 2026' },
  { id: 'sasa', name: 'Sasa', state: 'pending', plan: '10 GB · 15 days', trip: 'Japan · Korea', cover: 'Japan, South Korea, Taiwan', order: 'NTR-47955', when: 'Gifted 18 Dec' },
];
const giftPct = (g) => (g.state === 'active' ? Math.round((g.left / g.total) * 100) : 0);
const giftCritical = (g) => g.state === 'active' && (giftPct(g) <= 20 || g.days <= 1);
export const giftById = (id) => GIFTS.find((g) => g.id === id);

/* Urutan: kuota kritis paling depan, lalu eSIM sendiri, lalu hadiah belum dipasang. eSIM sendiri selalu ikut; total maksimal 3. */
export function esimDeck(pw, ownPct) {
  if (pw.gifts === false) return { order: ['own'], hidden: 0 };
  const all = GIFTS.filter((g) => !g.needsPaid || pw.yoga === 'paid');
  const score = (g) => (giftCritical(g) ? 3 : 1);
  const picked = all.map((g, i) => ({ g, i, s: score(g) })).sort((a, b) => b.s - a.s || a.i - b.i).slice(0, 2);
  const items = [{ id: 'own', s: ownPct <= 20 ? 3 : 2, i: -1 }, ...picked.map((x) => ({ id: x.g.id, s: x.s, i: x.i }))];
  items.sort((a, b) => b.s - a.s || a.i - b.i);
  return { order: items.map((x) => x.id), hidden: all.length - picked.length };
}

export function renderGiftCard(g, ICONS, ring) {
  const low = giftCritical(g);
  const top = g.state === 'active'
    ? `<div class="progress-ring-wrapper">
         ${ring({ pct: giftPct(g), size: 64, thickness: 6, fillColor: low ? '#d97706' : '#0089d0', trackColor: '#e6ecf5' })}
         <div class="progress-ring-content" aria-hidden="true">${giftPct(g)}%</div>
       </div>`
    : `<div class="pw-gift-ico" aria-hidden="true">${ICONS.gift}</div>`;
  const badge = g.state === 'active'
    ? (low ? '<span class="badge badge--warn">Running low</span>' : '<span class="badge badge--success">Active</span>')
    : '<span class="badge badge--neutral">Not installed</span>';
  const l1 = g.state === 'active' ? `${g.left.toFixed(1)} GB left of ${g.total} GB` : `${g.trip} · ${g.plan}`;
  const l2 = g.state === 'active' ? `${ICONS.clock} ${g.days} days left · until ${g.until}` : `${ICONS.clock} ${g.when} · waiting for ${g.name}`;
  const act = g.state === 'active'
    ? `<button type="button" class="btn btn--lime btn--sm" data-action="pw-gift-topup" data-gift="${g.id}">${ICONS.plus} Top up for ${g.name}</button>`
    : `<button type="button" class="btn btn--lime btn--sm" data-action="pw-gift-remind" data-gift="${g.id}">Remind ${g.name}</button>`;
  return `
    <section class="active-esim-card esim-card-clickable pw-gift-card" aria-label="eSIM for ${g.name}, open details" role="button" tabindex="0" data-action="pw-gift-detail" data-gift="${g.id}">
      <div class="active-esim-top">
        ${top}
        <div class="active-esim-meta">
          <div class="active-esim-title-row"><h3>${g.name}’s eSIM</h3>${badge}</div>
          <p style="font-size:14px;color:var(--text-secondary)">${l1}</p>
          <p style="font-size:13px;color:var(--text-secondary);display:flex;align-items:center;gap:5px">${l2}</p>
        </div>
      </div>
      <div class="active-esim-actions pw-one">
        ${act}
      </div>
    </section>`;
}

export function esimCarousel(cards, hidden) {
  if (cards.length < 2) return cards[0];
  return `
    <div class="pw-car pw-car--esim" role="region" aria-roledescription="carousel" aria-label="Your eSIMs">
      <div class="pw-car-track">${cards.map((c, i) => `<div class="pw-slide" role="group" aria-label="eSIM ${i + 1} of ${cards.length}">${c}</div>`).join('')}</div>
      <div class="pw-dots" role="tablist" aria-label="Choose eSIM">${cards.map((_, i) => `<button type="button" role="tab" class="pw-dot" aria-selected="${i === 0}" aria-label="eSIM ${i + 1}" data-action="pw-slide" data-i="${i}"></button>`).join('')}</div>
      ${hidden > 0 ? `<button type="button" class="pw-seeall" data-action="go" data-target="my-esim">See all eSIMs (${cards.length + hidden})</button>` : ''}
    </div>`;
}

/* Sheet "Details": apa yang dilihat pembeli, dan hak penerima */
export function renderGiftSheet(g, ICONS) {
  const active = g.state === 'active';
  const rows = active
    ? [['Package', `${g.plan}`], ['Coverage', g.cover], ['Data left', `${g.left.toFixed(1)} GB of ${g.total} GB (${giftPct(g)}%)`], ['Valid until', `${g.until} · ${g.days} days left`], ['Status', 'Active'], ['Gifted', g.since.replace('Gifted ', '')], ['Order', g.order]]
    : [['Package', g.plan], ['Coverage', g.cover], ['Status', 'Not installed yet'], ['Sent', g.when.replace('Gifted ', '')], ['Order', g.order]];
  const cta = active
    ? `<button type="button" class="btn btn--lime btn--full" data-action="pw-gift-topup" data-gift="${g.id}">${ICONS.plus} Top up for ${g.name}</button>`
    : `<button type="button" class="btn btn--lime btn--full" data-action="pw-gift-remind" data-gift="${g.id}" data-sheet-close>Remind ${g.name}</button>`;
  return `
    <div class="sheet-head">
      <h1 id="sheet-title">${g.name}’s eSIM</h1>
      <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
    </div>
    <div class="pw-sheet">
      <div class="pw-gift-rows">${rows.map((r) => `<div><small>${r[0]}</small><b>${r[1]}</b></div>`).join('')}</div>
      <p class="pw-sheet-note">${ICONS.shield}<span>You can only see data left, validity and install status. Never location or the apps ${g.name} uses. ${g.name} is told this on their eSIM and can stop sharing anytime.</span></p>
      <p class="pw-sheet-note">${ICONS.bell}<span>We’ll alert you when ${g.name} is down to 20% data, or if the eSIM is still not installed the day before departure.</span></p>
      ${cta}
    </div>`;
}

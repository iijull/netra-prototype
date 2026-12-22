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
  return {
    none: ['Where to<br>next?', '190+ negara · Satu trip, dari koneksi sampai pulang'],
    soon: ['Tiga hari lagi<br>ke Jepang–Korea', 'Cek kesiapan squad sebelum berangkat'],
    live: ['Hari 1<br>di Asakusa', 'Squad terhubung · semua terpantau'],
    after: ['Trip selesai,<br>sampai jumpa!', 'Kenangan kalian tersimpan di Momen'],
  }[pw.phase];
}

/* Hero utama Home. Menggantikan banner promo TripMix dan widget Live TripSync lama */
export function renderPhaseHero(pw, ICONS) {
  switch (pw.phase) {
    case 'none': return heroStart(ICONS);
    case 'soon': return heroSoon(pw, ICONS);
    case 'live': return heroLive(ICONS);
    case 'after': return heroAfter(ICONS);
    default: return '';
  }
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

function heroSoon(pw, ICONS) {
  const done = readyCount(), total = SQUAD.length, pct = Math.round((done / total) * 100);
  const row = (cls, icon, t, s, btn = '') => `<li class="pw-ck pw-ck--${cls}"><span class="pw-ck-i">${icon}</span><span class="pw-ck-t"><b>${t}</b><small>${s}</small></span>${btn}</li>`;
  const yoga = pw.yoga === 'paid' ? row('ok', ICONS.check, 'Yoga sudah dapat eSIM', 'Dibelikan kamu · tinggal dipasang')
    : pw.yoga === 'link' ? row('wait', ICONS.clock, 'Link beli dikirim ke Yoga', 'Menunggu Yoga memilih paket', `<button type="button" class="pw-mini" data-action="pw-sheet" data-sheet="pw-bantu">Belikan saja</button>`)
    : row('warn', ICONS.alert, 'Yoga belum menyiapkan koneksi', 'Belum ada eSIM NETRA atau jawaban paket lain', `<button type="button" class="pw-mini pw-mini--lime" data-action="pw-sheet" data-sheet="pw-bantu">Bantu Yoga</button>`);
  const nudges = pw.hide ? '' : `
        ${row('wait', ICONS.clock, 'Sasa sudah beli eSIM', 'Belum dipasang', `<button type="button" class="pw-mini" data-action="pw-remind" data-who="Sasa">Ingatkan</button>`)}
        ${yoga}`;
  return `
    <section class="pw-hero pw-hero--soon" aria-label="Kesiapan trip">
      <div class="pw-top">
        <span class="pw-pill">H-3 · BERANGKAT</span>
        ${avatars(SQUAD.slice(0, 4))}
      </div>
      <h2>Trip Jepang–Korea</h2>
      <p class="pw-meta">8 hari · 5 orang · TripMix 15 GB</p>
      <div class="pw-prog" role="img" aria-label="${done} dari ${total} siap"><i style="width:${pct}%"></i></div>
      <p class="pw-prog-t"><b>${done} dari ${total}</b> siap berangkat</p>
      <ul class="pw-checks">
        ${row('ok', ICONS.check, 'eSIM TripMix kamu siap', 'Jepang + Korea · aktif otomatis saat mendarat')}
        ${row('ok', ICONS.check, 'Itinerary 8 hari tersusun', 'Hari 1: Asakusa · Senso-ji')}
        ${nudges}
      </ul>
      <p class="pw-src">Status dari pembelian eSIM di NETRA dan jawaban anggota saat gabung.
        ${pw.hide ? `<button type="button" class="pw-link" data-action="pw-hide" data-on="0">Tampilkan pengingat</button>` : `<button type="button" class="pw-link" data-action="pw-hide" data-on="1">Sembunyikan pengingat</button>`}</p>
      <button type="button" class="btn btn--primary btn--full" data-action="go" data-target="tripsync-trip">Buka trip</button>
    </section>`;
}

function heroLive(ICONS) {
  return `
    <button type="button" class="pw-hero pw-hero--live" data-action="go" data-target="tripsync-trip" aria-label="Buka trip berjalan">
      <div class="pw-top">
        <span class="ts-live-pill"><i></i> LIVE TRIPSYNC · HARI 1</span>
        ${avatars(SQUAD.slice(0, 4))}
      </div>
      <strong class="pw-title">Trip Jepang–Korea</strong>
      <div class="pw-mini-map" aria-hidden="true">
        <svg viewBox="0 0 300 96" preserveAspectRatio="none"><path class="rd" d="M0 70 C60 60 90 30 150 44 S250 70 300 30"/><path class="rd r2" d="M40 96 C70 70 120 76 160 60"/></svg>
        <i class="pn" style="left:20%;top:62%;background:#0089d0">R</i>
        <i class="pn" style="left:52%;top:40%;background:#e8453c">D</i>
        <i class="pn" style="left:76%;top:58%;background:#0ea672">B</i>
        <span class="mp"><b>${ICONS.compass}</b>Kaminarimon Gate · 14.00</span>
      </div>
      <div class="pw-lines">
        <span><b>Bima</b> “Lagi ngopi di Nakamise” · 3 menit lalu</span>
        <span><b>Berikutnya</b> Senso-ji · 14.00 · 3 Live, 1 Check-in</span>
      </div>
      <span class="pw-live-cta">Buka peta &amp; Meeting Point ${ICONS.chevronRight}</span>
    </button>`;
}

function heroAfter(ICONS) {
  return `
    <section class="pw-hero pw-hero--after" aria-label="Rekap trip">
      <span class="pw-eyebrow">TRIP SELESAI</span>
      <h2>Trip Jepang–Korea</h2>
      <p class="pw-meta">20–27 Des 2026 · 5 orang</p>
      <div class="pw-stats">
        <div><b>8</b><small>hari</small></div>
        <div><b>6,4</b><small>GB terpakai</small></div>
        <div><b>23</b><small>momen</small></div>
        <div><b>11</b><small>Meeting Point</small></div>
      </div>
      <button type="button" class="btn btn--primary btn--full" data-action="go" data-target="tripsync-trip">Lihat Momen &amp; rekap</button>
      <button type="button" class="btn btn--secondary btn--full" data-action="go" data-target="tripmix">Rencanakan trip berikutnya dengan TripMix</button>
    </section>`;
}

/* Serah-terima di halaman sukses beli TripMix */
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

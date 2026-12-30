/* ============================================================================
   NETRA TripSync — terhubung ke prototype TripSync terbaru (tripsync-app/)
   Layar TripSync berjalan di dalam bingkai (iframe) yang terisolasi, sehingga
   seluruh alur (host, undangan, pengingat, peta, momen, eSIM) sama persis
   dengan prototype TripSync. Aplikasi induk hanya menyediakan pintu masuk.
   ========================================================================== */

/* Titik masuk → bagian awal di dalam TripSync (hash) */
export const TRIPSYNC_ENTRY = {
  tripsync: '#trips',          // Host mulai: daftar trip
  'tripsync-trip': '#trip',    // Langsung ke trip yang sedang berjalan
  'tripsync-invite': '#undangan', // Teman membuka link undangan
  'tripsync-lock': '#lock',    // Pengingat di layar kunci → peta
  'tripsync-new': '#baru',     // Power: buat trip baru, sudah terisi dari TripMix
};
export const setTripEntry = (id) => { TRIPSYNC_ENTRY['tripsync-trip'] = id && id !== 'jpkr' ? '#trip=' + id : '#trip'; };
export const setNewTripHash = (h) => { TRIPSYNC_ENTRY['tripsync-new'] = h; };
export const isTripSyncScreen = (screen) => Object.hasOwn(TRIPSYNC_ENTRY, screen);

const SRC = 'tripsync-app/index.html?embed=1&v=261230141348';

export function renderTripSyncEmbed(screen, resume = false) {
  const hash = TRIPSYNC_ENTRY[screen] || '#trips';
  return `<iframe class="ts-embed" id="ts-embed" src="${SRC}${resume ? '&resume=1' : ''}${hash}" title="NETRA TripSync" allow="clipboard-write"></iframe>`;
}

/* Trip yang sedang berjalan. Satu trip → kartu biasa; lebih dari satu → carousel. */
const LIVE_TRIPS = [
  {
    title: 'Japan–Korea Trip', day: 1, next: 'Senso-ji · 14.00', place: 'Meet at Kaminarimon Gate', live: 3, checkin: 1,
    people: [['R', '#5233fd'], ['D', '#e8453c'], ['B', '#0ea672'], ['S', '#e8890c'], ['Y', '#6c47e8']],
    tone: '',
  },
  {
    title: 'Weekend Bali', day: 2, next: 'Sunset at Uluwatu · 17.30', place: 'Meet at Uluwatu Temple parking', live: 4, checkin: 2,
    people: [['A', '#e8890c'], ['N', '#6c47e8'], ['K', '#0ea672'], ['M', '#e8453c']],
    tone: 'is-teal',
  },
];

function liveTripCard(t, ICONS, single) {
  return `
    <button type="button" class="ts-home-widget ${t.tone} ${single ? '' : 'ts-live-slide'}" data-action="go" data-target="tripsync-trip">
      <div class="ts-home-widget-top">
        <span class="ts-live-pill"><i></i> LIVE TRIPSYNC · DAY ${t.day}</span>
        <span class="ts-avatar-stack">${t.people.slice(0, 4).map(([n, c]) => `<i style="background:${c}">${n}</i>`).join('')}</span>
      </div>
      <strong class="ts-home-widget-title">${t.title}</strong>
      <div class="ts-home-widget-next">
        <span style="display:grid;color:var(--brand-lime)">${ICONS.compass}</span>
        <div style="flex:1;min-width:0;text-align:left">
          <strong>Next: ${t.next}</strong>
          <small>${t.place} · ${t.live} Live, ${t.checkin} Check-in</small>
        </div>
        <span style="color:rgba(255,255,255,.7)">${ICONS.chevronRight}</span>
      </div>
    </button>`;
}

/* Kartu "Live TripSync" di Beranda → langsung ke trip yang berjalan */
export function renderHomeTripSyncWidget(ICONS) {
  if (LIVE_TRIPS.length < 2) return liveTripCard(LIVE_TRIPS[0], ICONS, true);
  return `
    <div class="ts-live-carousel" role="region" aria-roledescription="carousel" aria-label="Trips happening now">
      <div class="ts-live-track">${LIVE_TRIPS.map((t) => liveTripCard(t, ICONS, false)).join('')}</div>
      <div class="ts-live-dots" role="tablist" aria-label="Choose trip">
        ${LIVE_TRIPS.map((t, i) => `<button type="button" class="${i === 0 ? 'is-active' : ''}" data-live-dot="${i}" aria-label="${t.title}"></button>`).join('')}
      </div>
    </div>`;
}

/* Carousel: sinkron titik indikator, klik titik, dan drag dengan mouse (sentuh sudah native) */
(() => {
  const slideStep = (track) => {
    const a = track.children[0], b = track.children[1];
    return b ? b.offsetLeft - a.offsetLeft : track.clientWidth;
  };
  const sync = (track) => {
    const dots = track.parentElement.querySelectorAll('.ts-live-dots button');
    const idx = Math.max(0, Math.min(dots.length - 1, Math.round(track.scrollLeft / slideStep(track))));
    dots.forEach((d, k) => d.classList.toggle('is-active', k === idx));
  };
  document.addEventListener('scroll', (e) => {
    if (e.target instanceof Element && e.target.classList.contains('ts-live-track')) sync(e.target);
  }, true);
  document.addEventListener('click', (e) => {
    const dot = e.target instanceof Element ? e.target.closest('[data-live-dot]') : null;
    if (!dot) return;
    e.stopPropagation();
    const track = dot.closest('.ts-live-carousel').querySelector('.ts-live-track');
    track.scrollTo({ left: Number(dot.dataset.liveDot) * slideStep(track), behavior: 'smooth' });
  }, true);
  let drag = null;
  document.addEventListener('pointerdown', (e) => {
    const track = e.target instanceof Element ? e.target.closest('.ts-live-track') : null;
    if (!track || e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { track, x: e.clientX, left: track.scrollLeft, moved: false };
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    if (Math.abs(dx) > 5 && !drag.moved) { drag.moved = true; drag.track.style.scrollSnapType = 'none'; drag.track.classList.add('is-dragging'); }
    if (drag.moved) drag.track.scrollLeft = drag.left - dx;
  });
  window.addEventListener('pointerup', () => {
    if (!drag) return;
    const { track, moved } = drag;
    drag = null;
    if (!moved) return;
    const st = slideStep(track);
    track.scrollTo({ left: Math.round(track.scrollLeft / st) * st, behavior: 'smooth' });
    setTimeout(() => { track.style.scrollSnapType = ''; track.classList.remove('is-dragging'); }, 350);
  });
  // a drag must not count as a click on the card underneath
  document.addEventListener('click', (e) => {
    if (e.target instanceof Element && e.target.closest('.ts-live-track.is-dragging')) { e.stopPropagation(); e.preventDefault(); }
  }, true);
})();

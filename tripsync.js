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
};
export const isTripSyncScreen = (screen) => Object.hasOwn(TRIPSYNC_ENTRY, screen);

const SRC = 'tripsync-app/index.html?embed=1&v=14';

export function renderTripSyncEmbed(screen) {
  const hash = TRIPSYNC_ENTRY[screen] || '#trips';
  return `<iframe class="ts-embed" id="ts-embed" src="${SRC}${hash}" title="NETRA TripSync" allow="clipboard-write"></iframe>`;
}

/* Kartu "Live TripSync" di Beranda → langsung ke trip yang berjalan */
export function renderHomeTripSyncWidget(ICONS) {
  const people = [['R', '#0089d0'], ['D', '#e8453c'], ['B', '#0ea672'], ['S', '#e8890c'], ['Y', '#6c47e8']];
  return `
    <button type="button" class="ts-home-widget" data-action="go" data-target="tripsync-trip">
      <div class="ts-home-widget-top">
        <span class="ts-live-pill"><i></i> LIVE TRIPSYNC · HARI 1</span>
        <span class="ts-avatar-stack">${people.slice(0, 4).map(([n, c]) => `<i style="background:${c}">${n}</i>`).join('')}</span>
      </div>
      <strong class="ts-home-widget-title">Trip Jepang–Korea</strong>
      <div class="ts-home-widget-next">
        <span style="display:grid;color:var(--brand-lime)">${ICONS.compass}</span>
        <div style="flex:1;min-width:0;text-align:left">
          <strong>Berikutnya: Senso-ji · 14.00</strong>
          <small>Kumpul di Kaminarimon Gate · 3 Live, 1 Check-in</small>
        </div>
        <span style="color:rgba(255,255,255,.7)">${ICONS.chevronRight}</span>
      </div>
    </button>
  `;
}

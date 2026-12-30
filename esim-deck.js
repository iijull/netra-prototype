/* ================= eSIM deck di Home NETRA 2027: eSIM sendiri + eSIM yang dibelikan untuk orang lain (maks 3 kartu) =================
   Pembeli hanya melihat pemakaian (sisa kuota, masa aktif, status), tanpa lokasi atau aplikasi.
   Penerima diberi tahu dan bisa berhenti berbagi kapan saja. */
const GIFTS = [
  { id: 'rafi', labelColor: '#60b7eb', label: 'Cousin', pkg: 'Korea eSIM', bg: '#e0f2fe', countries: ['kr'], daysTotal: 10, used: 180, name: 'Rafi', title: 'Korea Trip', total: 5, left: 2.9, days: 6, until: '28 Dec 2026', cover: 'South Korea', order: 'NTR-47102', since: '12 Dec' },
  { id: 'sasa', labelColor: '#f472b6', label: 'Family', pkg: 'Taiwan eSIM', bg: '#fef3c7', countries: ['tw'], daysTotal: 15, used: 640, name: 'Sasa', title: 'Taiwan Trip', total: 20, left: 15.5, days: 11, until: '2 Jan 2027', cover: 'Taiwan', order: 'NTR-47955', since: '18 Dec' },
  { id: 'nadia', labelColor: '#fbbf24', label: 'Work', extra: true, pkg: 'Singapore eSIM', bg: '#dcfce7', countries: ['sg'], daysTotal: 7, used: 310, name: 'Nadia', title: 'Singapore Trip', total: 5, left: 0.8, days: 2, until: '24 Dec 2026', cover: 'Singapore', order: 'NTR-47310', since: '15 Dec' },
  { id: 'bima', labelColor: '#a4ea6b', label: 'College friend', extra: true, pkg: 'Malaysia eSIM', bg: '#fce7f3', countries: ['my'], daysTotal: 10, used: 220, name: 'Bima', title: 'Malaysia Trip', total: 10, left: 7.2, days: 8, until: '30 Dec 2026', cover: 'Malaysia', order: 'NTR-47620', since: '16 Dec' },
];
/* Badge label pembeli: warna pilihan sebagai titik dan latar tipis */
export const labelBadge = (label, color = '#a4ea6b') => (label
  ? `<span class="badge" style="background:${color}38;color:var(--text-ink);align-self:flex-start"><i style="width:8px;height:8px;border-radius:50%;background:${color};flex-shrink:0"></i>${String(label).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')}</span>`
  : '');
const giftPct = (g) => Math.round((g.left / g.total) * 100);
export const giftById = (id) => GIFTS.find((g) => g.id === id);

/* eSIM sendiri di depan, lalu hadiah. Maks 3 kartu; kalau aktif > 3, sisanya masuk tile "Lihat semua". n = jumlah eSIM aktif (demo). */
export function esimDeck(n = 3) {
  const core = GIFTS.filter((g) => !g.needsPaid && !g.extra);
  const extras = GIFTS.filter((g) => g.extra).slice(0, Math.max(0, n - 3));
  return pickDeck([...core, ...extras]);
}

/* Kartu yang mendesak (data tinggal <= 20{'p': 'ed'}tau masa aktif <= 3 hari) naik lebih dulu. */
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
    <div class="ed-more" role="group" aria-label="More eSIMs">
      <button type="button" class="ed-more-btn" data-action="${action}" aria-label="Lihat semua eSIM (${deck.total})">
        <span class="ed-more-ico">${ICONS.chevronRight}</span>
        <strong>Lihat semua</strong>
        <span class="ed-more-count">(${deck.total})</span>
        <span class="ed-more-chip">+${deck.hidden} lagi</span>
        ${deck.attention ? `<span class="ed-more-warn"><i></i>${deck.attention} hampir habis</span>` : ''}
      </button>
    </div>`;
}

/* Semua eSIM hadiah yang aktif, yang paling mendesak di atas. */
export function allGifts(n = 3) {
  const core = GIFTS.filter((g) => !g.needsPaid && !g.extra);
  const extras = GIFTS.filter((g) => g.extra).slice(0, Math.max(0, n - 3));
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
      <button type="button" class="btn btn--lime btn--sm btn--full" data-action="ed-gift-topup" data-gift="${g.id}">+ Top up</button>
    </div>`;
}

/* Model sama dengan kartu eSIM default (ring, Active, Top up), paket berbeda. */
export function renderGiftCard(g, ICONS, ring) {
  const pct = giftPct(g);
  return `
    <section class="active-esim-card esim-card-clickable ed-gift-card" aria-label="${g.name}’s ${g.title}, open details" role="button" tabindex="0" data-action="ed-gift-detail" data-gift="${g.id}">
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
      <div class="active-esim-actions ed-one">
        <button type="button" class="btn btn--lime btn--sm" data-action="ed-gift-topup" data-gift="${g.id}">${ICONS.plus} Top up</button>
      </div>
    </section>`;
}

export function esimCarousel(cards, deck, ICONS) {
  if (cards.length < 2) return cards[0];
  return `
    <div class="ed-car ed-car--esim" role="region" aria-roledescription="carousel" aria-label="Your eSIMs">
      <div class="ed-car-track">${cards.map((c, i) => `<div class="ed-slide" role="group" aria-label="eSIM ${i + 1} of ${cards.length}">${c}</div>`).join('')}${moreTile(deck, ICONS, 'ed', 'ed-see-all')}</div>
      <div class="ed-dots" role="tablist" aria-label="Choose eSIM">${cards.map((_, i) => `<button type="button" role="tab" class="ed-dot" aria-selected="${i === 0}" aria-label="eSIM ${i + 1}" data-action="ed-slide" data-i="${i}"></button>`).join('')}</div>
    </div>`;
}

/* Bentuk eSIM penuh untuk halaman usage yang sama dengan eSIM sendiri */
export function giftEsim(id) {
  const g = giftById(id);
  if (!g) return null;
  return {
    id: `gift-${g.id}`, gift: true, giftId: g.id, who: g.name, tag: g.label || '', tagColor: g.labelColor, topupAction: 'ed-gift-topup',
    name: g.pkg, label: `${g.name}’s ${g.title}`, labelBg: g.bg, countries: g.countries, primary: false, status: 'Active',
    quotaTotalGB: g.total, quotaLeftGB: g.left, usedTodayMB: g.used, daysTotal: g.daysTotal, daysLeft: g.days, until: g.until,
    cover: g.cover, giftOrder: g.order, giftSince: g.since,
  };
}

/* ================= eSIM deck di Home NETRA 2027: eSIM sendiri + eSIM yang dibelikan untuk orang lain (maks 3 kartu) =================
   Pembeli hanya melihat pemakaian (sisa kuota, masa aktif, status), tanpa lokasi atau aplikasi.
   Penerima diberi tahu dan bisa berhenti berbagi kapan saja. */
const GIFTS = [
  { id: 'rafi', pkg: 'Korea eSIM', bg: '#e0f2fe', countries: ['kr'], daysTotal: 10, used: 180, name: 'Rafi', title: 'Korea Trip', total: 5, left: 2.9, days: 6, until: '28 Dec 2026', cover: 'South Korea', order: 'NTR-47102', since: '12 Dec' },
  { id: 'sasa', pkg: 'Taiwan eSIM', bg: '#fef3c7', countries: ['tw'], daysTotal: 15, used: 640, name: 'Sasa', title: 'Taiwan Trip', total: 20, left: 15.5, days: 11, until: '2 Jan 2027', cover: 'Taiwan', order: 'NTR-47955', since: '18 Dec' },
];
const giftPct = (g) => Math.round((g.left / g.total) * 100);
export const giftById = (id) => GIFTS.find((g) => g.id === id);

/* eSIM sendiri di depan, lalu dua eSIM yang kamu belikan untuk orang lain. Total maksimal 3. */
export function esimDeck() {
  return { order: ['own', ...GIFTS.filter((g) => !g.needsPaid).slice(0, 2).map((g) => g.id)], hidden: 0 };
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
          <p style="font-size:14px;color:var(--text-secondary)">${g.left.toFixed(1)} GB left of ${g.total} GB</p>
          <p style="font-size:13px;color:var(--text-secondary);display:flex;align-items:center;gap:5px">${ICONS.clock} ${g.days} days left · until ${g.until}</p>
        </div>
      </div>
      <div class="active-esim-actions ed-one">
        <button type="button" class="btn btn--lime btn--sm" data-action="ed-gift-topup" data-gift="${g.id}">${ICONS.plus} Top up</button>
      </div>
    </section>`;
}

export function esimCarousel(cards, hidden) {
  if (cards.length < 2) return cards[0];
  return `
    <div class="ed-car ed-car--esim" role="region" aria-roledescription="carousel" aria-label="Your eSIMs">
      <div class="ed-car-track">${cards.map((c, i) => `<div class="ed-slide" role="group" aria-label="eSIM ${i + 1} of ${cards.length}">${c}</div>`).join('')}</div>
      <div class="ed-dots" role="tablist" aria-label="Choose eSIM">${cards.map((_, i) => `<button type="button" role="tab" class="ed-dot" aria-selected="${i === 0}" aria-label="eSIM ${i + 1}" data-action="ed-slide" data-i="${i}"></button>`).join('')}</div>
    </div>`;
}

/* Bentuk eSIM penuh untuk halaman usage yang sama dengan eSIM sendiri */
export function giftEsim(id) {
  const g = giftById(id);
  if (!g) return null;
  return {
    id: `gift-${g.id}`, gift: true, giftId: g.id, topupAction: 'ed-gift-topup',
    name: g.pkg, label: `${g.name}’s ${g.title}`, labelBg: g.bg, countries: g.countries, primary: false, status: 'Active',
    quotaTotalGB: g.total, quotaLeftGB: g.left, usedTodayMB: g.used, daysTotal: g.daysTotal, daysLeft: g.days, until: g.until,
    cover: g.cover, giftOrder: g.order, giftSince: g.since,
  };
}

// NETRA 2027 V2 — WEB DESKTOP STOREFRONT & DASHBOARD
import {
  FLAGS,
  POPULAR_DESTINATIONS,
  REGIONS,
  ALL_COUNTRIES,
  DESTINATIONS,
  TRAVEL_PLANS,
  INDONESIA_PLANS,
  PAYMENT_METHODS,
  VOUCHERS,
  INITIAL_ESIMS,
  INITIAL_NETRA_PROFILES,
  NETRA_CARD_FAQS,
  HOW_IT_WORKS_FAQS,
} from '../data.js';
import { ICONS } from '../icons.js';

const asset = (p) => (p && p.startsWith('./') ? `.${p}` : p || '');
const esc = (s) =>
  String(s ?? '').replace(
    /[&<>"']/g,
    (m) =>
      ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;',
      })[m],
  );

// ============================================================================
// STATE
// ============================================================================
const state = {
  page: 'home', // home | destinations | tripmix | indonesia | netra-card | promo | my-esim | checkout | payment | success | tripsync
  signedIn: true,
  user: {
    name: 'Raka Pratama',
    firstName: 'Raka',
    email: 'raka@email.com',
    initial: 'R',
  },
  currency: 'IDR',
  theme: document.documentElement.getAttribute('data-theme') || 'default',

  // Home Search
  homeQuery: '',

  // Destinations & Plans
  destSearch: '',
  selectedRegion: null, // null = World
  selectedCountries: ['jp'],
  filterDays: 0,
  filter5G: false,
  filterHotspot: false,
  sortBy: 'value',
  compareMode: false,
  compareIds: ['jp-tw-5g', 'asia-13-5g'],
  cb06Search: '',
  cb06PlanId: 'asia-13-5g',
  cb06FromCompare: false,

  // TripMix Split-Screen Builder (Full Web Revenue Engine!)
  tripmix: {
    countries: ['jp', 'sg', 'kr'],
    dataGB: 20,
    days: 14,
    search: '',
  },

  // eSIM Indonesia (WNI)
  wniShownOnce: false,
  idCarrier: 'All',
  selectedIdPlanId: 'id-tsel-3gb',
  selectedIdNumber: '0812 8877 8899',
  idNumFilter: 'easy',
  idNumSearch: '',

  // Promo Code & Voucher Redemption
  promo: {
    input: '',
    status: 'idle', // idle | applied | error
    errorMsg: '',
    tab: 'available',
    lastClaimed: null,
    available: [
      {
        id: 'v-nataru20',
        badge: 'DISCOUNT 20%',
        title: 'eSIM Japan – 20% off',
        terms: 'Max. IDR 50.000 · Min. purchase IDR 150.000',
        expiry: 'Until 05 Jan 2027',
        code: 'NATARU20',
      },
      {
        id: 'v-freeongkir',
        badge: 'FREE DELIVERY',
        title: 'NETRA Card – Free delivery',
        terms: 'Max. IDR 25.000 · All NETRA Card orders',
        expiry: 'Until 31 Dec 2026',
        code: 'FREEONGKIR',
      },
      {
        id: 'v-netra10',
        badge: 'DISCOUNT 10%',
        title: 'All Travel eSIM – 10% off',
        terms: 'Max. IDR 35.000 · Min. purchase IDR 100.000',
        expiry: 'Until 31 Jan 2027',
        code: 'NETRA10',
      },
    ],
    claimed: [
      {
        id: 'c-giftday',
        badge: 'REDEEMED',
        title: 'Holiday Gift – IDR 25.000 off',
        terms: 'Applied to Japan · Taiwan 10 GB order',
        expiry: 'Claimed 18 Dec 2026',
        code: 'GIFTDAY',
        isFreeEsim: false,
      },
      {
        id: 'c-tsel',
        badge: 'REDEEMED',
        title: 'eSIM Telkomsel Perdana 3GB, 30 Hr',
        terms: 'Printed brochure voucher · Free local data eSIM',
        expiry: 'Must activate before Oct 31, 2026',
        code: 'NETRA111',
        isFreeEsim: true,
        esimNumber: '081234567890',
        data: '3GB',
        validity: '30 Days',
        activateBefore: 'Oct 31, 2026',
      },
    ],
  },

  // Cart & Checkout
  cart: [],
  esims: INITIAL_ESIMS.map((x) => ({ ...x })),
  ncProfiles: INITIAL_NETRA_PROFILES.map((x) => ({ ...x })),
  activeEsimId: 'esim-jp-1',
  myEsimTab: 'for-me',
  checkoutMode: 'plan', // plan | tripmix | indonesia | netra-card | cart | topup
  selectedPlanId: 'jp-tw-5g',
  checkoutFor: 'me', // me | gift
  gift: {
    name: '',
    email: '',
    msg: '',
    when: 'now',
    date: '2026-12-24',
    time: '09:00',
  },
  paymentMethodId: 'qris',
  appliedVoucher: '',
  lastOrder: null,
  topupGB: 5,
};

// ============================================================================
// DOM REFS & MODAL / TOAST
// ============================================================================
const navEl = document.getElementById('d-nav');
const mainEl = document.getElementById('d-main');
const footerEl = document.getElementById('d-footer');
const modalEl = document.getElementById('d-modal');
const modalBody = document.getElementById('d-modal-body');
const toastRegion = document.getElementById('d-toast-region');
const srAnnouncer = document.getElementById('d-sr-announcer');

function openModal(html) {
  modalBody.innerHTML = html;
  if (!modalEl.open) modalEl.showModal();
  modalEl.scrollTop = 0;
}

function closeModal() {
  if (modalEl.open) modalEl.close();
}

let toastTimer = null;
function showToast(msg) {
  toastRegion.innerHTML = '';
  clearTimeout(toastTimer);
  const el = document.createElement('div');
  el.className = 'd-toast';
  el.setAttribute('popover', 'manual');
  el.innerHTML = `<span>${esc(msg)}</span><button type="button" style="color:rgba(255,255,255,.7);display:grid" aria-label="Dismiss">${ICONS.x}</button>`;
  toastRegion.appendChild(el);
  const dismiss = () => {
    clearTimeout(toastTimer);
    try {
      if (el.matches(':popover-open')) el.hidePopover();
    } catch {
      el.remove();
    }
  };
  el.querySelector('button')?.addEventListener('click', dismiss);
  try {
    el.showPopover();
  } catch {
    el.classList.add(':popover-open');
  }
  if (srAnnouncer) srAnnouncer.textContent = msg;
  toastTimer = setTimeout(dismiss, 3200);
}

async function copyText(text, label = 'Copied') {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;opacity:0';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    ta.remove();
  }
  showToast(`${label}: ${text}`);
}

// ============================================================================
// HELPERS
// ============================================================================
function formatPrice(idr) {
  if (state.currency === 'USD')
    return `USD ${(idr / 16000).toFixed(2).replace('.', ',')}`;
  return `IDR ${new Intl.NumberFormat('id-ID').format(Math.round(idr))}`;
}

function getCountry(id) {
  return ALL_COUNTRIES.find((c) => c.id === id) || ALL_COUNTRIES[0];
}

function renderFlags(codes) {
  return `<span class="flag-stack">${(codes || ['jp'])
    .slice(0, 3)
    .map((id) => `<img src="${asset(getCountry(id).flag)}" alt="${id}">`)
    .join('')}</span>`;
}

function renderDonutRing({
  pct,
  size = 72,
  thickness = 6,
  fillColor = '#0089d0',
  trackColor = '#e4ebf5',
}) {
  const clamped = Math.max(0, Math.min(100, pct));
  const half = size / 2;
  const r = half - thickness / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - clamped / 100);
  return `
    <svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
      <circle cx="${half}" cy="${half}" r="${r}" fill="none" stroke="${trackColor}" stroke-width="${thickness}"/>
      ${clamped > 0 ? `<circle cx="${half}" cy="${half}" r="${r}" fill="none" stroke="${fillColor}" stroke-width="${thickness}" stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" transform="rotate(-90 ${half} ${half})"/>` : ''}
    </svg>
  `;
}

function startingPrice(c) {
  return Math.max(
    39000,
    Math.round(((c.basePrice || 155000) * 0.55) / 5000) * 5000,
  );
}
function getPlansForSelection() {
  const c = getCountry(state.selectedCountries[0]);
  const base = c.basePrice || 155000;
  const region = ALL_COUNTRIES.filter((x) => x.region === c.region);
  return [
    ['5gb', 5, 7, startingPrice(c), '5G', 'Hemat'],
    ['4g', 10, 15, Math.max(45000, base - 20000), '4G'],
    ['5g', 10, 15, base, '5G'],
    ['20gb', 20, 30, Math.round((base * 1.55) / 5000) * 5000, '5G'],
    ['reg', 10, 30, base + 55000, '4G/5G'],
  ].map(([key, quotaGB, days, priceIDR, network, label]) => {
    const regional = key === 'reg';
    const coverage = regional ? region : [c];
    const title = regional
      ? c.region + ' · ' + region.length + ' negara'
      : c.idName + ' ' + (label || network);
    return {
      id: 'dyn-' + c.id + '-' + key,
      title,
      quotaGB,
      days,
      priceIDR,
      network,
      quotaLabel: quotaGB + ' GB',
      countries: coverage.map((x) => x.id),
      countryCount: coverage.length,
      regional,
      countryNames: regional ? c.region : c.idName,
      operators: regional ? 'Sesuai negara' : c.carrier,
      hotspot: true,
      topup: true,
      coverageList: coverage.map((x) => ({
        country: x.idName,
        flag: x.flag,
        net: x.carrier,
      })),
    };
  });
}

function getFilteredPlans() {
  const f = state.filters;
  const list = getPlansForSelection().filter(
    (p) =>
      (!+f.days || p.days >= +f.days) &&
      (!+f.gb || p.quotaGB >= +f.gb) &&
      (!+f.budget || p.priceIDR <= +f.budget) &&
      (!f.net || p.network.includes(f.net)) &&
      (!f.type || p.regional === (f.type === 'region')) &&
      (!f.hotspot || p.hotspot) &&
      (!f.topup || p.topup),
  );
  if (state.sortBy === 'value')
    list.sort((a, b) => a.priceIDR / a.quotaGB - b.priceIDR / b.quotaGB);
  if (state.sortBy === 'price-asc')
    list.sort((a, b) => a.priceIDR - b.priceIDR);
  else if (state.sortBy === 'price-desc')
    list.sort((a, b) => b.priceIDR - a.priceIDR);
  else if (state.sortBy === 'quota-desc')
    list.sort((a, b) => b.quotaGB - a.quotaGB);
  else if (state.sortBy === 'days-desc') list.sort((a, b) => b.days - a.days);
  return list;
}

function getPlan(id = state.selectedPlanId) {
  const all = [...getPlansForSelection(), ...TRAVEL_PLANS];
  return all.find((p) => p.id === id) || all[1] || TRAVEL_PLANS[1];
}

function getTripMixPrice() {
  const tm = state.tripmix;
  const n = Math.max(1, tm.countries.length);
  const raw = 65000 + n * 28000 + tm.dataGB * 5200 + tm.days * 2400;
  return Math.round(raw / 5000) * 5000;
}

function getCheckoutSummary() {
  if (state.checkoutMode === 'tripmix') {
    const names =
      state.tripmix.countries.map((id) => getCountry(id).idName).join(' · ') ||
      'Japan · Singapore';
    const sub = getTripMixPrice();
    return applyDiscount({
      title: `TripMix Custom (${state.tripmix.countries.length} negara)`,
      spec: `${names} · ${state.tripmix.dataGB} GB · ${state.tripmix.days} days`,
      subtotal: sub,
      countries: state.tripmix.countries,
    });
  }
  if (state.checkoutMode === 'indonesia') {
    const p =
      INDONESIA_PLANS.find((x) => x.id === state.selectedIdPlanId) ||
      INDONESIA_PLANS[0];
    return applyDiscount({
      title: `${p.carrier} Local eSIM (WNI)`,
      spec: `${p.quota} · ${p.days} hari · Number ${state.selectedIdNumber}`,
      subtotal: p.priceIDR,
      countries: ['id'],
    });
  }
  if (state.checkoutMode === 'netra-card') {
    return applyDiscount({
      title: 'Netra Card Physical Adapter',
      spec: 'Up to 5 eSIM profiles · JNE Regular shipping',
      subtotal: 350000,
      countries: ['id'],
    });
  }
  if (state.checkoutMode === 'topup') {
    const e =
      state.esims.find((x) => x.id === state.activeEsimId) || state.esims[0];
    const price = state.topupGB === 20 ? 225000 : 85000;
    return applyDiscount({
      title: `Top Up · ${e.name}`,
      spec: `+${state.topupGB} GB instant data · No reinstall`,
      subtotal: price,
      countries: e.countries || ['jp'],
    });
  }
  if (state.checkoutMode === 'cart') {
    const sel = state.cart.filter((i) => i.selected);
    const sub = sel.reduce((s, i) => s + i.priceIDR * i.qty, 0);
    return applyDiscount({
      title: `Keranjang (${sel.length} produk)`,
      spec: sel.map((i) => i.title + ' · ' + i.spec).join(', '),
      subtotal: sub,
      countries: sel.flatMap((i) => i.countries || []),
    });
  }
  const p = getPlan();
  return applyDiscount({
    title: p.title,
    spec: `${p.quotaLabel} · ${p.days} hari · ${p.network}`,
    subtotal: p.priceIDR,
    countries: p.countries,
  });
}

function applyDiscount(obj) {
  let discount = 0;
  const code = (state.appliedVoucher || '').toUpperCase();
  const travel = ['plan', 'tripmix'].includes(state.checkoutMode);
  const items =
    state.checkoutMode === 'cart'
      ? state.cart
      : travel
        ? [{ countries: obj.countries, priceIDR: obj.subtotal }]
        : [];
  const eligible = items
    .filter(
      (i) =>
        i.countries?.length &&
        (code !== 'NATARU20' || i.countries.includes('jp')),
    )
    .reduce((n, i) => n + i.priceIDR, 0);
  if (code === 'NETRA10' && eligible >= 100000)
    discount = Math.min(35000, Math.round(eligible * 0.1));
  else if (code === 'NATARU20' && eligible >= 150000)
    discount = Math.min(50000, Math.round(eligible * 0.2));
  else if (code === 'GIFTDAY' && state.checkoutFor === 'gift' && travel)
    discount = Math.min(25000, obj.subtotal);

  return { ...obj, discount, total: Math.max(0, obj.subtotal - discount) };
}

function goPage(page) {
  closeModal();
  if (page === 'checkout' && state.page !== 'payment') state.checkoutFor = 'me';
  state.page = page;
  render();
  window.scrollTo({ top: 0, behavior: 'instant' });
  if (page === 'indonesia' && !state.wniShownOnce) {
    state.wniShownOnce = true;
    setTimeout(() => {
      if (state.page === 'indonesia') openNamedModal('wni-notice');
    }, 180);
  }
}

// ============================================================================
// TOP NAVBAR & FOOTER
// ============================================================================
function renderNav() {
  const cartQty = state.cart.reduce((s, i) => s + i.qty, 0);
  const links = [
    { id: 'home', label: 'Beranda' },
    { id: 'browse', label: 'Destinasi' },
    { id: 'tripmix', label: 'TripMix', tag: 'NEW', tagCls: 'is-lime' },
    { id: 'indonesia', label: 'eSIM Indonesia' },
    { id: 'netra-card', label: 'Netra Card' },
    { id: 'promo', label: 'Promo' },
    { id: 'help', label: 'Bantuan' },
  ];

  navEl.innerHTML = `
    <div class="container d-nav-inner">
      <button type="button" class="d-brand" data-action="nav" data-page="home" aria-label="NETRA Home">
        <img src="../assets/netra-tab-logo.svg" alt="NETRA">
      </button>

      <nav class="d-nav-links" aria-label="Primary navigation">
        ${links
          .map(
            (l) => `
          <button type="button" class="d-nav-link ${state.page === l.id || (l.id === 'browse' && ['destinations', 'detail'].includes(state.page)) ? 'is-active' : ''}" data-action="nav" data-page="${l.id}">
            ${l.label}
            ${l.tag ? `<span class="d-nav-pill-tag ${l.tagCls}">${l.tag}</span>` : ''}
          </button>
        `,
          )
          .join('')}
      </nav>

      <div class="d-nav-actions">
        <button type="button" class="icon-pill-btn" data-action="toggle-currency" title="Switch currency">${state.currency}</button>
        <button type="button" class="icon-pill-btn" data-action="nav" data-page="checkout" data-mode="cart" aria-label="Cart">
          ${ICONS.bag} <span class="cart-count">${cartQty}</span>
        </button>
        <button type="button" class="btn btn--sm ${state.page === 'my-esim' ? 'btn--primary' : 'btn--navy'}" data-action="nav" data-page="my-esim">
          ${ICONS.sim} My eSIM
        </button>
      </div>
    </div>
  `;
}

function renderFooter() {
  footerEl.innerHTML = `
    <div class="container">
      <div class="d-footer-grid">
        <div>
          <img src="../assets/netra-tab-logo.svg" alt="NETRA" style="height:30px;margin-bottom:10px">
          <p style="font-size:13.5px;color:var(--text-secondary);line-height:1.55;max-width:300px">
            eSIM perjalanan, paket lintas negara TripMix, nomor Indonesia, dan adaptor Netra Card.
          </p>
        </div>
        <div>
          <h4>Produk</h4>
          <ul>
            <li><button type="button" data-action="nav" data-page="browse">Travel eSIM</button></li>
            <li><button type="button" data-action="nav" data-page="tripmix">TripMix Multi-Country Builder</button></li>
            <li><button type="button" data-action="nav" data-page="indonesia">eSIM Indonesia (WNI)</button></li>
            <li><button type="button" data-action="nav" data-page="netra-card">Netra Card Adapter</button></li>
          </ul>
        </div>
        <div>
          <h4>Akun dan promo</h4>
          <ul>
            <li><button type="button" data-action="nav" data-page="my-esim">My eSIM</button></li>
            <li><button type="button" data-action="nav" data-page="promo">Kode promo dan voucher</button></li>
            <li><button type="button" data-action="open-app-download">NETRA TripSync (Mobile App)</button></li>
          </ul>
        </div>
        <div>
          <h4>Unduh aplikasi NETRA</h4>
          <p style="font-size:12.5px;color:var(--text-secondary);margin-bottom:10px">Gunakan TripSync khusus di aplikasi iOS dan Android.</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="d-store-btn" data-action="open-app-download">App Store</button>
            <button type="button" class="d-store-btn" data-action="open-app-download">Google Play</button>
          </div>
        </div>
      </div>
      <div class="d-footer-bottom">
        <span>© 2027 NETRA · Travel eSIM &amp; Connectivity</span>
        <div style="display:flex;align-items:center;gap:12px">
          <img src="../assets/logo-qris.png" alt="QRIS" style="height:18px;object-fit:contain">
          <img src="../assets/logo-bca.png" alt="BCA" style="height:16px;object-fit:contain">
          <img src="../assets/logo-bri.png" alt="BRI" style="height:16px;object-fit:contain">
          <img src="../assets/logo-mandiri.png" alt="Mandiri" style="height:16px;object-fit:contain">
        </div>
      </div>
    </div>
  `;
}

// ============================================================================
// PAGE 1: HOME (DESKTOP SPLIT HERO + TRIPMIX + REGIONS + TRIPSYNC TEASER)
// ============================================================================
const popular = ['jp', 'kr', 'sg', 'th', 'cn', 'my', 'sa', 'au'];
const resetFilters = () =>
  Object.assign(state, {
    filters: {},
    sortBy: 'value',
    compareIds: [],
    destSearch: '',
    homeQuery: '',
  });
resetFilters();

function matches(query) {
  const q = query.toLowerCase().trim();
  return ALL_COUNTRIES.filter((c) =>
    [c.idName, c.name, c.region, c.id, c.id === 'sa' ? 'umroh' : ''].some((s) =>
      s.toLowerCase().includes(q),
    ),
  );
}
function flag(c) {
  return `<img class="country-icon" src="${asset(c.flag)}" alt="">`;
}
function destinations(list) {
  return `<div class="tiles">${list
    .map(
      (c) => `<button data-action="pick-home-country" data-id="${c.id}">
    ${flag(c)}<span><b>${esc(c.idName)}</b><small>Mulai ${formatPrice(startingPrice(c))}</small></span>›</button>`,
    )
    .join('')}</div>`;
}
function searchBox() {
  const hits = matches(state.homeQuery);
  return `<form class="find" id="travel-search">
    ${ICONS.search}<input autocomplete="off" id="d-home-search" aria-label="Cari destinasi" value="${esc(state.homeQuery)}" placeholder="Cari negara atau kawasan"><button class="btn btn--primary">Cari eSIM</button>
    ${
      state.homeQuery.trim()
        ? `<div class="hits">${
            hits
              .slice(0, 6)
              .map(
                (c) =>
                  `<button type="button" data-action="pick-home-country" data-id="${c.id}">${flag(c)} ${esc(c.idName)} <small>Mulai ${formatPrice(startingPrice(c))}</small></button>`,
              )
              .join('') || 'Destinasi belum tersedia. Coba nama lain.'
          }</div>`
        : ''
    }
  </form>`;
}
function help() {
  return `<div class="help">
    <details><summary>Apakah HP saya mendukung eSIM?</summary><p>Di pengaturan HP, cari “Tambah eSIM”. Cek juga apakah ada EID di informasi perangkat dan pastikan HP tidak terkunci ke operator tertentu. Kalau ragu, konfirmasi model dan varian negara ke produsen sebelum membeli.</p>
    <label>Hasil pengecekan <select data-device><option value="">Pilih hasil</option><option value="yes">Ada EID, menu eSIM, dan bebas operator</option><option value="no">Belum lengkap atau belum yakin</option></select></label><p role="status"></p></details>
    <details><summary>Bagaimana cara memasang eSIM?</summary><p>Hubungkan HP ke Wi-Fi. Di iPhone buka Pengaturan → Seluler → Tambah eSIM. Di Android cari “Tambah eSIM” di pengaturan SIM. Pindai QR instalasi dari layar komputer. Di tujuan, pilih eSIM untuk data dan ikuti petunjuk roaming paket.</p></details>
    <details><summary>Kapan masa aktif dimulai?</summary><p>Untuk paket Travel di katalog ini, masa aktif dihitung saat pertama terhubung ke jaringan tujuan. Pemasangan bisa dilakukan sebelum berangkat.</p></details>
    <details><summary>Bisa pakai WhatsApp dan menerima SMS?</summary><p>Paket Travel ini khusus data. WhatsApp tetap bisa memakai nomor lama. Untuk SMS dan panggilan biasa, pertahankan SIM utama dan cek biaya operator.</p></details>
    <details><summary>Instalasi gagal atau perlu pengembalian dana?</summary><p>Cek koneksi Wi-Fi dan daftar SIM sebelum mencoba lagi. Jangan hapus profil yang sudah terpasang. Siapkan nomor pesanan dan pesan kesalahan untuk tim bantuan NETRA. Ketentuan pengembalian dana belum tersedia di prototipe ini.</p></details></div>`;
}
function appPromo() {
  return `<div class="strip navy"><div><small>EKSKLUSIF DI APLIKASI NETRA</small><h2>Liburan bareng dengan TripSync</h2><p>Susun rencana perjalanan, pantau lokasi teman, dan bagikan kuota dari HP.</p></div><button class="btn btn--lime" data-action="open-app-download">Unduh aplikasi NETRA</button></div>`;
}
function renderHome() {
  const active =
    state.signedIn &&
    state.esims.find((x) => x.status === 'Active' && x.primary);
  return `<section class="sky"><div class="container"><div class="intro">
    <span class="kicker">TRAVEL eSIM &nbsp; / &nbsp; ${ALL_COUNTRIES.length} NEGARA</span>
    <h1>Mau ke mana <em>kali ini?</em></h1>
    <p>Pilih paket internet untuk perjalananmu. Beli di sini, pasang lewat QR di HP.</p>
    ${searchBox()}
    <div class="quick">Populer ${popular
      .slice(0, 4)
      .map(
        (id) =>
          `<button data-action="pick-home-country" data-id="${id}">${getCountry(id).idName}</button>`,
      )
      .join('')}</div>
  </div></div></section>
  <div class="container shop">
    <div class="perks"><span>✓ &nbsp;QR setelah pembayaran</span><span>✓ &nbsp;Bayar dengan QRIS atau bank lokal</span><button class="link-btn" data-action="device">Cek kompatibilitas HP →</button></div>
    <div class="row"><h2>Destinasi populer</h2><button class="link-btn" data-action="browse">Semua destinasi →</button></div>
    ${destinations(popular.map(getCountry))}
    ${active ? `<div class="account">${renderDonutRing({ pct: Math.round((active.quotaLeftGB / active.quotaTotalGB) * 100), size: 42, thickness: 4 })}<b>${esc(active.label)}</b> Sisa ${active.quotaLeftGB} GB · ${active.daysLeft} hari <button class="link-btn" data-action="open-topup-modal" data-esim-id="${active.id}">Isi ulang</button><button data-action="nav" data-page="my-esim">My eSIM →</button></div>` : ''}
    <h2>Jelajahi kawasan</h2><div class="areas">${REGIONS.slice(1)
      .map(
        (r) =>
          `<button data-action="browse" data-region="${r.name}"><img alt="" width="32" src="${asset(r.icon)}">${r.name}</button>`,
      )
      .join('')}</div>
    <div class="strip mix"><div><small>TRIPMIX</small><h2>Banyak negara, satu eSIM.</h2><p>Tentukan sendiri negara, kuota, dan durasinya.</p><button class="btn btn--primary" data-action="nav" data-page="tripmix">Rakit paket sendiri →</button></div><img width="175" alt="" src="../assets/tripmix-card-1.png"></div>
    <div class="row"><h2>Promo perjalanan</h2><button class="link-btn" data-action="nav" data-page="promo">Semua promo →</button></div>
    <div class="d-grid-2">${[
      ['NETRA10', 'Travel 10% · min. Rp100.000'],
      ['NATARU20', 'Jepang 20% · min. Rp150.000'],
    ]
      .map(
        ([code, text]) =>
          `<button class="card row deal" data-action="deal" data-code="${code}"><b>${text}</b><span>${code} · Gunakan →</span></button>`,
      )
      .join('')}</div>
    <h2>Cara menggunakan NETRA</h2><div class="steps">${['Pilih paket sesuai durasi perjalanan', 'Bayar di web tanpa unduh aplikasi', 'Pindai QR instalasi dengan HP'].map((t, i) => `<b><span>0${i + 1}</span> ${t}</b>`).join('')}</div>
    <div class="row"><h2>Bantuan eSIM</h2><button class="link-btn" data-action="device">Cek HP →</button></div>${help()}${appPromo()}
  </div>`;
}
function renderBrowse() {
  const list = matches(state.destSearch).filter(
    (c) => !state.selectedRegion || c.region === state.selectedRegion,
  );
  return `<div class="container shop"><h2>Cari destinasi</h2><input class="input-box" id="d-dest-search" aria-label="Nama negara" placeholder="Cari negara" value="${esc(state.destSearch)}">
  <div class="quick">${['', ...REGIONS.slice(1).map((r) => r.name)].map((r) => `<button aria-pressed="${r === (state.selectedRegion || '')}" data-action="set-dest-region" data-region="${r}">${r || 'Semua'}</button>`).join('')}</div>
  ${list.length ? destinations(list) : 'Negara tidak ditemukan. Coba pilih Semua.'}</div>`;
}
function filterField(key, title, options) {
  return `<label>${title}<select data-filter="${key}">${Object.entries(options)
    .map(
      ([val, name]) =>
        `<option value="${val}" ${(state.filters[key] || '0') === val ? 'selected' : ''}>${name}</option>`,
    )
    .join('')}</select></label>`;
}
function renderDestinations() {
  const c = getCountry(state.selectedCountries[0]);
  const plans = getFilteredPlans();
  const all = getPlansForSelection();
  const unit = Math.min(...all.map((p) => p.priceIDR / p.quotaGB));
  const ids = state.compareIds;
  return `<div class="container shop">
  <div class="row"><h2>${flag(c)} eSIM ${esc(c.idName)}</h2><button class="link-btn" data-action="browse">Ubah destinasi →</button></div>
  <div class="catalog"><aside class="card filters d-sticky-col">
    <div class="row"><b>Filter paket</b><button class="link-btn" data-action="clear">Reset</button></div>
    ${filterField('type', 'Jenis paket', { 0: 'Semua paket', local: 'Lokal', region: 'Regional' })}
    ${filterField('days', 'Lama perjalanan', { 0: 'Semua durasi', 7: '7 hari atau lebih', 15: '15 hari atau lebih', 30: '30 hari atau lebih' })}
    ${filterField('gb', 'Kuota minimum', { 0: 'Semua kuota', 5: '5 GB', 10: '10 GB', 20: '20 GB' })}
    ${filterField('budget', 'Harga maksimal', { 0: 'Semua harga', ...Object.fromEntries([100000, 150000, 200000, 300000].map((n) => [n, formatPrice(n)])) })}
    ${filterField('net', 'Jaringan', { 0: 'Semua jaringan', '4G': '4G', '5G': '5G' })}
    ${['hotspot', 'topup'].map((k) => `<label><input type="checkbox" data-filter="${k}" ${state.filters[k] ? 'checked' : ''}> ${k === 'hotspot' ? 'Bisa hotspot' : 'Bisa isi ulang'}</label>`).join('')}
    <button data-action="nav" data-page="tripmix" class="link-btn">Beberapa negara? Coba TripMix →</button>
  </aside>
  <div><div class="row toolbar"><b>${plans.length} paket</b>
  <button class="btn btn--sm btn--primary" data-action="open-compare-modal" ${ids.length !== 2 ? 'disabled' : ''}>Bandingkan (${ids.length}/2)</button>
  <select aria-label="Urutkan paket" id="d-plan-sort">${Object.entries({
    value: 'Termurah per GB',
    'price-asc': 'Harga terendah',
    'price-desc': 'Harga tertinggi',
    'quota-desc': 'Kuota terbesar',
    'days-desc': 'Durasi terlama',
  })
    .map(
      ([k, v]) =>
        `<option value="${k}" ${state.sortBy === k ? 'selected' : ''}>${v}</option>`,
    )
    .join('')}</select></div>
  <div class="offers">${
    plans
      .map(
        (p) => `<article class="card offer">
    <div class="row"><b>${esc(p.title)}</b>${p.priceIDR / p.quotaGB === unit ? '<small>Termurah/GB</small>' : p.priceIDR === startingPrice(c) ? '<small>Harga terendah</small>' : ''}</div>
    <h3>${p.quotaLabel} <span>· ${p.days} hari</span></h3>
    <p>${p.network} · ${esc(p.operators)}</p><p>✓ Hotspot &nbsp; ✓ Isi ulang</p>
    <strong>${formatPrice(p.priceIDR)}</strong><p>${formatPrice(p.priceIDR / p.quotaGB)}/GB · Aktif saat tiba</p>
    <div class="row"><button data-action="toggle-compare-id" aria-pressed="${ids.includes(p.id)}" data-plan-id="${p.id}">${ids.includes(p.id) ? '☑' : '☐'} Bandingkan</button><button class="btn btn--primary btn--sm" data-action="open-plan-modal" data-plan-id="${p.id}">Lihat paket →</button></div></article>`,
      )
      .join('') ||
    '<div class="card">Belum ada paket yang cocok. <button data-action="clear" class="link-btn">Reset filter</button></div>'
  }</div></div></div></div>`;
}
function renderDetail() {
  const p = getPlan();
  return `<div class="container shop"><button class="link-btn" data-action="nav" data-page="destinations">← Kembali ke paket</button>
    <div class="detail"><div><h2>${renderFlags(p.countries)} ${esc(p.title)}</h2>
    <div class="card"><h3>${p.quotaLabel} · ${p.days} hari · ${p.network}</h3>
    <p>Internet khusus data dengan hotspot dan isi ulang. Masa aktif dimulai saat pertama terhubung ke jaringan tujuan.</p>
    <details open><summary>Cakupan dan operator (${p.countryCount} negara)</summary><div class="coverage">${p.coverageList.map((x) => `<p><b>${esc(x.country)}</b> · ${esc(x.net)}</p>`).join('')}</div></details></div>
    <h2>Panduan dan bantuan</h2>${help()}</div>
    <aside class="card d-sticky-col"><b>${esc(p.title)} · ${p.quotaLabel} · ${p.days} hari</b><h2>${formatPrice(p.priceIDR)}</h2>
    <p>${formatPrice(p.priceIDR / p.quotaGB)}/GB</p><p>QR instalasi tampil setelah bayar. Tidak perlu unduh aplikasi NETRA.</p>
    <button data-action="device" class="link-btn">Cek kompatibilitas HP →</button>
    <button class="btn btn--primary btn--full" data-action="buy-plan-now" data-plan-id="${p.id}">Beli sekarang</button>
    <button class="btn btn--soft btn--full" data-action="add-plan-cart" data-plan-id="${p.id}">+ Keranjang</button></aside></div></div>`;
}

function renderTripMix() {
  const tm = state.tripmix;
  const price = getTripMixPrice();
  const q = tm.search.trim().toLowerCase();
  const pool = q
    ? ALL_COUNTRIES.filter((c) =>
        `${c.idName} ${c.name} ${c.region}`.toLowerCase().includes(q),
      ).slice(0, 12)
    : POPULAR_DESTINATIONS.concat(
        ALL_COUNTRIES.filter((c) =>
          ['sg', 'my', 'tw', 'fr', 'it', 'us'].includes(c.id),
        ),
      )
        .filter((v, i, a) => a.findIndex((x) => x.id === v.id) === i)
        .slice(0, 12);
  const dataPct = Math.round(((tm.dataGB - 3) / (50 - 3)) * 100);
  const daysPct = Math.round(((tm.days - 1) / (30 - 1)) * 100);

  return `
    <section class="d-section">
      <div class="container">
        <div class="section-head">
          <div>
            <span class="badge badge--lime" style="margin-bottom:6px">✦ TRIPMIX BUILDER</span>
            <h2>Rakit paket lintas negara</h2>
            <p>Pilih negara, kuota, dan durasi perjalanan untuk satu eSIM 5G.</p>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="pill-btn" data-action="tm-preset" data-ids="jp,kr,tw">Jepang + Korea + Taiwan</button>
            <button type="button" class="pill-btn" data-action="tm-preset" data-ids="fr,it,ch,de">4 negara Eropa</button>
            <button type="button" class="pill-btn" data-action="tm-preset" data-ids="sa,ae,tr">Umroh + Dubai + Turki</button>
          </div>
        </div>

        <div class="d-grid-tripmix">
          <!-- Left Configurator -->
          <div style="display:flex;flex-direction:column;gap:20px">
            <!-- Step 1: Countries -->
            <div class="card" style="display:flex;flex-direction:column;gap:14px">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="badge badge--lime">1</span>
                  <strong style="font-size:17px;font-weight:900">Mau ke mana?</strong>
                </div>
                <small style="font-size:13px;font-weight:800;color:var(--brand-primary-strong)">${tm.countries.length} negara dipilih</small>
              </div>

              <div style="display:flex;flex-wrap:wrap;gap:8px">
                ${tm.countries
                  .map((id) => {
                    const c = getCountry(id);
                    return `
                    <span class="chip" style="background:var(--brand-primary-soft);color:var(--brand-primary-strong);padding:6px 12px">
                      <img src="${asset(c.flag)}" alt="" width="18" height="18" style="border-radius:50%">
                      ${esc(c.idName)}
                      <button type="button" style="display:grid" data-action="tm-toggle" data-id="${id}">${ICONS.x}</button>
                    </span>
                  `;
                  })
                  .join('')}
              </div>

              <div style="position:relative">
                <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--text-tertiary);display:grid;pointer-events:none">${ICONS.search}</span>
                <input id="d-tm-search" type="search" class="input-box" style="padding-left:42px" placeholder="Cari dan tambah negara..." value="${esc(tm.search)}" autocomplete="off">
              </div>

              <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">
                ${pool
                  .map((c) => {
                    const on = tm.countries.includes(c.id);
                    return `
                    <button type="button" style="padding:10px 12px;border-radius:14px;border:1.5px solid ${on ? 'var(--brand-primary-strong)' : 'var(--surface-border)'};background:${on ? 'var(--brand-primary-soft)' : 'var(--surface-card)'};display:flex;align-items:center;gap:8px;text-align:left" data-action="tm-toggle" data-id="${c.id}">
                      <img src="${asset(c.flag)}" alt="" width="22" height="22" style="border-radius:50%">
                      <span style="flex:1;font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(c.idName)}</span>
                      ${on ? `<span style="color:var(--brand-primary-strong);display:grid">${ICONS.check}</span>` : ''}
                    </button>
                  `;
                  })
                  .join('')}
              </div>
            </div>

            <!-- Step 2: Data -->
            <div class="card" style="display:flex;flex-direction:column;gap:14px">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="badge badge--lime">2</span>
                  <strong style="font-size:17px;font-weight:900">Berapa kuota yang kamu butuhkan?</strong>
                </div>
                <strong id="d-tm-data-val" style="font-size:24px;font-weight:900;color:var(--brand-primary-strong)">${tm.dataGB} GB</strong>
              </div>
              <input id="d-tm-data-slider" class="d-slider" type="range" min="3" max="50" value="${tm.dataGB}" style="--pct:${dataPct}%">
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${[3, 5, 10, 20, 30, 50]
                  .map(
                    (v) => `
                  <button type="button" class="pill-btn ${tm.dataGB === v ? 'is-active' : ''}" data-action="tm-set-gb" data-val="${v}">${v} GB</button>
                `,
                  )
                  .join('')}
              </div>
              <small style="font-size:13px;color:var(--text-secondary)">Sekitar <strong>${(tm.dataGB / Math.max(1, tm.days)).toFixed(1)} GB/hari</strong> selama ${tm.days} days — great for maps, social media &amp; video calls.</small>
            </div>

            <!-- Step 3: Days -->
            <div class="card" style="display:flex;flex-direction:column;gap:14px">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <div style="display:flex;align-items:center;gap:10px">
                  <span class="badge badge--lime">3</span>
                  <strong style="font-size:17px;font-weight:900">Berapa lama perjalananmu?</strong>
                </div>
                <strong id="d-tm-days-val" style="font-size:24px;font-weight:900;color:var(--brand-primary-strong)">${tm.days} hari</strong>
              </div>
              <input id="d-tm-days-slider" class="d-slider" type="range" min="1" max="30" value="${tm.days}" style="--pct:${daysPct}%">
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${[3, 7, 14, 21, 30]
                  .map(
                    (v) => `
                  <button type="button" class="pill-btn ${tm.days === v ? 'is-active' : ''}" data-action="tm-set-days" data-val="${v}">${v} hari</button>
                `,
                  )
                  .join('')}
              </div>
              <small style="font-size:13px;color:var(--text-secondary)">Masa aktif dimulai saat pertama tersambung di negara tujuan.</small>
            </div>
          </div>

          <!-- Right Sticky Live Preview Card -->
          <aside class="d-sticky-col" style="display:flex;flex-direction:column;gap:16px">
            <div style="background:var(--hero-gradient);color:#fff;border-radius:26px;padding:24px;box-shadow:var(--shadow-lg);display:flex;flex-direction:column;gap:16px">
              <div style="display:flex;align-items:center;justify-content:space-between">
                <span class="badge badge--lime">PAKET TRIPMIX</span>
                <div class="d-tripmix-art" style="transform:scale(.7);margin:-14px -10px -14px 0">
                  <img src="../assets/tripmix-card-1.png" alt="">
                  <img src="../assets/tripmix-card-2.png" alt="">
                </div>
              </div>

              <div>
                <div style="margin-bottom:8px">${renderFlags(tm.countries)}</div>
                <strong style="display:block;font-size:20px;font-weight:900">
                  ${tm.countries.length ? tm.countries.map((id) => getCountry(id).idName).join(' · ') : 'Pilih negara'}
                </strong>
                <div style="display:flex;align-items:baseline;gap:10px;margin-top:8px">
                  <strong style="font-size:34px;font-weight:900">${tm.dataGB} GB</strong>
                  <span style="font-size:16px;opacity:.9">selama ${tm.days} hari</span>
                </div>
              </div>

              <div style="background:rgba(255,255,255,.12);border-radius:16px;padding:14px;display:flex;flex-direction:column;gap:7px;font-size:13px">
                <div style="display:flex;justify-content:space-between"><span style="opacity:.85">Profil eSIM</span><strong>1 eSIM untuk ${tm.countries.length} negara</strong></div>
                <div style="display:flex;justify-content:space-between"><span style="opacity:.85">Jaringan dan hotspot</span><strong>5G · Bisa hotspot</strong></div>
                <div style="display:flex;justify-content:space-between"><span style="opacity:.85">Pengiriman</span><strong>QR langsung di layar</strong></div>
              </div>

              <div style="display:flex;align-items:baseline;justify-content:space-between;padding-top:6px;border-top:1px solid rgba(255,255,255,.2)">
                <span style="font-size:14px;opacity:.88">Perkiraan total</span>
                <strong style="font-size:28px;font-weight:900;color:var(--brand-lime)">${formatPrice(price)}</strong>
              </div>

              <div style="display:flex;flex-direction:column;gap:8px">
                <button type="button" class="btn btn--lime btn--full" ${tm.countries.length ? '' : 'disabled'} data-action="buy-tripmix">Beli TripMix</button>
                <button type="button" class="btn btn--secondary btn--full" style="background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.25)" ${tm.countries.length ? '' : 'disabled'} data-action="add-tripmix-cart">Tambah ke keranjang</button>
              </div>
            </div>

            <button type="button" class="card card--interactive" style="padding:16px;display:flex;align-items:center;gap:12px;text-align:left" data-action="open-app-download">
              <span style="width:40px;height:40px;border-radius:12px;background:#0a1a3c;color:var(--brand-lime);display:grid;place-items:center;flex-shrink:0">${ICONS.compass}</span>
              <div style="flex:1">
                <strong style="display:block;font-size:13.5px;font-weight:800">TripSync hanya di aplikasi NETRA</strong>
                <small style="font-size:12px;color:var(--text-secondary)">Beli TripMix di sini, susun rencana perjalanan bersama teman di aplikasi.</small>
              </div>
            </button>
          </aside>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// PAGE 4: eSIM INDONESIA (WNI + CARRIER + NUMBER PICKER)
// ============================================================================
function renderIndonesia() {
  const carriers = ['All', 'Telkomsel', 'XL', 'IM3', 'Axis'];
  const plans =
    state.idCarrier === 'All'
      ? INDONESIA_PLANS
      : INDONESIA_PLANS.filter((p) => p.carrier === state.idCarrier);
  const numbers = [
    '0812 8877 8899',
    '0812 8800 1188',
    '0812 3456 7890',
    '0812 9090 8888',
    '0813 2244 6688',
    '0813 7788 5500',
    '0812 6611 2288',
    '0812 4545 9090',
  ].filter((n) => {
    if (state.idNumFilter === 'ends88' && !n.endsWith('88')) return false;
    if (
      state.idNumSearch.trim() &&
      !n.replace(/\s+/g, '').includes(state.idNumSearch.replace(/\s+/g, ''))
    )
      return false;
    return true;
  });

  return `
    <section class="d-section">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>eSIM Indonesia (Nomor Lokal WNI)</h2>
            <p>Your own +62 Indonesian number with Calls, SMS, and 5G Data — ready in minutes.</p>
          </div>
          <button type="button" class="btn btn--soft btn--sm" data-action="open-wni-modal">${ICONS.idCard} WNI Regulation Info (NIK + KK)</button>
        </div>

        <div class="d-grid-checkout">
          <div style="display:flex;flex-direction:column;gap:18px">
            <div style="display:flex;gap:8px;flex-wrap:wrap">
              ${carriers
                .map(
                  (c) => `
                <button type="button" class="pill-btn ${state.idCarrier === c ? 'is-active' : ''}" data-action="set-id-carrier" data-carrier="${c}">${c}</button>
              `,
                )
                .join('')}
            </div>

            <div class="d-grid-2">
              ${plans
                .map((p) => {
                  const on = state.selectedIdPlanId === p.id;
                  return `
                  <button type="button" class="d-plan-card ${on ? 'is-selected' : ''}" style="text-align:left" data-action="pick-id-plan" data-id="${p.id}">
                    <div style="display:flex;align-items:center;gap:10px">
                      <img src="${asset(p.logo)}" alt="${p.carrier}" width="32" height="32" style="object-fit:contain">
                      <strong style="flex:1;font-size:15px">${p.carrier} · ${p.name}</strong>
                      <span class="compare-radio ${on ? 'is-checked' : ''}">${ICONS.check}</span>
                    </div>
                    <div style="display:flex;align-items:baseline;justify-content:space-between">
                      <div><strong style="font-size:26px;font-weight:900">${p.quota}</strong> <span style="color:var(--text-secondary)">${p.days} hari</span></div>
                      <strong style="font-size:19px;color:var(--brand-primary-strong)">${formatPrice(p.priceIDR)}</strong>
                    </div>
                    <div style="display:flex;gap:6px;flex-wrap:wrap">
                      <span class="chip">${ICONS.signal} 4G/5G</span>
                      <span class="chip">${ICONS.call} Calls</span>
                      <span class="chip">${ICONS.sms} SMS</span>
                    </div>
                  </button>
                `;
                })
                .join('')}
            </div>
          </div>

          <!-- Right Sticky Phone Number Picker -->
          <aside class="card d-sticky-col" style="display:flex;flex-direction:column;gap:14px">
            <div style="display:flex;align-items:center;justify-content:space-between">
              <strong style="font-size:18px;font-weight:900">Pilih nomor +62</strong>
              <span class="badge badge--warn">Held 09:42</span>
            </div>

            <input id="d-id-num-search" type="search" class="input-box" style="height:40px" placeholder="Search lucky digits (e.g. 88)..." value="${esc(state.idNumSearch)}">

            <div style="display:flex;gap:6px;flex-wrap:wrap">
              <button type="button" class="pill-btn ${state.idNumFilter === 'easy' ? 'is-active' : ''}" style="height:30px;font-size:12px" data-action="set-id-num-filter" data-val="easy">Mudah diingat</button>
              <button type="button" class="pill-btn ${state.idNumFilter === 'ends88' ? 'is-active' : ''}" style="height:30px;font-size:12px" data-action="set-id-num-filter" data-val="ends88">Akhiran 88</button>
            </div>

            <div class="d-grid-2" style="gap:8px">
              ${numbers
                .map(
                  (n) => `
                <button type="button" style="padding:11px 8px;border-radius:12px;border:1.5px solid ${state.selectedIdNumber === n ? 'var(--brand-primary-strong)' : 'var(--surface-border)'};background:${state.selectedIdNumber === n ? 'var(--brand-primary-soft)' : 'var(--surface-card)'};font-size:13px;font-weight:800" data-action="pick-id-num" data-num="${n}">
                  ${n}
                </button>
              `,
                )
                .join('')}
            </div>

            <div style="background:var(--brand-lime-soft);border-radius:14px;padding:12px;font-size:12.5px">
              <strong>Pilihan:</strong> ${state.selectedIdNumber}<br>
              <span style="color:var(--text-secondary)">Perlu registrasi NIK dan KK setelah pemasangan.</span>
            </div>

            <button type="button" class="btn btn--primary btn--full" data-action="buy-indonesia">Lanjut ke pembayaran</button>
          </aside>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// PAGE 5: NETRA CARD (PRODUCT STOREFRONT)
// ============================================================================
function renderNetraCard() {
  return `
    <section class="d-section">
      <div class="container" style="display:flex;flex-direction:column;gap:32px">
        <div class="d-split-hero">
          <div class="card" style="background:linear-gradient(155deg,#e8f6ff 0%,#eefbe2 100%);padding:36px;text-align:center;position:relative">
            <span class="badge badge--ink" style="position:absolute;top:20px;left:20px">Physical SIM Adapter</span>
            <img src="../assets/netra-card-hero.png" alt="Netra Card Adapter" style="max-height:280px;margin:0 auto;object-fit:contain">
          </div>

          <div style="display:flex;flex-direction:column;gap:14px">
            <span class="badge badge--lime" style="align-self:flex-start">SAVE 10% · FREE DELIVERY WITH FREEONGKIR</span>
            <h1 style="font-size:38px;font-weight:900;letter-spacing:-0.02em">Netra Card</h1>
            <p style="font-size:16px;color:var(--text-secondary);line-height:1.55">
              Use NETRA travel &amp; local eSIMs on Android phones, tablets, or MiFi routers without built-in eSIM hardware. Store and switch up to 5 eSIM profiles offline.
            </p>
            <div style="display:flex;align-items:baseline;gap:12px">
              <strong style="font-size:32px;font-weight:900;color:var(--brand-primary-strong)">${formatPrice(350000)}</strong>
              <span style="text-decoration:line-through;color:var(--text-tertiary);font-size:16px">${formatPrice(390000)}</span>
            </div>

            <div style="background:var(--status-warn-soft);border-radius:16px;padding:14px 16px;display:flex;align-items:center;gap:12px">
              <span style="color:var(--status-warn)">${ICONS.phone}</span>
              <div style="font-size:13.5px">
                <strong style="display:block;color:var(--text-ink)">Android Only (SIM Slot Required)</strong>
                <span style="color:var(--text-secondary)">Write &amp; switch profiles via the NETRA Android App. Not needed for eSIM-ready iPhones.</span>
              </div>
            </div>

            <div style="display:flex;gap:12px;margin-top:6px">
              <button type="button" class="btn btn--primary" style="flex:1" data-action="buy-netra-card">Beli Netra Card</button>
              <button type="button" class="btn btn--secondary" data-action="add-nc-cart">Tambah ke keranjang</button>
            </div>
          </div>
        </div>

        <div class="d-grid-3">
          <div class="card"><span class="badge badge--blue" style="margin-bottom:10px">${ICONS.sim}</span><h3 style="font-size:17px;font-weight:900;margin-bottom:4px">eSIM on any Android SIM phone</h3><p style="font-size:13.5px;color:var(--text-secondary)">Insert into SIM 1 or SIM 2 slot — works on Xiaomi, Samsung, Oppo, Vivo, Realme &amp; MiFi.</p></div>
          <div class="card"><span class="badge badge--lime" style="margin-bottom:10px">${ICONS.layers}</span><h3 style="font-size:17px;font-weight:900;margin-bottom:4px">Up to 5 eSIM profiles</h3><p style="font-size:13.5px;color:var(--text-secondary)">Keep Japan, Singapore, Europe, and local Telkomsel ready on one reusable chip.</p></div>
          <div class="card"><span class="badge badge--success" style="margin-bottom:10px">${ICONS.wifi}</span><h3 style="font-size:17px;font-weight:900;margin-bottom:4px">Switch offline in 30s</h3><p style="font-size:13.5px;color:var(--text-secondary)">No airport Wi-Fi needed when landing — switch active profile directly from the NETRA App.</p></div>
        </div>

        <div class="card">
          <h3 style="font-size:20px;font-weight:900;margin-bottom:8px">Pertanyaan umum</h3>
          ${NETRA_CARD_FAQS.map((f) => `<details class="d-acc"><summary>${esc(f.q)} ${ICONS.chevronDown}</summary><p>${esc(f.a)}</p></details>`).join('')}
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// PAGE 6: PROMO CODE & VOUCHER REDEMPTION (DESKTOP REDESIGN)
// ============================================================================
function renderPromo() {
  const pr = state.promo;
  const list = pr.tab === 'available' ? pr.available : pr.claimed;

  return `
    <section class="d-section">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>Kode promo dan voucher</h2>
            <p>Redeem printed brochure codes (e.g. free Telkomsel eSIM) or copy discount vouchers for checkout.</p>
          </div>
        </div>

        <div class="d-grid-sidebar" style="grid-template-columns:390px minmax(0,1fr)">
          <!-- Left Sticky Redeem Card -->
          <form id="d-promo-form" class="card d-sticky-col" style="display:flex;flex-direction:column;gap:14px" novalidate>
            <div>
              <h3 style="font-size:20px;font-weight:900">Punya kode promo?</h3>
              <p style="font-size:13.5px;color:var(--text-secondary);margin-top:2px">Enter your code manually from your printed voucher.</p>
            </div>

            <div style="display:flex;gap:8px">
              <input id="d-promo-input" type="text" class="input-box ${pr.status === 'error' ? 'is-error' : ''}" placeholder="Enter promo code" value="${esc(pr.input)}" autocomplete="off">
              <button type="submit" class="btn ${pr.status === 'applied' ? 'btn--secondary' : 'btn--primary'}" ${pr.status === 'applied' ? 'disabled' : ''}>
                ${pr.status === 'applied' ? 'Applied' : 'Apply'}
              </button>
            </div>

            ${pr.status === 'error' ? `<div style="color:var(--status-danger);font-size:13px;font-weight:800">${esc(pr.errorMsg)}</div>` : ''}

            <small style="font-size:12.5px;color:var(--text-tertiary)">Find promo codes on our brochures, flyers, and partner materials.</small>

            <div style="display:flex;gap:6px;flex-wrap:wrap;padding-top:8px;border-top:1px solid var(--surface-border)">
              <small style="width:100%;font-size:12px;font-weight:800;color:var(--text-secondary)">Quick test codes:</small>
              <button type="button" class="chip" data-action="promo-fill" data-code="Netra111">Netra111 (Free eSIM)</button>
              <button type="button" class="chip" data-action="promo-fill" data-code="NATARU20">NATARU20</button>
              <button type="button" class="chip" style="background:var(--status-danger-soft);color:var(--status-danger)" data-action="promo-fill" data-code="WRONG999">Invalid test</button>
            </div>
          </form>

          <!-- Right Available / Claimed Grid -->
          <div>
            <div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px">
              <div style="display:flex;gap:8px">
                <button type="button" class="pill-btn ${pr.tab === 'available' ? 'is-active' : ''}" data-action="promo-tab" data-val="available">Available (${pr.available.length})</button>
                <button type="button" class="pill-btn ${pr.tab === 'claimed' ? 'is-active' : ''}" data-action="promo-tab" data-val="claimed">Claimed (${pr.claimed.length})</button>
              </div>
            </div>

            <div class="d-grid-2">
              ${list
                .map(
                  (v) => `
                <div class="d-voucher-card ${pr.tab === 'claimed' ? 'is-claimed' : ''}">
                  <div style="display:flex;align-items:center;justify-content:space-between">
                    <span class="badge ${pr.tab === 'claimed' ? 'badge--lime' : 'badge--blue'}">${esc(v.badge)}</span>
                    <small style="font-size:12px;color:var(--text-secondary);display:inline-flex;align-items:center;gap:4px">${ICONS.clock} ${esc(v.expiry)}</small>
                  </div>
                  <div>
                    <strong style="display:block;font-size:17px;font-weight:900">${esc(v.title)}</strong>
                    <small style="font-size:13px;color:var(--text-secondary)">${esc(v.terms)}</small>
                  </div>
                  <div class="d-code-bar">
                    <strong>${esc(v.code)}</strong>
                    ${
                      pr.tab === 'available'
                        ? `<button type="button" class="btn btn--primary btn--xs" data-action="promo-copy" data-code="${esc(v.code)}">${ICONS.copy} Copy</button>`
                        : v.isFreeEsim
                          ? `<button type="button" class="btn btn--primary btn--xs" data-action="promo-view-claimed" data-id="${v.id}">Lihat detail</button>`
                          : `<span class="badge badge--success">Used</span>`
                    }
                  </div>
                </div>
              `,
                )
                .join('')}
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

// ============================================================================
// PAGE 7: MY eSIM (MASTER-DETAIL DESKTOP DASHBOARD)
// ============================================================================
function renderMyEsim() {
  const active =
    state.esims.find((e) => e.id === state.activeEsimId) || state.esims[0];
  const pct = Math.min(
    100,
    Math.round((active.quotaLeftGB / active.quotaTotalGB) * 100),
  );

  return `
    <section class="d-section">
      <div class="container">
        <div class="section-head">
          <div>
            <h2>My eSIM</h2>
            <p>Cek sisa kuota, pindai QR instalasi, atau isi ulang paket.</p>
          </div>
          <div style="display:flex;gap:8px">
            ${[
              { id: 'for-me', label: `Untuk saya (${state.esims.length})` },
              { id: 'received', label: 'Hadiah masuk (1)' },
              { id: 'sent', label: 'Hadiah terkirim (1)' },
              { id: 'nc', label: 'Netra Card (3/5)' },
            ]
              .map(
                (t) => `
              <button type="button" class="pill-btn ${state.myEsimTab === t.id ? 'is-active' : ''}" data-action="set-esim-tab" data-val="${t.id}">${t.label}</button>
            `,
              )
              .join('')}
          </div>
        </div>

        ${
          state.myEsimTab === 'for-me'
            ? `
          <div class="d-grid-master">
            <!-- Left eSIM List -->
            <div style="display:flex;flex-direction:column;gap:12px">
              ${state.esims
                .map((e) => {
                  const epct = Math.min(
                    100,
                    Math.round((e.quotaLeftGB / e.quotaTotalGB) * 100),
                  );
                  const sel = e.id === active.id;
                  return `
                  <button type="button" class="d-plan-card ${sel ? 'is-selected' : ''}" style="text-align:left;padding:16px" data-action="select-esim" data-id="${e.id}">
                    <div style="display:flex;align-items:center;gap:10px">
                      ${e.logo ? `<img src="${asset(e.logo)}" alt="" width="26" height="26" style="object-fit:contain">` : renderFlags(e.countries)}
                      <strong style="flex:1;font-size:15px">${esc(e.name)}</strong>
                      <span class="badge ${e.status === 'Active' ? 'badge--success' : e.status === 'Preparing' ? 'badge--blue' : 'badge--warn'}">${e.status}</span>
                    </div>
                    <div style="display:flex;align-items:center;justify-content:space-between">
                      <span class="badge" style="background:${e.labelBg};color:#0a1a3c">${esc(e.label)}</span>
                      <small style="font-size:12.5px;color:var(--text-secondary)">${e.quotaLeftGB.toFixed(1)} / ${e.quotaTotalGB} GB · ${e.daysLeft} hari tersisa</small>
                    </div>
                    <div style="height:6px;border-radius:999px;background:var(--surface-subtle);overflow:hidden">
                      <div style="height:100%;width:${epct}%;background:var(--brand-primary);border-radius:999px"></div>
                    </div>
                  </button>
                `;
                })
                .join('')}
            </div>

            <!-- Right Detail & Usage Panel -->
            <div style="display:flex;flex-direction:column;gap:20px">
              <div style="background:var(--hero-gradient);color:#fff;border-radius:26px;padding:28px;display:grid;grid-template-columns:200px 1fr;gap:28px;align-items:center">
                <div style="position:relative;width:190px;height:190px;display:grid;place-items:center;margin:0 auto">
                  ${renderDonutRing({ pct, size: 190, thickness: 16, fillColor: '#a4ea6b', trackColor: 'rgba(255,255,255,0.22)' })}
                  <div style="position:absolute;text-align:center">
                    <strong style="display:block;font-size:32px;font-weight:900;line-height:1.05">${active.quotaLeftGB.toFixed(1)} GB</strong>
                    <small style="font-size:13px;opacity:.88">tersisa dari ${active.quotaTotalGB} GB</small>
                  </div>
                </div>

                <div style="display:flex;flex-direction:column;gap:12px">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <span class="badge" style="background:${active.labelBg};color:#0a1a3c">${esc(active.label)}</span>
                    ${active.primary ? `<span class="badge badge--ink">eSIM utama</span>` : ''}
                    <span class="badge badge--lime">${active.status}</span>
                  </div>
                  <h3 style="font-size:24px;font-weight:900">${esc(active.name)}</h3>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
                    <div style="background:rgba(255,255,255,.14);border-radius:14px;padding:12px"><small style="opacity:.85">Sisa hari</small><strong style="display:block;font-size:19px">${active.daysLeft} of ${active.daysTotal}</strong></div>
                    <div style="background:rgba(255,255,255,.14);border-radius:14px;padding:12px"><small style="opacity:.85">Berlaku hingga</small><strong style="display:block;font-size:19px">${esc(active.until)}</strong></div>
                  </div>
                  <div style="display:flex;gap:10px;margin-top:4px">
                    <button type="button" class="btn btn--lime btn--sm" data-action="open-topup-modal" data-esim-id="${active.id}">${ICONS.plus} Isi ulang</button>
                    <button type="button" class="btn btn--secondary btn--sm" style="background:rgba(255,255,255,.14);color:#fff;border-color:rgba(255,255,255,.25)" data-action="toggle-esim-primary" data-id="${active.id}">
                      ${active.primary ? '✓ eSIM utama' : 'Jadikan utama'}
                    </button>
                  </div>
                </div>
              </div>

              <!-- Scan QR on Laptop + Purchase Details -->
              <div class="d-grid-2">
                <div class="card" style="display:flex;flex-direction:column;align-items:center;text-align:center;gap:12px">
                  <span class="badge badge--blue">QR INSTALASI · CONTOH</span>
                  <strong style="font-size:16px;font-weight:900">Pindai QR dengan HP</strong>
                  <div style="padding:14px;background:#fff;border:1.5px solid var(--surface-border);border-radius:18px">${ICONS.qr}</div>
                  <button type="button" class="link-btn" data-action="copy" data-copy="${active.activationCode || 'LPA:1$smdp.netra.id$NTX-20261218-0042'}" data-label="Activation code copied">${ICONS.copy} Copy manual activation code</button>
                </div>

                <div class="card" style="display:flex;flex-direction:column;gap:12px">
                  <strong style="font-size:16px;font-weight:900">Detail pembelian dan SIM</strong>
                  ${active.phoneNumber ? `<div style="background:var(--status-success-soft);color:var(--status-success);border-radius:12px;padding:10px 12px;font-weight:800;font-size:13.5px">${ICONS.call} Number: ${active.phoneNumber} · NIK/KK Verified</div>` : ''}
                  <div style="display:flex;justify-content:space-between;font-size:13.5px"><span style="color:var(--text-secondary)">Order ID</span><strong>${active.order || 'NTX-20261218-0042'}</strong></div>
                  <div style="display:flex;justify-content:space-between;font-size:13.5px"><span style="color:var(--text-secondary)">SM-DP+</span><strong>${active.smdp || 'smdp.netra.id'}</strong></div>
                  <div style="display:flex;justify-content:space-between;font-size:13.5px"><span style="color:var(--text-secondary)">Pembayaran</span><strong>${active.method || 'GoPay / QRIS'}</strong></div>
                  <div style="display:flex;justify-content:space-between;font-size:13.5px"><span style="color:var(--text-secondary)">Activation</span><strong>Aktif saat tiba</strong></div>
                  <button type="button" class="btn btn--soft btn--sm" style="margin-top:auto" data-action="download-receipt">${ICONS.download} Unduh faktur PDF</button>
                </div>
              </div>
            </div>
          </div>
        `
            : state.myEsimTab === 'received'
              ? `
          <div class="card" style="max-width:680px;display:flex;flex-direction:column;gap:14px">
            <div style="display:flex;justify-content:space-between"><span class="badge badge--lime">Gift from Budi Santoso</span><span class="badge badge--blue">Ready to install</span></div>
            <div style="display:flex;align-items:center;gap:14px">${renderFlags(['sg'])}<div><strong style="font-size:18px">Singapore 5G · 10 GB · 15 days</strong><p style="color:var(--text-secondary);font-size:14px">“Have an awesome business trip in SG!”</p></div></div>
            <div style="display:flex;gap:10px"><button type="button" class="btn btn--primary btn--sm" data-action="open-qr-modal">Show Install QR</button><button type="button" class="btn btn--secondary btn--sm" data-action="toast-msg" data-msg="Thank-you note sent to Budi!">Say thanks</button></div>
          </div>
        `
              : state.myEsimTab === 'sent'
                ? `
          <div class="card" style="max-width:680px;display:flex;flex-direction:column;gap:12px">
            <div style="display:flex;justify-content:space-between"><strong style="font-size:17px">To: Dinda Pratama (dinda@email.com)</strong><span class="badge badge--success">Installed ✓</span></div>
            <p style="font-size:14px;color:var(--text-secondary)">Japan · Taiwan 10 GB · 15 days · Paid IDR 185.000</p>
            <div style="background:var(--brand-lime-soft);border-radius:12px;padding:12px;font-size:13.5px"><strong>Dinda replied:</strong> “Makasih banyak ya Raka! Langsung nyala pas mendarat 🙌”</div>
          </div>
        `
                : `
          <div class="d-grid-3">
            ${state.ncProfiles
              .map(
                (np) => `
              <div class="card" style="display:flex;flex-direction:column;gap:10px;${np.active ? 'border:2px solid var(--brand-primary-strong)' : ''}">
                <div style="display:flex;align-items:center;justify-content:space-between">
                  <strong style="font-size:16px">${esc(np.name)}</strong>
                  <span class="badge ${np.active ? 'badge--success' : 'badge--blue'}">${np.active ? 'Active' : 'Stored'}</span>
                </div>
                <small style="color:var(--text-secondary)">${esc(np.sub)}</small>
                <small style="font-weight:800;color:var(--brand-primary-strong)">${np.quotaLeft} · ${np.until}</small>
                <small style="font-size:12px;color:var(--text-tertiary)">Switch offline anytime in the NETRA Android App.</small>
              </div>
            `,
              )
              .join('')}
          </div>
        `
        }
      </div>
    </section>
  `;
}

// ============================================================================
// PAGE 8: CHECKOUT, PAYMENT & LAPTOP-TO-PHONE QR SUCCESS + TRIPSYNC BRIDGE
// ============================================================================
function renderCheckout() {
  const cart = state.checkoutMode === 'cart';
  const physical = ['netra-card', 'topup'].includes(state.checkoutMode);
  if (cart && !state.cart.length)
    return `<div class="container shop"><h2>Keranjang masih kosong</h2><button class="btn btn--primary" data-action="browse">Cari destinasi</button></div>`;
  const sum = getCheckoutSummary();
  return `
    <section class="d-section">
      <div class="container">
        <div class="section-head">
          <div><h2>Checkout</h2><p>${physical ? 'Periksa pesanan sebelum membayar.' : 'Beli langsung lewat web tanpa aplikasi NETRA.'}</p></div>
        </div>

        <div class="d-grid-checkout">
          <div style="display:flex;flex-direction:column;gap:20px">
            <div class="card" style="display:flex;flex-direction:column;gap:14px">
              ${cart ? state.cart.map((i) => `<div class="row"><b>${esc(i.title)} · ${esc(i.spec)}</b>${formatPrice(i.priceIDR)}<button class="link-btn" data-action="remove-item" data-id="${i.id}">Hapus</button></div>`).join('') : ''}
              ${
                physical
                  ? 'Pesanan untuk ' + esc(state.user.email)
                  : `
              <strong style="font-size:17px;font-weight:900">Untuk siapa eSIM ini?</strong>
              <div class="d-grid-2">
                <button type="button" class="d-plan-card ${state.checkoutFor === 'me' ? 'is-selected' : ''}" style="padding:14px;text-align:left" data-action="set-checkout-for" data-val="me">
                  <strong>Untuk saya (${esc(state.user.firstName)})</strong>
                  <small style="color:var(--text-secondary)">QR instalasi muncul setelah pembayaran</small>
                </button>
                <button type="button" class="d-plan-card ${state.checkoutFor === 'gift' ? 'is-selected' : ''}" style="padding:14px;text-align:left" data-action="set-checkout-for" data-val="gift">
                  <strong>Kirim hadiah 🎁</strong>
                  <small style="color:var(--text-secondary)">Melalui email penerima</small>
                </button>
              </div>

              ${
                state.checkoutFor === 'gift'
                  ? `
                <div class="d-grid-2">
                  <div class="field-group"><label>Nama penerima</label><input class="input-box" aria-label="Nama penerima" data-gift="name" required value="${esc(state.gift.name)}"></div>
                  <div class="field-group"><label>Email penerima</label><input class="input-box" aria-label="Email penerima" data-gift="email" type="email" required value="${esc(state.gift.email)}"></div>
                </div>
                <div class="field-group"><label>Pesan hadiah</label><input class="input-box" aria-label="Pesan hadiah" data-gift="msg" value="${esc(state.gift.msg)}"></div>
              `
                  : `<p>Email akun: ${esc(state.user.email)}</p>`
              }
              <button class="link-btn" data-action="device">Cek kompatibilitas HP sebelum bayar →</button>`
              }
            </div>
            <div class="card" style="display:flex;flex-direction:column;gap:14px">
              <strong style="font-size:17px;font-weight:900">Metode pembayaran</strong>
              <div class="d-grid-2">
                ${PAYMENT_METHODS.slice(0, 6)
                  .map(
                    (m) => `
                  <button type="button" class="d-plan-card ${state.paymentMethodId === m.id ? 'is-selected' : ''}" style="padding:14px;flex-direction:row;align-items:center" data-action="pick-pm" data-id="${m.id}">
                    ${m.logo ? `<img src="${asset(m.logo)}" alt="" width="34" height="22" style="object-fit:contain">` : ICONS.card}
                    <div style="flex:1;text-align:left">
                      <strong style="display:block;font-size:14px">${m.type === 'card' ? 'Kartu kredit atau debit' : esc(m.shortName || m.name)}</strong>
                      <small style="font-size:12px;color:var(--text-secondary)">${m.type === 'qris' ? 'GoPay, OVO, DANA, ShopeePay' : m.type === 'va' ? 'Virtual account · m-banking atau ATM' : esc(m.subtitle)}</small>
                    </div>
                    <span class="compare-radio ${state.paymentMethodId === m.id ? 'is-checked' : ''}">${ICONS.check}</span>
                  </button>
                `,
                  )
                  .join('')}
              </div>
            </div>
          </div>

          <!-- Sticky Ringkasan pesanan -->
          <aside class="card d-sticky-col" style="display:flex;flex-direction:column;gap:14px">
            <strong style="font-size:18px;font-weight:900">Ringkasan pesanan</strong>
            <div style="display:flex;align-items:center;gap:12px;padding-bottom:12px;border-bottom:1px solid var(--surface-border)">
              ${renderFlags(sum.countries)}
              <div>
                <strong style="display:block;font-size:15px">${esc(sum.title)}</strong>
                <small style="font-size:12.5px;color:var(--text-secondary)">${esc(sum.spec)}</small>
              </div>
            </div>

            <div style="display:flex;gap:8px">
              <input id="d-co-voucher" class="input-box" style="height:40px" placeholder="Voucher (NETRA10 / NATARU20)" value="${esc(state.appliedVoucher || '')}">
              <button type="button" class="btn btn--soft btn--sm" data-action="apply-co-voucher">Gunakan</button>
            </div>

            <div style="display:flex;flex-direction:column;gap:8px;font-size:14px">
              <div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">Subtotal</span><strong>${formatPrice(sum.subtotal)}</strong></div>
              ${sum.discount > 0 ? `<div style="display:flex;justify-content:space-between;color:var(--status-success)"><span>Voucher (${esc(state.appliedVoucher)})</span><strong>-${formatPrice(sum.discount)}</strong></div>` : ''}
              <div style="display:flex;justify-content:space-between;font-size:19px;font-weight:900;padding-top:10px;border-top:1px solid var(--surface-border)">
                <span>Total</span><strong style="color:var(--brand-primary-strong)">${formatPrice(sum.total)}</strong>
              </div>
            </div>

            ${state.appliedVoucher && !sum.discount ? `<small role="status">${state.appliedVoucher === 'FREEONGKIR' ? 'Gratis ongkir hanya untuk Netra Card. Ongkir tidak ditagihkan dalam simulasi ini.' : 'Voucher belum berlaku. NETRA10 untuk Travel minimal Rp100.000, NATARU20 untuk Jepang minimal Rp150.000, GIFTDAY khusus hadiah Travel.'}</small>` : ''}
            <small>Biaya pembayaran ditanggung NETRA · Simulasi</small>
            <button type="button" class="btn btn--primary btn--full" data-action="go-payment">Bayar ${formatPrice(sum.total)}</button>
          </aside>
        </div>
      </div>
    </section>
  `;
}

function renderPayment() {
  const pm = PAYMENT_METHODS.find((m) => m.id === state.paymentMethodId);
  return `<section class="container shop" style="max-width:580px"><div class="card">
    <small>SIMULASI · TIDAK ADA TRANSAKSI NYATA</small>
    <h2>${pm.type === 'card' ? 'Kartu kredit atau debit' : pm.name}</h2><h2>${formatPrice(getCheckoutSummary().total)}</h2>
    ${pm.type === 'qris' ? ICONS.qr : pm.type === 'va' ? 'Nomor virtual account contoh: ' + pm.vaNumber : 'Visa, Mastercard, JCB'}
    <div class="quick"><button class="btn btn--primary" data-action="complete-payment">Simulasikan pembayaran berhasil</button>
    <button class="link-btn" data-action="nav" data-page="checkout">Ubah metode</button></div></div></section>`;
}

function renderSuccess() {
  const o = state.lastOrder;
  return `<div class="container shop"><h2>Simulasi pembayaran berhasil</h2>
   <p>${o.id} · ${esc(o.title)} · ${esc(o.spec)} · ${formatPrice(o.total)}</p>
   <div class="card" style="margin-top:24px">
   ${
     state.checkoutMode === 'topup'
       ? 'Kuota berhasil ditambahkan.'
       : state.checkoutMode === 'netra-card'
         ? 'Pesanan adaptor tercatat.'
         : state.checkoutFor === 'gift'
           ? 'Penerima hadiah (simulasi): ' + esc(state.gift.email)
           : '<h3>QR instalasi eSIM · Contoh</h3>' +
             ICONS.qr +
             '<p>Di pengaturan SIM pada HP, pilih Tambah eSIM lalu pindai QR instalasi. QR contoh ini tidak mengaktifkan layanan.</p>'
   }
   <button class="btn btn--primary" style="margin-top:18px" data-action="nav" data-page="my-esim">My eSIM →</button></div>
   ${appPromo()}</div>`;
}

function openNamedModal(name, extra = {}) {
  let html = '';

  if (name === 'compare') {
    const avail = getFilteredPlans();
    const picked = state.compareIds
      .map((id) => avail.find((p) => p.id === id))
      .filter(Boolean);
    const p1 = picked[0] || avail[1] || avail[0] || TRAVEL_PLANS[1];
    const p2 =
      picked[1] || avail.find((p) => p.id !== p1.id) || TRAVEL_PLANS[2];
    const diff = (a, b) => (a !== b ? 'is-diff' : '');
    const cCell = (p) =>
      p.countryCount > 2
        ? `<strong>${p.countryCount} negara</strong><button type="button" class="link-btn" style="font-size:12px" data-action="open-cb06" data-plan-id="${p.id}" data-from-compare="1">Lihat detail ${ICONS.chevronRight}</button>`
        : `<strong>${esc(p.countryNames)}</strong><small style="color:var(--text-secondary)">${p.countryCount} negara</small>`;

    html = `
      <div class="d-modal-head">
        <div><h1 id="d-modal-title">Bandingkan Paket</h1><small style="color:var(--text-secondary)">2 paket pilihan kamu</small></div>
        <button type="button" class="d-close-btn" data-modal-close aria-label="Close">${ICONS.x}</button>
      </div>
      <div class="d-compare-grid">
        <div class="d-compare-cell is-label is-head"></div>
        <div class="d-compare-cell is-col is-head">${renderFlags(p1.countries)}<small style="color:var(--text-secondary);font-weight:700">${esc(p1.title)}</small><strong style="font-size:20px">${p1.quotaLabel}</strong><strong style="color:var(--brand-primary-strong)">${formatPrice(p1.priceIDR)}</strong></div>
        <div class="d-compare-cell is-col is-head">${renderFlags(p2.countries)}<small style="color:var(--text-secondary);font-weight:700">${esc(p2.title)}</small><strong style="font-size:20px">${p2.quotaLabel}</strong><strong style="color:var(--brand-primary-strong)">${formatPrice(p2.priceIDR)}</strong></div>

        <div class="d-compare-cell is-label ${diff(p1.countryNames, p2.countryNames)}">Negara</div><div class="d-compare-cell is-col">${cCell(p1)}</div><div class="d-compare-cell is-col">${cCell(p2)}</div>
        <div class="d-compare-cell is-label ${diff(p1.quotaLabel, p2.quotaLabel)}">Kuota</div><div class="d-compare-cell is-col">${p1.quotaLabel}</div><div class="d-compare-cell is-col">${p2.quotaLabel}</div>
        <div class="d-compare-cell is-label ${diff(p1.days, p2.days)}">Masa aktif</div><div class="d-compare-cell is-col"><strong>${p1.days} hari</strong></div><div class="d-compare-cell is-col"><strong>${p2.days} hari</strong></div>
        <div class="d-compare-cell is-label ${diff(p1.network, p2.network)}">Jaringan</div><div class="d-compare-cell is-col"><strong>${p1.network}</strong></div><div class="d-compare-cell is-col"><strong>${p2.network}</strong></div>
        <div class="d-compare-cell is-label ${diff(p1.hotspot, p2.hotspot)}">Hotspot</div>
        <div class="d-compare-cell is-col" style="color:${p1.hotspot ? 'var(--status-success)' : 'var(--status-danger)'};font-weight:800">${p1.hotspot ? '✓ Bisa' : '✕ Tidak dapat'}</div>
        <div class="d-compare-cell is-col" style="color:${p2.hotspot ? 'var(--status-success)' : 'var(--status-danger)'};font-weight:800">${p2.hotspot ? '✓ Bisa' : '✕ Tidak dapat'}</div>
        <div class="d-compare-cell is-label">Top-up</div><div class="d-compare-cell is-col" style="color:var(--status-success);font-weight:800">✓ Bisa</div><div class="d-compare-cell is-col" style="color:var(--status-success);font-weight:800">✓ Bisa</div>
        <div class="d-compare-cell is-label ${diff(p1.operators, p2.operators)}">Operator</div><div class="d-compare-cell is-col"><strong>${esc(p1.operators)}</strong></div><div class="d-compare-cell is-col"><strong>${esc(p2.operators)}</strong></div>
        <div class="d-compare-cell is-label">Harga/GB</div>${[p1, p2].map((p) => `<div class="d-compare-cell is-col">${formatPrice(p.priceIDR / p.quotaGB)}</div>`).join('')}
        <div class="d-compare-cell is-label is-foot"></div>
        <div class="d-compare-cell is-col is-foot"><button type="button" class="btn btn--primary btn--sm btn--full" data-action="buy-plan-now" data-plan-id="${p1.id}">Pilih paket</button></div>
        <div class="d-compare-cell is-col is-foot"><button type="button" class="btn btn--primary btn--sm btn--full" data-action="buy-plan-now" data-plan-id="${p2.id}">Pilih paket</button></div>
      </div>
    `;
  } else if (name === 'cb06') {
    const p = getPlan(extra.planId || state.cb06PlanId);
    const q = state.cb06Search.trim().toLowerCase();
    const rows = p.coverageList;
    const filtered = q
      ? rows.filter((r) => `${r.country} ${r.net}`.toLowerCase().includes(q))
      : rows;

    html = `
      <div class="d-modal-head">
        <div><h1 id="d-modal-title">${p.countryCount} negara</h1><small style="color:var(--text-secondary)">${esc(p.title)} · ${p.quotaLabel} · ${p.days} hari</small></div>
        <button type="button" class="d-close-btn" data-modal-close aria-label="Close">${ICONS.x}</button>
      </div>
      <input id="d-cb06-search" type="search" class="input-box" style="margin-bottom:14px" placeholder="Cari negara..." value="${esc(state.cb06Search)}">
      <div style="max-height:360px;overflow-y:auto;border:1px solid var(--surface-border);border-radius:16px">
        ${filtered
          .map(
            (r) => `
          <div style="padding:12px 14px;border-bottom:1px solid var(--surface-border);display:flex;align-items:center;gap:12px">
            <img src="${asset(r.flag)}" alt="" width="28" height="28" style="border-radius:50%">
            <strong style="flex:1;font-size:14.5px">${esc(r.country)}</strong>
            <small style="color:var(--text-secondary);font-weight:700">${esc(r.net)}</small>
          </div>
        `,
          )
          .join('')}
      </div>
      <div style="margin-top:16px;text-align:center">
        <button type="button" class="btn btn--secondary btn--sm" ${state.cb06FromCompare ? 'data-action="open-compare-modal"' : 'data-modal-close'}>${state.cb06FromCompare ? '← Kembali ke Bandingkan' : 'Tutup'}</button>
      </div>
    `;
  } else if (name === 'wni-notice') {
    html = `
      <div style="display:flex;flex-direction:column;gap:14px">
        <div style="display:flex;justify-content:space-between;align-items:flex-start">
          <span style="width:52px;height:52px;border-radius:16px;background:var(--status-warn-soft);color:var(--status-warn);display:grid;place-items:center">${ICONS.idCard}</span>
          <button type="button" class="d-close-btn" data-modal-close aria-label="Close">${ICONS.x}</button>
        </div>
        <h1 id="d-modal-title" style="font-size:24px;font-weight:900">For Indonesian citizens only</h1>
        <p style="font-size:14.5px;color:var(--text-secondary);line-height:1.55">By regulation, a local +62 number must be registered to your NIK and KK right after installing the eSIM.</p>
        <div class="card" style="background:var(--surface-subtle);display:flex;flex-direction:column;gap:10px;font-size:14px;font-weight:700">
          <div>${ICONS.idCard} NIK, the 16-digit number on your KTP</div>
          <div>${ICONS.hash} KK, your family card number</div>
          <div>${ICONS.clock} Register once after you install</div>
        </div>
        <div style="background:var(--brand-primary-soft);color:var(--brand-primary-strong);border-radius:14px;padding:12px 14px;font-size:13.5px;font-weight:700">
          ${ICONS.globe} Visiting Indonesia? A travel eSIM works without NIK or KK.
        </div>
        <div style="display:flex;gap:10px">
          <button type="button" class="btn btn--primary" style="flex:1" data-modal-close>I have my NIK and KK</button>
          <button type="button" class="btn btn--secondary" data-action="pick-home-country" data-id="id">See Travel eSIM for Indonesia</button>
        </div>
      </div>
    `;
  } else if (name === 'promo-claimed') {
    const c = state.promo.lastClaimed || state.promo.claimed[1];
    html = `
      <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:10px">
        <svg width="78" height="78" viewBox="0 0 80 80" fill="none">
          <path d="M40 4l7.8 5.2 9.4-1.1 4.1 8.5 8.5 4.1-1.1 9.4L74 38l-5.2 7.8 1.1 9.4-8.5 4.1-4.1 8.5-9.4-1.1L40 72l-7.8-5.2-9.4 1.1-4.1-8.5-8.5-4.1 1.1-9.4L6 38l5.2-7.8-1.1-9.4 8.5-4.1 4.1-8.5 9.4 1.1L40 4Z" fill="#a4ea6b"/>
          <path d="M30 38.5l6.8 6.8L51 31" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <h1 id="d-modal-title" style="font-size:24px;font-weight:900">Voucher Claimed!</h1>
        <p style="font-size:14px;color:var(--text-secondary)">Your free data package has been claimed successfully</p>
        <div class="card" style="width:100%;background:var(--surface-subtle);text-align:left;display:flex;flex-direction:column;gap:9px;margin:6px 0 10px">
          <div><strong style="font-size:16px">${esc(c.title)}</strong> <span class="badge badge--lime">Redeemed</span></div>
          <div style="display:flex;justify-content:space-between;font-size:13.5px"><span style="color:var(--text-secondary)">Full Name</span><strong>${esc(state.user.name)}</strong></div>
          <div style="display:flex;justify-content:space-between;font-size:13.5px"><span style="color:var(--text-secondary)">Email</span><strong>${esc(state.user.email)}</strong></div>
          <div style="display:flex;justify-content:space-between;font-size:13.5px"><span style="color:var(--text-secondary)">eSIM Number</span><strong>${esc(c.esimNumber)}</strong></div>
          <div style="display:flex;justify-content:space-between;font-size:13.5px"><span style="color:var(--text-secondary)">Data / Validity</span><strong>${esc(c.data)} · ${esc(c.validity)}</strong></div>
        </div>
        <button type="button" class="btn btn--primary btn--full" data-action="nav" data-page="my-esim">View My eSIM</button>
      </div>
    `;
  } else if (name === 'topup') {
    const e =
      state.esims.find((x) => x.id === state.activeEsimId) || state.esims[0];
    html = `
      <div class="d-modal-head">
        <div><h1 id="d-modal-title">Instant Top Up · ${esc(e.name)}</h1><small style="color:var(--text-secondary)">Added straight to your active eSIM — no reinstall needed</small></div>
        <button type="button" class="d-close-btn" data-modal-close aria-label="Close">${ICONS.x}</button>
      </div>
      <div class="d-grid-2" style="margin-bottom:18px">
        <button type="button" class="d-plan-card ${state.topupGB === 5 ? 'is-selected' : ''}" data-action="pick-topup-gb" data-gb="5">
          <strong>+5 GB · 7 days</strong>
          <strong style="font-size:20px;color:var(--brand-primary-strong)">${formatPrice(85000)}</strong>
        </button>
        <button type="button" class="d-plan-card ${state.topupGB === 20 ? 'is-selected' : ''}" data-action="pick-topup-gb" data-gb="20">
          <span class="badge badge--lime" style="align-self:flex-start">Best value</span>
          <strong>+20 GB · 30 days</strong>
          <strong style="font-size:20px;color:var(--brand-primary-strong)">${formatPrice(225000)}</strong>
        </button>
      </div>
      <button type="button" class="btn btn--primary btn--full" data-action="go-topup-checkout">Lanjut ke pembayaran</button>
    `;
  } else if (name === 'app-download') {
    html = `
      <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:14px">
        <div style="width:100%;display:flex;justify-content:flex-end"><button type="button" class="d-close-btn" data-modal-close aria-label="Close">${ICONS.x}</button></div>
        <span class="badge badge--lime">📱 NETRA MOBILE APP · iOS &amp; ANDROID</span>
        <h1 id="d-modal-title" style="font-size:24px;font-weight:900">QR unduh aplikasi NETRA · Contoh</h1>
        <p style="font-size:14px;color:var(--text-secondary);max-width:420px">TripSync hanya tersedia di aplikasi NETRA. QR ini berbeda dari QR instalasi eSIM.</p>
        <div style="padding:18px;background:#fff;border:2px solid var(--brand-primary);border-radius:22px">${ICONS.qr}</div>
        <div style="display:flex;gap:10px;flex-wrap:wrap;justify-content:center">
          <button type="button" class="d-store-btn" data-action="copy" data-copy="https://apps.apple.com/app/netra-esim" data-label="App Store link copied">App Store (iOS)</button>
          <button type="button" class="d-store-btn" data-action="copy" data-copy="https://play.google.com/store/apps/details?id=id.netra.app" data-label="Google Play link copied">Google Play (Android)</button>
        </div>
      </div>
    `;
  }

  openModal(html);
}

// ============================================================================
// MAIN RENDER
// ============================================================================
function render() {
  renderNav();
  const views = {
    home: renderHome,
    browse: renderBrowse,
    detail: renderDetail,
    help: () =>
      `<div class="container shop"><h2>Bantuan eSIM</h2>${help()}</div>`,
    destinations: renderDestinations,
    tripmix: renderTripMix,
    indonesia: renderIndonesia,
    'netra-card': renderNetraCard,
    promo: renderPromo,
    'my-esim': renderMyEsim,
    checkout: renderCheckout,
    payment: renderPayment,
    success: renderSuccess,
  };
  mainEl.innerHTML = (views[state.page] || renderHome)();
  renderFooter();
}

// ============================================================================
// EVENTS
// ============================================================================
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-modal-close]')) {
    closeModal();
    return;
  }
  const el = e.target.closest('[data-action]');
  if (!el) return;
  const act = el.dataset.action;

  switch (act) {
    case 'nav':
      if (el.dataset.page === 'home') state.homeQuery = '';
      if (el.dataset.page === 'browse') {
        state.destSearch = '';
        state.selectedRegion = null;
      }
      if (el.dataset.mode) state.checkoutMode = el.dataset.mode;
      goPage(el.dataset.page);
      break;
    case 'toggle-currency':
      state.currency = state.currency === 'IDR' ? 'USD' : 'IDR';
      showToast(`Mata uang diganti ke ${state.currency}`);
      render();
      break;
    case 'pick-home-country':
      resetFilters();
      state.homeQuery = '';
      state.selectedCountries = [el.dataset.id];
      state.selectedRegion = null;
      goPage('destinations');
      break;
    case 'deal':
      state.appliedVoucher = el.dataset.code;
      showToast('Voucher ' + state.appliedVoucher + ' dipakai saat pembayaran');
      break;
    case 'browse':
      state.selectedRegion = el.dataset.region || null;
      state.destSearch = '';
      goPage('browse');
      break;
    case 'clear':
      resetFilters();
      render();
      break;
    case 'device':
      openModal(
        '<div class="row"><h2 id="d-modal-title">Cek HP</h2><button data-modal-close aria-label="Tutup">✕</button></div>' +
          help(),
      );
      modalBody.querySelector('details').open = true;
      break;
    case 'set-dest-region':
      state.selectedRegion = el.dataset.region || null;
      render();
      break;
    case 'toggle-compare-id': {
      const pid = el.dataset.planId;
      if (state.compareIds.includes(pid))
        state.compareIds = state.compareIds.filter((x) => x !== pid);
      else if (state.compareIds.length < 2) state.compareIds.push(pid);
      else showToast('Maksimal 2 paket. Hapus salah satu untuk mengganti.');
      render();
      break;
    }
    case 'open-plan-modal':
      state.selectedPlanId = el.dataset.planId;
      goPage('detail');
      break;
    case 'open-compare-modal':
      openNamedModal('compare');
      break;
    case 'open-cb06':
      state.cb06Search = '';
      state.cb06PlanId = el.dataset.planId || 'asia-13-5g';
      state.cb06FromCompare = el.dataset.fromCompare === '1';
      openNamedModal('cb06', { planId: state.cb06PlanId });
      break;
    case 'buy-plan-now':
      state.checkoutFor = 'me';
      state.selectedPlanId = el.dataset.planId;
      state.checkoutMode = 'plan';
      state.compareMode = false;
      goPage('checkout');
      break;
    case 'add-plan-cart': {
      const p = getPlan(el.dataset.planId);
      state.cart.push({
        id: `cart-${Date.now()}`,
        title: p.title,
        countries: p.countries,
        quotaGB: p.quotaGB,
        days: p.days,
        spec: `${p.quotaLabel} · ${p.days} hari`,
        priceIDR: p.priceIDR,
        qty: 1,
        selected: true,
      });
      closeModal();
      render();
      showToast(`${p.title} masuk keranjang`);
      break;
    }
    // TripMix
    case 'tm-toggle': {
      const id = el.dataset.id;
      const hadQ = Boolean(state.tripmix.search.trim());
      if (state.tripmix.countries.includes(id))
        state.tripmix.countries = state.tripmix.countries.filter(
          (x) => x !== id,
        );
      else {
        state.tripmix.countries.push(id);
        if (hadQ) state.tripmix.search = '';
      }
      render();
      break;
    }
    case 'tm-preset':
      state.tripmix.countries = el.dataset.ids.split(',');
      render();
      break;
    case 'tm-set-gb':
      state.tripmix.dataGB = Number(el.dataset.val);
      render();
      break;
    case 'tm-set-days':
      state.tripmix.days = Number(el.dataset.val);
      render();
      break;
    case 'buy-tripmix':
      state.checkoutMode = 'tripmix';
      goPage('checkout');
      break;
    case 'add-tripmix-cart':
      state.cart.push({
        id: `tm-${Date.now()}`,
        countries: [...state.tripmix.countries],
        quotaGB: state.tripmix.dataGB,
        days: state.tripmix.days,
        title: `TripMix (${state.tripmix.countries.length} negara)`,
        spec: `${state.tripmix.dataGB} GB · ${state.tripmix.days}d`,
        priceIDR: getTripMixPrice(),
        qty: 1,
        selected: true,
      });
      render();
      showToast('Custom TripMix plan masuk keranjang!');
      break;
    // Indonesia
    case 'open-wni-modal':
      openNamedModal('wni-notice');
      break;
    case 'set-id-carrier':
      state.idCarrier = el.dataset.carrier;
      render();
      break;
    case 'pick-id-plan':
      state.selectedIdPlanId = el.dataset.id;
      render();
      break;
    case 'set-id-num-filter':
      state.idNumFilter = el.dataset.val;
      render();
      break;
    case 'pick-id-num':
      state.selectedIdNumber = el.dataset.num;
      render();
      break;
    case 'buy-indonesia':
      state.checkoutMode = 'indonesia';
      goPage('checkout');
      break;
    // Netra Card
    case 'buy-netra-card':
      state.checkoutMode = 'netra-card';
      goPage('checkout');
      break;
    case 'add-nc-cart':
      state.cart.push({
        id: `nc-${Date.now()}`,
        title: 'Netra Card Adapter',
        spec: '5 eSIM slots · Android',
        priceIDR: 350000,
        qty: 1,
        selected: true,
      });
      render();
      showToast('Netra Card masuk keranjang');
      break;
    // Promo
    case 'promo-tab':
      state.promo.tab = el.dataset.val;
      render();
      break;
    case 'promo-fill':
      state.promo.input = el.dataset.code;
      state.promo.status = 'idle';
      state.promo.errorMsg = '';
      render();
      document.getElementById('d-promo-input')?.focus();
      break;
    case 'promo-copy':
      copyText(el.dataset.code, 'Promo code copied');
      state.promo.input = el.dataset.code;
      state.promo.status = 'idle';
      render();
      break;
    case 'promo-view-claimed':
      state.promo.lastClaimed = state.promo.claimed.find(
        (c) => c.id === el.dataset.id,
      );
      openNamedModal('promo-claimed');
      break;
    // My eSIM
    case 'set-esim-tab':
      state.myEsimTab = el.dataset.val;
      render();
      break;
    case 'select-esim':
      state.activeEsimId = el.dataset.id;
      render();
      break;
    case 'toggle-esim-primary':
      state.esims.forEach((es) => {
        es.primary = es.id === el.dataset.id ? !es.primary : false;
      });
      render();
      showToast('eSIM utama updated');
      break;
    case 'open-topup-modal':
      state.activeEsimId = el.dataset.esimId || state.activeEsimId;
      openNamedModal('topup');
      break;
    case 'pick-topup-gb':
      state.topupGB = Number(el.dataset.gb);
      openNamedModal('topup');
      break;
    case 'go-topup-checkout':
      state.checkoutMode = 'topup';
      goPage('checkout');
      break;
    case 'download-receipt':
      showToast('Invoice PDF downloaded');
      break;
    case 'open-qr-modal':
      openNamedModal('app-download');
      break;
    // Checkout & Payment
    case 'set-checkout-for':
      state.checkoutFor = el.dataset.val;
      render();
      break;
    case 'pick-pm':
      state.paymentMethodId = el.dataset.id;
      render();
      break;
    case 'apply-co-voucher': {
      const code = (document.getElementById('d-co-voucher')?.value || '')
        .trim()
        .toUpperCase();
      if (
        !code ||
        ['NETRA10', 'NATARU20', 'GIFTDAY', 'FREEONGKIR'].includes(code)
      ) {
        state.appliedVoucher = code;
        render();
        showToast(
          !code
            ? 'Voucher dihapus'
            : getCheckoutSummary().discount
              ? 'Voucher diterapkan'
              : 'Cek syarat voucher',
        );
      } else {
        showToast('Kode tidak valid. Coba NETRA10 atau NATARU20.');
      }
      break;
    }
    case 'remove-item':
      state.cart = state.cart.filter((i) => i.id !== el.dataset.id);
      render();
      break;
    case 'go-payment':
      if (
        [...mainEl.querySelectorAll('[data-gift]')].some(
          (i) => !i.reportValidity(),
        )
      )
        return;
      goPage('payment');
      break;
    case 'complete-payment': {
      const sum = getCheckoutSummary();
      state.lastOrder = {
        id: `NTX-20261227-${Math.floor(1000 + Math.random() * 8999)}`,
        ...sum,
      };
      if (state.checkoutMode === 'topup') {
        const es =
          state.esims.find((x) => x.id === state.activeEsimId) ||
          state.esims[0];
        es.quotaLeftGB = Number((es.quotaLeftGB + state.topupGB).toFixed(1));
        es.quotaTotalGB += state.topupGB;
      }
      const purchases =
        state.checkoutMode === 'plan'
          ? [getPlan()]
          : state.checkoutMode === 'cart'
            ? state.cart
            : state.checkoutMode === 'tripmix'
              ? [
                  {
                    ...state.tripmix,
                    title: sum.title,
                    quotaGB: state.tripmix.dataGB,
                  },
                ]
              : [];
      if (state.checkoutFor === 'me')
        purchases
          .filter((p) => p.quotaGB)
          .forEach((p, i) => {
            const id = state.lastOrder.id + '-' + i;
            state.esims.unshift({
              id,
              order: state.lastOrder.id,
              method: state.paymentMethodId.toUpperCase(),
              name: p.title,
              countries: p.countries,
              label: 'Simulasi',
              labelBg: '#def3ff',
              status: 'Siap dipasang',
              daysLeft: p.days,
              until: 'Belum aktif',
              quotaLeftGB: p.quotaGB,
              quotaTotalGB: p.quotaGB,
              activationCode: 'DEMO-' + id,
            });
            state.activeEsimId = id;
            state.myEsimTab = 'for-me';
          });
      if (state.checkoutMode === 'cart') state.cart = [];
      state.appliedVoucher = '';
      goPage('success');
      break;
    }
    case 'open-app-download':
      openNamedModal('app-download');
      break;
    case 'copy':
      copyText(el.dataset.copy, el.dataset.label || 'Copied');
      break;
    case 'toast-msg':
      showToast(el.dataset.msg);
      break;
  }
});

document.addEventListener('keydown', (e) => {
  if (
    e.key === 'Escape' &&
    state.page === 'home' &&
    state.homeQuery &&
    !modalEl.open
  ) {
    state.homeQuery = '';
    render();
    document.getElementById('d-home-search').focus();
  }
});
document.addEventListener('input', (e) => {
  if (e.target.dataset.gift) state.gift[e.target.dataset.gift] = e.target.value;
  const id = e.target.id;
  if (id === 'd-home-search') {
    state.homeQuery = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const inp = document.getElementById('d-home-search');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(pos, pos);
    }
  } else if (id === 'd-dest-search') {
    state.destSearch = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const inp = document.getElementById('d-dest-search');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(pos, pos);
    }
  } else if (id === 'd-tm-search') {
    state.tripmix.search = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const inp = document.getElementById('d-tm-search');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(pos, pos);
    }
  } else if (id === 'd-tm-data-slider') {
    state.tripmix.dataGB = Number(e.target.value);
    render();
  } else if (id === 'd-tm-days-slider') {
    state.tripmix.days = Number(e.target.value);
    render();
  } else if (id === 'd-id-num-search') {
    state.idNumSearch = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const inp = document.getElementById('d-id-num-search');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(pos, pos);
    }
  } else if (id === 'd-promo-input') {
    state.promo.input = e.target.value;
    if (state.promo.status !== 'idle') {
      state.promo.status = 'idle';
      state.promo.errorMsg = '';
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById('d-promo-input');
      if (inp) {
        inp.focus();
        inp.setSelectionRange(pos, pos);
      }
    }
  } else if (id === 'd-cb06-search') {
    state.cb06Search = e.target.value;
    const pos = e.target.selectionStart;
    openNamedModal('cb06', { planId: state.cb06PlanId });
    const inp = document.getElementById('d-cb06-search');
    if (inp) {
      inp.focus();
      inp.setSelectionRange(pos, pos);
    }
  }
});

document.addEventListener('change', (e) => {
  if (e.target.hasAttribute('data-device')) {
    e.target.closest('details').querySelector('[role=status]').textContent =
      {
        yes: 'Indikasinya mendukung eSIM. Pastikan varian perangkat sesuai panduan produsen.',
        no: 'Tunda pembelian sampai dukungan eSIM dikonfirmasi produsen.',
      }[e.target.value] || '';
    return;
  }
  if (e.target.dataset.filter) {
    state.filters[e.target.dataset.filter] =
      e.target.type === 'checkbox'
        ? e.target.checked
        : e.target.value === '0'
          ? ''
          : e.target.value;
    state.compareIds = [];
    render();
    return;
  }
  if (e.target.id === 'd-plan-sort') {
    state.sortBy = e.target.value;
    render();
  } else if (e.target.dataset.action === 'toggle-5g') {
    state.filter5G = e.target.checked;
    render();
  } else if (e.target.dataset.action === 'toggle-hotspot') {
    state.filterHotspot = e.target.checked;
    render();
  }
});

document.addEventListener('submit', (e) => {
  if (e.target.id === 'travel-search') {
    e.preventDefault();
    const q = state.homeQuery.trim().toLowerCase();
    const found = matches(q);
    const exact = found.find((c) =>
      [c.id, c.name.toLowerCase(), c.idName.toLowerCase()].includes(q),
    );
    const c = exact || (found.length === 1 && found[0]);
    if (c) {
      resetFilters();
      state.selectedCountries = [c.id];
      goPage('destinations');
    } else {
      state.destSearch = q;
      state.selectedRegion = null;
      goPage('browse');
    }
    return;
  }
  if (e.target.id !== 'd-promo-form') return;
  e.preventDefault();
  const raw = (
    document.getElementById('d-promo-input')?.value ||
    state.promo.input ||
    ''
  ).trim();
  const upper = raw.toUpperCase();
  state.promo.input = raw;

  if (['NETRA111', 'FREEESIM', 'TSEL3GB'].includes(upper)) {
    const claimed = {
      id: `c-${Date.now()}`,
      badge: 'REDEEMED',
      title: 'eSIM Telkomsel Perdana 3GB, 30 Hr',
      terms: 'Printed brochure voucher · Free local data eSIM',
      expiry: 'Must activate before Oct 31, 2026',
      code: raw,
      isFreeEsim: true,
      esimNumber: '081234567890',
      data: '3GB',
      validity: '30 Days',
      activateBefore: 'Oct 31, 2026',
    };
    state.promo.status = 'applied';
    state.promo.errorMsg = '';
    state.promo.lastClaimed = claimed;
    if (!state.esims.some((x) => x.id === 'esim-promo-tsel')) {
      state.esims.unshift({
        id: 'esim-promo-tsel',
        name: 'Telkomsel Perdana',
        label: 'Promo Voucher',
        labelBg: '#eefbe2',
        logo: './assets/logo-telkomsel.png',
        countries: ['id'],
        primary: false,
        status: 'Active',
        quotaTotalGB: 3,
        quotaLeftGB: 3.0,
        daysTotal: 30,
        daysLeft: 30,
        phoneNumber: '0812 3456 7890',
        until: '31 Oct 2026',
      });
    }
    render();
    openNamedModal('promo-claimed');
    return;
  }

  if (['NATARU20', 'FREEONGKIR', 'NETRA10', 'GIFTDAY'].includes(upper)) {
    state.promo.status = 'applied';
    state.promo.errorMsg = '';
    state.appliedVoucher = upper;
    render();
    showToast(`Promo code ${upper} applied! Ready at checkout.`);
    return;
  }

  state.promo.status = 'error';
  state.promo.errorMsg = 'Invalid promo code. Please check and try again.';
  render();
});

// Sync theme with parent switcher
window.addEventListener('storage', (e) => {
  if (e.key === 'netra-theme') {
    const t = e.newValue;
    if (t === 'glass' || t === 'dark')
      document.documentElement.setAttribute('data-theme', t);
    else document.documentElement.removeAttribute('data-theme');
  }
});

render();

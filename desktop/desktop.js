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
  voucherDiscount,
  TRANSACTIONS,
  NOTIFICATIONS,
  INITIAL_ESIMS,
  INITIAL_NETRA_PROFILES,
  NETRA_CARD_FAQS,
  HOW_IT_WORKS_FAQS,
} from '../data.js';
import { allGifts, giftById, labelBadge } from '../esim-deck.js';
import { ICONS } from '../icons.js?v=261230141348';

import {
  createGiftFlow,
  newGift,
  showReveal,
} from './gift.js?v=261230141348';
import { createLocale } from './locale.js?v=261230141348';
const locale = createLocale(ALL_COUNTRIES);
// Hari demo, sama dengan app: hari pertama trip Jepang–Korea.
const DEMO_TODAY = new Date(2026, 11, 20, 12);
const demoUntil = (days) =>
  new Date(DEMO_TODAY.getTime() + days * 86400000).toLocaleDateString(
    locale.lang === 'en' ? 'en-GB' : 'id-ID',
    { day: 'numeric', month: 'short', year: 'numeric' },
  );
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
  campaignIndex: 0,
  page: 'home', // home | destinations | tripmix | indonesia | netra-card | promo | my-esim | checkout | payment | success | tripsync
  signedIn: false,
  provider: null,
  user: {
    name: 'Raka Pratama',
    firstName: 'Raka',
    email: 'raka@email.com',
    initial: 'R',
  },
  currency: 'IDR',
  theme: document.documentElement.getAttribute('data-theme') || 'glass',

  // Home Search
  homeQuery: '',

  // Destinations & Plans
  destSearch: '',
  selectedRegion: null, // null = World
  selectedCountries: ['jp'],
  draft: [],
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
    available: VOUCHERS.map((v) => ({
      id: 'v-' + v.code,
      code: v.code,
      title: v.title,
      terms: v.meta,
      badge: v.stub,
      expiry: v.note || '',
    })),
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
        expiry: 'Must activate before Jan 31, 2027',
        code: 'NETRA111',
        isFreeEsim: true,
        esimNumber: '081234567890',
        data: '3GB',
        validity: '30 Days',
        activateBefore: 'Jan 31, 2027',
      },
    ],
  },

  // Cart & Checkout
  cart: [],
  cartCategory: 'All',
  txFilter: 'All',
  txSearch: '',
  notifFilter: 'All',
  profileView: 'transactions',
  esimFilter: 'All',
  threshold: 10,
  personalization: { name: '', color: '#7ee2be', primary: false },
  occasion: 0,
  numberOffset: 0,
  esims: INITIAL_ESIMS.map((x) => ({ ...x })),
  ncProfiles: INITIAL_NETRA_PROFILES.map((x) => ({ ...x })),
  activeEsimId: 'esim-jp-1',
  myEsimTab: 'for-me',
  checkoutMode: 'plan', // plan | tripmix | indonesia | netra-card | cart | topup
  selectedPlanId: 'jp-tw-5g',
  checkoutFor: 'me', // me | gift
  gift: newGift(),
  shipping: null,
  sentQuery: '',
  topupFor: null,
  paymentMethodId: 'qris',
  appliedVoucher: '',
  lastOrder: null,
  topupGB: 10,
  history: TRANSACTIONS.map((t) => ({ ...t })),
  alerts: NOTIFICATIONS.map((n) => ({ ...n })),
  sent: [],
  removed: null,
  ncQty: 1,
  ncBundle: false,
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
  locale.localize(modalBody);
  if (!modalEl.open) modalEl.showModal();
  modalEl.scrollTop = 0;
}

function closeModal() {
  if (modalEl.open) modalEl.close();
}

let toastTimer = null;
function showToast(msg, action = null) {
  msg = locale.text(msg);
  toastRegion.innerHTML = '';
  clearTimeout(toastTimer);
  const el = document.createElement('div');
  el.className = 'd-toast';
  el.setAttribute('popover', 'manual');
  el.innerHTML = `<span class="d-toast-message">${esc(msg)}</span>
    ${action ? `<button class="d-toast-action" type="button">${esc(action.label)}</button>` : ''}
    <button class="d-toast-dismiss" type="button" aria-label="${lang('Tutup notifikasi', 'Dismiss notification')}">${ICONS.x}</button>`;
  toastRegion.appendChild(el);
  let dismissed = false;
  const dismiss = () => {
    dismissed = true;
    clearTimeout(toastTimer);
    try {
      if (el.matches(':popover-open')) el.hidePopover();
      else el.remove();
    } catch {
      el.remove();
    }
  };
  el.querySelector('.d-toast-dismiss').addEventListener('click', dismiss);
  if (action) {
    el.querySelector('.d-toast-action').addEventListener('click', () => {
      dismiss();
      action.run();
    });
  }
  try {
    el.showPopover();
  } catch {
    el.classList.add(':popover-open');
  }
  if (srAnnouncer)
    srAnnouncer.textContent = action ? msg + '. ' + action.label : msg;
  const schedule = () => {
    if (
      dismissed ||
      !el.isConnected ||
      (action && el.matches(':hover, :focus-within'))
    )
      return;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(dismiss, action ? 6500 : 3200);
  };
  if (action) {
    el.addEventListener('pointerenter', () => clearTimeout(toastTimer));
    el.addEventListener('focusin', () => clearTimeout(toastTimer));
    el.addEventListener('pointerleave', schedule);
    el.addEventListener('focusout', () => queueMicrotask(schedule));
  }
  schedule();
}

function showCartToast(message) {
  showToast(message, {
    label: lang('Lihat keranjang', 'View cart'),
    run: () => goPage('cart'),
  });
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
    return `USD ${(idr / 16000).toFixed(2).replace('.', locale.lang === 'id' ? ',' : '.')}`;
  return `IDR ${new Intl.NumberFormat(locale.lang === 'en' ? 'en-US' : 'id-ID').format(Math.round(idr))}`;
}

function getCountry(id) {
  return ALL_COUNTRIES.find((c) => c.id === id) || ALL_COUNTRIES[0];
}

function renderFlags(codes) {
  return `<span class="flag-stack">${(codes || ['jp'])
    .slice(0, 3)
    .map((id) => `<img src="${asset(getCountry(id).flag)}" alt="">`)
    .join('')}</span>`;
}

function renderDonutRing({
  pct,
  size = 72,
  thickness = 6,
  fillColor = '#5233fd',
  trackColor = '#e7e4f5',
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
    Math.round(
      (Math.round((c.basePrice || 155000) / 5000) * 5000 * 0.55) / 5000,
    ) * 5000,
  );
}
function getPlansForSelection() {
  const ids = state.selectedCountries;
  const picked = ids.map(getCountry);
  const c = picked[0];
  const names = picked.map((x) => x.idName);
  const titleBase =
    names.slice(0, 2).join(' · ') +
    (names.length > 2 ? ' +' + (names.length - 2) : '');
  if (ids.length === 2 && ids.includes('jp') && ids.includes('tw')) {
    return TRAVEL_PLANS.map((plan) => {
      const countries = plan.coverageList
        .map(
          (row) =>
            ALL_COUNTRIES.find(
              (x) =>
                x.flag === row.flag ||
                x.idName === row.country ||
                x.name === row.country,
            )?.id,
        )
        .filter(Boolean);
      return { ...plan, countries, regional: plan.countryCount > ids.length };
    }).filter((plan) => ids.every((id) => plan.countries.includes(id)));
  }
  const base =
    Math.round(
      (picked.reduce((sum, x) => sum + (x.basePrice || 155000), 0) /
        picked.length +
        (picked.length > 1 ? 20000 : 0)) /
        5000,
    ) * 5000;
  const region = ALL_COUNTRIES.filter((x) => x.region === c.region);
  return [
    ['5gb', 5, 7, startingPrice({ basePrice: base }), '5G', 'Hemat'],
    ['4g', 10, 15, Math.max(45000, base - 20000), '4G'],
    ['5g', 10, 15, base, '5G'],
    ['20gb', 20, 30, Math.round((base * 1.55) / 5000) * 5000, '5G'],
    ['reg', 10, 30, base + 55000, '4G/5G'],
  ]
    .filter(
      ([key]) =>
        key !== 'reg' ||
        (picked.every((x) => x.region === c.region) &&
          region.length > ids.length),
    )
    .map(([key, quotaGB, days, priceIDR, network, label]) => {
      const regional = key === 'reg';
      const coverage = regional ? region : picked;
      const title = regional
        ? c.region + ' · ' + region.length + ' negara'
        : titleBase + ' ' + (label || network);
      return {
        id: 'dyn-' + ids.join('-') + '-' + key,
        title,
        quotaGB,
        days,
        priceIDR,
        network,
        quotaLabel: quotaGB + ' GB',
        countries: coverage.map((x) => x.id),
        countryCount: coverage.length,
        regional,
        countryNames: regional ? c.region : names.join(', '),
        operators: regional || picked.length > 1 ? 'Sesuai negara' : c.carrier,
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
  else if (state.sortBy === 'quota-asc')
    list.sort((a, b) => a.quotaGB - b.quotaGB);
  else if (state.sortBy === 'days-desc') list.sort((a, b) => b.days - a.days);
  return list;
}

function getPlan(id = state.selectedPlanId) {
  const all = [...getPlansForSelection(), ...TRAVEL_PLANS];
  return all.find((p) => p.id === id) || all[1] || TRAVEL_PLANS[1];
}

// Match the NETRA 2027 prototype's quoted package.
function getTripMixPrice() {
  return 199000;
}
function tripMatch() {
  const t = state.tripmix;
  return {
    countries: [...t.countries],
    quotaGB: t.dataGB + 5,
    days: t.days + 1,
    title:
      'TripMix · ' + t.countries.map((id) => getCountry(id).idName).join(' · '),
    priceIDR: getTripMixPrice(),
  };
}
function countryChips(codes) {
  return `<ul class="plan-countries">${codes
    .map((id) => {
      const country = getCountry(id);
      return `<li>${flag(country)}<span>${esc(country.idName)}</span></li>`;
    })
    .join('')}</ul>`;
}

function planStats(quota, days, network) {
  const stats = [
    [ICONS.layers, lang('Kuota data', 'Data allowance'), quota],
    [ICONS.calendar, 'Masa aktif', days + ' hari'],
    [ICONS.signal, 'Jaringan', network],
  ];
  return `<dl class="match-stats">${stats.map(([icon, label, value]) => `<div><dt><span aria-hidden="true">${icon}</span>${label}</dt><dd>${esc(value)}</dd></div>`).join('')}</dl>`;
}

function renderMatch() {
  const plan = tripMatch();
  const { dataGB, days } = state.tripmix;
  return `<section class="container match-page">
    <button class="link-btn match-back" data-action="nav" data-page="tripmix">${ICONS.chevronLeft} Ubah pilihan</button>
    <h1>Rekomendasi TripMix</h1>
    <p class="match-request">Permintaanmu · ${dataGB} GB · ${days} hari</p>
    <div class="match-layout">
      <div class="card match-plan">
        <h2>${lang('Paket Travel eSIM', 'Travel eSIM plan')}</h2>
        ${planStats(plan.quotaGB + ' GB', plan.days, '5G')}
        <h3>${lang('Destinasi tercakup', 'Covered destinations')} · ${plan.countries.length}</h3>
        ${countryChips(plan.countries)}
      </div>
      <aside class="card match-purchase" aria-label="${lang('Harga dan pembelian', 'Price and purchase')}">
        <span>${lang('Harga paket', 'Plan price')}</span>
        <strong class="match-price">${formatPrice(plan.priceIDR)}</strong>
        <button class="btn btn--primary btn--full" data-action="buy-tripmix">Beli sekarang</button>
        <button class="btn btn--secondary btn--full" data-action="gift-tripmix">${ICONS.gift} ${lang('Kirim sebagai hadiah', 'Send as a gift')}</button>
        <button class="btn btn--soft btn--full" data-action="add-tripmix-cart">${ICONS.bagPlus} Tambah ke keranjang</button>
        <button class="link-btn" data-action="share-match">${ICONS.copy} ${lang('Salin link paket', 'Copy share link')}</button>
      </aside>
    </div>
  </section>`;
}
function cardTotal() {
  return 350000 * state.ncQty + (state.ncBundle ? 35000 : 0);
}
const topups = [
  { gb: 5, days: 15, price: 149000 },
  { gb: 10, days: 15, price: 185000 },
  { gb: 20, days: 30, price: 489000 },
];
function getCheckoutSummary() {
  if (state.checkoutMode === 'resume') {
    const t = state.pending;
    return {
      title: t.title,
      spec: t.id,
      countries: ['cn'],
      subtotal: t.amountIDR,
      total: t.amountIDR,
      choices: [],
      discount: 0,
      serviceFee: 0,
      paymentFee: 0,
      locked: true,
    };
  }
  if (
    state.checkoutFor === 'gift' &&
    ['plan', 'tripmix'].includes(state.checkoutMode)
  ) {
    const d = state.gift.draft;
    return applyDiscount({
      title: d.title,
      spec: d.spec,
      subtotal: d.priceIDR,
      countries: d.countries,
    });
  }
  if (state.checkoutMode === 'tripmix') {
    const p = tripMatch();
    return applyDiscount({
      ...p,
      spec: p.quotaGB + ' GB · ' + p.days + ' hari',
      subtotal: p.priceIDR,
    });
  }
  if (state.checkoutMode === 'indonesia') {
    const p =
      INDONESIA_PLANS.find((x) => x.id === state.selectedIdPlanId) ||
      INDONESIA_PLANS[0];
    return applyDiscount({
      title: `${p.carrier} Local eSIM (WNI)`,
      spec: `${p.quotaLabel} · ${p.days} hari · Number ${state.selectedIdNumber}`,
      subtotal: p.priceIDR,
      countries: ['id'],
    });
  }
  if (state.checkoutMode === 'netra-card') {
    return applyDiscount({
      title: `Netra Card × ${state.ncQty}${state.ncBundle ? ' + Telkomsel 3 GB' : ''}`,
      spec: 'Up to 5 eSIM profiles · JNE Regular shipping',
      subtotal: cardTotal(),
      countries: ['id'],
    });
  }
  if (state.checkoutMode === 'topup') {
    const e =
      state.topupFor ||
      state.esims.find((x) => x.id === state.activeEsimId) ||
      state.esims[0];
    const { price, days } = topups.find((x) => x.gb === state.topupGB);
    return applyDiscount({
      title: `Top Up · ${e.name}`,
      spec: `+${state.topupGB} GB · ${days} hari`,
      subtotal: price,
      countries: e.countries || ['jp'],
    });
  }
  if (state.checkoutMode === 'cart') {
    const sel = state.cart.filter((i) => i.selected);
    const sub = sel.reduce((total, item) => total + cartItemTotal(item), 0);
    return applyDiscount({
      title: `Keranjang (${cartUnits(sel)} produk)`,
      itemQuantity: sel.reduce((total, item) => total + item.qty, 0),
      spec: sel.map((i) => i.title + ' · ' + i.spec + ' × ' + i.qty).join(', '),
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

// Keep voucher preferences separate from the best available offer.
function eligiblePromos(order) {
  if (!order.subtotal) return [];
  const mode = state.checkoutMode;
  const items = mode === 'cart' ? state.cart.filter((i) => i.selected) : [];
  const travel = mode === 'plan' || mode === 'tripmix';
  const basketTotal = (predicate) =>
    items
      .filter(predicate)
      .reduce((total, item) => total + cartItemTotal(item), 0);
  const travelAmount = travel
    ? order.subtotal
    : basketTotal((i) => !i.local && i.countries?.length);
  const amounts = {
    NATARU20:
      travel && order.countries.includes('jp')
        ? order.subtotal
        : basketTotal((i) => i.countries?.includes('jp')),
    NETRA10: travelAmount,
    GIFTDAY:
      mode === 'cart'
        ? basketTotal((item) => cartAudience(item) !== 'me')
        : state.checkoutFor !== 'me'
          ? mode === 'indonesia'
            ? order.subtotal
            : travelAmount
          : 0,
    FREEONGKIR:
      mode === 'netra-card' ? order.subtotal : basketTotal((i) => i.adapter),
    LOCAL15:
      mode === 'indonesia' ? order.subtotal : basketTotal((i) => i.local),
  };
  return VOUCHERS.flatMap((v) => {
    const amount = amounts[v.code];
    if (!amount || amount < v.minSpend) return [];
    return [
      {
        code: v.code,
        title: v.title,
        discount: Math.min(amount, voucherDiscount(v, amount)),
      },
    ];
  }).sort((a, b) => b.discount - a.discount);
}

function applyDiscount(obj) {
  if (
    state.checkoutFor === 'gift' &&
    ['plan', 'tripmix'].includes(state.checkoutMode) &&
    state.gift.recipients.length > 1
  ) {
    const count = state.gift.recipients.length;
    obj = {
      ...obj,
      subtotal: obj.subtotal * count,
      spec: obj.spec + ' · ' + formatPrice(obj.subtotal) + ' × ' + count,
    };
  }
  const choices = eligiblePromos(obj);
  const chosen =
    state.appliedVoucher === 'none'
      ? null
      : choices.find((v) => v.code === state.appliedVoucher) || choices[0];
  const discount = chosen?.discount || 0;
  const serviceFee = obj.subtotal ? 1000 : 0;
  const paymentFee = obj.subtotal
    ? PAYMENT_METHODS.find((m) => m.id === state.paymentMethodId).feeIDR
    : 0;
  return {
    ...obj,
    choices,
    code: chosen?.code,
    discount,
    serviceFee,
    paymentFee,
    total: Math.max(0, obj.subtotal + serviceFee + paymentFee - discount),
  };
}
function promoControl(sum) {
  if (!sum.choices.length)
    return '<small class="empty-promo">Belum ada promo untuk pesanan ini.</small>';
  if (!sum.code)
    return `<button class="btn btn--soft btn--full" data-action="choose-promo">${ICONS.tag} Pilih promo (${sum.choices.length})</button>`;
  return `<div class="promo-active" role="status">${ICONS.tag}<div><strong>${sum.code}</strong>
    <small>${sum.code === sum.choices[0].code ? 'Promo terbaik' : 'Promo pilihanmu'} · Hemat ${formatPrice(sum.discount)}</small></div>
    <button data-action="choose-promo">${sum.choices.length > 1 ? 'Ganti' : 'Hapus'}</button></div>`;
}
function promoPicker() {
  const sum = getCheckoutSummary();
  if (sum.code && sum.choices.length === 1) {
    state.appliedVoucher = 'none';
    render();
    return;
  }
  openModal(`<div class="row"><h2 id="d-modal-title">Pilih promo</h2><button class="d-close-btn" data-modal-close aria-label="Tutup">${ICONS.x}</button></div>
    <p class="empty-promo">Pilih satu promo untuk pesanan ini.</p>
    ${sum.choices
      .map(
        (
          v,
          i,
        ) => `<button class="promo-choice" aria-pressed="${v.code === sum.code}" data-action="use-promo" data-code="${v.code}">
    <span>${v.code}${i === 0 ? ' · Promo terbaik' : ''}<small>${esc(v.title)}</small></span><strong>−${formatPrice(v.discount)}</strong></button>`,
      )
      .join('')}
    ${sum.code ? '<button class="link-btn" data-action="use-promo" data-code="none">Hapus promo</button>' : ''}`);
}
function breakdown(sum) {
  if (sum.locked)
    return `<dl class="pay-lines"><div class="pay-total"><dt>Total</dt><dd>${formatPrice(sum.total)}</dd></div></dl>`;
  return `<dl class="pay-lines">
 <div><dt>Subtotal</dt><dd>${formatPrice(sum.subtotal)}</dd></div>
 <div><dt>Biaya layanan</dt><dd>${formatPrice(sum.serviceFee)}</dd></div>
 <div><dt>Biaya pembayaran</dt><dd>${formatPrice(sum.paymentFee)}</dd></div>
 ${sum.code ? `<div class="saving"><dt>Voucher · ${sum.code}</dt><dd>−${formatPrice(sum.discount)}</dd></div>` : ''}
 <div class="pay-total"><dt>Total</dt><dd>${formatPrice(sum.total)}</dd></div></dl>`;
}

let paymentTimer;
function updateExpiry() {
  const element = document.getElementById('pay-clock');
  if (!element || state.page !== 'payment') return;
  const left = Math.max(0, Math.ceil((state.deadline - Date.now()) / 1000));
  element.textContent = [
    Math.floor(left / 3600),
    Math.floor(left / 60) % 60,
    left % 60,
  ]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
  if (!left) {
    clearInterval(paymentTimer);
    render();
  }
}
// Same prototype-only session as NETRA 2027. No provider credentials are collected.
let resumeAfterLogin = null;
function requestLogin(resume = null) {
  resumeAfterLogin = resume;
  openModal(`<div class="auth">
    <div class="row"><img src="../assets/netra2027-logo.png" height="24" alt="NETRA"><button class="d-close-btn" data-modal-close aria-label="Tutup">${ICONS.x}</button></div>
    <h1 id="d-modal-title">Masuk atau daftar</h1>
    <p>${state.page === 'checkout' ? 'Masuk untuk melanjutkan pembayaran. Pilihan paket dan vouchermu tetap tersimpan.' : 'Kelola eSIM, isi ulang, dan lihat pesananmu. Kamu tetap bisa mencari paket sebagai tamu.'}</p>
    <button class="btn btn--secondary btn--full" data-action="login-provider" data-provider="Google">${ICONS.google}Lanjutkan dengan Google</button>
    <button class="btn btn--navy btn--full" data-action="login-provider" data-provider="Apple">${ICONS.apple}Lanjutkan dengan Apple</button>
${state.biometric ? `<button class="btn btn--soft" data-action="login-provider" data-provider="${esc(state.lastProvider)}">${lang('Login biometrik · Simulasi', 'Biometric login · Simulation')}</button>` : ''}
    <small>Simulasi NETRA 2027 · Menggunakan akun demo tanpa mengakses akun Google atau Apple kamu.</small>
    <button class="link-btn" data-modal-close>Kembali sebagai tamu</button>
  </div>`);
}

function goPage(page) {
  if (
    !state.signedIn &&
    ['account', 'my-esim', 'payment', 'success'].includes(page)
  ) {
    requestLogin(() => goPage(page));
    return;
  }
  closeModal();
  clearInterval(paymentTimer);
  if (page === 'payment') {
    state.deadline =
      Date.now() + (state.paymentMethodId === 'qris' ? 900 : 86400) * 1000;
    paymentTimer = setInterval(updateExpiry, 1000);
  }
  if (
    page === 'checkout' &&
    !['checkout', 'payment'].includes(state.page) &&
    state.appliedVoucher === 'none'
  )
    state.appliedVoucher = '';
  state.page = page;
  render();
  mainEl.focus?.({ preventScroll: true });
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
  const products = [
    {
      id: 'browse',
      pages: ['browse', 'destinations', 'detail'],
      label: 'Destinasi',
      icon: ICONS.mapPin,
    },
    {
      id: 'tripmix',
      pages: ['tripmix', 'match'],
      label: 'TripMix',
      icon: ICONS.layers,
    },
    {
      id: 'indonesia',
      pages: ['indonesia'],
      label: 'eSIM Indonesia',
      icon: ICONS.sim,
    },
    {
      id: 'netra-card',
      pages: ['netra-card'],
      label: 'Netra Card',
      icon: ICONS.card,
    },
  ];
  const activeProduct = products.find(({ pages }) =>
    pages.includes(state.page),
  );
  const navLink = (id, label) =>
    `<button type="button" class="d-nav-link ${state.page === id ? 'is-active' : ''}" data-action="nav" data-page="${id}" ${state.page === id ? 'aria-current="page"' : ''}>${label}</button>`;

  navEl.innerHTML = `
    <div class="container d-nav-inner">
      <button type="button" class="d-brand" data-action="nav" data-page="home" aria-label="NETRA Home">
        <img src="../assets/netra2027-logo.png" alt="NETRA">
      </button>

      <nav class="d-nav-links" aria-label="Primary navigation">
        ${navLink('home', 'Beranda')}
        <details class="d-nav-products">
          <summary class="d-nav-link ${activeProduct ? 'is-active' : ''}">Produk ${ICONS.chevronDown}</summary>
          <ul class="d-nav-product-list">
            ${products
              .map(
                ({
                  id,
                  label,
                  icon,
                }) => `<li><button type="button" data-action="nav" data-page="${id}" ${activeProduct?.id === id ? 'aria-current="page"' : ''}>
              <span aria-hidden="true">${icon}</span>${label}
            </button></li>`,
              )
              .join('')}
          </ul>
        </details>
        ${navLink('promo', 'Promo')}
        ${navLink('help', 'Bantuan')}
      </nav>

      <div class="d-nav-actions">
        <div class="languages" role="group" aria-label="Bahasa / Language">${['id', 'en'].map((code) => `<button data-action="language" data-lang="${code}" aria-pressed="${locale.lang === code}" aria-label="${code === 'id' ? 'Bahasa Indonesia' : 'English'}">${code.toUpperCase()}</button>`).join('')}</div>
        <button type="button" class="icon-pill-btn" data-action="toggle-currency" title="Switch currency">${state.currency}</button>
        <button type="button" class="icon-pill-btn" data-action="nav" data-page="cart" aria-label="Cart">
          ${ICONS.bag} <span class="cart-count">${cartQty}</span>
        </button>
        ${state.signedIn ? `<button class="icon-pill-btn" data-action="nav" data-page="account" aria-label="Profil dan notifikasi">${ICONS.user}${state.alerts.some((n) => n.unread) ? '<span class="dot"></span>' : ''}</button>` : ''}
        ${
          state.signedIn
            ? `<button type="button" class="btn btn--sm ${state.page === 'my-esim' ? 'btn--primary' : 'btn--navy'}" data-action="nav" data-page="my-esim">
          ${ICONS.sim} My eSIM
        </button>`
            : '<button class="btn btn--primary btn--sm" data-action="login">Masuk / Daftar</button>'
        }
      </div>
    </div>
  `;
}

function renderFooter() {
  footerEl.innerHTML = `
    <div class="container">
      <div class="d-footer-grid">
        <div>
          <img src="../assets/netra2027-logo.png" alt="NETRA" style="height:26px;margin-bottom:10px">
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
            <li><button type="button" data-action="nav" data-page="promo">${lang('Promo dan voucher', 'Deals and vouchers')}</button></li>
            <li><button type="button" data-action="open-app-download">${lang('Tentang TripSync', 'About TripSync')}</button></li>
          </ul>
        </div>
        <div>
          <h4>Unduh aplikasi NETRA</h4>
          ${storeLinks()}
        </div>
      </div>
      <div class="d-footer-bottom">
        <span>© 2027 NETRA · Travel eSIM &amp; Connectivity</span>
      </div>
    </div>
  `;
}

// ============================================================================
// PAGE 1: HOME (DESKTOP SPLIT HERO + TRIPMIX + REGIONS + TRIPSYNC TEASER)
// ============================================================================
const popular = POPULAR_DESTINATIONS.map((c) => c.id);
const resetFilters = () =>
  Object.assign(state, {
    filters: {},
    sortBy: 'value',
    compareIds: [],
    destSearch: '',
    homeQuery: '',
  });
resetFilters();

const SEARCH_ALIASES = {
  jp: 'tokyo osaka kyoto japan jepang',
  kr: 'seoul busan korea selatan south korea',
  sg: 'singapore singapura',
  th: 'bangkok phuket thailand',
  sa: 'mekah madinah mecca umroh umrah haji saudi arabia arab saudi',
  ae: 'dubai abu dhabi uae uni emirat arab',
  gb: 'london uk united kingdom inggris england',
  us: 'usa america new york los angeles amerika serikat united states',
  fr: 'paris france prancis',
  it: 'rome milan venice italy italia',
  de: 'berlin munich germany jerman',
  nl: 'amsterdam holland netherlands belanda',
  ch: 'zurich geneva swiss switzerland',
  tr: 'istanbul cappadocia turkey turki',
  au: 'sydney melbourne australia',
  my: 'kuala lumpur penang malaysia',
  cn: 'beijing shanghai guangzhou china tiongkok',
  tw: 'taipei taiwan',
  hk: 'hong kong hongkong',
  vn: 'hanoi ho chi minh vietnam',
};

const regionEnglish = [
  'World',
  'Asia',
  'Europe',
  'Middle East',
  'Americas',
  'Oceania',
  'Africa',
];
const regionName = (name) =>
  regionEnglish[REGIONS.findIndex((r) => r.name === name)] || name;
function matches(query) {
  const q = query.toLowerCase().trim();
  return ALL_COUNTRIES.filter((c) =>
    [
      c.idName,
      c.name,
      c.region,
      c.id,
      SEARCH_ALIASES[c.id] || '',
      regionName(c.region),
    ].some((s) => s.toLowerCase().includes(q)),
  );
}
function flag(c) {
  return `<img class="country-icon" src="${asset(c.flag)}" alt="">`;
}
function destinations(list) {
  return `<div class="tiles">${list
    .map(
      (c) => `<button data-action="pick-home-country" data-id="${c.id}">
    ${flag(c)}<span><b>${esc(c.idName)}</b><small>Mulai ${formatPrice(startingPrice(c))}</small></span>${ICONS.chevronRight}</button>`,
    )
    .join('')}</div>`;
}
function chips() {
  return state.draft
    .map((id) => {
      const c = getCountry(id);
      return `<button type="button" class="country-chip" aria-label="Hapus ${esc(c.idName)}" data-action="toggle-country" data-id="${id}">${flag(c)}${esc(c.idName)}${ICONS.x}</button>`;
    })
    .join('');
}
function showPlans() {
  if (!state.draft.length) return;
  resetFilters();
  state.selectedCountries = [...state.draft];
  goPage('destinations');
}
function searchBox() {
  return `<form class="find" id="travel-search">
    <div class="country-input">${chips()}<label>${ICONS.search}
    <input autocomplete="off" id="d-home-search" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="suggestions" aria-label="Cari destinasi" value="${esc(state.homeQuery)}" placeholder="${state.draft.length ? 'Tambah negara' : 'Cari satu atau beberapa negara'}"></label></div>
    <button class="btn btn--primary">${state.draft.length ? 'Lihat paket (' + state.draft.length + ')' : 'Cari eSIM'}</button>
    <div class="hits" id="suggestions" role="listbox" aria-multiselectable="true" aria-label="Saran destinasi" hidden></div>
  </form>`;
}

function dismissSuggestions(input) {
  const list = document.getElementById('suggestions');
  if (!list || !input) return;
  list.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  input.removeAttribute('aria-activedescendant');
}

function suggest(input) {
  const list = document.getElementById('suggestions');
  const q = input.value.toLowerCase().trim();
  dismissSuggestions(input);
  const rank = (c) => {
    const names = [c.name, c.idName].map((n) => n.toLowerCase());
    const display = (locale.lang === 'en' ? c.name : c.idName).toLowerCase();
    if (display === q) return -2;
    if (display.startsWith(q)) return -1;
    if (names.includes(q)) return 0;
    if (names.some((n) => n.startsWith(q))) return 1;
    if (c.id === q) return 2;
    if (names.some((n) => n.includes(q))) return 3;
    return 4;
  };
  const results = q
    ? matches(q)
        .filter(
          (c) =>
            q.length > 1 ||
            (locale.lang === 'en' ? c.name : c.idName)
              .toLowerCase()
              .includes(q),
        )
        .sort(
          (a, b) =>
            rank(a) - rank(b) ||
            Number(popular.includes(b.id)) - Number(popular.includes(a.id)) ||
            (locale.lang === 'en'
              ? a.name.localeCompare(b.name)
              : a.idName.localeCompare(b.idName)),
        )
    : [...new Set([...state.draft, ...popular])].map(getCountry);
  const options = results.map(
    (
      c,
    ) => `<button type="button" tabindex="-1" data-action="toggle-country" data-id="${c.id}">
 ${flag(c)}<span>${esc(c.idName)}</span><small>Mulai ${formatPrice(startingPrice(c))}</small>
 <i>${state.draft.includes(c.id) ? ICONS.check : ''}</i></button>`,
  );
  if (q.length >= 2) {
    const area = REGIONS.slice(1).find((r) =>
      [r.name, regionName(r.name)].some((n) => n.toLowerCase().startsWith(q)),
    );
    if (area)
      options.push(
        `<button type="button" tabindex="-1" data-action="browse" data-region="${area.name}">${ICONS.globe} Semua negara di ${area.name}</button>`,
      );
  }
  if (!options.length)
    options.push(
      '<button tabindex="-1" type="button" data-action="browse">Tidak ditemukan. Lihat semua destinasi →</button>',
    );
  list.innerHTML = options.join('');
  locale.localize(list);
  Array.from(list.children).forEach((item, i) => {
    item.id = 'suggestion-' + i;
    item.setAttribute('role', 'option');
    item.setAttribute(
      'aria-selected',
      String(state.draft.includes(item.dataset.id)),
    );
  });
  list.scrollTop = 0;
  list.hidden = false;
  input.setAttribute('aria-expanded', 'true');
}

document.addEventListener('click', (e) => {
  if (
    e.target.id === 'd-home-search' &&
    document.getElementById('suggestions').hidden
  )
    suggest(e.target);
});
document.addEventListener('focusin', (e) => {
  if (e.target.id === 'd-home-search') suggest(e.target);
  else if (!e.target.closest('.hits'))
    dismissSuggestions(document.getElementById('d-home-search'));
});
document.addEventListener('pointerdown', (e) => {
  const productNav = navEl.querySelector('.d-nav-products[open]');
  if (productNav && !productNav.contains(e.target)) productNav.open = false;
  if (e.target.closest('.hits button') && e.pointerType === 'mouse')
    e.preventDefault();
  else if (!e.target.closest('.find'))
    dismissSuggestions(document.getElementById('d-home-search'));
});
document.addEventListener('keydown', (e) => {
  const day = e.target.dataset?.day;
  const delta = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 }[
    e.key
  ];
  if (day && delta && scheduleEditor && modalEl.open) {
    e.preventDefault();
    const target = new Date(day + 'T12:00');
    target.setDate(target.getDate() + delta);
    const date = localDay(target);
    if (date < localDay(new Date())) return;
    scheduleEditor.focusDay = date;
    scheduleEditor.month = new Date(
      target.getFullYear(),
      target.getMonth(),
      1,
      12,
    );
    renderScheduleEditor(date);
    return;
  }
  if (e.key === 'Escape') {
    const productNav = navEl.querySelector('.d-nav-products[open]');
    if (productNav) {
      productNav.open = false;
      productNav.querySelector('summary').focus();
      return;
    }
  }
  const input = e.target;
  if (input.id !== 'd-home-search' || e.isComposing) return;
  const list = document.getElementById('suggestions');
  const current = list.querySelector('.highlight');
  if (e.key === 'Backspace' && !input.value && state.draft.length) {
    e.preventDefault();
    input.closest('form').querySelector('.country-chip:last-of-type')?.click();
    return;
  }
  if (e.key === 'Escape') {
    if (list.hidden) input.value = state.homeQuery = '';
    dismissSuggestions(input);
  } else if (e.key === 'Enter' && current && !list.hidden) {
    e.preventDefault();
    current.click();
  } else if (['ArrowUp', 'ArrowDown'].includes(e.key)) {
    e.preventDefault();
    if (list.hidden) suggest(input);
    const items = Array.from(list.children);
    const index = list.hidden ? -1 : items.indexOf(current);
    const next =
      e.key === 'ArrowDown'
        ? (index + 1) % items.length
        : index <= 0
          ? items.length - 1
          : index - 1;
    current?.classList.remove('highlight');
    items[next].classList.add('highlight');
    input.setAttribute('aria-activedescendant', items[next].id);
    items[next].scrollIntoView({ block: 'nearest' });
  }
});
function introStep(step) {
  const pages = [
    [
      lang('Internet di 195 negara', 'Data in 195 countries'),
      lang(
        'Pilih destinasi, beli paket, lalu pindai QR dari HP saat terhubung ke Wi-Fi.',
        'Choose destinations, buy a plan and scan the QR from your phone over Wi-Fi.',
      ),
    ],
    [
      lang('Nomor utama tetap aktif', 'Keep your main number'),
      lang(
        'Pakai NETRA untuk data dan SIM utama untuk panggilan dan SMS.',
        'Use NETRA for data and your main SIM for calls and texts.',
      ),
    ],
    [
      lang('Kirim hadiah', 'Send a gift'),
      lang(
        'Pilih teman atau grup, desain kartu dan tentukan waktu kirim.',
        'Choose a friend or group, design a card and schedule delivery.',
      ),
    ],
  ];
  openModal(
    `<div class="flow"><div class="row"><strong>NETRA · ${step + 1}/3</strong><button data-modal-close aria-label="Tutup">${ICONS.x}</button></div><h2 id="d-modal-title">${pages[step][0]}</h2><p>${pages[step][1]}</p><button class="btn btn--primary" data-action="intro" data-step="${step + 1}">${step === 2 ? 'Cari destinasi' : lang('Lanjut', 'Next')}</button></div>`,
  );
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
function storeLinks() {
  return `<div class="store-badges"><a class="store-badge" href="https://apps.apple.com/id/app/netra-esim-data-travel/id6757425518" target="_blank" rel="noopener"><img src="./apple-store.svg" alt="Download on the App Store" width="120" height="40"></a><a class="store-badge play-badge" href="https://play.google.com/store/apps/details?id=com.nstel.netra&amp;hl=id" target="_blank" rel="noopener"><img src="./google-play.png" alt="Get it on Google Play" width="155" height="60"></a></div>`;
}
function renderAppInfo() {
  return `<section class="container shop"><button class="link-btn" data-action="nav" data-page="home">← Beranda</button>
 <div class="strip navy"><div><small>EKSKLUSIF DI APLIKASI NETRA</small><h1>TripSync</h1>
 <p>Susun rencana perjalanan bersama, tentukan titik kumpul, dan lihat lokasi teman yang memilih untuk berbagi.</p>
 <p>Untuk menggunakan TripSync, unduh NETRA di HP lewat App Store atau Google Play. Pembelian eSIM tetap bisa dilakukan di web.</p>${storeLinks()}</div></div></section>`;
}
function regionCards(active = null) {
  return `<div class="row"><h2>Jelajahi kawasan</h2>${active ? '<button class="link-btn" data-action="set-dest-region">Lihat semua</button>' : ''}</div>
 <div class="region-grid">${REGIONS.map((r) => {
   const key = r.id === 'world' ? '' : r.name;
   return `<button class="region-card" aria-pressed="${key === (active || '')}" data-region="${key}" data-action="${state.page === 'home' ? 'browse' : 'set-dest-region'}">
 <span class="region-icon" style="background:${r.color}"><img src="${asset(r.icon)}" width="24" height="24" alt=""></span>
 <strong>${r.name}</strong>
 <span class="region-count"><span>${r.flags.map((f) => `<img src="${asset(f)}" alt="" width="18" height="18">`).join('')}</span>${r.count} negara</span></button>`;
 }).join('')}</div>`;
}
function sharedCards() {
  return allGifts()
    .map(
      (
        g,
      ) => `<button class="card shared-plan" data-action="shared-usage" data-id="${g.id}" data-find="${esc(`${g.name} ${g.label || ''} ${g.title} ${g.pkg}`.toLowerCase())}">
 <b>${renderFlags(g.countries)} <span translate="no">${esc(g.name)}</span> · ${esc(g.pkg)}</b>
 ${labelBadge(g.label, g.labelColor)}
 <progress value="${g.left}" max="${g.total}"></progress>
 <small>${g.left} / ${g.total} GB · ${g.days} hari tersisa</small>
 <span class="link-btn">Lihat pemakaian →</span></button>`,
    )
    .join('');
}
let disposeCampaignCarousel;

function homeCampaigns() {
  const japan = VOUCHERS.find(({ code }) => code === 'NATARU20');
  const travel = VOUCHERS.find(({ code }) => code === 'NETRA10');
  const campaigns = [
    {
      theme: 'holiday',
      name: 'Holideals',
      title: lang('Promo buat liburanmu', 'Deals for your next getaway'),
      description: lang(
        'Cek voucher NETRA untuk paket travel eSIM.',
        'Explore NETRA vouchers for travel eSIM plans.',
      ),
      action: 'data-action="nav" data-page="promo"',
      cta: lang('Lihat voucher', 'Explore vouchers'),
    },
    {
      theme: 'japan',
      name: japan.code,
      title: lang(
        `Hemat ${japan.percent}% untuk eSIM Jepang`,
        `Save ${japan.percent}% on Japan eSIMs`,
      ),
      description:
        lang('Min. belanja', 'Minimum spend') +
        ' ' +
        formatPrice(japan.minSpend) +
        lang(' · Maks. diskon ', ' · Max. discount ') +
        formatPrice(japan.discountIDR),
      action: `data-action="pick-home-country" data-id="jp" data-voucher="${japan.code}"`,
      cta: lang('Lihat paket Jepang', 'Shop Japan plans'),
    },
    {
      theme: 'travel',
      name: travel.code,
      title: lang('Hemat di trip berikutnya', 'Save on your next trip'),
      description:
        lang('Potongan', 'Save') +
        ' ' +
        formatPrice(travel.discountIDR) +
        lang(
          ' untuk travel eSIM. Min. belanja ',
          ' on travel eSIMs. Minimum spend ',
        ) +
        formatPrice(travel.minSpend) +
        '.',
      action: `data-action="browse" data-voucher="${travel.code}"`,
      cta: lang('Cari paket travel', 'Find travel plans'),
    },
  ];
  return `<section class="home-section" aria-labelledby="home-campaigns">
    <div class="row"><h2 id="home-campaigns">Promo &amp; Event</h2><button class="link-btn" data-action="nav" data-page="promo">Semua promo →</button></div>
      <div class="campaign-carousel" role="group" aria-label="${lang('Promo unggulan', 'Featured deals')}">
        <div class="campaign-stage">${campaigns
          .map(
            (campaign) => `
          <article class="campaign-slide campaign-slide--${campaign.theme}">
            <div class="campaign-copy">
              <p class="campaign-name" translate="no">${campaign.name}</p>
              <h3>${campaign.title}</h3>
              <p>${campaign.description}</p>
              <button class="btn" ${campaign.action}>${campaign.cta} ${ICONS.chevronRight}</button>
            </div>
          </article>`,
          )
          .join('')}</div>
        <div class="campaign-dots" aria-hidden="true">${campaigns.map(() => '<i></i>').join('')}</div>
      </div>
  </section>`;
}

// Match the app carousel: scroll snap, cloned slides at both ends, drag and a 3.8s cadence.
function initCampaignCarousel() {
  disposeCampaignCarousel?.();
  disposeCampaignCarousel = undefined;
  const track = mainEl.querySelector?.('.campaign-stage');
  if (!track) return;

  const originals = Array.from(track.children);
  const dots = Array.from(track.nextElementSibling.children);
  const count = originals.length;
  if (count < 2) return;

  function clone(slide) {
    const duplicate = slide.cloneNode(true);
    duplicate.setAttribute('aria-hidden', 'true');
    duplicate.querySelector('button').tabIndex = -1;
    return duplicate;
  }

  track.prepend(...originals.map(clone));
  track.append(...originals.map(clone));
  const slides = Array.from(track.children);
  const step = () => slides[1].offsetLeft - slides[0].offsetLeft;
  const start = () => count * step();
  const nearest = () => Math.round((track.scrollLeft - start()) / step());
  function updateDots() {
    const index = nearest();
    state.campaignIndex = ((index % count) + count) % count;
    dots.forEach((dot, position) =>
      dot.classList.toggle('is-active', position === state.campaignIndex),
    );
  }
  function jump(left) {
    track.style.scrollSnapType = 'none';
    track.scrollTo({ left, behavior: 'instant' });
    track.style.scrollSnapType = '';
  }
  const place = () => jump(start() + state.campaignIndex * step());
  place();
  updateDots();

  const controller = new AbortController();
  const { signal } = controller;
  let settleTimer;
  let drag;
  let dragged = false;
  let suppressClick = false;
  let pausedUntil = 0;
  const pause = (ms) => {
    pausedUntil = performance.now() + ms;
  };

  function settle() {
    if (drag) return;
    const index = nearest();
    if (index < 0 || index >= count) {
      const offset = index < 0 ? count * step() : -count * step();
      jump(track.scrollLeft + offset);
    }
    updateDots();
  }

  track.addEventListener(
    'scroll',
    () => {
      updateDots();
      clearTimeout(settleTimer);
      settleTimer = setTimeout(settle, 140);
    },
    { passive: true, signal },
  );
  track.addEventListener('scrollend', settle, { signal });
  track.addEventListener('touchstart', () => pause(6000), {
    passive: true,
    signal,
  });
  track.addEventListener('wheel', () => pause(6000), { passive: true, signal });
  track.addEventListener('pointerenter', () => pause(3000), { signal });
  track.addEventListener(
    'pointerdown',
    (event) => {
      if (event.pointerType !== 'mouse' || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, left: track.scrollLeft };
      dragged = false;
      suppressClick = false;
    },
    { signal },
  );
  window.addEventListener(
    'pointermove',
    (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const distance = event.clientX - drag.x;
      if (!dragged && Math.abs(distance) > 6) {
        dragged = true;
        track.style.scrollSnapType = 'none';
        track.classList.add('is-dragging');
      }
      if (dragged) {
        track.scrollLeft = drag.left - distance;
        pause(6000);
      }
    },
    { signal },
  );
  function endDrag(event) {
    if (!drag || event.pointerId !== drag.id) return;
    drag = undefined;
    if (!dragged) return;
    suppressClick = event.type === 'pointerup';
    track.classList.remove('is-dragging');
    track.style.scrollSnapType = '';
    track.scrollTo({ left: start() + nearest() * step(), behavior: 'smooth' });
  }
  window.addEventListener('pointerup', endDrag, { signal });
  window.addEventListener('pointercancel', endDrag, { signal });
  track.addEventListener(
    'click',
    (event) => {
      if (!suppressClick || event.detail === 0) return;
      suppressClick = false;
      event.preventDefault();
      event.stopPropagation();
    },
    { capture: true, signal },
  );

  window.addEventListener('resize', place, { signal });
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const timer = setInterval(() => {
    if (
      reduceMotion.matches ||
      document.hidden ||
      modalEl.open ||
      drag ||
      track.matches(':focus-within') ||
      performance.now() < pausedUntil
    )
      return;
    track.scrollTo({
      left: start() + (nearest() + 1) * step(),
      behavior: 'smooth',
    });
  }, 3800);
  disposeCampaignCarousel = () => {
    controller.abort();
    clearInterval(timer);
    clearTimeout(settleTimer);
  };
}

function homeGuide() {
  const steps = [
    [
      ICONS.mapPin,
      lang('Pilih paket', 'Choose a plan'),
      lang(
        'Pilih negara tujuan, kuota, dan durasi sesuai trip kamu.',
        'Pick your destinations, data allowance, and duration.',
      ),
    ],
    [
      ICONS.wallet,
      lang('Bayar di web', 'Pay online'),
      lang(
        'Checkout dengan QRIS, virtual account, atau kartu.',
        'Check out with QRIS, a virtual account, or a card.',
      ),
    ],
    [
      ICONS.qrSm,
      lang('Pasang eSIM', 'Install your eSIM'),
      lang(
        'Pakai HP untuk scan QR instalasi setelah bayar.',
        'Use your phone to scan the installation QR after payment.',
      ),
    ],
  ];

  return `<section class="home-section" aria-labelledby="home-guide">
    <h2 id="home-guide">Cara menggunakan NETRA</h2>
    <ol class="home-guide">${steps
      .map(
        ([icon, title, description]) => `<li class="card">
      <span class="home-feature-icon" aria-hidden="true">${icon}</span>
      <h3>${title}</h3><p>${description}</p>
    </li>`,
      )
      .join('')}</ol>
  </section>`;
}

function homeProducts() {
  const products = [
    {
      page: 'tripmix',
      title: 'TripMix',
      description: lang('Banyak negara, satu eSIM', 'Many countries, one eSIM'),
      icon: '../assets/icon-tripmix.svg',
    },
    {
      page: 'indonesia',
      title: 'eSIM Indonesia',
      description: lang(
        'Nomor lokal untuk WNI',
        'Local numbers for Indonesians',
      ),
      icon: '../assets/flag-id.png',
    },
    {
      page: 'netra-card',
      title: 'Netra Card',
      description: lang(
        'Adaptor eSIM untuk Android',
        'eSIM adapter for Android',
      ),
      icon: '../assets/netra2027-mark.png',
    },
  ];
  return `<section class="home-products" aria-labelledby="home-products-heading">
    <h2 id="home-products-heading">${lang('Jelajahi produk NETRA', 'Explore NETRA products')}</h2>
    <div class="home-product-grid">${products
      .map(
        (
          product,
        ) => `<button type="button" class="home-product" data-action="nav" data-page="${product.page}">
      <span class="home-product-icon home-product-icon--${product.page}" aria-hidden="true"><img src="${product.icon}" alt="" width="32" height="32"></span>
      <span class="home-product-copy"><strong>${product.title}</strong><span>${product.description}</span></span>
      ${ICONS.chevronRight}
    </button>`,
      )
      .join('')}</div>
  </section>`;
}

function renderHome() {
  const active =
    state.signedIn &&
    (state.esims.find((x) => x.primary) ||
      state.esims.find((x) => x.status === 'Active'));
  return `<section class="sky"><div class="container"><div class="intro">
    <span class="kicker">TRAVEL eSIM &nbsp; / &nbsp; ${ALL_COUNTRIES.length} NEGARA</span>
    <h1>Mau ke mana <em>kali ini?</em></h1>
    <p>Beli eSIM di sini, lalu pindai QR lewat HP.</p>
    <div class="route"><span>${ICONS.mapPin} Cari destinasi</span><button data-action="nav" data-page="tripmix">${ICONS.layers} Rakit sendiri · TripMix ${ICONS.chevronRight}</button></div>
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
    ${homeProducts()}
    ${
      active
        ? `<div class="row"><h2>My eSIM</h2><button class="link-btn" data-action="own-list">Lihat semua →</button></div>
<div class="d-grid-3"><div class="card shared-plan"><b>${esc(active.label)} · ${active.status}</b>
<progress value="${active.quotaLeftGB}" max="${active.quotaTotalGB}"></progress>
<small>${active.quotaLeftGB} / ${active.quotaTotalGB} GB · ${active.daysLeft} hari tersisa</small>
<div class="row"><button class="link-btn" data-action="own-list">My eSIM →</button>
${active.status === 'Active' ? `<button class="link-btn" data-action="open-topup-modal" data-esim-id="${active.id}">Isi ulang</button>` : ''}</div></div>${sharedCards()}</div>`
        : ''
    }
    <div class="row"><h2>Destinasi populer</h2><button class="link-btn" data-action="browse">Semua destinasi →</button></div>
    ${destinations(popular.map(getCountry))}
    ${regionCards()}
    ${homeCampaigns()}
    ${homeGuide()}
    <div class="row"><h2>Bantuan eSIM</h2><button class="link-btn" data-action="device">Cek HP →</button></div>${help()}
  </div>`;
}
function countryResults() {
  const q = state.destSearch.trim();
  const region = q ? null : state.selectedRegion;
  const list = matches(q).filter((c) => !region || c.region === region);
  const groups = REGIONS.slice(1)
    .map((r) => {
      const rows = list.filter((x) => x.region === r.name);
      return rows.length
        ? `<section class="country-group"><h3><i style="background:${r.color}"></i>${r.name} · ${rows.length}</h3>
  <div>${rows.map((c) => `<button data-action="toggle-country" data-id="${c.id}" aria-pressed="${state.draft.includes(c.id)}">${flag(c)}${esc(c.idName)}<span>${ICONS.check}</span></button>`).join('')}</div></section>`
        : '';
    })
    .join('');
  return `${q ? '' : `<div class="quick">Populer ${POPULAR_DESTINATIONS.map((c) => `<button data-action="toggle-country" data-id="${c.id}" aria-pressed="${state.draft.includes(c.id)}">${flag(c)}${esc(c.idName)}</button>`).join('')}</div>${regionCards(region)}`}
 <div class="list-heading"><strong role="status">${q ? 'Hasil pencarian' : region || 'Semua negara'} · ${list.length}</strong><span>Pilih satu atau beberapa negara</span></div>
 ${groups || '<div class="card">Destinasi tidak ditemukan. <button class="link-btn" data-action="browse">Hapus pencarian dan filter</button></div>'}`;
}
function renderBrowse() {
  return `<div class="container shop explorer"><div class="row"><h1>Cari destinasi</h1><label class="country-search">${ICONS.search}<input type="search" id="d-dest-search" aria-label="Nama negara" placeholder="Cari negara atau kota" value="${esc(state.destSearch)}"></label></div>
 <div id="country-results">${countryResults()}</div>
 <div class="country-bar"><div>${chips() || 'Pilih satu atau beberapa negara'}</div><button class="btn btn--primary" data-action="show-plans" ${state.draft.length ? '' : 'disabled'}>${state.draft.length ? 'Lihat paket untuk ' + state.draft.length + ' negara' : 'Pilih minimal 1 negara'}</button></div></div>`;
}
function filterField(key, title, options) {
  return `<label>${title}<select data-filter="${key}">${Object.entries(options)
    .map(
      ([val, name]) =>
        `<option value="${val}" ${(state.filters[key] || '0') === val ? 'selected' : ''}>${name}</option>`,
    )
    .join('')}</select></label>`;
}
function offerGroups(plans, card) {
  const mine = plans.filter((p) => !p.regional);
  const wider = plans.filter((p) => p.regional);
  if (state.sortBy === 'value')
    wider.sort(
      (a, b) => a.countryCount - b.countryCount || a.priceIDR - b.priceIDR,
    );
  const names = state.selectedCountries
    .map((id) => lang(getCountry(id).idName, getCountry(id).name))
    .join(' + ');
  const group = (title, list) =>
    list.length
      ? `<h2 class="offer-group">${esc(title)}</h2>${list.map(card).join('')}`
      : '';
  return (
    group(lang('Paket ' + names, names + ' plans'), mine) +
    group(
      state.selectedCountries.length === 1
        ? lang('Tambah negara lain', 'Add more countries')
        : lang('Cakupan lebih luas', 'Wider coverage'),
      wider,
    )
  );
}

function renderDestinations() {
  const c = getCountry(state.selectedCountries[0]);
  const plans = getFilteredPlans();
  const all = getPlansForSelection();
  const lowest = Math.min(...all.map((p) => p.priceIDR));
  const unit = Math.min(...all.map((p) => p.priceIDR / p.quotaGB));
  const ids = state.compareIds;
  const offerCard = (p) => `<article class="card offer">
    <div class="row"><b>${esc(p.title)}</b>${p.priceIDR / p.quotaGB === unit ? '<small>Termurah/GB</small>' : p.priceIDR === lowest ? '<small>Harga terendah</small>' : ''}</div>
    <div class="spec"><h2 class="quota">${p.quotaLabel}</h2><span>${ICONS.calendar} ${p.days} hari</span></div>
    <p>${ICONS.signal} ${p.network} · ${esc(p.operators)}</p>
    <p>${ICONS.wifi} ${p.hotspot ? 'Hotspot' : 'Tanpa hotspot'} &nbsp; · &nbsp; Bisa isi ulang</p>
    <div class="cost"><strong>${formatPrice(p.priceIDR)}</strong><span>${formatPrice(p.priceIDR / p.quotaGB)}/GB</span></div>
    <div class="row"><button class="pick" data-action="toggle-compare-id" aria-pressed="${ids.includes(p.id)}" data-plan-id="${p.id}"><span>${ICONS.check}</span>Bandingkan</button><button class="btn btn--primary btn--sm" data-action="open-plan-modal" data-plan-id="${p.id}">${lang('Lihat paket', 'View plan')} ${ICONS.chevronRight}</button></div></article>`;
  return `<div class="container shop">
  <div class="row country-head"><h1>${renderFlags(state.selectedCountries)} eSIM ${state.selectedCountries.map((id) => esc(getCountry(id).idName)).join(' + ')}</h1><button class="link-btn" data-action="browse">Ubah destinasi →</button></div>
  <div class="catalog"><aside class="card filters d-sticky-col">
    <div class="row"><b>Filter paket</b><button class="link-btn" data-action="clear">Reset</button></div>
    ${filterField('type', 'Jenis paket', { 0: 'Semua paket', local: state.selectedCountries.length > 1 ? 'Negara pilihan' : 'Lokal', region: 'Regional' })}
    ${filterField('days', 'Lama perjalanan', { 0: 'Semua durasi', 7: '7 hari atau lebih', 15: '15 hari atau lebih', 30: '30 hari atau lebih' })}
    ${filterField('gb', 'Kuota minimum', { 0: 'Semua kuota', 5: '5 GB', 10: '10 GB', 20: '20 GB' })}
    ${filterField('budget', 'Harga maksimal', { 0: 'Semua harga', ...Object.fromEntries([100000, 150000, 200000, 300000].map((n) => [n, formatPrice(n)])) })}
    ${filterField('net', 'Jaringan', { 0: 'Semua jaringan', '4G': '4G', '5G': '5G' })}
    ${['hotspot', 'topup'].map((k) => `<label><input type="checkbox" data-filter="${k}" ${state.filters[k] ? 'checked' : ''}> ${k === 'hotspot' ? 'Bisa hotspot' : 'Bisa isi ulang'}</label>`).join('')}
  </aside>
  <div class="results">
  <button type="button" data-action="nav" data-page="tripmix" class="catalog-tripmix">
    <span class="catalog-tripmix-icon" aria-hidden="true"><img src="../assets/icon-tripmix.svg" alt="" width="28" height="30"></span>
    <span class="catalog-tripmix-copy"><strong>${lang('TripMix: rakit satu eSIM untuk semua negara tujuanmu', 'TripMix: build one eSIM for all your countries')}</strong><span>${lang('Kamu pilih negaranya, kuotanya, dan berapa hari. Nggak perlu beli eSIM per negara.', 'You choose the countries, how much data and how many days. No separate eSIM for each country.')}</span></span>
    <span class="catalog-tripmix-cta">${lang('Rakit paketku', 'Build my plan')} ${ICONS.chevronRight}</span>
  </button>
  <div class="row toolbar"><b aria-live="polite">${plans.length} paket</b>
  <select aria-label="Urutkan paket" id="d-plan-sort">${Object.entries({
    value: 'Termurah per GB',
    'price-asc': 'Harga terendah',
    'price-desc': 'Harga tertinggi',
    'quota-desc': 'Kuota terbesar',
    'quota-asc': 'Kuota terkecil',
    'days-desc': 'Durasi terlama',
  })
    .map(
      ([k, v]) =>
        `<option value="${k}" ${state.sortBy === k ? 'selected' : ''}>${v}</option>`,
    )
    .join('')}</select></div>
  <div class="offers">${offerGroups(plans, offerCard) || '<div class="card">Belum ada paket yang cocok. <button data-action="clear" class="link-btn">Reset filter</button></div>'}</div>
    ${
      ids.length
        ? `<div class="compare-tray" aria-label="Pilihan perbandingan">
    ${ids
      .map((id) => {
        const p = all.find((x) => x.id === id);
        return `<button data-action="toggle-compare-id" data-plan-id="${id}" aria-label="Hapus ${p.title} ${p.quotaLabel}"><span>${esc(p.title)} · ${p.quotaLabel}<small>${p.days} hari · ${formatPrice(p.priceIDR)}</small></span>${ICONS.x}</button>`;
      })
      .join('')}
    ${ids.length === 1 ? '<span role="status">Pilih satu paket lagi</span>' : ''}
    <button class="btn btn--lime" data-action="open-compare-modal" ${ids.length === 2 ? '' : 'disabled'}>Bandingkan (${ids.length}/2)</button></div>`
        : ''
    }
    </div></div></div>`;
}
function renderDetail() {
  const plan = getPlan();
  return `<section class="container match-page regular-plan">
    <button class="link-btn match-back" data-action="nav" data-page="destinations">${ICONS.chevronLeft} Kembali ke paket</button>
    <h1>${esc(plan.title)}</h1>
    <div class="match-layout">
      <div>
        <div class="card match-plan">
          <h2>${lang('Paket Travel eSIM', 'Travel eSIM plan')}</h2>
          ${planStats(plan.quotaLabel, plan.days, plan.network)}
          <p class="regular-plan-note">Internet khusus data ${plan.hotspot ? 'dengan' : 'tanpa'} hotspot. Bisa isi ulang. Masa aktif dimulai saat pertama terhubung ke jaringan tujuan.</p>
          <details class="regular-coverage" open>
            <summary>Cakupan dan operator (${plan.countryCount} negara)</summary>
            <ul class="coverage">
              ${plan.coverageList
                .map(
                  (row) => `<li>
                ${flag(row)}<span><strong>${esc(row.country)}</strong><small>${esc(row.net)}</small></span>
              </li>`,
                )
                .join('')}
            </ul>
          </details>
        </div>
        <section class="regular-plan-help">
          <h2>Panduan dan bantuan</h2>${help()}
        </section>
      </div>
      <aside class="card match-purchase" aria-label="${lang('Harga dan pembelian', 'Price and purchase')}">
        <span>${lang('Harga paket', 'Plan price')}</span>
        <strong class="match-price">${formatPrice(plan.priceIDR)}</strong>
        <p class="regular-price-rate">${formatPrice(plan.priceIDR / plan.quotaGB)}/GB</p>
        <p class="regular-plan-note">${lang('QR instalasi tersedia setelah pembayaran.', 'Your installation QR is available after payment.')}</p>
        <button class="btn btn--primary btn--full" data-action="buy-plan-now" data-plan-id="${esc(plan.id)}">Beli sekarang</button>
        <button class="btn btn--secondary btn--full" data-action="gift-plan" data-plan-id="${esc(plan.id)}">${ICONS.gift} ${lang('Kirim sebagai hadiah', 'Send as a gift')}</button>
        <button class="btn btn--soft btn--full" data-action="add-plan-cart" data-plan-id="${esc(plan.id)}">${ICONS.bagPlus} Tambah ke keranjang</button>
        <button class="link-btn" data-action="device">${ICONS.phone} Cek kompatibilitas HP →</button>
      </aside>
    </div>
  </section>`;
}

function tripDaily(tm) {
  const daily = (tm.dataGB / tm.days).toFixed(1);
  return lang(
    `Sekitar <strong>${daily} GB/hari</strong> selama ${tm.days} hari untuk peta, media sosial, dan video call.`,
    `About <strong>${daily} GB/day</strong> for ${tm.days} ${tm.days === 1 ? 'day' : 'days'} for maps, social media and video calls.`,
  );
}
// Preserve native pointer capture and keyboard focus throughout a drag.
function syncTripRange(kind, value) {
  const tm = state.tripmix;
  const input = document.getElementById('d-tm-' + kind + '-slider');
  input.value = value;
  const n = input.valueAsNumber;
  const data = kind === 'data';
  tm[data ? 'dataGB' : 'days'] = n;
  input.style.setProperty(
    '--pct',
    (100 * (n - input.min)) / (input.max - input.min) + '%',
  );
  const label = locale.text(n + (data ? ' GB' : ' hari'));
  input.setAttribute('aria-valuetext', label);
  document.getElementById('d-tm-' + kind + '-val').textContent = label;
  document.getElementById('tm-summary-' + kind).textContent = data
    ? label
    : locale.text('selama ' + tm.days + ' hari');
  document.getElementById('tm-daily').innerHTML = tripDaily(tm);
  document.getElementById('tm-recommendation').textContent = locale.text(
    `Rekomendasi · ${tm.dataGB + 5} GB · ${tm.days + 1} hari`,
  );
  input.nextElementSibling.querySelectorAll('button').forEach((button) => {
    const selected = Number(button.dataset.val) === n;
    button.classList.toggle('is-active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });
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
            <h2>${lang('Rakit paket data sendiri', 'Build your own data plan')}</h2>
            <p>${lang('Dengan TripMix, pilih negara, kuota, dan durasi untuk satu eSIM 5G.', 'With TripMix, choose countries, data and days for one 5G eSIM.')}</p>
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
              <input aria-label="Berapa kuota yang kamu butuhkan?" id="d-tm-data-slider" class="d-slider" type="range" min="3" max="50" value="${tm.dataGB}" style="--pct:${dataPct}%">
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${[3, 5, 10, 20, 30, 50]
                  .map(
                    (v) => `
                  <button type="button" aria-pressed="${tm.dataGB === v}" class="pill-btn ${tm.dataGB === v ? 'is-active' : ''}" data-action="tm-set-gb" data-val="${v}">${v} GB</button>
                `,
                  )
                  .join('')}
              </div>
              <small id="tm-daily" style="font-size:13px;color:var(--text-secondary)">${tripDaily(tm)}</small>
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
              <input aria-label="Berapa lama perjalananmu?" id="d-tm-days-slider" class="d-slider" type="range" min="1" max="30" value="${tm.days}" style="--pct:${daysPct}%">
              <div style="display:flex;gap:8px;flex-wrap:wrap">
                ${[3, 7, 14, 21, 30]
                  .map(
                    (v) => `
                  <button type="button" aria-pressed="${tm.days === v}" class="pill-btn ${tm.days === v ? 'is-active' : ''}" data-action="tm-set-days" data-val="${v}">${v} hari</button>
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
                <span class="badge badge--lime">PAKET TRIPMIX</span><small id="tm-recommendation">Rekomendasi · ${tm.dataGB + 5} GB · ${tm.days + 1} hari</small>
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
                  <strong id="tm-summary-data" style="font-size:34px;font-weight:900">${tm.dataGB} GB</strong>
                  <span id="tm-summary-days" style="font-size:16px;opacity:.9">selama ${tm.days} hari</span>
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
                <button type="button" class="btn btn--lime btn--full" ${tm.countries.length ? '' : 'disabled'} data-action="nav" data-page="match">Lihat rekomendasi</button>
                <button type="button" class="btn btn--secondary btn--full" style="background:rgba(255,255,255,.12);color:#fff;border-color:rgba(255,255,255,.25)" ${tm.countries.length ? '' : 'disabled'} data-action="add-tripmix-cart">Tambah ke keranjang</button>
              </div>
            </div>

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
  const numbers = (
    INDONESIA_PLANS.find((p) => p.id === state.selectedIdPlanId) ||
    INDONESIA_PLANS[0]
  ).numbers
    .slice()
    .filter((n) => {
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
                      <div><strong style="font-size:26px;font-weight:900">${p.quotaLabel}</strong> <span style="color:var(--text-secondary)">${p.days} hari</span></div>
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
              <button type="button" class="pill-btn ${state.idNumFilter === 'ends88' ? 'is-active' : ''}" style="height:30px;font-size:12px" data-action="set-id-num-filter" data-val="ends88">Akhiran 88</button><button class="link-btn" data-action="shuffle">${lang('Acak nomor', 'Shuffle numbers')}</button>
            </div>

            <div class="d-grid-2" style="gap:8px">
              ${!numbers.length ? lang('Nomor tidak ditemukan', 'No matching numbers') : ''}${numbers
                .slice(state.numberOffset % numbers.length)
                .concat(numbers.slice(0, state.numberOffset % numbers.length))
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
<button class="btn btn--soft btn--full" data-action="local-cart">Tambah ke keranjang</button>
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
          <div class="card" style="background:linear-gradient(155deg,#ece8ff 0%,#e3f8f0 100%);padding:36px;text-align:center;position:relative">
            <span class="badge badge--ink" style="position:absolute;top:20px;left:20px">Physical SIM Adapter</span>
            <img src="../assets/netra-card-hero.png" alt="Netra Card Adapter" style="max-height:280px;margin:0 auto;object-fit:contain">
          </div>

          <div style="display:flex;flex-direction:column;gap:14px">
            <span class="badge badge--lime" style="align-self:flex-start">SAVE 10% · FREE DELIVERY WITH FREEONGKIR</span>
            <h1 style="font-size:38px;font-weight:900;letter-spacing:-0.02em">Netra Card</h1><button class="link-btn" data-action="manage-card">${lang('Kelola profil', 'Manage profiles')} →</button>
            <p style="font-size:16px;color:var(--text-secondary);line-height:1.55">
              Use NETRA travel &amp; local eSIMs on Android phones, tablets, or MiFi routers without built-in eSIM hardware. Store and switch up to 5 eSIM profiles offline.
            </p>
            <div style="display:flex;align-items:baseline;gap:12px">
              <strong style="font-size:32px;font-weight:900;color:var(--brand-primary-strong)">${formatPrice(cardTotal())}</strong>
              <span style="text-decoration:line-through;color:var(--text-tertiary);font-size:16px">${formatPrice(390000 * state.ncQty + (state.ncBundle ? 35000 : 0))}</span>
            </div>

            <div style="background:var(--status-warn-soft);border-radius:16px;padding:14px 16px;display:flex;align-items:center;gap:12px">
              <span style="color:var(--status-warn)">${ICONS.phone}</span>
              <div style="font-size:13.5px">
                <strong style="display:block;color:var(--text-ink)">Android Only (SIM Slot Required)</strong>
                <span style="color:var(--text-secondary)">Write &amp; switch profiles via the NETRA Android App. Not needed for eSIM-ready iPhones.</span>
              </div>
            </div>

            <div class="cart-line"><span>Jumlah kartu</span><button data-action="nc-qty" data-delta="-1">−</button>${state.ncQty}<button data-action="nc-qty" data-delta="1">+</button></div>
            <label><input type="checkbox" data-action="nc-bundle" ${state.ncBundle ? 'checked' : ''}> Tambah Telkomsel 3 GB · ${formatPrice(35000)}</label>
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
                        ? `<button type="button" class="btn btn--primary btn--xs" data-action="deal" data-code="${esc(v.code)}">${ICONS.tag} Gunakan</button>`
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
const lang = (id, en) => (locale.lang === 'en' ? en : id);
const palette = [
  '#7ee2be',
  '#7960eb',
  '#c084fc',
  '#f472b6',
  '#fbbf24',
  '#6ee7b7',
];
function personalFields(x) {
  return `<div class="personal"><label>${lang('Nama eSIM (opsional)', 'eSIM name (optional)')}<input class="input-box" maxlength="25" data-custom="name" placeholder="Japan Trip" value="${esc(x.name)}"></label>
 <div class="tools">${palette.map((c, i) => `<button class="swatch" style="background:${c}" aria-label="${lang('Warna', 'Color')} ${i + 1}" aria-pressed="${x.color === c}" data-action="swatch" data-value="${c}">${x.color === c ? ICONS.check : ''}</button>`).join('')}</div>
 <label class="primary-choice"><input type="checkbox" class="purchase-check" data-custom="primary" ${x.primary ? 'checked' : ''}> Jadikan utama</label></div>`;
}
function editLabel() {
  openModal(
    `<div class="flow"><div class="row"><h2 id="d-modal-title">${lang('Edit label', 'Edit label')}</h2><button data-modal-close aria-label="Tutup">${ICONS.x}</button></div>${personalFields(state.editing)}<button class="btn btn--primary" data-action="save-label">${lang('Simpan', 'Save')}</button></div>`,
  );
}
function filters(key, values) {
  return `<div class="tools">${values.map((v) => `<button data-action="filter-view" data-key="${key}" data-value="${v}" aria-pressed="${state[key] === v}">${v}</button>`).join('')}</div>`;
}
function transactions() {
  const q = state.txSearch.trim().toLowerCase();
  const rows = state.history.filter(
    (t) =>
      (state.txFilter === 'All' || t.status === state.txFilter) &&
      (t.title + ' ' + t.id).toLowerCase().includes(q),
  );
  return (
    rows
      .map(
        (t) =>
          `<button class="profile-item" data-action="invoice" data-id="${esc(t.id)}">
            <span class="profile-icon" aria-hidden="true">${ICONS[t.icon] || ICONS.receipt}</span>
            <span class="profile-item-copy"><strong>${esc(t.title)}</strong><small>${esc(t.id)}<span class="profile-item-date"> · ${esc(t.date)}</span></small></span>
            <span class="profile-item-value"><strong>${formatPrice(t.amountIDR)}</strong><span class="badge ${esc(t.statusClass || (t.status === 'Paid' ? 'badge--success' : 'badge--blue'))}">${esc(t.status)}</span></span>
            <span class="profile-arrow" aria-hidden="true">${ICONS.chevronRight}</span>
          </button>`,
      )
      .join('') ||
    `<p class="profile-empty">${lang('Transaksi tidak ditemukan.', 'No matching transactions.')}</p>`
  );
}
function invoice(id) {
  const active = state.esims.find((x) => x.id === state.activeEsimId);
  const order = state.history.find(
    (t) =>
      t.id ===
      (id ||
        active?.order ||
        (active?.id === 'esim-jp-1' ? 'NTX-20261218-0042' : '')),
  );
  if (!order) {
    showToast(
      lang(
        'Faktur demo belum tersedia untuk eSIM ini.',
        'No demo invoice is available for this eSIM.',
      ),
    );
    return;
  }
  openModal(
    `<div class="row"><h2 id="d-modal-title">Detail transaksi</h2><button data-modal-close>Tutup</button></div><div class="receipt"><p>${esc(order.id)} · ${esc(order.status)}</p><h3>${esc(order.title)}</h3><p>${esc(order.spec)} · ${esc(order.method)}</p><strong>${formatPrice(order.amountIDR)}</strong></div>${order.status === 'Waiting' ? '<button class="btn btn--primary" data-action="resume">' + lang('Lanjut bayar', 'Continue payment') + '</button>' : ''}<button class="btn btn--primary" data-action="print">Cetak / Simpan PDF</button>`,
  );
}
function profileNotifications(unread) {
  const alerts = state.alerts.filter(
    (notice) =>
      state.notifFilter === 'All' || state.notifFilter === notice.category,
  );
  return `<div class="profile-list-toolbar">
    ${filters('notifFilter', ['All', 'My eSIM', 'Orders', 'Offers'])}
    <button class="link-btn" data-action="read-all" ${unread ? '' : 'disabled'}>Tandai semua dibaca</button>
  </div>
  <div class="profile-list">${
    alerts.length
      ? alerts
          .map(
            (notice) => `
    <button class="profile-item profile-notice" data-action="notice" data-id="${esc(notice.id)}">
      <span class="profile-icon" aria-hidden="true">${ICONS[notice.icon] || ICONS.bell}</span>
      <span class="profile-item-copy"><strong>${esc(notice.title)}</strong><small>${esc(notice.body)}</small></span>
      <span class="profile-notice-time">${esc(notice.time)}${notice.unread ? `<span class="profile-unread-dot" role="img" aria-label="${lang('Belum dibaca', 'Unread')}"></span>` : ''}</span>
      <span class="profile-arrow" aria-hidden="true">${ICONS.chevronRight}</span>
    </button>`,
          )
          .join('')
      : `<p class="profile-empty">${lang('Belum ada notifikasi di kategori ini.', 'No notifications in this category.')}</p>`
  }</div>`;
}

function renderAccount() {
  const { name, email } = state.user;
  const initial = [...name.trim()][0]?.toLocaleUpperCase() || 'N';
  const unread = state.alerts.filter((notice) => notice.unread).length;
  const showTransactions = state.profileView === 'transactions';
  const themes = [
    // ['default', lang('Standar', 'Default')],
    ['dark', lang('Gelap', 'Dark')],
    ['glass', 'Glass'],
  ];
  return `<div class="container profile-page">
    <header class="profile-heading"><h1>Profil</h1><button class="link-btn" data-action="logout">Keluar</button></header>
    <section class="card profile-identity" aria-label="${lang('Informasi akun', 'Account details')}">
      <span class="profile-avatar" aria-hidden="true" translate="no">${esc(initial)}</span>
      <div class="profile-person">
        <h2 translate="no">${esc(name)}</h2>
        <p translate="no">${esc(email)}</p>
        <span class="profile-provider">Masuk dengan ${esc(state.provider)} · Akun demo</span>
      </div>
      <button class="btn btn--secondary" data-action="edit-profile">${ICONS.edit} Edit profil</button>
    </section>

    <div class="profile-layout">
      <section class="card profile-activity" aria-labelledby="profile-activity">
        <h2 id="profile-activity">${lang('Aktivitas akun', 'Account activity')}</h2>
        <div class="profile-views" role="group" aria-label="${lang('Aktivitas akun', 'Account activity')}">
          <button data-action="profile-view" data-view="transactions" aria-pressed="${showTransactions}">${ICONS.receipt} Riwayat transaksi</button>
          <button data-action="profile-view" data-view="notifications" aria-pressed="${!showTransactions}">${ICONS.bell} Notifikasi ${unread ? `<span class="profile-count">${unread}</span>` : ''}</button>
        </div>
        ${
          showTransactions
            ? `<div class="profile-list-toolbar">
          <label class="profile-search">${ICONS.search}<input class="input-box" type="search" id="tx-query" aria-label="${lang('Cari transaksi', 'Search transactions')}" value="${esc(state.txSearch)}" placeholder="${lang('Cari paket atau ID transaksi', 'Search plan or order ID')}"></label>
          ${filters('txFilter', ['All', 'Paid', 'Waiting', 'Failed', 'Refunded'])}
        </div><div class="profile-list" id="tx-results">${transactions()}</div>`
            : profileNotifications(unread)
        }
      </section>

      <aside class="profile-sidebar">
        <section class="card profile-preferences">
          <h2>${lang('Preferensi', 'Preferences')}</h2>
          <label><span>${lang('Tema', 'Theme')}</span><select class="input-box" id="desk-theme">${themes.map(([value, label]) => `<option value="${value}" ${state.theme === value ? 'selected' : ''}>${label}</option>`).join('')}</select></label>
          <label><span>${lang('Ingatkan saat sisa kuota', 'Low data alert')}</span><select class="input-box" id="threshold">${[5, 10, 20].map((n) => `<option value="${n}" ${n === state.threshold ? 'selected' : ''}>${n}%</option>`).join('')}</select></label>
          <label class="profile-biometric"><span>${lang('Login biometrik', 'Biometric login')}<small>Simulasi</small></span><input type="checkbox" id="demo-biometric" ${state.biometric ? 'checked' : ''}></label>
        </section>
        <section class="card profile-shortcuts">
          <h2>${lang('Bantuan dan promo', 'Help and deals')}</h2>
          <button data-action="device">${ICONS.phone}<span>Cek kompatibilitas HP</span>${ICONS.chevronRight}</button>
          <button data-action="nav" data-page="help">${ICONS.help}<span>Bantuan eSIM</span>${ICONS.chevronRight}</button>
          <button data-action="nav" data-page="promo">${ICONS.tag}<span>Promo</span>${ICONS.chevronRight}</button>
        </section>
      </aside>
    </div>
  </div>`;
}
function renderMyEsim() {
  const visible = state.esims.filter(
    (e) => state.esimFilter === 'All' || e.status === state.esimFilter,
  );
  if (visible.length && !visible.some((e) => e.id === state.activeEsimId))
    state.activeEsimId = visible[0].id;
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
              {
                id: 'sent',
                label: `Hadiah terkirim (${1 + allGifts().length + state.sent.length})`,
              },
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
          ${filters('esimFilter', ['All', 'Active', 'Waiting for payment', 'Preparing', 'Siap dipasang', 'Expired'])}
${visible.length ? '' : lang('Belum ada eSIM dengan status ini.', 'No eSIMs with this status.')}
<div class="d-grid-master" style="${visible.length ? '' : 'display:none'}">
            <!-- Left eSIM List -->
            <div style="display:flex;flex-direction:column;gap:12px">
              ${visible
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
                      <span class="badge" style="background:${e.labelBg};color:#1b0067">${esc(e.label)}</span>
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
${
  ['Preparing', 'Waiting for payment', 'Expired'].includes(active.status)
    ? `<div class="card flow"><h2>${esc(active.name)}</h2><strong>${active.status}</strong><p>${active.quotaTotalGB} GB · ${active.daysTotal} hari</p>${active.status === 'Expired' ? '' : `<button class="btn btn--primary" data-action="${active.status === 'Preparing' ? 'activate' : 'resume'}">${active.status === 'Preparing' ? lang('Aktifkan eSIM', 'Activate eSIM') : lang('Lanjut bayar', 'Continue payment')}</button>`}</div>`
    : `
<button class="link-btn" data-action="edit-label">${lang('Edit nama dan warna', 'Edit name and color')}</button>
              <div style="background:var(--hero-gradient);color:#fff;border-radius:26px;padding:28px;display:grid;grid-template-columns:200px 1fr;gap:28px;align-items:center">
                <div style="position:relative;width:190px;height:190px;display:grid;place-items:center;margin:0 auto">
                  ${renderDonutRing({ pct, size: 190, thickness: 16, fillColor: '#7ee2be', trackColor: 'rgba(255,255,255,0.22)' })}
                  <div style="position:absolute;text-align:center">
                    <strong style="display:block;font-size:32px;font-weight:900;line-height:1.05">${active.quotaLeftGB.toFixed(1)} GB</strong>
                    <small style="font-size:13px;opacity:.88">tersisa dari ${active.quotaTotalGB} GB</small>
                  </div>
                </div>

                <div style="display:flex;flex-direction:column;gap:12px">
                  <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
                    <span class="badge" style="background:${active.labelBg};color:#1b0067">${esc(active.label)}</span>
                    ${active.primary ? `<span class="badge badge--ink">eSIM utama</span>` : ''}
                    <span class="badge badge--lime">${active.status}</span>
                  </div>
                  <h3 style="font-size:24px;font-weight:900">${esc(active.name)}</h3>
                  <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
                    <div style="background:rgba(255,255,255,.14);border-radius:14px;padding:12px"><small style="opacity:.85">Sisa hari</small><strong style="display:block;font-size:19px">${active.daysLeft} dari ${active.daysTotal}</strong></div>
                    <div style="background:rgba(255,255,255,.14);border-radius:14px;padding:12px"><small style="opacity:.85">Berlaku hingga</small><strong style="display:block;font-size:19px">${esc(active.until)}</strong></div>
                  </div>
                  ${active.status === 'Siap dipasang' ? `<button class="btn btn--lime" data-action="activate">${lang('Simulasikan aktivasi', 'Simulate activation')}</button>` : ''}
                  <div style="display:flex;gap:10px;margin-top:4px;flex-wrap:wrap">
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
                  <button class="link-btn" data-action="usage">Lihat pemakaian</button>
              <button type="button" class="btn btn--soft btn--sm" style="margin-top:auto" data-action="download-receipt">${ICONS.download} Lihat faktur</button>
                </div>
              </div>
`
}
            </div>
          </div>
        `
            : state.myEsimTab === 'received'
              ? `
          <div class="card" style="max-width:680px;display:flex;flex-direction:column;gap:14px">
            <div style="display:flex;justify-content:space-between"><span class="badge badge--lime">Gift from Budi Santoso</span><span class="badge badge--blue">Ready to install</span></div>
            <div style="display:flex;align-items:center;gap:14px">${renderFlags(['sg'])}<div><strong style="font-size:18px">Singapore 5G · 10 GB · 15 days</strong><p style="color:var(--text-secondary);font-size:14px">“Have an awesome business trip in SG!”</p></div></div>
            <div style="display:flex;gap:10px"><button type="button" class="btn btn--primary btn--sm" data-action="open-qr-modal">Lihat QR instalasi</button><button class="link-btn" data-action="view-gift">${lang('Lihat kartu', 'View card')}</button><button type="button" class="btn btn--secondary btn--sm" data-action="thanks" ${state.thanked ? 'disabled' : ''}>${state.thanked ? '✓ ' : ''}Say thanks</button></div>
          </div>
        `
              : state.myEsimTab === 'sent'
                ? sentTab()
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
                <small style="font-size:12px;color:var(--text-tertiary)"><button class="link-btn" data-action="nc-active" data-id="${np.id}" ${np.active ? 'disabled' : ''}>${np.active ? 'Profil aktif' : 'Aktifkan profil'}</button></small>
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
function sentTab() {
  const q = state.sentQuery.trim().toLowerCase();
  const mine = state.sent
    .map(
      (g, index) =>
        `<div class="card sent-card" data-find="${esc(`${g.name} ${g.label} ${g.title}`.toLowerCase())}">
      <div class="row"><strong translate="no">${esc(g.name)}</strong>${labelBadge(g.label, g.color)}</div>
      <small translate="no">${esc(g.email)}</small>
      <p>${esc(g.title)} · ${esc(g.spec)}</p>
      <small>${g.when === 'later' ? esc(deliveryText(g)) : lang('Terkirim', 'Sent')} · ${lang('Simulasi', 'Simulation')}</small>
      <p translate="no">${esc(g.occasion)} · “${esc(g.msg)}”</p>
      <div class="row">${g.when === 'later' ? '<span></span>' : resend(index)}<button class="btn btn--primary btn--sm" data-action="extra-gift" data-id="${g.id}">${lang('Isi ulang', 'Top up')}</button></div>
    </div>`,
    )
    .join('');
  return `<input id="d-sent-search" type="search" class="input-box sent-search" placeholder="${lang('Cari nama, label, atau paket', 'Search by name, label or plan')}" value="${esc(state.sentQuery)}" aria-label="${lang('Cari hadiah terkirim', 'Search sent gifts')}">
  <p class="sent-empty" hidden></p>
  <div class="d-grid-2">${mine}${sharedCards()}
    <div class="card sent-card" data-find="dinda pratama college friend japan taiwan">
      <div class="row"><strong translate="no">Dinda Pratama</strong>${labelBadge('College friend', '#7ee2be')}</div>
      <small translate="no">dinda@email.com</small>
      <p>Japan · Taiwan · 10 GB · 15 hari · ${formatPrice(185000)}</p>
      <small>${lang('Sudah dipasang', 'Installed')} ✓</small>
      <p translate="no">Dinda: “Makasih banyak ya Raka! Langsung nyala pas mendarat 🙌”</p>
      <div class="row">${resend(-1)}</div>
    </div>
  </div>`;
}

/* saring tanpa render ulang supaya kursor tidak loncat */
function filterSent() {
  const empty = mainEl.querySelector('.sent-empty');
  if (!empty) return;
  const q = state.sentQuery.trim().toLowerCase();
  let shown = 0;
  mainEl.querySelectorAll('[data-find]').forEach((card) => {
    const match = !q || card.dataset.find.includes(q);
    card.style.display = match ? '' : 'none';
    if (match) shown += 1;
  });
  empty.hidden = shown > 0;
  empty.textContent = lang(
    `Tidak ada hadiah yang cocok dengan “${state.sentQuery.trim()}”.`,
    `No gift matches “${state.sentQuery.trim()}”.`,
  );
}

function resend(index) {
  return `<button class="link-btn" data-action="resend" data-index="${index}">${lang('Kirim ulang email hadiah', 'Resend gift email')}</button>`;
}
function cartAudience(item) {
  return item.audience === 'gift' ? 'gift' : 'me';
}

function cartItemTotal(item) {
  return item.priceIDR * item.qty;
}

function cartItemTitle(item) {
  return item.id.startsWith('tm-') ? 'TripMix' : item.title;
}

function cartUnits(items = state.cart) {
  return items.reduce((total, item) => total + item.qty, 0);
}

/* barang yang sama digabung (jumlahnya naik), bukan jadi baris baru */
function addToCart(line) {
  const same = state.cart.find((item) => item.key === line.key);
  if (same) {
    same.qty += line.qty;
    same.selected = true;
    return same;
  }
  state.cart.push(line);
  return line;
}

function addedToast(item, added) {
  showCartToast(
    item.qty > added
      ? lang(`Masuk keranjang (×${item.qty})`, `Added to cart (×${item.qty})`)
      : lang('Masuk keranjang', 'Added to cart'),
  );
}

function giftNames(recipients) {
  const names = recipients.map((r) => r.name.split(' ')[0]);
  return names.length > 3
    ? names.slice(0, 3).join(', ') + ' +' + (names.length - 3)
    : names.join(', ');
}

function giftTag(recipients) {
  return recipients.length === 1
    ? `${lang('Hadiah untuk', 'Gift to')} ${giftNames(recipients)}`
    : `${lang('Hadiah untuk', 'Gift for')} ${recipients.length} · ${giftNames(recipients)}`;
}

function deliveryText(gift) {
  const date = parseSchedule(gift.schedule);
  return gift.when === 'later' && date
    ? lang('Dikirim ', 'Sends ') +
        new Intl.DateTimeFormat(locale.lang === 'en' ? 'en-GB' : 'id-ID', {
          dateStyle: 'medium',
          timeStyle: 'short',
        }).format(date)
    : lang('Dikirim setelah dibayar', 'Sends right after you pay');
}

function cartItems(category = state.cartCategory) {
  return state.cart.filter(
    (item) =>
      category === 'All' ||
      (item.adapter ? 'Netra Card' : item.local ? 'Indonesia' : 'Travel') ===
        category,
  );
}

function cartTools() {
  const selected = cartUnits(state.cart.filter((item) => item.selected));
  const total = cartUnits();
  const categories = [
    ['All', lang('Semua', 'All')],
    ['Travel', 'Travel'],
    ['Indonesia', 'Indonesia'],
    ['Netra Card', 'Netra Card'],
  ];
  return `<div class="tools">${categories
    .map(
      ([key, label]) =>
        `<button data-action="filter-view" data-key="cartCategory" data-value="${key}" aria-pressed="${state.cartCategory === key}">${label} · ${cartUnits(cartItems(key))}</button>`,
    )
    .join('')}</div>
  <div class="row"><label><input type="checkbox" data-action="select-all" ${selected > 0 && selected === total ? 'checked' : ''} ${state.cart.length ? '' : 'disabled'}> ${lang(`${selected} dari ${total} dipilih`, `${selected} of ${total} selected`)}</label><button class="link-btn" data-action="remove-selected" ${selected ? '' : 'disabled'}>${lang('Hapus pilihan', 'Remove selected')}</button></div>`;
}

function orderProduct(
  product,
  { compact = false, inlineSingleFlag = false } = {},
) {
  const countries = [...new Set(product.countries || [])];
  const single =
    inlineSingleFlag && countries.length === 1
      ? getCountry(countries[0])
      : null;
  const visible = compact ? countries.slice(0, 6) : countries;
  const extra = countries.slice(visible.length);
  return `<div class="order-product">
    <strong class="order-product-title">${single ? flag(single) : ''}<span>${esc(product.title)}</span></strong>
    ${product.spec ? `<p>${esc(product.spec)}</p>` : ''}
    ${visible.length && !single ? countryChips(visible) : ''}
    ${extra.length ? `<details class="order-more-countries"><summary>+${extra.length} ${lang('negara lainnya', 'more destinations')}</summary>${countryChips(extra)}</details>` : ''}
  </div>`;
}

function checkoutProduct(sum) {
  if (state.checkoutMode === 'cart') {
    const quantity = lang(
      `${sum.itemQuantity} item dipilih`,
      `${sum.itemQuantity} ${sum.itemQuantity === 1 ? 'item' : 'items'} selected`,
    );
    return orderProduct({ title: 'Keranjang', spec: quantity });
  }
  return orderProduct(
    {
      ...sum,
      title: state.checkoutMode === 'tripmix' ? 'TripMix' : sum.title,
    },
    { compact: state.checkoutMode !== 'tripmix' },
  );
}

function cartItem(item) {
  const id = esc(item.id);
  const isTripMix = item.id.startsWith('tm-');
  const title = cartItemTitle(item);
  const gift = cartAudience(item) === 'gift';
  return `<li class="cart-item">
    <input class="cart-item-select" aria-label="${lang('Pilih', 'Select')} ${esc(item.title)}" type="checkbox" data-action="select-item" data-id="${id}" ${item.selected ? 'checked' : ''}>
    <div class="cart-item-body">
      ${orderProduct({ title, spec: item.spec, countries: item.countries }, { compact: !isTripMix, inlineSingleFlag: true })}
      ${
        gift
          ? `<small class="cart-item-recipient" translate="no">${esc(giftTag(item.recipients))} · ${esc(deliveryText(item))}</small>
      <button type="button" class="link-btn" data-action="gift-edit-line" data-id="${id}">${lang('Ubah penerima', 'Edit recipients')}</button>`
          : ''
      }
    </div>
    <div class="cart-item-total">
      <strong class="cart-item-price">${formatPrice(cartItemTotal(item))}</strong>
      <div class="cart-item-actions">
        ${
          item.local || gift
            ? ''
            : `<div class="cart-item-qty">
          <button type="button" data-action="qty" data-id="${id}" data-delta="-1" aria-label="Kurangi" ${item.qty <= 1 ? 'disabled' : ''}>−</button>
          <span>${item.qty}</span>
          <button type="button" data-action="qty" data-id="${id}" data-delta="1" aria-label="Tambah" ${item.qty >= 99 ? 'disabled' : ''}>+</button>
        </div>`
        }
        <button class="cart-item-remove" type="button" data-action="remove-item" data-id="${id}" aria-label="Hapus ${esc(title)}" title="Hapus">${ICONS.trash}</button>
      </div>
    </div>
  </li>`;
}

function renderCartItems() {
  const items = cartItems();
  return `<section class="card cart-items" aria-labelledby="cart-items-heading">
    <h3 id="cart-items-heading">${lang('Paket di keranjang', 'Plans in your cart')}</h3>
    <div class="cart-items-tools">${cartTools()}</div>
    ${items.length ? `<ul class="cart-item-list">${items.map(cartItem).join('')}</ul>` : `<p class="cart-items-empty">${lang('Belum ada paket di kategori ini.', 'No plans in this category.')}</p>`}
    ${state.removed ? '<button class="link-btn" data-action="restore">Urungkan hapus</button>' : ''}
  </section>`;
}

function renderCart() {
  const selected = state.cart.filter((item) => item.selected);
  const subtotal = selected.reduce(
    (total, item) => total + cartItemTotal(item),
    0,
  );
  if (!state.cart.length && !state.removed)
    return `<div class="container shop"><h1>Keranjang masih kosong</h1><button class="btn btn--primary" data-action="browse">Cari destinasi</button></div>`;
  return `<section class="d-section"><div class="container">
    <div class="section-head"><h1>Keranjang</h1><button class="link-btn" data-action="browse">${lang('Lanjut belanja', 'Keep shopping')} →</button></div>
    <div class="d-grid-checkout">
      ${renderCartItems()}
      <aside class="card d-sticky-col cart-totals">
        <h2>Ringkasan pesanan</h2>
        <dl class="pay-lines"><div class="pay-total"><dt>Subtotal</dt><dd>${formatPrice(subtotal)}</dd></div></dl>
        <p>${lang('Promo dan biaya dihitung saat checkout.', 'Offers and fees are calculated at checkout.')}</p>
        <button class="btn btn--primary btn--full" data-action="start-cart-checkout" ${selected.length ? '' : 'disabled'}>Checkout (${cartUnits(selected)})</button>
      </aside>
    </div>
  </div></section>`;
}

let scheduleEditor;

function localDay(date) {
  return [date.getFullYear(), date.getMonth() + 1, date.getDate()]
    .map((n) => String(n).padStart(2, '0'))
    .join('-');
}

function parseSchedule(value) {
  const date = new Date(value || '');
  if (!Number.isFinite(date.getTime())) return null;
  const time = [date.getHours(), date.getMinutes()]
    .map((n) => String(n).padStart(2, '0'))
    .join(':');
  return `${localDay(date)}T${time}` === value ? date : null;
}

function scheduleField(gift) {
  const date = parseSchedule(gift.schedule);
  const dateText = date
    ? new Intl.DateTimeFormat(locale.lang === 'en' ? 'en-GB' : 'id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short',
      }).format(date)
    : lang('Pilih tanggal dan jam', 'Choose date and time');
  return `<div class="schedule-field">
    <span>${lang('Jadwal pengiriman', 'Delivery date and time')}</span>
    <button class="input-box schedule-trigger" type="button" data-action="open-delivery-calendar" aria-haspopup="dialog" aria-label="${esc(lang('Jadwal pengiriman', 'Delivery date and time') + ' · ' + dateText)}">
      ${ICONS.calendar}<span>${esc(dateText)}</span>${ICONS.chevronDown}
    </button>
  </div>`;
}

function editSchedule(trigger) {
  const gift = state.gift;
  const current = parseSchedule(gift.schedule);
  const initial =
    current && current > new Date() ? current : new Date(Date.now() + 3600000);
  const day = localDay(initial);
  scheduleEditor = {
    day,
    focusDay: day,
    month: new Date(initial.getFullYear(), initial.getMonth(), 1, 12),
    hour: initial.getHours(),
    minute: initial.getMinutes(),
  };
  renderScheduleEditor(day);
}

function renderScheduleEditor(focusDay, focusAction) {
  const editor = scheduleEditor;
  const language = locale.lang === 'en' ? 'en-GB' : 'id-ID';
  const month = editor.month;
  const today = localDay(new Date());
  const firstDay = new Date(month.getFullYear(), month.getMonth(), 1, 12);
  const monday = (firstDay.getDay() + 6) % 7;
  const monthLength = new Date(
    month.getFullYear(),
    month.getMonth() + 1,
    0,
  ).getDate();
  const monthFmt = new Intl.DateTimeFormat(language, {
    month: 'long',
    year: 'numeric',
  });
  const weekdayFmt = new Intl.DateTimeFormat(language, { weekday: 'short' });
  const dayFmt = new Intl.DateTimeFormat(language, { dateStyle: 'full' });
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    weekdayFmt.format(new Date(2024, 0, i + 1)),
  );
  const cells = '<span aria-hidden="true"></span>'.repeat(monday);
  const days = Array.from({ length: monthLength }, (_, i) => {
    const date = new Date(month.getFullYear(), month.getMonth(), i + 1, 12);
    const day = localDay(date);
    return `<button class="schedule-day" type="button" data-action="schedule-day" data-day="${day}" aria-label="${esc(dayFmt.format(date))}" aria-pressed="${editor.day === day}" ${day === today ? 'aria-current="date"' : ''} ${day < today ? 'disabled' : ''} tabindex="${editor.focusDay === day ? 0 : -1}">${i + 1}</button>`;
  }).join('');
  const options = (count, selected) =>
    Array.from(
      { length: count },
      (_, i) =>
        `<option value="${i}" ${i === selected ? 'selected' : ''}>${String(i).padStart(2, '0')}</option>`,
    ).join('');
  const zone = Intl.DateTimeFormat()
    .resolvedOptions()
    .timeZone.replaceAll('_', ' ');
  openModal(`<div class="schedule-editor">
    <div class="row schedule-editor-title"><h2 id="d-modal-title">${lang('Jadwalkan pengiriman', 'Schedule delivery')}</h2><button type="button" class="d-close-btn" data-modal-close aria-label="Tutup">${ICONS.x}</button></div>
    <div class="schedule-calendar">
      <div class="schedule-month"><strong aria-live="polite">${esc(monthFmt.format(month))}</strong><div>
        <button type="button" data-action="schedule-prev" aria-label="${lang('Bulan sebelumnya', 'Previous month')}" ${localDay(month).slice(0, 7) <= today.slice(0, 7) ? 'disabled' : ''}>${ICONS.chevronLeft}</button>
        <button type="button" data-action="schedule-next" aria-label="${lang('Bulan berikutnya', 'Next month')}">${ICONS.chevronRight}</button>
      </div></div>
      <div class="schedule-days" role="group" aria-label="${lang('Pilih tanggal', 'Choose a date')}">${weekdays.map((day) => `<span aria-hidden="true">${esc(day)}</span>`).join('')}${cells}${days}</div>
    </div>
    <div class="schedule-time">
      <label>${lang('Jam', 'Hour')}<select class="input-box" data-schedule-time="hour">${options(24, editor.hour)}</select></label>
      <label>${lang('Menit', 'Minute')}<select class="input-box" data-schedule-time="minute">${options(60, editor.minute)}</select></label>
      <p>${lang('Zona waktu perangkat', 'Device time zone')}<br><strong translate="no">${esc(zone)}</strong></p>
    </div>
    <p class="schedule-error" role="alert"></p>
    <div class="schedule-actions"><button type="button" class="btn btn--secondary" data-modal-close>${lang('Batal', 'Cancel')}</button><button type="button" class="btn btn--primary" data-action="schedule-save">${lang('Simpan jadwal', 'Save schedule')}</button></div>
  </div>`);
  const target = focusDay
    ? modalBody.querySelector?.('[data-day="' + focusDay + '"]')
    : modalBody.querySelector?.('[data-action="' + focusAction + '"]:enabled');
  (target || modalBody.querySelector?.('[data-day][tabindex="0"]'))?.focus();
}

function shiftScheduleMonth(delta, focusAction) {
  const month = scheduleEditor.month;
  const next = new Date(month.getFullYear(), month.getMonth() + delta, 1, 12);
  const today = new Date();
  const todayMonth = new Date(today.getFullYear(), today.getMonth(), 1, 12);
  if (next < todayMonth) return;
  scheduleEditor.month = next;
  scheduleEditor.focusDay = localDay(next < today ? today : next);
  renderScheduleEditor(null, focusAction);
}

function saveSchedule() {
  if (!scheduleEditor) return;
  const { hour, minute, day } = scheduleEditor;
  const value =
    day + 'T' + [hour, minute].map((n) => String(n).padStart(2, '0')).join(':');
  if (!(parseSchedule(value) > new Date())) {
    modalBody.querySelector('.schedule-error').textContent = lang(
      'Pilih waktu pengiriman setelah sekarang.',
      'Choose a future delivery time.',
    );
    return;
  }
  state.gift.schedule = value;
  closeModal();
  render();
  mainEl
    .querySelector('[data-action="open-delivery-calendar"]')
    ?.focus({ preventScroll: true });
}

function requireFutureSchedule(gift, container) {
  if (gift.when !== 'later' || parseSchedule(gift.schedule) > new Date())
    return true;
  container.querySelector?.('[data-action="open-delivery-calendar"]')?.focus();
  showToast('Pilih waktu pengiriman setelah sekarang');
  return false;
}

function needsShipping() {
  return (
    state.checkoutMode === 'netra-card' ||
    (state.checkoutMode === 'cart' &&
      state.cart.some((item) => item.selected && item.adapter))
  );
}

function shippingCard() {
  const ship = (state.shipping ??= {
    name: state.signedIn ? state.user.name : '',
    phone: '',
    street: '',
    city: '',
    postal: '',
  });
  const field = (key, label, attrs = '', wide = false) =>
    `<label class="${wide ? 'span-2' : ''}">${label}<input class="input-box" data-ship="${key}" required value="${esc(ship[key])}" ${attrs}></label>`;
  return `<div class="card ship-card">
    <h2>${lang('Alamat pengiriman', 'Ship to')}</h2>
    <small>${lang('Untuk mengirim Netra Card kamu.', 'Needed to send your Netra Card.')}</small>
    <div class="d-grid-2">
      ${field('name', lang('Nama penerima', 'Full name'), 'autocomplete="name"')}
      ${field('phone', lang('Nomor HP', 'Phone number'), 'type="tel" autocomplete="tel" pattern="[0-9+ \\-]{9,}"')}
      ${field('street', lang('Alamat', 'Street address'), 'autocomplete="street-address"', true)}
      ${field('city', lang('Kota', 'City'), 'autocomplete="address-level2"')}
      ${field('postal', lang('Kode pos', 'Postal code'), 'inputmode="numeric" pattern="[0-9]{5}" autocomplete="postal-code"')}
    </div>
  </div>`;
}

function orderLines() {
  const items = state.cart.filter((item) => item.selected);
  return `<div class="card order-lines">
    <div class="row"><h2>${lang('Isi pesanan', 'Order summary')} · ${cartUnits(items)} ${lang('item', cartUnits(items) === 1 ? 'item' : 'items')}</h2><button class="link-btn" data-action="nav" data-page="cart">${lang('Ubah', 'Edit')}</button></div>
    ${items
      .map(
        (item) => `<div class="order-line">
      <div>
        <strong>${esc(cartItemTitle(item))}${item.qty > 1 ? ' ×' + item.qty : ''}</strong>
        <small>${esc(item.spec)}</small>
        <small translate="no">${
          cartAudience(item) === 'gift'
            ? esc(giftTag(item.recipients) + ' · ' + deliveryText(item))
            : item.adapter
              ? lang('Dikirim ke alamatmu', 'Ships to you')
              : lang('Untuk saya', 'For me')
        }</small>
      </div>
      <b>${formatPrice(cartItemTotal(item))}</b>
    </div>`,
      )
      .join('')}
  </div>`;
}

function giftSummary() {
  const g = state.gift;
  return `<div class="card order-lines">
    <div class="row"><h2>${lang('Hadiah', 'Gift')}</h2><button class="link-btn" data-action="gift-edit">${lang('Ubah', 'Edit')}</button></div>
    ${g.recipients
      .map(
        (r) =>
          `<div class="order-line" translate="no"><div><strong>${esc(r.name)}</strong><small>${esc(r.email)}</small></div>${labelBadge(r.label, r.color)}</div>`,
      )
      .join('')}
    <small translate="no">${lang('Kartu', 'Card')}: ${esc(g.occasion)} · “${esc(g.message)}”</small>
    <small translate="no">${esc(deliveryText(g))}</small>
  </div>`;
}

function buyerCard() {
  const simple = ['topup', 'resume'].includes(state.checkoutMode);
  return `<div class="card order-lines">
    ${
      simple
        ? `<p>${state.signedIn ? lang('Pesanan untuk ', 'Order for ') + esc(state.user.email) : lang('Masuk sebelum membayar pesanan ini.', 'Sign in before paying for this order.')}</p>`
        : `<h2>${lang('eSIM kamu', 'Your eSIM')}</h2>
    <p>${lang('QR instalasi muncul setelah pembayaran.', 'Your installation QR appears after payment.')}</p>
    <p>${state.signedIn ? lang('Email akun', 'Account email') + ': <span translate="no">' + esc(state.user.email) + '</span>' : lang('Mode tamu · Masuk atau daftar sebelum membayar.', 'Guest mode · Sign in or register before paying.')}</p>
    <button class="link-btn" data-action="device">Cek kompatibilitas HP sebelum bayar →</button>`
    }
  </div>`;
}

function renderCheckout() {
  const mode = state.checkoutMode;
  const cart = mode === 'cart';
  if (cart && !state.cart.some((item) => item.selected)) return renderCart();
  const sum = getCheckoutSummary();
  const gift = state.checkoutFor === 'gift' && ['plan', 'tripmix'].includes(mode);
  const hasEsim = cart
    ? state.cart.some((item) => item.selected && !item.adapter)
    : mode !== 'netra-card';
  const back = cart
    ? `<button class="link-btn" data-action="nav" data-page="cart">← ${lang('Kembali ke keranjang', 'Back to cart')}</button>`
    : gift
      ? `<button class="link-btn" data-action="gift-edit">← ${lang('Kembali ke hadiah', 'Back to the gift')}</button>`
      : mode === 'plan'
        ? '<button class="link-btn" data-action="nav" data-page="detail">← Kembali ke detail paket</button>'
        : '';
  const main = cart
    ? orderLines()
    : gift
      ? giftSummary()
      : mode === 'netra-card'
        ? ''
        : buyerCard();
  return `
    <section class="d-section">
      <div class="container">
        <div class="section-head">
          <div>${back}<h2>Checkout</h2></div>
        </div>

        <div class="d-grid-checkout">
          <div style="display:flex;flex-direction:column;gap:20px">
            ${main}
            ${needsShipping() ? shippingCard() : ''}
            <div class="card" style="display:flex;flex-direction:column;gap:14px">
              <strong style="font-size:17px;font-weight:900">Metode pembayaran</strong>
              <div class="d-grid-2">
                ${PAYMENT_METHODS.slice(0, 6)
                  .map(
                    (m) => `
                  <button type="button" class="d-plan-card ${state.paymentMethodId === m.id ? 'is-selected' : ''}" style="padding:14px;flex-direction:row;align-items:center" data-action="pick-pm" data-id="${m.id}" aria-pressed="${state.paymentMethodId === m.id}">
                    ${m.logo ? `<img src="${asset(m.logo)}" alt="" width="34" height="22" style="object-fit:contain">` : ICONS.card}
                    <div style="flex:1;text-align:left">
                      <strong style="display:block;font-size:14px">${m.type === 'card' ? 'Kartu kredit atau debit' : esc(m.shortName || m.name)}</strong>
                      <small style="font-size:12px;color:var(--text-secondary)">${m.type === 'qris' ? 'GoPay, OVO, DANA, ShopeePay' : m.type === 'va' ? 'Virtual account · m-banking atau ATM' : esc(m.subtitle)}</small>
                    </div>
                    <span class="purchase-check ${state.paymentMethodId === m.id ? 'is-checked' : ''}" aria-hidden="true"></span>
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
            ${checkoutProduct(sum)}

            ${sum.locked ? '' : promoControl(sum)}
            ${breakdown(sum)}
            <small>${lang('Dengan membayar, kamu menyetujui Syarat Layanan.', 'By paying, you agree to the Terms of Service.')}${hasEsim ? ' ' + lang('eSIM yang sudah dipasang tidak bisa direfund.', 'eSIMs can’t be refunded once installed.') : ''}</small>
            <button type="button" class="btn btn--primary btn--full" data-action="go-payment" ${!sum.subtotal ? 'disabled' : ''}>${state.signedIn ? 'Bayar ' + formatPrice(sum.total) : 'Masuk untuk membayar'}</button>
            <small>Simulasi pembayaran</small>
          </aside>
        </div>
      </div>
    </section>
  `;
}

function renderPayment() {
  const pm = PAYMENT_METHODS.find((m) => m.id === state.paymentMethodId);
  const sum = getCheckoutSummary();
  const expired = Date.now() >= state.deadline;
  const name = pm.type === 'card' ? 'Kartu kredit atau debit' : pm.name;
  const method =
    pm.type === 'qris'
      ? `<div class="pay-code">${ICONS.qr}</div><p>QR contoh untuk simulasi. Tidak perlu scan atau transfer uang.</p>`
      : pm.type === 'va'
        ? `<div class="demo-bank"><small>Virtual account · Simulasi</small><strong>${pm.vaNumber}</strong></div><p>Nomor contoh. Jangan transfer uang.</p>`
        : `<div class="demo-bank">${ICONS.card}<strong>Visa · Mastercard · JCB</strong></div><p>Simulasi tanpa data kartu.</p>`;
  return `<section class="container pay-page">
    <div class="pay-head"><h1>Pembayaran</h1><span>${ICONS.info} Simulasi · Tanpa transaksi nyata</span></div>
    <div class="pay-shell">
      <div class="pay-method">
        ${pm.logo ? `<img class="pay-logo" src="${asset(pm.logo)}" alt="${esc(name)}">` : `<strong>${name}</strong>`}
        ${expired ? '<h2>Waktu pembayaran habis</h2>' : method}
        ${expired ? '' : `<span class="pay-clock">${ICONS.clock} Sisa waktu <b id="pay-clock"></b></span>`}
      </div>
      <div class="pay-summary">
        <h2>Ringkasan pesanan</h2>
        ${checkoutProduct(sum)}
        ${breakdown(sum)}
        <button class="btn btn--primary btn--full" data-action="${expired ? 'renew-payment' : 'complete-payment'}">${expired ? 'Coba lagi' : 'Simulasikan pembayaran berhasil'}</button>
        <button class="link-btn" data-action="nav" data-page="checkout">Ubah metode</button>
      </div>
    </div>
  </section>`;
}

let sentSeq = 0;
function recordGift(product, gift) {
  const entries = gift.recipients.map((r) => ({
    id: 'sent-' + ++sentSeq,
    title: product.title,
    spec: product.spec,
    countries: product.countries,
    order: state.lastOrder.id,
    name: r.name.trim(),
    email: r.email.trim(),
    label: (r.label || '').trim(),
    color: r.color,
    when: gift.when,
    schedule: gift.schedule,
    occasion: gift.occasion,
    cardColor: gift.cardColor,
    msg: r.message?.trim() || gift.message,
  }));
  state.sent.unshift(...entries);
  return entries;
}

function recordCartGifts(items) {
  return items
    .filter((item) => cartAudience(item) === 'gift')
    .flatMap((item) => recordGift(item, item));
}

function newEsimFields(esim) {
  return `<div class="new-esim">
    <label>${lang('Nama eSIM (opsional)', 'Name this eSIM (optional)')}<input class="input-box" maxlength="25" data-new="name" placeholder="Japan Trip" value="${esc(esim.label === esim.name ? '' : esim.label)}"></label>
    <div class="gift-swatches" role="group" aria-label="${lang('Warna', 'Color')}">${palette.map((c, i) => `<button type="button" class="gift-swatch" style="background:${c}" aria-label="${lang('Warna', 'Color')} ${i + 1}" aria-pressed="${esim.labelBg === c}" data-action="new-color" data-color="${c}"></button>`).join('')}</div>
    <label class="new-primary"><input type="checkbox" data-new="primary" ${esim.primary ? 'checked' : ''}> <span><strong>${lang('eSIM utama', 'Primary eSIM')}</strong><small>${lang('Dipakai lebih dulu untuk data saat bepergian.', 'Used first for data when you travel.')}</small></span></label>
  </div>`;
}

function renderSuccess() {
  const o = state.lastOrder;
  const mine = o.esimIds
    .map((id) => state.esims.find((e) => e.id === id))
    .filter(Boolean);
  const gifts = o.gifts;
  const later = gifts.some((g) => g.when === 'later');
  const emails = gifts.map((g) => g.email).join(', ');
  const head =
    o.mode === 'topup'
      ? lang('Kuota ditambahkan!', 'Top-up added!')
      : mine.length
        ? lang('eSIM kamu siap!', 'You’re all set!')
        : gifts.length
          ? later
            ? lang('Hadiah dijadwalkan!', 'Gift scheduled!')
            : lang('Hadiah terkirim!', 'Gift sent!')
          : o.hasCard
            ? lang('Netra Card dipesan!', 'Netra Card ordered!')
            : lang('Pembayaran diterima', 'Payment received');
  const blocks = [];
  if (o.mode === 'resume')
    blocks.push(
      `<strong>${lang('eSIM sedang disiapkan.', 'Your eSIM is being prepared.')}</strong>`,
    );
  if (o.mode === 'topup')
    blocks.push(
      `<strong>${
        o.topupFor
          ? lang('Kuota masuk ke eSIM ', 'Extra data added to ') +
            '<span translate="no">' +
            esc(o.topupFor.name) +
            '</span>' +
            lang('. Tidak perlu pasang apa pun.', '’s eSIM. Nothing to install.')
          : lang(
              'Kuota masuk ke eSIM kamu. eSIM dan QR-nya tetap sama.',
              'Extra data added to your eSIM. Same eSIM, same QR.',
            )
      }</strong>`,
    );
  if (mine.length === 1)
    blocks.push(
      `<strong>${lang('QR instalasi eSIM · Contoh', 'Sample eSIM installation QR')}</strong><div class="pay-code">${ICONS.qr}</div><p>Di pengaturan SIM pada HP, pilih Tambah eSIM lalu pindai QR instalasi. QR contoh ini tidak mengaktifkan layanan.</p>`,
    );
  if (mine.length > 1)
    blocks.push(
      `<strong>${lang(`${mine.length} eSIM siap di My eSIM. Masing-masing punya QR sendiri.`, `${mine.length} eSIMs are ready in My eSIM. Each one has its own QR.`)}</strong>`,
    );
  if (gifts.length)
    blocks.push(
      `<strong>${later ? lang('Kartu hadiah dan link pasang akan dikirim sesuai jadwal ke', 'The gift card and install link will be emailed on schedule to') : lang('Kartu hadiah dan link pasang sudah dikirim ke', 'We emailed the gift card and install link to')} <span translate="no">${esc(emails)}</span></strong>
       <button type="button" class="btn btn--soft btn--sm" data-action="success-card">${ICONS.gift} ${lang('Lihat kartu hadiah', 'See gift card')}</button>`,
    );
  if (o.shipping)
    blocks.push(
      `<strong>${lang('Netra Card sedang dikemas. Sampai dalam 2–3 hari lewat JNE.', 'We’re packing your Netra Card. It arrives in 2–3 days with JNE.')}</strong>
       <p translate="no">${esc(o.shipping.name)} · ${esc(o.shipping.phone)}<br>${esc(o.shipping.street)}, ${esc(o.shipping.city)} ${esc(o.shipping.postal)}</p>`,
    );
  return `<section class="container pay-page">
 <div class="pay-head"><h1>${head}</h1><span>${ICONS.check} ${o.id} · ${lang('Simulasi', 'Simulation')}</span></div>
 <div class="pay-shell"><div class="pay-method">${blocks.join('')}</div>
 <div class="pay-summary"><h2>${esc(o.title)}</h2>${o.mode === 'cart' ? '' : `<p>${esc(o.spec)}</p>`}${breakdown(o)}
 ${mine.length === 1 ? newEsimFields(mine[0]) : ''}
 <button class="btn btn--primary btn--full" data-action="nav" data-page="my-esim">My eSIM →</button>
 <button class="link-btn" data-action="invoice" data-id="${o.id}">Lihat faktur</button></div></div></section>`;
}

function openNamedModal(name, extra = {}) {
  let html = '';

  if (name === 'compare') {
    const avail = getPlansForSelection();
    const picked = state.compareIds
      .map((id) => avail.find((p) => p.id === id))
      .filter(Boolean);
    if (picked.length !== 2) return;
    const [p1, p2] = picked;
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
        <div class="d-compare-cell is-col is-foot"><button type="button" class="btn btn--primary btn--sm btn--full" data-action="open-plan-modal" data-plan-id="${p1.id}">${lang('Lihat paket', 'View plan')}</button></div>
        <div class="d-compare-cell is-col is-foot"><button type="button" class="btn btn--primary btn--sm btn--full" data-action="open-plan-modal" data-plan-id="${p2.id}">${lang('Lihat paket', 'View plan')}</button></div>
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
          <path d="M40 4l7.8 5.2 9.4-1.1 4.1 8.5 8.5 4.1-1.1 9.4L74 38l-5.2 7.8 1.1 9.4-8.5 4.1-4.1 8.5-9.4-1.1L40 72l-7.8-5.2-9.4 1.1-4.1-8.5-8.5-4.1 1.1-9.4L6 38l5.2-7.8-1.1-9.4 8.5-4.1 4.1-8.5 9.4 1.1L40 4Z" fill="#7ee2be"/>
          <path d="M30 38.5l6.8 6.8L51 31" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <h1 id="d-modal-title" style="font-size:24px;font-weight:900">Voucher Claimed!</h1>
        <p style="font-size:14px;color:var(--text-secondary)">Your free data package has been claimed successfully</p>
        <div class="card" style="width:100%;background:var(--surface-subtle);text-align:left;display:flex;flex-direction:column;gap:9px;margin:6px 0 10px">
          <div><strong style="font-size:16px">${esc(c.title)}</strong> <span class="badge badge--lime">Redeemed</span></div>
          <div style="display:flex;justify-content:space-between;font-size:13.5px"><span style="color:var(--text-secondary)">Full Name</span><strong translate="no">${esc(state.user.name)}</strong></div>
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
        <div><h1 id="d-modal-title">Instant Top Up · ${esc(state.topupFor?.name || e.name)}</h1><small style="color:var(--text-secondary)">${state.topupFor ? lang('Langsung masuk ke eSIM temanmu. Tidak perlu pasang apa pun.', 'Goes straight to their eSIM. Nothing to install.') : 'Added straight to your active eSIM — no reinstall needed'}</small></div>
        <button type="button" class="d-close-btn" data-modal-close aria-label="Close">${ICONS.x}</button>
      </div>
      <div class="d-grid-2" style="margin-bottom:18px">
        ${topups.map((t) => `<button class="d-plan-card ${t.gb === state.topupGB ? 'is-selected' : ''}" data-action="pick-topup-gb" data-gb="${t.gb}"><strong>+${t.gb} GB · ${t.days} hari</strong>${formatPrice(t.price)}</button>`).join('')}
      </div>
      <button type="button" class="btn btn--primary btn--full" data-action="go-topup-checkout">Lanjut ke pembayaran</button>
    `;
  }

  openModal(html);
}

function planDraft(p) {
  return {
    planId: p.id,
    title: p.title,
    spec: `${p.quotaLabel} · ${p.days} hari · ${p.network}`,
    countries: p.countries,
    quotaGB: p.quotaGB,
    days: p.days,
    priceIDR: p.priceIDR,
    network: p.network,
  };
}
function planLine(p) {
  const d = planDraft(p);
  return {
    ...d,
    id: `cart-${Date.now()}`,
    key: `${d.planId}|me`,
    qty: 1,
    selected: true,
  };
}
function tripDraft() {
  const p = tripMatch();
  return {
    ...p,
    planId: `tm|${p.countries.join('-')}|${p.quotaGB}|${p.days}`,
    spec: `${p.quotaGB} GB · ${p.days} hari · 5G`,
    network: '5G',
    tripmix: true,
  };
}
/* hadiah baru dimulai dari form kosong; ubah dari keranjang membawa isinya */
function startGift(draft, preset = {}) {
  const typing = state.gift.draft && !state.gift.editId && !preset.editId;
  if (typing) state.gift.draft = draft;
  else state.gift = newGift({ draft, ...preset });
  goPage('gift');
}

const giftFlow = createGiftFlow({
  state,
  lang,
  esc,
  ICONS,
  formatPrice,
  scheduleField,
  requireFutureSchedule,
  toast: (message) => showToast(message),
  text: (value) => locale.text(value),
  render: () => render(),
});

// ============================================================================
// MAIN RENDER
// ============================================================================
// gambar ulang di halaman yang sama tidak boleh menggeser posisi (Safari)
let renderedPage = '';
function render() {
  const keepY = state.page === renderedPage ? window.scrollY : null;
  renderedPage = state.page;
  renderNav();
  if (state.page === 'gift' && !state.gift.draft) state.page = 'home';
  const views = {
    gift: giftFlow.render,
    home: renderHome,
    account: renderAccount,
    'app-info': renderAppInfo,
    browse: renderBrowse,
    detail: renderDetail,
    help: () =>
      `<div class="container shop"><h2>Bantuan eSIM</h2><button class="btn btn--soft" data-action="intro">${lang('Kenalan dengan NETRA', 'Get started with NETRA')}</button>${help()}</div>`,
    destinations: renderDestinations,
    tripmix: renderTripMix,
    match: renderMatch,
    indonesia: renderIndonesia,
    'netra-card': renderNetraCard,
    promo: renderPromo,
    'my-esim': renderMyEsim,
    cart: renderCart,
    checkout: renderCheckout,
    payment: renderPayment,
    success: renderSuccess,
  };
  mainEl.innerHTML = (views[state.page] || renderHome)();
  renderFooter();
  if (state.page === 'payment' && Date.now() < state.deadline) updateExpiry();
  for (const region of [mainEl, navEl, footerEl]) locale.localize(region);
  giftFlow.afterRender();
  if (state.page === 'my-esim' && state.sentQuery) filterSent();
  initCampaignCarousel();
  if (keepY !== null && window.scrollY !== keepY) window.scrollTo({ top: keepY, behavior: 'instant' });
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
  if (giftFlow.click(act, el)) return;

  switch (act) {
    case 'swatch': {
      if (!state.editing) break;
      state.editing.color = el.dataset.value;
      editLabel();
      break;
    }
    case 'edit-label': {
      const x = state.esims.find((e) => e.id === state.activeEsimId);
      state.editing = { name: x.label, color: x.labelBg, primary: x.primary };
      editLabel();
      break;
    }
    case 'save-label': {
      const x = state.esims.find((e) => e.id === state.activeEsimId);
      x.label = state.editing.name.trim() || x.name;
      x.labelBg = state.editing.color;
      if (state.editing.primary)
        state.esims.forEach((e) => (e.primary = false));
      x.primary = state.editing.primary;
      state.editing = null;
      closeModal();
      render();
      break;
    }
    case 'profile-view':
      state.profileView = el.dataset.view;
      render();
      mainEl
        .querySelector('.profile-views [aria-pressed="true"]')
        ?.focus({ preventScroll: true });
      break;
    case 'filter-view':
      state[el.dataset.key] = el.dataset.value;
      render();
      break;
    case 'shuffle':
      state.numberOffset++;
      render();
      break;
    case 'share-match': {
      const p = tripMatch();
      copyText(
        `https://netra.id/tripmix/${p.countries.join('-')}-${p.quotaGB}gb-${p.days}d`,
        lang('Link disalin', 'Share link copied'),
      );
      break;
    }
    case 'own-list':
      state.myEsimTab = 'for-me';
      state.esimFilter = 'All';
      state.activeEsimId =
        state.esims.find((x) => x.primary)?.id || state.esims[0].id;
      goPage('my-esim');
      break;
    case 'shared-usage': {
      const g = giftById(el.dataset.id);
      openModal(`<div class="flow"><div class="row"><h2 id="d-modal-title">${esc(g.name)} · ${esc(g.pkg)}</h2><button data-modal-close aria-label="Tutup">${ICONS.x}</button></div>
 <strong>${g.left} / ${g.total} GB · ${g.days} hari tersisa</strong><progress value="${g.left}" max="${g.total}"></progress>
 <p>${g.used} MB · ${lang('Hari ini', 'Today')}</p><p>${g.order} · ${g.cover} · ${g.until}</p>
 <small>${lang('Hanya kuota dan masa aktif yang dibagikan. Lokasi dan aplikasi tetap privat.', 'Only usage and validity are shared. Location and apps stay private.')}</small>
 <button class="btn btn--primary" data-action="extra-gift" data-id="${g.id}">${lang('Kirim kuota ke', 'Send more data to')} ${g.name}</button></div>`);
      break;
    }
    case 'extra-gift': {
      const sent = state.sent.find((g) => g.id === el.dataset.id);
      const g = sent || giftById(el.dataset.id);
      state.topupFor = {
        name: g.name,
        countries: g.countries,
      };
      openNamedModal('topup');
      break;
    }
    case 'view-gift':
      showReveal({
        theme: 'Travel',
        color: 0,
        to: state.user.firstName,
        from: 'Budi Santoso',
        message: 'Have an awesome business trip in SG!',
        plan: 'Singapore · 10 GB · 15 days',
        onInstall: () =>
          document.querySelector('[data-action="open-qr-modal"]')?.click(),
        onThanks: () => {
          state.thanked = true;
          render();
        },
      });
      break;
    case 'thanks':
      state.thanked = true;
      render();
      showToast(
        lang(
          'Ucapan terkirim ke Budi · Simulasi',
          'Thanks sent to Budi · Simulation',
        ),
      );
      break;
    case 'resend':
      showToast(
        lang('Simulasi kirim ulang ke ', 'Simulated resend to ') +
          (state.sent[Number(el.dataset.index)]?.email || 'dinda@email.com'),
      );
      break;
    case 'activate': {
      const x = state.esims.find((e) => e.id === state.activeEsimId);
      if (!x || !['Preparing', 'Siap dipasang'].includes(x.status)) break;
      x.status = 'Active';
      x.until = demoUntil(x.daysLeft);
      state.esimFilter = 'All';
      render();
      break;
    }
    case 'resume':
      state.pending = state.history.find((t) => t.status === 'Waiting');
      if (state.pending) {
        state.checkoutMode = 'resume';
        state.checkoutFor = 'me';
        state.paymentMethodId = 'bca';
        goPage('payment');
      }
      break;
    case 'language': {
      if (locale.lang === el.dataset.lang) break;

      const opened = [...mainEl.querySelectorAll('details')].map((d) => d.open);
      locale.toggle();
      render();
      mainEl
        .querySelectorAll('details')
        .forEach((d, i) => (d.open = opened[i]));

      navEl
        .querySelector('[data-lang="' + locale.lang + '"]')
        .focus({ preventScroll: true });
      break;
    }
    case 'login':
      requestLogin();
      break;
    case 'login-provider': {
      const resume = resumeAfterLogin;
      resumeAfterLogin = null;
      state.signedIn = true;
      state.provider = el.dataset.provider;
      closeModal();
      render();
      if (resume) resume();
      showToast('Masuk dengan ' + state.provider + ' · Simulasi');
      break;
    }
    case 'logout':
      state.signedIn = false;
      state.lastProvider = state.provider;
      state.provider = null;
      state.promo.tab = 'available';
      state.promo.status = 'idle';
      state.cart = [];
      state.removed = null;
      state.editing = null;
      state.gift = newGift();
      state.shipping = null;
      state.topupFor = null;
      state.checkoutFor = 'me';
      state.draft = [];
      state.homeQuery = '';
      state.appliedVoucher = '';
      goPage('home');
      break;

    case 'nav':
      if (
        el.dataset.page === 'tripmix' &&
        state.page !== 'match' &&
        state.draft.length
      )
        state.tripmix.countries = [...state.draft];
      // dari strip di daftar paket, negara yang sedang dilihat ikut terpilih
      if (el.classList.contains('catalog-tripmix') && state.selectedCountries.length)
        state.tripmix.countries = [...state.selectedCountries];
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
    case 'toggle-country': {
      const id = el.dataset.id;
      const remove = state.draft.includes(id);
      state.draft = remove
        ? state.draft.filter((x) => x !== id)
        : [...state.draft, id];
      const hadQuery = Boolean(state.destSearch);
      state.homeQuery = state.destSearch = '';
      if (state.page === 'home') {
        const form = document.getElementById('travel-search');
        const input = document.getElementById('d-home-search');
        const container = form.querySelector('.country-input');
        container
          .querySelectorAll('.country-chip')
          .forEach((node) => node.remove());
        container.insertAdjacentHTML('afterbegin', chips());
        input.value = '';
        input.placeholder = locale.text(
          state.draft.length
            ? 'Tambah negara'
            : 'Cari satu atau beberapa negara',
        );
        form.querySelector('.btn').textContent = locale.text(
          state.draft.length
            ? 'Lihat paket (' + state.draft.length + ')'
            : 'Cari eSIM',
        );
        locale.localize(container);
        input.focus({ preventScroll: true });
        suggest(input);
        container.scrollTop = container.scrollHeight;
        srAnnouncer.textContent = locale.text(
          state.draft.length + ' negara dipilih',
        );
        break;
      }
      render();
      const field = document.getElementById(
        state.page === 'home' ? 'd-home-search' : 'd-dest-search',
      );
      if (state.page === 'browse' && !hadQuery) {
        mainEl
          .querySelector('.country-group [data-id="' + id + '"]')
          ?.focus({ preventScroll: true });
      } else field.focus({ preventScroll: true });
      if (hadQuery) window.scrollTo({ top: 0, behavior: 'instant' });
      srAnnouncer.textContent = locale.text(
        state.draft.length + ' negara dipilih',
      );
      break;
    }
    case 'show-plans':
      showPlans();
      break;
    case 'pick-home-country':
      if (el.dataset.voucher) state.appliedVoucher = el.dataset.voucher;
      state.draft = [];
      resetFilters();
      state.homeQuery = '';
      state.selectedCountries = [el.dataset.id];
      state.selectedRegion = null;
      goPage('destinations');
      break;
    case 'deal':
      state.appliedVoucher = el.dataset.code;
      const code = el.dataset.code;
      render();
      mainEl
        .querySelector(`[data-action="deal"][data-code="${code}"]`)
        ?.focus({ preventScroll: true });
      showToast(code + ' · Berlaku untuk pesanan yang sesuai');
      break;
    case 'browse':
      if (el.dataset.voucher) state.appliedVoucher = el.dataset.voucher;
      if (state.page === 'destinations')
        state.draft = [...state.selectedCountries];
      state.selectedRegion = el.dataset.region || null;
      state.destSearch = '';
      goPage('browse');
      break;
    case 'clear':
      state.filters = {};
      render();
      break;
    case 'intro':
      if (el.dataset.step === '3') goPage('browse');
      else introStep(Number(el.dataset.step || 0));
      break;
    case 'device':
      openModal(
        '<div class="row"><h2 id="d-modal-title">Cek HP</h2><button data-modal-close aria-label="Tutup">✕</button></div>' +
          help(),
      );
      modalBody.querySelector('details').open = true;
      break;
    case 'set-dest-region':
      state.selectedRegion =
        state.selectedRegion === el.dataset.region
          ? null
          : el.dataset.region || null;
      render();
      mainEl
        .querySelector('.region-card[aria-pressed=true]')
        ?.focus({ preventScroll: true });
      break;
    case 'toggle-compare-id': {
      const pid = el.dataset.planId;
      if (state.compareIds.includes(pid))
        state.compareIds = state.compareIds.filter((x) => x !== pid);
      else if (state.compareIds.length < 2) state.compareIds.push(pid);
      else showToast('Maksimal 2 paket. Hapus salah satu untuk mengganti.');
      render();
      mainEl
        .querySelector(`.pick[data-plan-id="${pid}"]`)
        ?.focus({ preventScroll: true });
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
      state.selectedPlanId = el.dataset.planId;
      state.checkoutMode = 'plan';
      state.checkoutFor = 'me';
      state.compareMode = false;
      goPage('checkout');
      break;
    case 'add-plan-cart': {
      state.selectedPlanId = el.dataset.planId;
      state.cartCategory = 'All';
      const line = planLine(getPlan());
      addedToast(addToCart(line), 1);
      renderNav();
      locale.localize(navEl);
      break;
    }
    case 'gift-plan':
      state.selectedPlanId = el.dataset.planId;
      state.checkoutMode = 'plan';
      startGift(planDraft(getPlan()));
      break;
    case 'gift-tripmix':
      state.checkoutMode = 'tripmix';
      startGift(tripDraft());
      break;
    case 'gift-edit':
      goPage('gift');
      break;
    case 'gift-back':
      if (state.gift.editId) goPage('cart');
      else goPage(state.gift.draft.tripmix ? 'match' : 'detail');
      break;
    case 'gift-edit-line': {
      const line = state.cart.find((item) => item.id === el.dataset.id);
      if (!line) break;
      const {
        planId, title, spec, countries, quotaGB, days, priceIDR, network,
        tripmix,
      } = line;
      startGift(
        { planId, title, spec, countries, quotaGB, days, priceIDR, network, tripmix },
        {
          recipients: line.recipients.map((r) => ({ label: '', ...r })),
          occasion: line.occasion,
          cardColor: line.cardColor,
          message: line.message,
          when: line.when,
          schedule: line.schedule,
          editId: line.id,
        },
      );
      break;
    }
    case 'success-card': {
      const g = state.lastOrder.gifts[0];
      showReveal({
        preview: true,
        theme: g.occasion,
        color: g.cardColor,
        to: g.name.split(' ')[0],
        message: g.msg,
        from: state.user.firstName,
        plan: locale.text(`${g.title} · ${g.spec}`),
      });
      break;
    }
    case 'new-color': {
      const esim = state.esims.find((e) => e.id === state.lastOrder.esimIds[0]);
      esim.labelBg = el.dataset.color;
      render();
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
      syncTripRange('data', el.dataset.val);
      break;
    case 'tm-set-days':
      syncTripRange('days', el.dataset.val);
      break;
    case 'buy-tripmix':
      state.checkoutMode = 'tripmix';
      state.checkoutFor = 'me';
      goPage('checkout');
      break;
    case 'add-tripmix-cart': {
      state.cartCategory = 'All';
      const d = tripDraft();
      addedToast(
        addToCart({ ...d, id: `tm-${Date.now()}`, key: d.planId, qty: 1, selected: true }),
        1,
      );
      renderNav();
      locale.localize(navEl);
      break;
    }
    // Indonesia
    case 'open-wni-modal':
      openNamedModal('wni-notice');
      break;
    case 'set-id-carrier':
      state.idNumSearch = '';
      state.idNumFilter = 'easy';
      state.idCarrier = el.dataset.carrier;
      const chosen =
        INDONESIA_PLANS.find((p) => p.carrier === state.idCarrier) ||
        INDONESIA_PLANS[0];
      state.selectedIdPlanId = chosen.id;
      state.selectedIdNumber = chosen.numbers[0];
      render();
      break;
    case 'pick-id-plan':
      state.idNumSearch = '';
      state.idNumFilter = 'easy';
      state.selectedIdPlanId = el.dataset.id;
      state.selectedIdNumber = INDONESIA_PLANS.find(
        (x) => x.id === el.dataset.id,
      ).numbers[0];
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
    case 'local-cart': {
      state.cartCategory = 'All';
      const p =
        INDONESIA_PLANS.find((p) => p.id === state.selectedIdPlanId) ||
        INDONESIA_PLANS[0];
      const phoneNumber = state.selectedIdNumber;
      const alreadyInCart = state.cart.some(
        (i) => i.phoneNumber === phoneNumber,
      );
      if (!alreadyInCart)
        state.cart.push({
          ...p,
          id: 'local-' + Date.now(),
          title: p.carrier + ' · ' + phoneNumber,
          local: true,
          phoneNumber,
          countries: ['id'],
          spec: p.quotaLabel + ' · ' + p.days + ' hari',
          quotaGB: parseFloat(p.quotaLabel),
          qty: 1,
          selected: true,
        });
      state.cartCategory = 'All';
      render();
      showCartToast(
        alreadyInCart
          ? lang(
              `${phoneNumber} sudah ada di keranjang`,
              `${phoneNumber} is already in your cart`,
            )
          : phoneNumber + ' masuk keranjang',
      );
      break;
    }
    case 'buy-indonesia':
      state.checkoutMode = 'indonesia';
      state.checkoutFor = 'me';
      goPage('checkout');
      break;
    // Netra Card
    case 'nc-qty':
      state.ncQty = Math.min(
        99,
        Math.max(1, state.ncQty + Number(el.dataset.delta)),
      );
      render();
      break;
    case 'nc-bundle':
      state.ncBundle = el.checked;
      render();
      break;
    case 'buy-netra-card':
      state.checkoutMode = 'netra-card';
      state.checkoutFor = 'me';
      goPage('checkout');
      break;
    case 'add-nc-cart': {
      state.cartCategory = 'All';
      const added = state.ncBundle ? 1 : state.ncQty;
      const line = {
        id: `nc-${Date.now()}`,
        key: state.ncBundle ? `nc|bundle|${state.ncQty}` : 'nc',
        title: state.ncBundle
          ? `Netra Card × ${state.ncQty} + Telkomsel 3 GB`
          : 'Netra Card',
        spec: '5 eSIM slots · Android',
        adapter: true,
        priceIDR: state.ncBundle ? cardTotal() : 350000,
        qty: added,
        selected: true,
      };
      addedToast(addToCart(line), added);
      renderNav();
      locale.localize(navEl);
      break;
    }
    // Promo
    case 'promo-tab':
      if (!state.signedIn && el.dataset.val === 'claimed') {
        requestLogin(() => {
          state.promo.tab = 'claimed';
          render();
        });
        return;
      }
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
      state.topupFor = null;
      state.activeEsimId = el.dataset.esimId || state.activeEsimId;
      openNamedModal('topup');
      break;
    case 'pick-topup-gb':
      state.topupGB = Number(el.dataset.gb);
      openNamedModal('topup');
      break;
    case 'go-topup-checkout':
      state.checkoutMode = 'topup';
      state.checkoutFor = 'me';
      goPage('checkout');
      break;
    case 'edit-profile':
      openModal(
        `<form id="profile-form" class="profile-form">
          <div class="row"><h2 id="d-modal-title">Edit profil</h2><button type="button" class="d-close-btn" data-modal-close aria-label="Tutup">${ICONS.x}</button></div>
          <label>${lang('Nama lengkap', 'Full name')}<input class="input-box" name="fullname" autocomplete="name" value="${esc(state.user.name)}" required minlength="2"></label>
          <label>Email<input id="profile-email" class="input-box" name="email" type="email" autocomplete="email" value="${esc(state.user.email)}" required><span class="mail-hint" data-mail-hint="profile-email"></span></label>
          <div class="profile-form-actions"><button class="btn btn--secondary" type="button" data-modal-close>${lang('Batal', 'Cancel')}</button><button class="btn btn--primary">${lang('Simpan', 'Save')}</button></div>
        </form>`,
      );
      break;
    case 'usage': {
      const x =
        state.esims.find((x) => x.id === state.activeEsimId) || state.esims[0];
      openModal(
        `<div class="row"><h2 id="d-modal-title">Pemakaian ${esc(x.name)}</h2><button data-modal-close>Tutup</button></div><p>${(x.quotaTotalGB - x.quotaLeftGB).toFixed(1)} dari ${x.quotaTotalGB} GB terpakai</p><progress max="${x.quotaTotalGB}" value="${x.quotaTotalGB - x.quotaLeftGB}"></progress><p>Sisa ${x.quotaLeftGB} GB · ${x.daysLeft} / ${x.daysTotal} hari</p>
<p>${lang('Hari ini', 'Today')} · ${x.usedTodayMB ?? 0} MB</p>
<p>${esc(x.network || '4G / 5G')} · Hotspot · ${esc((x.countries || []).map((id) => getCountry(id).idName).join(', '))}</p><button class="btn btn--primary" data-action="open-topup-modal" data-esim-id="${x.id}">Isi ulang</button>`,
      );
      break;
    }
    case 'read-all':
      state.alerts.forEach((n) => (n.unread = false));
      render();
      break;
    case 'notice': {
      const n = state.alerts.find((n) => n.id === el.dataset.id);
      n.unread = false;
      if (n.action === 'invoice') {
        render();
        invoice(n.id);
        break;
      }
      if (
        n.action === 'payment' &&
        state.history.some((t) => t.status === 'Waiting')
      ) {
        state.pending = state.history.find((t) => t.status === 'Waiting');
        state.checkoutMode = 'resume';
        state.checkoutFor = 'me';
        state.paymentMethodId = 'bca';
        goPage('payment');
        break;
      }
      if (n.action === 'topup') {
        state.topupFor = null;
        state.activeEsimId = state.esims.find((e) => e.status === 'Active')?.id;
        openNamedModal('topup');
        break;
      }
      if (n.action === 'netra-card') {
        state.myEsimTab = 'nc';
        goPage('my-esim');
        break;
      }
      goPage(
        {
          'my-esim': 'my-esim',
          topup: 'my-esim',
          plans: 'browse',
          vouchers: 'promo',
          'netra-card': 'netra-card',
        }[n.action] || 'account',
      );
      break;
    }
    case 'manage-card':
      state.myEsimTab = 'nc';
      goPage('my-esim');
      break;
    case 'nc-active':
      state.ncProfiles.forEach((n) => (n.active = n.id === el.dataset.id));
      render();
      break;
    case 'invoice':
    case 'download-receipt': {
      invoice(el.dataset.id);
      break;
    }
    case 'print':
      window.print();
      break;
    case 'open-qr-modal':
      openModal(
        `<div class="row"><h2 id="d-modal-title">QR instalasi hadiah · Simulasi</h2><button data-modal-close>Tutup</button></div>${ICONS.qr}<p>Singapura · 10 GB · 15 hari</p>`,
      );
      break;
    // Checkout & Payment
    case 'pick-pm':
      state.paymentMethodId = el.dataset.id;
      render();
      break;
    case 'choose-promo':
      promoPicker();
      break;
    case 'use-promo':
      state.appliedVoucher = el.dataset.code;
      closeModal();
      render();
      break;
    case 'start-cart-checkout':
      if (!state.cart.some((item) => item.selected)) break;
      state.checkoutMode = 'cart';
      state.checkoutFor = 'me';
      goPage('checkout');
      break;
    case 'select-all':
      state.cart.forEach((item) => (item.selected = el.checked));
      render();
      break;
    case 'remove-selected':
      state.removed = state.cart.filter((i) => i.selected);
      state.cart = state.cart.filter((i) => !i.selected);
      render();
      break;
    case 'restore':
      const restored = [state.removed].flat();
      state.cart.push(...restored);
      state.removed = null;
      render();
      break;
    case 'select-item':
    case 'qty': {
      const item = state.cart.find((x) => x.id === el.dataset.id);
      if (act === 'qty' && item.local) break;
      if (act === 'qty')
        item.qty = Math.max(
          1,
          Math.min(99, item.qty + Number(el.dataset.delta)),
        );
      else item.selected = el.checked;
      render();
      break;
    }
    case 'remove-item':
      state.removed = state.cart.find((i) => i.id === el.dataset.id);
      state.cart = state.cart.filter((i) => i.id !== el.dataset.id);
      render();
      break;
    case 'open-delivery-calendar':
      editSchedule(el);
      break;
    case 'schedule-prev':
    case 'schedule-next':
      if (scheduleEditor)
        shiftScheduleMonth(act === 'schedule-prev' ? -1 : 1, act);
      break;
    case 'schedule-day':
      if (!scheduleEditor || el.disabled) break;
      scheduleEditor.day = scheduleEditor.focusDay = el.dataset.day;
      renderScheduleEditor(el.dataset.day);
      break;
    case 'schedule-save':
      saveSchedule();
      break;
    case 'go-payment': {
      for (const field of mainEl.querySelectorAll('[data-ship]'))
        if (!field.reportValidity()) return;
      const gifts =
        state.checkoutMode === 'cart'
          ? state.cart.filter((i) => i.selected && cartAudience(i) === 'gift')
          : state.checkoutFor === 'gift'
            ? [state.gift]
            : [];
      const stale = gifts.find(
        (g) => g.when === 'later' && !(parseSchedule(g.schedule) > new Date()),
      );
      if (stale) {
        showToast(
          lang(
            'Jadwal kirim hadiah sudah lewat. Ubah dulu.',
            'The delivery time has passed. Please change it.',
          ),
        );
        return;
      }
      goPage('payment');
      break;
    }
    case 'renew-payment':
      goPage('payment');
      break;
    case 'complete-payment': {
      if (Date.now() >= state.deadline) {
        render();
        return;
      }
      if (!state.signedIn || state.page !== 'payment') return;
      const sum = getCheckoutSummary();
      if (!sum.subtotal) return;
      const mode = state.checkoutMode;
      const cartPurchases =
        mode === 'cart' ? state.cart.filter((item) => item.selected) : [];
      state.esimFilter = 'All';
      if (mode === 'resume') {
        const x = state.esims.find((e) => e.status === 'Waiting for payment');
        if (x) {
          x.status = 'Preparing';
          x.order = state.pending.id;
          x.until = 'Belum aktif';
          x.method = state.paymentMethodId.toUpperCase();
          state.activeEsimId = x.id;
        }
        state.myEsimTab = 'for-me';
        state.history = state.history.filter((t) => t.id !== state.pending.id);
        state.alerts = state.alerts.filter((n) => n.id !== 'n3');
      }
      state.lastOrder = {
        id:
          mode === 'resume'
            ? state.pending.id
            : `NTX-20261220-${Math.floor(1000 + Math.random() * 8999)}`,
        ...sum,
        mode,
        esimIds: [],
        gifts: [],
        shipping: needsShipping() ? { ...state.shipping } : null,
        hasCard:
          mode === 'netra-card' || cartPurchases.some((item) => item.adapter),
        topupFor: mode === 'topup' ? state.topupFor : null,
        prevPrimaryId: state.esims.find((e) => e.primary)?.id,
      };
      state.history.unshift({
        ...state.lastOrder,
        status: 'Paid',
        amountIDR: sum.total,
        method: state.paymentMethodId.toUpperCase(),
        date: demoUntil(0),
      });
      state.alerts.unshift({
        id: state.lastOrder.id,
        category: 'Orders',
        title: 'Pembayaran berhasil',
        body: sum.title,
        unread: true,
        action: 'invoice',
      });
      if (mode === 'cart')
        state.lastOrder.gifts = recordCartGifts(cartPurchases);
      else if (state.checkoutFor === 'gift') {
        state.lastOrder.gifts = recordGift(state.gift.draft, state.gift);
        state.gift = newGift();
      }
      if (state.lastOrder.gifts.length) state.myEsimTab = 'sent';
      if (mode === 'topup' && !state.topupFor) {
        const es =
          state.esims.find((x) => x.id === state.activeEsimId) ||
          state.esims[0];
        es.quotaLeftGB = Number((es.quotaLeftGB + state.topupGB).toFixed(1));
        es.quotaTotalGB += state.topupGB;
        const days = topups.find((t) => t.gb === state.topupGB).days;
        es.daysLeft += days;
        es.daysTotal += days;
        if (es.status === 'Active')
          es.until = demoUntil(es.daysLeft);
        state.myEsimTab = 'for-me';
      }
      const purchases =
        state.checkoutFor === 'gift'
          ? []
          : state.checkoutMode === 'plan'
          ? [getPlan()]
          : state.checkoutMode === 'cart'
            ? cartPurchases
                .filter((item) => cartAudience(item) === 'me' && !item.adapter)
                .flatMap((item) => Array(item.qty).fill(item))
            : state.checkoutMode === 'indonesia'
              ? [
                  {
                    title: sum.title,
                    countries: ['id'],
                    quotaGB: parseFloat(sum.spec),
                    days: INDONESIA_PLANS.find(
                      (x) => x.id === state.selectedIdPlanId,
                    ).days,
                  },
                ]
              : state.checkoutMode === 'tripmix'
                ? [tripMatch()]
                : [];
      purchases
        .filter((p) => p.quotaGB)
        .forEach((p, i) => {
          const id = state.lastOrder.id + '-' + i;
          state.esims.unshift({
            primary: false,
            phoneNumber:
              p.phoneNumber ||
              (mode === 'indonesia' ? state.selectedIdNumber : undefined),
            id,
            order: state.lastOrder.id,
            method: state.paymentMethodId.toUpperCase(),
            name: p.title,
            network: p.network,
            countries: p.countries,
            label: p.title,
            labelBg: palette[0],
            status: 'Siap dipasang',
            daysLeft: p.days,
            daysTotal: p.days,
            until: 'Belum aktif',
            quotaLeftGB: p.quotaGB,
            quotaTotalGB: p.quotaGB,
            activationCode: 'DEMO-' + id,
          });
          state.lastOrder.esimIds.push(id);
          state.activeEsimId = id;
          state.myEsimTab = 'for-me';
        });
      if (state.lastOrder.hasCard && !state.lastOrder.esimIds.length && !state.lastOrder.gifts.length)
        state.myEsimTab = 'nc';
      if (state.checkoutMode === 'cart') {
        state.cart = state.cart.filter((i) => !i.selected);
        state.removed = null;
      }
      state.appliedVoucher = '';
      goPage('success');
      break;
    }
    case 'open-app-download':
      goPage('app-info');
      break;
    case 'copy':
      copyText(el.dataset.copy, el.dataset.label || 'Copied');
      break;
    case 'toast-msg':
      showToast(el.dataset.msg);
      break;
  }
});

document.addEventListener('input', (e) => {
  if (giftFlow.input(e.target)) return;
  if (e.target.id === 'd-sent-search') {
    state.sentQuery = e.target.value;
    filterSent();
    return;
  }
  if (e.target.dataset.ship) {
    state.shipping[e.target.dataset.ship] = e.target.value;
    return;
  }
  if (e.target.dataset.new === 'name') {
    const esim = state.esims.find((x) => x.id === state.lastOrder.esimIds[0]);
    esim.label = e.target.value.trim() || esim.name;
    return;
  }
  const id = e.target.id;
  if (e.target.dataset.custom && state.editing) {
    state.editing[e.target.dataset.custom] =
      e.target.type === 'checkbox' ? e.target.checked : e.target.value;
  }
  if (e.target.matches('#profile-form [name=fullname]'))
    e.target.setCustomValidity('');
  if (id === 'tx-query') {
    state.txSearch = e.target.value;
    const out = document.getElementById('tx-results');
    out.innerHTML = transactions();
    locale.localize(out);
  }
  if (id === 'd-home-search') {
    state.homeQuery = e.target.value;
    suggest(e.target);
  } else if (id === 'd-dest-search') {
    state.destSearch = e.target.value;
    const results = document.getElementById('country-results');
    results.innerHTML = countryResults();
    locale.localize(results);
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
    syncTripRange('data', e.target.value);
  } else if (id === 'd-tm-days-slider') {
    syncTripRange('days', e.target.value);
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
  if (e.target.dataset.scheduleTime && scheduleEditor) {
    scheduleEditor[e.target.dataset.scheduleTime] = Number(e.target.value);
    modalBody.querySelector('.schedule-error').textContent = '';
    return;
  }
  if (e.target.type === 'email') giftFlow.showHint(e.target);
  if (e.target.dataset.new === 'primary') {
    const { esimIds, prevPrimaryId } = state.lastOrder;
    const keep = e.target.checked ? esimIds[0] : prevPrimaryId;
    state.esims.forEach((x) => (x.primary = x.id === keep));
    return;
  }
  if (e.target.id === 'desk-theme') {
    state.theme = e.target.value;
    document.documentElement.setAttribute('data-theme', state.theme);
  }
  if (e.target.id === 'demo-biometric') {
    state.biometric = e.target.checked;
    showToast(lang('Preferensi demo disimpan', 'Demo preference saved'));
  }
  if (e.target.id === 'threshold') {
    state.threshold = Number(e.target.value);
    showToast(
      lang('Pengingat kuota', 'Data alert') + ' · ' + state.threshold + '%',
    );
  }
  if (e.target.hasAttribute('data-device')) {
    e.target.closest('details').querySelector('[role=status]').textContent =
      {
        yes: 'Indikasinya mendukung eSIM. Pastikan varian perangkat sesuai panduan produsen.',
        no: 'Tunda pembelian sampai dukungan eSIM dikonfirmasi produsen.',
      }[e.target.value] || '';
    locale.localize(e.target.closest('details').querySelector('[role=status]'));
    return;
  }
  if (e.target.dataset.filter) {
    state.filters[e.target.dataset.filter] =
      e.target.type === 'checkbox'
        ? e.target.checked
        : e.target.value === '0'
          ? ''
          : e.target.value;
    render();
    mainEl
      .querySelector(`[data-filter="${e.target.dataset.filter}"]`)
      ?.focus({ preventScroll: true });
    return;
  }
  if (e.target.id === 'd-plan-sort') {
    state.sortBy = e.target.value;
    render();
    document.getElementById('d-plan-sort').focus({ preventScroll: true });
  } else if (e.target.dataset.action === 'toggle-5g') {
    state.filter5G = e.target.checked;
    render();
  } else if (e.target.dataset.action === 'toggle-hotspot') {
    state.filterHotspot = e.target.checked;
    render();
  }
});

document.addEventListener('submit', (e) => {
  if (e.target.id === 'd-gift-form') {
    e.preventDefault();
    if (!giftFlow.validate(e.target)) return;
    const action = e.submitter?.value || 'checkout';
    if (action === 'checkout') {
      state.checkoutFor = 'gift';
      goPage('checkout');
      return;
    }
    const line = giftFlow.cartLine();
    const others = state.cart.filter(
      (item) => item.id !== line.id && item.key !== line.key,
    );
    const at = state.cart.findIndex(
      (item) => item.id === line.id || item.key === line.key,
    );
    others.splice(at < 0 ? others.length : at, 0, line);
    state.cart = others;
    state.cartCategory = 'All';
    if (action === 'save') {
      goPage('cart');
      state.gift = newGift();
      showToast(lang('Hadiah diperbarui', 'Gift updated'));
      return;
    }
    goPage(line.tripmix ? 'match' : 'detail');
    state.gift = newGift();
    showCartToast(lang('Hadiah masuk keranjang', 'Gift added to cart'));
    return;
  }
  if (e.target.id === 'profile-form') {
    e.preventDefault();
    const form = new FormData(e.target);
    const name = form.get('fullname').trim();
    if (name.length < 2) {
      const field = e.target.elements.fullname;
      field.setCustomValidity(
        lang(
          'Masukkan minimal dua karakter.',
          'Enter at least two characters.',
        ),
      );
      field.reportValidity();
      return;
    }
    if (giftFlow.needsMailCheck(e.target.elements.email)) return;
    state.user.name = name;
    state.user.firstName = state.user.name.split(' ')[0];
    state.user.email = form.get('email');
    closeModal();
    render();
    return;
  }
  if (e.target.id === 'travel-search') {
    e.preventDefault();
    const q = state.homeQuery.trim().toLowerCase();
    if (!q && state.draft.length) {
      showPlans();
      return;
    }
    const found = matches(q);
    const exact = found.find((c) =>
      [c.id, c.name.toLowerCase(), c.idName.toLowerCase()].includes(q),
    );
    const c = exact || (found.length === 1 && found[0]);
    if (c) {
      if (!state.draft.includes(c.id)) state.draft.push(c.id);
      showPlans();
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
    if (!state.signedIn) {
      requestLogin(() =>
        document.getElementById('d-promo-form').requestSubmit(),
      );
      return;
    }
    const claimed = {
      id: `c-${Date.now()}`,
      badge: 'REDEEMED',
      title: 'eSIM Telkomsel Perdana 3GB, 30 Hr',
      terms: 'Printed brochure voucher · Free local data eSIM',
      expiry: 'Must activate before Jan 31, 2027',
      code: raw,
      isFreeEsim: true,
      esimNumber: '081234567890',
      data: '3GB',
      validity: '30 Days',
      activateBefore: 'Jan 31, 2027',
    };
    state.promo.status = 'applied';
    state.promo.errorMsg = '';
    state.promo.lastClaimed = claimed;
    if (!state.esims.some((x) => x.id === 'esim-promo-tsel')) {
      state.esims.unshift({
        id: 'esim-promo-tsel',
        name: 'Telkomsel Perdana',
        label: 'Promo Voucher',
        labelBg: '#e3f8f0',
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

  if (VOUCHERS.some((v) => v.code === upper)) {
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
    document.documentElement.setAttribute(
      'data-theme',
      e.newValue === 'dark' ? 'dark' : 'glass',
    );
  }
});

render();

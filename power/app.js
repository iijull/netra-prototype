import {
  FLAGS, POPULAR_DESTINATIONS, REGIONS, ALL_COUNTRIES, DESTINATIONS,
  TRAVEL_PLANS, INDONESIA_PLANS, PAYMENT_METHODS, VOUCHERS, voucherDiscount,
  INITIAL_ESIMS, INITIAL_NETRA_PROFILES, INITIAL_CART,
  TRANSACTIONS, NOTIFICATIONS, NETRA_CARD_FAQS, HOW_IT_WORKS_FAQS,
} from './data.js?v=261230144008';
import { openGiftReveal, syncGiftReveal } from './gift-reveal.js?v=261230144008';
import { THEMES, paletteFor, syncGiftPreview, updateGiftPreview } from './gift-card.js?v=261230144008';
import { ICONS } from './icons.js?v=261230144008';
// TripMix brand icon (Figma gis:search-map), inlined so the lens and pin can animate separately (see .tmx-* in styles.css)
const TMX_INNER = `<g class="tmx-lens"><path d="M8.17965 2.03916C6.08305 2.03916 3.98623 2.83622 2.39167 4.43056C-0.797224 7.61969 -0.797224 12.8176 2.39167 16.0065C5.37685 18.9915 10.1134 19.1671 13.3226 16.5625L14.1093 17.3494C14.0648 17.5094 14.0545 17.6633 14.079 17.8006C14.1035 17.9378 14.1624 18.0551 14.2514 18.1443L19.9606 23.8535C20.1239 24.0167 20.3781 24.0755 20.6673 24.0171C20.9565 23.9587 21.257 23.7878 21.5028 23.542C21.7486 23.2962 21.9195 22.9956 21.978 22.7064C22.0364 22.4172 21.9775 22.163 21.8144 21.9998L16.1054 16.2906C16.0161 16.2014 15.8988 16.1425 15.7614 16.118C15.6241 16.0934 15.47 16.1038 15.3098 16.1484L14.5231 15.3615C17.1277 12.1524 16.9526 7.41575 13.9674 4.43078C12.3731 2.836 10.2762 2.03916 8.17965 2.03916ZM8.17965 3.8469C9.80699 3.8469 11.4345 4.47038 12.6815 5.71713C13.2743 6.30737 13.7447 7.00888 14.0657 7.7814C14.3866 8.55392 14.5519 9.38223 14.5519 10.2188C14.5519 11.0553 14.3866 11.8836 14.0657 12.6561C13.7447 13.4287 13.2743 14.1302 12.6815 14.7204C12.0913 15.3132 11.3898 15.7836 10.6172 16.1046C9.84472 16.4256 9.01641 16.5908 8.17987 16.5908C7.34333 16.5908 6.51502 16.4256 5.7425 16.1046C4.96999 15.7836 4.26847 15.3132 3.67823 14.7204C3.08542 14.1302 2.61503 13.4287 2.29406 12.6561C1.97309 11.8836 1.80786 11.0553 1.80786 10.2188C1.80786 9.38223 1.97309 8.55392 2.29406 7.7814C2.61503 7.00888 3.08542 6.30737 3.67823 5.71713C4.92497 4.47038 6.55253 3.8469 8.17965 3.8469Z" fill="#3e3567"/><path d="M14.079 17.8006C14.0545 17.6634 14.0648 17.5094 14.1093 17.3495L15.3098 16.1485C15.47 16.1039 15.624 16.0935 15.7614 16.118C15.8988 16.1425 16.0161 16.2014 16.1054 16.2906L21.8144 21.9998C21.9775 22.1631 22.0364 22.4172 21.978 22.7064C21.9195 22.9957 21.7486 23.2962 21.5028 23.542C21.257 23.7878 20.9565 23.9587 20.6673 24.0172C20.378 24.0756 20.1239 24.0167 19.9606 23.8535L14.2514 18.1443C14.1624 18.0551 14.1035 17.9379 14.079 17.8006Z" fill="#5233fd"/><path d="M6.54 13.4407L4.27664 14.1836C5.2344 15.1092 6.48991 15.6643 7.81908 15.7498L6.54 13.4407ZM13.7483 11.0757L8.14358 12.9149L9.61868 15.5769C10.4118 15.3681 11.1497 14.9886 11.7808 14.465C12.8222 13.6079 13.5205 12.4049 13.7483 11.0757ZM2.56834 9.5636C2.45768 10.6784 2.68293 11.8008 3.21514 12.7866L5.30954 12.0995L2.56834 9.5636ZM13.2005 7.53212L12.0338 9.89316L13.7754 9.32204C13.6858 8.69731 13.4914 8.09218 13.2005 7.53212Z" fill="#AFCB27"/></g><g class="tmx-pin"><path d="M7.98093 0C5.67696 0 3.78955 1.88191 3.78955 4.17934C3.78955 5.06956 4.07333 5.89717 4.55456 6.57721L7.46909 10.5309C7.87739 11.0641 8.14948 10.9629 8.48898 10.5027L11.7045 6.11697C11.7679 5.9985 11.8213 5.87492 11.8641 5.74754C12.0626 5.26253 12.1726 4.7328 12.1726 4.17934C12.1726 1.88191 10.2852 0 7.98093 0ZM7.98093 1.95827C9.22166 1.95827 10.2089 2.94205 10.2089 4.17934C10.2089 5.41663 9.22166 6.40144 7.98093 6.40144C6.74019 6.40144 5.75332 5.41663 5.75332 4.17934C5.75332 2.94205 6.74054 1.95827 7.98093 1.95827Z" fill="#FF4D4D"/></g>`;
const tripmixIcon = (h = 24) => `<svg class="tmx-icon" viewBox="0 0 22 24.0392" width="${Math.round(h * 22 / 24)}" height="${h}" aria-hidden="true" focusable="false">${TMX_INNER}</svg>`;

import { renderTripSyncEmbed, renderHomeTripSyncWidget, setNewTripHash, setTripEntry, isTripSyncScreen } from './tripsync.js?v=261230144008';
import { renderPhaseDemo, renderPhaseHero, phaseHeadline, renderTripHandoff, renderBantuSheet, newTripHash, esimDeck, renderGiftCard, esimCarousel, giftEsim, giftById, labelBadge, allGifts, renderSentGift } from './power.js?v=261230144008';

// ============================================================================
// APP STATE
// ============================================================================
const state = {
  signedIn: true,
  user: { name: 'Raka Pratama', firstName: 'Raka', email: 'raka@email.com', initial: 'R' },
  currency: 'IDR',
  tempCurrency: 'IDR',
  language: 'English',
  biometricLock: true,

  // Navigation stack
  // Peluncuran app: sudah pernah install/login (tersimpan) → cukup splash lalu Home; install pertama → splash + onboarding + login
  returning: (() => { try { return localStorage.getItem('netra-returning') === '1'; } catch (_) { return false; } })(),
  splashTimer: null,
  stack: [{ screen: 'splash', params: {} }],

  // Onboarding
  obSlide: 0,
  deviceChipSeen: false,
  // NETRA Power (konsep trip-first): fase trip untuk Home + status koneksi Yoga (none | link | paid) + sembunyikan pengingat
  pw: { phase: 'soon', trips: 1, n: 3, gifts: true, yoga: 'none', buyFor: null, hide: false },
  deviceChipTimer: null,

  // Promo Code & Voucher Redemption (Redesigned from Live NETRA App)
  promo: {
    input: '',
    status: 'idle', // idle | applied | error
    errorMsg: '',
    tab: 'available', // available | claimed
    showAll: false,
    lastClaimed: null,
    claimed: [
      {
        id: 'c-welcome15',
        code: 'WELCOME15',
        stub: '15K',
        stubStyle: 'muted',
        title: 'Welcome Gift – IDR 15.000 off',
        meta: 'Applied to Japan · Taiwan 10 GB order · Claimed 18 Dec 2026',
        isFreeEsim: false,
      },
      {
        id: 'c-tsel-demo',
        code: 'NETRA111',
        stub: 'FREE',
        stubStyle: 'lime',
        title: 'eSIM Telkomsel Perdana 3GB, 30 Hr',
        meta: 'Printed brochure voucher · Activate before 31 Jan 2027',
        isFreeEsim: true,
        esimNumber: '081234567890',
        data: '3GB',
        validity: '30 Days',
        activateBefore: 'Jan 31, 2027',
      },
    ],
  },

  // BC-20 Cari Destinasi (multi-select matching Figma)
  searchQuery: '',
  selectedRegion: null, // null | 'Asia' | 'Europe' | 'Middle East'
  selectedCountries: [],

  // Plans & Filters (12 Filters + 18 Sort matching Figma)
  planFilterDataMin: 0,      // 0, 3, 5, 10, 20, 50
  planFilterDays: 0,         // 0, 7, 15, 30, 60
  planFilterBudgetMax: 300000,
  planFilter5G: false,
  planFilterHotspot: false,
  planFilterTopup: true,
  planSort: 'value',         // value | price-asc | price-desc | quota-desc | quota-asc | days-desc
  tempSort: 'value',
  compareMode: false,
  compareIds: ['jp-tw-5g', 'jp-tw-4g'],
  cb06Search: '',
  cb06PlanId: 'asia-13-5g',
  cb06FromCompare: false,

  // Plan Detail & Who is it for
  selectedPlanId: 'jp-tw-5g',
  giftDraft: null,
  sentGifts: [],
  sentQuery: '',
  giftSeen: false, // animasi buka hadiah otomatis hanya sekali

  // 06 Send as a gift (exact Figma fields)
  gift: {
    occasion: 'Travel',
    cardColor: 0,
    recipients: [{ name: 'Dinda Pratama', email: 'dinda@email.com', label: '', color: '#7ee2be' }],
    message: 'Have the best trip!',
    previewIndex: 0,
    editLineId: null,
    scheduleType: 'now',
    scheduleDate: '2026-12-24',
    scheduleTime: '09:00',
    calYear: 2026,
    calMonth: 11,
    tempDate: '2026-12-24',
    tempTime: '09:00',
  },

  // ID-02 & ID-05 Pick your number
  idCarrierFilter: 'All',
  selectedIdPlanId: 'id-tsel-3gb',
  selectedIdNumber: '0812 8877 8899',
  idNumSearch: '',
  idNumFilter: 'easy', // easy | ends88 | any
  idNumOffset: 0,

  // OP-02..OP-08 TripMix Builder (exact Figma defaults & sliders)
  tripmix: {
    countries: ['jp', 'sg', 'kr'],
    dataGB: 20,
    days: 14,
    countrySearch: '',
    tempDataGB: 20,
    tempDays: 14,
  },

  // Cart & Checkout & Vouchers
  cart: structuredClone(INITIAL_CART),
  cartCategory: 'All',
  checkoutMode: 'single',
  appliedVoucher: 'NETRA10',
  tempVoucher: 'NETRA10',
  paymentMethodId: 'bca',
  cardForm: {
    number: '4242 4242 4242 4242',
    expiry: '08/28',
    cvv: '842',
    name: 'RAKA PRATAMA',
    save: false,
  },
  lastOrder: null,

  // My eSIM, Usage & Top Up
  esims: structuredClone(INITIAL_ESIMS),
  myEsimTab: 'for-me',
  myEsimFilter: 'Active',
  activeEsimId: 'esim-jp-1',
  selectedTopupPlan: 'same', // 'same' atau id paket
  topupShowAll: null,

  // Install eSIM
  installStep: 0,

  // Netra Card (NC-02 & AD-01)
  ncView: 'shop',
  ncQty: 1,
  ncBundleAdded: false,
  shipping: null, // { name, phone, street, city, postal } for physical items
  ncShipment: null,
  tripBuy: null, // buying an eSIM for a TripSync trip: { tripName, forId, forName, days }
  tripResume: null, // TripSync screen to resume after checkout
  ncProfiles: structuredClone(INITIAL_NETRA_PROFILES),
  ncSwitchingId: null,

  // Transactions (TX-01) & Notifications (NT-02)
  transactions: structuredClone(TRANSACTIONS),
  txSearch: '',
  txFilter: 'All',
  notifications: structuredClone(NOTIFICATIONS),
  notifFilter: 'All',
  dataAlert: { on: true, pct: 20 },

  // Countdown timer
  countdownSec: 3592,
  countdownTimer: null,
  removedCartItem: null,
};

// ============================================================================
// DOM REFS & MODERN WEB GUIDANCE HELPERS
// ============================================================================
const viewport = document.getElementById('screen-viewport');
const statusbar = document.getElementById('ios-statusbar');
const homeIndicator = document.getElementById('ios-home-indicator');
const tabbar = document.getElementById('floating-tabbar');
const sheetDialog = document.getElementById('app-sheet');
const sheetBody = document.getElementById('sheet-body');
const toastRegion = document.getElementById('toast-region');
const srAnnouncer = document.getElementById('sr-announcer');

for (const el of tabbar.querySelectorAll('[data-icon]')) {
  el.innerHTML = ICONS[el.dataset.icon] || '';
}

if (!Object.hasOwn(HTMLElement.prototype, 'popover')) {
  import('https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js').catch(() => {});
}

let _supportsDisplayTransition;
function canTransitionDisplay() {
  if (_supportsDisplayTransition !== undefined) return _supportsDisplayTransition;
  if (!window.CSS?.supports?.('transition-behavior', 'allow-discrete') || !document.body) return false;
  const probe = document.createElement('div');
  probe.style.cssText = 'transition: display 1s allow-discrete !important; display: block;';
  document.body.appendChild(probe);
  getComputedStyle(probe).display;
  probe.style.display = 'none';
  _supportsDisplayTransition = getComputedStyle(probe).display === 'block';
  probe.remove();
  return _supportsDisplayTransition;
}

function supportsTopLayerExit() {
  return window.CSS?.supports?.('overlay', 'auto') && canTransitionDisplay();
}

async function closeSheet() {
  if (!sheetDialog.open) return;
  if (!supportsTopLayerExit()) {
    sheetDialog.setAttribute('data-closing', '');
    const anims = sheetDialog.getAnimations({ subtree: true });
    if (anims.length > 0) {
      await Promise.race([
        Promise.allSettled(anims.map((a) => a.finished)),
        new Promise((r) => setTimeout(r, 600)),
      ]);
    }
    if (!sheetDialog.hasAttribute('data-closing')) return;
    sheetDialog.removeAttribute('data-closing');
  }
  sheetDialog.close();
}

function openSheet(html) {
  sheetBody.innerHTML = html;
  if (!sheetDialog.open) sheetDialog.showModal();
  sheetDialog.scrollTop = 0;
}

sheetDialog.addEventListener('cancel', (event) => {
  event.preventDefault();
  closeSheet();
});

if (!('closedBy' in HTMLDialogElement.prototype)) {
  const isOutside = (e, dialog) => {
    const r = dialog.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  let pressedOutside = false;
  sheetDialog.addEventListener('pointerdown', (e) => { pressedOutside = isOutside(e, sheetDialog); });
  sheetDialog.addEventListener('pointerup', (e) => { if (pressedOutside && isOutside(e, sheetDialog)) closeSheet(); });
}

function announce(message) {
  if (typeof document.ariaNotify === 'function') {
    document.ariaNotify(message);
  } else if (srAnnouncer) {
    srAnnouncer.textContent = '';
    requestAnimationFrame(() => { srAnnouncer.textContent = message; });
  }
}

let activeToastTimer = null;
function showToast(message, { actionLabel = null, onAction = null, duration = 3400 } = {}) {
  toastRegion.innerHTML = '';
  clearTimeout(activeToastTimer);

  const toast = document.createElement('div');
  toast.className = 'toast-item';
  toast.setAttribute('popover', 'manual');
  toast.innerHTML = `
    <span>${escapeHtml(message)}</span>
    ${actionLabel ? `<button type="button" class="toast-action">${escapeHtml(actionLabel)}</button>` : ''}
    <button type="button" class="toast-close" aria-label="Dismiss notification">${ICONS.x}</button>
  `;
  toastRegion.appendChild(toast);

  const dismiss = () => {
    clearTimeout(activeToastTimer);
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch { toast.remove(); }
  };

  toast.querySelector('.toast-close')?.addEventListener('click', dismiss);
  if (actionLabel && onAction) {
    toast.querySelector('.toast-action')?.addEventListener('click', () => { onAction(); dismiss(); });
  }

  try { toast.showPopover(); } catch { toast.classList.add(':popover-open'); }
  announce(actionLabel ? `${message}. Actions available` : message);

  activeToastTimer = setTimeout(() => {
    if (!toast.contains(document.activeElement)) dismiss();
  }, duration);
}

async function copyText(text, label = 'Copied') {
  try { await navigator.clipboard.writeText(text); } catch {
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
// HELPERS & PRICING
// ============================================================================
function escapeHtml(str) {
  return String(str ?? '').replace(/[&<>"']/g, (m) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[m]);
}

function formatPrice(idr) {
  if (state.currency === 'USD') {
    const usd = (idr / 16000).toFixed(2).replace('.', ',');
    return `USD ${usd}`;
  }
  return `IDR ${new Intl.NumberFormat('id-ID').format(Math.round(idr))}`;
}

// ---- Daftar paket: paket negara yang dipilih dulu, baru yang cakupannya lebih luas ----
function planCoverage(p) {
  const ids = new Set(p.countries);
  (p.coverageList || []).forEach((c) => {
    const match = ALL_COUNTRIES.find((x) => x.flag === c.flag);
    if (match) ids.add(match.id);
  });
  return ids;
}

function getPlanSections(sel = state.selectedCountries.length ? state.selectedCountries : ['jp', 'tw']) {
  const covers = (p) => { const c = planCoverage(p); return sel.every((id) => c.has(id)); };
  const isExact = (p) => p.countryCount === sel.length && covers(p);
  const generated = generatePlans(sel);
  const exact = TRAVEL_PLANS.filter(isExact);
  if (exact.length < 2) {
    generated
      .filter((p) => isExact(p) && !exact.some((e) => e.quotaGB === p.quotaGB && e.network === p.network))
      .forEach((p) => exact.push(p));
  }
  const wider = TRAVEL_PLANS.filter((p) => !isExact(p) && covers(p));
  if (!wider.some((p) => p.badge === 'Regional')) {
    const regional = generated.find((p) => !isExact(p) && covers(p));
    if (regional) wider.push(regional);
  }
  return { exact, wider };
}

const getExactPlanIds = () => new Set(getPlanSections().exact.map((p) => p.id));

function getDynamicPlansForSelection() {
  const { exact, wider } = getPlanSections();
  return [...exact, ...wider];
}

function generatePlans(sel) {
  const picked = sel.map((id) => getCountry(id));
  const titleBase = picked.slice(0, 2).map((c) => c.name).join(' · ') + (picked.length > 2 ? ` +${picked.length - 2}` : '');
  const regionLabel = picked.slice(0, 2).map((c) => c.name).join(' · ') + (picked.length > 2 ? ` +${picked.length - 2}` : '');
  const countryNames = picked.length <= 2 ? picked.map((c) => c.name).join(', ') : `${picked.length} countries`;
  const basePrice = Math.round(
    (picked.reduce((s, c) => s + (c.basePrice || 155000), 0) / picked.length + (picked.length > 1 ? 20000 : 0)) / 5000
  ) * 5000;
  const primaryRegion = picked[0]?.region || 'Asia';
  const regionCount = ALL_COUNTRIES.filter((c) => c.region === primaryRegion).length;
  const operators = picked.slice(0, 2).map((c) => (c.carrier || '5G Partner').split(' · ')[0]).join(' · ');
  const cov = picked.map((c) => ({ country: c.name, flag: c.flag, net: `5G · ${c.carrier || 'Local 5G Partner'}` }));
  const cov4g = picked.map((c) => ({ country: c.name, flag: c.flag, net: `4G · ${(c.carrier || 'Partner').split(' · ')[0]}` }));

  return [
    {
      id: `dyn-${sel.join('-')}-4g`,
      title: `${titleBase} 4G`,
      regionLabel,
      countries: sel,
      countryNames,
      countryCount: sel.length,
      quotaGB: 10,
      quotaLabel: '10 GB',
      days: 15,
      priceIDR: Math.max(45000, basePrice - 20000),
      network: '4G',
      networkDetail: '4G LTE',
      operators,
      operatorCount: operators,
      hotspot: true,
      topup: true,
      badge: null,
      twinGroup: '10gb-15d',
      coverageList: cov4g,
    },
    {
      id: `dyn-${sel.join('-')}-5g`,
      title: `${titleBase} 5G`,
      regionLabel,
      countries: sel,
      countryNames,
      countryCount: sel.length,
      quotaGB: 10,
      quotaLabel: '10 GB',
      days: 15,
      priceIDR: basePrice,
      network: '5G',
      networkDetail: '5G / 4G',
      operators,
      operatorCount: `${Math.max(2, sel.length)} operator`,
      hotspot: true,
      topup: true,
      badge: 'Best value',
      twinGroup: '10gb-15d',
      coverageList: cov,
    },
    {
      id: `dyn-${sel.join('-')}-regional`,
      title: `${primaryRegion} ${regionCount} countries`,
      regionLabel: `${primaryRegion} ${regionCount} countries`,
      countries: sel.length >= 3 ? sel.slice(0, 3) : ALL_COUNTRIES.filter((c) => c.region === primaryRegion).slice(0, 3).map((c) => c.id),
      countryNames: `${regionCount} countries`,
      countryCount: regionCount,
      quotaGB: 10,
      quotaLabel: '10 GB',
      days: 30,
      priceIDR: basePrice + 55000,
      network: '4G/5G',
      networkDetail: '4G / 5G',
      operators: 'Varies by country',
      operatorCount: `${regionCount} countries`,
      hotspot: true,
      topup: true,
      badge: 'Regional',
      twinGroup: '10gb-15d',
      coverageList: ALL_COUNTRIES.filter((c) => c.region === primaryRegion).slice(0, 8).map((c) => ({ country: c.name, flag: c.flag, net: `5G · ${c.carrier}` })),
    },
    {
      id: `dyn-${sel.join('-')}-20gb`,
      title: `${titleBase} 5G`,
      regionLabel,
      countries: sel,
      countryNames,
      countryCount: sel.length,
      quotaGB: 20,
      quotaLabel: '20 GB',
      days: 30,
      priceIDR: Math.round((basePrice * 1.55) / 5000) * 5000,
      network: '5G',
      networkDetail: '5G / 4G',
      operators,
      operatorCount: `${Math.max(2, sel.length)} operator`,
      hotspot: true,
      topup: true,
      badge: null,
      twinGroup: null,
      coverageList: cov,
    },
    {
      id: `dyn-${sel.join('-')}-5gb`,
      title: `${titleBase} Saver`,
      regionLabel,
      countries: sel,
      countryNames,
      countryCount: sel.length,
      quotaGB: 5,
      quotaLabel: '5 GB',
      days: 7,
      priceIDR: Math.max(39000, Math.round((basePrice * 0.55) / 5000) * 5000),
      network: '5G',
      networkDetail: '5G / 4G',
      operators,
      operatorCount: operators,
      hotspot: true,
      topup: true,
      badge: 'Promo',
      twinGroup: null,
      coverageList: cov,
    },
  ];
}

function getPlan(id = state.selectedPlanId) {
  const all = [...getDynamicPlansForSelection(), ...TRAVEL_PLANS];
  return all.find((p) => p.id === id) || all[1] || TRAVEL_PLANS[1];
}

function getIdPlan(id = state.selectedIdPlanId) {
  return INDONESIA_PLANS.find((p) => p.id === id) || INDONESIA_PLANS[0];
}

function getPaymentMethod(id = state.paymentMethodId) {
  return PAYMENT_METHODS.find((m) => m.id === id) || PAYMENT_METHODS[1];
}

function getActiveEsim(id = state.activeEsimId) {
  if (typeof id === 'string' && id.startsWith('gift-')) return giftEsim(id.slice(5));
  if (typeof id === 'string' && id.startsWith('sent-')) {
    const g = findSentGift(id.slice(5));
    const who = g.to.split(' ')[0];
    return { id, gift: true, sentId: g.id, who, tag: g.label, tagColor: g.color, name: g.title, label: `${who}’s eSIM`, labelBg: '#e5e0fe', countries: g.countries, quotaTotalGB: g.quotaGB, quotaLeftGB: g.quotaGB, daysTotal: g.days, daysLeft: g.days };
  }
  return state.esims.find((e) => e.id === id) || state.esims[0];
}

function getCountry(id) {
  return ALL_COUNTRIES.find((c) => c.id === id) || POPULAR_DESTINATIONS.find((c) => c.id === id) || { id, name: id, idName: id, flag: FLAGS.jp };
}

function formatGiftArrival(isoDate, time = '09:00') {
  const [y, m, d] = (isoDate || '2026-12-24').split('-').map(Number);
  const dt = new Date(y, (m || 12) - 1, d || 24);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${days[dt.getDay()]}, ${dt.getDate()} ${months[dt.getMonth()]} · ${time}`;
}

function renderDonutRing({ pct, size = 64, thickness = 6, fillColor = '#5233fd', trackColor = '#e9e6f5' }) {
  const clamped = Math.max(0, Math.min(100, pct));
  const half = size / 2;
  const r = half - thickness / 2;
  const c = 2 * Math.PI * r;
  const offset = c * (1 - clamped / 100);
  return `
    <svg class="donut-ring-svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" aria-hidden="true">
      <circle cx="${half}" cy="${half}" r="${r}" fill="none" stroke="${trackColor}" stroke-width="${thickness}" />
      ${clamped > 0 ? `<circle class="donut-ring-arc" cx="${half}" cy="${half}" r="${r}" fill="none" stroke="${fillColor}" stroke-width="${thickness}" stroke-linecap="round" stroke-dasharray="${c.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" transform="rotate(-90 ${half} ${half})" />` : ''}
    </svg>
  `;
}

function renderFlags(countryCodes, size = '') {
  return `<span class="flag-stack ${size}">${countryCodes
    .slice(0, 3)
    .map((c) => `<img src="${FLAGS[c] || FLAGS.jp}" alt="${c.toUpperCase()}" width="24" height="24">`)
    .join('')}</span>`;
}

function currentRoute() {
  return state.stack[state.stack.length - 1];
}

function getFilteredPlans() {
  let list = getDynamicPlansForSelection();
  if (state.planFilterDataMin > 0) list = list.filter((p) => p.quotaGB >= state.planFilterDataMin);
  if (state.planFilterDays > 0) list = list.filter((p) => p.days >= state.planFilterDays);
  if (state.planFilterBudgetMax < 300000) list = list.filter((p) => p.priceIDR <= state.planFilterBudgetMax);
  if (state.planFilter5G) list = list.filter((p) => p.network.includes('5G'));
  if (state.planFilterHotspot) list = list.filter((p) => p.hotspot);

  if (state.planSort === 'price-asc') list.sort((a, b) => a.priceIDR - b.priceIDR);
  else if (state.planSort === 'price-desc') list.sort((a, b) => b.priceIDR - a.priceIDR);
  else if (state.planSort === 'quota-desc') list.sort((a, b) => b.quotaGB - a.quotaGB);
  else if (state.planSort === 'quota-asc') list.sort((a, b) => a.quotaGB - b.quotaGB);
  else if (state.planSort === 'days-desc') list.sort((a, b) => b.days - a.days);
  else list.sort((a, b) => a.priceIDR - b.priceIDR);
  return list;
}

// Top up hanya menawarkan paket yang mencakup SEMUA negara di eSIM itu (eSIM-nya tetap sama)
function topupChoices(esim) {
  const countries = esim.countries?.length ? esim.countries : ['id'];
  const { exact, wider } = getPlanSections(countries);
  const plans = [...exact, ...wider].filter((p) => p.topup !== false).sort((a, b) => a.priceIDR - b.priceIDR);
  const gb = esim.lastPlan?.gb ?? esim.quotaTotalGB;
  const days = esim.lastPlan?.days ?? esim.daysTotal;
  const matches = exact.filter((p) => p.quotaGB === gb && p.days === days);
  const same = { gb, days, price: esim.lastPlan?.price ?? (matches.find((p) => p.network === '5G') || matches[0] || plans[0])?.priceIDR ?? 185000, label: `${gb} GB · ${days} days` };
  const others = plans.filter((p) => !(p.quotaGB === gb && p.days === days));
  const picks = [others.find((p) => p.quotaGB < gb), others.find((p) => p.quotaGB > gb)].filter(Boolean);
  others.forEach((p) => { if (picks.length < 2 && !picks.includes(p)) picks.push(p); });
  return { same, picks, others };
}

function getTopupOption() {
  const { same, others } = topupChoices(getActiveEsim());
  const p = others.find((x) => x.id === state.selectedTopupPlan);
  return p ? { gb: p.quotaGB, days: p.days, price: p.priceIDR, label: `${p.quotaGB} GB · ${p.days} days` } : same;
}

// Voucher: satu data & satu tampilan untuk halaman Promo Code dan sheet Vouchers
// Isi checkout saat ini, untuk mengecek syarat voucher. amount null = seluruh subtotal
function checkoutLines() {
  const mode = state.checkoutMode;
  if (mode === 'cart') {
    return state.cart.filter((i) => i.selected).map((i) => ({ type: i.type, gift: i.whoFor === 'gift', countries: i.countries || ['id'], amount: i.priceIDR * i.qty }));
  }
  const line = (type, countries, gift = false) => [{ type, countries, gift, amount: null }];
  if (mode === 'indonesia') return line('Indonesia', ['id']);
  if (mode === 'netra-card') return line('Netra Card', []);
  if (mode === 'topup') {
    const esim = getActiveEsim();
    const local = esim.countries.join() === 'id';
    return line(local ? 'Indonesia' : 'Travel', esim.countries, Boolean(esim.gift));
  }
  if (mode === 'tripmix') return line('Travel', state.tripmix.countries.length ? state.tripmix.countries : ['jp', 'sg', 'kr']);
  if (mode === 'gift') {
    const draft = state.giftDraft || planBase(getPlan());
    return line(draft.type || 'Travel', draft.countries || ['id'], true);
  }
  return line('Travel', getPlan().countries);
}

// Bagian dari subtotal yang memenuhi syarat voucher (0 = voucher tidak berlaku di pesanan ini)
function voucherBase(v, subtotal) {
  return checkoutLines().filter(v.appliesTo).reduce((sum, l) => sum + (l.amount ?? subtotal), 0);
}
const isVoucherUsable = (v) => checkoutLines().some(v.appliesTo);
const voucherSaving = (v, subtotal) => {
  const base = voucherBase(v, subtotal);
  return base > 0 && base >= v.minSpend ? voucherDiscount(v, base) : 0;
};

// mode: 'select' (sheet checkout) | 'copy' (Promo, tersedia) | 'claimed' (Promo, sudah dipakai)
function renderVoucherTicket(v, mode, opts = {}) {
  const usable = mode === 'select' ? isVoucherUsable(v) : true; // ketersediaan hanya relevan saat checkout
  const picked = mode === 'select' && usable && state.tempVoucher === v.code;
  const stub = `
    <div class="vt-stub ${v.stubStyle || 'muted'}">
      ${ICONS.ticket}
      <span>${escapeHtml(v.stub)}</span>
    </div>`;
  const body = `
    <div style="flex:1;min-width:0">
      <strong style="display:block;font-size:15.5px;font-weight:800;color:${usable ? 'var(--text-ink)' : 'var(--text-tertiary)'}">${escapeHtml(v.code)}</strong>
      <small style="display:block;font-size:13px;color:var(--text-secondary)">${escapeHtml(v.title)}</small>
      <small style="display:block;font-size:12px;color:var(--text-ink);font-weight:600;margin-top:2px">${escapeHtml(v.meta)}</small>
      ${v.note && (mode === 'copy' || (mode === 'select' && !usable)) ? `<small style="display:block;font-size:12px;color:var(--status-warn);font-weight:700;margin-top:3px">${escapeHtml(v.note)}</small>` : ''}
    </div>`;
  if (mode === 'select') {
    return `
      <button type="button" class="voucher-ticket ${picked ? 'is-selected' : ''} ${usable ? '' : 'is-disabled'}" data-action="pick-temp-voucher" data-code="${v.code}" ${usable ? '' : 'disabled'}>
        ${stub}
        <div class="vt-body">
          ${body}
          ${usable ? `<span class="circle-check ${picked ? 'is-checked' : ''}" style="${picked ? 'background:var(--brand-primary-strong);border-color:var(--brand-primary-strong);color:#fff' : ''}">${picked ? ICONS.check : ''}</span>` : ''}
        </div>
      </button>`;
  }
  if (mode === 'copy') {
    return `
      <div class="voucher-ticket ${usable ? '' : 'is-disabled'}">
        ${stub}
        <div class="vt-body">
          ${body}
          <button type="button" class="btn btn--primary btn--xs" data-action="promo-copy-code" data-code="${escapeHtml(v.code)}">${ICONS.copy} Copy</button>
        </div>
      </div>`;
  }
  return `
    <div class="voucher-ticket is-claimed">
      ${stub}
      <div class="vt-body">
        ${body}
        ${opts.isFreeEsim
          ? `<button type="button" class="btn btn--primary btn--xs" data-action="promo-view-claimed" data-id="${opts.id}">View details</button>`
          : '<span class="badge badge--success">Used</span>'}
      </div>
    </div>`;
}

function cardLines() {
  return state.cart.filter((i) => i.selected && i.type === 'Netra Card');
}
function needsShipping() {
  return state.checkoutMode === 'netra-card' || (state.checkoutMode === 'cart' && cardLines().length > 0);
}
function orderHasEsim() {
  if (state.checkoutMode === 'netra-card') return state.ncBundleAdded;
  if (state.checkoutMode !== 'cart') return true;
  return state.cart.some((i) => i.selected && (i.type !== 'Netra Card' || i.key === 'netra-card|bundle'));
}

/* demo "today" is Sun 20 Dec 2026 (day 1 of the Japan–Korea trip) */
function demoUntil(days) {
  const d = new Date(2026, 11, 20 + days);
  return `${d.getDate()} ${['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][d.getMonth()]} ${d.getFullYear()}`;
}

/* typo domain email yang sering kejadian: disarankan, tidak memblokir */
const MAIL_TYPOS = { 'gmial.com': 'gmail.com', 'gmai.com': 'gmail.com', 'gmal.com': 'gmail.com', 'gamil.com': 'gmail.com', 'gnail.com': 'gmail.com', 'gmail.co': 'gmail.com', 'gmail.cm': 'gmail.com', 'yaho.com': 'yahoo.com', 'yahooo.com': 'yahoo.com', 'hotmial.com': 'hotmail.com', 'hotmai.com': 'hotmail.com', 'outlok.com': 'outlook.com', 'iclod.com': 'icloud.com', 'icoud.com': 'icloud.com' };
function emailSuggestion(value) {
  const m = String(value || '').trim().toLowerCase().match(/^([^@\s]+)@([^@\s]+)$/);
  if (!m) return '';
  const fixed = MAIL_TYPOS[m[2]] || m[2].replace(/\.(con|cmo|ocm|comm|vom|xom|cpm)$/, '.com');
  return fixed === m[2] ? '' : `${m[1]}@${fixed}`;
}
function mailHint(value, inputId) {
  const s = emailSuggestion(value);
  return s ? `Did you mean <strong>${escapeHtml(s)}</strong>? <button type="button" class="link-btn" data-action="fix-email" data-input="${inputId}" data-value="${escapeHtml(s)}">Use it</button>` : '';
}
function showMailHint(input) {
  const box = document.querySelector(`[data-mail-hint="${input.id}"]`);
  if (box) box.innerHTML = mailHint(input.value, input.id);
  return emailSuggestion(input.value);
}
/* peringatkan sekali; tekan tombol lagi berarti emailnya memang itu */
const mailAccepted = new Set();
function mailNeedsCheck(input) {
  const value = input.value.trim().toLowerCase();
  if (!showMailHint(input) || mailAccepted.has(value)) return false;
  mailAccepted.add(value);
  input.focus();
  input.scrollIntoView({ block: 'center' });
  showToast('Check the email address. Press again to keep it.');
  return true;
}

function getCheckoutSummary() {
  let subtotal = 0;
  let title = '';
  let spec = '';
  let flags = [FLAGS.jp, FLAGS.tw];
  let tags = [];

  if (state.checkoutMode === 'cart') {
    const items = state.cart.filter((i) => i.selected);
    subtotal = items.reduce((sum, i) => sum + i.priceIDR * i.qty, 0);
    const names = [...new Set(items.map((i) => i.title))];
    title = plural(cartUnits(items), 'item');
    spec = names.slice(0, 2).join(' + ') + (names.length > 2 ? ` +${names.length - 2}` : '');
    flags = [...new Set(items.flatMap((i) => i.flags || []))];
    tags = [{ text: 'Mixed cart', cls: 'badge--blue' }];
  } else if (state.checkoutMode === 'indonesia') {
    const p = getIdPlan();
    subtotal = p.priceIDR;
    title = `${p.name} · ${state.selectedIdNumber}`;
    spec = `${p.quotaLabel} · ${p.days} days`;
    flags = [FLAGS.id];
    tags = [{ text: 'eSIM Indonesia', cls: 'badge--blue' }, { text: 'WNI · NIK+KK', cls: 'badge--warn' }];
  } else if (state.checkoutMode === 'tripmix') {
    const countries = state.tripmix.countries.length ? state.tripmix.countries : ['jp', 'sg', 'kr'];
    const matchGB = state.tripmix.dataGB + 5;
    const matchDays = state.tripmix.days + 1;
    subtotal = 199000;
    title = countries.map((c) => getCountry(c).name).join(' · ');
    spec = `${matchGB} GB · ${matchDays} days`;
    flags = countries.map((c) => FLAGS[c] || FLAGS.jp);
    tags = [{ text: 'TripMix Best Match', cls: 'badge--lime-soft' }, { text: 'For me', cls: 'badge--blue' }];
  } else if (state.checkoutMode === 'topup') {
    const esim = getActiveEsim();
    const opt = getTopupOption();
    subtotal = opt.price;
    title = `Top up · ${esim.name}`;
    spec = `+${opt.label}`;
    flags = esim.countries.map((c) => FLAGS[c] || FLAGS.jp);
    tags = [{ text: 'Top-up', cls: 'badge--blue' }, ...(esim.gift ? [{ text: `To: ${esim.who}`, cls: 'badge--blue' }] : []), ...((esim.gift ? esim.tag : esim.label) ? [{ text: esim.gift ? esim.tag : esim.label, cls: 'badge--lime-soft', ...(esim.gift ? { dot: esim.tagColor } : {}) }] : [])];
  } else if (state.checkoutMode === 'gift') {
    const draft = state.giftDraft || planBase(getPlan());
    const people = state.gift.recipients;
    subtotal = draft.priceIDR * people.length;
    title = draft.title;
    spec = `${draft.spec}${people.length > 1 ? ` × ${people.length}` : ''}`;
    flags = draft.flags;
    tags = [
      { text: state.gift.scheduleType === 'later' ? 'Scheduled gift' : 'Instant gift', cls: 'badge--lime-soft' },
      { text: `To: ${recipientList(people)}`, cls: 'badge--blue' },
    ];
  } else if (state.checkoutMode === 'netra-card') {
    subtotal = 350000 * state.ncQty + (state.ncBundleAdded ? 35000 : 0);
    title = `Netra Card × ${state.ncQty}${state.ncBundleAdded ? ' + Telkomsel 3 GB' : ''}`;
    spec = 'Ships via JNE Regular (2–3 days)';
    flags = [FLAGS.id];
    tags = [{ text: 'Android adapter', cls: 'badge--blue' }, { text: 'Free shipping', cls: 'badge--success' }];
  } else {
    const p = getPlan();
    subtotal = p.priceIDR;
    title = p.regionLabel;
    spec = `${p.quotaLabel} · ${p.days} days`;
    flags = p.countries.map((c) => FLAGS[c]);
    tags = [
      { text: 'For me', cls: 'badge--blue' },
    ];
  }

  const serviceFee = 1000;
  const pm = getPaymentMethod();
  const paymentFee = pm.feeIDR;
  const voucherObj = VOUCHERS.find((v) => v.code === state.appliedVoucher);
  const discount = voucherObj ? voucherSaving(voucherObj, subtotal) : 0;
  const total = Math.max(0, subtotal + serviceFee + paymentFee - discount);

  return { subtotal, serviceFee, paymentFee, voucherObj, discount, total, title, spec, flags, tags };
}

// ============================================================================
// DIRECTIONAL VIEW TRANSITIONS ROUTER
// ============================================================================
let entranceTimer = null;
// ============================================================================
// iOS-STYLE NAVIGATION ENGINE
// Push / pop with parallax (-30%), dimmed underlay and edge shadow, a cross-dissolve for
// tab switches, plus an interactive edge-swipe-back gesture. The outgoing screen is cloned
// into an inert "ghost" layer so both pages animate on the compositor via WAAPI.
// ============================================================================
const IOS_EASE = 'cubic-bezier(0.32, 0.72, 0, 1)';
const PUSH_MS = 430;
const POP_MS = 400;
const PARALLAX = 0.3;
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let finishActiveTransition = null;
let isSwiping = false;

function makeGhost() {
  const ghost = viewport.cloneNode(true);
  ghost.removeAttribute('id');
  ghost.classList.remove('is-entering');
  ghost.classList.add('screen-ghost');
  // Klon iframe akan memuat ulang halaman; ganti dengan panel statis agar transisi tetap mulus.
  ghost.querySelectorAll('iframe').forEach((f) => {
    const panel = document.createElement('div');
    panel.className = 'ts-embed ts-embed--ghost';
    f.replaceWith(panel);
  });
  ghost.setAttribute('inert', '');
  ghost.setAttribute('aria-hidden', 'true');
  ghost.removeAttribute('tabindex');
  Object.assign(ghost.style, {
    position: 'absolute',
    left: `${viewport.offsetLeft}px`,
    top: `${viewport.offsetTop}px`,
    width: `${viewport.offsetWidth}px`,
    height: `${viewport.offsetHeight}px`,
    margin: '0',
    pointerEvents: 'none',
  });
  viewport.after(ghost);
  ghost.scrollTop = viewport.scrollTop;
  return ghost;
}

function makeDim() {
  const dim = document.createElement('div');
  dim.className = 'nav-dim';
  Object.assign(dim.style, {
    position: 'absolute',
    left: `${viewport.offsetLeft}px`,
    top: `${viewport.offsetTop}px`,
    width: `${viewport.offsetWidth}px`,
    height: `${viewport.offsetHeight}px`,
    pointerEvents: 'none',
    opacity: '0',
  });
  viewport.after(dim);
  return dim;
}

const EDGE_SHADOW = '-10px 0 32px rgba(27, 0, 103, 0.20), -1px 0 0 rgba(27, 0, 103, 0.06)';

// ---- Zoom origin: remember what the user tapped so the next page can grow out of it ----
let lastTap = null;
document.addEventListener('click', (e) => {
  const el = e.target.closest?.('button, a, [role="button"], .card, .list-row');
  lastTap = el ? { el, t: performance.now() } : null;
}, true);

// Device is drawn at its real proportions (440 x 956 pt screen); on shorter windows the whole phone is scaled to fit.
let FIT = 1;
const DEVICE_FRAME_H = 974; // 956 screen + 2 x 9 rim/bezel
function updateFit() {
  const frame = document.getElementById('device-frame');
  if (!frame) return;
  const stage = frame.parentElement;
  if (window.innerWidth <= 860) FIT = 1;
  else FIT = Math.max(0.5, Math.min(1, (window.innerHeight - 44) / DEVICE_FRAME_H, (stage.clientWidth - 24) / 458));
  document.documentElement.style.setProperty('--fit', FIT.toFixed(4));
}
window.addEventListener('resize', updateFit);
updateFit();

function takeOrigin() {
  const tap = lastTap;
  lastTap = null;
  if (!tap || performance.now() - tap.t > 700 || !tap.el.isConnected) return null;
  const el = tap.el;
  if (el.closest('.nav-bar, .sticky-cta, .floating-tabbar, dialog, aside, .proto-rail, .tab-item')) return null;
  const r = el.getBoundingClientRect();
  const v = viewport.getBoundingClientRect();
  const k = FIT || 1;
  if (r.width / k < 56 || r.height / k < 44) return null;
  if (r.height > v.height * 0.7 || r.bottom < v.top || r.top > v.bottom) return null;
  const radius = parseFloat(getComputedStyle(el).borderTopLeftRadius) || 18;
  return { x: (r.left - v.left) / k, y: (r.top - v.top) / k, w: r.width / k, h: r.height / k, r: Math.min(radius, r.height / k / 2) };
}

const ZOOM_EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
const ZOOM_IN_MS = 520;
const ZOOM_OUT_MS = 440;

// Transform + clip that make the full page look like it sits inside the tapped element.
function zoomFrame(o, vw, vh) {
  const s = Math.max(o.w / vw, 0.1);
  const localH = o.h / s;
  const iy = Math.max(0, (vh - localH) / 2);
  const tx = o.x + o.w / 2 - vw / 2;
  const ty = o.y + o.h / 2 - vh / 2;
  return {
    transform: `translate3d(${tx}px, ${ty}px, 0) scale(${s})`,
    clipPath: `inset(${iy}px 0px ${iy}px 0px round ${o.r / s}px)`,
  };
}
const ZOOM_FULL = { transform: 'translate3d(0,0,0) scale(1)', clipPath: 'inset(0px 0px 0px 0px round 0px)' };

function performTransition(rawUpdate, direction = 'forward', origin = null) {
  if (finishActiveTransition) finishActiveTransition();

  if (reducedMotion() || !viewport.animate) {
    rawUpdate();
    return;
  }

  const ghost = makeGhost();
  const dim = direction === 'forward' || direction === 'backward' ? makeDim() : null;
  rawUpdate();

  const w = viewport.offsetWidth;
  const animations = [];
  const opts = (ms, extra = {}) => ({ duration: ms, easing: IOS_EASE, ...extra });
  let done = false;

  const cleanup = () => {
    if (done) return;
    done = true;
    finishActiveTransition = null;
    for (const an of animations) { try { an.cancel(); } catch { /* noop */ } }
    ghost.remove();
    dim?.remove();
    viewport.style.zIndex = '';
    viewport.style.boxShadow = '';
    viewport.classList.remove('is-transitioning');
  };

  viewport.classList.add('is-transitioning');

  const vw = viewport.offsetWidth;
  const vh = viewport.offsetHeight;

  if (origin && direction === 'forward') {
    // iOS-18 style zoom: new page grows out of the tapped element, old page recedes
    const from = zoomFrame(origin, vw, vh);
    ghost.style.zIndex = '2';
    dim.style.zIndex = '3';
    viewport.style.zIndex = '4';
    animations.push(
      ghost.animate(
        [{ transform: 'scale(1)' }, { transform: 'scale(0.93)' }],
        { duration: ZOOM_IN_MS, easing: ZOOM_EASE, fill: 'forwards' },
      ),
      dim.animate([{ opacity: 0 }, { opacity: 1 }], { duration: ZOOM_IN_MS, easing: ZOOM_EASE, fill: 'forwards' }),
      viewport.animate(
        [
          { ...from, opacity: 0 },
          { offset: 0.3, opacity: 1 },
          { ...ZOOM_FULL, opacity: 1 },
        ],
        { duration: ZOOM_IN_MS, easing: ZOOM_EASE },
      ),
    );
  } else if (origin && direction === 'backward') {
    const to = zoomFrame(origin, vw, vh);
    ghost.style.zIndex = '3';
    dim.style.zIndex = '2';
    viewport.style.zIndex = '1';
    animations.push(
      ghost.animate(
        [
          { ...ZOOM_FULL, opacity: 1 },
          { offset: 0.7, opacity: 1 },
          { ...to, opacity: 0 },
        ],
        { duration: ZOOM_OUT_MS, easing: ZOOM_EASE, fill: 'forwards' },
      ),
      dim.animate([{ opacity: 1 }, { opacity: 0 }], { duration: ZOOM_OUT_MS, easing: ZOOM_EASE, fill: 'forwards' }),
      viewport.animate(
        [{ transform: 'scale(0.93)' }, { transform: 'scale(1)' }],
        { duration: ZOOM_OUT_MS, easing: ZOOM_EASE },
      ),
    );
  } else if (direction === 'forward') {
    ghost.style.zIndex = '2';
    dim.style.zIndex = '3';
    viewport.style.zIndex = '4';
    viewport.style.boxShadow = EDGE_SHADOW;
    animations.push(
      ghost.animate(
        [{ transform: 'translate3d(0,0,0)' }, { transform: `translate3d(${-w * PARALLAX}px,0,0)` }],
        opts(PUSH_MS, { fill: 'forwards' }),
      ),
      dim.animate([{ opacity: 0 }, { opacity: 1 }], opts(PUSH_MS, { fill: 'forwards' })),
      viewport.animate([{ transform: 'translate3d(100%,0,0)' }, { transform: 'translate3d(0,0,0)' }], opts(PUSH_MS)),
    );
  } else if (direction === 'backward') {
    ghost.style.zIndex = '3';
    ghost.style.boxShadow = EDGE_SHADOW;
    dim.style.zIndex = '2';
    viewport.style.zIndex = '1';
    animations.push(
      dim.animate([{ opacity: 1 }, { opacity: 0 }], opts(POP_MS, { fill: 'forwards' })),
      ghost.animate(
        [{ transform: 'translate3d(0,0,0)' }, { transform: 'translate3d(100%,0,0)' }],
        opts(POP_MS, { fill: 'forwards' }),
      ),
      viewport.animate(
        [{ transform: `translate3d(${-w * PARALLAX}px,0,0)` }, { transform: 'translate3d(0,0,0)' }],
        opts(POP_MS),
      ),
    );
  } else {
    // tab / reset: quick cross-dissolve with a hint of depth
    ghost.style.zIndex = '2';
    viewport.style.zIndex = '1';
    const soft = { duration: 240, easing: 'cubic-bezier(0.25, 0.8, 0.25, 1)' };
    animations.push(
      ghost.animate(
        [{ opacity: 1, transform: 'scale(1)' }, { opacity: 0, transform: 'scale(0.975)' }],
        { ...soft, duration: 180, fill: 'forwards' },
      ),
      viewport.animate(
        [{ opacity: 0, transform: 'scale(1.018)' }, { opacity: 1, transform: 'scale(1)' }],
        soft,
      ),
    );
  }

  finishActiveTransition = cleanup;
  Promise.all(animations.map((an) => an.finished)).then(cleanup, cleanup);
}

function navigate(screen, params = {}, direction = 'forward') {
  if (screen === 'home' && !state.returning) {
    // Selesai onboarding/login di install pertama → peluncuran berikutnya cukup splash
    try { localStorage.setItem('netra-returning', '1'); } catch (_) {}
  }
  closeSheet();
  clearCountdown();
  const top = state.stack[state.stack.length - 1];
  if (top) top.scroll = viewport.scrollTop;
  const origin = direction === 'forward' ? takeOrigin() : null;
  if (direction === 'tab' || direction === 'reset') {
    state.tripBuy = null;
    state.tripResume = null;
    state.stack = [{ screen, params }];
  } else {
    state.stack.push({ screen, params, origin });
  }
  performTransition(() => {
    render();
    viewport.scrollTop = 0;
  }, direction === 'reset' ? 'tab' : direction, origin);
}

function goBack() {
  closeSheet();
  clearCountdown();
  if (state.stack.length > 1) {
    const leaving = state.stack.pop();
    const restore = state.stack[state.stack.length - 1].scroll || 0;
    performTransition(() => {
      render();
      viewport.scrollTop = restore;
    }, 'backward', leaving?.origin || null);
  } else {
    navigate('home', {}, 'tab');
  }
}

// ---- Interactive edge-swipe back (finger-tracked, like iOS) -----------------
(() => {
  const EDGE = 26;
  let g = null;

  const reset = () => { g = null; };

  viewport.addEventListener('pointerdown', (e) => {
    if (isSwiping || state.stack.length < 2 || sheetDialog.open || reducedMotion()) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    const r = viewport.getBoundingClientRect();
    if ((e.clientX - r.left) / FIT > EDGE) return;
    g = { id: e.pointerId, x0: e.clientX, y0: e.clientY, w: r.width / FIT, started: false, samples: [] };
  });

  viewport.addEventListener('pointermove', (e) => {
    if (!g || e.pointerId !== g.id) return;
    const dx = (e.clientX - g.x0) / FIT;
    const dy = (e.clientY - g.y0) / FIT;
    if (!g.started) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) { reset(); return; }
      if (dx < 9) return;
      start(e);
    }
    const x = Math.max(0, dx);
    g.samples.push({ x, t: performance.now() });
    if (g.samples.length > 6) g.samples.shift();
    apply(x);
  });

  const end = (e) => {
    if (!g || e.pointerId !== g.id) return;
    if (!g.started) { reset(); return; }
    const x = Math.max(0, (e.clientX - g.x0) / FIT);
    const now = performance.now();
    const recent = g.samples.filter((s) => now - s.t < 110);
    const first = recent[0];
    const last = recent[recent.length - 1];
    const v = first && last && last.t > first.t ? (last.x - first.x) / (last.t - first.t) : 0;
    const commit = e.type !== 'pointercancel' && (x / g.w > 0.4 || v > 0.55) && v > -0.3;
    settle(x, commit, v);
    try { viewport.releasePointerCapture(g.id); } catch { /* noop */ }
  };
  viewport.addEventListener('pointerup', end);
  viewport.addEventListener('pointercancel', end);

  // Swallow the click that a swipe would otherwise produce on release.
  viewport.addEventListener('click', (e) => {
    if (performance.now() - (g?.endedAt ?? lastSwipeEnd) < 400) { e.stopPropagation(); e.preventDefault(); }
  }, true);
  let lastSwipeEnd = -1000;

  function start(e) {
    if (finishActiveTransition) finishActiveTransition();
    g.started = true;
    isSwiping = true;
    try { viewport.setPointerCapture(g.id); } catch { /* noop */ }
    clearCountdown();
    g.entry = state.stack[state.stack.length - 1];
    g.entry.scroll = viewport.scrollTop;
    g.ghost = makeGhost();
    g.dim = makeDim();
    g.dim.style.zIndex = '2';
    g.ghost.style.zIndex = '3';
    g.ghost.style.boxShadow = EDGE_SHADOW;
    state.stack.pop();
    const restore = state.stack[state.stack.length - 1].scroll || 0;
    render();
    viewport.scrollTop = restore;
    viewport.style.zIndex = '1';
    viewport.classList.add('is-transitioning');
    document.body.classList.add('is-swiping');
  }

  function apply(x) {
    const p = Math.min(1, x / g.w);
    g.ghost.style.transform = `translate3d(${x}px,0,0)`;
    viewport.style.transform = `translate3d(${-g.w * PARALLAX * (1 - p)}px,0,0)`;
    g.dim.style.opacity = String(1 - p);
  }

  function settle(x, commit, v) {
    const { ghost, dim, entry, w } = g;
    const from = Math.min(x, w);
    const remaining = commit ? w - from : from;
    const ms = Math.max(200, Math.min(420, 160 + remaining * 0.45 - Math.max(0, v) * 60));
    const to = commit ? w : 0;
    const toP = commit ? 1 : 0;
    lastSwipeEnd = performance.now();
    g = null;
    const timing = { duration: ms, easing: IOS_EASE };
    const a1 = ghost.animate(
      [{ transform: `translate3d(${from}px,0,0)` }, { transform: `translate3d(${to}px,0,0)` }],
      { ...timing, fill: 'forwards' },
    );
    const a2 = viewport.animate(
      [
        { transform: `translate3d(${-w * PARALLAX * (1 - from / w)}px,0,0)` },
        { transform: `translate3d(${-w * PARALLAX * (1 - toP)}px,0,0)` },
      ],
      { ...timing, fill: 'forwards' },
    );
    const a3 = dim.animate(
      [{ opacity: 1 - from / w }, { opacity: 1 - toP }],
      { ...timing, fill: 'forwards' },
    );
    Promise.all([a1.finished, a2.finished, a3.finished]).catch(() => {}).then(() => {
      if (!commit) {
        state.stack.push(entry);
        render();
        viewport.scrollTop = entry.scroll || 0;
      }
      a2.cancel();
      viewport.style.transform = '';
      viewport.style.zIndex = '';
      viewport.classList.remove('is-transitioning');
      ghost.remove();
      dim.remove();
      document.body.classList.remove('is-swiping');
      isSwiping = false;
    });
  }
})();

function clearCountdown() {
  if (state.countdownTimer) {
    clearInterval(state.countdownTimer);
    state.countdownTimer = null;
  }
}

function startCountdown(initialSec) {
  clearCountdown();
  state.countdownSec = initialSec;
  state.countdownTimer = setInterval(() => {
    if (state.countdownSec > 0) state.countdownSec -= 1;
    const el = document.getElementById('live-countdown');
    if (!el) { clearCountdown(); return; }
    el.textContent = formatHMS(state.countdownSec);
  }, 1000);
}

function formatHMS(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = sec % 60;
  const pad = (n) => String(n).padStart(2, '0');
  return h > 0 ? `${pad(h)}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

// ============================================================================
// SCREEN RENDERERS (1:1 FIGMA PARITY)
// ============================================================================
const THEME_LABELS = { default: 'Default', glass: 'Glass', dark: 'Dark' };
const currentTheme = () => document.documentElement.getAttribute('data-theme') || 'glass';

function renderSplash() {
  // Splash otomatis lanjut tanpa perlu tap: pengguna lama → Home, install pertama → Onboarding
  const next = state.returning ? 'home' : 'onboarding';
  clearTimeout(state.splashTimer);
  state.splashTimer = setTimeout(() => {
    if (currentRoute().screen !== 'splash') return;
    // Install pertama = belum pernah login, jadi alur onboarding berjalan sebagai guest
    if (next === 'onboarding' && state.signedIn) { setSignedIn(false); state.guestByFlow = true; }
    navigate(next, {}, state.returning ? 'reset' : 'forward');
  }, 2000);
  return `
    <div class="splash-screen ${state.returning ? 'is-returning' : ''}">
      <img src="../assets/netra2027-logo-white.png" alt="NETRA" class="splash-logo">
    </div>
  `;
}

function renderOnboarding() {
  const slides = [
    {
      title: 'Data in 190+ countries, ready in a minute',
      copy: 'Buy before you fly, install on Wi-Fi, and you’re online the moment you land. No SIM swapping.',
      pill: 'Connected in Tokyo',
      cta: 'Next',
    },
    {
      title: 'Keep your Indonesian SIM & WhatsApp number',
      copy: 'Receive banking OTPs and calls on your main SIM while NETRA handles fast 5G data abroad.',
      pill: 'Dual SIM active · +62',
      cta: 'Next',
    },
    {
      title: 'Send an eSIM as a thoughtful gift',
      copy: 'Design a digital gift card for friends or a travel group. Delivered by email — no app required to claim.',
      pill: 'Gift card sent to Dinda',
      cta: 'Check my phone',
    },
  ];
  const s = slides[state.obSlide] || slides[0];

  return `
    <div class="ob-screen">
      <div class="ob-hero">
        <button type="button" class="ob-skip" data-action="jump-home">Skip</button>
        <div class="ob-flags-stage">
          <span class="ob-glow" aria-hidden="true"></span>
          <span class="ob-ring" aria-hidden="true"></span><span class="ob-ring" aria-hidden="true" style="--rd:1.3s"></span><span class="ob-ring" aria-hidden="true" style="--rd:2.6s"></span>
          <img src="${FLAGS.jp}" alt="Japan" class="ob-flag" style="width:92px;height:92px;left:64px;top:108px;--pop:0.12s;--dur:6.5s;--off:-0.0s;--ax:10px;--ay:12px;--rot:4deg;--depth:14">
          <img src="${FLAGS.sg}" alt="Singapore" class="ob-flag" style="width:72px;height:72px;right:68px;top:86px;--pop:0.21s;--dur:5.2s;--off:-1.7s;--ax:8px;--ay:10px;--rot:6deg;--depth:8">
          <img src="${FLAGS.kr}" alt="Korea" class="ob-flag" style="width:82px;height:82px;right:34px;top:196px;--pop:0.30s;--dur:7.0s;--off:-3.4s;--ax:9px;--ay:13px;--rot:5deg;--depth:12">
          <img src="${FLAGS.tw}" alt="Taiwan" class="ob-flag" style="width:74px;height:74px;left:134px;top:226px;--pop:0.39s;--dur:5.8s;--off:-5.1s;--ax:12px;--ay:9px;--rot:7deg;--depth:18">
          <img src="${FLAGS.my}" alt="Malaysia" class="ob-flag" style="width:62px;height:62px;left:36px;top:270px;--pop:0.48s;--dur:6.2s;--off:-6.8s;--ax:8px;--ay:11px;--rot:6deg;--depth:6">
          <img src="${FLAGS.cn}" alt="China" class="ob-flag" style="width:68px;height:68px;right:108px;top:296px;--pop:0.57s;--dur:7.4s;--off:-8.5s;--ax:11px;--ay:8px;--rot:5deg;--depth:10">
          <div class="ob-pill">${ICONS.check} ${s.pill}</div>
        </div>
      </div>

      <div class="ob-body">
        <div class="ob-pager" role="tablist" aria-label="Onboarding steps">
          ${slides.map((_, i) => `<span class="${i === state.obSlide ? 'is-active' : ''}"></span>`).join('')}
        </div>
        <h1 class="ob-title">${s.title}</h1>
        <p class="ob-copy">${s.copy}</p>

        <div class="ob-cta">
          <button type="button" class="btn btn--primary btn--full" data-action="ob-next">${s.cta}</button>
          ${state.signedIn ? '' : '<button type="button" class="link-btn ob-login" data-action="open-sheet" data-sheet="login">Already have an account? <strong>Log in</strong></button>'}
        </div>
      </div>
    </div>
  `;
}

/* Perangkat terdeteksi (simulasi prototype — browser tidak bisa membaca dukungan eSIM sungguhan) */
const DEVICE = { name: 'This phone', esim: true };

function renderHome() {
  if (!state.deviceChipSeen && !state.deviceChipTimer) {
    // Pemberitahuan singkat: tampil beberapa detik saat pertama masuk Home, lalu hilang
    state.deviceChipTimer = setTimeout(() => {
      const wrap = document.querySelector('.device-chip-wrap');
      if (wrap) wrap.classList.add('is-leaving');
      setTimeout(() => { wrap?.remove(); state.deviceChipSeen = true; }, 650);
    }, 7000);
  }
  const activeEsim = state.esims.find((e) => e.status === 'Active') || state.esims[0];
  const pct = Math.min(100, Math.round((activeEsim.quotaLeftGB / activeEsim.quotaTotalGB) * 100));
  const unreadNotifs = state.notifications.filter((n) => n.unread).length;
  const cartCount = state.cart.reduce((s, i) => s + i.qty, 0);
  const pwHead = phaseHeadline(state.pw, state.signedIn);
  const ownEsimCard = `
        <section class="active-esim-card esim-card-clickable" aria-label="Active eSIM summary" role="button" tabindex="0" data-action="open-esim-detail" data-esim-id="${activeEsim.id}">
          <div class="active-esim-top">
            <div class="progress-ring-wrapper">
              <progress value="${pct}" max="100" aria-label="${activeEsim.label} data remaining" aria-valuetext="${pct}% (${activeEsim.quotaLeftGB} GB left)" class="visually-hidden"></progress>
              ${renderDonutRing({ pct, size: 64, thickness: 6, fillColor: '#5233fd', trackColor: '#e9e6f5' })}
              <div class="progress-ring-content" aria-hidden="true">${pct}%</div>
            </div>
            <div class="active-esim-meta">
              <div class="active-esim-title-row">
                <h3>${escapeHtml(activeEsim.label)}</h3>
                <span class="badge badge--success">Active</span>
              </div>
              <p style="font-size:14px;color:var(--text-secondary)">${activeEsim.quotaLeftGB.toFixed(1)} GB left of ${activeEsim.quotaTotalGB} GB</p>
              <p style="font-size:13px;color:var(--text-secondary);display:flex;align-items:center;gap:5px">${ICONS.clock} ${activeEsim.daysLeft} days left · until ${activeEsim.until}</p>
            </div>
          </div>
          <div class="active-esim-actions pw-one">
            <button type="button" class="btn btn--lime btn--sm" data-action="start-topup" data-esim-id="${activeEsim.id}">
              ${ICONS.plus} Top up
            </button>
          </div>
        </section>
      `;
  const deck = esimDeck(state.pw);
  const esimDeckHtml = esimCarousel(deck.order.map((id) => (id === 'own' ? ownEsimCard : renderGiftCard(giftById(id), ICONS, renderDonutRing))), deck, ICONS);

  return `
    <div class="home-hero">
      <div class="home-topbar">
        ${state.signedIn ? `
          <button type="button" class="home-user" data-tab-jump="profile">
            <span class="avatar-circle">${state.user.initial}</span>
            <span>Hi, ${state.user.firstName}</span>
          </button>
        ` : `
          <div class="home-user">
            <img src="../assets/netra2027-logo-white.png" alt="NETRA" style="height:22px;width:auto">
          </div>
        `}
        <div style="display:flex;gap:8px;align-items:center">
          ${state.signedIn ? `
            <button type="button" class="icon-btn icon-btn--glass" aria-label="Notifications" data-action="go" data-target="notifications">
              ${ICONS.bell}
              ${unreadNotifs > 0 ? `<span class="icon-badge">${unreadNotifs}</span>` : ''}
            </button>
            <button type="button" class="icon-btn icon-btn--glass" aria-label="Cart" data-action="go" data-target="cart">
              ${ICONS.bag}
              ${cartCount > 0 ? `<span class="icon-badge">${cartCount}</span>` : ''}
            </button>
          ` : `
            <button type="button" class="icon-btn icon-btn--glass" aria-label="Cart" data-action="go" data-target="cart">
              ${ICONS.bag}
              ${cartCount > 0 ? `<span class="icon-badge">${cartCount}</span>` : ''}
            </button>
            <button type="button" class="btn btn--xs" style="background:rgba(255,255,255,.18);border:1px solid rgba(255,255,255,.4);color:#fff;padding:0 16px;border-radius:999px" data-action="open-sheet" data-sheet="login">Sign in</button>
          `}
        </div>
      </div>

      <h1 class="home-headline">${pwHead ? pwHead[0] : (state.signedIn ? 'Where to<br>next?' : 'Travel data,<br>sorted in a minute.')}</h1>
      <p class="home-sub">${pwHead ? pwHead[1] : (state.signedIn ? '190+ countries · Travel smarter with your squad' : 'No SIM swap. No roaming bill shock.')}</p>

      ${state.deviceChipSeen ? '' : `
      <div class="device-chip-wrap" role="status" aria-live="polite">
        <div class="device-chip-clip">
          <div class="device-chip is-new">
            <span class="device-chip-icon">${ICONS.phone}<i>${ICONS.check}</i></span>
            <span class="device-chip-text"><strong>${DEVICE.name}</strong> supports eSIM</span>
            <span class="device-chip-timer" aria-hidden="true"><svg viewBox="0 0 24 24"><circle class="trk" cx="12" cy="12" r="9" pathLength="100"/><circle class="bar" cx="12" cy="12" r="9" pathLength="100"/></svg></span>
          </div>
        </div>
      </div>`}

      <button type="button" class="search-trigger" data-action="go" data-target="search">
        <span style="color:var(--brand-primary-strong);display:grid">${ICONS.search}</span>
        <span>${state.signedIn ? 'Search country or region' : 'Where are you going?'}</span>
      </button>
    </div>

    <div class="home-content">
      ${state.signedIn ? `
        ${esimDeckHtml}
      ` : `
        <!-- Home signed out: satu kartu, tiga langkah berurutan -->
        <button type="button" class="active-esim-card guest-how" data-action="go" data-target="how-it-works">
          <span class="guest-how-head">How it works <span class="guest-how-more">See details ${ICONS.chevronRight}</span></span>
          <span class="guest-how-steps">
            <span><b>1</b>Pick a place</span>
            <span><b>2</b>Pay in IDR</span>
            <span><b>3</b>Install in 1 tap</span>
          </span>
        </button>
      `}

      ${state.signedIn ? renderPhaseDemo(state.pw) + renderPhaseHero(state.pw, ICONS) : ''}

      <!-- Scroll-Snap Promo Banners (TripMix Highlighted First!) -->
      <div class="banner-carousel" aria-label="Promotions">
        ${state.signedIn ? '' : `<button type="button" class="promo-banner promo-banner--tripmix" data-action="go" data-target="tripmix">
          <div style="flex:1;min-width:0">
            <span class="badge badge--lime" style="margin-bottom:6px">✦ TRIPMIX · FEATURED</span>
            <h4>Build your own plan</h4>
            <p>Multi-country data &amp; days in 1 eSIM</p>
          </div>
          <div class="tripmix-banner-art" aria-hidden="true">
            <img src="../assets/tripmix-card-1.png" alt="">
            <img src="../assets/tripmix-card-2.png" alt="">
          </div>
        </button>`}
        <button type="button" class="promo-banner" data-action="go" data-target="promo">
          <div>
            <span class="badge badge--lime" style="margin-bottom:6px">HOLIDEALS</span>
            <h4>Save up to IDR 25.000</h4>
            <p>Redeem promo codes or claim NATARU20</p>
          </div>
          <span style="color:var(--brand-lime)">${ICONS.chevronRight}</span>
        </button>
        <button type="button" class="promo-banner promo-banner--lime" data-action="go" data-target="how-it-works">
          <div>
            <span class="badge badge--ink" style="margin-bottom:6px">GUIDE</span>
            <h4>How NETRA works</h4>
            <p>Travel data in 4 steps · Check your phone</p>
          </div>
          <span>${ICONS.chevronRight}</span>
        </button>
      </div>

      <!-- 5 Quick Action Tiles (with TripSync!) -->
      <div class="quick-actions">
        <button type="button" class="quick-tile" data-tab-jump="my-esim">
          <span class="quick-icon">${ICONS.sim}</span>
          <span>My eSIM<br>&amp; Top up</span>
        </button>
        <button type="button" class="quick-tile" data-action="go" data-target="indonesia">
          <span class="quick-icon"><img src="${FLAGS.id}" alt="Indonesia" width="26" height="26" style="border-radius:50%"></span>
          <span>eSIM<br>Indonesia</span>
        </button>
        <button type="button" class="quick-tile quick-tile--tripmix" data-action="go" data-target="tripmix">
          <span class="quick-icon">${tripmixIcon(26)}</span>
          <span>TripMix</span>
        </button>
        <button type="button" class="quick-tile" data-action="go" data-target="tripsync">
          <span class="quick-icon">${ICONS.compass}</span>
          <span>TripSync</span>
        </button>
        <button type="button" class="quick-tile" data-tab-jump="netra-card">
          <span class="quick-icon">${ICONS.wallet}</span>
          <span>Netra<br>Card</span>
        </button>
      </div>

      <!-- Trending Destinations -->
      <div>
        <div class="section-head" style="margin-bottom:12px">
          <h2>Trending destinations</h2>
          <button type="button" class="link-btn" data-action="go" data-target="search">See all</button>
        </div>
        <div class="dest-row">
          ${[['jp', 'Japan'], ['kr', 'Korea'], ['sg', 'Singapore']].map(([id, label]) => {
            const from = `from ${Math.round(Math.min(...getPlanSections([id]).exact.map((p) => p.priceIDR)) / 1000)}K`;
            const d = DESTINATIONS.find((x) => x.id === id);
            return d ? `
            <button type="button" class="dest-card" data-action="open-dest" data-dest="${d.id}">
              <img src="${d.flag}" alt="${d.name}" width="36" height="36">
              <span>${label}</span>
              <small style="font-size:11.5px;font-weight:700;color:var(--text-tertiary)">${from}</small>
            </button>` : '';
          }).join('')}
        </div>
      </div>

      <!-- Popular Plans -->
      <div style="display:flex;flex-direction:column;gap:12px">
        <div class="section-head">
          <h2>Popular plans</h2>
          <button type="button" class="link-btn" data-action="go" data-target="plans" data-countries="jp,tw">Compare</button>
        </div>
        ${[TRAVEL_PLANS[1], TRAVEL_PLANS[3], TRAVEL_PLANS[5]].map((p) => renderHomePlanCard(p)).join('')}
      </div>
    </div>
  `;
}

function renderHomePlanCard(p) {
  return `
    <button type="button" class="plan-card" data-action="open-plan" data-plan-id="${p.id}">
      <div class="plan-card-top">
        ${renderFlags(p.countries)}
        <span class="plan-region">${escapeHtml(p.regionLabel)}</span>
        ${p.badge ? `<span class="badge badge--lime">${escapeHtml(p.badge)}</span>` : ''}
      </div>
      <div class="plan-card-main">
        <div class="plan-quota">
          <strong>${p.quotaLabel}</strong>
          <span>· ${p.days} days</span>
        </div>
        <span class="plan-price">${formatPrice(p.priceIDR)}</span>
      </div>
      <div class="plan-chips">
        <span class="chip">${ICONS.zap} ${p.network}</span>
        ${p.hotspot ? `<span class="chip">${ICONS.wifi} Hotspot</span>` : ''}
        <span class="chip">${ICONS.refresh} Top-up</span>
      </div>
    </button>
  `;
}

// ============================================================================
// BC-20 · CARI DESTINASI (1:1 FIGMA PARITY!)
// ============================================================================
function renderSearch() {
  const q = state.searchQuery.trim().toLowerCase();
  const activeRegion = q ? null : state.selectedRegion;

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

  const regionGroups = [
    { name: 'Asia', color: '#f05136' },
    { name: 'Europe', color: '#583bdb' },
    { name: 'Middle East', color: '#e8960c' },
    { name: 'Americas', color: '#0e8a45' },
    { name: 'Oceania', color: '#5233fd' },
    { name: 'Africa', color: '#7c3aed' },
  ];

  const filteredCountries = ALL_COUNTRIES.filter((c) => {
    if (activeRegion && c.region !== activeRegion) return false;
    if (q) {
      const hay = `${c.idName} ${c.name} ${c.region} ${SEARCH_ALIASES[c.id] || ''}`.toLowerCase();
      return hay.includes(q);
    }
    return true;
  });

  const visibleGroups = regionGroups
    .map((g) => ({ ...g, items: filteredCountries.filter((c) => c.region === g.name) }))
    .filter((g) => g.items.length > 0);

  const sel = state.selectedCountries;

  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Find a destination</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body screen-body--with-cta" style="padding-top:10px">
      <div class="search-focus-box">
        <input
          type="search"
          id="dest-search-input"
          placeholder="Search country or region"
          value="${escapeHtml(state.searchQuery)}"
          autocomplete="off"
        >
        <span style="position:absolute;left:16px;top:50%;transform:translateY(-50%);color:var(--brand-primary-strong);display:grid;pointer-events:none">${ICONS.search}</span>
      </div>

      ${!q ? `
        <div class="overline">POPULAR</div>
        <div class="pop-grid">
          ${POPULAR_DESTINATIONS.map((d) => {
            const active = sel.includes(d.id);
            return `
              <button type="button" class="pop-tile ${active ? 'is-selected' : ''}" data-action="toggle-dest-country" data-id="${d.id}">
                <img src="${d.flag}" alt="${d.name}" width="36" height="36">
                <span>${d.name}</span>
              </button>
            `;
          }).join('')}
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between">
          <span class="overline">EXPLORE BY REGION</span>
          ${activeRegion ? `<button type="button" class="link-btn" style="font-size:12.5px" data-action="clear-region-filter">See all</button>` : ''}
        </div>
        <div class="region-carousel">
          ${REGIONS.map((r) => {
            const isSelected = r.id === 'world' ? !activeRegion : activeRegion === r.name;
            return `
              <button type="button" class="region-card ${isSelected ? 'is-active' : ''}" aria-pressed="${isSelected}" data-action="filter-region" data-region="${r.name}">
                <span class="region-icon-box" style="background:${r.color}">
                  <img src="${r.icon}" alt="${r.name}">
                </span>
                <strong>${r.name}</strong>
                <div class="region-meta">
                  <span class="mini-flags">${r.flags.map((f) => `<img src="${f}" alt="">`).join('')}</span>
                  <span>${r.count} countries</span>
                </div>
              </button>
            `;
          }).join('')}
        </div>
      ` : ''}

      <div id="country-list-anchor" style="display:flex;align-items:center;justify-content:space-between;margin-top:2px">
        <span class="overline">${q ? `SEARCH RESULTS · ${filteredCountries.length}` : activeRegion ? `${activeRegion.toUpperCase()} · ${filteredCountries.length}` : `ALL COUNTRIES · ${filteredCountries.length}`}</span>
        <span style="font-size:12.5px;font-weight:700;color:var(--text-secondary)">Pick one or more</span>
      </div>

      ${visibleGroups.length > 0 ? visibleGroups.map((grp) => `
        <div style="display:flex;align-items:center;gap:8px;font-size:14.5px;font-weight:800;color:var(--text-ink)">
          <span style="width:10px;height:10px;border-radius:3px;background:${grp.color};display:inline-block"></span>
          ${grp.name} · ${grp.items.length}
        </div>
        <div class="list-card">
          ${grp.items.map((c) => {
            const checked = sel.includes(c.id);
            return `
              <button type="button" class="list-row" data-action="toggle-dest-country" data-id="${c.id}">
                <img src="${c.flag}" alt="${c.name}" width="32" height="32" style="border-radius:50%;box-shadow:0 1px 4px rgba(27, 0, 103,.12)">
                <span class="row-text"><strong>${c.name}</strong></span>
                <span class="circle-check ${checked ? 'is-checked' : ''}">${ICONS.check}</span>
              </button>
            `;
          }).join('')}
        </div>
      `).join('') : `
        <div class="card" style="text-align:center;padding:28px 20px;display:flex;flex-direction:column;align-items:center;gap:10px">
          <span style="width:52px;height:52px;border-radius:16px;background:var(--brand-primary-soft);color:var(--brand-primary-strong);display:grid;place-items:center">${ICONS.globe}</span>
          <h3 style="font-size:17px;font-weight:800">No results for “${escapeHtml(state.searchQuery)}”</h3>
          <p style="font-size:14px;color:var(--text-secondary)">Visiting several countries? Build your own plan with TripMix.</p>
          <button type="button" class="btn btn--primary btn--sm" data-action="go" data-target="tripmix"><span style="width:26px;height:26px;border-radius:50%;background:#fff;display:grid;place-items:center">${tripmixIcon(17)}</span> Open TripMix</button>
        </div>
      `}
    </div>

    <!-- Exact BC-20 Sticky Footer: Removable Selected Chips + Primary CTA -->
    <div class="sticky-cta">
      ${sel.length > 0 ? `
        <div class="chip-row">
          ${sel.map((id) => {
            const c = getCountry(id);
            return `
              <span class="selected-country-chip">
                <img src="${c.flag}" alt="">
                <span>${c.name}</span>
                <button type="button" class="chip-x" aria-label="Remove ${c.name}" data-action="toggle-dest-country" data-id="${id}">${ICONS.x}</button>
              </span>
            `;
          }).join('')}
        </div>
      ` : ''}
      <button type="button" class="btn btn--primary btn--full" ${sel.length ? '' : 'disabled'} data-action="go" data-target="plans">
        ${sel.length ? `See plans for ${plural(sel.length, 'country', 'countries')}` : 'Pick at least 1 country'}
      </button>
    </div>
  `;
}

// ============================================================================
// BC-02 · PAKET JEPANG + TAIWAN
// ============================================================================
function renderPlans() {
  const list = getFilteredPlans();
  const activeFilters =
    (state.planFilterDataMin > 0 ? 1 : 0) +
    (state.planFilterDays > 0 ? 1 : 0) +
    (state.planFilter5G ? 1 : 0) +
    (state.planFilterHotspot ? 1 : 0);

  const sortLabels = {
    value: 'Lowest price first',
    'price-asc': 'Lowest price',
    'price-desc': 'Highest price',
    'quota-desc': 'Most data',
    'quota-asc': 'Least data',
    'days-desc': 'Longest validity',
  };

  const titleLabel = state.selectedCountries.length
    ? state.selectedCountries.slice(0, 2).map((id) => getCountry(id).name).join(' + ') + (state.selectedCountries.length > 2 ? ` +${state.selectedCountries.length - 2}` : '')
    : 'Japan + Taiwan';

  const exactIds = getExactPlanIds();
  const minePlans = list.filter((p) => exactIds.has(p.id));
  const widerPlans = list.filter((p) => !exactIds.has(p.id));
  if (state.planSort === 'value') widerPlans.sort((a, b) => a.countryCount - b.countryCount || a.priceIDR - b.priceIDR);
  const twinPlans = minePlans.filter((p) => p.twinGroup === '10gb-15d');
  const oneCountry = state.selectedCountries.length === 1;
  const pickedPlans = state.compareIds.map((id) => list.find((p) => p.id === id)).filter(Boolean);
  const pickedIds = new Set(pickedPlans.map((p) => p.id));

  const renderPlanRow = (p) => {
    const isCompared = pickedIds.has(p.id);
    const isDimmed = state.compareMode && pickedPlans.length >= 2 && !isCompared;
    const cardCls = state.compareMode
      ? (isCompared ? 'is-compare-selected' : isDimmed ? 'is-compare-dimmed' : '')
      : '';
    return `
      <div class="plan-card ${cardCls}" role="button" tabindex="0" data-action="${state.compareMode ? 'toggle-compare-id' : 'open-plan'}" data-plan-id="${p.id}">
        <div class="plan-card-top">
          ${renderFlags(p.countries)}
          <span class="plan-region">${escapeHtml(p.title)}</span>
          ${state.compareMode ? `
            <span class="compare-radio ${isCompared ? 'is-checked' : ''}" aria-hidden="true">${ICONS.check}</span>
          ` : (p.badge ? `<span class="badge badge--lime">${escapeHtml(p.badge)}</span>` : '')}
        </div>
        <div class="plan-card-main">
          <div class="plan-quota">
            <strong>${p.quotaLabel}</strong>
            <span>${plural(p.days, 'day')}</span>
          </div>
          <span class="plan-price">${formatPrice(p.priceIDR)}</span>
        </div>
        <div class="plan-chips">
          <span class="chip">${ICONS.zap} ${p.network}</span>
          <span class="chip">${ICONS.globe} ${p.countryNames}</span>
          <span class="chip">${ICONS.signal} ${p.operatorCount}</span>
        </div>
        ${!state.compareMode ? `
          <div class="plan-card-footer">
            <button type="button" class="link-btn" data-action="open-plan" data-plan-id="${p.id}">
              View details ${ICONS.chevronRight}
            </button>
            ${p.countryCount > 2 ? `<button type="button" class="link-btn" style="font-size:12.5px;color:var(--text-secondary)" data-action="open-countries-sheet" data-plan-id="${p.id}">See ${p.countryCount} countries</button>` : ''}
          </div>
        ` : ''}
      </div>
    `;
  };

  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">${escapeHtml(titleLabel)}</div>
      <button type="button" class="icon-btn" aria-label="How it works" data-action="go" data-target="how-it-works">${ICONS.help}</button>
    </div>

    <div class="screen-body screen-body--with-cta">
      ${renderTripBuyNote()}
      ${!state.compareMode ? `
        <div style="display:flex;align-items:center;justify-content:space-between">
          <span style="font-size:14px;color:var(--text-secondary)">${plural(list.length, 'plan')} for your destinations</span>
          <button type="button" class="filter-pill" style="height:34px;padding:0 12px" data-action="open-sheet" data-sheet="currency">
            ${state.currency} ${ICONS.chevronDown}
          </button>
        </div>
      ` : ''}

      <div class="filter-strip" style="align-items:center;${state.compareMode ? 'opacity:.52;pointer-events:none' : ''}">
        <button type="button" class="filter-pill" data-action="open-sheet" data-sheet="filters">
          ${ICONS.sliders} Filters ${activeFilters ? `<span class="pill-count">${activeFilters}</span>` : ''}
        </button>
        ${[7, 15, 30].map((d) => `
          <button type="button" class="filter-pill ${state.planFilterDays === d ? 'is-active' : ''}" data-action="quick-filter-days" data-days="${d}">
            ${state.planFilterDays === d ? `<span style="color:var(--brand-lime);display:grid">${ICONS.check}</span>` : ''} ${d} days
          </button>
        `).join('')}
      </div>

      ${state.compareMode ? `
        <div class="compare-dark-banner">
          <span class="compare-dark-icon">${ICONS.scale}</span>
          <div style="flex:1;min-width:0">
            <strong style="display:block;font-size:14.5px;font-weight:800">Pick 2 plans to compare</strong>
            <small style="display:block;font-size:12.5px;opacity:.75">Tap a plan card · ${pickedPlans.length}/2 picked</small>
          </div>
          <button type="button" class="compare-cancel-btn" data-action="toggle-compare-mode">Cancel</button>
        </div>
      ` : ''}

      <div style="display:flex;justify-content:${state.compareMode ? 'flex-end' : 'flex-start'}">
        <button type="button" class="link-btn" style="color:var(--text-secondary);font-weight:600;font-size:13px;${state.compareMode ? 'opacity:.6;pointer-events:none' : ''}" data-action="open-sheet" data-sheet="sort">
          ${ICONS.sort} ${sortLabels[state.planSort]}
        </button>
      </div>

      ${minePlans.length ? `<div class="overline">${escapeHtml(titleLabel.toUpperCase())} PLANS</div>` : ''}
      ${twinPlans.length > 1 && !state.compareMode ? `
          <div class="twin-banner">
            <span style="color:var(--brand-primary-strong);flex-shrink:0">${ICONS.scale}</span>
            <div style="flex:1;min-width:0">
              <strong style="display:block;font-size:15px;font-weight:800">${twinPlans.length} plans with 10 GB · 15 days</strong>
              <small style="display:block;font-size:12.5px;color:var(--text-secondary)">Sorted from the lowest price.</small>
              <button type="button" class="link-btn" style="font-size:12.5px;margin-top:2px" data-action="open-sheet" data-sheet="compare">Why are the prices different?</button>
            </div>
            <button type="button" class="btn btn--primary btn--xs" data-action="toggle-compare-mode">Compare</button>
          </div>
      ` : ''}
      ${minePlans.map(renderPlanRow).join('')}

      ${widerPlans.length && !state.compareMode ? `
        <div class="overline" style="margin-top:4px">${oneCountry ? 'ADD MORE COUNTRIES' : 'WIDER COVERAGE'}</div>
        ${widerPlans.map(renderPlanRow).join('')}
      ` : ''}
    </div>

    ${!state.compareMode ? `
      <div class="tripmix-floating-dock">
        <button type="button" class="tripmix-floating-card" data-action="go" data-target="tripmix">
          <span style="width:44px;height:44px;border-radius:14px;background:#fff;display:grid;place-items:center;flex-shrink:0">${tripmixIcon(26)}</span>
          <span style="flex:1;min-width:0">
            <strong style="display:block;font-size:15px;font-weight:900;color:#fff">Build your own data plan</strong>
            <small style="display:block;font-size:12.5px;color:rgba(255,255,255,.9)">With TripMix, choose countries, data and days.</small>
          </span>
          <span style="color:var(--brand-lime);display:grid;flex-shrink:0">${ICONS.chevronRight}</span>
        </button>
      </div>
    ` : ''}

    ${state.compareMode ? `
      <div class="sticky-cta compare-tray">
        <div class="compare-tray-head">
          <strong>Compare plans</strong>
          <span class="${pickedPlans.length === 2 ? 'is-ready' : ''}">${pickedPlans.length}/2 picked</span>
        </div>
        <div class="compare-slots">
          ${[0, 1].map((idx) => {
            const sp = pickedPlans[idx];
            if (!sp) {
              return `<div class="compare-slot-empty">+ Add ${pickedPlans.length === 0 && idx === 0 ? 'plan 1' : '1 more plan'}</div>`;
            }
            return `
              <div class="compare-slot-chip">
                ${renderFlags(sp.countries)}
                <span class="slot-info">
                  <strong>${escapeHtml(sp.title)}</strong>
                  <small>${formatPrice(sp.priceIDR)}</small>
                </span>
                <button type="button" class="slot-x" aria-label="Remove ${escapeHtml(sp.title)}" data-action="toggle-compare-id" data-plan-id="${sp.id}">${ICONS.x}</button>
              </div>
            `;
          }).join('')}
        </div>
        ${pickedPlans.length === 2 ? `
          <button type="button" class="btn btn--primary btn--full" data-action="open-sheet" data-sheet="compare">
            Compare 2 plans
          </button>
        ` : `
          <button type="button" class="btn btn--soft-disabled btn--full" disabled>
            Pick ${2 - pickedPlans.length} more
          </button>
        `}
      </div>
    ` : ''}
  `;
}

// ============================================================================
// 04 · PLAN DETAILS
// ============================================================================
function renderTripBuyNote() {
  const t = state.tripBuy;
  if (!t) return '';
  return `
    <div style="display:flex;align-items:center;gap:10px;background:var(--brand-primary-soft);border-radius:16px;padding:12px 14px">
      <span style="display:grid;color:var(--brand-primary-strong);flex-shrink:0">${t.forName ? ICONS.gift : ICONS.compass}</span>
      <div style="min-width:0">
        <strong style="display:block;font-size:14px;font-weight:800">${t.forName ? `Gift for ${escapeHtml(t.forName)}` : 'eSIM for your trip'}</strong>
        <small style="font-size:12.5px;color:var(--text-secondary)">${escapeHtml(t.tripName)} · ${plural(t.days, 'day')}</small>
      </div>
    </div>`;
}

function renderPlanDetail() {
  const p = getPlan();
  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Plan details</div>
      ${renderCartButton()}
    </div>

    <div class="screen-body screen-body--with-cta">
      <div class="plan-hero-card">
        <div style="display:flex;align-items:center;gap:8px">
          ${renderFlags(p.countries, 'flag-stack--lg')}
          <span style="flex:1;font-size:14px;font-weight:700">${escapeHtml(p.regionLabel)}</span>
          ${p.badge ? `<span class="badge badge--lime">${escapeHtml(p.badge)}</span>` : ''}
        </div>
        <div class="hero-quota">
          <strong>${p.quotaLabel}</strong>
          <span>for ${p.days} days</span>
        </div>
        <div class="hero-divider"></div>
        <div class="hero-price">${formatPrice(p.priceIDR)}</div>
      </div>

      <div style="display:flex;gap:10px;align-items:flex-start;padding:0 4px;font-size:13.5px;line-height:1.5;color:var(--text-secondary)">
        <span style="display:grid;flex-shrink:0;margin-top:1px;color:var(--brand-primary-strong)">${ICONS.calendar}</span>
        <span><strong style="color:var(--text-ink)">Your ${p.days === 1 ? '1 day starts' : `${p.days} days start`} when you first connect in ${escapeHtml(p.regionLabel)}.</strong> Install anytime before you fly.
          <button type="button" class="link-btn" style="display:inline;font-size:13.5px;padding:0;vertical-align:baseline" data-action="go" data-target="how-it-works">How it works</button></span>
      </div>

      <button type="button" style="background:var(--status-success-soft);border-radius:18px;padding:12px 14px;display:flex;align-items:center;gap:12px;text-align:left;width:100%" data-action="go" data-target="phone-check">
        <span style="width:38px;height:38px;border-radius:19px;background:var(--status-success);color:#fff;display:grid;place-items:center;flex-shrink:0">${ICONS.phone}</span>
        <div>
          <strong style="display:block;font-size:14.5px;font-weight:800;color:var(--text-ink)">Works on your phone</strong>
          <small style="font-size:13px;color:var(--text-secondary)">Your phone supports eSIM.</small>
        </div>
      </button>

      <h2 style="font-size:17px;font-weight:800">What's included</h2>
      <div class="feature-grid">
        <div class="feature-cell"><span class="f-icon">${ICONS.signal}</span><small>Data</small><strong>${p.quotaLabel}</strong></div>
        <div class="feature-cell"><span class="f-icon">${ICONS.zap}</span><small>Network</small><strong>${p.networkDetail}</strong></div>
        <div class="feature-cell"><span class="f-icon ${p.hotspot ? '' : 'is-muted'}">${p.hotspot ? ICONS.wifi : ICONS.x}</span><small>Hotspot</small><strong class="${p.hotspot ? '' : 'is-muted'}">${p.hotspot ? 'Allowed' : 'Not allowed'}</strong></div>
        <div class="feature-cell"><span class="f-icon">${ICONS.refresh}</span><small>Top-up</small><strong>Anytime</strong></div>
        <div class="feature-cell"><span class="f-icon is-muted">${ICONS.x}</span><small>Calls</small><strong class="is-muted">Not included</strong></div>
        <div class="feature-cell"><span class="f-icon is-muted">${ICONS.x}</span><small>SMS</small><strong class="is-muted">Not included</strong></div>
      </div>

      <div class="section-head">
        <h2>Coverage</h2>
        <button type="button" class="link-btn" data-action="open-coverage-sheet" data-plan-id="${p.id}">Network &amp; speed</button>
      </div>
      <div class="list-card">
        ${p.coverageList.map((c) => `
          <button type="button" class="list-row" data-action="open-coverage-sheet" data-plan-id="${p.id}">
            <img src="${c.flag}" alt="${c.country}" width="32" height="32" style="border-radius:50%">
            <span class="row-text"><strong>${c.country}</strong><small>${c.net}</small></span>
            <span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
          </button>
        `).join('')}
      </div>
    </div>

    <div class="sticky-cta">
      <div style="display:flex;align-items:baseline;justify-content:space-between;gap:12px;padding:0 2px">
        <small style="font-size:13px;font-weight:700;color:var(--text-secondary)">Total</small>
        <strong style="font-size:20px;font-weight:900;color:var(--text-ink)">${formatPrice(p.priceIDR)}</strong>
      </div>
      ${state.tripBuy ? (state.tripBuy.forName
        ? `<button type="button" class="btn btn--primary btn--full" data-action="gift-plan">${ICONS.gift} Send to ${escapeHtml(state.tripBuy.forName)}</button>`
        : '<button type="button" class="btn btn--primary btn--full" data-action="buy-plan-now">Buy now</button>') : `
      <div style="display:flex;gap:8px">
        <button type="button" class="btn btn--secondary" style="flex:1 1 0;min-width:0;padding:0 8px;font-size:15px;white-space:nowrap" data-action="gift-plan">${ICONS.gift} Send as a gift</button>
        <button type="button" class="btn btn--primary" style="flex:1 1 0;min-width:0;padding:0 8px;font-size:15px" data-action="buy-plan-now">Buy now</button>
        <button type="button" class="btn btn--secondary" style="flex:none;width:54px;padding:0" data-action="add-plan-to-cart" aria-label="Add to cart" title="Add to cart">${ICONS.bagPlus}</button>
      </div>`}
    </div>
  `;
}

// ============================================================================
// 06 · SEND AS A GIFT (1:1 FIGMA PARITY!)
// ============================================================================
function renderGiftDetails() {
  const g = state.gift;
  const draft = state.giftDraft || planBase(getPlan());
  const n = g.recipients.length;
  g.previewIndex = Math.min(g.previewIndex || 0, n - 1);
  const view = giftView();

  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Send as a gift</div>
      <div class="nav-spacer"></div>
    </div>

    <form id="gift-form" class="screen-body screen-body--with-cta" novalidate>
      <h2 style="font-size:17px;font-weight:800">Who gets it?</h2>
      ${g.recipients.map((r, i) => `
        <div class="card" style="display:flex;flex-direction:column;gap:10px">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
            <strong id="gift-title-${i}" style="font-size:14px;font-weight:800;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap">${escapeHtml(r.name.trim() || `Recipient ${i + 1}`)}</strong>
            ${n > 1 ? `<button type="button" class="link-btn" style="font-size:13px" data-action="gift-remove" data-index="${i}">${ICONS.trash} Remove</button>` : ''}
          </div>
          <div class="field-group">
            <label for="gift-name-${i}">Name</label>
            <input id="gift-name-${i}" class="input-box" data-gift-field="name" data-index="${i}" required minlength="2" value="${escapeHtml(r.name)}" placeholder="Full name">
            <span class="field-error">Enter a name.</span>
          </div>
          <div class="field-group">
            <label for="gift-email-${i}">Email</label>
            <input id="gift-email-${i}" type="email" class="input-box" data-gift-field="email" data-index="${i}" required value="${escapeHtml(r.email)}" placeholder="name@email.com">
            <span class="field-error">Enter a valid email that isn’t already on this list.</span>
            <span class="mail-hint" data-mail-hint="gift-email-${i}">${mailHint(r.email, `gift-email-${i}`)}</span>
          </div>
          ${r.labelOpen || r.label ? `
            <div class="field-group">
              <label for="gift-label-${i}">Label (optional)</label>
              <input id="gift-label-${i}" class="input-box" data-gift-field="label" data-index="${i}" maxlength="20" value="${escapeHtml(r.label || '')}" placeholder="e.g. Family, Work, Japan Trip">
            </div>
            <div class="swatch-row" role="group" aria-label="Label color">
              ${LABEL_COLORS.map((c) => `<button type="button" class="swatch-btn ${r.color === c ? 'is-selected' : ''}" style="background:${c}" aria-label="Color ${c}" aria-pressed="${r.color === c}" data-action="gift-color" data-index="${i}" data-color="${c}"></button>`).join('')}
            </div>
            <small style="font-size:12.5px;color:var(--text-secondary)">Only you see it. It helps you find them when you top up.</small>
          ` : `<button type="button" class="link-btn" style="font-size:13px;align-self:flex-start" data-action="gift-label-open" data-index="${i}">+ Add a label</button>`}
        </div>`).join('')}
      ${n < MAX_GIFT_RECIPIENTS
        ? '<button type="button" class="btn btn--soft btn--sm btn--full" data-action="gift-add">+ Add another person</button>'
        : `<small style="font-size:12.5px;color:var(--text-secondary)">Up to ${MAX_GIFT_RECIPIENTS} people per gift.</small>`}
      <small style="font-size:12.5px;color:var(--text-secondary)">Each person gets their own eSIM, QR code and setup guide by email.</small>

      <h2 style="font-size:17px;font-weight:800">Greeting card</h2>
      <div class="filter-strip" id="gift-theme-strip" style="flex-shrink:0;position:relative">
        ${THEMES.map(({ name: id }) => `
          <button type="button" class="filter-pill ${g.occasion === id ? 'is-active' : ''}" aria-pressed="${g.occasion === id}" data-action="set-gift-occasion" data-occ="${id}">
            ${g.occasion === id ? `<span style="color:var(--brand-lime);display:grid">${ICONS.check}</span>` : ''} ${id}
          </button>
        `).join('')}
      </div>
      <div style="display:flex;align-items:center;gap:10px">
        <div class="swatch-row" role="group" aria-label="Card color">
          ${THEMES.find((t) => t.name === g.occasion).palettes.map((p, i) => `<button type="button" class="swatch-btn ${g.cardColor === i ? 'is-selected' : ''}" style="background:${p.swatch}" aria-label="${p.name}" aria-pressed="${g.cardColor === i}" data-action="set-gift-card-color" data-color="${i}"></button>`).join('')}
        </div>
        <small style="font-size:12.5px;color:var(--text-secondary)">${paletteFor(g.occasion, g.cardColor).name}</small>
      </div>

      ${n > 1 ? `
        <div style="display:flex;flex-direction:column;gap:6px">
          <small style="font-size:12.5px;color:var(--text-secondary)">Tap a name to see their card.</small>
          <div class="filter-strip" style="flex-shrink:0">
            ${g.recipients.map((r, i) => `<button type="button" id="gift-chip-${i}" class="filter-pill ${g.previewIndex === i ? 'is-active' : ''}" aria-pressed="${g.previewIndex === i}" data-action="gift-preview" data-index="${i}">${escapeHtml(giftChipText(r, i))}</button>`).join('')}
          </div>
        </div>` : ''}

      <div class="field-group">
        <label id="gift-msg-label" for="gift-msg">${escapeHtml(view.fieldLabel)}</label>
        <div style="position:relative">
          <input id="gift-msg" name="message" class="input-box" maxlength="45" style="padding-right:58px" value="${escapeHtml(view.message)}" placeholder="Write a short message">
          <span id="gift-msg-count" style="position:absolute;right:14px;top:50%;transform:translateY(-50%);font-size:12.5px;color:var(--text-tertiary);font-weight:700">${view.message.length}/45</span>
        </div>
        ${n > 1 ? `<button type="button" id="gift-msg-toggle" class="link-btn" style="font-size:13px;align-self:flex-start" data-action="gift-msg-toggle">${escapeHtml(view.toggleLabel)}</button>` : ''}
      </div>

      <div class="gc-slot" id="gift-card-slot"></div>
      <button type="button" class="link-btn" style="align-self:center;margin-top:-6px" data-action="gift-reveal-preview">${ICONS.gift} Preview how they open it</button>

      <div class="card" style="display:flex;align-items:center;gap:12px;padding:14px">
        <span style="display:grid;flex-shrink:0;color:var(--brand-primary-strong)">${g.scheduleType === 'later' ? ICONS.calendar : ICONS.send}</span>
        <div style="flex:1;min-width:0">
          <strong style="display:block;font-size:14.5px;font-weight:800">${g.scheduleType === 'later' ? `Sends ${formatGiftArrival(g.scheduleDate, g.scheduleTime)} WIB` : 'Sends right after you pay'}</strong>
          <small style="font-size:12.5px;color:var(--text-secondary)">By email, with the card and eSIM link.</small>
          ${g.scheduleType === 'later' ? '<button type="button" class="link-btn" style="display:block;font-size:13px;padding:6px 0 0" data-action="set-gift-schedule" data-val="now">Send right after I pay instead</button>' : ''}
        </div>
        <button type="button" class="link-btn" style="font-size:13px" data-action="set-gift-schedule" data-val="later">${g.scheduleType === 'later' ? 'Change' : 'Schedule'}</button>
      </div>

      <div class="sticky-cta" style="margin:auto -16px -28px">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:8px">
          <small style="font-size:13px;color:var(--text-secondary)">${plural(n, 'recipient')} · ${formatPrice(draft.priceIDR)} each</small>
          <strong style="font-size:17px;font-weight:900">${formatPrice(draft.priceIDR * n)}</strong>
        </div>
        ${g.editLineId
          ? '<button type="submit" value="save" class="btn btn--primary btn--full">Save changes</button>'
          : `<div class="active-esim-actions">
              <button type="submit" value="cart" class="btn btn--secondary btn--sm">Add to cart</button>
              <button type="submit" value="checkout" class="btn btn--primary btn--sm">Checkout</button>
            </div>`}
      </div>
    </form>
  `;
}

// ============================================================================
// 07 · CHECKOUT
// ============================================================================
function renderCheckout() {
  const sum = getCheckoutSummary();
  const pm = getPaymentMethod();

  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Checkout</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body screen-body--with-cta">
      ${state.checkoutMode === 'cart' ? renderOrderLines() : `
      <div class="card" style="display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;align-items:center;gap:8px">
          <span class="flag-stack">${sum.flags.slice(0, 3).map((f) => `<img src="${f}" alt="">`).join('')}</span>
          <span style="flex:1;font-size:14px;color:var(--text-secondary)">${escapeHtml(sum.title)}</span>
          <button type="button" class="link-btn" data-action="back">Edit</button>
        </div>
        <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px">
          <strong style="font-size:21px;font-weight:800">${escapeHtml(sum.spec)}</strong>
          <strong style="font-size:16px;font-weight:800">${formatPrice(sum.subtotal)}</strong>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px">
          ${sum.tags.map((t) => `
            <span class="badge ${t.cls}">
              ${t.dot ? `<i style="width:8px;height:8px;border-radius:50%;background:${t.dot};display:inline-block"></i>` : ''}
              ${escapeHtml(t.text)}
            </span>
          `).join('')}
        </div>
      </div>`}

      ${sum.discount > 0 ? `
        <div style="background:var(--status-success-soft);border-radius:20px;padding:14px;display:flex;align-items:center;gap:12px">
          <span style="width:40px;height:40px;border-radius:12px;background:var(--status-success);color:#fff;display:grid;place-items:center;flex-shrink:0">${ICONS.tag}</span>
          <button type="button" style="flex:1;min-width:0;text-align:left" data-action="open-sheet" data-sheet="vouchers">
            <strong style="display:block;font-size:15.5px;font-weight:800">${sum.voucherObj.code} applied</strong>
            <small style="color:var(--status-success);font-size:13px;font-weight:600">You save ${formatPrice(sum.discount)}</small>
          </button>
          <button type="button" class="link-btn" style="color:var(--text-secondary)" data-action="remove-voucher">Remove</button>
        </div>
      ` : `
        <button type="button" class="card card--interactive" style="display:flex;align-items:center;gap:12px;text-align:left" data-action="open-sheet" data-sheet="vouchers">
          <span style="width:40px;height:40px;border-radius:12px;background:var(--brand-primary-soft);color:var(--brand-primary-strong);display:grid;place-items:center">${ICONS.tag}</span>
          <div style="flex:1">
            <strong style="display:block;font-size:15px;font-weight:800">Add a voucher</strong>
            <small style="font-size:13px;color:var(--text-secondary)">${VOUCHERS.some((v) => voucherSaving(v, sum.subtotal) > 0) ? `${plural(VOUCHERS.filter((v) => voucherSaving(v, sum.subtotal) > 0).length, 'voucher')} for this order` : 'See what you can use later'}</small>
          </div>
          <span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
        </button>
      `}

      ${needsShipping() ? `
        <h2 style="font-size:17px;font-weight:800">Ship to</h2>
        <button type="button" class="card card--interactive" style="display:flex;align-items:center;gap:12px;text-align:left" data-action="open-sheet" data-sheet="shipping">
          <span style="width:40px;height:40px;border-radius:12px;background:var(--brand-primary-soft);color:var(--brand-primary-strong);display:grid;place-items:center;flex-shrink:0">${ICONS.truck}</span>
          <span style="flex:1;min-width:0">
            ${state.shipping ? `
              <strong style="display:block;font-size:15px;font-weight:800">${escapeHtml(state.shipping.name)} · ${escapeHtml(state.shipping.phone)}</strong>
              <small style="display:block;font-size:13px;color:var(--text-secondary)">${escapeHtml(state.shipping.street)}, ${escapeHtml(state.shipping.city)} ${escapeHtml(state.shipping.postal)}</small>
            ` : `
              <strong style="display:block;font-size:15px;font-weight:800">Add shipping address</strong>
              <small style="display:block;font-size:13px;color:var(--text-secondary)">Needed to send your Netra Card</small>
            `}
          </span>
          <span class="link-btn">${state.shipping ? 'Change' : 'Add'}</span>
        </button>
      ` : ''}

      <h2 style="font-size:17px;font-weight:800">Pay with</h2>
      <button type="button" class="card card--interactive" style="display:flex;align-items:center;gap:12px;text-align:left" data-action="open-sheet" data-sheet="payment-method">
        <div class="pay-logo-box">${pm.logo ? `<img src="${pm.logo}" alt="${pm.name}">` : ICONS.card}</div>
        <div style="flex:1;min-width:0">
          <strong style="display:block;font-size:15.5px;font-weight:800">${pm.name}</strong>
          <small style="display:block;font-size:13px;color:var(--text-secondary)">${pm.subtitle}</small>
        </div>
        <span class="link-btn">Change</span>
      </button>

      <div class="card" style="display:flex;flex-direction:column;gap:10px">
        <div class="summary-row"><span>Subtotal</span><strong>${formatPrice(sum.subtotal)}</strong></div>
        <div class="summary-row"><span>Service fee</span><strong>${formatPrice(sum.serviceFee)}</strong></div>
        <div class="summary-row"><span>Payment fee</span><strong>${formatPrice(sum.paymentFee)}</strong></div>
        ${sum.discount > 0 ? `<div class="summary-row is-discount"><span>Voucher ${sum.voucherObj.code}</span><strong>− ${formatPrice(sum.discount)}</strong></div>` : ''}
        <div class="summary-row is-total"><span>Total</span><strong>${formatPrice(sum.total)}</strong></div>
      </div>

      <p style="padding:0 4px;text-align:center;font-size:13px;line-height:1.45;color:var(--text-secondary)">
        By paying, you agree to the <strong style="color:var(--brand-primary-strong)">Terms of Service</strong>.${orderHasEsim() ? ' eSIMs can’t be refunded once installed.' : ''}
      </p>

      <div style="display:flex;align-items:center;justify-content:center;gap:6px;font-size:12.5px;color:var(--text-secondary)">
        ${ICONS.lock} Encrypted and processed by Midtrans
      </div>
    </div>

    <div class="sticky-cta">
      <div class="sticky-cta-row">
        <div class="cta-price-col">
          <small>Total</small>
          <strong>${formatPrice(sum.total)}</strong>
        </div>
        <button type="button" class="btn btn--primary" style="flex:1" data-action="pay-now">
          Pay now
        </button>
      </div>
      <div style="text-align:center;font-size:12.5px;color:var(--text-secondary)">
        ${state.signedIn ? 'You’ll confirm the payment on the next screen' : 'Sign in to continue to payment'}
      </div>
    </div>
  `;
}

// ============================================================================
// PAYMENT HUB: OT-12 QRIS / 09 VA / 26 CREDIT OR DEBIT CARD (1:1 FIGMA!)
// ============================================================================
function renderPayment() {
  const sum = getCheckoutSummary();
  const pm = getPaymentMethod();
  const orderId = state.lastOrder?.id || 'NTX-20261218-0042';

  if (pm.type === 'qris') {
    return `
      <div class="nav-bar">
        <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
        <div class="nav-title">Pay with QRIS</div>
        <div class="nav-spacer"></div>
      </div>
      <div class="screen-body screen-body--with-cta">
        <div style="background:var(--brand-primary-soft);border-radius:16px;padding:10px 16px;display:flex;align-items:center;justify-content:center;gap:8px;color:var(--brand-primary-strong);font-weight:800;font-size:14px">
          ${ICONS.clock} Pay within <span id="live-countdown">${formatHMS(state.countdownSec)}</span>
        </div>

        <div class="card" style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px">
          <img src="../assets/logo-qris.png" alt="QRIS" style="height:26px;object-fit:contain">
          <div class="qr-box">${ICONS.qr}</div>
          <strong style="font-size:26px;font-weight:900;color:var(--text-ink)">${formatPrice(sum.total)}</strong>
          <p style="font-size:13px;color:var(--text-secondary);max-width:290px">Scan with any e-wallet or m-banking: GoPay, OVO, DANA, ShopeePay, BCA mobile and more.</p>
          <button type="button" class="btn btn--soft btn--sm btn--full" data-action="save-qr">${ICONS.download} Save QR to Photos</button>
        </div>

        <div style="display:flex;gap:10px;padding:0 4px;font-size:13px;color:var(--text-secondary)">
          <span style="flex-shrink:0;margin-top:2px">${ICONS.info}</span>
          <span>Paying from this phone? Save the QR, then open your e-wallet and pick it from your gallery.</span>
        </div>

        <div class="card" style="display:flex;flex-direction:column;gap:8px">
          <div class="summary-row"><span>Order ID</span><strong>${orderId}</strong></div>
          <div class="summary-row"><span>For</span><strong>${escapeHtml(sum.title)} · ${escapeHtml(sum.spec)}</strong></div>
        </div>
      </div>

      <div class="sticky-cta">
        <button type="button" class="btn btn--primary btn--full" data-action="confirm-paid">I've paid, check status</button>
        <button type="button" class="link-btn" style="justify-content:center" data-action="open-sheet" data-sheet="payment-method">Change payment method</button>
      </div>
    `;
  }

  if (pm.type === 'card') {
    const cf = state.cardForm;
    return `
      <div class="nav-bar">
        <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
        <div class="nav-title">Credit or debit card</div>
        <div class="nav-spacer"></div>
      </div>
      <form id="card-pay-form" class="screen-body screen-body--with-cta" novalidate>
        <!-- Exact Figma 26 Dark-Navy Visa Card Preview -->
        <div style="background:linear-gradient(140deg,#170845 0%,#1c009b 58%,#4526e0 100%);border-radius:24px;padding:22px;color:#fff;display:flex;flex-direction:column;gap:26px;box-shadow:0 14px 32px rgba(23, 8, 69,.25)">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span style="width:42px;height:30px;border-radius:8px;background:var(--brand-lime);display:block"></span>
            <strong style="font-size:21px;font-weight:900;letter-spacing:.04em">VISA</strong>
          </div>
          <div style="font-size:22px;font-weight:800;letter-spacing:.06em;font-variant-numeric:tabular-nums" id="card-preview-num">${escapeHtml(cf.number)}</div>
          <div style="display:flex;justify-content:space-between;align-items:center;font-size:13.5px;font-weight:700;opacity:.92">
            <span id="card-preview-name">${escapeHtml(cf.name.toUpperCase())}</span>
            <span id="card-preview-exp">${escapeHtml(cf.expiry)}</span>
          </div>
        </div>

        <div class="field-group">
          <label for="card-num">Card number</label>
          <div style="position:relative">
            <input id="card-num" class="input-box" style="padding-right:68px" inputmode="numeric" autocomplete="cc-number" required pattern="[0-9 ]{15,19}" value="${escapeHtml(cf.number)}">
            <span class="badge badge--blue" style="position:absolute;right:12px;top:50%;transform:translateY(-50%)">VISA</span>
          </div>
          <span class="field-error">Enter a valid 16-digit card number.</span>
        </div>

        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
          <div class="field-group">
            <label for="card-exp">Expiry (MM/YY)</label>
            <input id="card-exp" class="input-box" autocomplete="cc-exp" required pattern="(0[1-9]|1[0-2])\\/[0-9]{2}" value="${escapeHtml(cf.expiry)}">
            <span class="field-error">Format MM/YY</span>
          </div>
          <div class="field-group">
            <label for="card-cvv">CVV</label>
            <input id="card-cvv" type="password" class="input-box" inputmode="numeric" autocomplete="cc-csc" required pattern="[0-9]{3,4}" value="${escapeHtml(cf.cvv)}">
            <span class="field-error">3 or 4 digits</span>
          </div>
        </div>

        <div class="field-group">
          <label for="card-name">Name on card</label>
          <input id="card-name" class="input-box" autocomplete="cc-name" required minlength="2" value="${escapeHtml(cf.name)}">
          <span class="field-error">Enter cardholder name.</span>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
          <div>
            <strong style="display:block;font-size:14.5px">Save card for next time</strong>
            <small style="font-size:12.5px;color:var(--text-secondary)">Stored by Midtrans. NETRA never sees your full number.</small>
          </div>
          <input type="checkbox" class="toggle-switch" id="save-card-toggle" ${cf.save ? 'checked' : ''}>
        </div>

        <div class="card" style="padding:13px 14px;display:flex;align-items:center;gap:10px;font-size:13px;color:var(--text-secondary)">
          <span style="color:var(--status-success);flex-shrink:0">${ICONS.shield}</span>
          <span>Your bank may ask for a one-time code (3-D Secure). Keep your phone close.</span>
        </div>

        <div class="sticky-cta" style="margin:auto -16px -28px">
          <button type="submit" class="btn btn--primary btn--full">Pay ${formatPrice(sum.total)}</button>
          <div style="display:flex;align-items:center;justify-content:center;gap:6px;font-size:12.5px;color:var(--text-secondary)">${ICONS.lock} Encrypted and processed by Midtrans</div>
        </div>
      </form>
    `;
  }

  // 09 · Virtual Account
  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Complete payment</div>
      <button type="button" class="icon-btn" aria-label="Help" data-action="go" data-target="how-it-works">${ICONS.help}</button>
    </div>

    <div class="screen-body screen-body--with-cta">
      <div class="countdown-card">
        <span style="display:inline-flex;align-items:center;gap:5px;font-size:13.5px;font-weight:700;color:var(--brand-primary-strong)">${ICONS.clock} Pay within</span>
        <div class="countdown-digits" id="live-countdown">${formatHMS(state.countdownSec)}</div>
        <small style="font-size:13px;color:var(--text-secondary)">Before Sun, 20 Dec · 10:41 WIB</small>
      </div>

      <div class="card" style="display:flex;flex-direction:column;gap:14px">
        <div style="display:flex;align-items:center;gap:12px">
          <div class="pay-logo-box"><img src="${pm.logo}" alt="${pm.name}"></div>
          <strong style="font-size:16px;font-weight:800">${pm.name}</strong>
        </div>

        <div>
          <small style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:4px">Account number</small>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
            <strong style="font-size:20px;font-weight:900;letter-spacing:.01em">${pm.vaNumber}</strong>
            <button type="button" class="btn btn--soft btn--xs" data-action="copy" data-copy="${pm.vaNumber}" data-label="VA number copied">${ICONS.copy} Copy</button>
          </div>
        </div>

        <div style="border-top:1px solid var(--surface-border);padding-top:12px">
          <small style="font-size:13px;color:var(--text-secondary);display:block;margin-bottom:4px">Amount to pay</small>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:10px">
            <strong style="font-size:21px;font-weight:900">${formatPrice(sum.total)}</strong>
            <button type="button" class="btn btn--soft btn--xs" data-action="copy" data-copy="${sum.total}" data-label="Amount copied">${ICONS.copy} Copy</button>
          </div>
        </div>

        <div style="background:var(--surface-bg);border-radius:12px;padding:10px 12px;display:flex;align-items:center;gap:8px;font-size:13px;color:var(--text-secondary)">
          ${ICONS.info} Pay the exact amount. It confirms automatically.
        </div>
      </div>

      <h2 style="font-size:17px;font-weight:800">How to pay</h2>
      <section class="accordion-group" aria-label="Payment instructions">
        <details class="accordion-item" open>
          <summary>${pm.shortName || 'Bank'} mobile</summary>
          <div class="accordion-body">
            <div style="display:flex;flex-direction:column;gap:10px">
              <div class="step-row"><span class="step-num" style="width:24px;height:24px;font-size:12px">1</span><p>Open ${pm.shortName || 'Bank'} mobile and choose m-Transfer</p></div>
              <div class="step-row"><span class="step-num" style="width:24px;height:24px;font-size:12px">2</span><p>Pick ${pm.name}</p></div>
              <div class="step-row"><span class="step-num" style="width:24px;height:24px;font-size:12px">3</span><p>Paste the account number and check the amount</p></div>
              <div class="step-row"><span class="step-num" style="width:24px;height:24px;font-size:12px">4</span><p>Confirm with your PIN</p></div>
            </div>
          </div>
        </details>
        <details class="accordion-item">
          <summary>ATM ${pm.shortName || 'Bank'}</summary>
          <div class="accordion-body">Insert your debit card, select Other Transactions → Transfer → Virtual Account, enter ${pm.vaNumber}, and confirm.</div>
        </details>
        <details class="accordion-item">
          <summary>KlikBCA (internet banking)</summary>
          <div class="accordion-body">Log in to internet banking, choose Fund Transfer → Virtual Account, paste the VA number, and authenticate with your token.</div>
        </details>
      </section>
    </div>

    <div class="sticky-cta">
      <button type="button" class="btn btn--primary btn--full" data-action="confirm-paid">I've paid, check status</button>
      <button type="button" class="link-btn" style="justify-content:center" data-action="open-sheet" data-sheet="payment-method">Change payment method</button>
    </div>
  `;
}

// ============================================================================
// 10 · SUCCESS & IN-01 / IN-02 INSTALL eSIM
// ============================================================================
const ESIM_LABEL_COLORS = ['#c9f3e4', '#dbeafe', '#fce7f3', '#e5e0fe', '#fef3c7', '#ffe4d6'];

function renderSuccess() {
  const order = state.lastOrder || {
    id: 'NTX-20261218-0042',
    title: 'Japan + Taiwan',
    spec: '10 GB · 15 days',
    total: 180000,
    mode: state.checkoutMode,
  };
  if (order.mode === 'cart' && order.lines) return renderCartSuccess(order);
  const isGift = order.mode === 'gift';
  const isTopup = order.mode === 'topup';
  const isCard = order.mode === 'netra-card';
  const mine = order.esimId && state.esims.find((e) => e.id === order.esimId);

  return `
    <div class="success-hero">
      <div class="success-circle">${ICONS.checkLg}</div>
      <h1>${isGift ? (order.arrives ? 'Gift scheduled' : order.recipients?.length > 1 ? 'Gifts sent!' : 'Gift sent!') : isTopup ? 'Top-up added!' : isCard ? 'Netra Card ordered!' : "You're all set!"}</h1>
      <p>${
        isGift ? (order.arrives
          ? `The gift card & install link will arrive ${escapeHtml(order.arrives)} WIB at ${escapeHtml((order.recipients || []).map((r) => r.email).join(', '))}.`
          : `We emailed the gift card & install link to ${escapeHtml((order.recipients || []).map((r) => r.email).join(', '))}.`)
          : isTopup ? (order.topupFor
            ? `Extra data added to ${escapeHtml(order.topupFor.who)}’s eSIM${order.topupFor.tag ? ` (${escapeHtml(order.topupFor.tag)})` : ''}. Nothing to install.`
            : `Extra data has been added directly to your active eSIM — no reinstall needed.`)
          : isCard ? `We’re packing it now. It arrives in 2–3 days with JNE.`
          : `Your ${escapeHtml(order.title)} eSIM is ready. Install it now while you are on Wi-Fi.`
      }</p>
    </div>

    <div class="screen-body" style="padding-top:14px">
      ${!isGift && !isTopup && !isCard ? `
        <button type="button" class="btn btn--primary btn--full" data-action="go" data-target="install">Install now</button>
        <p style="text-align:center;font-size:13px;color:var(--text-secondary);margin-top:-6px">About 1 minute · use Wi-Fi</p>
        ${order.mode === 'tripmix' ? renderTripHandoff(ICONS, state.tripmix) : ''}
        ${order.trip ? `<button type="button" class="btn btn--secondary btn--full" data-action="back-to-trip">Back to ${escapeHtml(order.trip)}</button>` : ''}
      ` : order.trip ? `
        <button type="button" class="btn btn--primary btn--full" data-action="back-to-trip">Back to ${escapeHtml(order.trip)}</button>
      ` : isCard ? `
        <button type="button" class="btn btn--primary btn--full" data-action="track-nc-order">Track order</button>
      ` : `
        <button type="button" class="btn btn--primary btn--full" data-tab-jump="my-esim">Go to My eSIM</button>
      `}

      ${mine ? `
        <div class="card" style="display:flex;flex-direction:column;gap:12px">
          <div class="field-group">
            <label for="new-esim-name">Name this eSIM (optional)</label>
            <input id="new-esim-name" class="input-box" maxlength="24" value="${escapeHtml(mine.label === order.title ? '' : mine.label)}" placeholder="e.g. Japan Trip">
          </div>
          <div class="swatch-row">
            ${ESIM_LABEL_COLORS.map((c) => `<button type="button" class="swatch-btn ${mine.labelBg === c ? 'is-selected' : ''}" style="background:${c}" aria-label="Color ${c}" data-action="set-new-esim-color" data-color="${c}"></button>`).join('')}
          </div>
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px">
            <div><strong style="display:block;font-size:15px">Primary eSIM</strong><small style="font-size:13px;color:var(--text-secondary)">Used first for data when you travel.</small></div>
            <input type="checkbox" class="toggle-switch" id="new-esim-primary" aria-label="Primary eSIM" ${mine.primary ? 'checked' : ''}>
          </div>
        </div>
      ` : ''}

      <div class="card" style="display:flex;flex-direction:column;gap:14px">
        <strong style="font-size:16px;font-weight:800">${isGift || order.topupFor || isCard ? 'Your order' : 'Before you fly'}</strong>
        <div class="step-row">
          <span style="width:32px;height:32px;border-radius:16px;background:var(--status-success);color:#fff;display:grid;place-items:center;flex-shrink:0">${ICONS.check}</span>
          <div><h4>${isCard ? `Paid · ${escapeHtml(order.title)}` : `Bought ${escapeHtml(order.spec)}`}</h4><p>Order ${order.id} · ${formatPrice(order.total)}</p></div>
        </div>
        ${isCard ? `
        <div class="step-row">
          <span style="width:32px;height:32px;border-radius:16px;background:var(--surface-bg);color:var(--text-ink);display:grid;place-items:center;flex-shrink:0">${ICONS.truck}</span>
          <div><h4>Ships with JNE Regular</h4><p>${order.shipping ? escapeHtml(`${order.shipping.name}, ${order.shipping.street}, ${order.shipping.city} ${order.shipping.postal}`) : '2–3 days'}</p></div>
        </div>
        <div class="step-row">
          <span style="width:32px;height:32px;border-radius:16px;background:var(--surface-bg);color:var(--text-ink);display:grid;place-items:center;flex-shrink:0">${ICONS.sim}</span>
          <div><h4>When it arrives</h4><p>Put it in your Android phone, then add eSIMs from the Netra Card tab.</p></div>
        </div>
        ` : isGift || order.topupFor ? '' : `
        <div class="step-row">
          <span style="width:32px;height:32px;border-radius:16px;background:var(--surface-bg);color:var(--text-ink);display:grid;place-items:center;flex-shrink:0">${ICONS.wifi}</span>
          <div><h4>Install it on Wi-Fi</h4><p>Do it today, it takes a minute</p></div>
        </div>
        <div class="step-row">
          <span style="width:32px;height:32px;border-radius:16px;background:var(--surface-bg);color:var(--text-ink);display:grid;place-items:center;flex-shrink:0">${ICONS.plane}</span>
          <div><h4>Turn on Data Roaming when you land</h4><p>Your validity starts then</p></div>
        </div>
        `}
      </div>

      <button type="button" class="link-btn" style="justify-content:center;padding:10px" data-action="jump-home">Back to home</button>
    </div>
  `;
}

function renderInstall() {
  const esim = getActiveEsim();
  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Install eSIM</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body screen-body--with-cta">
      <div style="background:var(--brand-primary-strong);color:#fff;border-radius:22px;padding:16px;display:flex;align-items:center;gap:14px">
        <span style="width:46px;height:46px;border-radius:23px;background:var(--brand-lime);color:var(--text-ink);display:grid;place-items:center;flex-shrink:0">${ICONS.sim}</span>
        <div>
          <strong style="display:block;font-size:17px;font-weight:800">${escapeHtml(esim.label)}</strong>
          <small style="opacity:.9;font-size:13.5px">${escapeHtml(esim.name)} · ${esim.quotaTotalGB} GB · ${esim.daysTotal} days</small>
        </div>
      </div>

      <h2 style="font-size:17px;font-weight:800">Before you install</h2>
      <div class="card" style="display:flex;flex-direction:column;gap:16px">
        <div class="step-row">
          <span style="width:32px;height:32px;border-radius:16px;background:var(--status-success-soft);color:var(--status-success);display:grid;place-items:center;flex-shrink:0">${ICONS.check}</span>
          <div><h4>On Wi-Fi</h4><p>Install needs internet. Do it at home or at the airport.</p></div>
        </div>
        <div class="step-row">
          <span style="width:32px;height:32px;border-radius:16px;background:var(--status-success-soft);color:var(--status-success);display:grid;place-items:center;flex-shrink:0">${ICONS.check}</span>
          <div><h4>Phone supports eSIM</h4><p>Install from the app, or use a QR or manual code.</p></div>
        </div>
        <div class="step-row">
          <span style="width:32px;height:32px;border-radius:16px;background:var(--brand-primary-soft);color:var(--brand-primary-strong);display:grid;place-items:center;flex-shrink:0">${ICONS.plane}</span>
          <div><h4>Install now, use later</h4><p>Your ${esim.daysTotal} days start when it first connects, not today.</p></div>
        </div>
      </div>
      <p style="font-size:13.5px;color:var(--text-secondary);line-height:1.45">About 1 minute. Your phone asks a few questions and we tell you what to pick.</p>
    </div>

    <div class="sticky-cta">
      <button type="button" class="btn btn--primary btn--full" data-action="start-ios-install">Install now</button>
      <button type="button" class="btn btn--secondary btn--full" data-action="open-sheet" data-sheet="install-qr">Use a QR code</button>
      <button type="button" class="link-btn" style="justify-content:center" data-action="open-sheet" data-sheet="install-manual">Install manually</button>
    </div>
  `;
}

// ============================================================================
// OP-02 / OP-06 · TRIPMIX BUILDER + OP-08 · BEST MATCH (1:1 FIGMA PARITY!)
// ============================================================================
function renderTripMix() {
  const tm = state.tripmix;
  const hasCountries = tm.countries.length > 0;
  const hasData = tm.dataGB > 0;
  const hasDays = tm.days > 0;
  const ready = hasCountries && hasData && hasDays;
  const perDay = ready ? (tm.dataGB / tm.days).toFixed(1) : null;

  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">TripMix</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body screen-body--with-cta">
      <!-- Exact Figma OP-02/OP-06 Hero with Polaroid Artwork -->
      <div class="tripmix-hero">
        <div class="tm-hero-copy">
          <h1>Build your<br>own plan</h1>
          <p>Places, data, days. We find the best price.</p>
        </div>
        <div class="tm-polaroids" aria-hidden="true">
          <img src="../assets/tripmix-card-1.png" alt="" class="p-back">
          <img src="../assets/tripmix-card-2.png" alt="" class="p-front">
        </div>
      </div>

      <!-- Step 1: Where are you going? -->
      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;align-items:center;gap:10px">
          ${hasCountries
            ? `<span style="width:28px;height:28px;border-radius:14px;background:var(--status-success);color:#fff;display:grid;place-items:center">${ICONS.check}</span>`
            : `<span style="width:28px;height:28px;border-radius:14px;background:var(--brand-lime);color:var(--text-ink);display:grid;place-items:center;font-weight:800;font-size:13px">1</span>`}
          <strong style="font-size:16px;font-weight:800">Where are you going?</strong>
        </div>

        ${hasCountries ? `
          <div class="chip-row">
            ${tm.countries.map((id) => {
              const c = getCountry(id);
              return `
                <span class="selected-country-chip">
                  <img src="${c.flag}" alt="">
                  <span>${c.name}</span>
                  <button type="button" class="chip-x" aria-label="Remove ${c.name}" data-action="tm-remove-country" data-id="${id}">${ICONS.x}</button>
                </span>
              `;
            }).join('')}
            <button type="button" class="btn btn--soft btn--xs" style="border-radius:999px" data-action="open-sheet" data-sheet="tm-countries">+ Add</button>
          </div>
        ` : `
          <button type="button" class="list-row" style="background:var(--surface-bg);border-radius:14px;border:none" data-action="open-sheet" data-sheet="tm-countries">
            <span style="color:var(--brand-primary-strong)">${ICONS.plus}</span>
            <span class="row-text"><strong style="color:var(--brand-primary-strong)">Add countries</strong></span>
            <span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
          </button>
        `}
      </div>

      <!-- Step 2: How much data? -->
      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;align-items:center;gap:10px">
          ${hasData
            ? `<span style="width:28px;height:28px;border-radius:14px;background:var(--status-success);color:#fff;display:grid;place-items:center">${ICONS.check}</span>`
            : `<span style="width:28px;height:28px;border-radius:14px;background:var(--brand-lime);color:var(--text-ink);display:grid;place-items:center;font-weight:800;font-size:13px">2</span>`}
          <strong style="font-size:16px;font-weight:800">How much data?</strong>
        </div>
        <button type="button" class="list-row" style="background:var(--surface-bg);border-radius:14px;border:none" data-action="open-sheet" data-sheet="tm-data">
          ${hasData ? `
            <span class="row-text"><strong style="font-size:21px;font-weight:900">${tm.dataGB} GB</strong></span>
            ${perDay ? `<span style="font-size:13px;color:var(--text-secondary)">≈ ${perDay} GB a day</span>` : ''}
            <span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
          ` : `
            <span style="color:var(--brand-primary-strong)">${ICONS.plus}</span>
            <span class="row-text"><strong style="color:var(--brand-primary-strong)">Choose data</strong></span>
            <span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
          `}
        </button>
      </div>

      <!-- Step 3: How long is your trip? -->
      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <div style="display:flex;align-items:center;gap:10px">
          ${hasDays
            ? `<span style="width:28px;height:28px;border-radius:14px;background:var(--status-success);color:#fff;display:grid;place-items:center">${ICONS.check}</span>`
            : `<span style="width:28px;height:28px;border-radius:14px;background:var(--brand-lime);color:var(--text-ink);display:grid;place-items:center;font-weight:800;font-size:13px">3</span>`}
          <strong style="font-size:16px;font-weight:800">How long is your trip?</strong>
        </div>
        <button type="button" class="list-row" style="background:var(--surface-bg);border-radius:14px;border:none" data-action="open-sheet" data-sheet="tm-days">
          ${hasDays ? `
            <span class="row-text"><strong style="font-size:21px;font-weight:900">${tm.days} days</strong></span>
            <span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
          ` : `
            <span style="color:var(--brand-primary-strong)">${ICONS.plus}</span>
            <span class="row-text"><strong style="color:var(--brand-primary-strong)">Choose days</strong></span>
            <span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
          `}
        </button>
      </div>
    </div>

    <div class="sticky-cta">
      ${ready ? `
        <div style="display:flex;align-items:center;justify-content:center;gap:6px;font-size:13.5px;font-weight:800;color:var(--status-success)">
          ${ICONS.sparkles} Plans for this trip start from ${formatPrice(185000)}
        </div>
      ` : ''}
      <button type="button" class="btn btn--primary btn--full" ${ready ? '' : 'disabled'} data-action="go" data-target="tripmix-match">
        Find my plan
      </button>
      ${!ready ? `<div style="text-align:center;font-size:13px;color:var(--text-secondary)">Answer 3 quick questions</div>` : ''}
    </div>
  `;
}

// OP-08 · YOUR BEST MATCH (1:1 FIGMA!)
function renderTripMixMatch() {
  const tm = state.tripmix;
  const countries = tm.countries.length ? tm.countries : ['jp', 'sg', 'kr'];
  const matchGB = (tm.dataGB || 20) + 5;
  const matchDays = (tm.days || 14) + 1;

  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Your plan</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body">
      <h1 style="font-size:28px;font-weight:900;letter-spacing:-0.02em">Here’s your best match</h1>

      <div class="card" style="padding:12px 16px;border-radius:18px;display:flex;align-items:center;gap:10px">
        ${renderFlags(countries)}
        <strong style="flex:1;font-size:14px">${countries.length} countries · ${tm.dataGB} GB · ${tm.days} days</strong>
        <button type="button" class="link-btn" data-action="back">${ICONS.edit} Edit</button>
      </div>

      <div class="card" style="border:2px solid var(--text-ink);border-radius:26px;padding:20px;display:flex;flex-direction:column;gap:14px">
        <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
          <span class="badge badge--lime">${ICONS.sparkles} Best match</span>
          <span style="font-size:13.5px;color:var(--text-secondary);font-weight:600">${countries.map((id) => getCountry(id).name).join(' · ')}</span>
        </div>

        <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px">
          <div class="plan-quota">
            <strong>${matchGB} GB</strong>
            <span>· ${matchDays} days</span>
          </div>
          <strong style="font-size:22px;font-weight:900">${formatPrice(199000)}</strong>
        </div>

        <div style="background:var(--brand-lime-soft);border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:10px">
          <strong style="font-size:14.5px;font-weight:800">Why this one</strong>
          <div style="display:flex;align-items:center;gap:8px;font-size:13.5px;color:var(--text-ink)"><span style="color:var(--status-success)">${ICONS.check}</span> Covers all ${countries.length} countries on one eSIM</div>
          <div style="display:flex;align-items:center;gap:8px;font-size:13.5px;color:var(--text-ink)"><span style="color:var(--status-success)">${ICONS.check}</span> 5 GB more than you asked, same price as ${tm.dataGB} GB</div>
          <div style="display:flex;align-items:center;gap:8px;font-size:13.5px;color:var(--text-ink)"><span style="color:var(--status-success)">${ICONS.check}</span> 1 extra day in case your flight is late</div>
        </div>

        <button type="button" class="btn btn--primary btn--full" data-action="checkout-tripmix">Choose this plan</button>
      </div>

      <button type="button" class="btn btn--secondary btn--full" style="color:var(--text-ink)" data-action="share-tripmix">
        ${ICONS.share} Share this plan with your travel buddy
      </button>
    </div>
  `;
}

// ============================================================================
// ID-02 · eSIM INDONESIA + ID-05 · PICK YOUR NUMBER (1:1 FIGMA!)
// ============================================================================
function renderIndonesia() {
  const carriers = ['All', 'Telkomsel', 'XL', 'IM3', 'Axis'];
  const list = INDONESIA_PLANS.filter((p) => state.idCarrierFilter === 'All' || p.carrier === state.idCarrierFilter);

  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">eSIM Indonesia</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body">
      <button type="button" style="background:var(--brand-primary-soft);border-radius:20px;padding:16px;display:flex;align-items:center;gap:14px;text-align:left;width:100%" data-action="open-sheet" data-sheet="wni-notice">
        <img src="${FLAGS.id}" alt="Indonesia" width="44" height="44" style="border-radius:50%;box-shadow:0 3px 8px rgba(27, 0, 103,.12)">
        <div style="flex:1">
          <strong style="display:block;font-size:16px;font-weight:800;margin-bottom:2px">Your own Indonesian number</strong>
          <small style="display:block;font-size:13px;color:var(--text-secondary);margin-bottom:6px">Calls, SMS and data. Ready in minutes.</small>
          <span class="badge badge--warn">For WNI · needs NIK + KK</span>
        </div>
      </button>

      <div class="filter-strip">
        ${carriers.map((c) => `
          <button type="button" class="filter-pill ${state.idCarrierFilter === c ? 'is-active' : ''}" data-action="set-id-carrier" data-carrier="${c}">
            ${state.idCarrierFilter === c ? `<span style="color:var(--brand-lime);display:grid">${ICONS.check}</span>` : ''} ${c}
          </button>
        `).join('')}
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center">
        <span style="font-size:13.5px;color:var(--text-secondary)">${list.length} plans · new number included</span>
        <button type="button" class="filter-pill" style="height:32px;padding:0 12px;font-size:13px" data-action="open-sheet" data-sheet="currency">${state.currency} ${ICONS.chevronDown}</button>
      </div>

      ${list.map((p) => `
        <button type="button" class="plan-card" data-action="pick-id-plan" data-id-plan="${p.id}">
          <div class="plan-card-top">
            <div class="carrier-logo-box"><img src="${p.logo}" alt="${p.carrier}"></div>
            <div style="flex:1;min-width:0">
              <strong style="display:block;font-size:16px;font-weight:800;color:var(--text-ink)">${p.name}</strong>
              <small style="font-size:13px;color:var(--text-secondary)">${p.sub}</small>
            </div>
            ${p.badge ? `<span class="badge ${p.badgeClass}">${p.badge}</span>` : ''}
          </div>
          <div class="plan-card-main">
            <div class="plan-quota"><strong>${p.quotaLabel}</strong><span>· ${p.days} days</span></div>
            <span class="plan-price">${formatPrice(p.priceIDR)}</span>
          </div>
          <div class="plan-chips">
            <span class="chip">${ICONS.signal} 4G</span>
            <span class="chip">${ICONS.call} Calls</span>
            <span class="chip">${ICONS.sms} SMS</span>
          </div>
        </button>
      `).join('')}
    </div>
  `;
}

function renderPickNumber() {
  const p = getIdPlan();
  const baseNums = p.numbers.map((n, i) => {
    if (state.idNumOffset === 0) return n;
    const tail = String((1000 + ((i + 1) * 137 + state.idNumOffset * 211) % 8999)).padStart(4, '0');
    return `${n.slice(0, 10)}${tail}`;
  });
  const q = state.idNumSearch.replace(/\s+/g, '');
  const filtered = baseNums.filter((n) => {
    const clean = n.replace(/\s+/g, '');
    if (q && !clean.includes(q)) return false;
    if (state.idNumFilter === 'ends88') return clean.endsWith('88') || clean.includes('88');
    return true;
  });

  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Pick your number</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body screen-body--with-cta">
      <p style="font-size:14.5px;color:var(--text-secondary);line-height:1.45">Choose one you will remember. We hold it for you while you check out.</p>

      <div style="position:relative">
        <input id="id-num-search" class="input-box" style="padding-left:44px" inputmode="numeric" placeholder="Find digits, e.g. 777" value="${escapeHtml(state.idNumSearch)}">
        <span style="position:absolute;left:15px;top:50%;transform:translateY(-50%);color:var(--text-secondary);display:grid;pointer-events:none">${ICONS.search}</span>
      </div>

      <div class="filter-strip">
        <button type="button" class="filter-pill ${state.idNumFilter === 'easy' ? 'is-active' : ''}" data-action="set-id-num-filter" data-val="easy">
          ${state.idNumFilter === 'easy' ? `<span style="color:var(--brand-lime);display:grid">${ICONS.check}</span>` : ''} Easy to remember
        </button>
        <button type="button" class="filter-pill ${state.idNumFilter === 'ends88' ? 'is-active' : ''}" data-action="set-id-num-filter" data-val="ends88">Ends with 88</button>
        <button type="button" class="filter-pill ${state.idNumFilter === 'any' ? 'is-active' : ''}" data-action="set-id-num-filter" data-val="any">Any</button>
      </div>

      <div class="num-grid">
        ${filtered.map((num) => `
          <button type="button" class="num-pill ${state.selectedIdNumber === num ? 'is-selected' : ''}" data-action="set-id-number" data-num="${num}">
            ${state.selectedIdNumber === num ? `<span class="num-check">${ICONS.check}</span>` : ''}
            <span>${num}</span>
          </button>
        `).join('')}
      </div>

      <button type="button" class="btn btn--soft btn--sm btn--full" data-action="shuffle-numbers">
        ${ICONS.refresh} Show other numbers
      </button>
    </div>

    <div class="sticky-cta">
      <div style="display:flex;align-items:center;justify-content:center;gap:6px;font-size:13.5px;font-weight:800;color:var(--status-warn)">
        ${ICONS.clock} Held for you · <span id="live-countdown">${formatHMS(state.countdownSec)}</span>
      </div>
      <button type="button" class="btn btn--primary btn--full" data-action="checkout-indonesia">Use ${state.selectedIdNumber}</button>
    </div>
  `;
}

// ============================================================================
// PH-01 · MY eSIM + PH-06 · USAGE + TU-04 · TOP UP (1:1 FIGMA!)
// ============================================================================
function renderMyEsim() {
  const tabs = [
    { id: 'for-me', label: 'For me' },
    { id: 'received', label: 'Received' },
    { id: 'sent', label: 'Sent' },
    { id: 'netra-card', label: 'Netra Card' },
  ];

  const list = state.esims.filter((e) => {
    if (state.myEsimFilter === 'All') return true;
    return e.status === state.myEsimFilter;
  });

  return `
    <div class="nav-bar" style="padding-bottom:6px">
      <h1 style="font-size:28px;font-weight:900;letter-spacing:-0.02em">My eSIM</h1>
      <button type="button" class="icon-btn" aria-label="Search eSIM" data-action="go" data-target="search">${ICONS.search}</button>
    </div>

    <div class="screen-body">
      <div class="segmented-tabs" role="tablist" aria-label="My eSIM sections">
        ${tabs.map((t) => `
          <button type="button" class="seg-tab" role="tab" aria-selected="${state.myEsimTab === t.id}" data-action="set-esim-tab" data-esim-tab="${t.id}">
            ${t.label}
          </button>
        `).join('')}
      </div>

      ${state.myEsimTab === 'for-me' ? `
        <div class="filter-strip">
          ${[['All', 'All'], ['Active', 'Active'], ['Waiting for payment', 'Waiting for payment'], ['Preparing', 'Preparing'], ['Expired', 'Expired']].map(([val, label]) => `
            <button type="button" class="filter-pill ${state.myEsimFilter === val ? 'is-active' : ''}" data-action="set-esim-filter" data-filter="${val}">${state.myEsimFilter === val ? `<span style="color:var(--brand-lime);display:grid">${ICONS.check}</span>` : ''}${label}</button>`).join('')}
        </div>

        ${list.length === 0 ? `
          <div class="card" style="text-align:center;padding:32px 20px">
            <h3 style="font-size:17px;font-weight:800;margin-bottom:6px">${({ Active: 'No active eSIMs', Expired: 'No expired eSIMs', Preparing: 'Nothing being prepared', 'Waiting for payment': 'No orders waiting for payment' })[state.myEsimFilter] || 'No eSIMs yet'}</h3>
            <p style="font-size:14px;color:var(--text-secondary)">${({ Active: 'Your active eSIMs will show up here.', Expired: 'All your travel and local eSIMs are currently active or ready.', Preparing: 'eSIMs that are being set up will show up here.', 'Waiting for payment': 'Orders you still need to pay will show up here.' })[state.myEsimFilter] || ''}</p>
          </div>
        ` : list.map((e) => {
          const pct = Math.min(100, Math.round((e.quotaLeftGB / e.quotaTotalGB) * 100));
          return `
            <div class="card esim-card-clickable" role="button" tabindex="0" data-action="open-esim-detail" data-esim-id="${e.id}" style="${e.primary ? 'border:1.8px solid var(--brand-primary-strong);box-shadow:0 8px 22px rgba(69, 38, 224,.09)' : ''};display:flex;flex-direction:column;gap:12px">
              <div style="display:flex;align-items:center;gap:8px">
                ${e.logo ? `<img src="${e.logo}" alt="" width="24" height="24" style="object-fit:contain">` : renderFlags(e.countries)}
                <strong style="flex:1;font-size:15.5px;font-weight:800">${escapeHtml(e.name)}</strong>
                ${e.primary ? `<span class="badge badge--ink">Primary</span>` : ''}
                <span class="badge ${e.status === 'Active' ? 'badge--success' : e.status === 'Preparing' ? 'badge--blue' : 'badge--warn'}">${e.status}</span>
              </div>

              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                <div style="display:flex;align-items:center;gap:8px">
                  <span class="badge" style="background:${e.labelBg};color:var(--text-ink)">${escapeHtml(e.label)}</span>
                  <strong style="font-size:15px">${e.quotaTotalGB} GB · ${e.daysTotal} days</strong>
                </div>
                <small style="font-size:12.5px;color:var(--text-secondary)">${e.status === 'Active' ? `Until ${e.until}` : ''}</small>
              </div>

              ${e.phoneNumber ? `<div style="background:var(--surface-bg);border-radius:12px;padding:9px 12px;font-size:13.5px;font-weight:700;display:flex;align-items:center;gap:8px">${ICONS.call} Number ${e.phoneNumber}</div>` : ''}

              ${e.status === 'Active' ? `
                ${!e.phoneNumber ? `
                  <div>
                    <div style="display:flex;justify-content:space-between;font-size:13px;margin-bottom:6px">
                      <strong>${e.quotaLeftGB.toFixed(1)} GB left</strong>
                      <span style="color:var(--text-secondary)">${e.daysLeft} days left</span>
                    </div>
                    <div class="usage-bar"><i style="width:${pct}%"></i></div>
                  </div>
                ` : ''}
                <div class="active-esim-actions">
                  <button type="button" class="btn btn--soft btn--sm" data-action="open-esim-usage" data-esim-id="${e.id}">View usage</button>
                  <button type="button" class="btn btn--lime btn--sm" data-action="start-topup" data-esim-id="${e.id}">${ICONS.plus} Top up</button>
                </div>
              ` : e.status === 'Waiting for payment' ? `
                <div style="background:var(--status-warn-soft);color:var(--status-warn);border-radius:12px;padding:10px 12px;font-size:13px;font-weight:700;display:flex;align-items:center;gap:6px">
                  ${ICONS.clock} ${e.until} to keep this order
                </div>
                <button type="button" class="btn btn--primary btn--sm btn--full" data-action="resume-payment">Continue payment</button>
              ` : `
                <div style="background:var(--brand-primary-soft);color:var(--brand-primary-strong);border-radius:12px;padding:10px 12px;font-size:13px;font-weight:700">
                  Getting your eSIM ready. Usually under a minute.
                </div>
              `}
            </div>
          `;
        }).join('')}
      ` : state.myEsimTab === 'received' ? `
        <div class="card esim-card-clickable" role="button" tabindex="0" data-action="go" data-target="received-detail" style="display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <span class="badge badge--lime-soft">Gift from Budi</span>
            <span class="badge badge--blue">Ready to install</span>
          </div>
          <div style="display:flex;align-items:center;gap:10px">
            ${renderFlags(['sg'])}
            <div>
              <strong style="display:block;font-size:16px">Singapore 5G · 10 GB · 15 days</strong>
              <small style="color:var(--text-secondary)">“Have an awesome business trip in SG!”</small>
            </div>
          </div>
          <div class="active-esim-actions">
            <button type="button" class="btn btn--primary btn--sm" data-action="go" data-target="install">Install eSIM</button>
            <button type="button" class="btn btn--neutral btn--sm" data-action="say-thanks">Say thanks</button>
          </div>
        </div>
      ` : state.myEsimTab === 'sent' ? `
        <input id="sent-search" type="search" class="input-box" style="flex-shrink:0" aria-label="Search gifts by name or label" placeholder="Search name or label" value="${escapeHtml(state.sentQuery)}">
        <div class="filter-strip" style="flex-shrink:0">
          ${[...new Map([...state.sentGifts, ...allGifts(state.pw), DINDA_GIFT].filter((g) => g.label).map((g) => [g.label, g.color || g.labelColor || '#7ee2be']))].map(([label, color]) => `
            <button type="button" class="filter-pill" data-action="sent-chip" data-sent-chip="${escapeHtml(label)}"><i style="width:9px;height:9px;border-radius:50%;background:${color};flex-shrink:0"></i>${escapeHtml(label)}</button>`).join('')}
        </div>
        <p id="sent-empty" style="display:none;font-size:13.5px;color:var(--text-secondary);text-align:center;padding:12px 0"></p>
        ${state.sentGifts.map((g) => `
          <div class="card" data-find="${escapeHtml(`${g.to} ${g.label} ${g.title}`.toLowerCase())}" style="display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <strong style="font-size:15.5px">To: ${escapeHtml(g.to)}</strong>
              <span class="badge badge--blue">${g.scheduled ? 'Scheduled' : 'Sent'}</span>
            </div>
            ${labelBadge(g.label, g.color)}
            <p style="font-size:13.5px;color:var(--text-secondary)">${escapeHtml(g.title)} · ${escapeHtml(g.spec)}${g.extraGB ? ` · +${g.extraGB} GB top-up` : ''}</p>
            ${g.scheduled ? '' : `<button type="button" class="btn btn--lime btn--sm btn--full" data-action="sent-topup" data-id="${g.id}">+ Top up</button>`}
          </div>`).join('')}
        ${allGifts(state.pw).map((g) => renderSentGift(g, 'pw-gift-detail')).join('')}
        <div class="card esim-card-clickable" role="button" tabindex="0" data-action="go" data-target="sent-detail" data-find="dinda pratama college friend japan · taiwan" style="display:flex;flex-direction:column;gap:10px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="font-size:15.5px">To: Dinda Pratama</strong>
            <span class="badge badge--success">Installed ✓</span>
          </div>
          ${labelBadge(DINDA_GIFT.label, DINDA_GIFT.color)}
          <p style="font-size:13.5px;color:var(--text-secondary)">Japan · Taiwan 10 GB · 15 days · dinda@email.com</p>
          <div style="background:var(--brand-lime-soft);border-radius:12px;padding:10px 12px;font-size:13px">
            <strong>Dinda replied:</strong> “Thanks so much, Raka! It connected as soon as I landed 🙌”
          </div>
          <button type="button" class="btn btn--lime btn--sm btn--full" data-action="sent-topup" data-id="dinda">+ Top up</button>
        </div>
      ` : `
        ${state.ncShipment ? `
          <div class="card" style="display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px">
              <strong style="font-size:16px">Netra Card × ${state.ncShipment.qty}</strong>
              <span class="badge badge--blue">${ICONS.truck} On its way</span>
            </div>
            <p style="font-size:13.5px;color:var(--text-secondary)">Order ${state.ncShipment.id} · JNE Regular · arrives in 2–3 days</p>
            <p style="font-size:13.5px;color:var(--text-secondary)">To ${escapeHtml(state.ncShipment.name)}, ${escapeHtml(state.ncShipment.city)}</p>
          </div>
        ` : ''}
        <div class="card esim-card-clickable" role="button" tabindex="0" data-action="open-nc-manage" style="display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;justify-content:space-between;align-items:center">
            <strong style="font-size:16px">Netra Card Adapter</strong>
            <span class="badge badge--success">In this phone · SIM 2</span>
          </div>
          <p style="font-size:13.5px;color:var(--text-secondary)">Order NTX-NC-9012 · JNE Regular · 3 of 5 profiles used</p>
          <button type="button" class="btn btn--primary btn--sm btn--full" data-action="open-nc-manage">Manage 5 eSIM profiles</button>
        </div>
      `}
    </div>
  `;
}

// PH-04 & PH-05 · eSIM DETAIL (TRAVEL & LOCAL NUMBER — 1:1 FIGMA!)
function renderEsimDetail() {
  const esim = getActiveEsim();
  const pct = Math.min(100, Math.round((esim.quotaLeftGB / esim.quotaTotalGB) * 100));
  const isActive = esim.status === 'Active';
  const isPending = esim.status === 'Waiting for payment';
  const isPreparing = esim.status === 'Preparing';
  const isLocal = Boolean(esim.phoneNumber);
  const isGift = Boolean(esim.gift);
  const giftFirst = isGift ? esim.label.split('’')[0] : '';
  const heroRegion = isLocal
    ? `${esim.name} · Indonesia`
    : (esim.countries || ['jp']).map((c) => getCountry(c).name).join(' · ');
  const receipt = esim.receipt || {};
  const pricePaid = receipt.total ?? (isLocal ? 35000 : esim.id === 'esim-jp-1' ? 180000 : 215000);
  const boughtAt = receipt.boughtAt || 'Fri, 18 Dec 2026 · 10:24';
  const paidWith = receipt.paidWith || (esim.id === 'esim-jp-1' ? 'BCA Virtual Account' : 'GoPay');
  const txId = receipt.txId || (esim.id === 'esim-jp-1' ? 'MT-20261218-58213' : esim.id === 'esim-tsel-4' ? 'MT-20261218-58104' : 'MT-20261220-59011');
  const ordId = receipt.orderId || (esim.id === 'esim-jp-1' ? 'NTX-20261218-0042' : esim.id === 'esim-tsel-4' ? 'NTX-20261218-0039' : 'NTX-20261220-0098');

  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">${escapeHtml(esim.name)}</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body screen-body--with-cta" style="padding-top:8px">
      <div class="esim-detail-hero">
        <div style="display:flex;align-items:center;gap:10px">
          ${esim.logo ? `<img src="${esim.logo}" alt="" width="28" height="28" style="border-radius:50%;background:#fff;padding:2px;object-fit:contain">` : renderFlags(esim.countries)}
          <strong style="flex:1;font-size:15px;font-weight:800">${escapeHtml(heroRegion)}</strong>
          <span class="badge ${isActive ? 'badge--success' : isPending ? 'badge--warn' : 'badge--blue'}">${esim.status}</span>
        </div>

        <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap">
          <span class="badge" style="background:${esim.labelBg};color:var(--text-ink)">${escapeHtml(esim.label)}</span>
          ${esim.primary ? `<span class="badge badge--ink">Primary</span>` : ''}
          ${labelBadge(esim.tag, esim.tagColor)}
        </div>

        ${isActive ? `
          <div>
            <div style="display:flex;align-items:baseline;gap:6px">
              <strong style="font-size:32px;font-weight:900;line-height:1.08">${esim.quotaLeftGB.toFixed(1)} GB left</strong>
              <span style="font-size:14.5px;opacity:.88">of ${esim.quotaTotalGB} GB</span>
            </div>
            <div class="esim-hero-bar" style="margin-top:10px"><i style="width:${pct}%"></i></div>
            <small style="display:block;font-size:12.5px;opacity:.88;margin-top:8px">${esim.daysLeft} days left · valid until ${esim.until}</small>
          </div>
          <div class="active-esim-actions" style="margin-top:2px">
            <button type="button" class="btn btn--glass-light btn--sm" data-action="open-esim-usage" data-esim-id="${esim.id}">View usage</button>
            ${isGift
              ? `<button type="button" class="btn btn--lime btn--sm" data-action="${esim.topupAction}" data-gift="${esim.giftId}">${ICONS.plus} Top up</button>`
              : `<button type="button" class="btn btn--lime btn--sm" data-action="start-topup" data-esim-id="${esim.id}">${ICONS.plus} Top up</button>`}
          </div>
        ` : isPending ? `
          <div>
            <strong style="display:block;font-size:28px;font-weight:900;line-height:1.1">${esim.quotaTotalGB} GB · ${esim.daysTotal} days</strong>
            <small style="display:block;font-size:13px;opacity:.92;margin-top:6px">${esim.until} to keep this order</small>
          </div>
          <button type="button" class="btn btn--lime btn--sm btn--full" data-action="resume-payment">Continue payment</button>
        ` : `
          <div>
            <strong style="display:block;font-size:28px;font-weight:900;line-height:1.1">${esim.quotaTotalGB} GB · ${esim.daysTotal} days</strong>
            <small style="display:block;font-size:13px;opacity:.92;margin-top:6px">Getting your eSIM ready. Usually under a minute.</small>
          </div>
          <button type="button" class="btn btn--glass-light btn--sm btn--full" data-action="activate-preparing-esim" data-esim-id="${esim.id}">${ICONS.refresh} Refresh status</button>
        `}
      </div>

      ${isLocal ? `
        <div class="card" style="display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;align-items:center;gap:12px">
            <span style="width:42px;height:42px;border-radius:14px;background:var(--brand-lime-soft);color:var(--text-ink);display:grid;place-items:center;flex-shrink:0">${ICONS.call}</span>
            <div style="flex:1">
              <small style="display:block;font-size:12.5px;color:var(--text-secondary)">Your number</small>
              <strong style="font-size:20px;font-weight:900;letter-spacing:.01em">${esim.phoneNumber}</strong>
            </div>
            <button type="button" class="icon-btn" style="width:38px;height:38px;color:var(--brand-primary-strong)" aria-label="Copy phone number" data-action="copy" data-copy="${esim.phoneNumber}" data-label="Number copied">${ICONS.copy}</button>
          </div>
          <div style="background:#e9f9ef;color:#0e8a45;border-radius:12px;padding:10px 12px;font-size:13px;font-weight:700;display:flex;align-items:center;gap:8px">
            ${ICONS.shield} Registered with your NIK and KK
          </div>
        </div>
      ` : ''}

      ${isGift ? `
        <div style="background:var(--status-warn-soft);border-radius:18px;padding:14px;display:flex;align-items:flex-start;gap:10px;font-size:13.5px;line-height:1.45;color:var(--text-ink)">
          <span style="flex-shrink:0;margin-top:2px">${ICONS.shield}</span>
          <span>Gifted to ${escapeHtml(giftFirst)}. You only see data left, validity and install status, never their location or apps. ${escapeHtml(giftFirst)} is told this on their eSIM and can stop sharing anytime.</span>
        </div>
      ` : ''}

      ${isActive && !isGift ? `
        <div class="card" style="display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <strong style="font-size:16px;font-weight:800">Install</strong>
            <span class="badge ${isLocal ? 'badge--success' : 'badge--warn'}">${isLocal ? 'Installed' : 'Not installed yet'}</span>
          </div>
          ${!isLocal ? `<button type="button" class="btn btn--primary btn--full" data-action="go" data-target="install">Install now</button>` : ''}
          <div class="active-esim-actions">
            <button type="button" class="btn btn--soft btn--sm" data-action="open-sheet" data-sheet="qr-code">${ICONS.qrSm} Show QR code</button>
            <button type="button" class="btn btn--soft btn--sm" data-action="go" data-target="install">${ICONS.phone} Setup guide</button>
          </div>
        </div>
      ` : ''}

      <div class="list-card">
        ${isGift ? `
        ${esim.tag ? `
        <div class="list-row">
          <span class="esim-setting-icon">${ICONS.tag}</span>
          <span class="row-text"><strong>Label</strong></span>
          ${labelBadge(esim.tag, esim.tagColor)}
        </div>` : ''}
        ` : `
        <button type="button" class="list-row" data-action="open-esim-label" data-esim-id="${esim.id}">
          <span class="esim-setting-icon">${ICONS.tag}</span>
          <span class="row-text"><strong>Label</strong></span>
          <span class="badge" style="background:${esim.labelBg};color:var(--text-ink)">${escapeHtml(esim.label)}</span>
          <span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
        </button>
        <div class="list-row">
          <span class="esim-setting-icon">${ICONS.star}</span>
          <span class="row-text"><strong>Primary eSIM</strong></span>
          <button type="button" class="toggle-pill ${esim.primary ? 'is-on' : ''}" role="switch" aria-checked="${esim.primary}" aria-label="Toggle Primary eSIM" data-action="toggle-esim-primary" data-esim-id="${esim.id}"><i></i></button>
        </div>
        `}
        <div class="list-row">
          <span class="esim-setting-icon">${ICONS.zap}</span>
          <span class="row-text"><strong>Activation</strong></span>
          <span style="font-size:13px;color:var(--text-secondary);font-weight:600">${isLocal ? 'Started on 18 Dec 2026' : isGift ? `Starts when ${escapeHtml(giftFirst)} connects abroad` : 'Starts when it connects abroad'}</span>
        </div>
      </div>

      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <strong style="font-size:16px;font-weight:800">${isGift ? 'Gift details' : 'Purchase details'}</strong>
        ${isGift ? `
        <div class="purchase-row"><span>Gifted to</span><strong>${escapeHtml(giftFirst)}</strong></div>
        <div class="purchase-row"><span>Order ID</span><span class="purchase-val">${esim.giftOrder}</span></div>
        <div class="purchase-row"><span>Gifted on</span><strong>${esim.giftSince}</strong></div>
        <div class="purchase-row"><span>Coverage</span><strong>${escapeHtml(esim.cover || heroRegion)}</strong></div>
        ` : `
        <div class="purchase-row">
          <span>Transaction ID</span>
          <span class="purchase-val">${txId} <button type="button" style="color:var(--brand-primary-strong);display:grid" aria-label="Copy Transaction ID" data-action="copy" data-copy="${txId}" data-label="Transaction ID copied">${ICONS.copy}</button></span>
        </div>
        <div class="purchase-row">
          <span>Order ID</span>
          <span class="purchase-val">${ordId} <button type="button" style="color:var(--brand-primary-strong);display:grid" aria-label="Copy Order ID" data-action="copy" data-copy="${ordId}" data-label="Order ID copied">${ICONS.copy}</button></span>
        </div>
        <div class="purchase-row"><span>Bought on</span><strong>${boughtAt}</strong></div>
        <div class="purchase-row"><span>Paid with</span><strong>${escapeHtml(paidWith)}</strong></div>
        <div class="purchase-row"><span>${receipt.partOfOrder ? 'Item price' : 'Total'}</span><strong>${formatPrice(pricePaid)}</strong></div>
        `}
        <button type="button" class="link-btn" style="align-self:flex-start;margin-top:2px" data-action="download-invoice">${ICONS.download} Download receipt</button>
      </div>
    </div>

    <div class="sticky-cta">
      ${isGift
        ? `<button type="button" class="btn btn--primary btn--full" data-action="${esim.topupAction}" data-gift="${esim.giftId}">Top up for ${escapeHtml(giftFirst)}</button>`
        : isActive
        ? `<button type="button" class="btn btn--primary btn--full" data-action="start-topup" data-esim-id="${esim.id}">Top up this eSIM</button>`
        : isPending
          ? `<button type="button" class="btn btn--primary btn--full" data-action="resume-payment">Continue payment</button>`
          : `<button type="button" class="btn btn--secondary btn--full" data-action="back">Back to My eSIM</button>`}
    </div>
  `;
}

// PH-08 · RECEIVED eSIM DETAIL (1:1 FIGMA!)
function renderReceivedDetail() {
  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Singapore eSIM</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body screen-body--with-cta" style="padding-top:8px">
      <div class="gift-received-hero">
        <div style="display:flex;align-items:center;gap:12px">
          <span style="width:44px;height:44px;border-radius:50%;background:#7c63ed;color:#1b0067;font-weight:900;font-size:17px;display:grid;place-items:center;flex-shrink:0">B</span>
          <div>
            <strong style="display:block;font-size:16px;font-weight:800">A gift from Budi</strong>
            <small style="font-size:13px;color:var(--text-secondary)">budi.santoso@email.com · 18 Dec 2026</small>
          </div>
        </div>
        <div style="background:#ffffff;border-radius:14px;padding:13px 14px;font-size:14px;font-weight:600;color:var(--text-ink)">
          “Have an awesome business trip in SG!”
        </div>
        <div class="active-esim-actions">
          <button type="button" class="btn btn--soft btn--sm" data-action="show-gift-card-preview">${ICONS.eye} See gift card</button>
          <button type="button" class="btn btn--lime btn--sm" data-action="say-thanks">${ICONS.heart} Say thanks</button>
        </div>
      </div>

      <div class="card" style="display:flex;flex-direction:column;gap:8px">
        <div style="display:flex;align-items:center;gap:10px">
          ${renderFlags(['sg'])}
          <strong style="flex:1;font-size:18px;font-weight:900">10 GB · 15 days</strong>
          <span class="badge badge--warn">Not installed</span>
        </div>
        <small style="font-size:13px;color:var(--text-secondary)">Singapore · 4G/5G · hotspot allowed</small>
      </div>

      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <strong style="font-size:16px;font-weight:800">Install</strong>
        <button type="button" class="btn btn--primary btn--full" data-action="go" data-target="install">Install now</button>
        <div class="active-esim-actions">
          <button type="button" class="btn btn--soft btn--sm" data-action="open-sheet" data-sheet="qr-code">${ICONS.qrSm} Show QR code</button>
          <button type="button" class="btn btn--soft btn--sm" data-action="go" data-target="install">${ICONS.phone} Setup guide</button>
        </div>
      </div>

      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <strong style="font-size:16px;font-weight:800">Gift details</strong>
        <div class="purchase-row"><span>Order ID</span><strong>NTX-20261218-0042</strong></div>
        <div class="purchase-row"><span>Received on</span><strong>Fri, 18 Dec 2026</strong></div>
        <div class="purchase-row"><span>Paid by</span><strong>Budi Santoso</strong></div>
      </div>
    </div>

    <div class="sticky-cta">
      <button type="button" class="btn btn--lime btn--full" data-action="start-topup" data-esim-id="esim-jp-1">Top up this eSIM</button>
    </div>
  `;
}

// PH-11 · SENT GIFT DETAIL (1:1 FIGMA!)
function renderSentDetail() {
  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Japan · Taiwan Gift</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body screen-body--with-cta" style="padding-top:8px">
      <div class="card" style="display:flex;flex-direction:column;gap:10px">
        <div style="display:flex;align-items:center;gap:10px">
          ${renderFlags(['jp', 'tw'])}
          <strong style="font-size:15.5px;font-weight:800">Japan · Taiwan · 10 GB · 15 days</strong>
        </div>
        <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="badge badge--lime-soft">Sent Gift</span>${labelBadge(DINDA_GIFT.label, DINDA_GIFT.color)}</div>
        <div style="background:var(--surface-bg);border-radius:12px;padding:12px 14px;font-size:13.5px;color:var(--text-ink)">
          Your message: “Have the best trip, Dinda!”
        </div>
      </div>

      <div class="section-head">
        <h2>Recipients</h2>
        <span style="font-size:13px;font-weight:800;color:#0e8a45">1 of 1 installed</span>
      </div>
      <div class="list-card">
        <div class="list-row">
          <span style="width:40px;height:40px;border-radius:50%;background:var(--brand-lime);color:var(--text-ink);font-weight:900;display:grid;place-items:center;flex-shrink:0">D</span>
          <span class="row-text">
            <strong>Dinda Pratama</strong>
            <small>dinda@email.com</small>
            <span class="badge badge--success" style="margin-top:4px;align-self:flex-start">Installed</span>
          </span>
          <button type="button" class="btn btn--lime btn--xs" data-action="start-topup" data-esim-id="esim-jp-1">${ICONS.plus} Top up</button>
        </div>
      </div>

      <div class="card" style="display:flex;flex-direction:column;gap:12px">
        <strong style="font-size:16px;font-weight:800">Purchase details</strong>
        <div class="purchase-row"><span>Transaction ID</span><strong>MT-20261218-58213</strong></div>
        <div class="purchase-row"><span>Bought on</span><strong>Fri, 18 Dec 2026</strong></div>
        <div class="purchase-row"><span>Paid with</span><strong>GoPay</strong></div>
        <div class="purchase-row"><span>Total</span><strong>${formatPrice(185000)}</strong></div>
      </div>
    </div>

    <div class="sticky-cta">
      <button type="button" class="btn btn--secondary btn--full" data-action="resend-gift">Resend gift email</button>
    </div>
  `;
}

// PH-06 · USAGE (1:1 FIGMA!)
function renderUsage() {
  const esim = getActiveEsim();
  const pct = Math.min(100, Math.round((esim.quotaLeftGB / esim.quotaTotalGB) * 100));

  return `
    <div class="usage-hero">
      <div style="width:100%;display:flex;align-items:center;justify-content:space-between">
        <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
        <strong style="font-size:17px;font-weight:800;color:#fff">${escapeHtml(esim.name)}</strong>
        <div class="nav-spacer"></div>
      </div>

      <div class="progress-ring-wrapper" style="width:220px;height:220px;margin-top:6px">
        <progress value="${pct}" max="100" aria-label="${esim.label} remaining data" class="visually-hidden"></progress>
        ${renderDonutRing({ pct, size: 220, thickness: 18, fillColor: '#7ee2be', trackColor: 'rgba(255,255,255,0.22)' })}
        <div class="progress-ring-content" style="text-align:center;color:#fff" aria-hidden="true">
          <strong style="display:block;font-size:38px;font-weight:900;line-height:1.08;letter-spacing:-0.02em">${esim.quotaLeftGB.toFixed(1)} GB</strong>
          <small style="display:block;font-size:14px;font-weight:600;opacity:.88;margin-top:2px">left of ${esim.quotaTotalGB} GB</small>
        </div>
      </div>

      <div style="display:flex;align-items:center;justify-content:center;gap:8px;flex-wrap:wrap">
        <span class="badge" style="background:${esim.labelBg};color:var(--text-ink);padding:5px 14px">${escapeHtml(esim.label)}</span>
        ${esim.primary ? `<span class="badge badge--ink" style="padding:5px 14px">Primary</span>` : ''}
      </div>

      <div class="usage-glass-grid">
        <div class="usage-glass-box">
          <small>${ICONS.clock} Days left</small>
          <strong>${esim.daysLeft} of ${esim.daysTotal}</strong>
        </div>
        <div class="usage-glass-box">
          <small>${ICONS.signal} Used today</small>
          <strong>${esim.usedTodayMB || 420} MB</strong>
        </div>
      </div>

      <small style="font-size:12.5px;opacity:.88">Valid until ${esim.until} · updated 2 min ago</small>
    </div>

    <div class="screen-body screen-body--with-cta">
      <div style="background:var(--brand-lime-soft);border:1px solid rgba(14,138,69,.22);border-radius:18px;padding:14px;display:flex;align-items:flex-start;gap:10px;font-size:13.5px;line-height:1.45;color:var(--text-ink)">
        <span style="flex-shrink:0;margin-top:2px">${ICONS.info}</span>
        <span>${esim.gift ? `Gifted to ${escapeHtml(esim.label.split('’')[0])}. You only see data left and validity, never their location or apps. They can stop sharing anytime.` : 'At your pace, data lasts about 15 more days. Top up anytime, your number and settings stay.'}</span>
      </div>

      <h2 style="font-size:17px;font-weight:800">Plan details</h2>
      <div class="feature-grid">
        <div class="feature-cell"><span class="f-icon">${ICONS.signal}</span><small>Network</small><strong>4G / 5G</strong></div>
        <div class="feature-cell"><span class="f-icon">${ICONS.wifi}</span><small>Hotspot</small><strong>Allowed</strong></div>
        <div class="feature-cell"><span class="f-icon">${ICONS.refresh}</span><small>Top-up</small><strong>Anytime</strong></div>
      </div>

      <h2 style="font-size:17px;font-weight:800">Works in</h2>
      <div class="list-card">
        ${esim.countries.map((code) => {
          const c = getCountry(code);
          return `
            <div class="list-row">
              <img src="${c.flag}" alt="${c.name}" width="28" height="28" style="border-radius:50%">
              <span class="row-text"><strong>${c.name}</strong></span>
              <span class="badge badge--lime">5G</span>
            </div>
          `;
        }).join('')}
      </div>
    </div>

    <div class="sticky-cta">
      ${esim.gift
        ? `<button type="button" class="btn btn--lime btn--full" data-action="${esim.topupAction}" data-gift="${esim.giftId}">Top up for ${escapeHtml(esim.label.split('’')[0])}</button>`
        : `<button type="button" class="btn btn--lime btn--full" data-action="start-topup" data-esim-id="${esim.id}">Top up plan</button>`}
    </div>
  `;
}

// TU-04 · TOP UP (1:1 FIGMA!)
function renderTopup() {
  const esim = getActiveEsim();
  const chosen = getTopupOption();
  const { same, picks, others } = topupChoices(esim);
  const shown = state.topupShowAll === esim.id ? others : picks;
  const picked = others.some((p) => p.id === state.selectedTopupPlan) ? state.selectedTopupPlan : 'same';

  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">${esim.gift ? `Top up for ${escapeHtml(esim.who)}` : 'Top up'}</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body screen-body--with-cta">
      <div class="card" style="display:flex;align-items:center;gap:12px">
        ${renderFlags(esim.countries)}
        <div style="flex:1;min-width:0">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <strong style="font-size:15.5px;font-weight:800">${escapeHtml(esim.name)}</strong>
            <span class="badge" style="background:${esim.labelBg};color:var(--text-ink)">${escapeHtml(esim.label)}</span>
            ${esim.gift ? labelBadge(esim.tag, esim.tagColor) : ''}
          </div>
          <small style="font-size:13px;color:var(--text-secondary)">${esim.quotaLeftGB.toFixed(1)} GB left · ${esim.daysLeft} days left</small>
        </div>
      </div>

      <div style="background:var(--status-success-soft);color:var(--status-success);border-radius:14px;padding:11px 14px;display:flex;align-items:center;gap:8px;font-size:13.5px;font-weight:700">
        ${ICONS.shield} ${esim.gift ? `Goes straight to ${escapeHtml(esim.who)}’s eSIM. Nothing to install.` : 'Same eSIM, same QR. Nothing to install again.'}
      </div>

      <h2 style="font-size:17px;font-weight:800">Same plan again</h2>
      <button type="button" class="sheet-option ${picked === 'same' ? 'is-selected' : ''}" style="flex-direction:column;align-items:stretch;gap:12px;padding:18px" data-action="select-topup" data-plan="same">
        <div style="display:flex;align-items:center;gap:12px">
          <span class="opt-icon" style="background:var(--brand-lime)">${ICONS.refresh}</span>
          <span class="opt-text">
            <strong style="font-size:19px;font-weight:900">${same.label}</strong>
            <small>Adds ${same.gb} GB and gives you ${same.days} more days</small>
          </span>
          <span class="opt-radio">${picked === 'same' ? ICONS.check : ''}</span>
        </div>
        <div style="display:flex;justify-content:space-between;align-items:center;padding-top:6px">
          <small style="color:var(--text-secondary);font-size:13px">Your last plan</small>
          <strong style="font-size:20px;font-weight:900">${formatPrice(same.price)}</strong>
        </div>
      </button>

      ${shown.length ? `
      <div class="section-head">
        <h2>Other plans for these countries</h2>
        ${others.length > shown.length ? `<button type="button" class="link-btn" data-action="topup-see-all">See all</button>` : ''}
      </div>` : ''}

      ${shown.map((p) => `
      <button type="button" class="plan-card ${picked === p.id ? 'is-selected' : ''}" data-action="select-topup" data-plan="${p.id}">
        <div class="plan-card-top">
          ${renderFlags(p.countries)}
          <span class="plan-region">${escapeHtml(p.regionLabel)}</span>
          ${p.quotaGB < same.gb ? '<span class="badge badge--lime">Just a little more</span>' : ''}
        </div>
        <div class="plan-card-main">
          <div class="plan-quota"><strong>${p.quotaGB} GB</strong><span>· ${p.days} days</span></div>
          <span class="plan-price">${formatPrice(p.priceIDR)}</span>
        </div>
        <div class="plan-chips">
          <span class="chip">${ICONS.zap} ${p.network}</span>
          ${p.hotspot ? `<span class="chip">${ICONS.wifi} Hotspot</span>` : ''}
          <span class="chip">${ICONS.refresh} Top-up</span>
        </div>
      </button>`).join('')}
    </div>

    <div class="sticky-cta">
      <div class="sticky-cta-row">
        <div class="cta-price-col">
          <small>Top up</small>
          <strong>${formatPrice(chosen.price)}</strong>
        </div>
        <button type="button" class="btn btn--primary" style="flex:1" data-action="checkout-topup">Continue</button>
      </div>
    </div>
  `;
}

// ============================================================================
// CT-02 · CART
// ============================================================================
// ---- Buka hadiah: amplop + kartu ucapan ----
const revealHost = () => document.getElementById('device-shell');

function openReceivedGift() {
  state.giftSeen = true;
  openGiftReveal({
    host: revealHost(), statusbar, screen: 'received-detail', theme: 'Travel', color: 0,
    from: 'Budi', to: state.user.firstName, message: 'Have an awesome business trip in SG!',
    plan: 'Singapore · 10 GB · 15 days',
    onInstall: () => navigate('install'),
    onThanks: () => {},
  });
}

// Pengirim bisa melihat momen yang akan diterima penerima
function previewGiftReveal() {
  const draft = state.giftDraft || planBase(getPlan());
  const card = giftCardProps();
  openGiftReveal({
    host: revealHost(), statusbar, screen: 'gift-details', preview: true,
    theme: card.theme, color: card.color, to: card.name, message: card.message,
    from: state.user.firstName, plan: `${draft.title} · ${draft.quotaGB} GB · ${draft.days} days`,
  });
}

// ---- Send as a gift: satu alur untuk 1 orang atau lebih ----
const MAX_GIFT_RECIPIENTS = 10;
const LABEL_COLORS = ['#7ee2be', '#7960eb', '#38bdf8', '#f472b6', '#fbbf24', '#fb923c'];
const GIFT_MESSAGES = Object.fromEntries(THEMES.map((t) => [t.name, t.msg]));

const firstName = (r) => (r.name || '').trim().split(' ')[0];
const giftTag = (recipients) => (recipients.length === 1 ? `Gift to ${firstName(recipients[0])}` : `Gift for ${recipients.length}`);
function recipientList(recipients, withLabel = false) {
  const names = recipients.map((r) => (withLabel && r.label && firstName(r) ? `${firstName(r)} (${r.label})` : firstName(r))).filter(Boolean);
  return names.length > 3 ? `${names.slice(0, 3).join(', ')} +${names.length - 3}` : names.join(', ');
}

// Kartu ucapan: satu pesan untuk semua, bisa diganti khusus satu orang
const giftChipText = (r, i) => `${firstName(r) || `Recipient ${i + 1}`}${typeof r.message === 'string' ? ' ✎' : ''}`;
function giftView() {
  const g = state.gift;
  const person = g.recipients[g.previewIndex || 0] || g.recipients[0];
  const custom = typeof person.message === 'string';
  const many = g.recipients.length > 1;
  const message = custom ? person.message : g.message;
  return {
    person,
    custom,
    message,
    fieldLabel: custom ? `Message for ${firstName(person) || 'this person'}` : many ? 'Message for everyone' : 'Your message',
    toggleLabel: custom ? 'Use the same message as everyone' : `Write a different message for ${firstName(person) || 'this person'}`,
  };
}

const giftCardProps = () => {
  const view = giftView();
  return { theme: state.gift.occasion, color: state.gift.cardColor, name: firstName(view.person) || 'Your friend', message: view.message };
};

// Perbarui preview tanpa render ulang supaya kursor di kolom tidak loncat
function refreshGiftPreview() {
  const view = giftView();
  const set = (id, text) => { const el = document.getElementById(id); if (el) el.textContent = text; };
  updateGiftPreview(giftCardProps());
  set('gift-msg-label', view.fieldLabel);
  set('gift-msg-toggle', view.toggleLabel);
  set('gift-msg-count', `${view.message.length}/45`);
  state.gift.recipients.forEach((r, i) => set(`gift-chip-${i}`, giftChipText(r, i)));
}

function planBase(p) {
  return {
    planId: p.id,
    type: 'Travel',
    title: p.regionLabel,
    spec: `${p.quotaLabel} · ${p.days} days${p.network ? ` · ${p.network}` : ''}`,
    flags: p.countries.map((c) => FLAGS[c] || getCountry(c).flag),
    countries: p.countries,
    quotaGB: p.quotaGB,
    days: p.days,
    priceIDR: p.priceIDR,
    oldPriceIDR: p.oldPriceIDR,
  };
}

const lineBase = (i) => ({
  planId: i.planId, type: i.type, title: i.title, spec: i.spec, flags: i.flags, countries: i.countries,
  quotaGB: i.quotaGB, days: i.days, priceIDR: i.priceIDR, oldPriceIDR: i.oldPriceIDR,
});

function openGiftFlow(draft, preset = {}) {
  state.giftDraft = draft;
  Object.assign(state.gift, {
    recipients: (preset.recipients || [{ name: 'Dinda Pratama', email: 'dinda@email.com' }]).map((r, i) => ({ label: '', color: LABEL_COLORS[i % LABEL_COLORS.length], ...r })),
    previewIndex: 0,
    occasion: preset.occasion || 'Travel',
    cardColor: preset.cardColor || 0,
    message: preset.message || GIFT_MESSAGES.Travel,
    scheduleType: preset.scheduleType || 'now',
    scheduleDate: preset.scheduleDate || state.gift.scheduleDate,
    scheduleTime: preset.scheduleTime || state.gift.scheduleTime,
    editLineId: preset.editLineId || null,
  });
  navigate('gift-details');
}

function saveGiftToCart() {
  const g = state.gift;
  const draft = state.giftDraft || planBase(getPlan());
  const recipients = g.recipients.map((r) => ({
    name: r.name.trim(), email: r.email.trim(), label: (r.label || '').trim(), color: r.color,
    ...(r.message?.trim() ? { message: r.message.trim() } : {}),
  }));
  const key = `gift|${draft.planId}|${recipients.map((r) => r.email.toLowerCase()).sort().join(',')}`;
  const line = {
    ...draft,
    whoFor: 'gift',
    key,
    recipients,
    qty: recipients.length,
    tag: giftTag(recipients),
    tagClass: 'badge--lime-soft',
    occasion: g.occasion,
    cardColor: g.cardColor,
    message: g.message,
    scheduleType: g.scheduleType,
    scheduleDate: g.scheduleDate,
    scheduleTime: g.scheduleTime,
    arrives: g.scheduleType === 'later' ? formatGiftArrival(g.scheduleDate, g.scheduleTime) : '',
  };
  const edited = state.cart.find((i) => i.id === g.editLineId);
  if (edited) {
    state.cart = state.cart.filter((i) => i === edited || i.key !== key);
    Object.assign(edited, line);
    return 'Gift updated';
  }
  const same = state.cart.find((i) => i.key === key);
  if (same) {
    Object.assign(same, line, { selected: true });
    return 'Gift updated in cart';
  }
  state.cart.unshift({ id: `c-${Date.now()}`, selected: true, ...line });
  return 'Gift added to cart';
}

// Satu baris riwayat "Sent" per penerima; label ikut sampai ke top up
let giftSeq = 0;
const giftEntries = (i) => (i.recipients || [{ name: i.phone }]).map((r) => ({
  id: `s${++giftSeq}`, to: r.name, label: r.label || '', color: r.color, title: i.title, spec: i.spec,
  countries: i.countries || ['id'], quotaGB: i.quotaGB || 3, days: i.days || 30, scheduled: Boolean(i.arrives),
}));
const DINDA_GIFT = { id: 'dinda', to: 'Dinda Pratama', label: 'College friend', color: '#7ee2be', title: 'Japan · Taiwan', spec: '10 GB · 15 days', countries: ['jp', 'tw'], quotaGB: 10, days: 15 };
const findSentGift = (id) => [...state.sentGifts, DINDA_GIFT].find((g) => g.id === id);

// Cari di tab Sent berdasarkan nama, label, atau paket
function filterSent() {
  const empty = document.getElementById('sent-empty');
  if (!empty) return;
  const q = state.sentQuery.trim().toLowerCase();
  let shown = 0;
  viewport.querySelectorAll('[data-find]').forEach((card) => {
    const match = !q || card.dataset.find.includes(q);
    card.style.display = match ? 'flex' : 'none';
    if (match) shown += 1;
  });
  viewport.querySelectorAll('[data-sent-chip]').forEach((chip) => chip.classList.toggle('is-active', chip.dataset.sentChip.toLowerCase() === q));
  empty.style.display = shown ? 'none' : 'block';
  empty.textContent = `No gift matches “${state.sentQuery.trim()}”. Try a name or a label.`;
}

// ---- Cart: barang yang sama digabung (qty naik), bukan jadi baris baru ----
const cartUnits = (items) => items.reduce((s, i) => s + i.qty, 0);
const plural = (n, word, many = `${word}s`) => `${n} ${n === 1 ? word : many}`;

function addToCart(line) {
  const same = state.cart.find((i) => i.key === line.key);
  if (same) {
    same.qty += line.qty;
    same.selected = true;
    return same;
  }
  const item = { id: `c-${Date.now()}`, selected: true, ...line };
  state.cart.unshift(item);
  return item;
}

// pesan pendek supaya toast tetap satu baris
function toastAddedToCart(item, added) {
  showToast(item.qty > added ? `Added to cart (×${item.qty})` : 'Added to cart', { actionLabel: 'View cart', onAction: () => navigate('cart') });
}

function addPlanToCart() {
  const p = getPlan();
  const base = planBase(p);
  const item = addToCart({ ...base, whoFor: 'me', key: `${base.planId}|me|`, tag: 'For me', tagClass: 'badge--blue', label: '', primary: true, qty: 1 });
  toastAddedToCart(item, 1);
}

function renderCartButton() {
  const n = cartUnits(state.cart);
  return `
    <button type="button" class="icon-btn" style="position:relative" aria-label="Cart, ${plural(n, 'item')}" data-action="go" data-target="cart">
      ${ICONS.bag}
      ${n ? `<span class="icon-badge">${n}</span>` : ''}
    </button>`;
}

// Checkout dari cart: rincian per barang, bukan cuma "7 selected items"
function renderOrderLines() {
  const items = state.cart.filter((i) => i.selected);
  return `
    <div class="card" style="display:flex;flex-direction:column;gap:10px">
      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
        <strong style="font-size:15px;font-weight:800">Order summary · ${plural(cartUnits(items), 'item')}</strong>
        <button type="button" class="link-btn" data-action="back">Edit</button>
      </div>
      ${items.map((i) => `
        <div style="display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--surface-border);padding-top:10px">
          <div style="min-width:0">
            <strong style="display:block;font-size:14px;font-weight:800">${escapeHtml(i.title)}${i.qty > 1 ? ` ×${i.qty}` : ''}</strong>
            <small style="display:block;font-size:12.5px;color:var(--text-secondary)">${escapeHtml(i.spec)} · ${escapeHtml([i.tag, i.recipients ? (i.qty > 1 ? recipientList(i.recipients, true) : i.recipients[0].label) : '', i.label].filter(Boolean).join(' · '))}</small>
          </div>
          <strong style="font-size:14px;white-space:nowrap">${formatPrice(i.priceIDR * i.qty)}</strong>
        </div>`).join('')}
    </div>`;
}

// Setelah bayar: eSIM "For me" benar-benar masuk My eSIM, hadiah masuk tab Sent
function fulfilCartOrder(lines, receipt) {
  const created = [];
  lines.filter((i) => i.type === 'Travel' && i.whoFor === 'me').forEach((line) => {
    for (let n = 0; n < line.qty; n += 1) {
      const base = line.label || line.title;
      created.push({
        primary: Boolean(line.primary) && n === 0,
        esim: {
          id: `esim-${Date.now()}-${created.length}`,
          name: `${line.title} eSIM`,
          label: n ? `${base} ${n + 1}` : base,
          labelBg: '#c9f3e4',
          countries: line.countries,
          primary: false,
          status: 'Active',
          quotaTotalGB: line.quotaGB,
          quotaLeftGB: line.quotaGB,
          usedTodayMB: 0,
          daysTotal: line.days,
          daysLeft: line.days,
          until: demoUntil(line.days),
          iccid: '8981 0020 2721 8840 019',
          category: 'for-me',
          receipt: receipt && { ...receipt, total: line.priceIDR, partOfOrder: true },
          lastPlan: { gb: line.quotaGB, days: line.days, price: line.priceIDR },
        },
      });
    }
  });
  const primary = created.find((c) => c.primary);
  if (primary) {
    state.esims.forEach((x) => { x.primary = false; });
    primary.esim.primary = true;
  }
  state.esims.unshift(...created.map((c) => c.esim));
  if (created.length) state.activeEsimId = (primary || created[0]).esim.id;
  state.sentGifts.unshift(...lines.filter((i) => i.whoFor === 'gift').flatMap(giftEntries));
  return created.length;
}

function renderCartSuccess(order) {
  const lines = order.lines;
  const mine = lines.filter((i) => i.type === 'Travel' && i.whoFor === 'me');
  const gifts = lines.filter((i) => i.whoFor === 'gift');
  const cards = lines.filter((i) => i.type === 'Netra Card');
  const giftCount = cartUnits(gifts);
  const parts = [
    mine.length ? plural(cartUnits(mine), 'eSIM') : '',
    giftCount ? plural(giftCount, 'gift') : '',
    cards.length ? `${cartUnits(cards)} Netra Card` : '',
  ].filter(Boolean);
  const giftNote = (i) => {
    if (!i.recipients) return `Sent to ${i.phone}`;
    const emails = i.recipients.map((r) => r.email).join(', ');
    return i.arrives ? `Sends ${i.arrives} WIB · ${emails}` : `Sent to ${emails}`;
  };
  const section = (title, rows, note) => (rows.length ? `
    <div class="card" style="display:flex;flex-direction:column;gap:10px">
      <strong style="font-size:15px;font-weight:800">${title}</strong>
      ${rows.map((i) => `
        <div style="border-top:1px solid var(--surface-border);padding-top:10px">
          <strong style="display:block;font-size:14px;font-weight:800">${escapeHtml(i.title)}${i.qty > 1 ? ` ×${i.qty}` : ''}</strong>
          <small style="display:block;font-size:12.5px;color:var(--text-secondary)">${escapeHtml(note(i))}</small>
        </div>`).join('')}
    </div>` : '');

  return `
    <div class="success-hero">
      <div class="success-circle">${ICONS.checkLg}</div>
      <h1>Payment received</h1>
      <p>${parts.join(' · ')}</p>
    </div>

    <div class="screen-body" style="padding-top:14px">
      ${mine.length ? `
        <button type="button" class="btn btn--primary btn--full" data-action="go" data-target="install">Install eSIM</button>
        <p style="text-align:center;font-size:13px;color:var(--text-secondary);margin-top:-6px">About 1 minute · use Wi-Fi</p>
        <button type="button" class="btn btn--secondary btn--full" data-tab-jump="my-esim">Go to My eSIM</button>
      ` : cards.length && !gifts.length ? `
        <button type="button" class="btn btn--primary btn--full" data-action="track-nc-order">Track order</button>
      ` : `
        <button type="button" class="btn btn--primary btn--full" data-tab-jump="my-esim">Go to My eSIM</button>
      `}
      ${section('Your eSIMs', mine, (i) => `${i.spec}${i.label ? ` · ${i.label}` : ''} · Ready to install`)}
      ${section('Gifts', gifts, (i) => `${i.spec} · ${giftNote(i)}`)}
      ${section('Shipping', cards, () => `JNE Regular · arrives in 2–3 days${order.shipping ? ` · to ${order.shipping.name}, ${order.shipping.city}` : ''}`)}
      <p style="text-align:center;font-size:13px;color:var(--text-secondary)">Order ${order.id} · ${formatPrice(order.total)}</p>
      <button type="button" class="link-btn" style="justify-content:center;padding:10px" data-action="jump-home">Back to home</button>
    </div>
  `;
}

function renderCart() {
  const categories = ['All', 'Travel', 'Indonesia', 'Netra Card'];
  const visible = state.cart.filter((i) => state.cartCategory === 'All' || i.type === state.cartCategory);
  const selectedItems = state.cart.filter((i) => i.selected);
  const totalIDR = selectedItems.reduce((s, i) => s + i.priceIDR * i.qty, 0);
  const savedIDR = selectedItems.reduce((s, i) => s + ((i.oldPriceIDR ? i.oldPriceIDR - i.priceIDR : 0) * i.qty), 0);
  const allSelected = state.cart.length > 0 && selectedItems.length === state.cart.length;

  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Cart</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body screen-body--with-cta">
      <div class="filter-strip">
        ${categories.map((cat) => {
          const count = cartUnits(cat === 'All' ? state.cart : state.cart.filter((i) => i.type === cat));
          return `<button type="button" class="filter-pill ${state.cartCategory === cat ? 'is-active' : ''}" data-action="set-cart-cat" data-cat="${cat}">${cat} · ${count}</button>`;
        }).join('')}
      </div>

      ${state.cart.length === 0 ? `
        <div class="card" style="text-align:center;padding:38px 20px;display:flex;flex-direction:column;align-items:center;gap:12px">
          <span style="width:56px;height:56px;border-radius:18px;background:var(--brand-primary-soft);color:var(--brand-primary-strong);display:grid;place-items:center">${ICONS.bag}</span>
          <h3 style="font-size:18px;font-weight:800">Your cart is empty</h3>
          <p style="font-size:14px;color:var(--text-secondary)">Explore 190+ destinations or build a TripMix bundle.</p>
          <button type="button" class="btn btn--primary btn--sm" data-action="go" data-target="plans">Browse plans</button>
        </div>
      ` : `
        <div style="display:flex;align-items:center;justify-content:space-between">
          <label style="display:flex;align-items:center;gap:10px;font-size:14px;font-weight:700;cursor:pointer">
            <input type="checkbox" class="custom-check" data-action="cart-select-all" ${allSelected ? 'checked' : ''}>
            ${cartUnits(selectedItems)} of ${plural(cartUnits(state.cart), 'item')} selected
          </label>
          ${selectedItems.length ? `<button type="button" style="font-size:13.5px;font-weight:700;color:var(--status-danger)" data-action="cart-remove-selected" class="cart-text-btn">Remove selected</button>` : ''}
        </div>

        ${visible.map((item) => `
          <div class="card" style="display:flex;gap:12px;align-items:flex-start">
            <label class="check-hit"><input type="checkbox" class="custom-check" data-action="cart-toggle" data-id="${item.id}" ${item.selected ? 'checked' : ''} style="margin-top:2px" aria-label="Select ${escapeHtml(item.title)}"></label>
            <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:8px">
              <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                <div style="display:flex;align-items:center;gap:7px;min-width:0">
                  ${item.flags ? `<span class="flag-stack">${item.flags.map((f) => `<img src="${f}" alt="">`).join('')}</span>` : item.logo ? `<img src="${item.logo}" alt="" width="22" height="22">` : `<span class="badge badge--blue">N</span>`}
                  <span style="font-size:13.5px;color:var(--text-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${escapeHtml(item.title)}</span>
                </div>
                <span class="badge ${item.tagClass}">${escapeHtml(item.tag)}</span>
              </div>

              <div style="display:flex;align-items:baseline;justify-content:space-between;gap:8px">
                <strong style="font-size:15.5px;font-weight:800">${escapeHtml(item.spec)}</strong>
                <div style="text-align:right">
                  ${item.oldPriceIDR ? `<small style="text-decoration:line-through;color:var(--text-tertiary);margin-right:4px">${formatPrice(item.oldPriceIDR)}</small>` : ''}
                  <strong style="font-size:15.5px;font-weight:800;color:${item.oldPriceIDR ? 'var(--status-success)' : 'var(--text-ink)'}">${formatPrice(item.priceIDR * item.qty)}</strong>
                </div>
              </div>

              ${item.recipients && item.qty > 1 ? `<div style="display:flex;gap:4px;flex-wrap:wrap">${item.recipients.map((r, i) => `<span title="${escapeHtml(r.name)}" style="width:24px;height:24px;border-radius:12px;background:${r.color || LABEL_COLORS[i % LABEL_COLORS.length]};color:#1b0067;font-size:11px;font-weight:800;display:grid;place-items:center">${escapeHtml(r.name.charAt(0).toUpperCase())}</span>`).join('')}</div>` : ''}
              ${item.phone ? `<small style="font-size:12.5px;color:var(--text-secondary)">Number: <strong>${item.phone}</strong></small>` : ''}
              ${item.label || item.recipients || item.qty > 1 ? `<small style="font-size:12.5px;color:var(--text-secondary)">${[
                item.label ? `Name: ${escapeHtml(item.label)}` : '',
                item.recipients ? `To ${escapeHtml(recipientList(item.recipients, true))}` : '',
                item.qty > 1 ? `${formatPrice(item.priceIDR)} each` : '',
              ].filter(Boolean).join(' · ')}</small>` : ''}

              <div style="display:flex;align-items:center;justify-content:space-between">
                <button type="button" class="link-btn" style="font-size:13px" data-action="cart-remove-one" data-id="${item.id}">${ICONS.trash} Remove</button>
                ${item.whoFor === 'gift' ? (item.recipients ? `<button type="button" class="link-btn" style="font-size:13px" data-action="cart-edit-gift" data-id="${item.id}">Edit recipients</button>` : '') : `
                <div class="stepper">
                  <button type="button" aria-label="Decrease quantity" data-action="cart-qty" data-id="${item.id}" data-delta="-1">−</button>
                  <span>${item.qty}</span>
                  <button type="button" class="is-plus" aria-label="Increase quantity" data-action="cart-qty" data-id="${item.id}" data-delta="1">+</button>
                </div>`}
              </div>
            </div>
          </div>
        `).join('')}

        <button type="button" class="link-btn" style="justify-content:center;padding:6px" data-action="go" data-target="plans">${ICONS.search} Keep shopping</button>
      `}
    </div>

    ${state.cart.length > 0 ? `
      <div class="sticky-cta">
        <div class="sticky-cta-row">
          <div class="cta-price-col">
            <small>Total · ${plural(cartUnits(selectedItems), 'item')}</small>
            <strong>${formatPrice(totalIDR)}</strong>
            ${savedIDR > 0 ? `<span class="save-note">You save ${formatPrice(savedIDR)}</span>` : ''}
          </div>
          <button type="button" class="btn btn--primary" style="flex:1" ${selectedItems.length ? '' : 'disabled'} data-action="checkout-cart">
            Checkout (${cartUnits(selectedItems)})
          </button>
        </div>
      </div>
    ` : ''}
  `;
}

// ============================================================================
// NC-02 · NETRA CARD + AD-01 · 3 OF 5 PROFILES (1:1 FIGMA!)
// ============================================================================
function renderNetraCard() {
  const totalPrice = 350000 * state.ncQty + (state.ncBundleAdded ? 35000 : 0);
  const activeProfile = state.ncProfiles.find((p) => p.active) || state.ncProfiles[0];
  const pausedProfiles = state.ncProfiles.filter((p) => !p.active);

  return `
    <div class="nav-bar" style="padding-bottom:6px">
      <h1 style="font-size:24px;font-weight:900">Netra Card</h1>
      <div class="segmented-tabs" style="width:186px" role="tablist">
        <button type="button" class="seg-tab" role="tab" aria-selected="${state.ncView === 'shop'}" data-action="set-nc-view" data-view="shop">Buy card</button>
        <button type="button" class="seg-tab" role="tab" aria-selected="${state.ncView === 'manage'}" data-action="set-nc-view" data-view="manage">eSIM Profiles${state.signedIn ? ' (3/5)' : ''}</button>
      </div>
    </div>

    ${state.ncView === 'shop' ? `
      <div class="screen-body" style="padding-bottom:136px">
        <div class="nc-hero-wrap">
          <span class="nc-tag">Physical SIM adapter</span>
          <img src="../assets/netra-card-hero.png" alt="NETRA Physical eSIM Adapter Card">
        </div>

        <div>
          <h2 style="font-size:26px;font-weight:900;margin-bottom:2px">Netra Card</h2>
          <p style="font-size:14.5px;color:var(--text-secondary);margin-bottom:10px">Use eSIMs on phones without eSIM support</p>
          <div style="display:flex;align-items:center;gap:10px">
            <strong style="font-size:24px;font-weight:900">${formatPrice(350000)}</strong>
            <span style="text-decoration:line-through;color:var(--text-tertiary);font-size:14px">${formatPrice(390000)}</span>
            <span class="badge badge--lime">Save 10%</span>
          </div>
        </div>

        <button type="button" style="background:var(--status-warn-soft);border-radius:18px;padding:14px;display:flex;align-items:flex-start;gap:12px;text-align:left;width:100%" data-action="open-sheet" data-sheet="android-only">
          <span style="width:38px;height:38px;border-radius:19px;background:#b45309;color:#fff;display:grid;place-items:center;flex-shrink:0">${ICONS.phone}</span>
          <div>
            <strong style="display:block;font-size:14.5px;font-weight:800;color:var(--text-ink)">Android phones only</strong>
            <small style="display:block;font-size:13px;color:var(--text-secondary);margin:2px 0 4px">Works in Android phones, tablets, modems and MiFi with a SIM slot.</small>
            <span class="link-btn" style="font-size:13px">Check my device</span>
          </div>
        </button>

        <h2 style="font-size:17px;font-weight:800">Why Netra Card</h2>
        <div class="feature-grid">
          <div class="feature-cell"><span class="f-icon">${ICONS.sim}</span><strong>eSIM on any SIM phone</strong><small>No new phone needed</small></div>
          <div class="feature-cell"><span class="f-icon">${ICONS.layers}</span><strong>Up to 5 eSIM profiles</strong><small>Travel and local plans</small></div>
          <div class="feature-cell"><span class="f-icon">${ICONS.wifi}</span><strong>Switch offline</strong><small>Internet only to download</small></div>
        </div>

        <div style="background:var(--brand-lime-soft);border:1.5px solid ${state.ncBundleAdded ? 'var(--status-success)' : 'rgba(14,138,69,.2)'};border-radius:18px;padding:14px;display:flex;align-items:center;gap:12px">
          <div class="carrier-logo-box"><img src="../assets/logo-telkomsel.png" alt="Telkomsel"></div>
          <div style="flex:1;min-width:0">
            <strong style="display:block;font-size:14.5px;font-weight:800">Add an eSIM to load on it</strong>
            <small style="font-size:12.5px;color:var(--text-secondary)">Telkomsel 3 GB · 30 days · ${formatPrice(35000)}</small>
          </div>
          <button type="button" class="btn btn--xs ${state.ncBundleAdded ? 'btn--primary' : 'btn--secondary'}" data-action="toggle-nc-bundle">
            ${state.ncBundleAdded ? `${ICONS.check} Added` : '+ Add'}
          </button>
        </div>

        <div class="card" style="display:flex;flex-direction:column;gap:14px">
          <div style="display:flex;align-items:center;justify-content:space-between">
            <div><strong style="font-size:15px">Quantity</strong><small style="display:block;color:var(--text-secondary)">Subtotal ${formatPrice(totalPrice)}</small></div>
            <div class="stepper">
              <button type="button" data-action="nc-qty" data-delta="-1">−</button>
              <span>${state.ncQty}</span>
              <button type="button" class="is-plus" data-action="nc-qty" data-delta="1">+</button>
            </div>
          </div>
          <div class="active-esim-actions">
            <button type="button" class="btn btn--secondary btn--sm" data-action="nc-add-cart">Add to cart</button>
            <button type="button" class="btn btn--primary btn--sm" data-action="nc-buy-now">Buy now</button>
          </div>
        </div>

        <h2 style="font-size:17px;font-weight:800">Questions</h2>
        <section class="accordion-group" aria-label="Netra Card frequently asked questions">
          ${NETRA_CARD_FAQS.map((f, idx) => `
            <details class="accordion-item" ${idx === 0 ? 'open' : ''}>
              <summary>${escapeHtml(f.q)}</summary>
              <div class="accordion-body">${escapeHtml(f.a)}</div>
            </details>
          `).join('')}
        </section>
      </div>
    ` : !state.signedIn ? `
      <div class="screen-body">${signInCard('Sign in to manage profiles', 'The eSIM profiles on your Netra Card are saved to your account.')}</div>
    ` : `
      <!-- Exact Figma AD-01 · 3 of 5 profiles -->
      <div class="screen-body" style="padding-bottom:136px">
        <div class="plan-hero-card" style="gap:16px">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px">
            <div>
              <strong style="display:block;font-size:21px;font-weight:900">Netra Card</strong>
              <small style="font-size:13.5px;opacity:.9">${state.ncProfiles.length} of 5 profiles used</small>
            </div>
            <span class="badge badge--lime">${ICONS.check} In this phone · SIM 2</span>
          </div>
          <div class="slot-bars" aria-label="3 of 5 slots used">
            ${[0, 1, 2, 3, 4].map((i) => `<span class="${i === 0 ? 'is-active' : i < state.ncProfiles.length ? 'is-filled' : ''}"></span>`).join('')}
          </div>
        </div>

        <div class="overline">ACTIVE NOW</div>
        <div class="card" style="display:flex;flex-direction:column;gap:12px">
          <div style="display:flex;align-items:center;gap:12px">
            ${activeProfile.flag
              ? `<img src="${activeProfile.flag}" alt="" width="38" height="38" style="border-radius:50%;box-shadow:0 2px 6px rgba(27, 0, 103,.12)">`
              : `<span style="width:38px;height:38px;border-radius:19px;background:${activeProfile.badgeBg};color:#fff;font-weight:900;display:grid;place-items:center">${activeProfile.badgeLetter}</span>`}
            <div style="flex:1;min-width:0">
              <strong style="display:block;font-size:16px;font-weight:800">${escapeHtml(activeProfile.name)}</strong>
              <small style="font-size:13px;color:var(--text-secondary)">${escapeHtml(activeProfile.sub)}</small>
            </div>
            <span class="badge badge--success">Active</span>
          </div>
          <div class="usage-bar"><i style="width:${activeProfile.pct}%"></i></div>
          <div style="display:flex;justify-content:space-between;font-size:13.5px">
            <strong>${activeProfile.quotaLeft}</strong>
            <span style="color:var(--text-secondary)">${activeProfile.until}</span>
          </div>
        </div>

        <div class="overline">PAUSED ON THIS CARD · ${pausedProfiles.length}</div>
        ${pausedProfiles.map((pr) => `
          <div class="card" style="display:flex;align-items:center;gap:12px">
            ${pr.flag
              ? `<img src="${pr.flag}" alt="" width="38" height="38" style="border-radius:50%;box-shadow:0 2px 6px rgba(27, 0, 103,.12)">`
              : `<span style="width:38px;height:38px;border-radius:19px;background:${pr.badgeBg};color:#fff;font-weight:900;display:grid;place-items:center">${pr.badgeLetter}</span>`}
            <div style="flex:1;min-width:0">
              <strong style="display:block;font-size:15.5px;font-weight:800">${escapeHtml(pr.name)}</strong>
              <small style="font-size:13px;color:var(--text-secondary)">${escapeHtml(pr.sub)}</small>
            </div>
            <button type="button" class="btn btn--secondary btn--xs" style="border-radius:999px;border-color:var(--brand-primary)" data-action="switch-nc-profile" data-id="${pr.id}">
              ${state.ncSwitchingId === pr.id ? 'Switching…' : `${ICONS.switchArrows} Switch`}
            </button>
          </div>
        `).join('')}

        <button type="button" class="dashed-add-btn" data-action="go" data-target="plans">
          ${ICONS.plus} Add eSIM · ${5 - state.ncProfiles.length} slots free
        </button>

        <div style="background:var(--brand-primary-soft);border-radius:16px;padding:13px 14px;display:flex;gap:10px;font-size:13px;line-height:1.45;color:var(--text-ink)">
          <span style="color:var(--brand-primary-strong);flex-shrink:0;margin-top:2px">${ICONS.info}</span>
          <span>One profile works at a time. Switching takes about 30 seconds, and paused profiles keep their data and days.</span>
        </div>
      </div>
    `}
  `;
}

// ============================================================================
// PROMO CODE & VOUCHER REDEMPTION (Live NETRA Feature Redesigned for NETRA V2)
// ============================================================================
function renderPromoCode() {
  const pr = state.promo;
  const list = pr.tab === 'available'
    ? (pr.showAll ? VOUCHERS : VOUCHERS.slice(0, 2))
    : pr.claimed;

  const hasBack = state.stack.length > 1;
  return `
    ${hasBack ? `
      <div class="nav-bar">
        <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
        <div class="nav-title">Promo Code</div>
        <div class="nav-spacer"></div>
      </div>
    ` : `
      <div class="nav-bar" style="padding-bottom:6px">
        <h1 style="font-size:28px;font-weight:900;letter-spacing:-0.02em">Promo Code</h1>
        <div class="nav-spacer"></div>
      </div>
    `}

    <div class="screen-body" style="padding-top:8px">
      <div>
        <h2 style="font-size:21px;font-weight:900;color:var(--text-ink);letter-spacing:-0.01em">Have a Promo Code?</h2>
        <p style="font-size:13.5px;color:var(--text-secondary);margin-top:2px">Enter your code manually from your printed voucher.</p>
      </div>

      <form id="promo-redeem-form" class="promo-redeem-card" novalidate>
        <div class="promo-input-row">
          <input
            id="promo-code-input"
            type="text"
            class="${pr.status === 'error' ? 'is-error' : ''}"
            placeholder="Enter promo code"
            value="${escapeHtml(pr.input)}"
            autocomplete="off"
          >
          <button
            type="submit"
            class="btn ${pr.status === 'applied' ? 'promo-apply-btn is-applied' : 'btn--primary promo-apply-btn'}"
            ${pr.status === 'applied' ? 'disabled' : ''}
          >
            ${pr.status === 'applied' ? 'Applied' : 'Apply'}
          </button>
        </div>

        ${pr.status === 'error' ? `
          <div class="promo-error-text">${escapeHtml(pr.errorMsg || 'Invalid promo code. Please check and try again.')}</div>
        ` : ''}

        <small style="font-size:12px;color:var(--text-tertiary)">Find promo codes on our brochures, flyers, and partner materials.</small>
      </form>

      <div class="section-head" style="margin-top:4px">
        <h2>Available Vouchers</h2>
        ${pr.tab === 'available' && VOUCHERS.length > 2 ? `
          <button type="button" class="link-btn" style="font-size:13px" data-action="promo-toggle-all">${pr.showAll ? 'Show less' : 'See All'}</button>
        ` : ''}
      </div>

      <div class="filter-strip">
        <button type="button" class="filter-pill ${pr.tab === 'available' ? 'is-active' : ''}" data-action="promo-set-tab" data-val="available">
          Available (${VOUCHERS.length})
        </button>
        <button type="button" class="filter-pill ${pr.tab === 'claimed' ? 'is-active' : ''}" data-action="promo-set-tab" data-val="claimed">
          Claimed (${pr.claimed.length})
        </button>
      </div>

      <div style="display:flex;flex-direction:column;gap:10px">
        ${list.map((v) => (pr.tab === 'available'
          ? renderVoucherTicket(v, 'copy')
          : renderVoucherTicket(v, 'claimed', { isFreeEsim: v.isFreeEsim, id: v.id }))).join('')}
      </div>
    </div>
  `;
}

// ============================================================================
// PF-01 · PROFILE, TX-01 · TRANSACTIONS, NT-02 · NOTIFICATIONS, 35/36 · HOW IT WORKS
// ============================================================================
function renderProfile() {
  return `
    <div class="nav-bar" style="padding-bottom:6px">
      <h1 style="font-size:28px;font-weight:900">Profile</h1>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body">
      ${state.signedIn ? `
        <div class="card" style="display:flex;align-items:center;gap:14px">
          <span class="avatar-circle avatar-circle--lg">${state.user.initial}</span>
          <div style="flex:1;min-width:0">
            <strong style="display:block;font-size:17px;font-weight:800">${escapeHtml(state.user.name)}</strong>
            <small style="font-size:13.5px;color:var(--text-secondary)">${escapeHtml(state.user.email)}</small>
          </div>
          <button type="button" class="btn btn--soft btn--xs" data-action="open-sheet" data-sheet="edit-profile">${ICONS.edit} Edit</button>
        </div>

        <div class="stats-grid">
          <div class="stat-card"><strong>${state.esims.length}</strong><small>eSIMs bought</small></div>
          <div class="stat-card"><strong>7</strong><small>countries</small></div>
          <div class="stat-card"><strong>IDR 54K</strong><small>saved</small></div>
        </div>
      ` : `
        <div class="card" style="text-align:center;display:flex;flex-direction:column;gap:12px">
          <strong style="font-size:18px;font-weight:800">Sign in to sync your eSIMs</strong>
          <p style="font-size:13.5px;color:var(--text-secondary)">Access purchased eSIMs, invoices, and vouchers across devices.</p>
          <button type="button" class="btn btn--primary btn--sm btn--full" data-action="open-sheet" data-sheet="login">Log in or sign up</button>
        </div>
      `}

      <div class="overline">MY ACCOUNT</div>
      <div class="list-card">
        <button type="button" class="list-row" data-tab-jump="my-esim">
          <span class="row-icon">${ICONS.sim}</span><span class="row-text"><strong>My eSIMs</strong></span>
          <span class="row-val">${state.signedIn ? `${state.esims.filter((e) => e.status === 'Active').length} active` : ''}</span><span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
        </button>
        <button type="button" class="list-row" data-action="go" data-target="transactions">
          <span class="row-icon">${ICONS.receipt}</span><span class="row-text"><strong>Transactions &amp; invoices</strong></span>
          <span class="row-val">${state.signedIn ? state.transactions.length : ''}</span><span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
        </button>
        <button type="button" class="list-row" data-action="go" data-target="promo">
          <span class="row-icon">${ICONS.tag}</span><span class="row-text"><strong>Promo Code &amp; Vouchers</strong></span>
          <span class="badge badge--lime">${VOUCHERS.length} available</span><span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
        </button>
      </div>

      <div class="overline">PREFERENCES</div>
      <div class="list-card">
        <button type="button" class="list-row" data-action="toggle-lang">
          <span class="row-icon">${ICONS.globe}</span><span class="row-text"><strong>Language</strong></span>
          <span class="row-val">${state.language}</span><span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
        </button>
        <button type="button" class="list-row" data-action="open-sheet" data-sheet="currency">
          <span class="row-icon">${ICONS.wallet}</span><span class="row-text"><strong>Currency</strong></span>
          <span class="row-val">${state.currency}</span><span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
        </button>
        <button type="button" class="list-row" data-action="open-sheet" data-sheet="theme">
          <span class="row-icon">${ICONS.sparkles}</span><span class="row-text"><strong>Theme</strong></span>
          <span class="row-val" data-theme-label>${THEME_LABELS[currentTheme()]}</span><span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
        </button>
        <button type="button" class="list-row" data-action="open-sheet" data-sheet="data-alert">
          <span class="row-icon">${ICONS.bell}</span><span class="row-text"><strong>Notifications</strong></span>
          <span class="row-val">${state.dataAlert.on ? `Data low at ${state.dataAlert.pct}%` : 'Data alerts off'}</span><span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
        </button>
        <div class="list-row">
          <span class="row-icon">${ICONS.shield}</span>
          <span class="row-text"><strong>Biometric lock</strong><small>Confirm payments and open NETRA</small></span>
          <input type="checkbox" class="toggle-switch" aria-label="Biometric lock" data-action="toggle-biometric" ${state.biometricLock ? 'checked' : ''}>
        </div>
      </div>

      <div class="overline">HELP</div>
      <div class="list-card">
        <button type="button" class="list-row" data-action="go" data-target="how-it-works">
          <span class="row-icon">${ICONS.help}</span><span class="row-text"><strong>How NETRA works &amp; FAQs</strong><small>Travel data in 4 steps</small></span>
          <span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
        </button>
        <button type="button" class="list-row" data-action="go" data-target="phone-check">
          <span class="row-icon">${ICONS.phone}</span><span class="row-text"><strong>Does my phone support eSIM?</strong></span>
          <span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
        </button>
      </div>

      ${state.signedIn ? `
        <button type="button" class="card" style="display:flex;align-items:center;gap:12px;color:var(--status-danger);font-weight:800;font-size:15px" data-action="toggle-auth">
          <span style="width:38px;height:38px;border-radius:12px;background:var(--status-danger-soft);display:grid;place-items:center">${ICONS.logout}</span>
          Log out
        </button>
      ` : ''}

      <p style="text-align:center;font-size:12px;color:var(--text-tertiary);padding:6px 0">NETRA 3.0.0 (241) · Narindo Solusi Telekomunikasi</p>
    </div>
  `;
}

// TX-01 · TRANSACTIONS (1:1 FIGMA!)
function renderTransactions() {
  const filters = ['All', 'Paid', 'Waiting', 'Failed', 'Refunded'];
  const q = state.txSearch.trim().toLowerCase();
  const list = state.transactions.filter((tx) => {
    if (state.txFilter !== 'All' && tx.status !== state.txFilter) return false;
    if (q && !tx.title.toLowerCase().includes(q) && !tx.id.toLowerCase().includes(q)) return false;
    return true;
  });
  const months = [...new Set(list.map((t) => t.month || 'DECEMBER 2026'))];

  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Transactions</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body">
      <div style="position:relative">
        <input id="tx-search" class="input-box" style="padding-left:44px" placeholder="Search by plan or order ID" value="${escapeHtml(state.txSearch)}">
        <span style="position:absolute;left:15px;top:50%;transform:translateY(-50%);color:var(--text-tertiary);display:grid;pointer-events:none">${ICONS.search}</span>
      </div>

      <div class="filter-strip">
        ${filters.map((f) => `
          <button type="button" class="filter-pill ${state.txFilter === f ? 'is-active' : ''}" data-action="set-tx-filter" data-val="${f}">
            ${state.txFilter === f ? `<span style="color:var(--brand-lime);display:grid">${ICONS.check}</span>` : ''} ${f}
          </button>
        `).join('')}
      </div>

      ${months.map((m) => `
        <div class="overline">${m}</div>
        <div class="list-card">
          ${list.filter((t) => (t.month || 'DECEMBER 2026') === m).map((tx) => `
            <button type="button" class="list-row" data-action="open-invoice" data-tx-id="${tx.id}">
              <span class="row-icon" style="border-radius:19px">${ICONS[tx.icon || 'sim']}</span>
              <span class="row-text">
                <strong>${escapeHtml(tx.title)}</strong>
                <small>${tx.date}</small>
              </span>
              <div style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:4px">
                <strong style="font-size:15px;color:${tx.status === 'Failed' ? 'var(--text-tertiary)' : 'var(--text-ink)'}">${formatPrice(tx.amountIDR)}</strong>
                <span class="badge ${tx.statusClass}" style="padding:2px 8px;font-size:11.5px">${tx.status}</span>
              </div>
            </button>
          `).join('')}
        </div>
      `).join('')}

      <p style="font-size:12.5px;color:var(--text-tertiary)">Showing the last 12 months. Older invoices: ask support.</p>
    </div>
  `;
}

// NT-02 · NOTIFICATIONS (1:1 FIGMA!)
function renderNotifications() {
  const cats = ['All', 'My eSIM', 'Orders', 'Offers'];
  const list = state.notifications.filter((n) => state.notifFilter === 'All' || n.category === state.notifFilter);
  const groups = ['TODAY', 'YESTERDAY', 'EARLIER'].filter((g) => list.some((n) => n.group === g));

  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Notifications</div>
      <button type="button" class="icon-btn" aria-label="Notification settings" data-action="open-notif-settings">${ICONS.settings}</button>
    </div>

    <div class="screen-body">
      <div class="filter-strip">
        ${cats.map((c) => `
          <button type="button" class="filter-pill ${state.notifFilter === c ? 'is-active' : ''}" data-action="set-notif-filter" data-val="${c}">
            ${state.notifFilter === c ? `<span style="color:var(--brand-lime);display:grid">${ICONS.check}</span>` : ''} ${c}
          </button>
        `).join('')}
      </div>

      ${groups.map((grp, gi) => `
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="overline">${grp}</span>
          ${gi === 0 ? `<button type="button" class="link-btn" style="font-size:13px" data-action="mark-all-read">Mark all as read</button>` : ''}
        </div>
        ${list.filter((n) => n.group === grp).map((n) => `
          <div class="card" style="display:flex;gap:12px;align-items:flex-start;${!n.unread ? 'background:transparent;border:none;padding:8px 4px' : ''}">
            <span style="width:40px;height:40px;border-radius:20px;background:${n.iconBg};color:${n.iconColor};display:grid;place-items:center;flex-shrink:0">${ICONS[n.icon || 'bell']}</span>
            <div style="flex:1;min-width:0;display:flex;flex-direction:column;gap:4px">
              <div style="display:flex;justify-content:space-between;align-items:center;gap:6px">
                <strong style="font-size:15px;font-weight:800">${escapeHtml(n.title)}</strong>
                <span style="display:inline-flex;align-items:center;gap:5px;font-size:12px;color:var(--text-tertiary);white-space:nowrap">
                  ${n.time}
                  ${n.unread ? `<i style="width:8px;height:8px;border-radius:50%;background:var(--brand-primary);display:inline-block"></i>` : ''}
                </span>
              </div>
              <p style="font-size:13.5px;color:var(--text-secondary);line-height:1.4">${escapeHtml(n.body)}</p>
              ${n.cta ? `
                <div style="margin-top:4px">
                  <button type="button" class="btn btn--xs ${n.ctaPrimary ? 'btn--primary' : 'btn--soft'}" style="border-radius:999px;padding:0 16px" data-action="open-notif" data-id="${n.id}">${n.cta}</button>
                </div>
              ` : ''}
            </div>
          </div>
        `).join('')}
      `).join('')}
    </div>
  `;
}

// 35 · HOW IT WORKS (1:1 FIGMA!)
function renderHowItWorks() {
  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">How it works</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body screen-body--with-cta">
      <div>
        <h1 style="font-size:28px;font-weight:900;letter-spacing:-0.02em;margin-bottom:6px">Travel data in 4 steps</h1>
        <p style="font-size:14.5px;color:var(--text-secondary);line-height:1.45">Buy before you fly. Your days only start when the eSIM first connects at your destination.</p>
      </div>

      <div class="steps-card">
        <div class="step-row"><span class="step-num">1</span><div><h4>Pick a place</h4><p>Search a country or region, then choose the plan that fits your trip.</p></div></div>
        <div class="step-row"><span class="step-num">2</span><div><h4>Pay in IDR</h4><p>Prices are in Rupiah. Pay with QRIS, virtual account, card or e-wallet.</p></div></div>
        <div class="step-row"><span class="step-num">3</span><div><h4>Install before you fly</h4><p>Takes about a minute on Wi-Fi. Install in the app, or scan the QR we email you.</p></div></div>
        <div class="step-row"><span class="step-num">4</span><div><h4>Land and switch on</h4><p>Turn on Data Roaming for this eSIM when you arrive. That is when your days start.</p></div></div>
      </div>

      <h2 style="font-size:17px;font-weight:800">Before you buy</h2>
      <button type="button" class="card card--interactive" style="display:flex;align-items:center;gap:12px;text-align:left" data-action="go" data-target="phone-check">
        <span style="width:42px;height:42px;border-radius:21px;background:var(--brand-primary-soft);color:var(--brand-primary-strong);display:grid;place-items:center;flex-shrink:0">${ICONS.phone}</span>
        <span style="flex:1"><strong style="display:block;font-size:15.5px">Check your phone first</strong><small style="font-size:13px;color:var(--text-secondary)">See if your phone supports eSIM before you pay.</small></span>
        <span style="color:var(--text-tertiary)">${ICONS.chevronRight}</span>
      </button>

      <h2 style="font-size:17px;font-weight:800">Good to know</h2>
      <section class="accordion-group" aria-label="Good to know FAQs">
        ${HOW_IT_WORKS_FAQS.map((f) => `
          <details class="accordion-item">
            <summary>
              <span style="display:flex;flex-direction:column;gap:2px">
                <strong>${escapeHtml(f.q)}</strong>
                <small style="font-weight:400;font-size:13px;color:var(--text-secondary)">${escapeHtml(f.sub)}</small>
              </span>
            </summary>
            <div class="accordion-body">${escapeHtml(f.a)}</div>
          </details>
        `).join('')}
      </section>
    </div>

    <div class="sticky-cta">
      ${state.stack[state.stack.length - 2]?.screen === 'plan-detail'
        ? '<button type="button" class="btn btn--primary btn--full" data-action="back">Back to plan</button>'
        : '<button type="button" class="btn btn--primary btn--full" data-action="go" data-target="search">Find your destination</button>'}
    </div>
  `;
}

// 36 · CHECK YOUR PHONE (1:1 FIGMA!)
function renderPhoneCheck() {
  return `
    <div class="nav-bar">
      <button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>
      <div class="nav-title">Check your phone</div>
      <div class="nav-spacer"></div>
    </div>

    <div class="screen-body screen-body--with-cta" style="align-items:center;text-align:center">
      <div style="width:86px;height:86px;border-radius:43px;background:var(--status-success-soft);color:var(--status-success);display:grid;place-items:center;margin-top:8px">
        ${ICONS.phone}
      </div>
      <h1 style="font-size:27px;font-weight:900;letter-spacing:-0.02em">Your phone is ready for eSIM</h1>
      <p style="font-size:14.5px;color:var(--text-secondary);max-width:320px;line-height:1.45">We checked: your phone supports eSIM and has room for a new one.</p>

      <div class="card" style="width:100%;text-align:left;display:flex;flex-direction:column;gap:16px">
        <div class="step-row">
          <span style="width:32px;height:32px;border-radius:16px;background:var(--status-success-soft);color:var(--status-success);display:grid;place-items:center;flex-shrink:0">${ICONS.check}</span>
          <div><h4>Supports eSIM</h4><p>Detected from your phone</p></div>
        </div>
        <div class="step-row">
          <span style="width:32px;height:32px;border-radius:16px;background:var(--status-success-soft);color:var(--status-success);display:grid;place-items:center;flex-shrink:0">${ICONS.check}</span>
          <div><h4>Room for another eSIM</h4><p>It can store more than one eSIM</p></div>
        </div>
        <div class="step-row">
          <span style="width:32px;height:32px;border-radius:16px;background:var(--brand-primary-soft);color:var(--brand-primary-strong);display:grid;place-items:center;flex-shrink:0">${ICONS.info}</span>
          <div><h4>Not locked to a carrier</h4><p>We can’t see this, check below</p></div>
        </div>
      </div>

      <p style="font-size:13px;color:var(--text-secondary);text-align:left;line-height:1.45">Bought your phone from a carrier abroad? In Settings, look for “SIM lock” or “Carrier lock” and make sure it’s unlocked.</p>
    </div>

    <div class="sticky-cta">
      <button type="button" class="btn btn--primary btn--full" data-action="go" data-target="search">Find your destination</button>
    </div>
  `;
}

// ============================================================================
// BOTTOM SHEET DIALOG RENDERERS (1:1 FIGMA PARITY!)
// ============================================================================
function continuePay() {
  if (needsShipping() && !state.shipping) openNamedSheet('shipping');
  else navigate('payment');
}

async function finishLogin(message) {
  const resume = state.resumePayAt === currentRoute();
  const fromOnboarding = currentRoute().screen === 'onboarding';
  state.resumePayAt = null;
  setSignedIn(true);
  render();
  showToast(message);
  await closeSheet();
  if (fromOnboarding) navigate('home', {}, 'reset');
  if (resume) continuePay(); // tadi sudah menekan Pay now, jangan disuruh mengulang
}

// Banner gaya push notification HP (simulasi): ikon app, isi pesan, dan satu tombol aksi
function showPush({ title, body, actionLabel, onAction, duration = 9000 }) {
  toastRegion.innerHTML = '';
  clearTimeout(activeToastTimer);
  const note = document.createElement('div');
  note.className = 'toast-item push-note';
  note.setAttribute('popover', 'manual');
  note.innerHTML = `
    <span class="push-icon" aria-hidden="true"><img src="../assets/netra-app-icon.png" alt=""></span>
    <div class="push-text">
      <small>NETRA · now</small>
      <strong>${escapeHtml(title)}</strong>
      <p>${escapeHtml(body)}</p>
    </div>
    <button type="button" class="toast-close" aria-label="Dismiss notification">${ICONS.x}</button>
    <button type="button" class="push-cta">${escapeHtml(actionLabel)}</button>
  `;
  toastRegion.appendChild(note);
  const dismiss = () => {
    clearTimeout(activeToastTimer);
    try { if (note.matches(':popover-open')) note.hidePopover(); } catch { note.remove(); }
  };
  note.addEventListener('click', (e) => {
    if (e.target.closest('.toast-close')) { dismiss(); return; }
    dismiss();
    onAction();
  });
  try { note.showPopover(); } catch { note.classList.add(':popover-open'); }
  announce(`${title}. ${body}`);
  activeToastTimer = setTimeout(() => {
    if (!note.contains(document.activeElement)) dismiss();
  }, duration);
}

// Isi notifikasi data menipis sesuai batas di Data alerts; sekalian dicatat di daftar Notifications
function lowDataAlert() {
  if (!state.signedIn || !state.dataAlert.on) return null;
  const esim = state.esims.find((x) => x.status === 'Active' && !x.phoneNumber) || state.esims.find((x) => x.status === 'Active');
  if (!esim) return null;
  const left = +((esim.quotaTotalGB * state.dataAlert.pct) / 100).toFixed(1);
  const title = `${esim.label || esim.name} is running low`;
  const body = `${left} GB left of ${esim.quotaTotalGB} GB. Top up to stay online.`;
  state.notifications = [
    { id: 'n-low', group: 'TODAY', category: 'My eSIM', icon: 'gauge', iconBg: '#fef3c7', iconColor: '#b45309', title, body, time: 'Now', unread: true, cta: 'Top up', ctaPrimary: true, action: 'topup', esimId: esim.id },
    ...state.notifications.filter((n) => n.id !== 'n-low'),
  ];
  return { esim, title, body };
}

function openTopupFor(esimId) {
  state.activeEsimId = esimId;
  state.selectedTopupPlan = 'same';
  state.topupShowAll = null;
  navigate('topup');
}

function previewDataAlert() {
  const note = lowDataAlert();
  if (!note) return;
  closeSheet().then(() => {
    render();
    showPush({ title: note.title, body: note.body, actionLabel: 'Top up', onAction: () => openTopupFor(note.esim.id) });
  });
}

// Layar utama HP (simulasi): push notif muncul saat app NETRA sedang ditutup
function renderPhoneHome() {
  const note = lowDataAlert();
  const app = (label, icon, bg) => `<div class="ph-app" aria-hidden="true"><span class="ph-tile" style="background:${bg}">${ICONS[icon]}</span><small>${label}</small></div>`;
  return `
    <div class="ph-screen" role="group" aria-label="Phone home screen">
      <div class="ph-grid">
        ${app('Calendar', 'calendar', '#ef4444')}${app('Camera', 'camera', '#4b5563')}${app('Maps', 'mapPin', '#16a34a')}${app('Mail', 'mail', '#2563eb')}
        ${app('Clock', 'clock', '#111827')}${app('Photos', 'heart', '#ec4899')}${app('Wallet', 'wallet', '#0f766e')}${app('Settings', 'settings', '#6b7280')}
        <button type="button" class="ph-app ph-netra" data-action="ph-open-app" aria-label="Open NETRA">
          <span class="ph-tile"><img src="../assets/netra-app-icon.png" alt="">${note ? '<i class="ph-badge">1</i>' : ''}</span><small>NETRA</small>
        </button>
      </div>
      ${note ? `
        <button type="button" class="ph-note" data-action="ph-open-note" data-esim-id="${note.esim.id}">
          <span class="push-icon" aria-hidden="true"><img src="../assets/netra-app-icon.png" alt=""></span>
          <span class="push-text">
            <small>NETRA · now</small>
            <strong>${escapeHtml(note.title)}</strong>
            <span>${escapeHtml(note.body)}</span>
            <em>Tap to top up</em>
          </span>
        </button>` : ''}
      <div class="ph-dock" aria-hidden="true">
        ${app('', 'phone', '#22c55e')}${app('', 'search', '#3b82f6')}${app('', 'compass', '#0ea5e9')}${app('', 'star', '#f59e0b')}
      </div>
    </div>`;
}

function openNamedSheet(sheetName, extra = {}) {
  let html = '';

  if (sheetName === 'tm-countries') {
    // Exact Figma OP-03 · Pick countries sheet
    const q = state.tripmix.countrySearch.trim().toLowerCase();
    const list = ALL_COUNTRIES.filter((c) => !q || c.name.toLowerCase().includes(q) || c.idName.toLowerCase().includes(q));
    const sel = state.tripmix.countries;
    html = `
      <div class="sheet-head" style="margin-bottom:10px">
        <h1 id="sheet-title">Where are you going?</h1>
        <button type="button" class="link-btn" data-action="tm-clear-countries">Clear</button>
      </div>
      <div style="position:relative;margin-bottom:12px">
        <input id="tm-country-search" class="input-box" style="height:44px;padding-left:40px;font-size:14.5px" placeholder="Search country" value="${escapeHtml(state.tripmix.countrySearch)}">
        <span style="position:absolute;left:13px;top:50%;transform:translateY(-50%);color:var(--text-tertiary);display:grid;pointer-events:none">${ICONS.search}</span>
      </div>
      ${sel.length ? `
        <div class="chip-row" style="margin-bottom:12px">
          ${sel.map((id) => {
            const c = getCountry(id);
            return `<span class="badge badge--lime-soft" style="padding:5px 10px;gap:6px"><img src="${c.flag}" alt="" width="16" height="16" style="border-radius:50%">${c.name}</span>`;
          }).join('')}
        </div>
      ` : ''}
      <div class="list-card" style="max-height:290px;overflow-y:auto;margin-bottom:14px">
        ${list.map((c) => {
          const picked = sel.includes(c.id);
          return `
            <button type="button" class="list-row" data-action="tm-toggle-country" data-id="${c.id}">
              <img src="${c.flag}" alt="${c.name}" width="28" height="28" style="border-radius:50%">
              <span class="row-text"><strong>${c.name}</strong></span>
              <span class="circle-check ${picked ? 'is-checked' : ''}">${ICONS.check}</span>
            </button>
          `;
        }).join('')}
      </div>
      <button type="button" class="btn btn--primary btn--full" data-sheet-close>
        Add ${sel.length} ${sel.length === 1 ? 'country' : 'countries'}
      </button>
    `;
  } else if (sheetName === 'tm-data') {
    // Exact Figma OP-04 · Pick data slider sheet
    const val = state.tripmix.tempDataGB;
    const pct = Math.round(((val - 3) / (50 - 3)) * 100);
    const days = state.tripmix.days || 14;
    const daily = (val / days).toFixed(1);
    html = `
      <div class="sheet-head">
        <h1 id="sheet-title">How much data?</h1>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>
      <div style="text-align:center;margin:4px 0 10px">
        <strong id="tm-data-readout" style="font-size:38px;font-weight:900;letter-spacing:-0.02em">${val}</strong>
        <span style="font-size:20px;font-weight:700;color:var(--text-secondary)"> GB</span>
      </div>
      <div class="netra-range-wrap">
        <input id="tm-data-slider" type="range" class="netra-range" min="3" max="50" value="${val}" style="--pct:${pct}%">
        <div class="range-ticks"><span>3</span><span>10</span><span>20</span><span>35</span><span>50</span></div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px">
        ${[3, 5, 10, 20, 30].map((gb) => `
          <button type="button" class="filter-pill ${val === gb ? 'is-active' : ''}" data-action="tm-preset-data" data-val="${gb}">
            ${val === gb ? `<span style="color:var(--brand-lime);display:grid">${ICONS.check}</span>` : ''} ${gb} GB
          </button>
        `).join('')}
      </div>
      <div style="background:var(--surface-bg);border-radius:14px;padding:12px 14px;display:flex;gap:10px;font-size:13px;color:var(--text-secondary);margin-bottom:16px">
        <span style="flex-shrink:0;margin-top:2px">${ICONS.info}</span>
        <span id="tm-data-hint">About ${daily} GB a day for ${days} days. Enough for maps, social media and some video.</span>
      </div>
      <button type="button" class="btn btn--primary btn--full" id="tm-data-apply-btn" data-action="tm-apply-data">Use ${val} GB</button>
    `;
  } else if (sheetName === 'tm-days') {
    // Exact Figma OP-05 · Pick days slider sheet
    const val = state.tripmix.tempDays;
    const pct = Math.round(((val - 1) / (30 - 1)) * 100);
    html = `
      <div class="sheet-head">
        <h1 id="sheet-title">How long is your trip?</h1>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>
      <div style="text-align:center;margin:4px 0 10px">
        <strong id="tm-days-readout" style="font-size:38px;font-weight:900;letter-spacing:-0.02em">${val}</strong>
        <span style="font-size:20px;font-weight:700;color:var(--text-secondary)"> days</span>
      </div>
      <div class="netra-range-wrap">
        <input id="tm-days-slider" type="range" class="netra-range" min="1" max="30" value="${val}" style="--pct:${pct}%">
        <div class="range-ticks"><span>1</span><span>7</span><span>14</span><span>21</span><span>30</span></div>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px">
        ${[3, 7, 14, 21, 30].map((d) => `
          <button type="button" class="filter-pill ${val === d ? 'is-active' : ''}" data-action="tm-preset-days" data-val="${d}">
            ${val === d ? `<span style="color:var(--brand-lime);display:grid">${ICONS.check}</span>` : ''} ${d} days
          </button>
        `).join('')}
      </div>
      <div style="background:var(--surface-bg);border-radius:14px;padding:12px 14px;display:flex;gap:10px;font-size:13px;color:var(--text-secondary);margin-bottom:16px">
        <span style="flex-shrink:0;margin-top:2px">${ICONS.info}</span>
        <span>Days start when the eSIM first connects abroad, not when you buy it.</span>
      </div>
      <button type="button" class="btn btn--primary btn--full" id="tm-days-apply-btn" data-action="tm-apply-days">Use ${val} days</button>
    `;
  } else if (sheetName === 'filters') {
    // Exact Figma 12 · Filters sheet
    const count = getFilteredPlans().length;
    const budgetPct = Math.round(((state.planFilterBudgetMax - 50000) / (300000 - 50000)) * 100);
    html = `
      <div class="sheet-head">
        <h1 id="sheet-title">Filters</h1>
        <button type="button" class="link-btn" data-action="reset-filters">Reset</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:16px">
        <div>
          <strong style="display:block;font-size:14.5px;margin-bottom:10px">Data</strong>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            ${[3, 5, 10, 20, 50].map((gb) => `
              <button type="button" class="filter-pill ${state.planFilterDataMin === gb ? 'is-active' : ''}" data-action="set-filter-data" data-val="${gb}">
                ${state.planFilterDataMin === gb ? `<span style="color:var(--brand-lime);display:grid">${ICONS.check}</span>` : ''} ${gb === 50 ? '50 GB' : `${gb} GB+`}
              </button>
            `).join('')}
          </div>
        </div>

        <div>
          <strong style="display:block;font-size:14.5px;margin-bottom:10px">Trip length</strong>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            ${[7, 15, 30, 60].map((d) => `
              <button type="button" class="filter-pill ${state.planFilterDays === d ? 'is-active' : ''}" data-action="set-filter-days" data-val="${d}">
                ${state.planFilterDays === d ? `<span style="color:var(--brand-lime);display:grid">${ICONS.check}</span>` : ''} ${d} days
              </button>
            `).join('')}
          </div>
        </div>

        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px">
            <strong style="font-size:14.5px">Budget</strong>
            <strong style="font-size:14px;color:var(--brand-primary-strong)" id="budget-readout">Up to IDR ${Math.round(state.planFilterBudgetMax / 1000)}K</strong>
          </div>
          <input id="filter-budget-slider" type="range" class="netra-range" min="50000" max="300000" step="10000" value="${state.planFilterBudgetMax}" style="--pct:${budgetPct}%">
        </div>

        <div>
          <strong style="display:block;font-size:14.5px;margin-bottom:8px">Must have</strong>
          <div class="list-card">
            <div class="list-row">
              <span class="row-text"><strong>5G network</strong><small>Faster speeds where available</small></span>
              <input type="checkbox" class="toggle-switch" data-action="toggle-filter-5g" ${state.planFilter5G ? 'checked' : ''}>
            </div>
            <div class="list-row">
              <span class="row-text"><strong>Hotspot allowed</strong><small>Share data with your laptop</small></span>
              <input type="checkbox" class="toggle-switch" data-action="toggle-filter-hotspot" ${state.planFilterHotspot ? 'checked' : ''}>
            </div>
            <div class="list-row">
              <span class="row-text"><strong>Top-up available</strong><small>Add data without a new eSIM</small></span>
              <input type="checkbox" class="toggle-switch" data-action="toggle-filter-topup" ${state.planFilterTopup ? 'checked' : ''}>
            </div>
          </div>
        </div>

        <button type="button" class="btn btn--primary btn--full" data-sheet-close>Show ${count} plans</button>
      </div>
    `;
  } else if (sheetName === 'sort') {
    // Exact Figma 18 · Sort plans by sheet
    const opts = [
      { id: 'value', label: 'Best value', sub: 'Suggested. Most data for the price' },
      { id: 'price-asc', label: 'Lowest price' },
      { id: 'price-desc', label: 'Highest price' },
      { id: 'quota-desc', label: 'Most data' },
      { id: 'quota-asc', label: 'Least data' },
      { id: 'days-desc', label: 'Longest validity' },
    ];
    html = `
      <div class="sheet-head">
        <h1 id="sheet-title">Sort plans by</h1>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>
      <div class="list-card" style="margin-bottom:16px">
        ${opts.map((o) => `
          <button type="button" class="list-row" style="${state.tempSort === o.id ? 'background:var(--brand-primary-soft)' : ''}" data-action="pick-temp-sort" data-val="${o.id}">
            <span class="row-text">
              <strong>${o.label}</strong>
              ${o.sub ? `<small>${o.sub}</small>` : ''}
            </span>
            <span class="opt-radio" style="width:22px;height:22px;border-radius:50%;border:${state.tempSort === o.id ? '7px solid var(--brand-primary-strong)' : '2px solid #cfcbe3'}"></span>
          </button>
        `).join('')}
      </div>
      <button type="button" class="btn btn--primary btn--full" data-action="apply-sort">Apply</button>
    `;
  } else if (sheetName === 'theme') {
    state.tempTheme = currentTheme();
    const cur = state.tempTheme;
    const opts = [
      // ['default', 'Default', 'Biru bersih, terang dan flat.'],
      ['glass', 'Glass', 'A soft, see-through glass look.'],
      ['dark', 'Dark', 'Dark and easy on the eyes at night.'],
    ];
    html = `
      <div class="sheet-head">
        <h1 id="sheet-title">Theme</h1>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:6px">
        ${opts.map(([id, name, sub]) => `
          <button type="button" class="sheet-option ${cur === id ? 'is-selected' : ''}" data-action="pick-temp-theme" data-val="${id}" data-theme-opt="${id}">
            <span class="theme-swatch theme-swatch--${id}" aria-hidden="true"><i></i><i></i></span>
            <span class="opt-text"><strong>${name}</strong><small>${sub}</small></span>
            <span class="opt-radio">${cur === id ? ICONS.check : ''}</span>
          </button>`).join('')}
      </div>
      <button type="button" class="btn btn--primary btn--full" style="margin-top:14px" data-action="apply-theme">Terapkan tema</button>
    `;
  } else if (sheetName === 'currency') {
    // Exact Figma 19 · Show prices in sheet
    html = `
      <div class="sheet-head">
        <h1 id="sheet-title">Show prices in</h1>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>
      <div class="list-card" style="margin-bottom:14px">
        <button type="button" class="list-row" style="${state.tempCurrency === 'IDR' ? 'background:var(--brand-primary-soft)' : ''}" data-action="pick-temp-currency" data-val="IDR">
          <img src="${FLAGS.id}" alt="IDR" width="30" height="30" style="border-radius:50%">
          <span class="row-text"><strong>Indonesian Rupiah</strong><small>e.g. IDR 185.000</small></span>
          <span style="width:22px;height:22px;border-radius:50%;border:${state.tempCurrency === 'IDR' ? '7px solid var(--brand-primary-strong)' : '2px solid #cfcbe3'}"></span>
        </button>
        <button type="button" class="list-row" style="${state.tempCurrency === 'USD' ? 'background:var(--brand-primary-soft)' : ''}" data-action="pick-temp-currency" data-val="USD">
          <span style="width:30px;height:30px;border-radius:50%;background:#321e8a;color:#fff;font-weight:900;font-size:14px;display:grid;place-items:center">$</span>
          <span class="row-text"><strong>US Dollar</strong><small>e.g. USD 11,40</small></span>
          <span style="width:22px;height:22px;border-radius:50%;border:${state.tempCurrency === 'USD' ? '7px solid var(--brand-primary-strong)' : '2px solid #cfcbe3'}"></span>
        </button>
      </div>
      <div style="background:var(--surface-bg);border-radius:14px;padding:12px 14px;font-size:13px;color:var(--text-secondary);margin-bottom:16px">
        IDR works with every payment method. USD can only be paid by credit card.
      </div>
      <button type="button" class="btn btn--primary btn--full" data-action="apply-currency">Save</button>
    `;
  } else if (sheetName === 'vouchers') {
    // Exact Figma VC-02 · Ticket-Stub Vouchers sheet
    const subtotalNow = getCheckoutSummary().subtotal;
    const activeV = [VOUCHERS.find((v) => v.code === state.tempVoucher), ...VOUCHERS].find((v) => v && voucherSaving(v, subtotalNow) > 0);
    state.tempVoucher = activeV?.code || null;
    html = `
      <div class="sheet-head" style="margin-bottom:4px">
        <h1 id="sheet-title">Vouchers</h1>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>
      <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:14px">Pick one, or type a code. One voucher per order.</p>
      <form id="voucher-form" style="display:flex;gap:8px;margin-bottom:14px">
        <input id="voucher-input" class="input-box" placeholder="Enter a code" style="height:46px;text-transform:uppercase">
        <button type="submit" class="btn btn--secondary btn--sm">Apply</button>
      </form>
      <div class="overline" style="margin-bottom:10px">FOR YOU · ${VOUCHERS.length}</div>
      <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px">
        ${VOUCHERS.map((v) => renderVoucherTicket(v, 'select')).join('')}
      </div>
      <div class="sheet-cta-sticky">
        ${activeV ? `<button type="button" class="btn btn--primary btn--full" data-action="apply-voucher" data-code="${activeV.code}">
          Use ${activeV.code} · save ${formatPrice(voucherSaving(activeV, subtotalNow))}
        </button>` : '<button type="button" class="btn btn--primary btn--full" disabled>No voucher for this order</button>'}
      </div>
    `;
  } else if (sheetName === 'payment-method') {
    const groups = [...new Set(PAYMENT_METHODS.map((m) => m.group))];
    const curPm = getPaymentMethod();
    html = `
      <div class="sheet-head">
        <h1 id="sheet-title">Pay with</h1>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>
      <div style="display:flex;flex-direction:column;gap:14px">
        ${groups.map((grp) => `
          <div>
            <div class="overline" style="margin-bottom:8px">${grp}</div>
            <div style="display:flex;flex-direction:column;gap:8px">
              ${PAYMENT_METHODS.filter((m) => m.group === grp).map((m) => `
                <button type="button" class="sheet-option ${state.paymentMethodId === m.id ? 'is-selected-blue' : ''}" data-action="select-pm" data-pm="${m.id}">
                  <div class="pay-logo-box">${m.logo ? `<img src="${m.logo}" alt="${m.name}">` : ICONS.card}</div>
                  <span class="opt-text"><strong>${m.shortName || m.name}</strong><small>${m.lastUsed ? 'Last used' : m.subtitle}</small></span>
                  <span class="opt-radio"></span>
                </button>
              `).join('')}
            </div>
          </div>
        `).join('')}
        <button type="button" class="btn btn--primary btn--full" data-sheet-close>Use ${curPm.name}</button>
      </div>
    `;
  } else if (sheetName === 'compare') {
    const exactIds = getExactPlanIds();
    const same = getFilteredPlans().filter((p) => exactIds.has(p.id));
    const twins = same.filter((p) => p.twinGroup === '10gb-15d');
    const avail = twins.length > 1 ? twins : same;
    const validPicked = state.compareIds.map((id) => same.find((p) => p.id === id)).filter(Boolean);
    const p1 = validPicked[0] || avail[0] || getPlan('jp-tw-4g');
    const p2 = validPicked[1] || avail.find((p) => p.id !== p1.id) || getPlan('jp-tw-5g');
    const diff = (a, b) => (a !== b ? 'is-diff' : '');
    const renderHeadFlags = (p) => {
      const extraCount = p.countryCount > 3 ? p.countryCount - 3 : 0;
      return `<div style="display:inline-flex;align-items:center;justify-content:center">${renderFlags(p.countries)}${extraCount > 0 ? `<span class="flag-more-pill">+${extraCount}</span>` : ''}</div>`;
    };
    const renderCountryCell = (p) => p.countryCount > 2
      ? `<strong>${p.countryCount} countries</strong><button type="button" class="link-btn" style="font-size:12px" data-action="open-countries-sheet" data-plan-id="${p.id}" data-from-compare="1">View details ${ICONS.chevronRight}</button>`
      : `<strong>${escapeHtml(p.countryNames)}</strong><small style="font-size:11.5px;color:var(--text-secondary)">${p.countryCount} countries</small>`;
    const renderOpCell = (p) => p.countryCount > 2
      ? `<strong>${escapeHtml(p.operators)}</strong><button type="button" class="link-btn" style="font-size:12px" data-action="open-countries-sheet" data-plan-id="${p.id}" data-from-compare="1">View details ${ICONS.chevronRight}</button>`
      : `<strong>${escapeHtml(p.operators)}</strong>`;

    const sameParts = [];
    if (p1.quotaLabel === p2.quotaLabel) sameParts.push('data');
    if (p1.topup === p2.topup) sameParts.push('top-up');
    const sameText = sameParts.length ? ` Both have the same ${sameParts.join(' and ')}.` : '';

    html = `
      <div class="sheet-head">
        <div>
          <h1 id="sheet-title">Compare plans</h1>
          <small style="font-size:13px;color:var(--text-secondary)">Your 2 picks</small>
        </div>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>
      <div class="compare-grid">
        <div class="compare-cell is-label is-head"></div>
        <div class="compare-cell is-col is-head">
          ${renderHeadFlags(p1)}
          <small style="color:var(--text-secondary);font-weight:700;font-size:12px">${escapeHtml(p1.title)}</small>
          <strong style="font-size:20px;font-weight:900;color:var(--text-ink);line-height:1.15">${p1.quotaLabel}</strong>
          <strong style="font-size:14.5px;font-weight:900;color:var(--text-ink)">${formatPrice(p1.priceIDR)}</strong>
        </div>
        <div class="compare-cell is-col is-head">
          ${renderHeadFlags(p2)}
          <small style="color:var(--text-secondary);font-weight:700;font-size:12px">${escapeHtml(p2.title)}</small>
          <strong style="font-size:20px;font-weight:900;color:var(--text-ink);line-height:1.15">${p2.quotaLabel}</strong>
          <strong style="font-size:14.5px;font-weight:900;color:var(--text-ink)">${formatPrice(p2.priceIDR)}</strong>
        </div>

        <div class="compare-cell is-label ${diff(p1.countryNames, p2.countryNames)}">Countries</div>
        <div class="compare-cell is-col">${renderCountryCell(p1)}</div>
        <div class="compare-cell is-col">${renderCountryCell(p2)}</div>

        <div class="compare-cell is-label ${diff(p1.quotaLabel, p2.quotaLabel)}">Data</div>
        <div class="compare-cell is-col" style="color:${p1.quotaLabel === p2.quotaLabel ? 'var(--text-secondary)' : 'var(--text-ink);font-weight:800'}">${p1.quotaLabel}</div>
        <div class="compare-cell is-col" style="color:${p1.quotaLabel === p2.quotaLabel ? 'var(--text-secondary)' : 'var(--text-ink);font-weight:800'}">${p2.quotaLabel}</div>

        <div class="compare-cell is-label ${diff(p1.days, p2.days)}">Validity</div>
        <div class="compare-cell is-col"><strong>${plural(p1.days, 'day')}</strong></div>
        <div class="compare-cell is-col"><strong>${plural(p2.days, 'day')}</strong></div>

        <div class="compare-cell is-label ${diff(p1.network, p2.network)}">Network</div>
        <div class="compare-cell is-col"><strong>${p1.network}</strong></div>
        <div class="compare-cell is-col"><strong>${p2.network}</strong></div>

        <div class="compare-cell is-label ${diff(p1.hotspot, p2.hotspot)}">Hotspot</div>
        <div class="compare-cell is-col" style="color:${p1.hotspot ? '#0e8a45' : '#dc2626'};font-weight:800">${p1.hotspot ? '✓ Yes' : '✕ No'}</div>
        <div class="compare-cell is-col" style="color:${p2.hotspot ? '#0e8a45' : '#dc2626'};font-weight:800">${p2.hotspot ? '✓ Yes' : '✕ No'}</div>

        <div class="compare-cell is-label ${diff(p1.topup, p2.topup)}">Top-up</div>
        <div class="compare-cell is-col" style="color:${p1.topup ? '#0e8a45' : '#dc2626'};font-weight:800">${p1.topup ? '✓ Yes' : '✕ No'}</div>
        <div class="compare-cell is-col" style="color:${p2.topup ? '#0e8a45' : '#dc2626'};font-weight:800">${p2.topup ? '✓ Yes' : '✕ No'}</div>

        <div class="compare-cell is-label ${diff(p1.operators, p2.operators)}">Operator</div>
        <div class="compare-cell is-col">${renderOpCell(p1)}</div>
        <div class="compare-cell is-col">${renderOpCell(p2)}</div>

        <div class="compare-cell is-label">Starts</div>
        <div class="compare-cell is-col" style="color:var(--text-secondary);font-size:11.5px;line-height:1.35">When you connect abroad</div>
        <div class="compare-cell is-col" style="color:var(--text-secondary);font-size:11.5px;line-height:1.35">When you connect abroad</div>

        <div class="compare-cell is-label is-foot"></div>
        <div class="compare-cell is-col is-foot"><button type="button" class="compare-pick-btn" data-action="open-plan" data-plan-id="${p1.id}">Choose plan</button></div>
        <div class="compare-cell is-col is-foot"><button type="button" class="compare-pick-btn" data-action="open-plan" data-plan-id="${p2.id}">Choose plan</button></div>
      </div>

      <p style="font-size:12px;color:var(--text-secondary);margin-top:12px;display:flex;align-items:center;gap:5px">
        <span style="color:var(--brand-primary);font-size:16px;line-height:1">•</span>
        <span>Dots mark the differences.${sameText}</span>
      </p>
      <div class="compare-email-note">
        ${ICONS.mail}
        <span>Your eSIM QR is emailed after you pay.</span>
      </div>
    `;
  } else if (sheetName === 'countries-detail') {
    const p = getPlan(extra.planId || state.cb06PlanId);
    const q = state.cb06Search.trim().toLowerCase();
    let rows = [];
    if (p.id === 'asia-13-5g') {
      rows = p.coverageList;
    } else if (p.countryCount > 2) {
      const regionMatch = REGIONS.find((r) => p.title.startsWith(r.name));
      const pool = regionMatch ? ALL_COUNTRIES.filter((c) => c.region === regionMatch.name) : ALL_COUNTRIES.slice(0, p.countryCount);
      rows = pool.map((c) => {
        const ops = (c.carrier || '5G Partner').split(' · ').map((name) => ({ name: name.trim(), tech: '4G/5G' }));
        return {
          country: c.name,
          flag: c.flag,
          net: `${ops[0].name} · 4G/5G`,
          operators: ops.length > 1 ? ops : null,
        };
      });
    } else {
      rows = p.coverageList || [];
    }
    const filtered = q ? rows.filter((r) => `${r.country} ${r.net || ''}`.toLowerCase().includes(q)) : rows;

    html = `
      <div class="sheet-head">
        <div>
          <h1 id="sheet-title">${p.countryCount} countries</h1>
          <small style="font-size:13px;color:var(--text-secondary)">${escapeHtml(p.title)} · ${p.quotaLabel} · ${plural(p.days, 'day')}</small>
        </div>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>

      <div class="cb06-summary-box">
        <div>${ICONS.check}<span>The ${p.quotaLabel} is shared across all countries.</span></div>
        <div>${ICONS.check}<span>Your ${plural(p.days, 'day')} start when you first connect abroad.</span></div>
      </div>

      <div style="position:relative;margin-bottom:12px">
        <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);color:var(--text-tertiary);display:grid;pointer-events:none">${ICONS.search}</span>
        <input id="cb06-country-search" type="search" class="input-box" style="height:44px;border-radius:14px;background:var(--surface-bg);padding-left:42px" placeholder="Search country" value="${escapeHtml(state.cb06Search)}" autocomplete="off">
      </div>

      <div class="list-card" style="max-height:360px;overflow-y:auto">
        ${filtered.length ? filtered.map((r) => {
          if (r.operators && r.operators.length > 1) {
            return `
              <details class="cb06-op-details">
                <summary>
                  <img src="${r.flag}" alt="${escapeHtml(r.country)}" width="28" height="28" style="border-radius:50%;box-shadow:0 1px 4px rgba(27, 0, 103,.12)">
                  <strong style="font-size:14.5px;font-weight:800;color:var(--text-ink)">${escapeHtml(r.country)}</strong>
                  <span class="op-toggle-label">${r.operators.length} operator ${ICONS.chevronDown}</span>
                </summary>
                <div class="cb06-op-sublist">
                  ${r.operators.map((op) => `
                    <div class="cb06-op-item">
                      <span>${escapeHtml(op.name)}</span>
                      <span class="badge badge--blue">${op.tech}</span>
                    </div>
                  `).join('')}
                </div>
              </details>
            `;
          }
          return `
            <div class="list-row" style="padding:13px 14px">
              <img src="${r.flag}" alt="${escapeHtml(r.country)}" width="28" height="28" style="border-radius:50%;box-shadow:0 1px 4px rgba(27, 0, 103,.12)">
              <strong style="flex:1;font-size:14.5px;font-weight:800;color:var(--text-ink)">${escapeHtml(r.country)}</strong>
              <span style="font-size:12.5px;font-weight:600;color:var(--text-secondary)">${escapeHtml(r.net)}</span>
            </div>
          `;
        }).join('') : `
          <div style="padding:24px;text-align:center;color:var(--text-secondary);font-size:13.5px">“${escapeHtml(state.cb06Search)}” isn’t covered by this plan.</div>
        `}
      </div>

      <button type="button" class="link-btn" style="width:100%;justify-content:center;padding:14px 0 4px;font-size:15px" ${state.cb06FromCompare ? 'data-action="back-to-compare-sheet"' : 'data-sheet-close'}>Close</button>
    `;
  } else if (sheetName === 'coverage') {
    // Exact Figma 20 · Network & speed sheet
    const p = getPlan(extra.planId || state.selectedPlanId);
    html = `
      <div class="sheet-head" style="margin-bottom:10px">
        <div style="display:flex;align-items:center;gap:10px">
          <span style="width:40px;height:40px;border-radius:12px;background:var(--brand-primary-soft);color:var(--brand-primary-strong);display:grid;place-items:center">${ICONS.signal}</span>
          <h1 id="sheet-title">Network &amp; speed</h1>
        </div>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>
      <p style="font-size:14px;color:var(--text-secondary);line-height:1.45;margin-bottom:14px">Your eSIM picks the strongest partner network automatically. You can also choose one in your phone settings.</p>
      <div class="list-card" style="margin-bottom:16px">
        ${p.coverageList.map((c) => `
          <div class="list-row">
            <img src="${c.flag}" alt="${c.country}" width="32" height="32" style="border-radius:50%">
            <span class="row-text"><strong>${c.country}</strong><small>${c.net.replace(/^5G · |^4G · /, '')}</small></span>
            <span class="badge badge--lime">${c.net.includes('5G') ? '5G' : '4G'}</span>
          </div>
        `).join('')}
      </div>
      <button type="button" class="btn btn--primary btn--full" data-sheet-close>Got it</button>
    `;
  } else if (sheetName === 'ios-install') {
    // Exact Figma IN-02 · iOS System Sheet with Lime Coachmark Tip!
    const steps = [
      { tip: 'Tap Continue. Nothing is charged here; you already paid.', title: 'Add eSIM', desc: '“NETRA Japan” will be added to this phone. Your current SIM keeps working.', btn: 'Continue' },
      { tip: 'Pick the label “Japan Trip” so it’s easy to tell apart from your main SIM.', title: 'Cellular Plan Label', desc: 'Choose a name for this new line so you can find it in Settings.', btn: 'Continue' },
      { tip: 'Keep your main SIM for calls and WhatsApp, and NETRA for Cellular Data.', title: 'Cellular Data', desc: 'Use NETRA Japan for data when you land, and turn on Data Roaming.', btn: 'Done' },
    ];
    const s = steps[Math.min(state.installStep, steps.length - 1)];
    html = `
      <div style="background:var(--brand-lime);border-radius:14px;padding:11px 14px;font-size:13px;font-weight:700;color:var(--text-ink);margin-bottom:18px;display:flex;align-items:center;gap:8px">
        <span>💡</span><span>${s.tip}</span>
      </div>
      <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px">
        <span style="width:62px;height:62px;border-radius:16px;background:#22c55e;color:#fff;display:grid;place-items:center">${ICONS.signal}</span>
        <h1 id="sheet-title" style="font-size:23px;font-weight:900">${s.title}</h1>
        <p style="font-size:14.5px;color:var(--text-secondary);max-width:300px;line-height:1.45">${s.desc}</p>
        <button type="button" class="btn btn--full" style="background:#007aff;color:#fff;margin-top:6px" data-action="ios-install-step">${s.btn}</button>
      </div>
    `;
  } else if (sheetName === 'login' && extra.step === 'code') {
    html = `
      <div class="sheet-head" style="margin-bottom:6px">
        <h1 id="sheet-title">Check your email</h1>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>
      <p style="font-size:14px;color:var(--text-secondary);line-height:1.45;margin-bottom:16px">We sent a 6-digit code to <strong style="color:var(--text-ink);overflow-wrap:anywhere">${escapeHtml(state.loginEmail)}</strong>. Demo: any 6 digits work.</p>
      <form id="email-code-form" style="display:flex;flex-direction:column;gap:10px">
        <input class="input-box" name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required aria-label="6-digit code" placeholder="6-digit code" style="font-size:18px;text-align:center;letter-spacing:4px">
        <button type="submit" class="btn btn--primary btn--full">Verify and continue</button>
        <button type="button" class="link-btn" style="justify-content:center;min-height:44px" data-action="open-sheet" data-sheet="login">Use another way</button>
      </form>
    `;
  } else if (sheetName === 'login') {
    // Exact Figma AU-01 · Log in or sign up sheet
    // Saat mau bayar, judulnya menjelaskan untuk apa login, sesuai isi pesanan
    const atPay = currentRoute().screen === 'checkout';
    const getsEsim = ['single', 'tripmix', 'indonesia'].includes(state.checkoutMode)
      || (state.checkoutMode === 'cart' && state.cart.some((i) => i.selected && i.type !== 'Netra Card' && i.whoFor !== 'gift'));
    const loginTitle = !atPay ? 'Log in or sign up' : `Where should we send your ${getsEsim ? 'eSIM' : 'receipt'}?`;
    const loginCopy = !atPay ? "Keep your eSIMs in one place, top up and receive gifts. Looking around doesn't need an account."
      : getsEsim ? 'Sign in so your eSIM, QR code and top ups stay with you.' : 'Sign in so your receipt and order status stay with you.';
    html = `
      <div class="sheet-head" style="margin-bottom:6px">
        <h1 id="sheet-title">${loginTitle}</h1>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>
      <p style="font-size:14px;color:var(--text-secondary);line-height:1.45;margin-bottom:16px">${loginCopy}</p>
      <div style="display:flex;flex-direction:column;gap:10px">
        <button type="button" class="btn btn--full" style="background:#1b0067;color:#fff" data-action="complete-login" data-provider="Apple">${ICONS.apple}Continue with Apple</button>
        <button type="button" class="btn btn--secondary btn--full" data-action="complete-login" data-provider="Google">${ICONS.google}Continue with Google</button>
        <button type="button" class="btn btn--secondary btn--full" data-action="complete-login" data-provider="Discord">${ICONS.discord}Continue with Discord</button>
      </div>
      <p style="text-align:center;font-size:13px;color:var(--text-tertiary);margin:12px 0">or use your email</p>
      <form id="email-login-form" style="display:flex;flex-direction:column;gap:10px">
        <input class="input-box" name="email" type="email" autocomplete="email" required aria-label="Email" placeholder="you@email.com" style="font-size:16px">
        <button type="submit" class="btn btn--secondary btn--full">${ICONS.mail}Continue with email</button>
      </form>
      <p style="text-align:center;font-size:12px;color:var(--text-tertiary);margin-top:14px">By continuing you agree to the Terms &amp; conditions and Privacy policy.</p>
    `;
  } else if (sheetName === 'qr-code') {
    const cells = [];
    for (let y = 0; y < 21; y++) for (let x = 0; x < 21; x++) {
      const finder = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      let on;
      if (finder) {
        const fx = x > 13 ? x - 14 : x; const fy = y > 13 ? y - 14 : y;
        on = fx === 0 || fx === 6 || fy === 0 || fy === 6 || (fx >= 2 && fx <= 4 && fy >= 2 && fy <= 4);
      } else {
        on = ((x * 7 + y * 13 + x * y) % 5) < 2 || ((x ^ y) % 3 === 0 && (x + y) % 4 === 0);
      }
      if (on) cells.push(`<rect x="${x}" y="${y}" width="1" height="1"/>`);
    }
    html = `
      <div class="sheet-head">
        <h1 id="sheet-title">Squad QR code</h1>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>
      <div style="display:flex;flex-direction:column;align-items:center;gap:12px;padding:4px 0 8px">
        <div style="background:#fff;border:1.5px solid var(--surface-border);border-radius:20px;padding:16px">
          <svg width="200" height="200" viewBox="0 0 21 21" shape-rendering="crispEdges" fill="#1b0067" role="img" aria-label="QR code">${cells.join('')}</svg>
        </div>
        <strong style="font-size:15px">TKY26A</strong>
        <small style="font-size:12.5px;color:var(--text-secondary);text-align:center">Friends scan this to join the squad. Demo code only.</small>
      </div>
    `;
  } else if (sheetName === 'install-qr') {
    html = `
      <div class="sheet-head"><h1 id="sheet-title">QR for another device</h1><button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button></div>
      <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px">
        <div class="qr-box">${ICONS.qr}</div>
        <p style="font-size:13.5px;color:var(--text-secondary)">Open Camera or Settings → Cellular → Add eSIM on your phone and scan this code.</p>
        <button type="button" class="btn btn--primary btn--full" data-action="save-qr">${ICONS.download} Save QR image</button>
      </div>
    `;
  } else if (sheetName === 'install-manual') {
    const esim = getActiveEsim();
    html = `
      <div class="sheet-head"><h1 id="sheet-title">Install manually</h1><button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button></div>
      <div class="list-card" style="margin-bottom:14px">
        <div class="list-row"><span class="row-text"><small>SM-DP+ Address</small><strong>${esim.smdp || 'smdp.netra.id'}</strong></span><button type="button" class="btn btn--soft btn--xs" data-action="copy" data-copy="${esim.smdp || 'smdp.netra.id'}" data-label="SM-DP+ copied">${ICONS.copy} Copy</button></div>
        <div class="list-row"><span class="row-text"><small>Activation Code</small><strong style="font-size:13px;word-break:break-all">${esim.activationCode || 'NTX-20261218-0042'}</strong></span><button type="button" class="btn btn--soft btn--xs" data-action="copy" data-copy="${esim.activationCode || 'NTX-20261218-0042'}" data-label="Code copied">${ICONS.copy} Copy</button></div>
      </div>
      <button type="button" class="btn btn--primary btn--full" data-sheet-close>Done</button>
    `;
  } else if (sheetName === 'wni-notice') {
    html = `
      <div style="display:flex;flex-direction:column;gap:14px">
        <span style="width:52px;height:52px;border-radius:16px;background:#fef3dc;color:#9a5b00;display:grid;place-items:center">${ICONS.idCard}</span>
        <div>
          <h1 id="sheet-title" style="font-size:22px;font-weight:900;color:var(--text-ink);margin-bottom:6px">For Indonesian citizens only</h1>
          <p style="font-size:14.5px;line-height:1.5;color:var(--text-secondary)">
            By regulation, a local number must be registered to your NIK and KK. You do this once, right after you install the eSIM.
          </p>
        </div>

        <div style="background:var(--surface-bg);border-radius:18px;padding:16px;display:flex;flex-direction:column;gap:12px">
          <strong style="font-size:14px;font-weight:800;color:var(--text-ink)">Have these ready</strong>
          <div style="display:flex;align-items:center;gap:12px;font-size:14px;color:var(--text-ink)">
            <span style="width:32px;height:32px;border-radius:50%;background:#ffffff;display:grid;place-items:center;flex-shrink:0;box-shadow:0 1px 4px rgba(27, 0, 103,.08)">${ICONS.idCard}</span>
            <span>NIK, the 16-digit number on your KTP</span>
          </div>
          <div style="display:flex;align-items:center;gap:12px;font-size:14px;color:var(--text-ink)">
            <span style="width:32px;height:32px;border-radius:50%;background:#ffffff;display:grid;place-items:center;flex-shrink:0;box-shadow:0 1px 4px rgba(27, 0, 103,.08)">${ICONS.hash}</span>
            <span>KK, your family card number</span>
          </div>
          <div style="display:flex;align-items:center;gap:12px;font-size:14px;color:var(--text-ink)">
            <span style="width:32px;height:32px;border-radius:50%;background:#ffffff;display:grid;place-items:center;flex-shrink:0;box-shadow:0 1px 4px rgba(27, 0, 103,.08)">${ICONS.clock}</span>
            <span>Register once after you install</span>
          </div>
        </div>

        <div style="background:var(--brand-primary-soft);border-radius:14px;padding:12px 14px;display:flex;align-items:center;gap:10px;color:var(--brand-primary-strong);font-size:13.5px;font-weight:600;line-height:1.4">
          <span style="flex-shrink:0;display:grid">${ICONS.globe}</span>
          <span>Visiting Indonesia? A travel eSIM works without NIK or KK.</span>
        </div>

        <button type="button" class="btn btn--primary btn--full" ${extra.next ? 'data-action="wni-ready"' : 'data-sheet-close'}>I have my NIK and KK</button>
        <button type="button" class="link-btn" style="justify-content:center;padding:4px 0 2px;font-size:14.5px" data-action="open-dest" data-dest="id">See travel eSIM for Indonesia</button>
      </div>
    `;
  } else if (sheetName === 'android-only') {
    html = `
      <div class="sheet-head"><h1 id="sheet-title">Android phones only</h1><button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button></div>
      <p style="font-size:14.5px;line-height:1.5;color:var(--text-secondary);margin-bottom:16px">
        Netra Card uses an Android app to write and switch eSIM profiles on the physical SIM chip. It doesn’t work with iPhone, because iOS blocks SIM write access.
      </p>
      <button type="button" class="btn btn--primary btn--full" data-sheet-close>Got it</button>
    `;
  } else if (sheetName === 'invoice') {
    const tx = state.transactions.find((t) => t.id === extra.txId) || state.transactions[0];
    html = `
      <div class="sheet-head"><div><h1 id="sheet-title">Invoice</h1><small style="font-size:13px;color:var(--text-secondary)">${tx.id}</small></div><button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button></div>
      <div class="card" style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px">
        <div class="summary-row"><span>Status</span><span class="badge ${tx.statusClass}">${tx.status}</span></div>
        <div class="summary-row"><span>Date</span><strong>${tx.date}</strong></div>
        <div class="summary-row"><span>Item</span><strong style="text-align:right">${escapeHtml(tx.title)}</strong></div>
        <div class="summary-row"><span>Payment</span><strong>${tx.method}</strong></div>
        <div class="summary-row is-total"><span>Total Paid</span><strong>${formatPrice(tx.amountIDR)}</strong></div>
      </div>
      <div class="active-esim-actions">
        <button type="button" class="btn btn--soft btn--sm" data-action="copy" data-copy="${tx.id}" data-label="Invoice ID copied">${ICONS.copy} Copy ID</button>
        <button type="button" class="btn btn--primary btn--sm" data-action="download-invoice">${ICONS.download} Save PDF</button>
      </div>
    `;
  } else if (sheetName === 'gift-date') {
    const first = recipientList(state.gift.recipients) || 'them';
    const year = state.gift.calYear;
    const month = state.gift.calMonth;
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const firstDayIdx = (new Date(year, month, 1).getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const todayIso = '2026-12-20';
    const isPrevDisabled = year < 2026 || (year === 2026 && month <= 11);

    let cellsHtml = '';
    for (let i = 0; i < firstDayIdx; i += 1) {
      cellsHtml += '<span></span>';
    }
    for (let day = 1; day <= daysInMonth; day += 1) {
      const iso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const isPast = iso < todayIso;
      const isToday = iso === todayIso;
      const isSelected = iso === state.gift.tempDate;
      const cls = isSelected ? 'is-selected' : isPast ? 'is-past' : isToday ? 'is-today' : '';
      cellsHtml += `<button type="button" class="gift-cal-day ${cls}" ${isPast ? 'disabled' : `data-action="gift-pick-day" data-date="${iso}"`}>${day}</button>`;
    }

    const timeSlots = [
      { id: '09:00', label: 'Morning · 09:00' },
      { id: '12:00', label: 'Noon · 12:00' },
      { id: '19:00', label: 'Evening · 19:00' },
    ];

    html = `
      <div class="sheet-head">
        <div>
          <h1 id="sheet-title">When should we email the gift?</h1>
          <small style="display:block;font-size:13.5px;color:var(--text-secondary);margin-top:2px">We email ${escapeHtml(first)} at the time you pick.</small>
        </div>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>

      <div class="gift-cal-card">
        <div class="gift-cal-head">
          <strong>${monthNames[month]} ${year}</strong>
          <div class="gift-cal-nav">
            <button type="button" aria-label="Previous month" ${isPrevDisabled ? 'disabled' : 'data-action="gift-cal-nav" data-dir="-1"'}>${ICONS.chevronLeft}</button>
            <button type="button" aria-label="Next month" data-action="gift-cal-nav" data-dir="1">${ICONS.chevronRight}</button>
          </div>
        </div>
        <div class="gift-cal-weekdays">
          <span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span><span>S</span>
        </div>
        <div class="gift-cal-grid">${cellsHtml}</div>
      </div>

      <div style="font-size:13.5px;font-weight:700;color:var(--text-secondary)">Time</div>
      <div class="gift-time-pills">
        ${timeSlots.map((slot) => {
          const active = state.gift.tempTime === slot.id;
          return `
            <button type="button" class="filter-pill ${active ? 'is-active' : ''}" data-action="gift-pick-time" data-time="${slot.id}">
              ${active ? `<span style="color:var(--brand-lime);display:grid">${ICONS.check}</span>` : ''} ${slot.label}
            </button>
          `;
        }).join('')}
      </div>

      <div class="gift-tz-note">
        ${ICONS.clock}
        <span>Jakarta time (WIB). You can change the date until it’s sent.</span>
      </div>

      <button type="button" class="btn btn--primary btn--full" data-action="gift-confirm-date">
        Schedule for ${formatGiftArrival(state.gift.tempDate, state.gift.tempTime)}
      </button>
    `;
  } else if (sheetName === 'esim-label') {
    const esim = getActiveEsim();
    const colors = ESIM_LABEL_COLORS;
    html = `
      <div class="sheet-head"><h1 id="sheet-title">Edit label</h1><button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button></div>
      <form id="esim-label-form" style="display:flex;flex-direction:column;gap:14px">
        <div class="field-group">
          <label for="esim-label-input">Label name</label>
          <input id="esim-label-input" class="input-box" required maxlength="24" value="${escapeHtml(esim.label)}">
        </div>
        <div style="display:flex;gap:10px;align-items:center">
          ${colors.map((c) => `
            <button type="button" style="width:32px;height:32px;border-radius:50%;background:${c};border:2.5px solid ${esim.labelBg === c ? 'var(--text-ink)' : 'transparent'}" data-action="set-esim-label-color" data-color="${c}" aria-label="Color ${c}"></button>
          `).join('')}
        </div>
        <button type="submit" class="btn btn--primary btn--full">Save label</button>
      </form>
    `;
  } else if (sheetName === 'shipping') {
    const a = state.shipping || { name: state.user.name, phone: '', street: '', city: '', postal: '' };
    const field = (id, label, value, attrs, error) => `
        <div class="field-group">
          <label for="${id}">${label}</label>
          <input id="${id}" class="input-box" required ${attrs} value="${escapeHtml(value)}">
          <span class="field-error">${error}</span>
        </div>`;
    html = `
      <div class="sheet-head"><h1 id="sheet-title">Shipping address</h1><button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button></div>
      <form id="shipping-form" style="display:flex;flex-direction:column;gap:12px">
        ${field('ship-name', 'Full name', a.name, 'minlength="2" autocomplete="name"', 'Enter the recipient’s name.')}
        ${field('ship-phone', 'Mobile number', a.phone, 'type="tel" inputmode="tel" pattern="[0-9+ ]{9,16}" autocomplete="tel" placeholder="0812 3456 7890"', 'Enter a mobile number the courier can call.')}
        ${field('ship-street', 'Street address', a.street, 'minlength="8" autocomplete="street-address" placeholder="Street, number, district"', 'Enter the street, number and district.')}
        <div style="display:grid;grid-template-columns:1.4fr 1fr;gap:12px">
          ${field('ship-city', 'City', a.city, 'minlength="3" autocomplete="address-level2"', 'Enter the city.')}
          ${field('ship-postal', 'Postal code', a.postal, 'inputmode="numeric" pattern="[0-9]{5}" autocomplete="postal-code"', 'Enter 5 digits.')}
        </div>
        <button type="submit" class="btn btn--primary btn--full">Save address</button>
      </form>
    `;
  } else if (sheetName === 'edit-profile') {
    html = `
      <div class="sheet-head"><h1 id="sheet-title">Edit profile</h1><button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button></div>
      <form id="edit-profile-form" style="display:flex;flex-direction:column;gap:12px">
        <div class="field-group"><label for="pf-name">Full name</label><input id="pf-name" class="input-box" required minlength="2" value="${escapeHtml(state.user.name)}"></div>
        <div class="field-group"><label for="pf-email">Email</label><input id="pf-email" type="email" class="input-box" required value="${escapeHtml(state.user.email)}"><span class="mail-hint" data-mail-hint="pf-email"></span></div>
        <button type="submit" class="btn btn--primary btn--full">Save changes</button>
      </form>
    `;
  } else if (sheetName === 'data-alert') {
    const a = state.dataAlert;
    html = `
      <div class="sheet-head" style="margin-bottom:6px">
        <h1 id="sheet-title">Data alerts</h1>
        <button type="button" class="sheet-close-btn" aria-label="Close" data-sheet-close>${ICONS.x}</button>
      </div>
      <p class="alert-copy">We’ll send a notification before an eSIM runs out of data.</p>
      <label class="alert-row">
        <span><strong>Warn me when data is low</strong><small>For all your eSIMs</small></span>
        <input type="checkbox" class="toggle-switch" data-action="toggle-data-alert" ${a.on ? 'checked' : ''}>
      </label>
      ${a.on ? `
        <p class="overline">NOTIFY ME AT</p>
        <div class="alert-levels" role="group" aria-label="Notify me at">
          ${[30, 20, 10].map((n) => `<button type="button" class="filter-pill ${a.pct === n ? 'is-active' : ''}" aria-pressed="${a.pct === n}" data-action="set-data-alert" data-pct="${n}">${n}% left</button>`).join('')}
        </div>
        <p class="alert-copy">On a 10 GB plan, that’s ${a.pct / 10} GB left.</p>
        ${state.signedIn
          ? `<button type="button" class="btn btn--secondary btn--full" data-action="preview-data-alert">${ICONS.bell} Send a test notification</button>
             <button type="button" class="link-btn alert-phone" data-action="push-phone-home">See it on the phone’s home screen</button>`
          : '<p class="alert-copy">Sign in to get these alerts for your eSIMs.</p>'}
      ` : '<p class="alert-copy">You won’t be warned before your data runs out.</p>'}
      ${state.signedIn && currentRoute().screen !== 'notifications' ? '<button type="button" class="link-btn alert-all" data-action="see-notifications">See all notifications</button>' : ''}
    `;
  } else if (sheetName === 'promo-claimed') {
    const claimed = state.promo.lastClaimed || state.promo.claimed.find((c) => c.isFreeEsim) || {
      title: 'eSIM Telkomsel Perdana 3GB, 30 Hr',
      esimNumber: '081234567890',
      data: '3GB',
      validity: '30 Days',
      activateBefore: 'Jan 31, 2027',
    };
    html = `
      <div style="text-align:center;display:flex;flex-direction:column;align-items:center;gap:8px;padding-top:4px">
        <div class="promo-claimed-seal" aria-hidden="true">
          <svg width="78" height="78" viewBox="0 0 80 80" fill="none">
            <path d="M40 4l7.8 5.2 9.4-1.1 4.1 8.5 8.5 4.1-1.1 9.4L74 38l-5.2 7.8 1.1 9.4-8.5 4.1-4.1 8.5-9.4-1.1L40 72l-7.8-5.2-9.4 1.1-4.1-8.5-8.5-4.1 1.1-9.4L6 38l5.2-7.8-1.1-9.4 8.5-4.1 4.1-8.5 9.4 1.1L40 4Z" fill="#7ee2be"/>
            <circle cx="40" cy="38" r="24" fill="#59d2a6" fill-opacity="0.45"/>
            <path d="M30 38.5l6.8 6.8L51 31" stroke="#ffffff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </div>
        <h1 id="sheet-title" style="font-size:22px;font-weight:900;color:var(--text-ink)">Voucher Claimed!</h1>
        <p style="font-size:13.5px;color:var(--text-secondary);margin-bottom:8px">Your free data package has been claimed successfully</p>

        <div class="card" style="width:100%;background:var(--surface-bg);text-align:left;display:flex;flex-direction:column;gap:10px;margin-bottom:14px">
          <div>
            <strong style="display:block;font-size:15.5px;font-weight:900;color:var(--text-ink)">${escapeHtml(claimed.title)}</strong>
            <span class="badge badge--lime" style="margin-top:6px">Redeemed</span>
          </div>
          <div class="purchase-row"><span>Full Name</span><strong>${escapeHtml(state.user.name)}</strong></div>
          <div class="purchase-row"><span>Email</span><strong>${escapeHtml(state.user.email)}</strong></div>
          <div class="purchase-row"><span>eSIM Number</span><strong>${escapeHtml(claimed.esimNumber)}</strong></div>
          <div class="purchase-row"><span>Data</span><strong>${escapeHtml(claimed.data)}</strong></div>
          <div class="purchase-row"><span>Validity</span><strong>${escapeHtml(claimed.validity)}</strong></div>
          <small style="font-size:11.5px;color:var(--text-tertiary);margin-top:2px">* Must be activated before ${escapeHtml(claimed.activateBefore)}</small>
        </div>

        <button type="button" class="btn btn--primary btn--full" data-action="promo-go-my-esim">View My eSIM</button>
      </div>
    `;
  }

  openSheet(html);
}

// ============================================================================
// MAIN RENDER LOOP
// ============================================================================
const TAB_SCREENS = new Set(['home', 'promo', 'my-esim', 'netra-card', 'profile']);
const LIGHT_STATUSBAR_SCREENS = new Set(['splash', 'onboarding', 'home', 'usage', 'tripsync', 'tripsync-trip', 'tripsync-invite', 'tripsync-lock', 'tripsync-new', 'phone-home']);

// ============================================================================
// Infinite, always-on promo carousel (Home): clone-based loop + autoplay,
// pauses while the user touches / drags / hovers, mouse drag-to-scroll, dots.
// ============================================================================
let carouselTimer = null;

function initBannerCarousel() {
  clearInterval(carouselTimer);
  carouselTimer = null;
  const car = viewport.querySelector('.banner-carousel');
  if (!car || car.dataset.loop === '1') return;
  const originals = [...car.querySelectorAll('.promo-banner')];
  const n = originals.length;
  if (n < 2) return;
  car.dataset.loop = '1';

  const makeClone = (el) => {
    const c = el.cloneNode(true);
    c.classList.add('is-clone');
    c.setAttribute('aria-hidden', 'true');
    c.tabIndex = -1;
    return c;
  };
  originals.forEach((el) => car.insertBefore(makeClone(el), originals[0]));
  originals.forEach((el) => car.appendChild(makeClone(el)));

  const slides = () => [...car.querySelectorAll('.promo-banner')];
  const padLeft = () => parseFloat(getComputedStyle(car).paddingLeft) || 0;
  const posOf = (i) => slides()[i].offsetLeft - padLeft();
  const step = () => posOf(1) - posOf(0);
  const setLen = () => step() * n;
  const startPos = () => posOf(n);

  // dots
  const dots = document.createElement('div');
  dots.className = 'banner-dots';
  dots.setAttribute('aria-hidden', 'true');
  dots.innerHTML = originals.map(() => '<i></i>').join('');
  car.after(dots);
  const setDot = () => {
    const idx = Math.round((car.scrollLeft - startPos()) / step());
    const active = ((idx % n) + n) % n;
    [...dots.children].forEach((d, k) => d.classList.toggle('is-active', k === active));
  };

  const place = () => { car.style.scrollSnapType = 'none'; car.scrollLeft = startPos(); car.style.scrollSnapType = ''; setDot(); };
  place();

  // silently jump from a clone to its twin once scrolling has settled
  const settle = () => {
    const s = step();
    const x = car.scrollLeft;
    const lo = startPos();
    const hi = lo + setLen();
    if (x < lo - s * 0.5 || x >= hi - s * 0.5) {
      car.style.scrollSnapType = 'none';
      car.scrollLeft = x < lo ? x + setLen() : x - setLen();
      car.style.scrollSnapType = '';
    }
    setDot();
  };
  let settleT = null;
  car.addEventListener('scroll', () => {
    setDot();
    clearTimeout(settleT);
    settleT = setTimeout(settle, 140);
  }, { passive: true });
  if ('onscrollend' in window) car.addEventListener('scrollend', settle);

  // pause logic
  let pausedUntil = 0;
  const pause = (ms = 4500) => { pausedUntil = performance.now() + ms; };
  car.addEventListener('touchstart', () => pause(6000), { passive: true });
  car.addEventListener('wheel', () => pause(6000), { passive: true });
  car.addEventListener('pointerenter', () => pause(3000));

  // mouse drag-to-scroll (touch already scrolls natively)
  let drag = null;
  let dragged = false;
  car.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    drag = { x: e.clientX, left: car.scrollLeft };
    dragged = false;
  });
  window.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const dx = (e.clientX - drag.x) / FIT;
    if (!dragged && Math.abs(dx) > 6) {
      dragged = true;
      car.style.scrollSnapType = 'none';
      car.classList.add('is-dragging');
    }
    if (dragged) { car.scrollLeft = drag.left - dx; pause(6000); }
  });
  const endDrag = () => {
    if (!drag) return;
    const wasDragged = dragged;
    drag = null;
    if (!wasDragged) return;
    car.classList.remove('is-dragging');
    const target = Math.round((car.scrollLeft - startPos()) / step()) * step() + startPos();
    car.style.scrollSnapType = '';
    car.scrollTo({ left: target, behavior: 'smooth' });
  };
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  car.addEventListener('click', (e) => {
    if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; }
  }, true);

  // autoplay
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    carouselTimer = setInterval(() => {
      if (!car.isConnected) { clearInterval(carouselTimer); carouselTimer = null; return; }
      if (document.hidden || drag || performance.now() < pausedUntil || sheetDialog.open) return;
      if (finishActiveTransition) return;
      car.scrollTo({ left: Math.round(car.scrollLeft / step()) * step() + step(), behavior: 'smooth' });
    }, 3800);
  }
}

// Safari di iPhone melompat ke atas saat isi layar ditulis ulang, jadi posisi
// disimpan selama yang digambar masih layar yang sama.
let renderedRoute = null;

// pindah nama di kartu ucapan tidak menutup keyboard yang sedang terbuka
document.addEventListener('mousedown', (e) => {
  if (document.activeElement?.id === 'gift-msg' && e.target.closest?.('[data-action="gift-preview"]')) e.preventDefault();
});

// ============================================================================
// GUEST vs AKUN: yang milik akun tidak boleh terlihat saat keluar
// ============================================================================
const signInCard = (heading, body) => `
  <div class="card" style="text-align:center;padding:32px 20px;display:flex;flex-direction:column;align-items:center;gap:12px">
    <span style="width:56px;height:56px;border-radius:18px;background:var(--brand-primary-soft);color:var(--brand-primary-strong);display:grid;place-items:center">${ICONS.user}</span>
    <h3 style="font-size:18px;font-weight:800">${heading}</h3>
    <p style="font-size:14px;color:var(--text-secondary)">${body}</p>
    <button type="button" class="btn btn--primary btn--sm btn--full" data-action="open-sheet" data-sheet="login">Log in or sign up</button>
  </div>`;

const MY_ESIM_GATE = ['My eSIM', 'Sign in to see your eSIMs', 'Your eSIMs, data usage and gifts show up here after you sign in.'];
const TRIPSYNC_GATE = ['TripSync', 'Sign in to plan trips', 'Your trips and invitations are saved to your account.'];
const ACCOUNT_SCREENS = {
  'my-esim': MY_ESIM_GATE,
  'esim-detail': MY_ESIM_GATE,
  'received-detail': MY_ESIM_GATE,
  'sent-detail': MY_ESIM_GATE,
  usage: MY_ESIM_GATE,
  topup: MY_ESIM_GATE,
  transactions: ['Transactions', 'Sign in to see your orders', 'Receipts and invoices are kept with your account.'],
  notifications: ['Notifications', 'Sign in to see notifications', 'Order updates and data warnings are sent to your account.'],
  tripsync: TRIPSYNC_GATE,
  'tripsync-trip': TRIPSYNC_GATE,
};

function renderSignInGate([title, heading, body]) {
  return `
    <div class="nav-bar">
      ${state.stack.length > 1 ? `<button type="button" class="icon-btn" aria-label="Back" data-action="back">${ICONS.chevronLeft}</button>` : '<div class="nav-spacer"></div>'}
      <div class="nav-title">${title}</div>
      <div class="nav-spacer"></div>
    </div>
    <div class="screen-body">${signInCard(heading, body)}</div>`;
}

// Keranjang, alamat, dan voucher milik akun disimpan saat keluar; guest mulai dari kosong.
// Saat masuk lagi keduanya digabung, dan hanya pilihan guest yang tetap tercentang
// supaya total yang tadi dilihat tidak tiba-tiba membengkak.
let parked = null;
function setSignedIn(on) {
  if (on === state.signedIn) return;
  state.signedIn = on;
  if (!on) {
    parked = { cart: state.cart, shipping: state.shipping, lastOrder: state.lastOrder, claimed: state.promo.claimed };
    state.cart = [];
    state.shipping = null;
    state.lastOrder = null;
    state.promo.claimed = [];
  } else if (parked) {
    const guestCart = state.cart;
    state.cart = parked.cart;
    if (guestCart.length) state.cart.forEach((i) => { i.selected = false; });
    [...guestCart].reverse().forEach(addToCart);
    state.shipping = state.shipping || parked.shipping;
    state.lastOrder = state.lastOrder || parked.lastOrder;
    state.promo.claimed = [...state.promo.claimed, ...parked.claimed];
    parked = null;
  }
}

function render() {
  const route = currentRoute();
  const { screen } = route;
  const sameScreen = route === renderedRoute;
  const keepTop = sameScreen ? viewport.scrollTop : 0;
  const keepStrips = sameScreen ? [...viewport.querySelectorAll('.filter-strip')].map((s) => s.scrollLeft) : [];
  renderedRoute = route;
  if (isTripSyncScreen(screen)) state.tripBuy = null;

  statusbar.dataset.theme = LIGHT_STATUSBAR_SCREENS.has(screen) ? 'light' : 'dark';
  homeIndicator.dataset.theme = screen === 'splash' || screen === 'phone-home' ? 'light' : 'dark';

  const showTabs = TAB_SCREENS.has(screen);
  tabbar.classList.toggle('is-hidden', !showTabs);
  if (showTabs) {
    for (const btn of tabbar.querySelectorAll('.tab-item')) {
      if (btn.dataset.tab === screen) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    }
  }

  const authBtn = document.getElementById('toggle-auth-btn');
  if (authBtn) {
    authBtn.classList.toggle('is-guest', !state.signedIn);
    authBtn.innerHTML = `<span class="dot"></span> ${state.signedIn ? `Signed in: ${state.user.firstName}` : 'Guest mode'}`;
  }
  const curBtn = document.getElementById('toggle-currency-btn');
  if (curBtn) curBtn.textContent = state.currency;

  for (const btn of document.querySelectorAll('.proto-flow-btn')) {
    const j = btn.dataset.jump;
    const active = j === screen
      || (j === 'splash' && !state.returning && ['splash', 'onboarding', 'phone-check'].includes(screen))
      || (j === 'splash-returning' && state.returning && screen === 'splash')
      || (j === 'home' && ['search', 'plans', 'plan-detail', 'checkout', 'payment', 'success', 'install'].includes(screen))
      || (j === 'tripmix' && screen === 'tripmix-match')
      || (j === 'tripsync' && screen === 'tripsync-trip')
      || (j === 'indonesia' && screen === 'pick-number')
      || (j === 'my-esim' && ['esim-detail', 'received-detail', 'sent-detail', 'usage', 'topup'].includes(screen));
    btn.classList.toggle('is-active', active);
  }

  const renderers = {
    splash: renderSplash,
    onboarding: renderOnboarding,
    home: renderHome,
    search: renderSearch,
    plans: renderPlans,
    'plan-detail': renderPlanDetail,
    'gift-details': renderGiftDetails,
    checkout: renderCheckout,
    payment: renderPayment,
    success: renderSuccess,
    install: renderInstall,
    tripmix: renderTripMix,
    'tripmix-match': renderTripMixMatch,
    tripsync: () => renderTripSyncEmbed('tripsync', state.tripResume === 'tripsync'),
    'tripsync-trip': () => renderTripSyncEmbed('tripsync-trip', state.tripResume === 'tripsync-trip'),
    'tripsync-invite': () => renderTripSyncEmbed('tripsync-invite', state.tripResume === 'tripsync-invite'),
    'phone-home': renderPhoneHome,
    'tripsync-lock': () => renderTripSyncEmbed('tripsync-lock', state.tripResume === 'tripsync-lock'),
    'tripsync-new': () => renderTripSyncEmbed('tripsync-new', state.tripResume === 'tripsync-new'),
    indonesia: renderIndonesia,
    'pick-number': renderPickNumber,
    'my-esim': renderMyEsim,
    'esim-detail': renderEsimDetail,
    'received-detail': renderReceivedDetail,
    'sent-detail': renderSentDetail,
    usage: renderUsage,
    topup: renderTopup,
    cart: renderCart,
    promo: renderPromoCode,
    'netra-card': renderNetraCard,
    profile: renderProfile,
    transactions: renderTransactions,
    notifications: renderNotifications,
    'how-it-works': renderHowItWorks,
    'phone-check': renderPhoneCheck,
  };

  if (screen === 'payment') {
    const pm = getPaymentMethod();
    state.countdownSec = pm.type === 'qris' ? 899 : 3592;
  } else if (screen === 'pick-number') {
    state.countdownSec = 582;
  }

  viewport.innerHTML = !state.signedIn && ACCOUNT_SCREENS[screen]
    ? renderSignInGate(ACCOUNT_SCREENS[screen])
    : (renderers[screen] || renderHome)();
  initBannerCarousel();
  filterSent();
  syncGiftPreview(screen === 'gift-details' ? document.getElementById('gift-card-slot') : null, screen === 'gift-details' ? giftCardProps() : null);
  viewport.querySelectorAll('.filter-strip').forEach((s, i) => { if (keepStrips[i]) s.scrollLeft = keepStrips[i]; });
  const themeStrip = document.getElementById('gift-theme-strip');
  const themeOn = themeStrip?.querySelector('.is-active');
  if (themeOn) themeStrip.scrollLeft = themeOn.offsetLeft - (themeStrip.clientWidth - themeOn.offsetWidth) / 2;
  if (sameScreen) viewport.scrollTop = keepTop;
  syncGiftReveal(screen);
  if (screen === 'received-detail' && !state.giftSeen) {
    state.giftSeen = true;
    setTimeout(() => { if (currentRoute().screen === 'received-detail') openReceivedGift(); }, 420);
  }

  if (screen === 'payment') {
    const pm = getPaymentMethod();
    startCountdown(pm.type === 'qris' ? 899 : 3592);
  } else if (screen === 'pick-number') {
    startCountdown(582);
  }
}

// ============================================================================
// PAYMENT COMPLETION HELPER
// ============================================================================
// Struk dicatat saat bayar, supaya detail eSIM menampilkan pembelian yang sebenarnya
const makeReceipt = (orderId, total) => ({
  orderId,
  txId: `MT-20261220-${Math.floor(10000 + Math.random() * 89999)}`,
  boughtAt: 'Sun, 20 Dec 2026 · 09:41',
  paidWith: getPaymentMethod().name,
  total,
});

function completePayment() {
  const sum = getCheckoutSummary();
  const orderId = `NTX-20261220-${String(Math.floor(1000 + Math.random() * 8999))}`;
  state.lastOrder = { id: orderId, title: sum.title, spec: sum.spec, total: sum.total, mode: state.checkoutMode };
  if (state.checkoutMode === 'gift' && state.pw.buyFor === 'Yoga') { state.pw.yoga = 'paid'; state.pw.buyFor = null; }
  state.transactions.unshift({
    id: orderId,
    month: 'DECEMBER 2026',
    icon: state.checkoutMode === 'topup' ? 'plus' : state.checkoutMode === 'gift' ? 'gift' : state.checkoutMode === 'netra-card' ? 'truck' : 'sim',
    date: 'Just now · ' + (getPaymentMethod().shortName || getPaymentMethod().name),
    title: `${sum.title} · ${sum.spec}`,
    amountIDR: sum.total,
    status: 'Paid',
    method: getPaymentMethod().name,
    statusClass: 'badge--success',
  });
  if (needsShipping() && state.shipping) {
    const qty = state.checkoutMode === 'netra-card' ? state.ncQty : cartUnits(cardLines());
    state.lastOrder.shipping = { ...state.shipping };
    state.ncShipment = { id: orderId, qty, ...state.shipping };
  }
  if (state.checkoutMode === 'topup') {
    const esim = getActiveEsim();
    const opt = getTopupOption();
    if (esim.sentId) {
      const sent = findSentGift(esim.sentId);
      sent.quotaGB += opt.gb;
      sent.days += opt.days;
      sent.extraGB = (sent.extraGB || 0) + opt.gb;
    } else if (esim.gift) {
      const gift = giftById(esim.giftId);
      gift.total += opt.gb;
      gift.left += opt.gb;
      gift.days += opt.days;
    } else {
      esim.quotaTotalGB += opt.gb;
      esim.quotaLeftGB += opt.gb;
      esim.daysLeft += opt.days;
      esim.lastPlan = { gb: opt.gb, days: opt.days, price: opt.price };
    }
    if (esim.gift) {
      state.lastOrder.topupFor = { who: esim.who, tag: esim.tag };
      state.myEsimTab = 'sent';
    }
  } else if (state.checkoutMode === 'gift') {
    const g = state.gift;
    const draft = state.giftDraft || planBase(getPlan());
    const arrives = g.scheduleType === 'later' ? formatGiftArrival(g.scheduleDate, g.scheduleTime) : '';
    state.lastOrder.recipients = g.recipients.map((r) => ({ ...r }));
    state.lastOrder.arrives = arrives;
    state.myEsimTab = 'sent';
    state.sentGifts.unshift(...giftEntries({ ...draft, recipients: g.recipients, arrives }));
  } else if (state.checkoutMode === 'cart') {
    state.lastOrder.lines = state.cart.filter((i) => i.selected);
    fulfilCartOrder(state.lastOrder.lines, makeReceipt(orderId, sum.total));
    state.cart = state.cart.filter((i) => !i.selected);
  } else if (state.checkoutMode === 'single' || state.checkoutMode === 'tripmix') {
    const p = getPlan();
    const isTm = state.checkoutMode === 'tripmix';
    const newEsim = {
      id: `esim-${Date.now()}`,
      name: `${sum.title} eSIM`,
      label: sum.title,
      labelBg: '#c9f3e4',
      countries: isTm && state.tripmix.countries.length ? state.tripmix.countries : p.countries,
      primary: true,
      status: 'Active',
      quotaTotalGB: isTm ? (state.tripmix.dataGB + 5) : p.quotaGB,
      quotaLeftGB: isTm ? (state.tripmix.dataGB + 5) : p.quotaGB,
      usedTodayMB: 0,
      daysTotal: isTm ? (state.tripmix.days + 1) : p.days,
      daysLeft: isTm ? (state.tripmix.days + 1) : p.days,
      until: demoUntil(isTm ? state.tripmix.days + 1 : p.days),
      iccid: '8981 0020 2721 8840 019',
      category: 'for-me',
      receipt: makeReceipt(orderId, sum.total),
    };
    newEsim.lastPlan = { gb: newEsim.quotaTotalGB, days: newEsim.daysTotal, price: p.priceIDR };
    state.lastOrder.esimId = newEsim.id;
    state.lastOrder.prevPrimaryId = state.esims.find((x) => x.primary)?.id;
    state.esims.forEach((x) => { x.primary = false; });
    state.esims.unshift(newEsim);
    state.activeEsimId = newEsim.id;
  }
  // bought from a TripSync trip: remember it so the trip can show the new status
  const trip = state.tripBuy;
  const mode = state.checkoutMode;
  if (trip && ((mode === 'single' && !trip.forName) || (mode === 'gift' && trip.forName))) {
    state.lastOrder.trip = trip.tripName;
    if (mode === 'single') {
      const mine = state.esims.find((e) => e.id === state.lastOrder.esimId);
      if (mine) mine.label = trip.tripName.slice(0, 24);
    }
    try { sessionStorage.setItem('netra-ts-bought', JSON.stringify({ who: trip.forId, kind: mode === 'gift' ? 'gift' : 'bought' })); } catch (_) {}
    state.tripBuy = null;
  }
  navigate('success');
}

// ============================================================================
// EVENT DELEGATION
// ============================================================================
/* ---------- Theme: default | glass ---------- */
function setTheme(t, { silent = false } = {}) {
  // Default disembunyikan dulu: apa pun selain Dark tampil sebagai Glass
  const next = t === 'dark' ? 'dark' : 'glass';
  document.documentElement.setAttribute('data-theme', next);
  try { localStorage.setItem('netra-theme', next); } catch (_) {}
  for (const b of document.querySelectorAll('[data-set-theme]')) {
    b.setAttribute('aria-pressed', String(b.dataset.setTheme === next));
  }
  try {
    const f = document.getElementById('ts-embed');
    const d = f && f.contentDocument && f.contentDocument.documentElement;
    if (d) { if (next === 'dark') d.setAttribute('data-theme', 'dark'); else d.removeAttribute('data-theme'); }
  } catch (_) {}
  for (const el of document.querySelectorAll('[data-theme-label]')) el.textContent = THEME_LABELS[next];
  for (const o of document.querySelectorAll('[data-theme-opt]')) {
    const on = o.dataset.themeOpt === next;
    o.classList.toggle('is-selected', on);
    const r = o.querySelector('.opt-radio');
    if (r) r.innerHTML = on ? ICONS.check : '';
  }
  if (!silent) showToast({ glass: 'Glass theme on', dark: 'Dark theme on', default: 'Default theme on' }[next]);
}
setTheme(document.documentElement.getAttribute('data-theme') || 'glass', { silent: true });
window.addEventListener('storage', (e) => { if (e.key === 'netra-theme') setTheme(e.newValue, { silent: true }); });

document.addEventListener('click', (e) => {
  const jumpBtn = e.target.closest('[data-jump]');
  if (jumpBtn) {
    const target = jumpBtn.dataset.jump;
    // journey lain kembali ke akun Raka, kecuali guest-nya dipilih sendiri lewat tombol
    if (state.guestByFlow && target !== 'splash') { setSignedIn(true); state.guestByFlow = false; }
    if (target === 'splash' || target === 'splash-returning') {
      state.obSlide = 0;
      state.returning = target === 'splash-returning';
      navigate('splash', {}, 'reset');
      return;
    }
    navigate(target, {}, 'reset');
    return;
  }

  const themeBtn = e.target.closest('[data-set-theme]');
  if (themeBtn) {
    setTheme(themeBtn.dataset.setTheme);
    return;
  }

  const protoAct = e.target.closest('[data-proto-action]');
  if (protoAct) {
    if (protoAct.dataset.protoAction === 'toggle-auth') {
      state.guestByFlow = false;
      setSignedIn(!state.signedIn);
      showToast(state.signedIn ? `Signed in as ${state.user.name}` : 'Switched to Guest mode');
      render();
    } else if (protoAct.dataset.protoAction === 'toggle-currency') {
      state.currency = state.currency === 'IDR' ? 'USD' : 'IDR';
      showToast(`Currency switched to ${state.currency}`);
      render();
    }
    return;
  }

  const tabBtn = e.target.closest('[data-tab], [data-tab-jump]');
  if (tabBtn) {
    const t = tabBtn.dataset.tab || tabBtn.dataset.tabJump;
    if (currentRoute().screen !== t) navigate(t, {}, 'tab');
    return;
  }

  if (e.target.closest('[data-sheet-close]')) {
    closeSheet();
    return;
  }

  const el = e.target.closest('[data-action]');
  if (!el) return;
  const action = el.dataset.action;

  switch (action) {
    case 'pw-phase':
      state.pw.phase = el.dataset.phase;
      for (const b of document.querySelectorAll('.pw-seg [data-phase]')) b.setAttribute('aria-pressed', String(b.dataset.phase === state.pw.phase));
      render();
      viewport.scrollTo({ top: 0, behavior: "smooth" });
      break;
    case 'pw-trips':
      state.pw.trips = Number(el.dataset.n) === 2 ? 2 : 1;
      for (const b of document.querySelectorAll('.pw-seg--n [data-n]')) b.setAttribute('aria-pressed', String(Number(b.dataset.n) === state.pw.trips));
      render();
      viewport.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    case 'pw-slide': {
      const track = el.closest('.pw-car')?.querySelector('.pw-car-track');
      const slide = track?.children[Number(el.dataset.i)];
      if (track && slide) track.scrollTo({ left: slide.offsetLeft - track.offsetLeft, behavior: 'smooth' });
      break;
    }
    case 'pw-open-trip':
      setTripEntry(el.dataset.trip);
      navigate('tripsync-trip');
      break;
    case 'pw-gift-detail':
      state.activeEsimId = `gift-${el.dataset.gift}`;
      navigate('esim-detail');
      break;
    case 'pw-gift-remind':
      showToast(`Reminder sent to ${giftById(el.dataset.gift).name}`);
      break;
    case 'pw-gift-topup':
      closeSheet();
      state.activeEsimId = `gift-${el.dataset.gift}`;
      state.selectedTopupPlan = 'same';
      navigate('topup');
      break;
    case 'sent-topup':
      state.activeEsimId = `sent-${el.dataset.id}`;
      state.selectedTopupPlan = 'same';
      navigate('topup');
      break;
    case 'sent-chip': {
      const label = el.dataset.sentChip;
      state.sentQuery = state.sentQuery.trim().toLowerCase() === label.toLowerCase() ? '' : label;
      const input = document.getElementById('sent-search');
      if (input) input.value = state.sentQuery;
      filterSent();
      break;
    }
    case 'pw-see-all':
      state.myEsimTab = 'for-me';
      state.myEsimFilter = 'Active';
      navigate('my-esim', {}, 'tab');
      break;
    case 'pw-active':
      state.pw.n = Number(el.dataset.n);
      for (const b of document.querySelectorAll('.pw-seg--a [data-n]')) b.setAttribute('aria-pressed', String(Number(b.dataset.n) === state.pw.n));
      render();
      break;
    case 'pw-gifts':
      state.pw.gifts = el.dataset.on === '1';
      for (const b of document.querySelectorAll('.pw-seg--g [data-on]')) b.setAttribute('aria-pressed', String((b.dataset.on === '1') === state.pw.gifts));
      render();
      viewport.scrollTo({ top: 0, behavior: 'smooth' });
      break;
    case 'pw-sheet':
      openSheet(renderBantuSheet(ICONS));
      break;
    case 'pw-remind':
      showToast(`Reminder sent to ${el.dataset.who} on WhatsApp`);
      break;
    case 'pw-buy-for':
      closeSheet();
      state.pw.buyFor = 'Yoga';
      openGiftFlow(planBase(getPlan('jp-kr-tw-5g')), { recipients: [{ name: 'Yoga Pratama', email: 'yoga@email.com' }] });
      break;
    case 'pw-link-yoga':
      closeSheet();
      state.pw.yoga = 'link';
      render();
      showToast('Buy link sent to Yoga on WhatsApp');
      break;
    case 'pw-hide':
      state.pw.hide = el.dataset.on === '1';
      render();
      break;
    case 'pw-new-trip':
      setNewTripHash(newTripHash(state.tripmix));
      navigate('tripsync-new');
      break;
    case 'go':
      if (el.dataset.target === 'install') state.installStep = 0;
      if (el.dataset.countries) state.selectedCountries = el.dataset.countries.split(',');
      // belum pilih negara? daftar paket belum ada isinya, jadi pilih dulu
      navigate(el.dataset.target === 'plans' && !state.selectedCountries.length ? 'search' : el.dataset.target);
      break;
    case 'back':
      goBack();
      break;
    case 'jump-home':
      navigate('home', {}, 'reset');
      break;
    case 'ob-next':
      if (state.obSlide < 2) {
        state.obSlide += 1;
        performTransition(() => render(), 'forward');
      } else {
        navigate('phone-check');
      }
      break;
    case 'toggle-dest-country': {
      const id = el.dataset.id;
      const isChipRemove = el.classList.contains('chip-x');
      const hadQuery = Boolean(state.searchQuery.trim());
      if (state.selectedCountries.includes(id)) {
        state.selectedCountries = state.selectedCountries.filter((x) => x !== id);
      } else {
        state.selectedCountries.push(id);
        if (hadQuery && !isChipRemove) state.searchQuery = '';
      }
      render();
      if (hadQuery && !isChipRemove && !state.searchQuery) {
        const inp = document.getElementById('dest-search-input');
        if (inp) {
          inp.value = '';
          inp.focus();
        }
      }
      break;
    }
    case 'filter-region': {
      const reg = el.dataset.region;
      if (reg === 'World') {
        state.selectedRegion = null;
      } else {
        state.selectedRegion = state.selectedRegion === reg ? null : reg;
      }
      render();
      document.getElementById('country-list-anchor')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      break;
    }
    case 'clear-region-filter':
      state.selectedRegion = null;
      render();
      break;
    case 'open-dest':
      state.selectedCountries = [el.dataset.dest];
      navigate('plans');
      break;
    case 'open-plan':
      state.compareMode = false;
      state.selectedPlanId = el.dataset.planId;
      navigate('plan-detail');
      break;
    case 'open-sheet':
      if (el.dataset.sheet === 'tm-data') state.tripmix.tempDataGB = state.tripmix.dataGB || 20;
      if (el.dataset.sheet === 'tm-days') state.tripmix.tempDays = state.tripmix.days || 14;
      if (el.dataset.sheet === 'sort') state.tempSort = state.planSort;
      if (el.dataset.sheet === 'currency') state.tempCurrency = state.currency;
      if (el.dataset.sheet === 'vouchers') state.tempVoucher = state.appliedVoucher || 'NETRA10';
      openNamedSheet(el.dataset.sheet);
      break;
    case 'open-countries-sheet':
      state.cb06Search = '';
      state.cb06PlanId = el.dataset.planId || 'asia-13-5g';
      state.cb06FromCompare = el.dataset.fromCompare === '1';
      openNamedSheet('countries-detail', { planId: state.cb06PlanId });
      break;
    case 'back-to-compare-sheet':
      openNamedSheet('compare');
      break;
    case 'open-coverage-sheet':
      openNamedSheet('coverage', { planId: el.dataset.planId });
      break;
    case 'quick-filter-days': {
      const d = Number(el.dataset.days);
      state.planFilterDays = state.planFilterDays === d ? 0 : d;
      render();
      break;
    }
    case 'set-filter-data': {
      const v = Number(el.dataset.val);
      state.planFilterDataMin = state.planFilterDataMin === v ? 0 : v;
      openNamedSheet('filters');
      render();
      break;
    }
    case 'set-filter-days': {
      const v = Number(el.dataset.val);
      state.planFilterDays = state.planFilterDays === v ? 0 : v;
      openNamedSheet('filters');
      render();
      break;
    }
    case 'reset-filters':
      state.planFilterDataMin = 0;
      state.planFilterDays = 0;
      state.planFilterBudgetMax = 300000;
      state.planFilter5G = false;
      state.planFilterHotspot = false;
      openNamedSheet('filters');
      render();
      break;
    case 'pick-temp-sort':
      state.tempSort = el.dataset.val;
      openNamedSheet('sort');
      break;
    case 'apply-sort':
      state.planSort = state.tempSort;
      closeSheet();
      render();
      break;
    case 'pick-temp-currency':
      state.tempCurrency = el.dataset.val;
      openNamedSheet('currency');
      break;
    case 'pick-temp-theme': {
      state.tempTheme = el.dataset.val;
      for (const o of document.querySelectorAll('[data-theme-opt]')) {
        const on = o.dataset.themeOpt === state.tempTheme;
        o.classList.toggle('is-selected', on);
        const r = o.querySelector('.opt-radio');
        if (r) r.innerHTML = on ? ICONS.check : '';
      }
      break;
    }
    case 'apply-theme':
      closeSheet();
      setTheme(state.tempTheme || currentTheme());
      break;
    case 'apply-currency':
      state.currency = state.tempCurrency;
      closeSheet();
      showToast(`Prices shown in ${state.currency}`);
      render();
      break;
    case 'toggle-compare-mode': {
      state.compareMode = !state.compareMode;
      if (state.compareMode) {
        const exactIds = getExactPlanIds();
        const avail = getFilteredPlans().filter((p) => exactIds.has(p.id));
        const valid = state.compareIds.filter((id) => avail.some((p) => p.id === id));
        if (valid.length === 0) {
          const best = avail.find((p) => p.badge === 'Best value') || avail[0];
          state.compareIds = best ? [best.id] : [];
        } else {
          state.compareIds = valid.slice(0, 1);
        }
      }
      render();
      break;
    }
    case 'toggle-compare-id': {
      const pid = el.dataset.planId;
      const avail = getFilteredPlans();
      state.compareIds = state.compareIds.filter((id) => avail.some((p) => p.id === id));
      if (state.compareIds.includes(pid)) {
        state.compareIds = state.compareIds.filter((x) => x !== pid);
      } else if (state.compareIds.length < 2) {
        state.compareIds.push(pid);
      } else {
        showToast('You can compare 2 plans. Remove one first.');
      }
      render();
      break;
    }
    case 'add-plan-to-cart':
      closeSheet();
      addPlanToCart();
      render();
      break;
    case 'buy-plan-now':
      state.checkoutMode = 'single';
      navigate('checkout');
      break;
    case 'gift-plan':
      openGiftFlow(planBase(getPlan()), state.tripBuy?.forName
        ? { recipients: [{ name: state.tripBuy.forName, email: '', label: state.tripBuy.tripName.slice(0, 20), labelOpen: true }] }
        : {});
      break;
    case 'back-to-trip': {
      const i = state.stack.findIndex((r) => isTripSyncScreen(r.screen));
      if (i < 0) { navigate('tripsync', {}, 'reset'); break; }
      state.stack = state.stack.slice(0, i + 1);
      performTransition(() => { render(); viewport.scrollTop = 0; }, 'backward', null);
      break;
    }
    case 'set-new-esim-color': {
      const mine = state.esims.find((e) => e.id === state.lastOrder?.esimId);
      if (mine) mine.labelBg = el.dataset.color;
      render();
      break;
    }
    case 'gift-add': {
      if (state.gift.recipients.length >= MAX_GIFT_RECIPIENTS) break;
      state.gift.recipients.push({ name: '', email: '', label: '', color: LABEL_COLORS[state.gift.recipients.length % LABEL_COLORS.length] });
      render();
      document.getElementById(`gift-name-${state.gift.recipients.length - 1}`)?.focus();
      break;
    }
    case 'gift-remove':
      state.gift.recipients.splice(Number(el.dataset.index), 1);
      if (state.gift.previewIndex > Number(el.dataset.index)) state.gift.previewIndex -= 1;
      render();
      break;
    case 'cart-edit-gift': {
      const item = state.cart.find((i) => i.id === el.dataset.id);
      if (item) openGiftFlow(lineBase(item), { ...item, editLineId: item.id });
      break;
    }
    case 'set-gift-occasion':
      if (state.gift.occasion !== el.dataset.occ) state.gift.cardColor = 0;
      state.gift.occasion = el.dataset.occ;
      // pesan yang sudah diketik sendiri tidak ditimpa
      if (!state.gift.message.trim() || Object.values(GIFT_MESSAGES).includes(state.gift.message)) state.gift.message = GIFT_MESSAGES[el.dataset.occ];
      render();
      break;
    case 'set-gift-card-color':
      state.gift.cardColor = Number(el.dataset.color);
      render();
      break;
    case 'gift-label-open':
      state.gift.recipients[Number(el.dataset.index)].labelOpen = true;
      render();
      document.getElementById(`gift-label-${el.dataset.index}`)?.focus({ preventScroll: true });
      break;
    case 'gift-color':
      state.gift.recipients[Number(el.dataset.index)].color = el.dataset.color;
      render();
      break;
    case 'gift-preview':
      state.gift.previewIndex = Number(el.dataset.index);
      for (const chip of el.parentElement.children) {
        chip.classList.toggle('is-active', chip === el);
        chip.setAttribute('aria-pressed', chip === el);
      }
      document.getElementById('gift-msg').value = giftView().message;
      refreshGiftPreview();
      break;
    case 'gift-msg-toggle': {
      const view = giftView();
      if (view.custom) delete view.person.message;
      else view.person.message = state.gift.message;
      document.getElementById('gift-msg').value = giftView().message;
      refreshGiftPreview();
      if (!view.custom) document.getElementById('gift-msg').focus({ preventScroll: true });
      break;
    }
    case 'set-gift-schedule':
      if (el.dataset.val === 'later') {
        const [y, m] = (state.gift.scheduleDate || '2026-12-24').split('-').map(Number);
        state.gift.tempDate = state.gift.scheduleDate || '2026-12-24';
        state.gift.tempTime = state.gift.scheduleTime || '09:00';
        state.gift.calYear = y || 2026;
        state.gift.calMonth = (m || 12) - 1;
        openNamedSheet('gift-date');
      } else {
        state.gift.scheduleType = 'now';
        render();
      }
      break;
    case 'gift-cal-nav': {
      const dir = Number(el.dataset.dir);
      const next = new Date(state.gift.calYear, state.gift.calMonth + dir, 1);
      state.gift.calYear = next.getFullYear();
      state.gift.calMonth = next.getMonth();
      openNamedSheet('gift-date');
      break;
    }
    case 'gift-pick-day':
      state.gift.tempDate = el.dataset.date;
      openNamedSheet('gift-date');
      break;
    case 'gift-pick-time':
      state.gift.tempTime = el.dataset.time;
      openNamedSheet('gift-date');
      break;
    case 'gift-confirm-date':
      state.gift.scheduleType = 'later';
      state.gift.scheduleDate = state.gift.tempDate;
      state.gift.scheduleTime = state.gift.tempTime;
      closeSheet();
      render();
      showToast(`Scheduled for ${formatGiftArrival(state.gift.scheduleDate, state.gift.scheduleTime)} WIB`);
      break;
    case 'select-pm':
      state.paymentMethodId = el.dataset.pm;
      openNamedSheet('payment-method');
      render();
      break;
    case 'pick-temp-voucher':
      state.tempVoucher = el.dataset.code;
      openNamedSheet('vouchers');
      break;
    case 'apply-voucher': {
      const code = el.dataset.code;
      const v = VOUCHERS.find((x) => x.code === code);
      const sum = getCheckoutSummary();
      if (v && !isVoucherUsable(v)) {
        showToast(v.note || `${code} can't be used for this order`);
      } else if (v && voucherBase(v, sum.subtotal) < v.minSpend) {
        showToast(`Min. spend ${formatPrice(v.minSpend)} required for ${code}`);
      } else {
        state.appliedVoucher = code;
        closeSheet();
        render();
        showToast(`Voucher ${code} applied!`);
      }
      break;
    }
    case 'remove-voucher':
      state.appliedVoucher = null;
      render();
      showToast('Voucher removed');
      break;
    case 'pay-now':
      if (!state.signedIn) { state.resumePayAt = currentRoute(); openNamedSheet('login'); return; }
      continuePay();
      break;
    case 'complete-login':
      finishLogin(`Signed in with ${el.dataset.provider} as ${state.user.firstName}`);
      break;
    case 'track-nc-order':
      state.myEsimTab = 'netra-card';
      navigate('my-esim', {}, 'tab');
      break;
    case 'confirm-paid':
      completePayment();
      break;
    case 'copy':
      copyText(el.dataset.copy, el.dataset.label || 'Copied');
      break;
    case 'save-qr':
      showToast('QR code saved to Photos');
      break;
    case 'start-ios-install':
      state.installStep = 0;
      openNamedSheet('ios-install');
      break;
    case 'ios-install-step':
      if (state.installStep < 2) {
        state.installStep += 1;
        openNamedSheet('ios-install');
      } else {
        closeSheet();
        showToast('eSIM installed! Turn on Data Roaming when you land.');
        navigate('my-esim', {}, 'reset');
      }
      break;
    case 'tm-toggle-country': {
      const cid = el.dataset.id;
      const hadQuery = Boolean(state.tripmix.countrySearch.trim());
      if (state.tripmix.countries.includes(cid)) {
        state.tripmix.countries = state.tripmix.countries.filter((c) => c !== cid);
      } else {
        state.tripmix.countries.push(cid);
        if (hadQuery) state.tripmix.countrySearch = '';
      }
      openNamedSheet('tm-countries');
      render();
      if (hadQuery && !state.tripmix.countrySearch) {
        document.getElementById('tm-country-search')?.focus();
      }
      break;
    }
    case 'tm-remove-country':
      state.tripmix.countries = state.tripmix.countries.filter((c) => c !== el.dataset.id);
      render();
      break;
    case 'tm-clear-countries':
      state.tripmix.countries = [];
      openNamedSheet('tm-countries');
      render();
      break;
    case 'tm-preset-data':
      state.tripmix.tempDataGB = Number(el.dataset.val);
      openNamedSheet('tm-data');
      break;
    case 'tm-apply-data':
      state.tripmix.dataGB = state.tripmix.tempDataGB;
      closeSheet();
      render();
      break;
    case 'tm-preset-days':
      state.tripmix.tempDays = Number(el.dataset.val);
      openNamedSheet('tm-days');
      break;
    case 'tm-apply-days':
      state.tripmix.days = state.tripmix.tempDays;
      closeSheet();
      render();
      break;
    case 'checkout-tripmix':
      state.checkoutMode = 'tripmix';
      navigate('checkout');
      break;
    case 'fix-email': {
      const input = document.getElementById(el.dataset.input);
      if (!input) break;
      input.value = el.dataset.value;
      input.dispatchEvent(new Event('input', { bubbles: true }));
      showMailHint(input);
      break;
    }
    case 'share-tripmix':
      const tm = state.tripmix;
      const codes = (tm.countries.length ? tm.countries : ['jp', 'sg', 'kr']).join('-');
      copyText(`https://netra.id/tripmix/${codes}-${tm.dataGB + 5}gb-${tm.days + 1}d`, 'Share link copied');
      break;
    case 'set-id-carrier':
      state.idCarrierFilter = el.dataset.carrier;
      render();
      break;
    case 'pick-id-plan':
      state.selectedIdPlanId = el.dataset.idPlan;
      state.selectedIdNumber = getIdPlan().numbers[0];
      state.idNumSearch = '';
      state.idNumOffset = 0;
      if (!state.wniOk) openNamedSheet('wni-notice', { next: 'pick-number' });
      else navigate('pick-number');
      break;
    case 'wni-ready':
      state.wniOk = true;
      navigate('pick-number');
      break;
    case 'set-id-num-filter':
      state.idNumFilter = el.dataset.val;
      render();
      break;
    case 'set-id-number':
      state.selectedIdNumber = el.dataset.num;
      render();
      break;
    case 'shuffle-numbers':
      state.idNumOffset += 1;
      render();
      showToast('Showing fresh numbers');
      break;
    case 'checkout-indonesia':
      state.checkoutMode = 'indonesia';
      navigate('checkout');
      break;
    case 'set-esim-tab':
      state.myEsimTab = el.dataset.esimTab;
      render();
      break;
    case 'set-esim-filter':
      state.myEsimFilter = el.dataset.filter;
      render();
      document.querySelector('.filter-strip .filter-pill.is-active')?.scrollIntoView({ inline: 'center', block: 'nearest' });
      break;
    case 'open-esim-detail':
      state.activeEsimId = el.dataset.esimId;
      navigate('esim-detail');
      break;
    case 'open-esim-usage':
      state.activeEsimId = el.dataset.esimId;
      navigate('usage');
      break;
    case 'toggle-esim-primary': {
      const targetId = el.dataset.esimId;
      const cur = state.esims.find((e) => e.id === targetId);
      if (cur) {
        const nextVal = !cur.primary;
        state.esims.forEach((e) => { e.primary = e.id === targetId ? nextVal : false; });
        showToast(nextVal ? `${cur.name} set as Primary eSIM` : 'Primary eSIM turned off');
        render();
      }
      break;
    }
    case 'open-esim-label':
      state.activeEsimId = el.dataset.esimId;
      openNamedSheet('esim-label');
      break;
    case 'set-esim-label-color': {
      const esim = getActiveEsim();
      esim.labelBg = el.dataset.color;
      openNamedSheet('esim-label');
      render();
      break;
    }
    case 'activate-preparing-esim': {
      const esim = state.esims.find((e) => e.id === el.dataset.esimId);
      if (esim) {
        esim.status = 'Active';
        esim.until = demoUntil(esim.daysTotal);
        showToast(`${esim.name} is ready and active!`);
        render();
      }
      break;
    }
    case 'show-gift-card-preview':
      openReceivedGift();
      break;
    case 'gift-reveal-preview':
      previewGiftReveal();
      break;
    case 'resend-gift':
      showToast('Gift email resent to dinda@email.com');
      break;
    case 'start-topup':
      state.activeEsimId = el.dataset.esimId;
      state.selectedTopupPlan = 'same';
      state.topupShowAll = null;
      navigate('topup');
      break;
    case 'topup-see-all':
      state.topupShowAll = getActiveEsim().id;
      render();
      break;
    case 'select-topup':
      state.selectedTopupPlan = el.dataset.plan;
      render();
      break;
    case 'checkout-topup':
      state.checkoutMode = 'topup';
      navigate('checkout');
      break;
    case 'resume-payment':
      state.checkoutMode = 'single';
      navigate('payment');
      break;
    case 'say-thanks':
      showToast('Thank-you note sent to Budi!');
      break;
    case 'open-nc-manage':
      state.ncView = 'manage';
      navigate('netra-card', {}, 'tab');
      break;
    case 'set-cart-cat':
      state.cartCategory = el.dataset.cat;
      render();
      break;
    case 'cart-qty': {
      const item = state.cart.find((i) => i.id === el.dataset.id);
      if (item) { item.qty = Math.max(1, item.qty + Number(el.dataset.delta)); render(); }
      break;
    }
    case 'cart-remove-one': {
      const idx = state.cart.findIndex((i) => i.id === el.dataset.id);
      if (idx !== -1) {
        const [removed] = state.cart.splice(idx, 1);
        state.removedCartItem = { item: removed, idx };
        render();
        showToast('Removed from cart', {
          actionLabel: 'Undo',
          onAction: () => {
            if (state.removedCartItem) {
              state.cart.splice(state.removedCartItem.idx, 0, state.removedCartItem.item);
              state.removedCartItem = null;
              render();
            }
          },
        });
      }
      break;
    }
    case 'cart-remove-selected':
      state.cart = state.cart.filter((i) => !i.selected);
      render();
      showToast('Selected items removed');
      break;
    case 'checkout-cart':
      state.checkoutMode = 'cart';
      navigate('checkout');
      break;
    case 'set-nc-view':
      state.ncView = el.dataset.view;
      render();
      break;
    case 'toggle-nc-bundle':
      state.ncBundleAdded = !state.ncBundleAdded;
      render();
      break;
    case 'nc-qty':
      state.ncQty = Math.max(1, state.ncQty + Number(el.dataset.delta));
      render();
      break;
    case 'nc-add-cart': {
      const added = state.ncQty;
      const item = addToCart({
        key: `netra-card|${state.ncBundleAdded ? 'bundle' : 'plain'}`,
        type: 'Netra Card',
        title: 'Netra Card adapter',
        spec: state.ncBundleAdded ? 'Adapter + Telkomsel 3 GB' : 'For Android phones without eSIM',
        tag: 'Ships · JNE',
        tagClass: 'badge--blue',
        priceIDR: 350000 + (state.ncBundleAdded ? 35000 : 0),
        qty: added,
      });
      state.ncQty = 1;
      render();
      toastAddedToCart(item, added);
      break;
    }
    case 'nc-buy-now':
      state.checkoutMode = 'netra-card';
      navigate('checkout');
      break;
    case 'switch-nc-profile': {
      const pid = el.dataset.id;
      state.ncSwitchingId = pid;
      render();
      setTimeout(() => {
        state.ncProfiles.forEach((p) => { p.active = p.id === pid; });
        state.ncSwitchingId = null;
        render();
        const active = state.ncProfiles.find((p) => p.active);
        showToast(`Switched active profile to ${active.name}`);
      }, 650);
      break;
    }
    case 'toggle-lang':
      state.language = state.language === 'English' ? 'Bahasa Indonesia' : 'English';
      showToast(`Language: ${state.language}`);
      render();
      break;
    case 'toggle-auth':
      setSignedIn(!state.signedIn);
      showToast(state.signedIn ? 'Signed in' : 'Logged out');
      render();
      break;
    case 'set-tx-filter':
      state.txFilter = el.dataset.val;
      render();
      break;
    case 'promo-set-tab':
      state.promo.tab = el.dataset.val;
      render();
      break;
    case 'promo-toggle-all':
      state.promo.showAll = !state.promo.showAll;
      render();
      break;
    case 'promo-fill':
      state.promo.input = el.dataset.code;
      state.promo.status = 'idle';
      state.promo.errorMsg = '';
      render();
      document.getElementById('promo-code-input')?.focus();
      break;
    case 'promo-copy-code':
      copyText(el.dataset.code, 'Promo code copied');
      state.promo.input = el.dataset.code;
      state.promo.status = 'idle';
      state.promo.errorMsg = '';
      render();
      break;
    case 'promo-view-claimed': {
      const item = state.promo.claimed.find((c) => c.id === el.dataset.id);
      if (item) {
        state.promo.lastClaimed = item;
        openNamedSheet('promo-claimed');
      }
      break;
    }
    case 'promo-go-my-esim':
      closeSheet();
      state.myEsimTab = 'for-me';
      state.myEsimFilter = 'Active';
      navigate('my-esim', {}, 'tab');
      break;
    case 'open-invoice':
      openNamedSheet('invoice', { txId: el.dataset.txId });
      break;
    case 'download-invoice':
      closeSheet();
      showToast('Invoice PDF downloaded');
      break;
    case 'set-notif-filter':
      state.notifFilter = el.dataset.val;
      render();
      break;
    case 'mark-all-read':
      state.notifications.forEach((n) => { n.unread = false; });
      render();
      showToast('All notifications marked as read');
      break;
    case 'open-notif-settings':
      openNamedSheet('data-alert');
      break;
    case 'set-data-alert':
      state.dataAlert.pct = Number(el.dataset.pct);
      openNamedSheet('data-alert');
      render();
      break;
    case 'see-notifications':
      closeSheet().then(() => navigate('notifications'));
      break;
    case 'preview-data-alert':
      previewDataAlert();
      break;
    case 'push-phone-home':
      closeSheet().then(() => { toastRegion.innerHTML = ''; navigate('phone-home', {}, 'reset'); });
      break;
    case 'ph-open-app':
      navigate('home', {}, 'reset');
      break;
    case 'ph-open-note':
      // buka app dari notifikasi: Back dari top up kembali ke Home app
      state.stack = [{ screen: 'home', params: {} }];
      openTopupFor(el.dataset.esimId);
      break;
    case 'open-notif': {
      const n = state.notifications.find((x) => x.id === el.dataset.id);
      if (n) {
        n.unread = false;
        if (n.action === 'topup') { if (n.esimId) state.activeEsimId = n.esimId; state.selectedTopupPlan = 'same'; navigate('topup'); }
        else if (n.action === 'payment') navigate('payment');
        else if (n.action === 'plans') navigate(state.selectedCountries.length ? 'plans' : 'search');
        else if (n.action === 'netra-card') { state.ncView = 'manage'; navigate('netra-card', {}, 'tab'); }
        else if (n.action === 'vouchers') { render(); openNamedSheet('vouchers'); }
        else navigate('my-esim', {}, 'tab');
      }
      break;
    }
    default:
      break;
  }
});

// Keyboard activation for clickable card containers with role="button"
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const el = e.target;
  if (el instanceof HTMLElement && el.getAttribute('role') === 'button' && el.dataset.action) {
    e.preventDefault();
    el.click();
  }
});

// Input & Range Slider Handlers
document.addEventListener('input', (e) => {
  const id = e.target.id;
  if (id === 'dest-search-input') {
    state.searchQuery = e.target.value;
    if (state.searchQuery.trim()) state.selectedRegion = null;
    const pos = e.target.selectionStart;
    render();
    const inp = document.getElementById('dest-search-input');
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  } else if (id === 'cb06-country-search') {
    state.cb06Search = e.target.value;
    const pos = e.target.selectionStart;
    openNamedSheet('countries-detail', { planId: state.cb06PlanId });
    const inp = document.getElementById('cb06-country-search');
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  } else if (id === 'promo-code-input') {
    state.promo.input = e.target.value;
    if (state.promo.status !== 'idle') {
      state.promo.status = 'idle';
      state.promo.errorMsg = '';
      const pos = e.target.selectionStart;
      render();
      const inp = document.getElementById('promo-code-input');
      if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
    }
  } else if (id === 'tm-country-search') {
    state.tripmix.countrySearch = e.target.value;
    const pos = e.target.selectionStart;
    openNamedSheet('tm-countries');
    const inp = document.getElementById('tm-country-search');
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  } else if (id === 'tm-data-slider') {
    const val = Number(e.target.value);
    state.tripmix.tempDataGB = val;
    const pct = Math.round(((val - 3) / (50 - 3)) * 100);
    e.target.style.setProperty('--pct', `${pct}%`);
    const days = state.tripmix.days || 14;
    const r = document.getElementById('tm-data-readout');
    const h = document.getElementById('tm-data-hint');
    const b = document.getElementById('tm-data-apply-btn');
    if (r) r.textContent = val;
    if (h) h.textContent = `About ${(val / days).toFixed(1)} GB a day for ${days} days. Enough for maps, social media and some video.`;
    if (b) b.textContent = `Use ${val} GB`;
  } else if (id === 'tm-days-slider') {
    const val = Number(e.target.value);
    state.tripmix.tempDays = val;
    const pct = Math.round(((val - 1) / (30 - 1)) * 100);
    e.target.style.setProperty('--pct', `${pct}%`);
    const r = document.getElementById('tm-days-readout');
    const b = document.getElementById('tm-days-apply-btn');
    if (r) r.textContent = val;
    if (b) b.textContent = `Use ${val} days`;
  } else if (id === 'filter-budget-slider') {
    const val = Number(e.target.value);
    state.planFilterBudgetMax = val;
    const pct = Math.round(((val - 50000) / (300000 - 50000)) * 100);
    e.target.style.setProperty('--pct', `${pct}%`);
    const r = document.getElementById('budget-readout');
    if (r) r.textContent = `Up to IDR ${Math.round(val / 1000)}K`;
    render();
  } else if (id === 'id-num-search') {
    state.idNumSearch = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const inp = document.getElementById('id-num-search');
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  } else if (id === 'tx-search') {
    state.txSearch = e.target.value;
    const pos = e.target.selectionStart;
    render();
    const inp = document.getElementById('tx-search');
    if (inp) { inp.focus(); inp.setSelectionRange(pos, pos); }
  } else if (id === 'new-esim-name') {
    const mine = state.esims.find((x) => x.id === state.lastOrder?.esimId);
    if (mine) mine.label = e.target.value.trim() || state.lastOrder.title;
  } else if (e.target.dataset.giftField) {
    const person = state.gift.recipients[Number(e.target.dataset.index)];
    if (!person) return;
    person[e.target.dataset.giftField] = e.target.value;
    e.target.setCustomValidity('');
    if (e.target.dataset.giftField === 'email') {
      const box = document.querySelector(`[data-mail-hint="${e.target.id}"]`);
      if (box) box.innerHTML = '';
    }
    const heading = document.getElementById(`gift-title-${e.target.dataset.index}`);
    if (heading) heading.textContent = person.name.trim() || `Recipient ${Number(e.target.dataset.index) + 1}`;
    refreshGiftPreview();
  } else if (id === 'sent-search') {
    state.sentQuery = e.target.value;
    filterSent();
  } else if (id === 'gift-msg') {
    const view = giftView();
    if (view.custom) view.person.message = e.target.value;
    else state.gift.message = e.target.value;
    refreshGiftPreview();
  } else if (id === 'gift-date') {
    state.gift.scheduleDate = e.target.value;
  } else if (id === 'card-num') {
    state.cardForm.number = e.target.value;
    const el = document.getElementById('card-preview-num');
    if (el) el.textContent = e.target.value || '•••• •••• •••• ••••';
  } else if (id === 'card-exp') {
    state.cardForm.expiry = e.target.value;
    const el = document.getElementById('card-preview-exp');
    if (el) el.textContent = e.target.value || 'MM/YY';
  } else if (id === 'card-name') {
    state.cardForm.name = e.target.value;
    const el = document.getElementById('card-preview-name');
    if (el) el.textContent = (e.target.value || 'YOUR NAME').toUpperCase();
  }
});

document.addEventListener('change', (e) => {
  if (e.target.type === 'email') showMailHint(e.target);
  if (e.target.id === 'new-esim-primary') {
    const { esimId, prevPrimaryId } = state.lastOrder || {};
    const keep = e.target.checked ? esimId : prevPrimaryId;
    state.esims.forEach((x) => { x.primary = x.id === keep; });
    render();
  } else if (e.target.id === 'save-card-toggle') {
    state.cardForm.save = e.target.checked;
  } else if (e.target.dataset.action === 'toggle-data-alert') {
    state.dataAlert.on = e.target.checked;
    openNamedSheet('data-alert');
    render();
  } else if (e.target.dataset.action === 'toggle-filter-5g') {
    state.planFilter5G = e.target.checked;
    openNamedSheet('filters');
    render();
  } else if (e.target.dataset.action === 'toggle-filter-hotspot') {
    state.planFilterHotspot = e.target.checked;
    openNamedSheet('filters');
    render();
  } else if (e.target.dataset.action === 'toggle-filter-topup') {
    state.planFilterTopup = e.target.checked;
    openNamedSheet('filters');
    render();
  } else if (e.target.dataset.action === 'toggle-biometric') {
    state.biometricLock = e.target.checked;
    showToast(state.biometricLock ? 'Biometric lock enabled' : 'Biometric lock disabled');
  } else if (e.target.dataset.action === 'cart-toggle') {
    const item = state.cart.find((i) => i.id === e.target.dataset.id);
    if (item) { item.selected = e.target.checked; render(); }
  } else if (e.target.dataset.action === 'cart-select-all') {
    state.cart.forEach((i) => { i.selected = e.target.checked; });
    render();
  }
});

document.addEventListener('submit', (e) => {
  if (e.target.id === 'email-login-form') {
    e.preventDefault();
    state.loginEmail = e.target.elements.email.value.trim();
    openNamedSheet('login', { step: 'code' });
  } else if (e.target.id === 'email-code-form') {
    e.preventDefault();
    finishLogin(`Signed in as ${state.user.firstName}`);
  } else if (e.target.id === 'gift-form') {
    e.preventDefault();
    const form = e.target;
    const emails = state.gift.recipients.map((r) => r.email.trim().toLowerCase());
    form.querySelectorAll('[data-gift-field="email"]').forEach((input) => {
      const i = Number(input.dataset.index);
      input.setCustomValidity(emails.indexOf(emails[i]) !== i ? 'This email is already on the list.' : '');
    });
    if (!form.reportValidity()) return;
    if ([...form.querySelectorAll('[data-gift-field="email"]')].filter(mailNeedsCheck).length) return;
    if ((e.submitter?.value || 'checkout') === 'checkout') {
      state.checkoutMode = 'gift';
      navigate('checkout');
      return;
    }
    const message = saveGiftToCart();
    goBack();
    showToast(message, { actionLabel: 'View cart', onAction: () => navigate('cart') });
  } else if (e.target.id === 'shipping-form') {
    e.preventDefault();
    if (!e.target.reportValidity()) return;
    const value = (id) => document.getElementById(id).value.trim();
    state.shipping = { name: value('ship-name'), phone: value('ship-phone'), street: value('ship-street'), city: value('ship-city'), postal: value('ship-postal') };
    closeSheet();
    render();
  } else if (e.target.id === 'card-pay-form') {
    e.preventDefault();
    if (!e.target.reportValidity()) return;
    completePayment();
  } else if (e.target.id === 'voucher-form') {
    e.preventDefault();
    const code = (document.getElementById('voucher-input')?.value || '').trim().toUpperCase();
    const v = VOUCHERS.find((x) => x.code === code);
    if (!v) { showToast(`Code “${code || 'empty'}” not found. Try NETRA10 or GIFTDAY.`); return; }
    if (!isVoucherUsable(v)) { showToast(v.note || `${code} can't be used for this order`); return; }
    const sum = getCheckoutSummary();
    if (voucherBase(v, sum.subtotal) < v.minSpend) { showToast(`Min. spend ${formatPrice(v.minSpend)} not met for ${code}`); return; }
    state.appliedVoucher = code;
    closeSheet();
    render();
    showToast(`Voucher ${code} applied!`);
  } else if (e.target.id === 'esim-label-form') {
    e.preventDefault();
    if (!e.target.reportValidity()) return;
    const esim = getActiveEsim();
    esim.label = document.getElementById('esim-label-input').value.trim() || esim.label;
    closeSheet();
    render();
    showToast(`Label updated to “${esim.label}”`);
  } else if (e.target.id === 'promo-redeem-form') {
    e.preventDefault();
    const raw = (document.getElementById('promo-code-input')?.value || state.promo.input || '').trim();
    const upper = raw.toUpperCase();
    state.promo.input = raw;

    if (!upper) {
      state.promo.status = 'error';
      state.promo.errorMsg = 'Please enter a promo code first.';
      render();
      return;
    }

    // Printed voucher codes that redeem a free eSIM package (Netra111 / FREEESIM / TSEL3GB)
    if (['NETRA111', 'FREEESIM', 'TSEL3GB'].includes(upper)) {
      const claimedObj = {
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
      state.promo.lastClaimed = claimedObj;
      if (!state.promo.claimed.some((c) => c.code.toUpperCase() === upper)) {
        state.promo.claimed.unshift(claimedObj);
      }
      if (!state.esims.some((es) => es.id === 'esim-promo-tsel')) {
        state.esims.unshift({
          id: 'esim-promo-tsel',
          name: 'Telkomsel Perdana',
          label: 'Promo Voucher',
          labelBg: '#dbeafe',
          logo: '../assets/logo-telkomsel.png',
          countries: ['id'],
          primary: false,
          status: 'Active',
          quotaTotalGB: 3,
          quotaLeftGB: 3.0,
          usedTodayMB: 0,
          daysTotal: 30,
          daysLeft: 30,
          phoneNumber: '0812 3456 7890',
          until: demoUntil(30),
          category: 'for-me',
        });
      }
      render();
      openNamedSheet('promo-claimed');
      return;
    }

    // Standard available discount codes (NATARU20, FREEONGKIR, NETRA10, GIFTDAY)
    const availMatch = VOUCHERS.find((v) => v.code.toUpperCase() === upper);
    if (availMatch) {
      state.promo.status = 'applied';
      state.promo.errorMsg = '';
      state.appliedVoucher = availMatch.code;
      render();
      showToast(`Promo code ${upper} applied! Ready at checkout.`);
      return;
    }

    // Invalid code error state (matching Screen 4)
    state.promo.status = 'error';
    state.promo.errorMsg = 'Invalid promo code. Please check and try again.';
    render();
  } else if (e.target.id === 'edit-profile-form') {
    e.preventDefault();
    if (!e.target.reportValidity()) return;
    if (mailNeedsCheck(document.getElementById('pf-email'))) return;
    const name = document.getElementById('pf-name').value.trim();
    const email = document.getElementById('pf-email').value.trim();
    state.user.name = name;
    state.user.firstName = name.split(' ')[0] || name;
    state.user.initial = (name[0] || 'R').toUpperCase();
    state.user.email = email;
    closeSheet();
    render();
    showToast('Profile updated');
  }
});

document.addEventListener('keydown', (e) => {
  if (e.altKey && e.key === 'ArrowLeft' && !sheetDialog.open) {
    e.preventDefault();
    goBack();
  }
});

render();

// ============================================================================
// TripSync (tripsync-app/) → kembali ke aplikasi NETRA saat halaman pertamanya di-pop
// ============================================================================
window.__pwState = state.pw;
document.addEventListener('scroll', (e) => {
  const tr = e.target;
  if (!tr || !tr.classList || !tr.classList.contains('pw-car-track')) return;
  const first = tr.children[0], second = tr.children[1];
  const step = second ? second.offsetLeft - first.offsetLeft : tr.clientWidth;
  const i = Math.max(0, Math.min(tr.querySelectorAll('.pw-slide').length - 1, Math.round(tr.scrollLeft / step)));
  tr.parentElement.querySelectorAll('.pw-dot').forEach((d, n) => d.setAttribute('aria-selected', String(n === i)));
}, true); // dibaca TripSync (iframe sama-origin) untuk status eSIM squad
window.addEventListener('message', (e) => {
  const frame = document.getElementById('ts-embed');
  if (!frame || e.source !== frame.contentWindow) return;
  if (!e.data) return;
  if (e.data.type === 'tripsync-exit') goBack();
  if (e.data.type === 'tripsync-buy' && e.data.buy) {
    const b = e.data.buy;
    const screen = currentRoute().screen;
    state.tripBuy = { tripName: String(b.tripName), forId: String(b.forId), forName: b.forName ? String(b.forName) : null, days: Number(b.days) || 1 };
    state.tripResume = screen;
    state.selectedCountries = b.countries.map(String);
    state.compareMode = false;
    state.pw.buyFor = state.tripBuy.forId === 'Y' && state.tripBuy.forName ? 'Yoga' : null;
    navigate('plans');
  }
  // NETRA Power: aksi dari kartu eSIM squad di TripSync
  if (e.data.type === 'power-buy-for') {
    state.pw.buyFor = 'Yoga';
    openGiftFlow(planBase(getPlan('jp-kr-tw-5g')), { recipients: [{ name: 'Yoga Pratama', email: 'yoga@email.com' }] });
  }
  if (e.data.type === 'power-link' && e.data.who === 'Y' && state.pw.yoga !== 'paid') state.pw.yoga = 'link';
  // Warna status bar mengikuti halaman TripSync (putih di atas header biru / layar kunci)
  if (e.data.type === 'tripsync-theme') statusbar.dataset.theme = e.data.light ? 'light' : 'dark';
});

/* Onboarding hero: flags follow the pointer a little (parallax) */
(() => {
  const reset = (stage) => { stage.style.setProperty('--mx', 0); stage.style.setProperty('--my', 0); };
  document.addEventListener('pointermove', (e) => {
    const hero = e.target instanceof Element ? e.target.closest('.ob-hero') : null;
    if (!hero) return;
    const stage = hero.querySelector('.ob-flags-stage');
    if (!stage) return;
    const r = hero.getBoundingClientRect();
    stage.style.setProperty('--mx', (((e.clientX - r.left) / r.width) - 0.5).toFixed(3));
    stage.style.setProperty('--my', (((e.clientY - r.top) / r.height) - 0.5).toFixed(3));
  }, { passive: true });
  document.addEventListener('pointerleave', (e) => {
    const stage = document.querySelector('.ob-flags-stage');
    if (stage) reset(stage);
  }, true);
})();

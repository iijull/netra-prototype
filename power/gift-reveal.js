/* Momen buka hadiah: amplop bersegel, isinya kartu ucapan pilihan pengirim.
   Amplop dan kartu hanya bergerak lewat transform, opacity, dan clip-path. */
import { createCard, paletteFor } from './gift-card.js?v=261230083429';

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
const SHARE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 15V4M8 7.5 12 3.5l4 4M5 12v7a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-7"/></svg>';

let current = null;

export function closeGiftReveal(instant = false) {
  if (!current) return;
  const { root, card, timers, statusbar, theme, opener, onKey, dropStory } = current;
  current = null;
  timers.forEach(clearTimeout);
  document.removeEventListener('keydown', onKey, true);
  dropStory();
  if (statusbar) statusbar.dataset.theme = theme;
  root.classList.remove('is-in');
  const remove = () => { card.destroy(); root.remove(); };
  if (instant) remove();
  else setTimeout(remove, 280);
  if (opener?.isConnected) opener.focus({ preventScroll: true });
}

export function syncGiftReveal(screen) {
  if (current && current.screen !== screen) closeGiftReveal(true);
}

function hearts(layer, count = 22) {
  if (reduced()) return;
  const colors = ['#f472b6', '#fb7185', '#fda4af'];
  const { width, height } = layer.getBoundingClientRect();
  for (let i = 0; i < count; i += 1) {
    const bit = document.createElement('i');
    bit.className = 'gr-bit';
    bit.textContent = '♥';
    bit.style.color = colors[i % colors.length];
    bit.style.fontSize = `${12 + Math.random() * 16}px`;
    layer.appendChild(bit);
    const x = (Math.random() - 0.5) * width * 0.8;
    const y = -height * (0.25 + Math.random() * 0.45);
    bit.animate([
      { transform: 'translate(0,0) scale(.2)', opacity: 0 },
      { transform: `translate(${x * 0.6}px,${y * 0.6}px) scale(1)`, opacity: 1, offset: 0.4 },
      { transform: `translate(${x}px,${y}px) scale(.9)`, opacity: 0 },
    ], { duration: 1400 + Math.random() * 900, easing: 'cubic-bezier(.16,.84,.32,1)', fill: 'forwards' })
      .finished.then(() => bit.remove(), () => bit.remove());
  }
}

/* o: { host, statusbar, screen, from, to, message, theme, color, plan, preview, onInstall, onThanks } */
export function openGiftReveal(o) {
  closeGiftReveal(true);
  const pal = paletteFor(o.theme, o.color);
  const initial = (o.from || 'N').charAt(0).toUpperCase();
  const card = createCard({ theme: o.theme, color: o.color, name: o.to, message: o.message });
  const root = document.createElement('div');
  root.className = 'gr';
  root.style.setProperty('--gr-tint', pal.swatch);
  root.setAttribute('role', 'dialog');
  root.setAttribute('aria-modal', 'true');
  root.setAttribute('aria-label', `Gift from ${o.from}`);
  root.innerHTML = `
    <div class="gr-glow" aria-hidden="true"></div>
    <button type="button" class="gr-chip gr-share" aria-label="Share to Story" title="Share to Story">${SHARE}</button>
    <button type="button" class="gr-chip gr-skip">Skip</button>
    <div class="gr-head">
      <strong>${o.preview ? `This is what ${esc(o.to)} sees` : `${esc(o.from)} sent you a gift`}</strong>
      <span>Tap the seal to open</span>
    </div>

    <div class="gr-env gr-env-back" aria-hidden="true"></div>
    <div class="gr-card" aria-hidden="true" inert></div>
    <div class="gr-env gr-env-front" aria-hidden="true"></div>
    <div class="gr-env gr-env-flap" aria-hidden="true"></div>
    <button type="button" class="gr-seal" aria-label="Open the gift from ${esc(o.from)}"><span>${esc(initial)}</span></button>

    <div class="gr-fx" aria-hidden="true"></div>

    <div class="gr-actions" inert>
      <div class="gr-from"><small>From ${esc(o.from)}</small><b>${esc(o.plan)}</b></div>
      <div class="gr-row">
        ${o.preview
          ? '<button type="button" class="gr-btn gr-btn--lime gr-done">Done</button>'
          : `<button type="button" class="gr-btn gr-btn--ghost gr-thanks">♥ Say thanks</button>
             <button type="button" class="gr-btn gr-btn--lime gr-install">Install now</button>`}
      </div>
    </div>

    <div class="gr-sheet" role="group" aria-label="Your Story image" hidden>
      <img alt="Preview of your Story image">
      <button type="button" class="gr-btn gr-btn--lime gr-send">Share to Instagram</button>
      <button type="button" class="gr-btn gr-save">Save image</button>
      <button type="button" class="gr-btn gr-btn--ghost gr-back">Close</button>
      <p>Only the card is shared.<br>No link, QR code or order details.</p>
    </div>
    <p class="gr-live" aria-live="polite"></p>
  `;

  const $ = (s) => root.querySelector(s);
  $('.gr-card').append(card.el);
  const timers = [];
  const later = (ms, fn) => timers.push(setTimeout(fn, reduced() ? 0 : ms));

  let story = null;
  const dropStory = () => {
    if (!story) return;
    URL.revokeObjectURL(story.url);
    story = null;
    $('.gr-sheet').hidden = true;
  };
  const closeStory = () => { dropStory(); $('.gr-share').focus({ preventScroll: true }); };
  const onKey = (e) => {
    if (e.key !== 'Escape') return;
    e.preventDefault();
    e.stopPropagation();
    if (story) closeStory();
    else closeGiftReveal();
  };
  current = { root, card, timers, dropStory, screen: o.screen, statusbar: o.statusbar, theme: o.statusbar?.dataset.theme, opener: document.activeElement, onKey };

  // Geser di dalam overlay tidak boleh memicu gesture "back" aplikasi
  ['pointerdown', 'touchstart'].forEach((type) => root.addEventListener(type, (e) => e.stopPropagation(), { passive: true }));
  root.addEventListener('click', (e) => e.stopPropagation());
  document.addEventListener('keydown', onKey, true);

  const reveal = () => {
    card.start();
    root.classList.add('is-open');
    if (o.statusbar) o.statusbar.dataset.theme = pal.light ? 'dark' : 'light';
    $('.gr-card').inert = false;
    $('.gr-card').removeAttribute('aria-hidden');
    $('.gr-actions').inert = false;
    const skip = $('.gr-skip');
    skip.textContent = '✕';
    skip.setAttribute('aria-label', 'Close');
    $('.gr-live').textContent = `Gift from ${o.from}: ${o.message || ''} ${o.plan}`;
  };

  let opened = false;
  const open = () => {
    if (opened) return;
    opened = true;
    navigator.vibrate?.(18);
    root.classList.add('is-breaking');
    later(220, () => root.classList.add('is-flapped'));
    later(520, () => root.classList.add('is-flap-back'));
    later(700, () => { card.start(); root.classList.add('is-rising'); });
    later(1300, reveal);
  };
  const jump = () => {
    opened = true;
    timers.splice(0).forEach(clearTimeout);
    root.classList.add('is-breaking', 'is-flapped', 'is-flap-back', 'is-rising');
    reveal();
  };

  $('.gr-seal').addEventListener('click', open);
  $('.gr-skip').addEventListener('click', () => {
    if (root.classList.contains('is-open')) closeGiftReveal();
    else jump();
  });
  $('.gr-done')?.addEventListener('click', () => closeGiftReveal());
  $('.gr-install')?.addEventListener('click', () => {
    navigator.vibrate?.(12);
    closeGiftReveal(true);
    o.onInstall?.();
  });
  $('.gr-thanks')?.addEventListener('click', (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    btn.textContent = 'Thanks sent ✓';
    $('.gr-live').textContent = `Thanks sent to ${o.from}`;
    hearts($('.gr-fx'));
    o.onThanks?.();
  });

  $('.gr-share').addEventListener('click', async () => {
    const file = await card.storyFile(o.from);
    if (current?.root !== root) return;
    dropStory();
    story = { file, url: URL.createObjectURL(file) };
    $('.gr-sheet img').src = story.url;
    // menu share bawaan hanya berguna di HP; di laptop gambarnya disimpan
    $('.gr-send').hidden = !(window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] }));
    $('.gr-save').classList.toggle('gr-btn--lime', $('.gr-send').hidden);
    $('.gr-save').classList.toggle('gr-btn--ghost', !$('.gr-send').hidden);
    $('.gr-sheet').hidden = false;
    ($('.gr-send').hidden ? $('.gr-save') : $('.gr-send')).focus({ preventScroll: true });
  });
  $('.gr-send').addEventListener('click', () => navigator.share({ files: [story.file] }).catch(() => { /* dibatalkan pengguna */ }));
  $('.gr-save').addEventListener('click', () => {
    const a = document.createElement('a');
    a.href = story.url;
    a.download = story.file.name;
    a.click();
  });
  $('.gr-back').addEventListener('click', closeStory);

  o.host.appendChild(root);
  if (o.statusbar) o.statusbar.dataset.theme = 'light';
  void root.offsetWidth;
  root.classList.add('is-in');
  if (reduced()) jump();
  else $('.gr-seal').focus({ preventScroll: true });
}

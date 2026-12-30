/* Kartu ucapan hidup: adegan canvas + tulisan. Dipakai di halaman pengirim dan saat hadiah dibuka. */
import { THEMES, W, H } from './gift-scenes.js?v=261230141348';

export { THEMES };
export const themeFor = (name) => THEMES.find((t) => t.name === name) || THEMES[0];
export const paletteFor = (name, color = 0) => themeFor(name).palettes[color] || themeFor(name).palettes[0];

const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v) => Math.max(-1, Math.min(1, v));
// hanya kartu terakhir yang dimulai yang bergerak (preview berhenti saat hadiah dibuka di atasnya)
const stack = [];

export function createCard({ theme: themeName, color = 0, name = '', message = '', textNow = false }) {
  const theme = themeFor(themeName);
  const pal = paletteFor(themeName, color);
  const el = document.createElement('div');
  el.className = 'gc';
  el.style.setProperty('--gc-ink', pal.ink);
  el.style.setProperty('--gc-shade', pal.light ? 'rgba(255,255,255,.75)' : 'rgba(0,0,0,.45)');
  el.innerHTML = `
    <canvas role="img" aria-label="${theme.name} greeting card, ${pal.name}"></canvas>
    <div class="gc-text"><span class="gc-title"></span><span class="gc-name"></span><span class="gc-msg"></span></div>
    <div class="gc-hint" aria-hidden="true"></div>`;
  const $ = (s) => el.querySelector(s);
  const canvas = $('canvas');
  const ctx = canvas.getContext('2d');

  let i = 0;
  theme.title.split(' ').forEach((word, w) => {
    if (w) $('.gc-title').append(' ');
    const box = document.createElement('span');
    box.className = 'gc-word';
    [...word].forEach((c) => {
      const s = document.createElement('span');
      s.className = 'gc-ch';
      s.style.setProperty('--i', i);
      s.textContent = c;
      box.append(s);
      i += 1;
    });
    $('.gc-title').append(box);
  });

  let words = { name, message };
  const setText = (next) => {
    words = { name: next.name ?? words.name, message: next.message ?? words.message };
    $('.gc-name').textContent = words.name;
    $('.gc-msg').textContent = words.message;
  };
  setText(words);

  const input = { px: 0, py: 0, tx: 0, ty: 0, down: false };
  const view = { k: 1, ox: 0, oy: 0 };
  let scene = null;
  let clock = 0;
  let last = 0;
  let raf = 0;
  let visible = true;
  let timer;

  const render = () => {
    if (!scene) return;
    ctx.setTransform(view.k, 0, 0, view.k, view.ox, view.oy);
    scene.draw(ctx, clock, input);
  };
  const step = (dt) => {
    clock += dt;
    input.px += (input.tx - input.px) * Math.min(1, dt * 5);
    input.py += (input.ty - input.py) * Math.min(1, dt * 5);
    scene.update?.(dt, clock, input);
  };
  // mode "kurangi gerakan": loncat ke keadaan jadi, lalu tampilkan satu gambar diam
  const settle = (seconds) => {
    for (let n = 0; n < seconds * 30; n += 1) { step(1 / 30); if (n % 6 === 0) render(); }
    render();
  };
  const frame = (now) => {
    const dt = Math.min(0.033, (now - last) / 1000);
    last = now;
    if (visible && el.isConnected && stack[stack.length - 1] === api) { step(dt); render(); }
    raf = requestAnimationFrame(frame);
  };

  // kanvas mengisi kotaknya (cover), berapa pun ukurannya
  const size = () => {
    const w = el.clientWidth;
    const h = el.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    const s = Math.max(w / W, h / H);
    view.k = s * dpr;
    view.ox = ((w - W * s) / 2) * dpr;
    view.oy = (h - H * s) * 0.35 * dpr;
    render();
  };
  const sizeWatch = new ResizeObserver(size);
  const seeWatch = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; });

  const point = (e) => {
    const r = canvas.getBoundingClientRect();
    return [(((e.clientX - r.left) / r.width) * canvas.width - view.ox) / view.k, (((e.clientY - r.top) / r.height) * canvas.height - view.oy) / view.k];
  };
  let downAt = null;
  canvas.addEventListener('pointerdown', (e) => {
    downAt = point(e);
    input.down = true;
    try { canvas.setPointerCapture(e.pointerId); } catch { /* sentuhan sudah lepas */ }
  });
  canvas.addEventListener('pointermove', (e) => {
    const [x, y] = point(e);
    input.tx = clamp((x / W - 0.5) * 2);
    input.ty = clamp((y / H - 0.5) * 2);
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!input.down || !scene) return;
    input.down = false;
    const [x, y] = point(e);
    scene.release?.();
    if (downAt && Math.hypot(x - downAt[0], y - downAt[1]) < 14) scene.tap?.(x, y);
    $('.gc-hint').classList.add('is-off');
    if (reduced()) settle(2);
  });
  canvas.addEventListener('pointercancel', () => { input.down = false; });
  const tilt = (e) => {
    if (e.gamma == null) return;
    input.tx = clamp(e.gamma / 30);
    input.ty = clamp((e.beta - 45) / 30);
  };

  function start() {
    if (scene) return;
    scene = theme.make(pal, { reveal: (delay) => { timer = setTimeout(() => el.classList.add('is-shown'), reduced() ? 0 : delay * 1000); } });
    $('.gc-hint').textContent = scene.hint;
    if (textNow) requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('is-shown')));
    stack.push(api);
    size();
    sizeWatch.observe(el);
    seeWatch.observe(el);
    window.addEventListener('deviceorientation', tilt);
    if (reduced()) { el.classList.add('is-shown'); settle(4); return; }
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function destroy() {
    cancelAnimationFrame(raf);
    clearTimeout(timer);
    sizeWatch.disconnect();
    seeWatch.disconnect();
    window.removeEventListener('deviceorientation', tilt);
    const at = stack.indexOf(api);
    if (at >= 0) stack.splice(at, 1);
    el.remove();
  }

  /* Gambar 9:16 untuk IG Story: karya + ucapan saja, tanpa link atau detail pesanan */
  async function storyFile(from) {
    await Promise.all(['italic 600 40px Fraunces', "900 20px 'Nunito Sans'", "700 16px 'Nunito Sans'"].map((f) => document.fonts.load(f)));
    const out = document.createElement('canvas');
    out.width = 1080;
    out.height = 1920;
    const x = out.getContext('2d');
    const k = out.width / W;
    x.setTransform(k, 0, 0, k, 0, -12 * k);
    scene.draw(x, clock + 0.016, input);
    x.setTransform(k, 0, 0, k, 0, 0);
    x.globalAlpha = 1;
    x.globalCompositeOperation = 'source-over';

    x.textAlign = 'center';
    x.fillStyle = pal.ink;
    x.shadowColor = pal.light ? 'rgba(255,255,255,.75)' : 'rgba(0,0,0,.45)';
    x.shadowBlur = 36;
    x.shadowOffsetY = 5;
    let px = 42;
    do { x.font = `italic 600 ${px}px Fraunces, Georgia, serif`; px -= 2; } while (x.measureText(theme.title).width > W - 48 && px > 24);
    x.fillText(theme.title, W / 2, 122);

    x.font = "900 17px 'Nunito Sans', sans-serif";
    x.letterSpacing = '4px';
    x.fillText(words.name.toUpperCase(), W / 2, 154, W - 48);
    x.letterSpacing = '0px';

    x.font = "700 16px 'Nunito Sans', sans-serif";
    const lines = [''];
    words.message.split(' ').forEach((word) => {
      const next = `${lines[lines.length - 1]} ${word}`.trim();
      if (x.measureText(next).width > W - 64 && lines[lines.length - 1]) lines.push(word);
      else lines[lines.length - 1] = next;
    });
    lines.forEach((line, n) => x.fillText(line, W / 2, 182 + n * 21, W - 48));

    x.shadowColor = 'transparent';
    const credit = `From ${from}  ·  sent with NETRA`;
    x.font = "900 13px 'Nunito Sans', sans-serif";
    const wide = x.measureText(credit).width + 30;
    x.fillStyle = 'rgba(10,12,24,.55)';
    x.beginPath();
    x.roundRect((W - wide) / 2, 590, wide, 30, 15);
    x.fill();
    x.fillStyle = '#fff';
    x.fillText(credit, W / 2, 610);

    const blob = await new Promise((done) => out.toBlob(done, 'image/png'));
    return new File([blob], `netra-card-${theme.id}.png`, { type: 'image/png' });
  }

  const api = { el, start, destroy, setText, storyFile };
  return api;
}

/* Preview di halaman pengirim: kartunya tidak dibuat ulang tiap halaman digambar ulang. */
let preview = null;
export function syncGiftPreview(slot, opts) {
  if (!slot) {
    preview?.card.destroy();
    preview = null;
    return;
  }
  const key = `${opts.theme}|${opts.color}`;
  if (preview?.key !== key) {
    preview?.card.destroy();
    preview = { key, card: createCard({ ...opts, textNow: true }) };
    slot.append(preview.card.el);
    preview.card.start();
  } else slot.append(preview.card.el);
  preview.card.setText(opts);
}
export function updateGiftPreview(opts) { preview?.card.setText(opts); }

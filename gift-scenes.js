/* Enam adegan kartu ucapan, semuanya digambar dengan kode (canvas). Ukuran logis 390 x 720. */
export const W = 390;
export const H = 720;
const TAU = Math.PI * 2;

/* ---------- alat bantu ---------- */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerp = (a, b, k) => a + (b - a) * k;
const easeOut = (k) => 1 - (1 - clamp(k)) ** 3;
const easeBack = (k) => { const x = clamp(k) - 1; return 1 + 2.4 * x ** 3 + 1.4 * x ** 2; };
function rgba(hex, a) {
  const n = parseInt(hex.slice(1), 16);
  return `rgba(${n >> 16},${(n >> 8) & 255},${n & 255},${a})`;
}
function layer(w = W, h = H) {
  const c = document.createElement('canvas');
  c.width = w * 2;
  c.height = h * 2;
  const x = c.getContext('2d');
  x.scale(2, 2);
  return [c, x];
}
function vGrad(ctx, y0, y1, stops) {
  const g = ctx.createLinearGradient(0, y0, 0, y1);
  stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c));
  return g;
}
const glowCache = new Map();
function glowSprite(color) {
  if (!glowCache.has(color)) {
    const c = document.createElement('canvas');
    c.width = c.height = 128;
    const x = c.getContext('2d');
    const g = x.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, rgba(color, 1));
    g.addColorStop(0.25, rgba(color, 0.55));
    g.addColorStop(0.6, rgba(color, 0.14));
    g.addColorStop(1, rgba(color, 0));
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    glowCache.set(color, c);
  }
  return glowCache.get(color);
}
function glow(ctx, x, y, r, color, a = 1) {
  if (a <= 0 || r <= 0) return;
  ctx.globalAlpha = clamp(a);
  ctx.drawImage(glowSprite(color), x - r, y - r, r * 2, r * 2);
  ctx.globalAlpha = 1;
}
function ellipse(ctx, x, y, rx, ry, fill) {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
  ctx.fillStyle = fill;
  ctx.fill();
}
function heartPath(ctx, x, y, s) {
  ctx.beginPath();
  ctx.moveTo(x, y + s * 0.9);
  ctx.bezierCurveTo(x - s * 1.5, y - s * 0.1, x - s * 0.8, y - s * 1.2, x, y - s * 0.4);
  ctx.bezierCurveTo(x + s * 0.8, y - s * 1.2, x + s * 1.5, y - s * 0.1, x, y + s * 0.9);
  ctx.closePath();
}

/* ================= TRAVEL: senja di pegunungan ================= */
function travel(p, env) {
  const R = rng(7);
  const ridge = (base, amp, rough, color, haze, seed) => {
    const r = rng(seed);
    let pts = [base - amp * r(), base - amp * r(), base - amp * r()];
    let a = amp * rough;
    for (let n = 0; n < 6; n += 1) {
      const next = [];
      for (let i = 0; i < pts.length - 1; i += 1) next.push(pts[i], (pts[i] + pts[i + 1]) / 2 + (r() - 0.5) * a);
      next.push(pts[pts.length - 1]);
      pts = next;
      a *= 0.55;
    }
    const [c, x] = layer(W + 80, H);
    x.beginPath();
    x.moveTo(0, H);
    pts.forEach((y, i) => x.lineTo((i / (pts.length - 1)) * (W + 80), y));
    x.lineTo(W + 80, H);
    x.closePath();
    x.fillStyle = vGrad(x, base - amp, base + 90, [color, haze]);
    x.fill();
    return c;
  };
  const far = ridge(430, 74, 0.8, p.layers[0], p.sky[3], 11);
  const mid = ridge(462, 66, 0.7, p.layers[1], p.layers[0], 23);
  const near = ridge(490, 40, 0.6, p.layers[2], p.layers[1], 5);

  const [peak, pk] = layer(W + 80, H);
  pk.beginPath();
  pk.moveTo(30, 480);
  pk.quadraticCurveTo(120, 420, 172, 322);
  pk.lineTo(190, 316);
  pk.lineTo(206, 321);
  pk.quadraticCurveTo(262, 425, 372, 480);
  pk.closePath();
  pk.fillStyle = vGrad(pk, 316, 480, [p.layers[1], p.layers[0]]);
  pk.fill();
  pk.save();
  pk.clip();
  pk.beginPath();
  pk.moveTo(130, 390);
  [[152, 372], [164, 394], [178, 366], [192, 398], [206, 368], [220, 390], [236, 376], [252, 394]].forEach(([a, b]) => pk.lineTo(a, b));
  pk.lineTo(250, 290);
  pk.lineTo(130, 290);
  pk.closePath();
  pk.fillStyle = vGrad(pk, 310, 400, ['#ffffff', rgba(p.sky[2], 0.9)]);
  pk.fill();
  pk.restore();

  const [trees, tx] = layer(W + 80, H);
  const pine = (x, y, h) => {
    tx.beginPath();
    tx.moveTo(x, y - h);
    for (let i = 1; i <= 5; i += 1) {
      const yy = y - h + (h * i) / 5.6;
      tx.lineTo(x + (h * i) / 17, yy);
      tx.lineTo(x + (h * i) / 34, yy - 2);
    }
    for (let i = 5; i >= 1; i -= 1) {
      const yy = y - h + (h * i) / 5.6;
      tx.lineTo(x - (h * i) / 34, yy - 2);
      tx.lineTo(x - (h * i) / 17, yy);
    }
    tx.closePath();
    tx.fillStyle = p.layers[3];
    tx.fill();
  };
  for (let i = 0; i < 24; i += 1) {
    const left = i % 2 === 0;
    const x = left ? R() * 120 : W + 80 - R() * 120;
    const edge = left ? x : W + 80 - x;
    pine(x, 668 + R() * 30 + edge * 0.15, 120 - edge * 0.55 + R() * 24);
  }
  tx.beginPath();
  tx.moveTo(0, 648);
  tx.quadraticCurveTo(100, 660, 170, 720);
  tx.lineTo(0, 720);
  tx.moveTo(W + 80, 640);
  tx.quadraticCurveTo(350, 665, 280, 720);
  tx.lineTo(W + 80, 720);
  tx.fillStyle = p.layers[3];
  tx.fill();

  const stars = Array.from({ length: p.night ? 140 : 30 }, () => [R() * W, R() * 330, R() * 1.3 + 0.3, R() * TAU]);
  const clouds = Array.from({ length: 9 }, () => [R() * 520, 170 + R() * 200, 50 + R() * 80, 3 + R() * 6]);
  const trail = [];
  env.reveal(0.5);

  return {
    hint: 'Drag to look around',
    draw(ctx, t, inp) {
      const px = inp.px;
      const sunY = 372 + inp.py * 46 + lerp(70, 0, easeOut(t / 3));
      ctx.fillStyle = vGrad(ctx, 0, 480, p.sky);
      ctx.fillRect(0, 0, W, H);
      stars.forEach(([x, y, r, ph]) => {
        ctx.globalAlpha = (p.night ? 0.9 : 0.4) * (0.55 + 0.45 * Math.sin(t * 1.6 + ph)) * (1 - y / 380);
        ellipse(ctx, x - px * 3, y, r, r, '#ffffff');
      });
      ctx.globalAlpha = 1;

      if (p.night) {
        ctx.globalCompositeOperation = 'lighter';
        ['#2ee6a8', '#38bdf8', '#a78bfa'].forEach((col, k) => {
          for (let x = -10; x < W + 10; x += 7) {
            const y = 150 + k * 44 + Math.sin(x * 0.018 + t * 0.5 + k * 2) * 34 + Math.sin(x * 0.047 - t * 0.8) * 10;
            const h = 80 + Math.sin(x * 0.03 + t + k) * 40;
            ctx.fillStyle = vGrad(ctx, y - h, y + 8, [rgba(col, 0), rgba(col, 0.11), rgba(col, 0)]);
            ctx.fillRect(x, y - h, 7.5, h + 8);
          }
        });
        ctx.globalCompositeOperation = 'source-over';
      }

      const sx = 268 - px * 8;
      ctx.globalCompositeOperation = 'lighter';
      glow(ctx, sx, sunY, 190, p.sun, p.night ? 0.22 : 0.42);
      glow(ctx, sx, sunY, 80, p.sun, 0.7);
      if (!p.night) {
        ctx.save();
        ctx.translate(sx, sunY);
        ctx.rotate(t * 0.04);
        for (let i = 0; i < 12; i += 1) {
          ctx.rotate(TAU / 12);
          const g = ctx.createLinearGradient(0, 0, 260, 0);
          g.addColorStop(0, rgba(p.sun, 0.12));
          g.addColorStop(1, rgba(p.sun, 0));
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(260, -13);
          ctx.lineTo(260, 13);
          ctx.fill();
        }
        ctx.restore();
      }
      ctx.globalCompositeOperation = 'source-over';
      ellipse(ctx, sx, sunY, 34, 34, p.sun);
      if (p.night) ellipse(ctx, sx - 14, sunY - 8, 30, 30, rgba(p.sky[1], 0.92));

      clouds.forEach(([x, y, r, v], i) => {
        const cx = ((x + t * v) % 540) - 75 - px * (4 + i);
        ctx.save();
        ctx.translate(cx, y);
        ctx.scale(1, 0.24);
        glow(ctx, 0, 0, r, p.cloud, p.night ? 0.16 : 0.55);
        glow(ctx, r * 0.45, -10, r * 0.7, p.cloud, p.night ? 0.1 : 0.45);
        ctx.restore();
      });

      // pesawat dengan jejak bercahaya
      const k = ((t * 0.11) % 1.3) - 0.1;
      const plx = lerp(-30, 430, k);
      const ply = 290 - Math.sin(clamp(k) * Math.PI) * 74 - k * 26;
      trail.push([plx, ply]);
      if (trail.length > 90) trail.shift();
      for (let i = 1; i < trail.length; i += 1) {
        if (Math.abs(trail[i][0] - trail[i - 1][0]) > 40) continue;
        ctx.strokeStyle = rgba('#ffffff', (i / trail.length) * 0.75);
        ctx.lineWidth = 0.4 + (i / trail.length) * 1.8;
        ctx.beginPath();
        ctx.moveTo(...trail[i - 1]);
        ctx.lineTo(...trail[i]);
        ctx.stroke();
      }
      const prev = trail[trail.length - 2] || [plx - 1, ply];
      ctx.save();
      ctx.translate(plx, ply);
      ctx.rotate(Math.atan2(ply - prev[1], plx - prev[0]));
      glow(ctx, 0, 0, 16, '#ffffff', 0.55);
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      [[13, 0], [3, -2.4], [-3, -12], [-6, -12], [-3, -2], [-10, -1.6], [-13, -6], [-15, -6], [-13.5, 0], [-15, 6], [-13, 6], [-10, 1.6], [-3, 2], [-6, 12], [-3, 12], [3, 2.4]]
        .forEach(([a, b], i) => (i ? ctx.lineTo(a, b) : ctx.moveTo(a, b)));
      ctx.fill();
      ctx.restore();

      ctx.drawImage(far, -40 - px * 9, 0, W + 80, H);
      ctx.drawImage(peak, -40 - px * 14, 0, W + 80, H);
      ctx.drawImage(mid, -40 - px * 20, 8, W + 80, H);
      ctx.drawImage(near, -40 - px * 28, 14, W + 80, H);

      // danau
      ctx.fillStyle = vGrad(ctx, 512, H, [p.sky[3], p.sky[2], p.sky[1], p.layers[3]]);
      ctx.fillRect(0, 512, W, H - 512);
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, 512, W, H - 512);
      ctx.clip();
      ctx.globalAlpha = 0.34;
      ctx.translate(0, 1024);
      ctx.scale(1, -1);
      ctx.drawImage(peak, -40 - px * 14, 0, W + 80, H);
      ctx.drawImage(mid, -40 - px * 20, 8, W + 80, H);
      ctx.restore();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 34; i += 1) {
        const y = 516 + i * 5.4;
        const w = (10 + i * 1.9) * (0.55 + 0.45 * Math.sin(t * 2.2 + i * 1.7));
        ctx.fillStyle = rgba(p.sun, 0.55 * (1 - i / 36));
        ctx.fillRect(sx - w / 2 + Math.sin(t * 1.3 + i) * 7, y, w, 1.6);
      }
      ctx.globalCompositeOperation = 'source-over';

      // burung
      ctx.strokeStyle = rgba(p.layers[3], 0.85);
      ctx.lineWidth = 1.6;
      for (let i = 0; i < 5; i += 1) {
        const bx = ((t * 16 + i * 26) % 480) - 40;
        const by = 352 + (i % 3) * 13 + Math.sin(t + i) * 4;
        const f = Math.sin(t * 6 + i) * 3;
        ctx.beginPath();
        ctx.moveTo(bx - 6, by - f);
        ctx.quadraticCurveTo(bx - 3, by - 2, bx, by);
        ctx.quadraticCurveTo(bx + 3, by - 2, bx + 6, by - f);
        ctx.stroke();
      }
      ctx.drawImage(trees, -40 - px * 40, 0, W + 80, H);
    },
  };
}

/* ================= BIRTHDAY: kue, lilin, pesta ================= */
function birthday(p, env) {
  const R = rng(31);
  const bokeh = Array.from({ length: 26 }, () => [R() * W, R() * H, 8 + R() * 34, R() * TAU, p.party[Math.floor(R() * p.party.length)]]);
  const candles = [-48, -24, 0, 24, 48].map((dx, i) => ({ x: 195 + dx, y: 402 + (i % 2 ? 8 : 0) - (i === 2 ? 4 : 0), h: 40 + (i === 2 ? 10 : 0), lit: true, offAt: 0 }));
  const smoke = [];
  const confetti = [];
  const balloons = [];
  let blownAt = null;
  let now = 0;
  const cannon = (x, y, dir, n) => {
    for (let i = 0; i < n; i += 1) {
      confetti.push({ x, y, vx: dir * (40 + R() * 250), vy: -(260 + R() * 430), r: R() * TAU, vr: (R() - 0.5) * 12, f: R() * TAU, w: 5 + R() * 6, h: 8 + R() * 9, c: p.party[Math.floor(R() * p.party.length)], ribbon: R() < 0.16 });
    }
  };
  const blow = () => {
    if (blownAt !== null) return;
    blownAt = now;
    candles.forEach((c, i) => { c.offAt = now + i * 0.09; });
  };
  let partied = false;

  function tier(ctx, cx, top, rx, h, color) {
    const ry = rx * 0.2;
    ctx.beginPath();
    ctx.moveTo(cx - rx, top);
    ctx.lineTo(cx - rx, top + h);
    ctx.ellipse(cx, top + h, rx, ry, 0, Math.PI, 0, true);
    ctx.lineTo(cx + rx, top);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    const g = ctx.createLinearGradient(cx - rx, 0, cx + rx, 0);
    g.addColorStop(0, 'rgba(0,0,0,.34)');
    g.addColorStop(0.3, 'rgba(255,255,255,.2)');
    g.addColorStop(0.55, 'rgba(255,255,255,0)');
    g.addColorStop(1, 'rgba(0,0,0,.4)');
    ctx.fillStyle = g;
    ctx.fill();
    ellipse(ctx, cx, top, rx, ry, p.icing);
    // lelehan krim
    ctx.beginPath();
    ctx.moveTo(cx - rx, top);
    const n = 13;
    for (let i = 0; i < n; i += 1) {
      const a = cx - rx + (i * rx * 2) / n;
      const b = a + (rx * 2) / n;
      const edge = (x) => top + Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2)) * ry;
      const drop = 10 + ((i * 7) % 5) * 5;
      ctx.lineTo(a, edge(a) + 6);
      ctx.bezierCurveTo(a + (b - a) * 0.15, edge(a) + drop + 8, b - (b - a) * 0.15, edge(b) + drop + 8, b, edge(b) + 6);
    }
    ctx.lineTo(cx + rx, top);
    ctx.ellipse(cx, top, rx, ry, 0, 0, Math.PI, true);
    ctx.fillStyle = p.icing;
    ctx.fill();
    const s = rng(rx);
    for (let i = 0; i < 46; i += 1) {
      const x = cx + (s() - 0.5) * rx * 1.8;
      const y = top + h * 0.45 + s() * h * 0.5 + Math.sqrt(Math.max(0, 1 - ((x - cx) / rx) ** 2)) * ry * 0.6;
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(s() * TAU);
      ctx.fillStyle = p.party[i % p.party.length];
      ctx.fillRect(-4, -1.3, 8, 2.6);
      ctx.restore();
    }
  }

  return {
    hint: 'Tap to blow out the candles',
    tap: () => { if (blownAt === null) blow(); else { cannon(20, 660, 1, 40); cannon(370, 660, -1, 40); } },
    update(dt, t) {
      now = t;
      if (blownAt !== null && !partied && t > blownAt + 0.75) {
        partied = true;
        cannon(-6, 640, 1, 130);
        cannon(W + 6, 640, -1, 130);
        for (let i = 0; i < 9; i += 1) balloons.push({ x: 24 + ((i * 97) % 350), y: H + 40 + R() * 260, v: 52 + R() * 34, r: 20 + R() * 9, ph: R() * TAU, c: p.party[i % p.party.length] });
        env.reveal(0.1);
      }
      candles.forEach((c) => {
        if (c.lit && blownAt !== null && t > c.offAt) {
          c.lit = false;
          for (let i = 0; i < 18; i += 1) smoke.push({ x: c.x, y: c.y - c.h - 8, age: -i * 0.07, ph: R() * TAU });
        }
      });
      confetti.forEach((q) => {
        q.vy += 520 * dt;
        q.vx *= 1 - 1.3 * dt;
        q.vy *= 1 - 1.5 * dt;
        q.x += (q.vx + Math.sin(t * 3 + q.f) * 26) * dt;
        q.y += q.vy * dt;
        q.r += q.vr * dt;
        if (q.y > H + 30 && partied) { q.y = -20; q.x = R() * W; q.vy = 20; q.vx = 0; }
      });
      smoke.forEach((s) => { s.age += dt; });
      balloons.forEach((b) => { b.y -= b.v * dt; if (b.y < -80) b.y = H + 80; });
    },
    draw(ctx, t, inp) {
      const lit = candles.filter((c) => c.lit).length / candles.length;
      ctx.fillStyle = vGrad(ctx, 0, H, p.bg);
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = p.light ? 'source-over' : 'lighter';
      bokeh.forEach(([x, y, r, ph, c]) => glow(ctx, x - inp.px * r * 0.4 + Math.sin(t * 0.4 + ph) * 10, ((y - t * (6 + r * 0.2)) % H + H) % H, r * 1.4, c, 0.16 + 0.12 * Math.sin(t + ph)));
      glow(ctx, 195, 380, 260, '#ffb347', lit * (p.light ? 0.35 : 0.34));
      ctx.globalCompositeOperation = 'source-over';

      // lampu hias
      for (let row = 0; row < 2; row += 1) {
        const y0 = 18 + row * 30;
        ctx.strokeStyle = rgba(p.light ? '#4a1630' : '#ffffff', 0.25);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(-10, y0);
        ctx.quadraticCurveTo(195 + row * 60 - 30, y0 + 58, 400, y0 - 8);
        ctx.stroke();
        for (let i = 1; i < 11; i += 1) {
          const k = i / 11;
          const x = (1 - k) ** 2 * -10 + 2 * (1 - k) * k * (165 + row * 60) + k * k * 400;
          const y = (1 - k) ** 2 * y0 + 2 * (1 - k) * k * (y0 + 58) + k * k * (y0 - 8);
          const c = p.party[(i + row) % p.party.length];
          const tw = 0.6 + 0.4 * Math.sin(t * 3 + i * 1.9 + row * 3);
          glow(ctx, x, y + 6, 17, c, tw * (partied ? 0.95 : 0.55));
          ellipse(ctx, x, y + 6, 3.4, 4.6, c);
        }
      }

      const rise = lerp(70, 0, easeBack(t / 0.9));
      ctx.save();
      ctx.translate(-inp.px * 6, rise);
      ellipse(ctx, 195, 598, 160, 27, 'rgba(0,0,0,.22)');
      ellipse(ctx, 195, 586, 146, 26, vGrad(ctx, 560, 612, ['#ffffff', '#b9bfd6']));
      tier(ctx, 195, 504, 122, 72, p.tiers[0]);
      tier(ctx, 195, 428, 82, 62, p.tiers[1]);
      candles.forEach((c, i) => {
        const g = ctx.createLinearGradient(c.x - 4, 0, c.x + 4, 0);
        g.addColorStop(0, p.party[i % p.party.length]);
        g.addColorStop(0.5, '#ffffff');
        g.addColorStop(1, p.party[i % p.party.length]);
        ctx.fillStyle = g;
        ctx.fillRect(c.x - 4, c.y - c.h, 8, c.h);
        ctx.fillStyle = p.party[(i + 2) % p.party.length];
        for (let y = 6; y < c.h; y += 11) ctx.fillRect(c.x - 4, c.y - c.h + y, 8, 3);
        ctx.fillStyle = '#4a3428';
        ctx.fillRect(c.x - 0.8, c.y - c.h - 6, 1.6, 6);
        if (!c.lit) return;
        const fl = Math.sin(t * 13 + i * 2.1) * 0.12 + Math.sin(t * 23 + i) * 0.08;
        const fx = c.x;
        const fy = c.y - c.h - 6;
        const lean = Math.sin(t * 7 + i) * 1.6 + (blownAt !== null ? 9 : 0);
        ctx.globalCompositeOperation = 'lighter';
        glow(ctx, fx, fy - 10, 44, '#ff9f1c', 0.55 + fl);
        ctx.globalCompositeOperation = 'source-over';
        const hh = 24 * (1 + fl);
        ctx.beginPath();
        ctx.moveTo(fx + lean, fy - hh);
        ctx.bezierCurveTo(fx + 9, fy - hh * 0.45, fx + 7, fy, fx, fy);
        ctx.bezierCurveTo(fx - 7, fy, fx - 9, fy - hh * 0.45, fx + lean, fy - hh);
        ctx.fillStyle = vGrad(ctx, fy - hh, fy, ['#ff6b1a', '#ffc53d', '#fff6c8']);
        ctx.fill();
        ellipse(ctx, fx, fy - 5, 2.6, 5, '#ffffff');
      });
      ctx.restore();

      smoke.forEach((s) => {
        if (s.age < 0 || s.age > 2.2) return;
        glow(ctx, s.x + Math.sin(s.age * 4 + s.ph) * 7 * s.age, s.y - s.age * 46, 5 + s.age * 13, p.light ? '#8a7a8c' : '#e8e4f0', 0.32 * (1 - s.age / 2.2));
      });

      balloons.forEach((b) => {
        const x = b.x + Math.sin(t * 1.2 + b.ph) * 12;
        ctx.strokeStyle = rgba(p.light ? '#4a1630' : '#ffffff', 0.4);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(x, b.y + b.r * 1.25);
        ctx.quadraticCurveTo(x + Math.sin(t * 2 + b.ph) * 14, b.y + b.r + 40, x, b.y + b.r + 74);
        ctx.stroke();
        const g = ctx.createRadialGradient(x - b.r * 0.35, b.y - b.r * 0.45, 2, x, b.y, b.r * 1.35);
        g.addColorStop(0, '#ffffff');
        g.addColorStop(0.22, b.c);
        g.addColorStop(1, rgba(b.c, 0.72));
        ellipse(ctx, x, b.y, b.r, b.r * 1.24, g);
        ctx.fillStyle = b.c;
        ctx.beginPath();
        ctx.moveTo(x, b.y + b.r * 1.2);
        ctx.lineTo(x - 4, b.y + b.r * 1.36);
        ctx.lineTo(x + 4, b.y + b.r * 1.36);
        ctx.fill();
      });

      confetti.forEach((q) => {
        ctx.save();
        ctx.translate(q.x, q.y);
        ctx.rotate(q.r);
        ctx.scale(1, Math.cos(t * 7 + q.f));
        if (q.ribbon) {
          ctx.strokeStyle = q.c;
          ctx.lineWidth = 2.6;
          ctx.beginPath();
          ctx.moveTo(-12, 0);
          ctx.bezierCurveTo(-6, -9, 2, 9, 12, 0);
          ctx.stroke();
        } else {
          ctx.fillStyle = q.c;
          ctx.fillRect(-q.w / 2, -q.h / 2, q.w, q.h);
        }
        ctx.restore();
      });
    },
  };
}

/* ================= THANK YOU: buket yang mekar ================= */
function petalSprite(light, dark) {
  const [c, x] = layer(64, 120);
  x.beginPath();
  x.moveTo(32, 118);
  x.bezierCurveTo(-4, 84, -4, 18, 24, 5);
  x.quadraticCurveTo(32, 14, 40, 5);
  x.bezierCurveTo(68, 18, 68, 84, 32, 118);
  x.fillStyle = vGrad(x, 4, 118, [light, light, dark]);
  x.fill();
  x.strokeStyle = 'rgba(255,255,255,.55)';
  x.lineWidth = 1;
  x.stroke();
  x.strokeStyle = rgba(dark, 0.35);
  [-10, 0, 10].forEach((d) => {
    x.beginPath();
    x.moveTo(32, 112);
    x.quadraticCurveTo(32 + d, 70, 32 + d * 1.5, 30);
    x.stroke();
  });
  return c;
}

function thankyou(p, env) {
  const R = rng(19);
  const petals = p.petals.map(([a, b]) => petalSprite(a, b));
  const leaf = petalSprite(p.leaf[0], p.leaf[1]);
  const TIE = [195, 618];
  const specs = [
    [195, 302, 62, 0, 0], [112, 356, 50, 1, 1], [282, 350, 52, 2, 1], [150, 412, 44, 3, 0],
    [247, 420, 46, 0, 1], [80, 444, 35, 2, 0], [314, 440, 36, 1, 0], [196, 470, 38, 2, 1], [132, 280, 30, 1, 0], [266, 270, 32, 3, 1],
  ];
  const make = (x, y, r, c, type, start) => ({ x, y, r, c: c % petals.length, type, start, bend: (R() - 0.5) * 70, rot: R() * TAU, ph: R() * TAU });
  const flowers = specs.map(([x, y, r, c, type], i) => make(x, y, r, c, type, 0.25 + i * 0.13));
  const sprigs = Array.from({ length: 16 }, (_, i) => {
    const a = -Math.PI + 0.35 + (i / 15) * (Math.PI - 0.7);
    return { x: 195 + Math.cos(a) * (130 + R() * 34), y: 450 + Math.sin(a) * (170 + R() * 40), start: R() * 0.6, bend: (R() - 0.5) * 60 };
  });
  const falling = Array.from({ length: 22 }, () => [R() * W, R() * H, 6 + R() * 9, R() * TAU, Math.floor(R() * petals.length)]);
  const flies = Array.from({ length: p.light ? 14 : 34 }, () => [R() * W, 150 + R() * 500, R() * TAU, 0.3 + R()]);
  let now = 0;
  env.reveal(1.3);

  const bez = (a, b, c, k) => (1 - k) ** 2 * a + 2 * (1 - k) * k * b + k * k * c;
  function stem(ctx, x, y, bend, k, width, color) {
    const cx = (TIE[0] + x) / 2 + bend;
    const cy = (TIE[1] + y) / 2 + 40;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(...TIE);
    for (let i = 1; i <= 16; i += 1) ctx.lineTo(bez(TIE[0], cx, x, (i / 16) * k), bez(TIE[1], cy, y, (i / 16) * k));
    ctx.stroke();
    return [cx, cy];
  }
  function blade(ctx, sprite, x, y, angle, len, wid) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.drawImage(sprite, -wid / 2, -len, wid, len);
    ctx.restore();
  }
  function bloom(ctx, f, t, sway) {
    const k = easeBack((t - f.start - 0.55) / 1.1);
    if (t < f.start + 0.55) return;
    const layers = f.type === 0 ? [[9, 1, 0.66], [8, 0.76, 0.62], [6, 0.52, 0.6]] : [[14, 1, 0.34], [11, 0.66, 0.34]];
    ctx.save();
    ctx.translate(f.x + sway, f.y);
    ctx.scale(1, 0.93);
    ellipse(ctx, 0, f.r * 0.16, f.r * 0.8 * k, f.r * 0.72 * k, 'rgba(0,0,0,.12)');
    layers.forEach(([n, size, wid], li) => {
      for (let i = 0; i < n; i += 1) {
        const a = f.rot + li * 0.37 + (i / n) * TAU + Math.sin(t * 0.8 + f.ph) * 0.04;
        blade(ctx, petals[f.c], 0, 0, a, f.r * size * k, f.r * wid * clamp(k));
      }
    });
    const cr = f.r * (f.type === 0 ? 0.17 : 0.24) * k;
    ellipse(ctx, 0, 0, cr, cr, p.center);
    for (let i = 0; i < 22; i += 1) {
      const a = i * 2.4;
      const d = Math.sqrt(i / 22) * cr * 1.15;
      ellipse(ctx, Math.cos(a) * d, Math.sin(a) * d, 1.5 * clamp(k), 1.5 * clamp(k), i % 3 ? '#ffd166' : '#7a3b12');
    }
    ctx.restore();
  }

  return {
    hint: 'Tap to grow more flowers',
    update(dt, t) { now = t; },
    tap(x, y) {
      if (y < 210 || y > 590) return;
      flowers.push(make(x, y, 24 + R() * 20, Math.floor(R() * 4), R() < 0.5 ? 0 : 1, now - 0.3));
      if (flowers.length > 22) flowers.splice(10, 1);
    },
    draw(ctx, t, inp) {
      ctx.fillStyle = vGrad(ctx, 0, H, p.bg);
      ctx.fillRect(0, 0, W, H);
      glow(ctx, 195 - inp.px * 10, 370, 300, p.halo, 0.75);
      glow(ctx, 70 - inp.px * 22, 190, 130, p.halo, 0.45);

      const sway = (ph) => Math.sin(t * 0.9 + ph) * 3 - inp.px * 6;
      sprigs.forEach((s, i) => {
        const k = easeOut((t - s.start) / 1.1);
        const x = s.x + sway(i) * 0.6;
        const [cx, cy] = stem(ctx, x, s.y, s.bend, k, 1.6, rgba(p.leaf[1], 0.8));
        for (let j = 3; j <= 8; j += 1) {
          const u = j / 9;
          if (u > k) break;
          const lx = bez(TIE[0], cx, x, u);
          const ly = bez(TIE[1], cy, s.y, u);
          blade(ctx, leaf, lx, ly, (j % 2 ? 1 : -1) * 0.9 + (x - 195) / 260, 24 * clamp((k - u) * 4), 11);
        }
        if (k > 0.95) for (let d = 0; d < 5; d += 1) ellipse(ctx, x + Math.cos(d * 2.2) * 7, s.y + Math.sin(d * 2.2) * 7, 2.6, 2.6, p.dots);
      });
      flowers.forEach((f) => {
        const k = easeOut((t - f.start) / 0.9);
        if (k <= 0) return;
        const [cx, cy] = stem(ctx, f.x + sway(f.ph), f.y, f.bend, k, 3.2, p.leaf[1]);
        if (k > 0.6) {
          const lx = bez(TIE[0], cx, f.x, 0.55);
          const ly = bez(TIE[1], cy, f.y, 0.55);
          blade(ctx, leaf, lx, ly, (f.x < 195 ? -1 : 1) * 1.15, 54 * clamp((k - 0.6) * 2.5), 27);
        }
      });
      [...flowers].sort((a, b) => a.y - b.y).forEach((f) => bloom(ctx, f, t, sway(f.ph)));

      // pita
      ctx.save();
      ctx.translate(...TIE);
      ctx.fillStyle = p.ribbon;
      [-1, 1].forEach((d) => {
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(d * 30, -34, d * 62, -12, d * 40, 6);
        ctx.bezierCurveTo(d * 26, 14, d * 8, 6, 0, 0);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(0, 2);
        ctx.quadraticCurveTo(d * 20, 26, d * (30 + Math.sin(t * 1.4 + d) * 3), 58);
        ctx.lineTo(d * 16, 52);
        ctx.quadraticCurveTo(d * 8, 26, 0, 2);
        ctx.fill();
      });
      ellipse(ctx, 0, 1, 10, 9, p.ribbon);
      ellipse(ctx, -3, -2, 4, 3, 'rgba(255,255,255,.45)');
      ctx.restore();

      falling.forEach(([x, y, s, ph, c]) => {
        const yy = (y + t * (14 + s)) % (H + 40) - 20;
        ctx.save();
        ctx.translate(x + Math.sin(t * 0.7 + ph) * 26, yy);
        ctx.rotate(ph + t * 0.6);
        ctx.scale(Math.cos(t * 1.4 + ph), 1);
        ctx.globalAlpha = 0.8;
        ctx.drawImage(petals[c], -s / 2, -s, s, s * 1.8);
        ctx.restore();
      });
      ctx.globalCompositeOperation = p.light ? 'source-over' : 'lighter';
      flies.forEach(([x, y, ph, v]) => glow(ctx, x + Math.sin(t * v + ph) * 22, y + Math.cos(t * v * 0.8 + ph) * 16, 7, p.fly, 0.4 + 0.5 * Math.sin(t * 2 + ph)));
      ctx.globalCompositeOperation = 'source-over';
    },
  };
}

/* ================= LOVE: ribuan titik membentuk hati ================= */
function love(p, env) {
  const R = rng(52);
  const N = 1500;
  const outline = Array.from({ length: 721 }, (_, i) => {
    const a = (i / 720) * TAU;
    return [16 * Math.sin(a) ** 3, -(13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a))];
  });
  const lengths = [0];
  for (let i = 1; i < outline.length; i += 1) lengths.push(lengths[i - 1] + Math.hypot(outline[i][0] - outline[i - 1][0], outline[i][1] - outline[i - 1][1]));
  // tepi disebar rata menurut panjang garis, isi disebar rata menurut luas
  const onRim = () => {
    const at = R() * lengths[lengths.length - 1];
    const [x, y] = outline[lengths.findIndex((v) => v >= at)];
    const s = 0.93 + R() * 0.09;
    return [x * s, y * s, s];
  };
  const inside = () => {
    for (;;) {
      const x = (R() - 0.5) * 32;
      const y = R() * 29 - 12;
      let hit = false;
      for (let i = 1; i < outline.length; i += 1) {
        const [ax, ay] = outline[i - 1];
        const [bx, by] = outline[i];
        if (ay > y !== by > y && x < ax + ((y - ay) / (by - ay)) * (bx - ax)) hit = !hit;
      }
      if (hit) return [x * 0.93, y * 0.93, Math.min(1, Math.hypot(x / 16, (y - 2) / 15))];
    }
  };
  const parts = Array.from({ length: N }, (_, i) => {
    const [tx, ty, s] = i < N * 0.45 ? onRim() : inside();
    return {
      tx,
      ty,
      tz: (R() - 0.5) * 11 * Math.sqrt(Math.max(0, 1 - s * s * 0.85)),
      x: R() * W, y: R() * H, vx: 0, vy: 0, r: 2.4 + R() * 4.6, c: p.dust[i % p.dust.length], ph: R() * TAU,
    };
  });
  const stars = Array.from({ length: 110 }, () => [R() * W, R() * H, R() * 1.1 + 0.2, R() * TAU]);
  const rising = Array.from({ length: 16 }, () => [R() * W, R() * H, 4 + R() * 8, R() * TAU]);
  let charge = 0;
  env.reveal(1.5);

  return {
    hint: 'Hold the heart, then let go',
    release() {
      if (charge < 0.35) return;
      parts.forEach((q) => {
        const dx = q.x - 195;
        const dy = q.y - 396;
        const d = Math.hypot(dx, dy) || 1;
        const v = (240 + R() * 520) * charge;
        q.vx = (dx / d) * v + (R() - 0.5) * 120;
        q.vy = (dy / d) * v + (R() - 0.5) * 120;
      });
      charge = 0;
    },
    update(dt, t, inp) {
      charge = inp.down ? Math.min(1, charge + dt * 0.8) : Math.max(0, charge - dt * 2.5);
      const beatPhase = (t * (1.05 + charge * 1.1)) % 1;
      const beat = Math.exp(-(((beatPhase - 0.1) / 0.055) ** 2)) + 0.6 * Math.exp(-(((beatPhase - 0.3) / 0.07) ** 2));
      const scale = 8.7 * (1 + beat * 0.07 + charge * 0.2);
      const rot = Math.sin(t * 0.55) * 0.5 + inp.px * 0.75;
      const cos = Math.cos(rot);
      const sin = Math.sin(rot);
      parts.forEach((q) => {
        const rx = q.tx * cos + q.tz * sin;
        const rz = -q.tx * sin + q.tz * cos;
        const persp = 1 + rz * 0.012;
        const gx = 195 + rx * scale * persp;
        const gy = 396 + q.ty * scale * persp;
        q.depth = persp;
        q.vx += (gx - q.x) * 30 * dt;
        q.vy += (gy - q.y) * 30 * dt;
        const damp = Math.exp(-6.2 * dt);
        q.vx *= damp;
        q.vy *= damp;
        q.x += q.vx * dt;
        q.y += q.vy * dt;
      });
    },
    draw(ctx, t, inp) {
      const bg = ctx.createRadialGradient(195, 390, 10, 195, 390, 470);
      bg.addColorStop(0, p.bg[0]);
      bg.addColorStop(1, p.bg[1]);
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, W, H);
      if (!p.light) {
        stars.forEach(([x, y, r, ph]) => {
          ctx.globalAlpha = 0.25 + 0.5 * Math.abs(Math.sin(t * 0.9 + ph));
          ellipse(ctx, x - inp.px * r * 9, y - inp.py * r * 9, r, r, '#ffffff');
        });
        ctx.globalAlpha = 1;
      }
      rising.forEach(([x, y, s, ph]) => {
        const yy = ((y - t * (12 + s * 2)) % (H + 30) + H + 30) % (H + 30) - 15;
        heartPath(ctx, x + Math.sin(t + ph) * 12, yy, s);
        ctx.fillStyle = rgba(p.dust[1], p.light ? 0.3 : 0.2);
        ctx.fill();
      });
      ctx.globalCompositeOperation = p.light ? 'source-over' : 'lighter';
      glow(ctx, 195, 390, 220 + charge * 90, p.dust[0], (p.light ? 0.22 : 0.3) + charge * 0.3);
      parts.forEach((q) => {
        const tw = 0.62 + 0.38 * Math.sin(t * 3.2 + q.ph);
        const size = q.r * (q.depth || 1) * (p.light ? 0.85 : 1);
        glow(ctx, q.x, q.y, size, q.c, p.light ? 0.95 : tw * clamp(((q.depth || 1) - 0.86) * 4.2, 0.35, 1));
      });
      for (let i = 0; i < 26; i += 1) {
        const q = parts[(i * 57) % N];
        const s = Math.max(0, Math.sin(t * 2.6 + q.ph * 3)) ** 6;
        ctx.fillStyle = rgba(p.light ? p.dust[2] : '#ffffff', s);
        ctx.fillRect(q.x - 6 * s, q.y - 0.5, 12 * s, 1);
        ctx.fillRect(q.x - 0.5, q.y - 6 * s, 1, 12 * s);
      }
      ctx.globalCompositeOperation = 'source-over';
      if (charge > 0.02) {
        ctx.strokeStyle = rgba(p.light ? p.dust[0] : '#ffffff', 0.85);
        ctx.lineWidth = 2.5;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.arc(195, 396, 172, -Math.PI / 2, -Math.PI / 2 + TAU * charge);
        ctx.stroke();
      }
    },
  };
}

/* ================= CELEBRATE: kembang api di atas kota ================= */
function celebrate(p, env) {
  const R = rng(88);
  const [fx, f] = layer();
  const rockets = [];
  const sparks = [];
  const flashes = [];
  let next = 0.1;
  const launch = (x, y) => rockets.push({ x: x + (R() - 0.5) * 30, y: 570, tx: x, ty: y, c: p.bursts[Math.floor(R() * p.bursts.length)], k: 0 });
  const explode = (r) => {
    const kind = Math.floor(R() * 3);
    const n = kind === 1 ? 70 : 120;
    const c2 = p.bursts[Math.floor(R() * p.bursts.length)];
    const speed = 110 + R() * 110;
    const tilt = R() * TAU;
    for (let i = 0; i < n; i += 1) {
      let vx;
      let vy;
      if (kind === 1) {
        const a = (i / n) * TAU;
        const ex = Math.cos(a) * speed;
        const ey = Math.sin(a) * speed * 0.45;
        vx = ex * Math.cos(tilt) - ey * Math.sin(tilt);
        vy = ex * Math.sin(tilt) + ey * Math.cos(tilt);
      } else {
        const a = R() * TAU;
        const v = Math.sqrt(1 - R() ** 2) * speed * (0.8 + R() * 0.45);
        vx = Math.cos(a) * v;
        vy = Math.sin(a) * v;
      }
      sparks.push({ x: r.x, y: r.y, vx, vy, life: kind === 2 ? 2.1 : 1.35, age: 0, c: i % 3 === 0 ? c2 : r.c, g: kind === 2 ? 75 : 42, drag: kind === 2 ? 1.7 : 1.15, tw: R() * TAU });
    }
    flashes.push({ x: r.x, y: r.y, c: r.c, age: 0 });
  };

  const [city, cx] = layer();
  const windows = [];
  let x = -6;
  while (x < W) {
    const w = 22 + R() * 30;
    const h = 34 + R() * 92;
    cx.fillStyle = p.city;
    cx.fillRect(x, 590 - h, w, h);
    if (R() < 0.35) cx.fillRect(x + w / 2 - 1, 590 - h - 18, 2, 18);
    for (let wx = x + 4; wx < x + w - 5; wx += 7) for (let wy = 590 - h + 6; wy < 582; wy += 10) if (R() < 0.34) windows.push([wx, wy, R() * TAU]);
    x += w + 1;
  }
  env.reveal(1.0);

  return {
    hint: 'Tap the sky for fireworks',
    tap(px, py) { if (py < 540) launch(px, py); },
    update(dt, t) {
      if (t > next) {
        launch(50 + R() * 290, 130 + R() * 230);
        next = t + (t < 3 ? 0.25 : 0.45 + R() * 0.35);
      }
      f.globalCompositeOperation = 'destination-out';
      f.fillStyle = `rgba(0,0,0,${1 - Math.exp(-4.2 * dt)})`;
      f.fillRect(0, 0, W, H);
      f.globalCompositeOperation = 'lighter';
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        const ox = r.x;
        const oy = r.y;
        r.k += dt / 0.8;
        const e = easeOut(r.k);
        r.x = lerp(r.x, r.tx, 0.06);
        r.y = lerp(570, r.ty, e);
        f.strokeStyle = rgba('#ffe9b0', 0.9);
        f.lineWidth = 2;
        f.beginPath();
        f.moveTo(ox, oy);
        f.lineTo(r.x, r.y);
        f.stroke();
        if (r.k >= 1) { explode(r); rockets.splice(i, 1); }
      }
      for (let i = sparks.length - 1; i >= 0; i -= 1) {
        const s = sparks[i];
        const ox = s.x;
        const oy = s.y;
        s.age += dt;
        const drag = Math.exp(-s.drag * dt);
        s.vx *= drag;
        s.vy = s.vy * drag + s.g * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const left = 1 - s.age / s.life;
        if (left <= 0) { sparks.splice(i, 1); continue; }
        const flick = left < 0.45 ? 0.5 + 0.5 * Math.sin(t * 40 + s.tw) : 1;
        f.strokeStyle = rgba(s.c, left * flick);
        f.lineWidth = 1 + left * 1.6;
        f.beginPath();
        f.moveTo(ox, oy);
        f.lineTo(s.x, s.y);
        f.stroke();
        if (i % 4 === 0) glow(f, s.x, s.y, 7, s.c, left * flick * 0.7);
      }
      flashes.forEach((q) => { q.age += dt; });
      while (flashes.length && flashes[0].age > 0.9) flashes.shift();
    },
    draw(ctx, t, inp) {
      ctx.fillStyle = vGrad(ctx, 0, 590, p.sky);
      ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'lighter';
      flashes.forEach((q) => glow(ctx, q.x, q.y, 220, q.c, 0.42 * (1 - q.age / 0.9)));
      ctx.drawImage(fx, 0, 0, W, H);
      ctx.drawImage(fx, 0, 0, W, H);
      ctx.globalCompositeOperation = 'source-over';
      ctx.drawImage(city, -inp.px * 5, 0, W, H);
      windows.forEach(([wx, wy, ph]) => {
        ctx.fillStyle = rgba('#ffd98a', Math.sin(t * 0.5 + ph * 4) > -0.6 ? 0.8 : 0.1);
        ctx.fillRect(wx - inp.px * 5, wy, 2.6, 4);
      });
      ctx.fillStyle = vGrad(ctx, 590, H, [p.sky[1], p.city]);
      ctx.fillRect(0, 590, W, H - 590);
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let y = 0; y < 130; y += 3) {
        ctx.globalAlpha = 0.45 * (1 - y / 140);
        ctx.drawImage(fx, 0, (588 - y * 3.4) * 2, W * 2, 6, Math.sin(t * 2 + y * 0.35) * (2 + y * 0.06), 590 + y, W, 2.2);
      }
      ctx.restore();
    },
  };
}

/* ================= EID: lentera dan bulan sabit ================= */
function eid(p, env) {
  const R = rng(64);
  const stars = Array.from({ length: 90 }, () => [R() * W, R() * 470, R() * 1.4 + 0.3, R() * TAU]);
  const motes = Array.from({ length: 40 }, () => [R() * W, R() * H, R() * TAU, 0.4 + R()]);
  const lanterns = [
    { x: 62, len: 214, s: 0.92, on: 0.9, kick: 0 },
    { x: 116, len: 322, s: 0.66, on: 1.5, kick: 0 },
    { x: 282, len: 348, s: 0.74, on: 1.8, kick: 0 },
    { x: 328, len: 236, s: 1, on: 1.2, kick: 0 },
  ];
  const [moon, mx] = layer(150, 150);
  mx.fillStyle = vGrad(mx, 20, 130, ['#fffbe6', p.gold]);
  mx.beginPath();
  mx.arc(75, 75, 56, 0, TAU);
  mx.fill();
  mx.globalCompositeOperation = 'destination-out';
  mx.beginPath();
  mx.arc(100, 60, 50, 0, TAU);
  mx.fill();

  const [land, l] = layer();
  const dome = (x, base, r, h) => {
    l.beginPath();
    l.moveTo(x - r, base);
    l.lineTo(x - r, base - h);
    l.bezierCurveTo(x - r * 1.18, base - h - r * 0.9, x - r * 0.2, base - h - r * 1.05, x, base - h - r * 1.5);
    l.bezierCurveTo(x + r * 0.2, base - h - r * 1.05, x + r * 1.18, base - h - r * 0.9, x + r, base - h);
    l.lineTo(x + r, base);
    l.fill();
    l.fillRect(x - 1, base - h - r * 1.5 - 13, 2, 14);
  };
  const tower = (x, base, h) => {
    l.fillRect(x - 6, base - h, 12, h);
    l.fillRect(x - 10, base - h * 0.66, 20, 5);
    dome(x, base - h, 8, 6);
  };
  l.fillStyle = p.land;
  tower(52, 640, 130);
  tower(338, 640, 130);
  dome(195, 640, 56, 44);
  dome(122, 640, 32, 30);
  dome(268, 640, 32, 30);
  l.fillRect(0, 632, W, H - 632);
  l.globalCompositeOperation = 'destination-out';
  [156, 195, 234].forEach((x) => {
    l.beginPath();
    l.moveTo(x - 9, 640);
    l.lineTo(x - 9, 616);
    l.quadraticCurveTo(x - 9, 604, x, 598);
    l.quadraticCurveTo(x + 9, 604, x + 9, 616);
    l.lineTo(x + 9, 640);
    l.fill();
  });
  env.reveal(1.4);

  function lantern(ctx, q, t, k) {
    const ang = Math.sin(t * 1.1 + q.x) * 0.045 + Math.sin(t * 4) * q.kick;
    ctx.save();
    ctx.translate(q.x, -10);
    ctx.rotate(ang);
    ctx.strokeStyle = rgba(p.gold, 0.7);
    ctx.lineWidth = 1.3;
    ctx.setLineDash([5, 3]);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, q.len * easeOut(t / 1.1));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.translate(0, q.len * easeOut(t / 1.1));
    ctx.scale(q.s, q.s);
    ctx.globalCompositeOperation = p.light ? 'source-over' : 'lighter';
    glow(ctx, 0, 52, 112, p.flame, k * (p.light ? 0.55 : 0.62));
    ctx.globalCompositeOperation = 'source-over';
    const metal = ctx.createLinearGradient(-30, 0, 30, 0);
    metal.addColorStop(0, p.metal[0]);
    metal.addColorStop(0.45, p.metal[1]);
    metal.addColorStop(1, p.metal[0]);
    ctx.fillStyle = metal;
    ctx.beginPath();
    ctx.arc(0, 2, 5, 0, TAU);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-24, 28);
    ctx.bezierCurveTo(-22, 10, -7, 16, 0, 5);
    ctx.bezierCurveTo(7, 16, 22, 10, 24, 28);
    ctx.fill();
    ctx.fillRect(-27, 27, 54, 6);
    const body = () => {
      ctx.beginPath();
      ctx.moveTo(-23, 33);
      ctx.lineTo(23, 33);
      ctx.lineTo(31, 56);
      ctx.lineTo(19, 86);
      ctx.lineTo(-19, 86);
      ctx.lineTo(-31, 56);
      ctx.closePath();
    };
    body();
    const glass = ctx.createRadialGradient(0, 60, 2, 0, 60, 38);
    glass.addColorStop(0, k > 0.05 ? '#fffbe0' : p.glassOff);
    glass.addColorStop(0.55, k > 0.05 ? p.flame : p.glassOff);
    glass.addColorStop(1, p.glassOff);
    ctx.fillStyle = glass;
    ctx.fill();
    ctx.strokeStyle = metal;
    ctx.lineWidth = 2.4;
    ctx.stroke();
    ctx.lineWidth = 1.4;
    [-12, 0, 12].forEach((x) => {
      ctx.beginPath();
      ctx.moveTo(x * 0.9, 33);
      ctx.quadraticCurveTo(x * 1.7, 58, x * 0.8, 86);
      ctx.stroke();
    });
    ctx.beginPath();
    ctx.moveTo(-31, 56);
    ctx.lineTo(31, 56);
    ctx.stroke();
    ctx.fillRect(-23, 85, 46, 6);
    ctx.beginPath();
    ctx.moveTo(-18, 91);
    ctx.quadraticCurveTo(0, 116, 18, 91);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 112, 3.6, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  return {
    hint: 'Tap a lantern to swing it',
    tap(x) {
      lanterns.forEach((q) => { if (Math.abs(q.x - x) < 36) q.kick = 0.16; });
    },
    update(dt) { lanterns.forEach((q) => { q.kick *= Math.exp(-1.3 * dt); }); },
    draw(ctx, t, inp) {
      ctx.fillStyle = vGrad(ctx, 0, H, p.sky);
      ctx.fillRect(0, 0, W, H);
      // pola bintang delapan yang halus
      ctx.strokeStyle = rgba(p.gold, p.light ? 0.16 : 0.07);
      ctx.lineWidth = 1;
      for (let y = 30; y < H; y += 78) {
        for (let x = 0; x < W + 40; x += 78) {
          for (let k = 0; k < 2; k += 1) {
            ctx.save();
            ctx.translate(x - inp.px * 4, y);
            ctx.rotate((k * Math.PI) / 4 + t * 0.03);
            ctx.strokeRect(-19, -19, 38, 38);
            ctx.restore();
          }
        }
      }
      stars.forEach(([x, y, r, ph]) => {
        ctx.globalAlpha = 0.3 + 0.6 * Math.abs(Math.sin(t * 0.8 + ph));
        ellipse(ctx, x - inp.px * r * 5, y, r, r, p.light ? p.gold : '#fff7d6');
      });
      ctx.globalAlpha = 1;
      const mk = easeOut(t / 2);
      glow(ctx, 200 - inp.px * 8, lerp(460, 348, mk), 150, p.gold, p.light ? 0.5 : 0.42);
      ctx.drawImage(moon, 125 - inp.px * 8, lerp(385, 273, mk), 150, 150);
      ctx.drawImage(land, -inp.px * 3, 0, W, H);
      lanterns.forEach((q) => lantern(ctx, q, t, easeOut((t - q.on) / 0.5) * (0.9 + 0.1 * Math.sin(t * 9 + q.x))));
      ctx.globalCompositeOperation = p.light ? 'source-over' : 'lighter';
      motes.forEach(([x, y, ph, v]) => glow(ctx, x + Math.sin(t * v + ph) * 18, ((y - t * v * 12) % H + H) % H, 6, p.flame, 0.35 + 0.4 * Math.sin(t * 2 + ph)));
      ctx.globalCompositeOperation = 'source-over';
    },
  };
}

/* ---------- daftar tema dan warnanya ---------- */
export const THEMES = [
  {
    id: 'travel', name: 'Travel', title: 'Bon voyage', msg: 'Have the best trip!', make: travel,
    palettes: [
      { name: 'Golden hour', swatch: '#f08a6e', ink: '#fff', sky: ['#1b2a5e', '#6b4a86', '#e8788a', '#ffc27a'], sun: '#fff1c1', cloud: '#ffd9c4', layers: ['#9a729f', '#664f88', '#3b316b', '#161336'] },
      { name: 'Blue morning', swatch: '#5aa9e0', ink: '#fff', sky: ['#0d447a', '#2f7dc0', '#93cdee', '#ffeccb'], sun: '#fff7df', cloud: '#ffffff', layers: ['#86afd0', '#4f7ea8', '#2a5376', '#0d2640'] },
      { name: 'Aurora night', swatch: '#1f8a7a', ink: '#fff', night: true, sky: ['#030617', '#0a1a3a', '#0f3b52', '#1d6b68'], sun: '#e8f6ff', cloud: '#7dd3c7', layers: ['#1d4a5c', '#133447', '#0b2132', '#040d18'] },
    ],
  },
  {
    id: 'birthday', name: 'Birthday', title: 'Happy birthday', msg: 'Make it a great one!', make: birthday,
    palettes: [
      { name: 'Midnight party', swatch: '#4c2a94', ink: '#fff', bg: ['#2d1760', '#0c061e'], tiers: ['#ec5fa4', '#8b5cf6'], icing: '#fff1dc', party: ['#ff6fae', '#ffd166', '#70d6ff', '#a4ea6b', '#c4a1ff'] },
      { name: 'Peach cream', swatch: '#ffb7a8', ink: '#4a1630', light: true, bg: ['#fff0e6', '#ffc3b8'], tiers: ['#ff7a93', '#ffb56b'], icing: '#fffaf2', party: ['#ff4f7d', '#ff9f1c', '#2ec4b6', '#7b61ff', '#ffd23f'] },
      { name: 'Ocean pop', swatch: '#0e7ab5', ink: '#fff', bg: ['#0d4a70', '#03121f'], tiers: ['#0ea5e9', '#2dd4bf'], icing: '#f0fdff', party: ['#38bdf8', '#a4ea6b', '#fde047', '#fb7185', '#ffffff'] },
    ],
  },
  {
    id: 'thanks', name: 'Thank you', title: 'Thank you', msg: 'It means a lot to me.', make: thankyou,
    palettes: [
      { name: 'Cream garden', swatch: '#f6dcc8', ink: '#4a2135', light: true, bg: ['#fffaf2', '#f4ded0'], halo: '#ffd3c2', petals: [['#ffb3c4', '#e23e6b'], ['#ffdc8f', '#ee7f16'], ['#dcc2ff', '#8b3fe0'], ['#ffffff', '#f09ab0']], leaf: ['#82bd7a', '#2f6b45'], center: '#c2410c', dots: '#f59e9e', ribbon: '#c8385f', fly: '#f7a8b8' },
      { name: 'Midnight bloom', swatch: '#12454c', ink: '#fff', bg: ['#0f3a42', '#03100f'], halo: '#1f8a80', petals: [['#ffc9d8', '#f43f72'], ['#ffedb0', '#f0a500'], ['#c9e8ff', '#3b82d6'], ['#ffffff', '#c4b5fd']], leaf: ['#55c79a', '#12634a'], center: '#7c2d12', dots: '#fde68a', ribbon: '#e8b04b', fly: '#fde68a' },
      { name: 'Lilac dream', swatch: '#c3adf5', ink: '#2a1a55', light: true, bg: ['#f6f1ff', '#cdbdf4'], halo: '#ffffff', petals: [['#ffffff', '#a78bfa'], ['#f5c2ff', '#a21caf'], ['#bcd4ff', '#4f46e5'], ['#ffd9e6', '#db2777']], leaf: ['#7fb8a4', '#2c6b62'], center: '#5b21b6', dots: '#ffffff', ribbon: '#6d28d9', fly: '#ffffff' },
    ],
  },
  {
    id: 'love', name: 'Love', title: 'With all my love', msg: 'Stay close, wherever you go.', make: love,
    palettes: [
      { name: 'Rose night', swatch: '#8d1846', ink: '#fff', bg: ['#45092c', '#0c020d'], dust: ['#ff2e63', '#ff7a9c', '#ffd1dc'] },
      { name: 'Galaxy', swatch: '#3b2a86', ink: '#fff', bg: ['#1f1452', '#04030e'], dust: ['#a855f7', '#f472b6', '#8ec5ff'] },
      { name: 'Blush', swatch: '#ffc2d1', ink: '#6d0f2e', light: true, bg: ['#fff6f8', '#ffc4d3'], dust: ['#e11d48', '#fb5c7d', '#9f1239'] },
    ],
  },
  {
    id: 'celebrate', name: 'Celebrate', title: 'Happy new year', msg: 'Here’s to new places!', make: celebrate,
    palettes: [
      { name: 'Midnight gold', swatch: '#1a1f5c', ink: '#fff', sky: ['#04081f', '#241b57'], city: '#070a1c', bursts: ['#ffd166', '#ff70a6', '#70d6ff', '#ffffff'] },
      { name: 'Neon', swatch: '#10242c', ink: '#fff', sky: ['#030505', '#0e2730'], city: '#040a0d', bursts: ['#a4ea6b', '#38bdf8', '#c084fc', '#fb7185'] },
      { name: 'Dusk', swatch: '#8a2f5a', ink: '#fff', sky: ['#1f0a35', '#8c3158'], city: '#1a0720', bursts: ['#fff1a8', '#ff9e7a', '#a5b4fc', '#ffffff'] },
    ],
  },
  {
    id: 'eid', name: 'Eid', title: 'Eid Mubarak', msg: 'Wishing you peace and joy.', make: eid,
    palettes: [
      { name: 'Emerald', swatch: '#0b5744', ink: '#fff', sky: ['#04261f', '#0a5240', '#08372c'], gold: '#f5c451', metal: ['#8a5f14', '#ffe29a'], flame: '#ffb02e', glassOff: '#0f3d33', land: '#021a14' },
      { name: 'Royal blue', swatch: '#1c2f66', ink: '#fff', sky: ['#070d24', '#1c2f66', '#101c42'], gold: '#ffc94d', metal: ['#7d5410', '#ffdf8a'], flame: '#ff9f1c', glassOff: '#17264f', land: '#050a1c' },
      { name: 'Warm sand', swatch: '#e7c995', ink: '#3b2406', light: true, sky: ['#fbf0d9', '#f2d8a7', '#e8c085'], gold: '#b07d12', metal: ['#6b430a', '#d9a441'], flame: '#ff9500', glassOff: '#8a6a3a', land: '#7a5520' },
    ],
  },
];

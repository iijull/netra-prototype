// "Send as a gift" versi desktop. Aturan dan kartu ucapannya sama dengan NETRA 2027.
import {
  THEMES,
  paletteFor,
  syncGiftPreview,
  updateGiftPreview,
} from '../gift-card.js?v=261230104923';
import { openGiftReveal } from '../gift-reveal.js?v=261230104923';

export const MAX_RECIPIENTS = 10;
export const LABEL_COLORS = [
  '#a4ea6b',
  '#60b7eb',
  '#c084fc',
  '#f472b6',
  '#fbbf24',
  '#6ee7b7',
];

const person = (i = 0) => ({
  name: '',
  email: '',
  label: '',
  color: LABEL_COLORS[i % LABEL_COLORS.length],
});
const firstName = (r) => (r.name || '').trim().split(' ')[0];
const isDefaultMessage = (msg) => THEMES.some((t) => t.msg === msg);

export function newGift(extra = {}) {
  return {
    recipients: [person()],
    previewIndex: 0,
    occasion: 'Travel',
    cardColor: 0,
    message: THEMES[0].msg,
    when: 'now',
    schedule: '',
    draft: null,
    editId: null,
    ...extra,
  };
}

/* ---------- typo domain email: disarankan, tidak memblokir ---------- */
const MAIL_TYPOS = {
  'gmial.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmal.com': 'gmail.com',
  'gamil.com': 'gmail.com',
  'gnail.com': 'gmail.com',
  'gmail.co': 'gmail.com',
  'gmail.cm': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'hotmial.com': 'hotmail.com',
  'hotmai.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
  'iclod.com': 'icloud.com',
  'icoud.com': 'icloud.com',
};
export function mailSuggestion(value) {
  const m = String(value || '')
    .trim()
    .toLowerCase()
    .match(/^([^@\s]+)@([^@\s]+)$/);
  if (!m) return '';
  const fixed =
    MAIL_TYPOS[m[2]] ||
    m[2].replace(/\.(con|cmo|ocm|comm|vom|xom|cpm)$/, '.com');
  return fixed === m[2] ? '' : `${m[1]}@${fixed}`;
}

/* jendela tengah layar untuk animasi buka hadiah */
export function showReveal(options) {
  const dialog = document.createElement('dialog');
  dialog.className = 'd-gift-stage';
  dialog.setAttribute('aria-label', `Gift from ${options.from}`);
  const frame = document.createElement('div');
  dialog.append(frame);
  document.body.append(dialog);
  dialog.addEventListener('cancel', (e) => e.preventDefault());
  dialog.showModal();
  openGiftReveal({ ...options, host: frame, screen: 'desktop' });
  const observer = new MutationObserver(() => {
    if (frame.childElementCount) return;
    observer.disconnect();
    dialog.close();
    dialog.remove();
  });
  observer.observe(frame, { childList: true });
}

export function createGiftFlow(ctx) {
  const { state, lang, esc, ICONS, formatPrice, scheduleField } = ctx;
  const gift = () => state.gift;

  const hint = (value, inputId) => {
    const s = mailSuggestion(value);
    return s
      ? `${lang('Maksudnya', 'Did you mean')} <strong translate="no">${esc(s)}</strong>? <button type="button" class="link-btn" data-action="fix-email" data-input="${inputId}" data-value="${esc(s)}">${lang('Pakai ini', 'Use it')}</button>`
      : '';
  };
  const showHint = (input) => {
    const box = document.querySelector(`[data-mail-hint="${input.id}"]`);
    if (box) box.innerHTML = hint(input.value, input.id);
    return mailSuggestion(input.value);
  };
  /* diperingatkan sekali; tekan tombol lagi berarti emailnya memang itu */
  const accepted = new Set();
  function needsMailCheck(input) {
    const value = input.value.trim().toLowerCase();
    if (!showHint(input) || accepted.has(value)) return false;
    accepted.add(value);
    input.focus();
    input.scrollIntoView({ block: 'center' });
    ctx.toast(
      lang(
        'Cek alamat emailnya. Tekan sekali lagi kalau sudah benar.',
        'Check the email address. Press again to keep it.',
      ),
    );
    return true;
  }

  function view() {
    const g = gift();
    const who = g.recipients[g.previewIndex] || g.recipients[0];
    const custom = typeof who.message === 'string';
    const many = g.recipients.length > 1;
    const name = firstName(who);
    return {
      who,
      custom,
      message: custom ? who.message : g.message,
      fieldLabel: custom
        ? `${lang('Pesan untuk', 'Message for')} ${name || lang('orang ini', 'this person')}`
        : many
          ? lang('Pesan untuk semua', 'Message for everyone')
          : lang('Pesanmu', 'Your message'),
      toggleLabel: custom
        ? lang(
            'Pakai pesan yang sama untuk semua',
            'Use the same message for everyone',
          )
        : `${lang('Tulis pesan khusus untuk', 'Write a different message for')} ${name || lang('orang ini', 'this person')}`,
    };
  }
  const cardProps = () => {
    const v = view();
    return {
      theme: gift().occasion,
      color: gift().cardColor,
      name: firstName(v.who) || lang('Temanmu', 'Your friend'),
      message: v.message,
    };
  };
  const chipText = (r, i) =>
    `${firstName(r) || `${lang('Penerima', 'Recipient')} ${i + 1}`}${typeof r.message === 'string' ? ' ✎' : ''}`;

  /* perbarui tanpa render ulang supaya kursor tidak loncat */
  function refresh() {
    const v = view();
    const set = (id, text) => {
      const el = document.getElementById(id);
      if (el) el.textContent = text;
    };
    updateGiftPreview(cardProps());
    set('d-gift-msg-label', v.fieldLabel);
    set('d-gift-msg-toggle', v.toggleLabel);
    set('d-gift-msg-count', `${v.message.length}/45`);
    gift().recipients.forEach((r, i) => set(`d-gift-chip-${i}`, chipText(r, i)));
  }

  function recipientCard(r, i) {
    const n = gift().recipients.length;
    const emailId = `d-gift-email-${i}`;
    return `<fieldset class="gift-person">
      <div class="gift-person-head">
        <strong id="d-gift-title-${i}" translate="no">${esc(r.name.trim() || `${lang('Penerima', 'Recipient')} ${i + 1}`)}</strong>
        ${n > 1 ? `<button type="button" class="link-btn" data-action="gift-remove" data-index="${i}">${ICONS.trash} ${lang('Hapus', 'Remove')}</button>` : ''}
      </div>
      <div class="d-grid-2">
        <label>${lang('Nama', 'Name')}<input class="input-box" data-gf="name" data-index="${i}" required minlength="2" value="${esc(r.name)}" placeholder="${lang('Nama lengkap', 'Full name')}"></label>
        <label>Email<input id="${emailId}" class="input-box" type="email" data-gf="email" data-index="${i}" required value="${esc(r.email)}" placeholder="name@email.com"><span class="mail-hint" data-mail-hint="${emailId}">${hint(r.email, emailId)}</span></label>
      </div>
      ${
        r.labelOpen || r.label
          ? `<div class="gift-label-row">
          <label>${lang('Label (opsional)', 'Label (optional)')}<input class="input-box" data-gf="label" data-index="${i}" maxlength="20" value="${esc(r.label)}" placeholder="${lang('mis. Keluarga, Kantor', 'e.g. Family, Work')}"></label>
          <div class="gift-swatches" role="group" aria-label="${lang('Warna label', 'Label color')}">${LABEL_COLORS.map((c) => `<button type="button" class="gift-swatch" style="background:${c}" aria-label="${c}" aria-pressed="${r.color === c}" data-action="gift-color" data-index="${i}" data-color="${c}"></button>`).join('')}</div>
        </div>
        <small class="gift-note">${lang('Cuma kamu yang lihat. Memudahkan mencarinya saat isi ulang.', 'Only you see it. It helps you find them when you top up.')}</small>`
          : `<button type="button" class="link-btn gift-add-label" data-action="gift-label-open" data-index="${i}">+ ${lang('Tambah label', 'Add a label')}</button>`
      }
    </fieldset>`;
  }

  function render() {
    const g = gift();
    const d = g.draft;
    const n = g.recipients.length;
    g.previewIndex = Math.min(g.previewIndex, n - 1);
    const v = view();
    const theme = THEMES.find((t) => t.name === g.occasion) || THEMES[0];
    return `<section class="container gift-page">
      <button class="link-btn match-back" data-action="gift-back">${ICONS.chevronLeft} ${lang('Kembali', 'Back')}</button>
      <h1>${lang('Kirim sebagai hadiah', 'Send as a gift')}</h1>
      <p class="gift-sub">${esc(d.title)} · ${esc(d.spec)}</p>
      <form id="d-gift-form" class="d-grid-checkout" novalidate>
        <div class="gift-col">
          <section class="card">
            <h2>${lang('Siapa penerimanya?', 'Who gets it?')}</h2>
            ${g.recipients.map(recipientCard).join('')}
            ${
              n < MAX_RECIPIENTS
                ? `<button type="button" class="btn btn--soft btn--full" data-action="gift-add">+ ${lang('Tambah orang lain', 'Add another person')}</button>`
                : `<small class="gift-note">${lang(`Maksimal ${MAX_RECIPIENTS} orang per hadiah.`, `Up to ${MAX_RECIPIENTS} people per gift.`)}</small>`
            }
            <small class="gift-note">${lang('Tiap orang dapat eSIM, QR, dan panduan pasang sendiri lewat email.', 'Each person gets their own eSIM, QR code and setup guide by email.')}</small>
          </section>

          <section class="card">
            <h2>${lang('Kartu ucapan', 'Greeting card')}</h2>
            <div class="tools" role="group" aria-label="${lang('Tema kartu', 'Card theme')}">${THEMES.map((t) => `<button type="button" translate="no" data-action="gift-theme" data-theme-name="${t.name}" aria-pressed="${g.occasion === t.name}">${t.name}</button>`).join('')}</div>
            <div class="gift-swatches" role="group" aria-label="${lang('Warna kartu', 'Card color')}">${theme.palettes.map((p, i) => `<button type="button" class="gift-swatch" style="background:${p.swatch}" aria-label="${p.name}" aria-pressed="${g.cardColor === i}" data-action="gift-card-color" data-index="${i}"></button>`).join('')}<small class="gift-note" translate="no">${paletteFor(g.occasion, g.cardColor).name}</small></div>
            ${
              n > 1
                ? `<div>
              <small class="gift-note">${lang('Klik nama untuk melihat kartunya.', 'Click a name to see their card.')}</small>
              <div class="tools">${g.recipients.map((r, i) => `<button type="button" id="d-gift-chip-${i}" translate="no" data-action="gift-preview" data-index="${i}" aria-pressed="${g.previewIndex === i}">${esc(chipText(r, i))}</button>`).join('')}</div>
            </div>`
                : ''
            }
            <label><span id="d-gift-msg-label">${esc(v.fieldLabel)}</span>
              <span class="gift-msg-box"><input id="d-gift-msg" class="input-box" maxlength="45" value="${esc(v.message)}" placeholder="${lang('Tulis pesan singkat', 'Write a short message')}"><span id="d-gift-msg-count">${v.message.length}/45</span></span>
            </label>
            ${n > 1 ? `<button type="button" id="d-gift-msg-toggle" class="link-btn" data-action="gift-msg-toggle">${esc(v.toggleLabel)}</button>` : ''}
          </section>

          <section class="card">
            <h2>${lang('Kapan dikirim?', 'When should it arrive?')}</h2>
            <div class="tools">
              <button type="button" data-action="gift-when" data-val="now" aria-pressed="${g.when !== 'later'}">${lang('Langsung setelah bayar', 'Right after you pay')}</button>
              <button type="button" data-action="gift-when" data-val="later" aria-pressed="${g.when === 'later'}">${lang('Jadwalkan', 'Schedule')}</button>
            </div>
            ${g.when === 'later' ? scheduleField(g) : ''}
            <small class="gift-note">${lang('Dikirim lewat email, berisi kartu ucapan dan link eSIM.', 'Sent by email, with the card and eSIM link.')}</small>
          </section>
        </div>

        <aside class="card d-sticky-col gift-aside">
          <div class="gc-slot" id="d-gift-card-slot" translate="no"></div>
          <button type="button" class="link-btn" data-action="gift-reveal-preview">${ICONS.gift} ${lang('Lihat cara mereka membukanya', 'Preview how they open it')}</button>
          <div class="gift-total">
            <small>${n} ${lang('penerima', n === 1 ? 'recipient' : 'recipients')} · ${formatPrice(d.priceIDR)}</small>
            <strong>${formatPrice(d.priceIDR * n)}</strong>
          </div>
          ${
            g.editId
              ? `<button type="submit" value="save" class="btn btn--primary btn--full">${lang('Simpan perubahan', 'Save changes')}</button>`
              : `<button type="submit" value="checkout" class="btn btn--primary btn--full">Checkout</button>
          <button type="submit" value="cart" class="btn btn--secondary btn--full">${ICONS.bag} ${lang('Tambah ke keranjang', 'Add to cart')}</button>`
          }
        </aside>
      </form>
    </section>`;
  }

  /* dipanggil setiap selesai render: pasang (atau lepas) preview kartu */
  function afterRender() {
    const slot = document.getElementById('d-gift-card-slot');
    syncGiftPreview(slot, slot ? cardProps() : null);
  }

  function input(target) {
    const g = gift();
    if (target.id === 'd-gift-msg') {
      const v = view();
      if (v.custom) v.who.message = target.value;
      else g.message = target.value;
      refresh();
      return true;
    }
    const field = target.dataset.gf;
    if (!field) return false;
    const i = Number(target.dataset.index);
    const who = g.recipients[i];
    if (!who) return true;
    who[field] = target.value;
    target.setCustomValidity('');
    if (field === 'email') {
      const box = document.querySelector(`[data-mail-hint="${target.id}"]`);
      if (box) box.innerHTML = '';
    }
    const heading = document.getElementById(`d-gift-title-${i}`);
    if (heading)
      heading.textContent =
        who.name.trim() || `${lang('Penerima', 'Recipient')} ${i + 1}`;
    refresh();
    return true;
  }

  function click(action, el) {
    const g = gift();
    const i = Number(el.dataset.index);
    switch (action) {
      case 'gift-add':
        g.recipients.push(person(g.recipients.length));
        ctx.render();
        document.getElementById(`d-gift-email-${g.recipients.length - 1}`)
          ?.closest('.gift-person')
          ?.querySelector('input')
          ?.focus();
        return true;
      case 'gift-remove':
        g.recipients.splice(i, 1);
        break;
      case 'gift-label-open':
        g.recipients[i].labelOpen = true;
        break;
      case 'gift-color':
        g.recipients[i].color = el.dataset.color;
        break;
      case 'gift-theme': {
        const next = THEMES.find((t) => t.name === el.dataset.themeName);
        if (isDefaultMessage(g.message)) g.message = next.msg;
        g.occasion = next.name;
        g.cardColor = 0;
        break;
      }
      case 'gift-card-color':
        g.cardColor = i;
        break;
      case 'gift-preview':
        g.previewIndex = i;
        break;
      case 'gift-msg-toggle': {
        const v = view();
        if (v.custom) delete v.who.message;
        else v.who.message = g.message;
        break;
      }
      case 'gift-when':
        g.when = el.dataset.val;
        break;
      case 'gift-reveal-preview': {
        const card = cardProps();
        showReveal({
          preview: true,
          theme: card.theme,
          color: card.color,
          to: card.name,
          message: card.message,
          from: state.user.firstName,
          plan: ctx.text(`${g.draft.title} · ${g.draft.spec}`),
        });
        return true;
      }
      case 'fix-email': {
        const field = document.getElementById(el.dataset.input);
        if (field) {
          field.value = el.dataset.value;
          field.dispatchEvent(new Event('input', { bubbles: true }));
        }
        return true;
      }
      default:
        return false;
    }
    ctx.render();
    return true;
  }

  function validate(form) {
    const g = gift();
    const emails = g.recipients.map((r) => r.email.trim().toLowerCase());
    form.querySelectorAll('[data-gf="email"]').forEach((field) => {
      const i = Number(field.dataset.index);
      field.setCustomValidity(
        emails.indexOf(emails[i]) !== i
          ? lang(
              'Email ini sudah ada di daftar.',
              'This email is already on the list.',
            )
          : '',
      );
    });
    form.querySelectorAll('[data-gf="name"]').forEach((field) => {
      field.setCustomValidity(
        field.value.trim().length < 2
          ? lang('Isi nama penerima.', 'Enter a recipient name.')
          : '',
      );
    });
    if (!form.reportValidity()) return false;
    if (
      [...form.querySelectorAll('[data-gf="email"]')].filter(needsMailCheck)
        .length
    )
      return false;
    return ctx.requireFutureSchedule(g, form);
  }

  function cartLine() {
    const g = gift();
    const recipients = g.recipients.map((r) => ({
      name: r.name.trim(),
      email: r.email.trim(),
      label: r.label.trim(),
      color: r.color,
      ...(r.message?.trim() ? { message: r.message.trim() } : {}),
    }));
    const emails = recipients
      .map((r) => r.email.toLowerCase())
      .sort()
      .join(',');
    const { tripmix, ...draft } = g.draft;
    return {
      ...draft,
      id: g.editId || `${tripmix ? 'tm-' : ''}gift-${Date.now()}`,
      tripmix,
      key: `gift|${draft.planId}|${emails}`,
      audience: 'gift',
      recipients,
      qty: recipients.length,
      occasion: g.occasion,
      cardColor: g.cardColor,
      message: g.message,
      when: g.when,
      schedule: g.schedule,
      selected: true,
    };
  }

  return {
    render,
    afterRender,
    input,
    click,
    validate,
    cartLine,
    needsMailCheck,
    showHint,
  };
}

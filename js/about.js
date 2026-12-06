/* Форма «Розкажи ідею в двох реченнях»: заявка йде в Telegram через обробник (data-endpoint).
   Обробник - tools/form-worker (Cloudflare Worker з токеном бота; токен НЕ лежить на сайті). */
(() => {
  const form = document.querySelector('#about .ab-form');
  if (!form) return;
  const msg = form.querySelector('.ab-form__msg');
  const btn = form.querySelector('.ab-form__btn');
  const endpoint = form.dataset.endpoint;
  const born = Date.now();   /* обробник відсіює «заповнено за мить» - так роблять боти */

  const EN = document.documentElement.lang === 'en';
  const OK = EN ? 'Got your idea! I’ll message you as soon as I’ve looked at it, usually the same day.' : 'Ідея вже в мене. Напишу в Telegram, щойно розберу - зазвичай того ж дня.';
  const ERR = EN ? 'Couldn’t send it. Try again or message me directly on Telegram <a href="https://t.me/thisisdi" target="_blank" rel="noopener">@thisisdi</a>.' : 'Не вдалося надіслати. Спробуй ще раз або напиши напряму в Telegram <a href="https://t.me/thisisdi" target="_blank" rel="noopener">@thisisdi</a>.';

  const show = (html, ok) => {
    msg.innerHTML = html;
    msg.className = 'ab-form__msg ' + (ok ? 'is-ok' : 'is-err');
    msg.hidden = false;
  };

  /* ---------- контакт: @нік у Telegram або телефон будь-якої країни (+ код країни, усього 8-15 цифр) ---------- */
  const tel = form.contact;
  const hint = form.querySelector('.ab-field__hint');
  const CODES = /^(?:1|7|2[07]|3[0-469]|4[013-9]|5[1-8]|6[0-6]|8[1246]|9[0-58]|21[12368]|2[2-6]\d|29[01789]|35\d|37\d|38[0-35-79]|42[013]|50\d|59\d|67[02-9]|68[0-35-9]|69[0-2]|85[02356]|88[06]|96[0-8]|97[0-7]|99[2-68])/;
  const EXACT = [['380', 12], ['48', 11], ['1', 11], ['7', 11]];   /* країни з точною довжиною номера */
  const T_TEL = EN ? 'Enter your Telegram @username or a WhatsApp number with the country code, for example +1 555 123 4567.' : 'Напиши @нік у Telegram або номер телефону з кодом країни, наприклад +380 67 123 45 67.';
  const OKCH = /[^\w@+()\-.\s\/:]/;   /* дозволені знаки: латиниця, цифри, _ @ + ( ) - . / : пробіл */
  /* нік Telegram: 5-32 знаки, латиниця, цифри, _, починається з літери; t.me/нік теж підходить */
  const nick = (v) => {
    const m = v.trim().match(/^(?:https?:\/\/)?(?:t\.me\/|telegram\.me\/|@)?([A-Za-z][A-Za-z0-9_]{3,30}[A-Za-z0-9])$/);
    return m && /[A-Za-z@\/]/.test(v) && !/__/.test(m[1]) ? '@' + m[1] : '';
  };
  /* повертає +цифри або '' */
  const phone = (v) => {
    if (/[^\d+()\-.\s]/.test(v)) return '';
    const plus = /^\s*\+/.test(v);
    let d = v.replace(/\D/g, '');
    if (!plus && d.startsWith('00')) d = d.slice(2);
    else if (!plus && /^0[3-9]\d{8}$/.test(d)) d = '38' + d;          /* 067... -> +380 67... */
    else if (!plus && d.length < 11) return '';                        /* без коду країни не зрозуміло, звідки номер */
    if (d.length < 8 || d.length > 15 || !CODES.test(d)) return '';
    const ex = EXACT.find(([code]) => d.startsWith(code));
    if (ex && d.length !== ex[1]) return '';
    if (/(\d)\1{6,}/.test(d)) return '';                               /* 0000000 */
    return '+' + d;
  };
  const contactOf = (v) => (/[A-Za-z@\/]/.test(v) ? nick(v) : phone(v));
  const pretty = (p) => (p.startsWith('+380') ? p.replace(/^(\+380)(\d\d)(\d{3})(\d\d)(\d\d)$/, '$1 $2 $3 $4 $5') : p);
  const warn = (on) => { hint.hidden = !on; if (on) hint.textContent = T_TEL; tel.setAttribute('aria-invalid', on); tel.closest('.ab-field').classList.toggle('is-bad', on); };
  /* букви, @ тощо просто не вводяться, а підказка пояснює чому */
  tel.addEventListener('beforeinput', (e) => { if (e.data && OKCH.test(e.data) && e.inputType === 'insertText') { e.preventDefault(); warn(true); } });
  tel.addEventListener('input', () => {
    const clean = tel.value.replace(new RegExp(OKCH.source, 'g'), '');
    if (clean !== tel.value) { tel.value = clean; setTimeout(() => warn(true)); } else warn(false);
  });
  tel.addEventListener('blur', () => { const p = contactOf(tel.value); if (p) tel.value = pretty(p); else if (tel.value.trim()) warn(true); });

  form.addEventListener('input', (e) => e.target.closest('.ab-field')?.classList.remove('is-bad'));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idea = form.idea.value.trim();
    const typed = form.contact.value.trim();
    const contact = contactOf(typed);
    /* порожні поля - підсвітити й поставити курсор у перше */
    form.querySelectorAll('.ab-field').forEach((f) => f.classList.remove('is-bad'));
    const empty = [[form.idea, idea], [form.contact, contact]].filter(([, v]) => !v).map(([el]) => el);
    empty.forEach((el) => el.closest('.ab-field').classList.add('is-bad'));
    if (typed && !contact) warn(true);
    if (empty.length) { empty[0].focus(); return; }
    if (form.website.value) return;   /* пастка для ботів */

    msg.hidden = true;
    btn.disabled = true;
    try {
      if (!endpoint) throw new Error('no endpoint');
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea: (EN ? '[EN] ' : '') + idea, contact: pretty(contact), page: location.href, hp: form.website.value, t: Date.now() - born }),
      });
      if (!r.ok) throw new Error(r.status);
      form.classList.add('is-sent');
      show(OK, true);
      form.reset();
      /* етикетка стала коротшою - показати її цілком, щоб було видно, як росте паросток */
      const box = form.getBoundingClientRect();
      if (box.top < 90 || box.bottom > innerHeight) form.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    } catch (err) {
      show(ERR, false);
    } finally {
      btn.disabled = false;
    }
  });
})();

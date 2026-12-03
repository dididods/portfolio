/* Форма «Розкажи ідею в двох реченнях»: заявка йде в Telegram через обробник (data-endpoint).
   Обробник - tools/form-worker (Cloudflare Worker з токеном бота; токен НЕ лежить на сайті). */
(() => {
  const form = document.querySelector('#about .ab-form');
  if (!form) return;
  const msg = form.querySelector('.ab-form__msg');
  const btn = form.querySelector('.ab-form__btn');
  const endpoint = form.dataset.endpoint;

  const OK = 'Ідея вже в мене. Напишу в Telegram, щойно розберу - зазвичай того ж дня.';
  const ERR = 'Не вдалося надіслати. Спробуй ще раз або напиши напряму в Telegram <a href="https://t.me/thisisdi" target="_blank" rel="noopener">@thisisdi</a>.';

  const show = (html, ok) => {
    msg.innerHTML = html;
    msg.className = 'ab-form__msg ' + (ok ? 'is-ok' : 'is-err');
    msg.hidden = false;
  };

  form.addEventListener('input', (e) => e.target.closest('.ab-field')?.classList.remove('is-bad'));

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const idea = form.idea.value.trim();
    const contact = form.contact.value.trim();
    /* порожні поля - підсвітити й поставити курсор у перше */
    form.querySelectorAll('.ab-field').forEach((f) => f.classList.remove('is-bad'));
    const empty = [[form.idea, idea], [form.contact, contact]].filter(([, v]) => !v).map(([el]) => el);
    empty.forEach((el) => el.closest('.ab-field').classList.add('is-bad'));
    if (empty.length) { empty[0].focus(); return; }
    if (form.website.value) return;   /* пастка для ботів */

    msg.hidden = true;
    btn.disabled = true;
    try {
      if (!endpoint) throw new Error('no endpoint');
      const r = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idea, contact, page: location.href }),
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

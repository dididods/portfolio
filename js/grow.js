/* =========================================================
   Інтерактив «Як виростає сайт»
   Плашки-рішення -> макет. Блок «проростає», лише якщо всі рішення,
   від яких він залежить, уже стоять на полі. Інакше - криво, з коментарем.
   ========================================================= */
(() => {
  const app = document.querySelector('#grow .g-app');
  if (!app) return;

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, el = app) => el.querySelector(s);

  /* іконки - з інструментів редактора */
  const IC = {
    comment: '<path d="M4 18.5V6.5A2.5 2.5 0 0 1 6.5 4h11A2.5 2.5 0 0 1 20 6.5v7a2.5 2.5 0 0 1-2.5 2.5H8Z"/>',
    text: '<path d="M5 6V4.5h14V6M12 4.5v15M9 19.5h6"/>',
    frame: '<path d="M8 3v18M16 3v18M3 8h18M3 16h18"/>',
    rect: '<rect x="3.5" y="5" width="17" height="14" rx="1.5"/><path d="m3.5 16 5-5 4 4 2.5-2.5L20.5 18"/>',
    star: '<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8-4.3-4.1 5.9-.9Z"/>',
    flow: '<circle cx="5.5" cy="12" r="2"/><path d="M7.5 12h11M15 8.5l3.5 3.5-3.5 3.5"/>',
    comp: '<path d="m12 2.8 3 3-3 3-3-3ZM12 15.2l3 3-3 3-3-3ZM5.8 9l3 3-3 3-3-3ZM18.2 9l3 3-3 3-3-3Z"/>',
  };

  /* хлібина для першого екрана */
  const LOAF = '<svg viewBox="0 0 110 60" aria-hidden="true"><path d="M8 44c0-18 20-32 47-32s47 14 47 32c0 6-5 9-11 9H19c-6 0-11-3-11-9Z" fill="#C98E52"/><path d="M8 44c0-18 20-32 47-32s47 14 47 32" fill="none" stroke="#A86F3A" stroke-width="2"/><path d="M30 28l8 8M48 22l8 10M68 24l7 9" stroke="#F1D2A6" stroke-width="3" stroke-linecap="round"/></svg>';

  /* pos - місце блока на готовому сайті; deps - що має бути вирішено ДО нього */
  const B = [
    { id: 'pain', name: 'Біль клієнта', hint: 'зранку хліба вже немає', ic: 'comment', pos: 2, deps: [],
      ok: '<p class="m-k">Знайомо?</p><p class="m-t">О 8:30 полиці вже порожні, а свіжого хліба так і не купив.</p>',
      bad: '',
      good: 'Так і починає дизайнер: спершу - <b>що болить людині</b>, а не що ми вміємо.' },
    { id: 'offer', name: 'Офер', hint: 'бронь хліба з вечора', ic: 'text', pos: 3, deps: ['pain'],
      ok: '<p class="m-k">Що ми робимо</p><p class="m-t m-t--b">Відкладемо твій хліб із вечора. Без передоплати.</p>',
      bad: '<p class="m-t m-t--b">Ми найкращі! Якість, досвід, індивідуальний підхід.</p>',
      good: 'Офер виріс із болю: не «ми найкращі», а <b>«відкладемо твій хліб»</b>.',
      why: '<b>«Ми найкращі»</b> - про себе, а не про клієнта. Спершу з\'ясуй, що в нього болить.' },
    { id: 'structure', name: 'Структура', hint: 'черга блоків: від болю до заявки', ic: 'frame', pos: 0, deps: ['offer'],
      ok: '<div class="m-nav"><b class="m-logo">Скоринка</b><i></i><i></i><i></i></div>',
      bad: '<div class="m-nav m-nav--bad"><b>Logo</b><span>Головна</span><span>Про нас</span><span>Послуги</span><span>Блог</span><span>Новини</span><span>Контакти</span><span>Ще ▾</span></div>',
      good: 'Тепер блоки стають у чергу <b>від болю до заявки</b> - і з\'являється сітка.',
      why: '<b>Вісім пунктів меню</b>, а що продаємо - невідомо. Структуру будують навколо офера.' },
    { id: 'hero', name: 'Перший екран', hint: 'головне - за 3 секунди', ic: 'rect', pos: 1, deps: ['offer', 'structure'],
      ok: '<div class="m-img">' + LOAF + '</div><p class="m-h">Твій хліб чекає з&nbsp;7:00</p><p class="m-p">Забронюй з вечора - зранку забереш теплим.</p>',
      bad: '<div class="m-img m-img--x"></div><p class="m-h">Ласкаво просимо на наш сайт!</p><p class="m-p">Тут ви знайдете все.</p>',
      good: 'Перший екран <b>за 3 секунди</b> каже, що тут для мене. Людина лишається.',
      why: '<b>«Ласкаво просимо»</b> - і 3 секунди уваги змарновано. Перший екран має казати офер, а місце йому дає структура.' },
    { id: 'trust', name: 'Довіра', hint: 'відгуки там, де сумнів', ic: 'star', pos: 4, deps: ['structure'],
      ok: '<p class="m-stars">★ 4,9 <span>· 1 200 відгуків</span></p><p class="m-q">«Вперше за рік встигла на свій житній» - Оля</p>',
      bad: '<p class="m-stars">★★★★★</p><p class="m-q">«Все супер!!!» - Клієнт</p>',
      good: 'Відгук стоїть там, де виникає сумнів <b>«а раптом не спрацює?»</b>',
      why: '<b>«Все супер!!!»</b> посеред нічого. Довіру ставлять поруч із сумнівом - а де він, покаже структура.' },
    { id: 'path', name: 'Шлях до заявки', hint: '3 кроки без зайвого', ic: 'flow', pos: 5, deps: ['structure'],
      ok: '<ol class="m-steps"><li><b>1</b>Обери хліб</li><li><b>2</b>Вкажи час</li><li><b>3</b>Забери теплим</li></ol>',
      bad: '<p class="m-t">Дзвоніть · пишіть у Viber · заповніть форму · підпишіться · приходьте</p>',
      good: '<b>Три кроки</b> - і зрозуміло, що буде після кліку.',
      why: 'Шлях без структури розпадається на <b>п\'ять доріг</b>, і людина не йде жодною.' },
    { id: 'cta', name: 'Кнопка дії', hint: 'одна дія, зрозуміле слово', ic: 'comp', pos: 6, deps: ['path'],
      ok: '<span class="m-btn">Забронювати на ранок</span>',
      bad: '<span class="m-btn m-btn--bad">Натисни тут</span>',
      good: 'Кнопка - <b>кінець шляху</b>, і слово на ній каже, що станеться.',
      why: '<b>«Натисни тут»</b> - а що далі? Спершу шлях, потім кнопка.' },
  ];
  /* англійська сторінка: js/grow-en.js (window.GROW_EN) - тексти поверх українських */
  const GE = window.GROW_EN || {};
  if (GE.B) B.forEach((b) => Object.assign(b, GE.B[b.id]));
  const tr = (k, ua, ...a) => { const v = (GE.t || {})[k]; return v == null ? ua : typeof v === 'function' ? v(...a) : v; };
  const byId = Object.fromEntries(B.map((b) => [b.id, b]));
  /* порядок плашок у панелі - навмисно не правильний */
  const TRAY = ['cta', 'trust', 'hero', 'pain', 'structure', 'path', 'offer'];
  /* правильний порядок для «Показати, як думає дизайнер» */
  const RIGHT = ['pain', 'offer', 'structure', 'hero', 'trust', 'path', 'cta'];

  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${IC[k]}</svg>`;

  /* ---------- розмітка ---------- */
  const chips = $('.g-chips');
  chips.innerHTML = TRAY.map((id) => {
    const b = byId[id];
    return `<li><button class="g-chip" type="button" data-id="${id}" aria-pressed="false">
      <span class="g-chip__ic">${svg(b.ic)}</span>
      <span><span class="g-chip__name">${b.name}</span><span class="g-chip__hint">${b.hint}</span></span>
    </button></li>`;
  }).join('');

  const site = $('.g-site');
  site.innerHTML = B.map((b) => `<div class="g-blk g-blk--${b.id}" data-id="${b.id}" role="button" tabindex="-1" aria-label="${tr('remove', b.name + ': прибрати з макета', b.name)}">
      <div class="g-ok">${b.ok}</div><div class="g-bad">${b.bad || b.ok}</div>
      <span class="g-sel" aria-hidden="true"><b></b><b></b><b></b><b></b></span>
      <span class="g-pin" aria-hidden="true">${tr('pin', 'Ді')}</span>
    </div>`).join('');

  const blk = (id) => site.querySelector(`.g-blk[data-id="${id}"]`);
  const chip = (id) => chips.querySelector(`.g-chip[data-id="${id}"]`);
  const say = $('.g-say');
  const sayText = $('.g-say__text');
  const layers = $('.g-layers');
  const count = $('.g-count');
  const verdict = $('.g-verdict');
  const sizeTag = $('.g-frame-size');
  const frame = $('.g-frame');

  /* ---------- стан ---------- */
  let placed = [];
  let busy = false;
  let timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const stopTimers = () => { timers.forEach(clearTimeout); timers = []; };

  const isOk = (id) => {
    const i = placed.indexOf(id);
    return byId[id].deps.every((d) => { const j = placed.indexOf(d); return j > -1 && j < i; });
  };
  const rnd = (a, b) => a + Math.random() * (b - a);

  const setSay = (html, bad = false) => {
    sayText.innerHTML = html;
    say.classList.toggle('is-bad', bad);
  };

  function render(lastId) {
    B.forEach((b) => {
      const el = blk(b.id);
      const on = placed.includes(b.id);
      const ok = on && isOk(b.id);
      const wasBroken = el.classList.contains('is-broken');
      el.classList.toggle('is-on', on);
      el.classList.toggle('is-broken', on && !ok);
      el.tabIndex = on ? 0 : -1;
      if (on && !ok && !wasBroken) {
        /* криво: зсув, нахил і чуже місце в черзі */
        el.style.setProperty('--x', rnd(-16, 16).toFixed(1) + 'px');
        el.style.setProperty('--r', (rnd(2, 6) * (Math.random() < .5 ? -1 : 1)).toFixed(1) + 'deg');
        el.style.order = String(Math.floor(rnd(0, 14)));
      }
      if (ok || !on) el.style.order = String(b.pos * 2);
      el.classList.toggle('is-sel', b.id === lastId);
      chip(b.id).setAttribute('aria-pressed', String(on));
    });

    count.textContent = placed.length;
    app.classList.toggle('has-grid', placed.includes('structure') && isOk('structure'));

    /* шари: верхній шар - зверху, як у Figma */
    layers.innerHTML = placed.length
      ? placed.slice().sort((a, b) => byId[a].pos - byId[b].pos).map((id) =>
          `<li class="${id === lastId ? 'is-sel' : ''} ${isOk(id) ? '' : 'is-broken'}">${svg(byId[id].ic)}${byId[id].name}</li>`).join('')
      : `<li class="g-layers__empty">${tr('empty', 'Поки порожньо')}</li>`;

    const done = placed.length === B.length;
    const allOk = done && placed.every(isOk);
    app.dataset.state = !placed.length ? 'empty' : done ? (allOk ? 'grown' : 'mess') : 'growing';
    showVerdict(done, allOk);
    updateSize();
  }

  let closed = false;
  function showVerdict(done, allOk) {
    if (!done) { verdict.hidden = true; closed = false; return; }
    const bad = placed.filter((id) => !isOk(id)).length;
    $('.g-verdict__tag').textContent = allOk ? tr('tagOk', 'Сайт виріс') : tr('tagBad', `Беліберда · ${bad} з 7 блоків не на місці`, bad);
    $('.g-verdict__title').textContent = allOk
      ? tr('titleOk', '7 рішень - і кожен блок знає, навіщо він тут.')
      : tr('titleBad', 'Блоки ті самі. Але без логіки вони не продають.');
    $('.g-verdict__text').textContent = allOk
      ? tr('textOk', null) || 'Це й є дизайн: спершу мислення, потім пікселі. Красиву картинку може зробити будь-хто - сайт, що веде до заявки, треба продумати.'
      : tr('textBad', null) || 'Так виходить, коли сайт «пишуть у Claude» чи склеюють з трьох картинок: усе є, а людина не розуміє, що тут для неї і що робити далі. Виходить якась беліберда.';
    $('.g-verdict [data-act="replay"]').hidden = allOk;
    const appear = verdict.hidden && !closed;
    verdict.hidden = closed;
    /* ПК: пояснення в правій панелі - підкрутити, якщо воно нижче краю екрана */
    if (appear && !narrow.matches) requestAnimationFrame(() => {
      const r = verdict.getBoundingClientRect();
      if (r.bottom > innerHeight - 16) scrollBy({ top: r.bottom - innerHeight + 24, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  function updateSize() {
    sizeTag.textContent = `${Math.round(frame.offsetWidth)} × ${Math.round(frame.offsetHeight)}`;
  }

  /* телефон: після тапу плавно показати макет / доданий блок */
  const narrow = matchMedia('(max-width: 959px)');
  const navH = () => (document.querySelector('.nav')?.offsetHeight || 70) + 10;
  function showOnMock(el) {
    if (!narrow.matches) return;
    const r = el.getBoundingClientRect();
    const top = navH(), bottom = innerHeight - 12;
    if (r.top >= top && r.bottom <= bottom) return;   /* і так видно */
    const y = scrollY + r.top - Math.max(top, (innerHeight - r.height) / 2);
    scrollTo({ top: Math.max(0, y), behavior: reduce ? 'auto' : 'smooth' });
  }
  const showFrame = () => showOnMock(frame.closest('.g-frame-wrap'));

  function add(id, quiet) {
    if (placed.includes(id)) return;
    placed.push(id);
    render(id);
    if (quiet) return;
    const b = byId[id];
    if (isOk(id)) setSay(b.good);
    else setSay(b.why, true);
    if (placed.length === B.length) {
      const bad = placed.filter((x) => !isOk(x)).length;
      if (!bad) later(() => app.dataset.state === 'grown' && setSay(tr('grown', null) || '<b>Сайт виріс.</b> Кожен блок стоїть на своєму місці, бо спершу було рішення, а потім картинка.'), reduce ? 0 : 1600);
      else setSay(tr('mess', null, isOk(id) ? '' : b.why + ' ', bad) || `${isOk(id) ? '' : b.why + ' '}Разом кривих блоків: <b>${bad}</b>. Тапни кривий, щоб прибрати, або натисни «Показати, як думає дизайнер».`, true);
    }
  }

  function remove(id) {
    placed = placed.filter((x) => x !== id);
    render(null);
    setSay(tr('removed', `Прибрано: <b>${byId[id].name}</b>. Постав знову - у кращий момент.`, byId[id].name));
  }

  function toggle(id) {
    if (busy) return;
    clearHint();
    if (placed.includes(id)) remove(id);
    else { add(id); requestAnimationFrame(() => showOnMock(blk(id))); }
  }

  function reset(msg = true) {
    stopTimers();
    busy = false;
    placed = [];
    B.forEach((b) => blk(b.id).style.removeProperty('order'));
    render(null);
    lock(false);
    if (msg) setSay(tr('start', 'З чого почав би дизайнер?<br> Спробуй - помилитись тут можна.'));
  }

  function lock(on) {
    busy = on;
    app.querySelectorAll('.g-ctl[data-act="hint"], .g-ctl[data-act="auto"], .g-ctl[data-act="replay"]').forEach((b) => { b.disabled = on; });
  }

  /* «Згенерувати за 5 секунд»: усе підряд, навмання */
  function auto() {
    reset(false);
    let order;
    do {
      order = B.map((b) => b.id).sort(() => Math.random() - .5);
      placed = order; /* тимчасово, щоб порахувати */
    } while (order.filter(isOk).length > 3);
    placed = [];
    lock(true);
    showFrame();
    setSay(tr('gen', 'Генерую... <b>усі блоки одразу</b>, без жодного питання про клієнта.'));
    const step = reduce ? 0 : 260;
    order.forEach((id, i) => later(() => {
      add(id, true);
      if (i === order.length - 1) {
        lock(false);
        setSay(tr('genDone', null) || 'Готово за 5 секунд. Подивись на коментарі - <b>чому кожен кривий блок не працює</b>. Тапни блок, щоб прибрати його.', true);
      }
    }, step * (i + 1)));
  }

  /* «Показати, як думає дизайнер»: правильна черга з поясненнями */
  function replay() {
    reset(false);
    lock(true);
    verdict.hidden = true;
    showFrame();
    const step = reduce ? 0 : 1500;
    RIGHT.forEach((id, i) => later(() => {
      add(id);
      if (i === RIGHT.length - 1) lock(false);
    }, step * i + 150));
  }

  /* підказка: наступне рішення, яке вже можна ставити */
  let hinted = null;
  function clearHint() { hinted?.classList.remove('is-hint'); hinted = null; }
  function hint() {
    clearHint();
    if (placed.length === B.length) { setSay(tr('full', 'Усі рішення на полі. Тапни блок, щоб прибрати його, або почни знову.')); return; }
    const broken = placed.find((id) => !isOk(id));
    if (broken) {
      setSay(tr('broken', null, byId[broken].name) || `Спершу прибери криве: <b>${byId[broken].name}</b> стоїть раніше, ніж те, від чого залежить. Тапни його на макеті.`, true);
      return;
    }
    const next = RIGHT.find((id) => !placed.includes(id) && byId[id].deps.every((d) => placed.includes(d)));
    hinted = chip(next);
    hinted.classList.add('is-hint');
    hinted.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduce ? 'auto' : 'smooth' });
    setSay(tr('hint', `Підказка: зараз саме час для «<b>${byId[next].name}</b>».`, byId[next].name));
  }

  /* ---------- події ---------- */
  let suppressClick = false;
  chips.addEventListener('click', (e) => {
    const c = e.target.closest('.g-chip');
    if (!c) return;
    if (suppressClick) { suppressClick = false; return; }
    toggle(c.dataset.id);
  });

  site.addEventListener('click', (e) => {
    const el = e.target.closest('.g-blk.is-on');
    if (el && !busy) remove(el.dataset.id);
  });
  site.addEventListener('keydown', (e) => {
    const el = e.target.closest('.g-blk.is-on');
    if (el && !busy && (e.key === 'Enter' || e.key === ' ' || e.key === 'Delete' || e.key === 'Backspace')) { e.preventDefault(); remove(el.dataset.id); }
  });

  /* пояснення: закрити; на телефоні - ховати, коли блок поза екраном */
  $('.g-verdict__x').addEventListener('click', () => { closed = true; verdict.hidden = true; });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(([e]) => verdict.classList.toggle('is-away', !e.isIntersecting), { threshold: .15 }).observe($('.g-win'));
  }

  app.addEventListener('click', (e) => {
    const b = e.target.closest('.g-ctl');
    if (!b) return;
    ({ hint, auto, reset: () => reset(), replay })[b.dataset.act]?.();
  });

  /* перетягування мишкою / пером (на тач - просто тап) */
  const canvas = $('.g-canvas');
  let drag = null;
  chips.addEventListener('pointerdown', (e) => {
    const c = e.target.closest('.g-chip');
    if (!c || e.pointerType === 'touch' || e.button !== 0 || busy) return;
    if (c.getAttribute('aria-pressed') === 'true') return;
    drag = { c, x: e.clientX, y: e.clientY, ghost: null, ox: 0, oy: 0 };
    c.setPointerCapture(e.pointerId);
  });
  chips.addEventListener('pointermove', (e) => {
    if (!drag) return;
    if (!drag.ghost) {
      if (Math.hypot(e.clientX - drag.x, e.clientY - drag.y) < 5) return;
      const r = drag.c.getBoundingClientRect();
      drag.ox = drag.x - r.left; drag.oy = drag.y - r.top;
      drag.ghost = drag.c.cloneNode(true);
      drag.ghost.classList.add('g-ghost');
      drag.ghost.style.width = r.width + 'px';
      document.body.appendChild(drag.ghost);
      app.classList.add('is-dragging');
    }
    drag.ghost.style.setProperty('--gx', e.clientX - drag.ox + 'px');
    drag.ghost.style.setProperty('--gy', e.clientY - drag.oy + 'px');
    app.classList.toggle('is-over', over(e));
  });
  const over = (e) => {
    const r = canvas.getBoundingClientRect();
    return e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
  };
  const endDrag = (e, cancel) => {
    if (!drag) return;
    if (drag.ghost) {
      suppressClick = true;
      setTimeout(() => { suppressClick = false; }, 0);
      if (!cancel && over(e)) toggle(drag.c.dataset.id);
      drag.ghost.remove();
      app.classList.remove('is-dragging', 'is-over');
    }
    drag = null;
  };
  chips.addEventListener('pointerup', (e) => endDrag(e, false));
  chips.addEventListener('pointercancel', (e) => endDrag(e, true));

  addEventListener('resize', updateSize);
  render(null);
})();

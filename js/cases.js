/* Проєкти: картки-«види» і вікно проєкту.
   Тексти - з content/keisy.md (версія 2, 01.12). Додати проєкт = додати об'єкт у CASES. */
(() => {
  const R = document.documentElement.dataset.root || '';   /* на /en/ - '../' */
  const P = R + 'assets/projects/';
  const CASES = [
    {
      id: 'zaklady', color: '#E8742B', show: { k: 'dp', desk: P + 'zaklady/zaklady-blok-hero-kartka.webp', phone: P + 'zaklady/zaklady-phone-1-kartka.webp' }, name: 'Заклади під ключ', latin: 'Clavis culinaria', ua: 'Ключ кулінарний',
      type: 'Лендинг', who: 'для бренд-шефа, який відкриває заклади під ключ по всій Україні',
      cover: P + 'zaklady/zaklady-blok-hero.webp', size: 'big',
      task: 'До шефа приходять ті, у кого є ідея, бажання і гроші. Вони бояться витратити купу грошей і часу на переробки й на недосвідчену людину, після якої доведеться докладати ще.',
      decisions: [
        ['Перший екран - заклади на підносі.', 'Це перелік форматів, як меню в закладі. А піднос означає «подано на блюдечку»: усе зроблять під ключ і віддадуть готовим.'],
        ['Далі - «З чого ви починаєте?».', 'Чотири короткі ситуації: перший заклад, є приміщення, заклад не працює як треба, хочу ще один. Людина впізнає себе, і заявка вже знає її етап.'],
        ['Потім шеф, а послуги - зборкою шарами.', 'Спершу людина бачить, хто відповідає за результат, а потім - як з етапів складається заклад.'],
        ['Калькулятор перед заявкою.', 'Коли шеф передзвонює, у нього вже є площа, формат і потрібні послуги, тож він приходить із готовою пропозицією.'],
      ],
      result: 'Бриф був короткий, а вийшов сайт, що знімає головний страх: витратити гроші й час на переробки.\nНа дзвінок людина приходить уже з площею, форматом і переліком послуг, тож шеф одразу говорить про її заклад, а не пояснює все з нуля.',
      link: { href: 'https://dididods.github.io/zaklady-pid-kliuch/', label: 'Відкрити сайт' },
      gallery: [
        { t: 'video', src: P + 'zaklady/zaklady-intro.mp4', poster: P + 'zaklady/zaklady-intro-poster.webp', cap: 'Перший екран: клош піднімається - і заклади подано на підносі, на кожен можна натиснути' },
        { t: 'wide', src: P + 'zaklady/zaklady-v-komu.webp', cap: '«З чого ви починаєте?» - чотири ситуації, людина впізнає себе' },
        { t: 'phones', src: [P + 'zaklady/zaklady-t-hero.webp', P + 'zaklady/zaklady-t-komu.webp', P + 'zaklady/zaklady-t-kalkuliator.webp'], cap: 'Мобільна версія' },
        { t: 'wide', src: P + 'zaklady/zaklady-v-shef.webp', cap: 'Спершу шеф - людина, яка відповідає за результат' },
        { t: 'pair', src: [P + 'zaklady/zaklady-v-shary-1.webp', P + 'zaklady/zaklady-v-shary-2.webp'], cap: 'Послуги шарами: від приміщення до запуску заклад «добудовується»' },
        { t: 'wide', src: P + 'zaklady/zaklady-v-kalkuliator.webp', cap: 'Калькулятор: площа, формат і послуги - ще до дзвінка' },
        { t: 'wide', src: P + 'zaklady/zaklady-v-zayavka.webp', cap: 'Заявка починається з вибору закладу' },
      ],
    },
    {
      id: 'finansy', color: '#4A78F0', show: { k: 'dp', desk: P + 'finansy/finansy-blok-hero-kartka.webp', phone: P + 'finansy/finansy-phone-1-kartka.webp' }, name: 'Clearbook', latin: 'Claritas numerica', ua: 'Ясність числова',
      type: 'Сайт-концепт', who: 'бухгалтерський супровід для ФОП і ТОВ',
      cover: P + 'finansy/finansy-blok-hero.webp',
      task: 'Бухгалтера обирають із тривогою: бояться штрафів і «відписок» замість допомоги. Відгуків і цін немає, тож довіру треба дати без них.',
      decisions: [
        ['Перший екран - знак «C», розділений на синє й біле.', 'Цей знак - ще й логотип Clearbook, тож бренд запам\'ятовується з першого погляду. Хаос і порядок в одному знаку: ідея «ясність» читається ще до тексту.'],
        ['Далі - «Для кого працюємо»: ФОП, ТОВ, бізнес, якому потрібні зміни.', 'На кожній картці біль словами клієнта, наприклад «не розумію, що і коли платити». Людина впізнає себе.'],
        ['Одразу - квіз з «індексом ясності».', 'Цін немає, тому перший крок - не «замовити», а перевірити себе за 7 питань.'],
        ['Податковий календар і «робочий стіл до/після».', 'Календар рахує дні до платежу, а повзунок прибирає хаос з чеків. Користь і доказ замість «ми професіонали».'],
      ],
      result: 'Людина довіряє ще до розмови й приходить із заявкою,\nде вже видно, що в неї не так.',
      link: { href: 'https://dididods.github.io/clearbook/', label: 'Відкрити сайт' },
      gallery: [
        { t: 'video', src: P + 'finansy/finansy-intro.mp4', poster: P + 'finansy/finansy-intro-poster.webp', cap: 'Перший екран: знак «C» збирається з хаосу в порядок' },
        { t: 'wide', src: P + 'finansy/finansy-v-who.webp', cap: 'Вхід за ситуацією: ФОП, ТОВ, зміни - болі словами клієнта' },
        { t: 'wide', src: P + 'finansy/finansy-v-kviz.webp', cap: 'Квіз з «індексом ясності» замість «замовити»' },
        { t: 'phones', src: [P + 'finansy/finansy-t-hero.webp', P + 'finansy/finansy-t-kviz.webp', P + 'finansy/finansy-t-kalendar.webp'], cap: 'Мобільна версія' },
        { t: 'wide', src: P + 'finansy/finansy-v-kalendar.webp', cap: 'Податковий календар рахує дні до платежу' },
        { t: 'wide', src: P + 'finansy/finansy-v-stil.webp', cap: '«Робочий стіл до і після»: повзунок прибирає хаос' },
      ],
    },
    {
      id: 'tobi', color: '#F07AA8', show: { k: 'pp', a: P + 'tobi/tobi-klientka-1-poslugy-kartka.webp', b: P + 'tobi/tobi-maistrynia-1-den-kartka.webp' }, name: 'Тобі', latin: 'Taenia rosea', ua: 'Стрічка рожева',
      type: 'Вебзастосунок', who: 'запис до майстрині манікюру, яка вела все в нотатках',
      cover: P + 'tobi/tobi-kompozytsiia.webp', pos: '50% 50%',
      task: 'Зробити простіше за нотатки, інакше застосунок не приживеться.',
      decisions: [
        ['Запис без реєстрації за 4 кроки.', 'Зайнятий час зникає сам, двох на одну годину не буде.'],
        ['Кабінет під один палець.', 'Швидкий запис із Viber - ім\'я, дата, час, і готово.'],
        ['Майстриня сама вирішує, кому запропонувати вільне віконце.', 'Без розсилок усім підряд.'],
      ],
      result: 'Менше листування й пропущених візитів, а клієнтки записуються самі, навіть уночі.',
      quote: { text: 'Десять років я вела записи в нотатках - зручно, але виглядало як список покупок на Святвечір. Тепер вільний час програма шукає сама, навіть для клієнток, яким я виділяю більше часу. Це ковток повітря.', who: 'майстриня манікюру' },
      gallery: [
        { t: 'wide', src: P + 'tobi/tobi-kompozytsiia.webp', cap: 'Застосунок для клієнток і майстрині' },
        { t: 'phones', src: [P + 'tobi/tobi-klientka-1-poslugy.webp', P + 'tobi/tobi-klientka-2-data-chas.webp', P + 'tobi/tobi-zastavka-2-bant.webp'], cap: 'Запис клієнтки: послуга → дата й час' },
        { t: 'phones', src: [P + 'tobi/tobi-maistrynia-1-den.webp', P + 'tobi/tobi-maistrynia-2-tyzhden.webp', P + 'tobi/tobi-maistrynia-4-zapyty.webp'], cap: 'Кабінет майстрині: день, тиждень, запити' },
      ],
    },
    {
      id: 'zarizh', color: '#F2C230', show: { k: 'pp', a: P + 'zarizh/zarizh-mobile-start-kartka.webp', b: P + 'zarizh/zarizh-kartka-1-kartka.webp' }, name: 'Кого сьогодні заріжемо?', latin: 'Pullus ferox', ua: 'Курча небезпечне',
      type: 'Інтерактив', who: 'гра для сторіс · Interactive concepts №1',
      cover: P + 'zarizh/zarizh-kartka-1.webp', pos: '50% 30%',
      taskTitle: 'Що стоїть за ним',
      task: 'Пишеш, що бісить, - пухнасте курча розрізає це слово, а ти забираєш картку для сторіс.',
      decisions: [
        ['Мила форма для гострої дії.', 'Смішно, а не агресивно.'],
        ['Болі замовника, а не дизайнера.', '«Ідея третій рік у нотатках» приводить замовників, «правки» - колег.'],
        ['Гра закінчується офером.', 'Картка → «Решту проблем заріжемо разом» → Telegram.'],
      ],
      result: 'Рекламу, якою діляться самі: картка про людину, а нік - мій.',
      link: { href: 'https://dididods.github.io/zarizh/', label: 'Спробувати гру' },
      gallery: [
        { t: 'phones', src: [P + 'zarizh/zarizh-mobile-start.webp', P + 'zarizh/zarizh-mobile-rozriz.webp', P + 'zarizh/zarizh-mobile-rezultat.webp'], cap: 'Пишеш → курча ріже → забираєш картку' },
        { t: 'pair', src: [P + 'zarizh/zarizh-kartka-1.webp', P + 'zarizh/zarizh-kartka-2.webp'], cap: 'Картки для сторіс' },
        { t: 'wide', src: P + 'zarizh/zarizh-desktop.webp', cap: 'Версія для комп\'ютера' },
      ],
    },
    {
      id: 'buket', color: '#8DB86A', show: { k: 'dp', desk: P + 'buket/buket-blok-hero-kartka.webp', phone: P + 'buket/buket-phone-1-kartka.webp' }, name: 'Букет власноруч', study: true, latin: 'Fasciculus propria manu', ua: 'Букет власноруч',
      type: 'Лендинг', who: 'майстер-клас із флористики для новачків',
      cover: P + 'buket/buket-blok-hero.webp',
      task: 'Зняти страх «у мене не вийде».',
      decisions: [
        ['Три сумніви закриті в заголовку:', 'без досвіду, збереш сама, забереш додому.'],
        ['Програма як хід заняття.', 'Людина подумки вже пройшла майстер-клас.'],
        ['Тарифи за ситуацією:', '«Спробувати», «З подругою», «Подарунок». Обираєш себе, а не цифру.'],
      ],
      result: 'Записуються ті, хто вагався, а тариф «з подругою» продає два місця.',
      gallery: [
        { t: 'video', src: P + 'buket/buket-intro.mp4', poster: P + 'buket/buket-intro-poster.webp', cap: 'Перший екран: три сумніви закриті одразу' },
        { t: 'wide', src: P + 'buket/buket-v-programa.webp', cap: 'Програма як хід заняття' },
        { t: 'phones', src: [P + 'buket/buket-t-hero.webp', P + 'buket/buket-t-maisterka.webp', P + 'buket/buket-t-taryfy.webp'], cap: 'Мобільна версія' },
        { t: 'wide', src: P + 'buket/buket-v-taryfy.webp', cap: 'Тарифи за ситуацією: «Спробувати», «З подругою», «Подарунок»' },
        { t: 'wide', src: P + 'buket/buket-v-maisterka.webp', cap: 'Хто веде' },
      ],
    },
    {
      id: 'chystota', color: '#3A9AD9', show: { k: 'dp', desk: P + 'chystota/chystota-blok-hero-kartka.webp', phone: P + 'chystota/chystota-phone-1-kartka.webp' }, name: 'Чистота за годину', study: true, latin: 'Munditia rapida', ua: 'Чистота швидка',
      type: 'Лендинг', who: 'клінінг квартир і офісів',
      cover: P + 'chystota/chystota-blok-hero.webp',
      task: 'Відповісти на «скільки, як швидко й чи можна довіряти» раніше, ніж людина піде порівнювати.',
      decisions: [
        ['Ціни одразу після першого екрана.', 'Перше питання - «скільки».'],
        ['Повзунок «до/після».', 'Доказ сильніший за «прибираємо якісно».'],
        ['Обличчя клінерів перед формою.', 'Людина пускає чужих у дім і хоче знати, хто прийде.'],
      ],
      result: 'Короткий шлях від ціни до заявки й окремий вхід («6 порад») для тих, хто ще думає.',
      gallery: [
        { t: 'wide', src: P + 'chystota/chystota-v-hero.webp', cap: 'Перший екран' },
        { t: 'wide', src: P + 'chystota/chystota-v-ciny.webp', cap: 'Ціни одразу після першого екрана' },
        { t: 'phones', src: [P + 'chystota/chystota-t-hero.webp', P + 'chystota/chystota-t-ciny.webp', P + 'chystota/chystota-t-klinery.webp'], cap: 'Мобільна версія' },
        { t: 'wide', src: P + 'chystota/chystota-v-do-pislia.webp', cap: 'Повзунок «до/після» замість «прибираємо якісно»' },
        { t: 'wide', src: P + 'chystota/chystota-v-klinery.webp', cap: 'Обличчя клінерів перед формою' },
      ],
    },
    {
      id: 'gaid', color: '#A889F0', show: { k: 'sp', desk: P + 'gaid/gaid-rozvorot-1-kartka.webp' }, name: 'АстроПодаруночки', latin: 'Donum astrale', ua: 'Подарунок зоряний',
      type: 'Гайд', who: 'як обрати подарунок за натальною картою',
      cover: P + 'gaid/gaid-rozvorot-1.webp',
      task: 'Складну тему подати так, щоб нею скористались за 5 хвилин.',
      decisions: [
        ['Інструкція замість лекції:', 'як подивитись → що означає → бонус про кольори.'],
        ['Складне можна пропустити.', 'Час читача важливіший за теорію.'],
        ['Голос подруги, а не підручника.', 'Тому дочитують.'],
      ],
      gallery: [
        { t: 'wide', src: P + 'gaid/gaid-rozvorot-1.webp', cap: 'Розворот гайду' },
        { t: 'wide', src: P + 'gaid/gaid-rozvorot-2.webp', cap: 'Інструкція замість лекції' },
        { t: 'pair', src: [P + 'gaid/gaid-storinka-00.webp', P + 'gaid/gaid-storinka-01.webp'], cap: 'Обкладинка й перша сторінка' },
        { t: 'pair', src: [P + 'gaid/gaid-storinka-02.webp', P + 'gaid/gaid-storinka-03.webp'], cap: 'Як подивитись → що це означає' },
      ],
    },
    {
      id: 'kreatyvy', color: '#EF5A64', show: { k: 'dd', desk: P + 'kreatyvy/kavun-1-kartka.webp', b: P + 'kreatyvy/kulia-1-kartka.webp' }, name: 'Креативи', latin: 'Citrullus non simplex', ua: 'Кавун непростий · Куля нічна',
      type: 'Візуальні етюди', who: 'перший екран та ілюстрація', size: 'wide',
      cover: P + 'kreatyvy/kavun-prezentatsiia.webp', pos: '50% 20%',
      parts: [
        { name: 'Кавун', latin: 'Citrullus non simplex', type: 'Концепт першого екрана', text: 'Звичайний кавун як преміальний продукт. Одна ідея - кілька композицій і три шрифти: шукаю, як подача змінює звучання.' },
        { name: 'Повітряна куля', latin: 'Aerostatus nocturnus', type: 'Ілюстрація', text: 'Гори й хмари виходять за рамку - так з\'являється глибина. Одна картинка на чотирьох тлах: настрій змінює колір, а не деталі.' },
      ],
      gallery: [
        { t: 'wide', src: P + 'kreatyvy/kavun-1.webp', cap: 'Кавун як преміальний продукт' },
        { t: 'pair', src: [P + 'kreatyvy/kavun-2.webp', P + 'kreatyvy/kavun-3.webp'], cap: 'Одна ідея - різні композиції' },
        { t: 'wide', src: P + 'kreatyvy/kulia-varianty.webp', cap: 'Повітряна куля на чотирьох тлах' },
      ],
    },
  ];

  /* англійська сторінка: js/cases-en.js (window.CASES_EN) - тексти поверх українських */
  const EN = window.CASES_EN;
  if (EN) CASES.forEach((c) => {
    const e = EN.cases[c.id];
    if (!e) return;
    const { caps, ...rest } = e;
    Object.assign(c, rest);
    if (caps) c.gallery.forEach((g, i) => { if (caps[i] != null) g.cap = caps[i]; });
  });
  const T = Object.assign({ species: 'Вид', gloss: 'укр.', study: ', навчальна робота', task: 'Задача', decisions: 'Рішення - і чому так',
    refused: 'Від чого відмовилась', result: 'Що це дає', projects: 'Проєкти', prev: 'Попередній проєкт', next: 'Наступний проєкт', close: 'Закрити',
    top: 'Догори', dialog: 'Проєкт', open: (n) => `Відкрити проєкт «${n}»`, q: ['«', '»'], by: '- ' }, EN && EN.ui);

  const grid = document.getElementById('pj-grid');
  if (!grid) return;
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- картки ---------- */
  const scene = (sh) => {
    if (sh.k === 'dp') return `<span class="pd pd--desk"><i></i><img src="${sh.desk}" alt="" loading="lazy"></span><span class="pd pd--phone"><img src="${sh.phone}" alt="" loading="lazy"></span>`;
    if (sh.k === 'pp') return `<span class="pd pd--phone pd--l"><img src="${sh.a}" alt="" loading="lazy"></span><span class="pd pd--phone pd--r"><img src="${sh.b}" alt="" loading="lazy"></span>`;
    if (sh.k === 'sp') return `<span class="pd pd--spread"><img src="${sh.desk}" alt="" loading="lazy"></span>`;
    return `<span class="pd pd--desk"><i></i><img src="${sh.desk}" alt="" loading="lazy"></span><span class="pd pd--card"><img src="${sh.b}" alt="" loading="lazy"></span>`;
  };
  grid.innerHTML = CASES.map((c, i) => `
    <button class="pc" type="button" data-i="${i}" style="--c:${c.color}" aria-label="${esc(T.open(c.name))}">
      <span class="pc__dome" aria-hidden="true"><span class="pc__glow"></span></span>
      <img class="pc__base" src="${R}assets/projects/jar-base.webp" alt="" width="800" height="318" loading="lazy">
      <span class="pc__scene" aria-hidden="true">${scene(c.show)}</span>
      <img class="pc__glass" src="${R}assets/projects/jar-glass.webp" alt="" width="760" height="1096" loading="lazy">
      <span class="pc__tag" aria-hidden="true"><span class="pc__tag-h">${T.species} · ${esc(c.type)}</span><span class="pc__latin">${esc(c.latin)}</span></span>
      <span class="pc__foot">
        <span class="pc__name">${esc(c.name)}</span>
        <span class="pc__who">${esc(c.who)}</span>
        <span class="pc__go" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 17 17 7M9 7h8v8"/></svg></span>
      </span>
    </button>`).join('');

  /* ---------- вікно проєкту ---------- */
  const dlg = document.createElement('dialog');
  dlg.className = 'cs';
  dlg.setAttribute('aria-label', T.dialog);
  document.body.appendChild(dlg);
  let cur = 0;
  const fig = (g) => {
    const cap = g.cap ? `<figcaption>${esc(g.cap)}</figcaption>` : '';
    if (g.t === 'phones') return `<figure class="cs-g cs-g--phones">${g.src.map((s) => `<span class="cs-phone"><img src="${s}" alt="" loading="lazy" decoding="async"></span>`).join('')}${cap}</figure>`;
    if (g.t === 'pair') return `<figure class="cs-g cs-g--pair">${g.src.map((s) => `<span class="cs-shot"><img src="${s}" alt="" loading="lazy" decoding="async"></span>`).join('')}${cap}</figure>`;
    if (g.t === 'video') return `<figure class="cs-g"><span class="cs-shot"><video src="${g.src}"${g.poster ? ` poster="${g.poster}"` : ''} width="1280" height="600" muted loop playsinline preload="none"></video></span>${cap}</figure>`;
    return `<figure class="cs-g"><span class="cs-shot"><img src="${g.src}" alt="" loading="lazy" decoding="async"></span>${cap}</figure>`;
  };
  const render = (i) => {
    cur = (i + CASES.length) % CASES.length;
    const c = CASES[cur];
    const dec = (c.decisions || []).map(([b, t]) => `<li><b>${esc(b)}</b> ${esc(t)}</li>`).join('');
    const parts = (c.parts || []).map((p) => `<div class="cs-part"><p class="cs-part__latin">${esc(p.latin)}</p><h4 class="cs-part__name">${esc(p.name)} <span>· ${esc(p.type)}</span></h4><p>${esc(p.text)}</p></div>`).join('');
    dlg.style.setProperty('--c', c.color);
    dlg.innerHTML = `
      <div class="cs__bar">
        <span class="cs__count label">${T.projects}</span>
        <div class="cs__nav">
          <button class="cs__btn" type="button" data-go="-1" aria-label="${T.prev}"><svg viewBox="0 0 24 24"><path d="M15 6l-6 6 6 6"/></svg></button>
          <button class="cs__btn" type="button" data-go="1" aria-label="${T.next}"><svg viewBox="0 0 24 24"><path d="M9 6l6 6-6 6"/></svg></button>
          <button class="cs__btn cs__close" type="button" aria-label="${T.close}"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6 6 18"/></svg></button>
        </div>
      </div>
      <div class="cs__body">
        <div class="cs__info">
          <div class="cs__tag"><span class="label">${T.species} · ${esc(c.type)}</span><p class="cs__latin">${esc(c.latin)}</p><p class="cs__ua">${T.gloss} ${esc(c.ua)}</p></div>
          <h3 class="cs__title${/\S{14,}/.test(c.name) ? ' cs__title--long' : ''}">${esc(c.name)}</h3>
          <p class="cs__who">${esc(c.type)}${c.study ? T.study : ''} · ${esc(c.who)}</p>
          ${c.task ? `<div class="cs__part"><h4>${esc(c.taskTitle || T.task)}</h4><p>${esc(c.task)}</p></div>` : ''}
          ${dec ? `<div class="cs__part"><h4>${T.decisions}</h4><ul class="cs__list">${dec}</ul></div>` : ''}
          ${parts}
          ${c.refused ? `<div class="cs__part"><h4>${T.refused}</h4><p>${esc(c.refused)}</p></div>` : ''}
          ${c.result ? `<div class="cs__part cs__part--result"><h4>${T.result}</h4><p>${esc(c.result).replace(/\n/g, '<br>')}</p></div>` : ''}
          ${c.quote ? `<figure class="cs__quote"><blockquote>${T.q[0]}${esc(c.quote.text)}${T.q[1]}</blockquote><figcaption>${T.by}${esc(c.quote.who)}</figcaption></figure>` : ''}
          ${c.link ? `<a class="btn btn--ghost cs__link" href="${c.link.href}" target="_blank" rel="noopener">${esc(c.link.label)} ↗</a>` : ''}
        </div>
        <div class="cs__gallery">${(c.gallery || []).map(fig).join('')}</div>
      </div>
      <button class="cs__next" type="button" data-go="1"><span class="label">${T.next}</span><b>${esc(CASES[(cur + 1) % CASES.length].name)}</b></button>`;
    dlg.insertAdjacentHTML('beforeend', '<button class="to-top" type="button" aria-label="' + T.top + '"><svg viewBox="0 0 24 24"><path d="M12 19V5M5 12l7-7 7 7"/></svg></button>');
    dlg.scrollTop = 0;
    watchVideos();
  };
  /* відео вантажиться й грає лише тоді, коли догорнули до нього (видно хоча б половину);
     пішло з екрана - пауза, повернулись - грає далі. При «зменшити рух» - постер і кнопки */
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let shownAt = -1e4;
  const vio = 'IntersectionObserver' in window ? new IntersectionObserver((ents) => ents.forEach(({ target: v, isIntersecting: on }) => {
    if (!on || !dlg.open) { v.pause(); return; }
    /* спершу плавно з'являється опис, потім стартує відео */
    setTimeout(() => { if (dlg.open && v.isConnected) v.play().catch(() => { v.controls = true; }); }, Math.max(0, shownAt + 700 - performance.now()));
  }), { threshold: 0.5 }) : null;
  const watchVideos = () => {
    if (vio) vio.disconnect();
    dlg.querySelectorAll('video').forEach((v) => {
      v.muted = true;
      if (still.matches) { v.controls = true; return; }
      if (vio) vio.observe(v); else if (dlg.open) v.play().catch(() => { v.controls = true; });
    });
  };
  const show = () => {
    if (!dlg.open) {
      shownAt = performance.now(); dlg.showModal(); document.documentElement.classList.add('cs-open');
      dlg.scrollTop = 0;   /* закрите вікно не прокручується, тож скидаємо вже відкрите - інакше новий проєкт почнеться з місця, де дочитали попередній */
      history.pushState({ cs: 1 }, '');   /* «Назад» закриє опис, а не виведе із сайту */
    }
  };
  /* натиск на колбу: скло підіймається й відхиляється, екрани випливають, сяйво проєкту
     розливається на весь екран - і з нього з'являється опис. Лише transform/opacity, без нових файлів.
     Закрили вікно - колба сама опускається назад. */
  const flood = document.createElement('span');
  flood.className = 'pc-flood';
  flood.setAttribute('aria-hidden', 'true');
  document.body.appendChild(flood);
  let jar = null, busy = false;
  const open = (i, card) => {
    if (busy) return;
    render(i);
    if (!card || still.matches || document.documentElement.classList.contains('still') || !flood.animate) { show(); return; }
    busy = true; jar = card;
    /* поки колба відкривається, тихо довантажуємо перший кадр опису */
    const g = (CASES[i].gallery || [])[0];
    const first = g && (g.poster || (Array.isArray(g.src) ? g.src[0] : g.t !== 'video' && g.src));
    if (first) setTimeout(() => { new Image().src = first; }, 120);
    const d = card.querySelector('.pc__dome').getBoundingClientRect();
    flood.style.setProperty('--c', CASES[i].color);
    flood.style.left = `${d.left + d.width / 2}px`;
    flood.style.top = `${d.top + d.height * .62}px`;
    card.classList.add('is-open');
    flood.animate([{ opacity: 0, transform: 'scale(.35)' }, { opacity: .9, transform: 'scale(1.9)', offset: .35 }, { opacity: 1, transform: 'scale(9)' }],
      { duration: 620, delay: 430, easing: 'cubic-bezier(.55,0,.25,1)', fill: 'both' });
    setTimeout(() => { show(); busy = false; }, 780);
  };
  const doClose = () => { if (!dlg.open || dlg.classList.contains('is-closing')) return; flood.getAnimations?.().forEach((n) => n.cancel()); dlg.classList.add('is-closing'); setTimeout(() => { dlg.close(); dlg.classList.remove('is-closing'); }, 260); };
  const close = () => { if (history.state && history.state.cs) history.back(); else doClose(); };
  addEventListener('popstate', () => { if (dlg.open) doClose(); else if (history.state && history.state.cs) history.back(); });
  if (history.state && history.state.cs) history.replaceState(null, '');   /* сторінку оновили з відкритим описом */
  dlg.addEventListener('close', () => { document.documentElement.classList.remove('cs-open');
    flood.getAnimations?.().forEach((n) => n.cancel());
    if (jar) { jar.classList.remove('is-open'); jar = null; }
    dlg.querySelectorAll('video').forEach((v) => v.pause()); });
  dlg.addEventListener('click', (e) => {
    const go = e.target.closest('[data-go]');
    if (go) { render(cur + Number(go.dataset.go)); return; }
    if (e.target.closest('.cs__close')) close();
    if (e.target.closest('.to-top')) dlg.scrollTo({ top: 0, behavior: still.matches ? 'auto' : 'smooth' });
  });
  dlg.addEventListener('scroll', () => dlg.querySelector('.to-top')?.classList.toggle('is-on', dlg.scrollTop > innerHeight * .9), { passive: true });
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); });
  document.addEventListener('keydown', (e) => {
    if (!dlg.open) return;
    if (e.key === 'ArrowRight') render(cur + 1);
    if (e.key === 'ArrowLeft') render(cur - 1);
  });
  grid.addEventListener('click', (e) => { const b = e.target.closest('.pc'); if (b) open(Number(b.dataset.i), b); });
})();

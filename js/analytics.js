/* Аналітика: Google Analytics 4 (цифри, звідки прийшли, що натискали) і Microsoft Clarity (теплові карти, записи сесій).
   Кабінети ті самі, що в грі «Кого заріжемо» - портфоліо видно там за адресою сторінки /portfolio/.
   Порожній id = інструмент вимкнений. На localhost нічого не вантажиться (щоб не засмічувати цифри).
   Вантажиться ПІСЛЯ показу сторінки - перший екран на це не чекає.

   Події (GA4 -> Звіти -> Залучення -> Події; у Clarity - фільтр «Custom events»):
     tg_click       натиснули Telegram          place: nav | hero | grow | about | hire
     wa_click       натиснули WhatsApp            place
     social_click   Instagram / Threads          network
     form_cta       кнопка, що веде до форми     place (перший екран: «Обговорити задум»)
     project_open   відкрили проєкт              project
     project_link   «Відкрити сайт» у проєкті    project
     section_view   догорнули до блоку           section: projects | grow | about
     grow_action    кнопка в «Як виростає сайт»  act: hint | auto | reset | replay
     grow_result    зібрали сайт                 result: grown | mess
     form_sent      форма надіслана
     form_error     форма не надіслалась */
(() => {
  const ANALYTICS = { ga4: 'G-WB9NHYSYM5', clarity: 'zl9o8cwgal' };
  const local = /^(localhost|127\.|\[::1\])/.test(location.hostname) || location.protocol === 'file:';

  const queue = [];
  window.track = (event, data = {}) => {
    try {
      if (local) { console.debug('[track]', event, data); return; }
      if (window.gtag) gtag('event', event, data);
      if (window.clarity) clarity('event', event);
    } catch (e) {}
  };

  const boot = () => {
    if (local) return;
    const add = (src) => { const s = document.createElement('script'); s.async = true; s.src = src; document.head.append(s); };
    if (ANALYTICS.ga4) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () { dataLayer.push(arguments); };
      gtag('js', new Date());
      gtag('config', ANALYTICS.ga4, { anonymize_ip: true });
      add('https://www.googletagmanager.com/gtag/js?id=' + ANALYTICS.ga4);
    }
    if (ANALYTICS.clarity) {
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      add('https://www.clarity.ms/tag/' + ANALYTICS.clarity);
    }
  };
  const later = () => ('requestIdleCallback' in window ? requestIdleCallback(boot, { timeout: 2500 }) : setTimeout(boot, 800));
  if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true });

  /* ---------- кліки ---------- */
  const placeOf = (el) => {
    if (el.closest('.ab-hire')) return 'hire';
    if (el.closest('.nav')) return 'nav';
    if (el.closest('.hero, .hero-pin')) return 'hero';
    const s = el.closest('section[id]');
    return s ? s.id : 'other';
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (a) {
      const h = a.href;
      if (/t\.me\//.test(h)) track('tg_click', { place: placeOf(a) });
      else if (/wa\.me\//.test(h)) track('wa_click', { place: placeOf(a) });
      else if (/instagram\.com/.test(h)) track('social_click', { network: 'instagram' });
      else if (/threads\.(net|com)/.test(h)) track('social_click', { network: 'threads' });
      else if (a.getAttribute('href') === '#idea') track('form_cta', { place: placeOf(a) });
      else if (a.classList.contains('cs__link')) track('project_link', { project: a.closest('dialog')?.querySelector('.cs__title')?.textContent.trim() || h.replace(/^https?:\/\/[^/]+\/|\/$/g, '') });
    }
    const card = e.target.closest('.pc');
    if (card) track('project_open', { project: (card.getAttribute('aria-label') || '').replace(/^.*«|»$/g, '') });
    const ctl = e.target.closest('.g-ctl');
    if (ctl) track('grow_action', { act: ctl.dataset.act });
  }, { capture: true });

  /* ---------- блоки, до яких догорнули (раз за візит) ---------- */
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver((es) => es.forEach((en) => {
      if (!en.isIntersecting) return;
      track('section_view', { section: en.target.id });
      seen.unobserve(en.target);
    }), { threshold: .25 });
    ['projects', 'grow', 'about'].forEach((id) => { const s = document.getElementById(id); if (s) seen.observe(s); });
  }

  /* ---------- результат «Як виростає сайт» і форма: стежимо за станом, не чіпаючи їхній код ---------- */
  const watch = (el, attrs, fn) => el && new MutationObserver(() => fn(el)).observe(el, { attributes: true, attributeFilter: [].concat(attrs) });
  let lastGrow = '';
  watch(document.querySelector('#grow .g-app'), 'data-state', (el) => {
    const st = el.dataset.state;
    if ((st === 'grown' || st === 'mess') && st !== lastGrow) track('grow_result', { result: st });
    lastGrow = st;
  });
  const form = document.querySelector('.ab-form');
  let sent = false;
  watch(form, 'class', (f) => { const on = f.classList.contains('is-sent'); if (on && !sent) track('form_sent'); sent = on; });
  watch(form?.querySelector('.ab-form__msg'), ['class', 'hidden'], (m) => { if (m.classList.contains('is-err') && !m.hidden) track('form_error'); });
})();

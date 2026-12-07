/* Аналітика: Google Analytics 4 (цифри, звідки прийшли, що натискали) і Microsoft Clarity (теплові карти, записи сесій).
   Кабінети ті самі, що в грі «Кого заріжемо» - портфоліо видно там за адресою сторінки /portfolio/.
   Порожній id = інструмент вимкнений. На localhost нічого не вантажиться (щоб не засмічувати цифри).
   Вантажиться ПІСЛЯ показу сторінки - перший екран на це не чекає.
   ЗГОДА (7.12): GA4 і Clarity вантажаться ЛИШЕ після «Так» у плашці внизу (вибір - localStorage consent: yes|no).
   Поки людина не відповіла або сказала «Ні» - жодних кукі й запитів до Google/Microsoft. Змінити вибір -
   будь-який елемент з data-consent-open (підвал, сторінка privacy.html). Відкликали згоду - стираємо кукі _ga/_cl*.
   Тексти плашки - нижче (TXT), мова - з <html lang>.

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
      gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
      gtag('js', new Date());
      gtag('config', ANALYTICS.ga4, { anonymize_ip: true });
      add('https://www.googletagmanager.com/gtag/js?id=' + ANALYTICS.ga4);
    }
    if (ANALYTICS.clarity) {
      window.clarity = window.clarity || function () { (window.clarity.q = window.clarity.q || []).push(arguments); };
      add('https://www.clarity.ms/tag/' + ANALYTICS.clarity);
      clarity('consent');   /* людина погодилась - Clarity може ставити кукі */
    }
  };
  /* ---------- згода на аналітику ---------- */
  const KEY = 'consent';
  const get = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
  const put = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} };
  const en = document.documentElement.lang === 'en';
  const NB = '\u00a0';
  const TXT = en
    ? { text: 'I count visits to make this site better, with Google Analytics and Microsoft Clarity. Is that OK?', more: 'Learn more', yes: 'Yes', no: 'No', label: 'Analytics consent' }
    : { text: `Рахую відвідування, щоб робити сайт кращим: Google Analytics і${NB}Microsoft Clarity. Можна?`, more: 'Детальніше', yes: 'Так', no: 'Ні', label: 'Згода на аналітику' };

  const later = () => ('requestIdleCallback' in window ? requestIdleCallback(boot, { timeout: 2500 }) : setTimeout(boot, 800));
  const start = () => { if (document.readyState === 'complete') later(); else addEventListener('load', later, { once: true }); };

  /* відкликали згоду: стерти кукі аналітики на цьому домені й не вантажити більше */
  const wipe = () => {
    document.cookie.split(';').map((c) => c.trim().split('=')[0]).filter((n) => /^(_ga|_gid|_gat|_cl|CLID|MUID)/.test(n)).forEach((n) => {
      [location.hostname, '.' + location.hostname, ''].forEach((d) => {
        document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d ? '; domain=' + d : ''}`;
      });
    });
  };

  /* стилі плашки - тут же, щоб вона працювала й на privacy.html без style.css */
  const CSS = `.consent{position:fixed;z-index:70;left:12px;right:12px;bottom:12px;display:flex;flex-wrap:wrap;align-items:center;gap:10px 16px;padding:14px 14px 14px 18px;
border:1px solid var(--line,rgba(242,238,228,.14));border-radius:18px;color:var(--ink,#F2EEE4);
background:color-mix(in srgb,var(--bg,#0E2219) 90%,transparent);-webkit-backdrop-filter:blur(14px);backdrop-filter:blur(14px);
box-shadow:0 18px 40px -18px rgba(0,0,0,.6);font:500 .88rem/1.45 Manrope,system-ui,sans-serif;
opacity:0;transform:translateY(16px);transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}
.consent.is-in{opacity:1;transform:none}
.consent__text{flex:1 1 15rem;margin:0;color:var(--ink-soft,rgba(242,238,228,.72))}
.consent__text a{color:var(--ink,#F2EEE4);text-underline-offset:3px}
.consent__btns{display:flex;gap:8px;margin-left:auto}
.consent__btn{min-width:72px;min-height:44px;padding:0 18px;border:1px solid var(--line,rgba(242,238,228,.14));border-radius:999px;
color:var(--ink,#F2EEE4);background:color-mix(in srgb,var(--ink,#F2EEE4) 7%,transparent);font:700 .92rem/1 Manrope,system-ui,sans-serif;cursor:pointer;transition:background .2s,border-color .2s}
.consent__btn:hover{background:color-mix(in srgb,var(--ink,#F2EEE4) 14%,transparent);border-color:color-mix(in srgb,var(--ink,#F2EEE4) 30%,transparent)}
.consent__btn:focus-visible,.consent__text a:focus-visible{outline:2px solid var(--accent,#FF7AB8);outline-offset:2px}
@media (min-width:700px){.consent{left:20px;right:auto;bottom:20px;max-width:440px}}
@media (prefers-reduced-motion:reduce){.consent{transition:none}}`;
  let bar = null;
  const hide = () => { if (!bar) return; bar.classList.remove('is-in'); const b = bar; bar = null; setTimeout(() => b.remove(), 400); };
  const choose = (v) => {
    const was = get();
    put(v);
    hide();
    if (v === 'yes' && !window.gtag) start();
    if (v === 'no' && was === 'yes') { wipe(); location.reload(); }   /* скрипти вже працюють - перезавантаження їх вимикає */
  };
  const ask = () => {
    if (bar) return;
    if (!document.getElementById('consent-css')) { const st = document.createElement('style'); st.id = 'consent-css'; st.textContent = CSS; document.head.append(st); }
    bar = document.createElement('div');
    bar.className = 'consent';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', TXT.label);
    bar.innerHTML = `<p class="consent__text">${TXT.text} <a href="privacy.html">${TXT.more}</a></p>
      <div class="consent__btns"><button type="button" class="consent__btn" data-v="yes">${TXT.yes}</button><button type="button" class="consent__btn" data-v="no">${TXT.no}</button></div>`;
    bar.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (b) choose(b.dataset.v); });
    document.body.append(bar);
    requestAnimationFrame(() => requestAnimationFrame(() => bar && bar.classList.add('is-in')));
  };
  document.addEventListener('click', (e) => { if (e.target.closest('[data-consent-open]')) { e.preventDefault(); ask(); } });

  const c = get();
  if (c === 'yes') start();
  else if (c !== 'no') setTimeout(ask, 1800);   /* перший екран встигає з'явитись без плашки */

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

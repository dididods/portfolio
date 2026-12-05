(() => {
  const root = document.documentElement;
  /* ?still - службовий режим для скріншотів: одразу кінцевий стан, без анімацій */
  const still = /still/.test(location.search);
  if (still) root.classList.add('still');
  const reduce = still || matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Тема: темна «Орхідея» / світла «Шавлія» ---------- */
  const store = (k, v) => { try { v === undefined ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (e) {} };
  const read = (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  const themeBtn = document.querySelector('.theme');
  const setTheme = (t) => {
    root.dataset.palette = t;
    const bg = getComputedStyle(root).getPropertyValue('--bg').trim();
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', bg);
    const en = document.documentElement.lang === 'en';
    themeBtn?.setAttribute('aria-label', t === 'sage' ? (en ? 'Switch to dark theme' : 'Увімкнути темну тему') : (en ? 'Switch to light theme' : 'Увімкнути світлу тему'));
    if (!still) store('theme', t);
  };
  themeBtn?.addEventListener('click', () => setTheme(root.dataset.palette === 'sage' ? 'orchid' : 'sage'));
  /* перемикач мови: запам'ятати вибір (на українській сторінці inline-скрипт у head веде на /en/, якщо обрано англійську) */
  document.querySelector('.lang')?.addEventListener('click', (e) => { try { localStorage.setItem('lang', e.currentTarget.hreflang === 'en' ? 'en' : 'uk'); } catch (_) {} });
  setTheme(read('theme') === 'sage' || (still && /sage/.test(location.search)) ? 'sage' : 'orchid');

  /* ---------- Тест: знак логотипа й акцент темної теми ---------- */
  const bar = document.querySelector('.testbar');
  const logoBtns = [...document.querySelectorAll('button[data-logo]')];
  const toolBtns = [...document.querySelectorAll('button[data-tools]')];
  const navI = document.querySelector('.nav__i');
  const setLogo = (v) => {
    root.dataset.logo = v;
    if (navI) navI.firstChild.nodeValue = v === 'frame' ? 'і' : 'ı';
    logoBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.logo === v)));
    store('logo', v);
  };
  const setTools = (v) => {
    root.dataset.tools = v;
    toolBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.tools === v)));
    store('tools', v);
  };
  logoBtns.forEach((b) => b.addEventListener('click', () => setLogo(b.dataset.logo)));
  toolBtns.forEach((b) => b.addEventListener('click', () => setTools(b.dataset.tools)));
  store('bg');

  const savedLogo = read('logo');
  setLogo(logoBtns.some((b) => b.dataset.logo === savedLogo) ? savedLogo : 'dot');
  setTools(read('tools') === 'plum' ? 'plum' : 'pink');
  bar?.querySelector('.testbar__toggle').addEventListener('click', (e) => {
    const collapsed = bar.toggleAttribute('data-collapsed');
    e.currentTarget.setAttribute('aria-expanded', String(!collapsed));
  });
  if (bar && innerWidth < 600) bar.setAttribute('data-collapsed', '');

  /* ---------- Листя з макета масштабується разом з аркою (макет: арка 400 px) ---------- */
  const visBox = document.querySelector('.hero__visual');
  const fitLeaves = () => visBox && visBox.style.setProperty('--vs', (visBox.offsetWidth / 400).toFixed(4));
  fitLeaves();
  addEventListener('resize', fitLeaves);

  /* ---------- Верхня панель: тінь при прокрутці ---------- */
  const navEl = document.querySelector('.nav');
  /* фон з'являється, коли до меню доїхав другий блок (кінець першого екрана) */
  const heroEnd = document.querySelector('.hero-pin') || document.querySelector('.hero');
  const navShadow = () => navEl && navEl.classList.toggle('is-scrolled',
    heroEnd ? heroEnd.getBoundingClientRect().bottom <= navEl.offsetHeight : scrollY > 20);
  addEventListener('scroll', navShadow, { passive: true });
  navShadow();

  /* ---------- Справжній розмір фрейма на плашці, як у Figma ---------- */
  const glass = document.querySelector('.arch__glass');
  const sizeTag = document.querySelector('[data-size]');
  const updateSize = () => {
    if (!glass || !sizeTag) return;
    const r = glass.getBoundingClientRect();
    sizeTag.textContent = `${Math.round(r.width)} × ${Math.round(r.height)}`;
  };
  updateSize();
  addEventListener('resize', updateSize);

  /* ---------- Етикетка «друкується» ---------- */
  const typeRows = () => {
    const rows = [...document.querySelectorAll('[data-type]')];
    rows.forEach((dd) => { dd.dataset.full = dd.textContent; if (!reduce) dd.textContent = ''; });
    if (reduce) return;
    let i = 0;
    const next = () => {
      const dd = rows[i];
      if (!dd) return;
      const text = dd.dataset.full;
      let n = 0;
      dd.classList.add('typing');
      const tick = () => {
        dd.textContent = text.slice(0, ++n);
        if (n < text.length) setTimeout(tick, 28 + Math.random() * 40);
        else { dd.classList.remove('typing'); i++; setTimeout(next, 180); }
      };
      tick();
    };
    setTimeout(next, 2100);
  };

  /* ---------- Слово «форма» перепечатується, як текст у Figma ---------- */
  const retype = () => {
    const em = document.querySelector('[data-words]');
    if (!em || reduce) return;
    const sel = em.closest('.sel');
    const words = em.dataset.words.split('|');
    const caret = document.createElement('i');
    caret.className = 'caret';
    let w = 0;
    const wait = (ms) => new Promise((r) => setTimeout(r, ms));
    const render = (t) => { em.textContent = t; em.appendChild(caret); };
    const cycle = async () => {
      while (true) {
        await wait(4200);
        sel.classList.add('is-editing');
        let t = words[w];
        render(t); await wait(700);
        while (t.length) { t = t.slice(0, -1); render(t); await wait(55); }
        await wait(260);
        w = (w + 1) % words.length;
        const next = words[w];
        for (let n = 1; n <= next.length; n++) { render(next.slice(0, n)); await wait(70 + Math.random() * 60); }
        await wait(900);
        em.textContent = next;
        sel.classList.remove('is-editing');
        updateSize();
      }
    };
    cycle();
  };

  /* ---------- Інтро ---------- */
  const start = () => {
    typeRows();
    requestAnimationFrame(() => {
      root.classList.add('is-in');
      setTimeout(() => { root.classList.add('is-idle'); updateSize(); /* retype() - відкладено, 30.11 */ }, 5600);
    });
  };
  const fontsReady = document.fonts ? Promise.race([document.fonts.ready, new Promise((r) => setTimeout(r, 250))]) : Promise.resolve();
  fontsReady.then(start);

  /* ---------- Перший екран: великий заголовок -> поточний вигляд при прокрутці ---------- */
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (t) => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const heroIntro = () => {
    const heroEl = document.querySelector('.hero');
    const h1 = document.querySelector('.hero__title');
    const vis = document.querySelector('.hero__visual');
    const sel = document.querySelector('.title-sel');
    // на телефоні - без переходу, як було (рамка на заголовку там заважає)
    if (!heroEl || !h1 || !vis || reduce || innerWidth < 960) return;
    root.classList.add('has-intro');
    const words = [...h1.querySelectorAll('.w')];          // Ідеям, потрібна, форма
    const sub = h1.querySelector('.line--sub');
    const fades = [...document.querySelectorAll('.hero__eyebrow, .hero__body')];
    fades.concat(sub ? [sub] : []).forEach((el) => { el.style.transition = 'none'; });
    // transitionProperty: позицію слів веде лише скрипт (інакше CSS-перехід «форми» плавно доїжджає, і замір посеред руху ламає старт); поява - лише прозорістю
    words.forEach((w) => { w.style.display = 'inline-block'; w.style.transformOrigin = '0 0'; w.style.willChange = 'transform'; w.style.transitionProperty = 'opacity'; });
    const line1 = h1.querySelector('.line > span');
    const label = sel && sel.querySelector('span');
    let g = null;
    const measure = () => {
      words.forEach((w) => { w.style.transform = 'none'; });
      h1.style.transform = 'none'; vis.style.transform = 'none';
      const desk = innerWidth >= 960;
      const fs = parseFloat(getComputedStyle(line1).fontSize);
      // рядок може ще «виїжджати» знизу (анімація появи) - віднімаємо його поточний зсув, інакше старт опиниться під шапкою
      const rs = words.map((w) => {
        const r = w.getBoundingClientRect(), ln = w.closest('.line > span');
        const dy = ln && ln !== w ? new DOMMatrix(getComputedStyle(ln).transform).m42 : 0;
        return { left: r.left, top: r.top - dy, width: r.width, height: r.height };
      });
      const left = h1.getBoundingClientRect().left;
      if (desk) {
        // старт: три рядки зліва, великі, не заходять на фото й не налазять на шапку
        const vr = vis.getBoundingClientRect();
        const colW = vr.left - vr.width * .52 - 40 - left;
        const maxW = Math.max(...rs.map((r) => r.width));
        const lineH = fs * 1.02;
        const steps = [0, lineH, lineH * 1.8];                  // три рядки (у «форми» свій кегль)
        const navB = document.querySelector('.nav')?.getBoundingClientRect().bottom || 78;
        const top0 = navB + 44;                                 // відступ від шапки
        const block1 = steps[2] + rs[2].height * 1.35;          // висота трьох рядків разом з лінією під «формою»
        // англійські слова короткі - без стелі заголовок роздувається; стеля = 15% висоти екрана
        const capEn = document.documentElement.lang === 'en' ? innerHeight * .15 / fs : Infinity;
        const S = Math.min(colW / maxW, (innerHeight - top0 - 48) / block1, 2.4, capEn);
        const blockH = block1 * S;
        const y0 = Math.max(top0, (innerHeight - blockH) / 2 + 10);
        const top1 = rs[0].top;                                 // верх першого рядка в готовому вигляді
        const k0 = rs.map((r, i) => ({ x: left - r.left, y: y0 + steps[i] * S - r.top, s: S }));      // старт
        const k1 = rs.map((r, i) => ({ x: left - r.left, y: top1 + steps[i] - r.top, s: 1 }));        // три рядки, звичайний розмір
        g = { desk, fs, S, k0, k1, dist: innerHeight * .9 };
      } else {
        g = { desk, fs, S: Math.min((innerWidth - 2 * left) / line1.getBoundingClientRect().width, 1.14), dist: innerHeight * .45 };
      }
    };
    const unionRect = () => {
      const rr = words.map((w) => w.getBoundingClientRect());
      const l = Math.min(...rr.map((r) => r.left)), t = Math.min(...rr.map((r) => r.top));
      const rgt = Math.max(...rr.map((r) => r.right)), b = Math.max(...rr.map((r) => r.bottom));
      return { left: l, top: t, width: rgt - l, height: b - t };
    };
    const apply = () => {
      if (!g) return;
      const p = clamp(scrollY / g.dist);
      const e = ease(p), k = 1 - e;
      let sc;
      if (g.desk) {
        // 1) усі три рядки разом зменшуються; 2) «потрібна» йде вправо, потім угору; «форма» підіймається останньою
        const ph1 = ease(clamp(p / .5)), ph2 = clamp((p - .5) / .5);
        const lerp = (a1, b1, t) => a1 + (b1 - a1) * t;
        sc = lerp(g.S, 1, ph1);
        words.forEach((w, i) => {
          const a0 = g.k0[i], a1 = g.k1[i];
          let x = lerp(a0.x, a1.x, ph1), y = lerp(a0.y, a1.y, ph1);
          if (i === 1) { x *= 1 - ease(clamp(ph2 / .6)); y = lerp(y, 0, ease(clamp((ph2 - .4) / .6))); }
          else if (i === 2) { y = lerp(y, 0, ease(clamp((ph2 - .55) / .45))); x *= 1 - ease(ph2); }
          else { x *= 1 - ease(ph2); y *= 1 - ease(ph2); }
          w.style.transform = `translate(${x}px, ${y}px) scale(${lerp(a0.s, 1, ph1)})`;
        });
        h1.style.transform = '';
      } else {
        sc = 1 + (g.S - 1) * k;
        h1.style.transform = `scale(${sc})`;
      }
      const o = clamp((p - .78) / .22);
      fades.forEach((el) => { el.style.opacity = o; el.style.transform = `translateY(${(1 - o) * 28}px)`; });
      if (sub) sub.style.opacity = g.desk ? clamp((p - .9) / .1) : 1;
      heroEl.style.setProperty('--tag-o', 1);   // бірка видна від самого початку
      if (sel) {
        const so = Math.min(1, e / .06, (1 - e) / .1);
        sel.style.opacity = p > 0 && p < 1 ? clamp(so) : 0;
        const r = unionRect(), hr = heroEl.getBoundingClientRect();
        Object.assign(sel.style, { left: `${r.left - hr.left - 6}px`, top: `${r.top - hr.top - 4}px`, width: `${r.width + 12}px`, height: `${r.height + 8}px` });
        if (label) label.textContent = `H1 · ${Math.round(g.fs * sc)}`;
      }
    };
    measure(); apply();
    let raf2 = 0;
    addEventListener('scroll', () => { cancelAnimationFrame(raf2); raf2 = requestAnimationFrame(apply); }, { passive: true });
    addEventListener('resize', () => { measure(); apply(); });
    document.fonts && document.fonts.ready.then(() => { measure(); apply(); });
  };

  /* ---------- Проєкти: шари-хвилі розходяться, як щілина ---------- */
  const projectsReveal = () => {
    const stage = document.querySelector('.pj-stage');
    const box = document.querySelector('.pj-waves');
    const wrap = document.querySelector('.pj-reveal');
    const head = document.querySelector('.pj-head');
    if (!stage || !box || !wrap || reduce) return;
    const N = 5;
    const fillsDark = ['#204334', '#1A392B', '#153024', '#11271D', '#0E2219'];   // від глибокого до поверхні
    const fillsLight = ['#AFC2A8', '#BECDB6', '#CBD7C4', '#D4DECD', '#DCE3D4'];
    const ns = 'http://www.w3.org/2000/svg';
    const layers = [];
    const wave = (i, top) => {
      // край хвилі: глибші шари ближче до центру (щілини), поверхня - далі
      const base = top ? 470 - i * 55 : 530 + i * 55;
      const A = 34 + i * 6, f = .0042 + i * .0007, ph = i * 1.7 + (top ? 0 : 2.4);
      let d = top ? 'M0 -400 L' : 'M0 1400 L';
      const pts = [];
      for (let x = 0; x <= 1440; x += 24) {
        const y = base + A * Math.sin(x * f + ph) + A * .45 * Math.sin(x * f * 2.3 + ph * 1.9);
        pts.push(`${x} ${y.toFixed(1)}`);
      }
      d += pts.join(' L') + (top ? ' L1440 -400 Z' : ' L1440 1400 Z');
      return { d, edge: 'M' + pts.join(' L') };
    };
    const light = () => root.dataset.palette === 'sage';
    for (const top of [true, false]) {
      for (let i = 0; i < N; i++) {
        const svg = document.createElementNS(ns, 'svg');
        svg.setAttribute('viewBox', '0 0 1440 1000');
        svg.setAttribute('preserveAspectRatio', 'none');
        svg.classList.add(top ? 'wv-top' : 'wv-bot');
        const { d, edge } = wave(i, top);
        const path = document.createElementNS(ns, 'path'); path.setAttribute('d', d);
        const e = document.createElementNS(ns, 'path'); e.setAttribute('d', edge); e.setAttribute('class', i === 0 ? 'wv-rim' : 'wv-edge');
        svg.append(path, e);
        box.appendChild(svg);
        layers.push({ svg, path, top, i });
      }
    }
    // поверхня (i = N-1) має бути зверху стопки: додаємо в правильному порядку
    layers.filter((l) => l.top).forEach((l) => box.appendChild(l.svg));
    const paint = () => layers.forEach((l) => l.path.setAttribute('fill', (light() ? fillsLight : fillsDark)[l.i]));
    paint();
    new MutationObserver(paint).observe(root, { attributes: true, attributeFilter: ['data-palette'] });
    const apply = () => {
      const r = wrap.getBoundingClientRect();
      const total = r.height - innerHeight;
      const p = clamp(-r.top / total);
      const H = stage.clientHeight;
      layers.forEach((l) => {
        const start = (N - 1 - l.i) * .08, q = ease(clamp((p - start) / .62));
        const dy = q * H * (.62 + l.i * .03) * (l.top ? -1 : 1);
        l.svg.style.transform = `translateY(${dy}px) scaleX(${1 + q * .06})`;
      });
      if (head) {
        // спершу в щілині виростає одне слово, решта - коли все розкрилось
        const t = clamp((p - .42) / .16), rr = clamp((p - .8) / .14);
        head.style.setProperty('--t-o', t);
        head.style.setProperty('--t-s', .8 + .2 * ease(t));
        head.style.setProperty('--r-o', rr);
      }
    };
    apply();
    let r3 = 0;
    addEventListener('scroll', () => { cancelAnimationFrame(r3); r3 = requestAnimationFrame(apply); }, { passive: true });
    addEventListener('resize', apply);
  };

  /* ---------- стрілка «догори» ---------- */
  const toTop = document.querySelector('body > .to-top');
  if (toTop) {
    const seen = () => toTop.classList.toggle('is-on', scrollY > innerHeight * 1.6);
    addEventListener('scroll', seen, { passive: true }); seen();
    toTop.addEventListener('click', () => scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' }));
  }

  heroIntro();
  projectsReveal();

  /* ---------- Паралакс шарів ---------- */
  if (reduce) return;
  const visual = document.querySelector('.hero__visual');
  if (!visual) return;
  const hero = document.querySelector('.hero') || visual;
  /* змінні на всьому першому екрані: паралакс бачать і листя по краях */
  const set = (x, y) => { hero.style.setProperty('--px', x.toFixed(3)); hero.style.setProperty('--py', y.toFixed(3)); };
  let raf = 0;
  if (matchMedia('(pointer: fine)').matches) {
    addEventListener('pointermove', (e) => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => set(e.clientX / innerWidth - 0.5, e.clientY / innerHeight - 0.5));
    }, { passive: true });
  }
  /* телефон: паралакс від прокрутки прибрано (1.12) - листя за фото мерехтіло, бо перемальовувалось на кожен кадр */
})();

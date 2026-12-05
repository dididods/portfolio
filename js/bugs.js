/* Жучки-інструменти: бігають по сайту, тікають від курсора.
   Сонечко-ручка, курсор на лапках, жук-Перо, точка вектора, мурашка з ручок рамки, гусінь з шарів, гусінь з рядка тексту,
   метелик з фреймів, бабка-лінійка з крилами-сітками, равлик-піпетка. Живуть у координатах СТОРІНКИ й розподілені по всьому сайту: кожен сам обирає, куди йти далі,
   подалі від інших. На першому екрані з'являються через 6 с з країв; нижче - вже на місці, навіть якщо гортати швидко. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || /still/.test(location.search)) return;
  const css = `
  .bugs{position:absolute;left:0;top:0;width:100%;z-index:40;overflow:hidden;overflow:clip;pointer-events:none}
  .bug{position:absolute;left:0;top:0;width:42px;height:42px;filter:drop-shadow(0 4px 6px rgba(0,0,0,.45));pointer-events:auto;cursor:pointer;will-change:transform;-webkit-tap-highlight-color:transparent}
  .bug svg{width:100%;height:100%;overflow:visible;display:block}
  .bug .lg{transform-box:fill-box;transform-origin:50% 0;animation:bugLeg .22s ease-in-out infinite alternate}
  .bug .lg.b{animation-direction:alternate-reverse}
  .bug.is-still .lg{animation-play-state:paused}
  .bug .ant{transform-box:fill-box;transform-origin:50% 100%;animation:bugAnt 1.6s ease-in-out infinite alternate}
  .bug-sel{position:absolute;inset:-7px;border:1px solid var(--tool,#E5007A);opacity:0;transition:opacity .2s;pointer-events:none}
  .bug-sel b{position:absolute;width:5px;height:5px;background:#fff;border:1px solid var(--tool,#E5007A)}
  .bug-sel b:nth-child(1){left:-3px;top:-3px}.bug-sel b:nth-child(2){right:-3px;top:-3px}.bug-sel b:nth-child(3){left:-3px;bottom:-3px}.bug-sel b:nth-child(4){right:-3px;bottom:-3px}
  .bug.is-picked .bug-sel{opacity:1}
  @keyframes bugLeg{from{transform:rotate(-18deg)}to{transform:rotate(18deg)}}
  @keyframes bugAnt{from{transform:rotate(-10deg)}to{transform:rotate(12deg)}}
  .bug .wing{transform-box:view-box;transform-origin:17px 17px;animation:bugWing .18s ease-in-out infinite alternate}
  .bug--drag .wing{animation-duration:.07s}
  .bug .caret{animation:bugBlink 1s steps(1) infinite}
  @keyframes bugWing{from{transform:scaleX(1)}to{transform:scaleX(.35)}}
  @keyframes bugBlink{50%{opacity:0}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  // лапки: 3 пари, по черзі
  const legs = (y0, y1, y2, x = 9, len = 7, c = '#10291D') => [y0, y1, y2].map((y, i) =>
    `<path class="lg ${i % 2 ? 'b' : ''}" d="M${17 - x} ${y}l-${len} ${i === 1 ? 0 : (i ? 3 : -3)}" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>` +
    `<path class="lg ${i % 2 ? '' : 'b'}" d="M${17 + x} ${y}l${len} ${i === 1 ? 0 : (i ? 3 : -3)}" stroke="${c}" stroke-width="1.6" stroke-linecap="round"/>`).join('');
  const KINDS = {
    // квадратне сонечко: ручка виділення з крапками й лінією крил
    lady: `<svg viewBox="0 0 34 34">${legs(12, 17, 22, 8, 6)}
      <g class="ant"><path d="M14 7 12 3M20 7l2-4" stroke="#10291D" stroke-width="1.4" stroke-linecap="round"/></g>
      <rect x="13" y="5.5" width="8" height="5" rx="1.5" fill="#10291D"/>
      <rect x="9" y="9" width="16" height="17" rx="2.5" fill="#FF7AB8" stroke="#fff" stroke-width="1.6"/>
      <path d="M17 9v17" stroke="#2A0A1E" stroke-width="1.2"/>
      <rect x="11.5" y="12" width="3" height="3" rx=".6" fill="#2A0A1E"/><rect x="19.5" y="13" width="3" height="3" rx=".6" fill="#2A0A1E"/>
      <rect x="12" y="19.5" width="3" height="3" rx=".6" fill="#2A0A1E"/><rect x="19" y="20.5" width="3" height="3" rx=".6" fill="#2A0A1E"/></svg>`,
    // курсор співавтора на лапках з підписом
    cursor: `<svg viewBox="0 0 34 34">${legs(14, 19, 24, 6, 6, '#F2EEE4')}
      <path d="M11 4v22l6-5 4 8 3.4-1.6-4-7.8 7.6-.6z" fill="#E5007A" stroke="#fff" stroke-width="1.5" stroke-linejoin="round" transform="rotate(-8 17 17)"/>
      <rect x="21" y="27" width="15" height="8" rx="2.5" fill="#E5007A"/><text x="28.5" y="33" font-size="5.6" font-family="Manrope,sans-serif" font-weight="700" fill="#fff" text-anchor="middle">${document.documentElement.lang === 'en' ? 'Di' : 'Ді'}</text></svg>`,
    // жук-Перо: перо Figma як тіло
    pen: `<svg viewBox="0 0 34 34">${legs(13, 18, 23, 7, 7, '#F2EEE4')}
      <g class="ant"><path d="M15 6 13 2M19 6l2-4" stroke="#F2EEE4" stroke-width="1.3" stroke-linecap="round"/></g>
      <path d="M17 5c5 3 7 7 6 12l-6 12-6-12c-1-5 1-9 6-12z" fill="#F2EEE4" stroke="#10291D" stroke-width="1.3"/>
      <path d="M17 13v12" stroke="#10291D" stroke-width="1.2"/><circle cx="17" cy="13" r="2" fill="#10291D"/></svg>`,
    // точка вектора: кружечок з ручками-вусиками
    point: `<svg viewBox="0 0 34 34">${legs(15, 19, 23, 6, 6, '#F2EEE4')}
      <g class="ant"><path d="M17 12 8 5M17 12l9-7" stroke="#E5007A" stroke-width="1.2"/><circle cx="8" cy="5" r="2" fill="#E5007A"/><circle cx="26" cy="5" r="2" fill="#E5007A"/></g>
      <circle cx="17" cy="19" r="7.5" fill="#E5007A" stroke="#fff" stroke-width="1.8"/><circle cx="17" cy="19" r="2.2" fill="#fff"/></svg>`,
    // мурашка з ручок рамки: три квадратики-ручки, з'єднані лінією рамки
    ant: `<svg viewBox="0 0 34 34">${legs(15, 18, 21, 5, 6, '#F2EEE4')}
      <g class="ant"><path d="M15 6 12 2M19 6l3-4" stroke="#F2EEE4" stroke-width="1.3" stroke-linecap="round"/></g>
      <path d="M17 7v21" stroke="#E5007A" stroke-width="1.4"/>
      <rect x="13.5" y="5" width="7" height="7" fill="#fff" stroke="#E5007A" stroke-width="1.6"/>
      <rect x="12.5" y="13.5" width="9" height="8" fill="#fff" stroke="#E5007A" stroke-width="1.6"/>
      <rect x="13" y="23" width="8" height="8" fill="#fff" stroke="#E5007A" stroke-width="1.6"/></svg>`,
    // гусінь із шарів: сегменти - як шари в панелі Figma
    worm: `<svg viewBox="0 0 34 34">
      ${[5, 11, 17, 23].map((y, i) => `<path class="lg ${i % 2 ? 'b' : ''}" d="M11 ${y + 3}h-4M23 ${y + 3}h4" stroke="#F2EEE4" stroke-width="1.4" stroke-linecap="round"/>`).join('')}
      <g class="ant"><path d="M15 3 13 0M19 3l2-3" stroke="#F2EEE4" stroke-width="1.3" stroke-linecap="round"/></g>
      ${[2, 8, 14, 20, 26].map((y, i) => `<rect x="${10 + (i % 2)}" y="${y}" width="${14 - 2 * (i % 2)}" height="5.4" rx="2" fill="${i ? (i % 2 ? '#62A391' : '#A6D6C6') : '#FF7AB8'}" stroke="#0E2219" stroke-width=".8"/>`).join('')}</svg>`,
    // гусінь з рядка тексту: голова - текстовий курсор, тіло - «слова»-пігулки
    text: `<svg viewBox="0 0 34 34">
      ${[13, 18, 23, 28].map((y, i) => `<path class="lg ${i % 2 ? 'b' : ''}" d="M12 ${y}h-4M22 ${y}h4" stroke="#F2EEE4" stroke-width="1.4" stroke-linecap="round"/>`).join('')}
      <g class="ant"><path d="M16 4 13 1M18 4l3-3" stroke="#F2EEE4" stroke-width="1.2" stroke-linecap="round"/></g>
      <rect class="caret" x="15.6" y="3" width="2.8" height="8" rx="1" fill="#FF7AB8"/>
      <rect x="11" y="12" width="12" height="4" rx="2" fill="#F2EEE4"/><rect x="12.5" y="17" width="9" height="4" rx="2" fill="#A6D6C6"/>
      <rect x="11.5" y="22" width="11" height="4" rx="2" fill="#F2EEE4"/><rect x="13.5" y="27" width="7" height="4" rx="2" fill="#A6D6C6"/></svg>`,
    // метелик з двох фреймів: крила - вкладені рамки з ручками, тіло - напрямна
    fly: `<svg viewBox="0 0 34 34">
      <g class="wing wl"><rect x="2.5" y="6" width="13" height="12" fill="rgba(255,122,184,.22)" stroke="#E5007A" stroke-width="1.2"/><rect x="6" y="9.5" width="6" height="5" fill="none" stroke="#F2EEE4" stroke-width="1"/>
        <rect x="4.5" y="19.5" width="11" height="8" fill="rgba(98,163,145,.3)" stroke="#E5007A" stroke-width="1.2"/>
        <rect x="1.2" y="4.7" width="2.6" height="2.6" fill="#fff" stroke="#E5007A" stroke-width=".8"/><rect x="1.2" y="16.7" width="2.6" height="2.6" fill="#fff" stroke="#E5007A" stroke-width=".8"/></g>
      <g class="wing wr"><rect x="18.5" y="6" width="13" height="12" fill="rgba(255,122,184,.22)" stroke="#E5007A" stroke-width="1.2"/><rect x="22" y="9.5" width="6" height="5" fill="none" stroke="#F2EEE4" stroke-width="1"/>
        <rect x="18.5" y="19.5" width="11" height="8" fill="rgba(98,163,145,.3)" stroke="#E5007A" stroke-width="1.2"/>
        <rect x="30.2" y="4.7" width="2.6" height="2.6" fill="#fff" stroke="#E5007A" stroke-width=".8"/><rect x="30.2" y="16.7" width="2.6" height="2.6" fill="#fff" stroke="#E5007A" stroke-width=".8"/></g>
      <path d="M17 5v24" stroke="#F2EEE4" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="2 2"/><circle cx="17" cy="5" r="2.2" fill="#F2EEE4"/>
      <g class="ant"><path d="M16 4 13 0M18 4l3-4" stroke="#F2EEE4" stroke-width="1" stroke-linecap="round"/></g></svg>`,
    // бабка: тіло - лінійка з поділками, крила - прозорі сітки (layout grid)
    drag: `<svg viewBox="0 0 34 34"><defs><pattern id="bugGrid" width="3" height="3" patternUnits="userSpaceOnUse"><path d="M3 0V3M0 3H3" stroke="#A6D6C6" stroke-width=".5"/></pattern></defs>
      <g class="wing wl"><rect x="1" y="8" width="15" height="5.5" rx="2.7" fill="url(#bugGrid)" stroke="#A6D6C6" stroke-width=".8" opacity=".9"/><rect x="2.5" y="14.5" width="13.5" height="5" rx="2.5" fill="url(#bugGrid)" stroke="#A6D6C6" stroke-width=".8" opacity=".9"/></g>
      <g class="wing wr"><rect x="18" y="8" width="15" height="5.5" rx="2.7" fill="url(#bugGrid)" stroke="#A6D6C6" stroke-width=".8" opacity=".9"/><rect x="18" y="14.5" width="13.5" height="5" rx="2.5" fill="url(#bugGrid)" stroke="#A6D6C6" stroke-width=".8" opacity=".9"/></g>
      <rect x="15.4" y="7" width="3.2" height="26" rx="1" fill="#F2EEE4"/>
      <path d="M15.4 11h1.6M15.4 14h1M15.4 17h1.6M15.4 20h1M15.4 23h1.6M15.4 26h1M15.4 29h1.6" stroke="#0E2219" stroke-width=".7"/>
      <circle cx="15" cy="5" r="2.6" fill="#E5007A"/><circle cx="19" cy="5" r="2.6" fill="#E5007A"/><circle cx="14.4" cy="4.4" r=".8" fill="#fff"/><circle cx="18.4" cy="4.4" r=".8" fill="#fff"/></svg>`,
    // равлик-піпетка: тіло - піпетка, мушля - колірне колесо в кольорах сайту
    snail: `<svg viewBox="0 0 34 34">
      <g class="ant"><path d="M15 6 13 1M19 6l2-5" stroke="#F2EEE4" stroke-width="1.3" stroke-linecap="round"/><circle cx="13" cy="1" r="1.3" fill="#F2EEE4"/><circle cx="21" cy="1" r="1.3" fill="#F2EEE4"/></g>
      <path d="M14 5h6v20l-3 6-3-6z" fill="#F2EEE4" stroke="#0E2219" stroke-width=".8"/><rect x="13" y="22" width="8" height="4" rx="1" fill="#62A391"/>
      <g transform="translate(17 17)"><path d="M0 0L0-9A9 9 0 0 1 9 0Z" fill="#FF7AB8"/><path d="M0 0L9 0A9 9 0 0 1 0 9Z" fill="#E9B23F"/><path d="M0 0L0 9A9 9 0 0 1-9 0Z" fill="#62A391"/><path d="M0 0L-9 0A9 9 0 0 1 0-9Z" fill="#A6D6C6"/>
        <circle r="9" fill="none" stroke="#fff" stroke-width="1.2"/><circle r="3" fill="#fff"/><path d="M0-6.5A6.5 6.5 0 1 1-4.6 4.6" fill="none" stroke="rgba(14,34,25,.35)" stroke-width="1"/></g></svg>`,
  };
  // поведінка: швидкість, хто літає (крила, без «тяги до країв»)
  const CFG = { lady: [1.1, 0], cursor: [1.3, 0], pen: [1.1, 0], point: [1, 0], ant: [1.4, 0], worm: [.7, 0], text: [.8, 0], fly: [1.6, 1], drag: [2.2, 1], snail: [.35, 0] };
  const mobile = innerWidth < 760;
  const all = mobile ? ['lady', 'fly', 'cursor', 'snail', 'point', 'ant', 'drag', 'worm', 'lady', 'fly'] : Object.keys(KINDS).concat(['lady', 'fly', 'ant', 'drag', 'point', 'worm', 'cursor', 'text']);
  const body = document.body;
  const box = document.createElement('div');
  box.className = 'bugs'; box.setAttribute('aria-hidden', 'true');
  body.appendChild(box);
  let W = innerWidth, VH = innerHeight, H = VH, zones = [];
  /* розміри сторінки й місця, де жучок не має перехоплювати натиск (форма, макет, меню проєктів) */
  const measure = () => {
    W = body.clientWidth; VH = innerHeight; H = body.offsetHeight;
    box.style.height = H + 'px';
    zones = [...document.querySelectorAll('.ab-form, .ab-contacts, .g-win, .hero__actions')].map((z) => { const r = z.getBoundingClientRect(); return [r.left - 24, r.top + scrollY - 24, r.right + 24, r.bottom + scrollY + 24]; });
  };
  const inZone = (x, y) => zones.some((z) => x > z[0] && x < z[2] && y > z[1] && y < z[3]);

  let mx = -9999, my = -9999;   // курсор у вікні
  addEventListener('pointermove', (e) => { mx = e.clientX; my = e.clientY; }, { passive: true });
  addEventListener('pointerup', (e) => { if (e.pointerType !== 'mouse') { mx = my = -9999; } }, { passive: true });

  const bugs = all.map((k, n) => {
    const el = document.createElement('div');
    el.className = 'bug bug--' + k; el.title = document.documentElement.lang === 'en' ? 'Tool bug' : 'Жучок-інструмент';
    el.innerHTML = KINDS[k] + '<span class="bug-sel"><b></b><b></b><b></b><b></b></span>';
    el.style.display = 'none';
    box.appendChild(el);
    const b = { el, k, n, x: 0, y: 0, a: Math.random() * 6.28, sp: 0, target: CFG[k][0] * (.85 + Math.random() * .3), flyer: !!CFG[k][1], rest: 0, turn: 0, tx: 0, ty: 0, left: 0, on: false, vis: false };
    el.addEventListener('click', () => {
      el.classList.add('is-picked'); b.rest = 0; b.target = 3.2;
      setTimeout(() => { el.classList.remove('is-picked'); b.target = CFG[k][0]; }, 900);
    });
    return b;
  });

  /* наступна ціль: 7 випадкових точок у межах ~півтора екрана вгору-вниз і на всю ширину - беремо ту, що найдалі від інших */
  const pick = (b) => {
    let best = null, bd = -1;
    for (let i = 0; i < 7; i++) {
      const x = 30 + Math.random() * (W - 60);
      const y = Math.max(90, Math.min(H - 60, b.y + (Math.random() - .5) * VH * 2.2));
      if (inZone(x, y)) continue;
      let d = Math.min(Math.hypot(x - b.x, y - b.y) * .8, 600);
      for (const o of bugs) if (o !== b && o.on) d = Math.min(d, Math.hypot(x - o.x, y - o.y), Math.hypot(x - o.tx, y - o.ty));
      if (d > bd) { bd = d; best = [x, y]; }
    }
    if (best) { b.tx = best[0]; b.ty = best[1]; }
    b.left = 420 + Math.random() * 300;   // не дійшов за ~10 с - обере іншу точку
  };

  const show = (b) => { b.on = true; pick(b); };
  const start = () => {
    measure();
    const n = bugs.length;
    /* порядок перемішано, щоб однакові не були поруч */
    bugs.map((b) => [Math.random(), b]).sort((p, q) => p[0] - q[0]).forEach(([, b], i) => {
      const y0 = H * (i + .25 + Math.random() * .5) / n;   // рівномірно по всій висоті сайту
      b.y = y0;
      if (y0 < VH * 1.05) {
        /* перший екран: виходять з країв через 6 с (якщо людина ще тут) */
        const side = i % 2;
        setTimeout(() => {
          b.x = side ? W + 20 : -20; b.y = 140 + Math.random() * (VH - 240); b.a = side ? Math.PI : 0; show(b);
        }, 6000 + i * 700);
      } else {
        b.x = 40 + Math.random() * (W - 80); show(b);
      }
    });
  };
  /* не чекаємо картинок і відео: якщо людина гортає одразу, жучки вже на місці */
  setTimeout(start, 400);
  addEventListener('resize', measure);
  setInterval(measure, 3000);

  const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));
  let last = performance.now(), hold = false;
  const tick = (now) => {
    const dt = Math.min(48, now - last) / 16.67; last = now;
    if (!hold) {
      const sy = scrollY, top = sy - 140, bot = sy + VH + 140;
      const pmx = mx, pmy = my + sy;
      for (const b of bugs) {
        if (!b.on) continue;
        if (b.rest > 0) { b.rest -= dt; b.sp *= .85; }
        else if (Math.random() < (b.flyer ? .0008 : .0015) * dt) b.rest = 25 + Math.random() * 55;   // зупиняються нечасто й ненадовго
        b.left -= dt;
        const gx = b.tx - b.x, gy = b.ty - b.y;
        if (gx * gx + gy * gy < 3600 || b.left < 0) pick(b);
        /* м'який поворот до цілі + легке петляння */
        b.turn += (Math.random() - .5) * (b.flyer ? .08 : .04) * dt; b.turn *= .9;
        b.a += b.turn * dt + wrap(Math.atan2(gy, gx) - b.a) * (b.flyer ? .03 : .022) * dt;
        let tgt = b.rest > 0 ? 0 : b.target;
        const vis = b.y > top && b.y < bot;
        if (vis) {
          /* не збиватись докупи */
          for (const o of bugs) if (o !== b && o.on) {
            const ox = b.x - o.x, oy = b.y - o.y, q = ox * ox + oy * oy;
            if (q < 16900 && q > 1) b.a += wrap(Math.atan2(oy, ox) - b.a) * .05 * dt;
          }
          const dx = b.x + 21 - pmx, dy = b.y + 21 - pmy;
          if (dx * dx + dy * dy < 12100) { b.a += wrap(Math.atan2(dy, dx) - b.a) * .35 * dt; tgt = 2.8; b.rest = 0; }
        }
        b.sp += (tgt - b.sp) * .08 * dt;
        b.x += Math.cos(b.a) * b.sp * dt; b.y += Math.sin(b.a) * b.sp * dt;
        b.x = Math.max(-50, Math.min(W + 20, b.x)); b.y = Math.max(60, Math.min(H - 50, b.y));
        /* малюємо лише тих, кого видно */
        if (vis !== b.vis) {
          b.vis = vis; b.el.style.display = vis ? '' : 'none';
          if (vis && !b.seen) { b.seen = 1; b.el.animate([{ opacity: 0, scale: .4 }, { opacity: 1, scale: 1 }], { duration: 500, easing: 'ease-out' }); }
        }
        if (!vis) continue;
        const z = inZone(b.x + 21, b.y + 21);
        if (z !== b.z) { b.z = z; b.el.style.pointerEvents = z ? 'none' : ''; }
        const st = b.sp < .15;
        if (st !== b.st) { b.st = st; b.el.classList.toggle('is-still', st); }
        // метелик тримається «спиною догори» й легко погойдується, решта повертаються за напрямком
        const rot = b.k === 'fly' ? Math.sin(now / 400) * 12 + Math.cos(b.a) * 10 : b.a * 180 / Math.PI + 90;
        b.el.style.transform = `translate(${b.x.toFixed(1)}px, ${b.y.toFixed(1)}px) rotate(${rot.toFixed(1)}deg)`;
      }
    }
    requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
  new MutationObserver(() => { hold = document.documentElement.classList.contains('cs-open'); box.style.display = hold ? 'none' : ''; })
    .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
})();

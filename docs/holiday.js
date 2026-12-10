// New Year decorations: blinking garland, falling snow, festive banner,
// Santa hat on the logo and holly on the product cards.
// Loaded only in the holiday season (see CONFIG.HOLIDAY in config.js).

// In December: "happy upcoming holidays"; from 1 January: "Happy New Year"
const TEXT = {
  en: { title: 'Happy Holidays!', titleNY: 'Happy New Year!', text: 'Syrniki and pelmeni for your holiday table' },
  ru: { title: 'С наступающими праздниками!', titleNY: 'С Новым годом!', text: 'Сырники и пельмени к праздничному столу' },
  th: { title: 'สุขสันต์เทศกาลวันหยุด!', titleNY: 'สวัสดีปีใหม่!', text: 'ซีร์นิกิและเปลเมนีสำหรับโต๊ะฉลองปีใหม่' },
};
const BULB_COLORS = ['#ff4b4b', '#ffd23f', '#35d07f', '#4db8ff', '#ff7ad9'];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

export function startHoliday() {
  const css = document.createElement('link');
  css.rel = 'stylesheet';
  css.href = 'holiday.css';
  document.head.appendChild(css);
  document.documentElement.classList.add('xmas');
  addGarland();
  addBanner();
  if (!reduce) startSnow();
}

// ---------- garland under the header ----------
function addGarland() {
  const top = document.querySelector('.top');
  if (!top) return;
  const g = document.createElement('div');
  g.className = 'garland';
  g.setAttribute('aria-hidden', 'true');
  top.appendChild(g);

  const draw = () => {
    const W = top.clientWidth;
    const span = W < 500 ? 78 : 104;            // width of one sag of the wire
    const n = Math.max(3, Math.round(W / span));
    const L = W / n, sag = 9, y0 = 3;
    let path = `M0 ${y0}`;
    let bulbs = '', k = 0;
    for (let i = 0; i < n; i++) {
      const x0 = i * L;
      path += ` Q${x0 + L / 2} ${y0 + 2 * sag} ${x0 + L} ${y0}`;
      for (const t of [0.2, 0.5, 0.8]) {        // quadratic curve: y = y0 + 4·sag·t(1-t)
        const x = x0 + t * L, y = y0 + 4 * sag * t * (1 - t);
        const c = BULB_COLORS[k % BULB_COLORS.length];
        const tilt = (t - 0.5) * -40;
        bulbs += `<i style="left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;--c:${c};--d:${(k % 4) * 0.38}s;--r:${tilt}deg"></i>`;
        k++;
      }
    }
    g.innerHTML = `<svg width="${W}" height="${y0 + 2 * sag + 2}" viewBox="0 0 ${W} ${y0 + 2 * sag + 2}"><path d="${path}" fill="none" stroke="#3d5a3a" stroke-width="1.6"/></svg>${bulbs}`;
  };
  draw();
  let rt;
  addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(draw, 150); });
}

// ---------- festive banner at the top of the page ----------
function addBanner() {
  const main = document.querySelector('main');
  if (!main) return;
  const b = document.createElement('section');
  b.className = 'xm-banner';
  const baubles = [
    { x: 58, len: 22, c: '#e8564f', s: 18, d: 0 },
    { x: 70, len: 40, c: '#f5c542', s: 15, d: 0.6 },
    { x: 81, len: 16, c: '#4db8ff', s: 14, d: 1.1 },
    { x: 91, len: 30, c: '#e8564f', s: 16, d: 0.3 },
  ].map((o) => `<span class="xm-bauble" style="left:${o.x}%;--len:${o.len}px;--c:${o.c};--s:${o.s}px;animation-delay:-${o.d}s"><i></i></span>`).join('');
  const stars = [[8, 18], [33, 12], [46, 30], [64, 62], [86, 70], [24, 70], [52, 8]]
    .map(([x, y], i) => `<b class="xm-star" style="left:${x}%;top:${y}%;animation-delay:-${i * 0.45}s"></b>`).join('');
  b.innerHTML = `
    ${stars}
    ${baubles}
    <div class="xm-text"><h2></h2><p></p></div>
    <div class="xm-scene" aria-hidden="true">
      ${tree('xm-tree t1')}${tree('xm-tree t2')}
      <span class="xm-santa">🎅</span>
      <span class="xm-gift">🎁</span>
    </div>
    <svg class="xm-snow" viewBox="0 0 400 40" preserveAspectRatio="none" aria-hidden="true"><path d="M0 22 C60 6 110 30 170 18 S290 4 340 20 S390 22 400 16 V40 H0Z" fill="#fff"/></svg>`;
  main.insertBefore(b, main.firstElementChild);

  const setText = () => {
    const lang = document.documentElement.lang;
    const t = TEXT[lang] || TEXT.en;
    b.querySelector('h2').textContent = new Date().getMonth() === 0 ? t.titleNY : t.title;
    b.querySelector('p').textContent = t.text;
  };
  setText();
  new MutationObserver(setText).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
}

function tree(cls) {
  const lights = [[30, 30, '#ffd23f'], [22, 48, '#ff4b4b'], [40, 52, '#4db8ff'], [16, 68, '#ffd23f'], [33, 72, '#ff7ad9'], [46, 70, '#ff4b4b'], [26, 60, '#35d07f']]
    .map(([x, y, c], i) => `<circle class="xm-light" cx="${x}" cy="${y}" r="2.6" fill="${c}" style="animation-delay:-${i * 0.3}s"/>`).join('');
  return `<svg class="${cls}" viewBox="0 0 60 92">
    <rect x="26" y="78" width="8" height="12" rx="1.5" fill="#7a4a32"/>
    <path d="M30 8 L50 40 H40 L56 62 H44 L60 82 H0 L16 62 H4 L20 40 H10Z" fill="#2f8a57"/>
    <path d="M30 8 L50 40 H40 L56 62 H44 L60 82 H30Z" fill="#257347"/>
    <path d="M12 82 Q30 74 48 82" stroke="#fff" stroke-width="2" fill="none" opacity=".7"/>
    ${lights}
    <path class="xm-top" d="M30 1 l2.4 5 5.4.6-4 3.7 1.1 5.4L30 13l-4.9 2.7 1.1-5.4-4-3.7 5.4-.6Z" fill="#ffd23f"/>
  </svg>`;
}

// ---------- light snowfall ----------
function startSnow() {
  const cv = document.createElement('canvas');
  cv.className = 'xm-snowfall';
  cv.setAttribute('aria-hidden', 'true');
  document.body.appendChild(cv);
  const ctx = cv.getContext('2d');
  let W, H, dpr, flakes = [];
  const make = (y) => ({
    x: Math.random() * W, y: y ?? Math.random() * H,
    r: 1.2 + Math.random() * 2.4, vy: 14 + Math.random() * 26,
    sway: Math.random() * Math.PI * 2, a: 0.35 + Math.random() * 0.4,
  });
  const resize = () => {
    dpr = Math.min(2, devicePixelRatio || 1);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const want = Math.round(Math.min(70, (W * H) / 14000));
    while (flakes.length < want) flakes.push(make());
    flakes.length = want;
  };
  resize();
  addEventListener('resize', resize);
  let last = performance.now();
  const frame = (now) => {
    const dt = Math.min(0.05, (now - last) / 1000); last = now;
    ctx.clearRect(0, 0, W, H);
    for (const f of flakes) {
      f.y += f.vy * dt; f.sway += dt * 1.2;
      f.x += Math.sin(f.sway) * 12 * dt;
      if (f.y > H + 5) Object.assign(f, make(-5));
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(150,185,225,${f.a})`;
      ctx.fill();
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
}

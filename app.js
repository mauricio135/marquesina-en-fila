(function () {
  const M = window.Marquesina, $ = id => document.getElementById(id);
  const COLORS = { ambar: '#ffb020', rojo: '#ff4438', verde: '#3dff7c', celeste: '#5cc8ff', rosa: '#ff6ad5', blanco: '#ffffff' };
  const SPEEDS = { lenta: 12, media: 20, rapida: 32 };
  const cfg = { t: window.IDIOMAS.en.sample, n: 4, v: 'media', c: 'ambar' };
  let offset = 0, nudge = 0, place = null, playing = false, cols = [], lock = null, last = '';
  const L = window.IDIOMAS;
  let lang = 'en', reloj = 'syncing', owner = false;
  try { if (Object.hasOwn(L, localStorage.getItem('lang'))) lang = localStorage.getItem('lang'); } catch (e) { /* sin almacenamiento */ }
  const T = k => L[lang][k];
  function translate() {
    document.documentElement.lang = lang; document.title = T('pageTitle'); $('idioma').value = lang;
    document.querySelector('meta[name=description]').content = T('pageDesc');
    document.querySelectorAll('[data-t]').forEach(e => { e.textContent = T(e.dataset.t); });
    document.querySelectorAll('[data-a]').forEach(e => e.setAttribute('aria-label', T(e.dataset.a)));
    document.querySelectorAll('[data-es]').forEach(e => { e.dataset.en ||= e.getAttribute('href'); e.href = e.dataset[lang]; });
    $('reloj').textContent = T(reloj);
    $('sala-titulo').textContent = T(owner ? 'inviteTitle' : 'joinTitle');
    [...$('lugares').children].forEach((b, i) => b.setAttribute('aria-label', T('spot')(i + 1)));
  }
  const now = () => Date.now() + offset + nudge;

  function readHash() {
    const p = new URLSearchParams(location.hash.slice(1));
    if (Object.hasOwn(L, p.get('l'))) lang = p.get('l');
    const t = M.clean((p.get('t') || '').slice(0, 80));
    if (!t) return false;
    cfg.t = t;
    cfg.n = Math.min(20, Math.max(2, parseInt(p.get('n'), 10) || 4));
    cfg.v = Object.hasOwn(SPEEDS, p.get('v')) ? p.get('v') : 'media';
    cfg.c = Object.hasOwn(COLORS, p.get('c')) ? p.get('c') : 'ambar';
    return !p.has('edit'); // #edit abre el editor ya cargado (página de ideas)
  }
  const link = () => location.href.split('#')[0].split('?')[0] + '#' + new URLSearchParams({ t: M.clean(cfg.t), n: cfg.n, v: cfg.v, c: cfg.c, l: lang });

  function show(id) {
    for (const s of ['crear', 'sala', 'pantalla']) $(s).hidden = s !== id;
    document.body.classList.toggle('en-pantalla', id === 'pantalla');
    scrollTo(0, 0);
  }

  /* ---------- dibujo ---------- */
  function draw(ctx, x0, y0, w, h, idx, n, s) {
    const d = w / M.COLS, rows = Math.ceil(h / d / 2) * 2 + 1, top = Math.floor((rows - M.ROWS) / 2), y1 = y0 + (h - rows * d) / 2;
    const on = new Path2D(), off = new Path2D(), r = d * .4;
    for (let x = 0; x < M.COLS; x++) {
      const mask = M.lit(cols, idx, x, s, n), cx = x0 + (x + .5) * d;
      for (let y = 0; y < rows; y++) {
        const k = y - top, p = k >= 0 && k < M.ROWS && mask >> k & 1 ? on : off, cy = y1 + (y + .5) * d;
        p.moveTo(cx + r, cy); p.arc(cx, cy, r, 0, 7);
      }
    }
    ctx.fillStyle = '#1b1922'; ctx.fill(off);
    ctx.fillStyle = COLORS[cfg.c]; ctx.fill(on);
  }
  function fit(cv) {
    const k = Math.min(devicePixelRatio || 1, 2), w = Math.round(cv.clientWidth * k), h = Math.round(cv.clientHeight * k);
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; last = ''; }
    return [w, h];
  }
  function drawPreview() {
    const cv = $('vista'), [W, H] = fit(cv), n = Math.min(cfg.n, 5), s = M.step(now(), n, cols.length, SPEEDS[cfg.v]);
    const key = ['p', s, n, cfg.c, cfg.t].join(); if (key === last) return; last = key;
    const ctx = cv.getContext('2d'), gap = W * .008, w = Math.min((W - gap * (n - 1)) / n, H * 2.05), h = w / 2.05;
    const left = (W - w * n - gap * (n - 1)) / 2, y = (H - h) / 2, b = Math.max(2, w * .018);
    ctx.clearRect(0, 0, W, H);
    for (let i = 0; i < n; i++) {
      const x = left + i * (w + gap);
      ctx.save(); ctx.fillStyle = '#4b465c'; ctx.beginPath(); ctx.roundRect(x, y, w, h, w * .06); ctx.fill();
      ctx.beginPath(); ctx.roundRect(x + b, y + b, w - 2 * b, h - 2 * b, w * .045); ctx.clip();
      ctx.fillStyle = '#08070b'; ctx.fillRect(x, y, w, h);
      draw(ctx, x + b, y + b, w - 2 * b, h - 2 * b, i, n, s); ctx.restore();
    }
  }
  function drawScreen() {
    const cv = $('led'), [W, H] = fit(cv), s = M.step(now(), cfg.n, cols.length, SPEEDS[cfg.v]);
    const key = 's' + s; if (key === last) return; last = key;
    const ctx = cv.getContext('2d');
    ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H);
    // En vertical se dibuja acostado: funciona aunque el giro automático esté bloqueado.
    if (H > W) { ctx.translate(W, 0); ctx.rotate(Math.PI / 2); draw(ctx, 0, 0, H, W, place, cfg.n, s); }
    else draw(ctx, 0, 0, W, H, place, cfg.n, s);
  }
  (function loop() {
    if (playing) drawScreen(); else if (!$('crear').hidden) drawPreview();
    requestAnimationFrame(loop);
  })();

  /* ---------- hora común ---------- */
  async function syncClock() {
    const samples = [];
    try {
      for (let i = 0; i < 10; i++) {
        const sent = Date.now(), r = await fetch(location.pathname + '?hora=' + sent + i, { method: 'HEAD', cache: 'no-store' });
        const recv = Date.now(), date = Date.parse(r.headers.get('date'));
        if (date) samples.push({ sent, recv, date });
        await new Promise(f => setTimeout(f, 230));
      }
    } catch (e) { /* sin red: queda el reloj del celular */ }
    const c = samples.length >= 5 ? M.clockOffset(samples) : null;
    if (c && c.error < 400) { offset = c.offset; reloj = 'synced'; }
    else reloj = 'local';
    $('reloj').textContent = T(reloj);
  }

  /* ---------- crear ---------- */
  function update() {
    cols = M.columns(cfg.t); last = '';
    $('num').textContent = cfg.n;
    $('menos').disabled = cfg.n <= 2; $('mas').disabled = cfg.n >= 20;
    const ok = M.clean(cfg.t).length > 0; $('listo').disabled = !ok;
    const raw = [...cfg.t.replace(/\uFE0F/g, '')].filter(c => c.trim() && !M.clean(c));
    $('aviso').textContent = raw.length ? T('unsupported') + [...new Set(raw)].join(' ') : '';
  }
  $('texto').addEventListener('input', e => { cfg.t = e.target.value; update(); });
  $('menos').onclick = () => { cfg.n--; update(); };
  $('mas').onclick = () => { cfg.n++; update(); };
  for (const [name, key] of [['vel', 'v'], ['color', 'c']])
    document.querySelectorAll(`[name=${name}]`).forEach(r => r.addEventListener('change', () => { cfg[key] = r.value; update(); }));
  $('form').addEventListener('submit', e => {
    e.preventDefault(); if (!M.clean(cfg.t)) return;
    history.pushState(null, '', link()); openRoom(true);
  });

  /* ---------- sala ---------- */
  function drawQr() {
    const q = qrcode(0, 'M'); q.addData(link()); q.make();
    $('qr').innerHTML = q.createSvgTag({ cellSize: 4, margin: 16, scalable: true });
  }
  function openRoom(own) {
    owner = own; playing = false; update();
    $('sala-texto').textContent = M.clean(cfg.t);
    $('invitar').open = owner;
    drawQr();
    const box = $('lugares'); box.textContent = '';
    for (let i = 0; i < cfg.n; i++) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = i + 1; 
      b.onclick = () => play(i); box.append(b);
    }
    translate(); show('sala');
  }
  $('compartir').onclick = async () => {
    const b = $('compartir');
    try {
      if (navigator.share) return await navigator.share({ title: 'Phone Marquee', text: T('shareText'), url: link() });
      await navigator.clipboard.writeText(link()); b.textContent = T('copied');
    } catch (e) { if (e.name !== 'AbortError') { $('link').hidden = false; $('link').value = link(); $('link').select(); } return; }
    setTimeout(() => { b.textContent = T('share'); }, 2000);
  };
  $('editar').onclick = () => { history.pushState(null, '', location.pathname); openForm(); };

  /* ---------- pantalla ---------- */
  async function wake() { try { lock = await navigator.wakeLock.request('screen'); } catch (e) { /* no disponible */ } }
  function play(i) {
    place = i; playing = true; last = ''; $('panel').hidden = true; $('lugar').textContent = T('spotOf')(i + 1, cfg.n);
    show('pantalla'); wake();
    const p = document.documentElement.requestFullscreen; if (p) p.call(document.documentElement).catch(() => {});
  }
  function stop() {
    playing = false; if (lock) { lock.release(); lock = null; }
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    show('sala');
  }
  $('led').onclick = () => { $('panel').hidden = !$('panel').hidden; };
  $('salir').onclick = stop;
  const tune = d => { nudge += d; last = ''; $('ajuste').textContent = (nudge > 0 ? '+' : '') + nudge + ' ms'; };
  $('atrasar').onclick = () => tune(-50); $('adelantar').onclick = () => tune(50);
  document.addEventListener('visibilitychange', () => { if (!document.hidden && playing) wake(); });

  function openForm() {
    playing = false; $('texto').value = cfg.t; translate(); update();
    document.querySelector(`[name=vel][value=${cfg.v}]`).checked = true;
    document.querySelector(`[name=color][value=${cfg.c}]`).checked = true;
    show('crear');
  }
  $('idioma').addEventListener('change', e => {
    const old = T('sample'); lang = e.target.value;
    try { localStorage.setItem('lang', lang); } catch (err) { /* sin almacenamiento */ }
    if (!$('crear').hidden && cfg.t === old) { cfg.t = T('sample'); $('texto').value = cfg.t; }
    if (!$('sala').hidden) { history.replaceState(null, '', link()); drawQr(); $('link').value = link(); }
    translate(); update();
  });
  function route() { if (playing) stop(); if (readHash()) openRoom(false); else openForm(); }
  addEventListener('popstate', route);
  if (!new URLSearchParams(location.hash.slice(1)).get('t')) { readHash(); cfg.t = T('sample'); }
  route(); syncClock();
})();

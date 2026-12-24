// Anuncios de Google AdSense. Con CLIENT vacío no se carga nada ni se guardan cookies.
// Al activarlos: completar CLIENT ('ca-pub-…') y SLOTS, y crear /ads.txt con la línea que da AdSense.
(function () {
  const CLIENT = '';
  const SLOTS = { home: '', article: '' };
  if (!CLIENT) return;
  const s = document.createElement('script');
  s.async = true; s.crossOrigin = 'anonymous';
  s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=' + CLIENT;
  document.head.append(s);
  // Cada bloque se pide recién cuando se ve: en la sala y en la marquesina están ocultos.
  const seen = new IntersectionObserver(list => list.forEach(e => {
    if (!e.isIntersecting) return;
    seen.unobserve(e.target);
    const box = e.target, label = document.createElement('small'), ins = document.createElement('ins');
    label.textContent = document.documentElement.lang === 'es' ? 'Publicidad' : 'Advertisement';
    ins.className = 'adsbygoogle'; ins.style.display = 'block';
    Object.assign(ins.dataset, { adClient: CLIENT, adSlot: SLOTS[box.dataset.slot], adFormat: 'auto', fullWidthResponsive: 'true' });
    box.append(label, ins);
    (window.adsbygoogle = window.adsbygoogle || []).push({});
  }), { rootMargin: '200px' });
  document.querySelectorAll('.ad').forEach(b => { if (SLOTS[b.dataset.slot]) seen.observe(b); });
})();

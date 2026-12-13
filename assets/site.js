{
  const root = document.documentElement;
  // language: saved choice, else the browser's, else English
  const setLang = (l) => {
    root.dataset.lang = l; root.lang = l;
    try { localStorage.setItem('gc-lang', l); } catch (e) {}
    document.querySelectorAll('[data-ph-en]').forEach(el => { el.placeholder = el.dataset['ph' + (l === 'te' ? 'Te' : 'En')]; });
  };
  let saved = null;
  try { saved = localStorage.getItem('gc-lang'); } catch (e) {}
  setLang(saved || root.dataset.default || ((navigator.language || '').toLowerCase().startsWith('te') ? 'te' : 'en'));
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => setLang(b.dataset.l)));

  // mobile menu
  const menu = document.querySelector('.menu'), nav = document.querySelector('.nav');
  if (menu && nav) menu.addEventListener('click', () => { const o = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', o); });

  // gentle reveal while scrolling
  const rise = document.querySelectorAll('.rise');
  if ('IntersectionObserver' in window) {
    const seen = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); seen.unobserve(e.target); } }), { threshold: .12 });
    rise.forEach(el => seen.observe(el));
  } else rise.forEach(el => el.classList.add('in'));

  // pricing: monthly / yearly
  document.querySelectorAll('.toggle button').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('.toggle button').forEach(x => x.classList.toggle('on', x === b));
    const y = b.dataset.p === 'y';
    document.querySelectorAll('[data-m]').forEach(el => { el.innerHTML = y ? el.dataset.y : el.dataset.m; });
  }));

  // guide: current chapter + search
  const toc = document.querySelectorAll('.toc a');
  if (toc.length) {
    const chaps = [...document.querySelectorAll('.chap')];
    const spy = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) toc.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
    }), { rootMargin: '-30% 0px -60% 0px' });
    chaps.forEach(c => spy.observe(c));
    const q = document.querySelector('.toc input'), none = document.querySelector('.empty');
    q.addEventListener('input', () => {
      const t = q.value.trim().toLowerCase(); let shown = 0;
      chaps.forEach(c => {
        const hit = !t || c.textContent.toLowerCase().includes(t);
        c.style.display = hit ? '' : 'none'; if (hit) shown++;
        const a = document.querySelector('.toc a[href="#' + c.id + '"]'); if (a) a.parentElement.style.display = hit ? '' : 'none';
      });
      none.style.display = shown ? 'none' : 'block';
    });
  }

  // tables that stack on phones: label each cell with its column
  document.querySelectorAll('table.stack').forEach(t => {
    const head = [...t.rows[0].cells].map(c => c.textContent.trim());
    [...t.tBodies[0].rows].forEach(r => [...r.cells].forEach((c, i) => { c.dataset.l = head[i] || ''; }));
  });

  // download page: the newest version, read from /app/version.json
  const v = document.getElementById('ver');
  if (v) fetch('app/version.json', { cache: 'no-store' }).then(r => r.ok ? r.json() : null)
    .then(j => { if (j && j.versionName) v.textContent = 'v' + j.versionName; }).catch(() => {});

  const yr = document.getElementById('yr'); if (yr) yr.textContent = new Date().getFullYear();
}

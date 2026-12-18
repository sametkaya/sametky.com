// sametky.com — menü, kaydırma ve aktif bölüm takibi
(function () {
  const nav = document.getElementById('mainNav');
  const toggle = document.getElementById('navToggle');
  const links = Array.from(nav.querySelectorAll('a[href^="#"]'));
  const sections = links.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);

  // Mobil menü aç/kapa
  function setOpen(open) {
    nav.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Menüyü kapat' : 'Menüyü aç');
  }
  toggle.addEventListener('click', () => setOpen(!nav.classList.contains('open')));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });

  // Sayfa içi bağlantılar: sadece ilgili bölüme kaydır, adres çubuğunu güncelle
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const id = a.getAttribute('href');
      if (id.length < 2) return;
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
      history.replaceState(null, '', id === '#anasayfa' ? location.pathname : id);
      setOpen(false);
    });
  });

  // Görünen bölüme göre menüdeki aktif öğeyi işaretle
  function setActive(id) {
    links.forEach(a => {
      const on = a.getAttribute('href') === '#' + id;
      a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) setActive(en.target.id); });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach(s => io.observe(s));

  // Unvan yazma efekti
  const typed = document.getElementById('typed');
  const roles = ['Bilgisayar Mühendisi', 'Dr. Öğretim Üyesi', 'Adli Bilişim Uzmanı', 'Yapay Zekâ Araştırmacısı'];
  if (typed && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    let r = 0, i = roles[0].length, del = true;
    (function tick() {
      const word = roles[r];
      typed.textContent = word.slice(0, i);
      if (del) { i--; if (i < 0) { del = false; r = (r + 1) % roles.length; i = 0; } }
      else { i++; if (i > roles[r].length) { del = true; setTimeout(tick, 1600); return; } }
      setTimeout(tick, del ? 45 : 90);
    })();
  }

  // Yıl
  const y = new Date().getFullYear();
  ['year', 'year2'].forEach(id => { const el = document.getElementById(id); if (el) el.textContent = y; });
})();

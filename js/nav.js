/* navegação: menu mobile + revelar ao rolar */
(function () {
  var burger = document.getElementById('burgerBtn');
  var menu = document.getElementById('mobileMenu');
  var closeBtn = document.getElementById('closeMenu');

  function open() {
    menu.classList.add('open');
    document.body.classList.add('no-scroll');
    burger && burger.setAttribute('aria-expanded', 'true');
  }
  function close() {
    menu.classList.remove('open');
    document.body.classList.remove('no-scroll');
    burger && burger.setAttribute('aria-expanded', 'false');
  }

  if (burger && menu) burger.addEventListener('click', open);
  if (closeBtn && menu) closeBtn.addEventListener('click', close);
  if (menu) {
    menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', close); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('open')) close();
    });
  }
})();

/* revelar blocos conforme o scroll (leve, sem biblioteca) */
(function () {
  var els = document.querySelectorAll('.reveal');
  if (!els.length) return;
  if (!('IntersectionObserver' in window) ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  els.forEach(function (e, i) {
    e.style.transitionDelay = (Math.min(i, 5) * 60) + 'ms';
    io.observe(e);
  });
})();

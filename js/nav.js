/* ============================================================
   Navegação e movimento
   - menu do celular
   - o menu fixo assume a cor do capítulo que está embaixo dele
   - entradas das seções (.rise e .reveal) uma vez, ao aparecer
   - a foto inteira (.band[data-drift]) se move devagar com o scroll
   Tudo respeita "reduzir movimento": sem script ou com movimento
   reduzido, o conteúdo aparece pronto.
   ============================================================ */
(function () {
  var burger = document.getElementById('burgerBtn');
  var menu = document.getElementById('mobileMenu');
  var closeBtn = document.getElementById('closeMenu');

  function open() {
    menu.classList.add('open');
    document.body.classList.add('no-scroll');
    burger && burger.setAttribute('aria-expanded', 'true');
    closeBtn && closeBtn.focus();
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

/* menu fixo com a cor do capítulo */
(function () {
  var nav = document.getElementById('siteNav');
  if (!nav) return;
  var chapters = Array.prototype.slice.call(document.querySelectorAll('main [data-chapter], .site-footer[data-chapter], .page-head'));
  if (!chapters.length) return;
  var ticking = false;
  function update() {
    ticking = false;
    var y = nav.offsetHeight / 2;
    var ink = 'dark';
    for (var i = 0; i < chapters.length; i++) {
      var r = chapters[i].getBoundingClientRect();
      if (r.top <= y && r.bottom > y) {
        ink = chapters[i].classList.contains('page-head') ? 'blue' : chapters[i].getAttribute('data-chapter');
        break;
      }
    }
    if (nav.getAttribute('data-ink') !== ink) nav.setAttribute('data-ink', ink);
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();
})();

/* entradas: cada parte da seção sobe uma vez, em sequência (--i) */
(function () {
  var els = document.querySelectorAll('.rise, .reveal');
  if (!els.length) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduce) {
    els.forEach(function (e) { e.classList.add('in'); });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });
  els.forEach(function (e) { io.observe(e); });
  /* garantia: nada fica escondido se o observador falhar */
  setTimeout(function () {
    els.forEach(function (e) {
      if (e.getBoundingClientRect().top < window.innerHeight) e.classList.add('in');
    });
  }, 2500);
})();

/* a foto inteira se move devagar conforme o scroll */
(function () {
  var bands = document.querySelectorAll('[data-drift] img');
  if (!bands.length) return;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var ticking = false;
  function update() {
    ticking = false;
    var vh = window.innerHeight;
    bands.forEach(function (img) {
      var r = img.parentNode.getBoundingClientRect();
      if (r.bottom < 0 || r.top > vh) return;
      var p = (vh - r.top) / (vh + r.height);           /* 0 → 1 enquanto passa pela tela */
      var s = 1.16 - p * 0.12;
      var y = (p - 0.5) * -6;
      img.style.transform = 'translateY(' + y.toFixed(2) + '%) scale(' + s.toFixed(3) + ')';
    });
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();

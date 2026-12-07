/* ============================================================
   Calculadora de marchas do ZF8HP
   ------------------------------------------------------------
   Velocidade em cada marcha = rotação / (relação × diferencial)
                               × circunferência do pneu.
   Rotação após a troca     = rotação × (próxima relação / atual).
   Relações de referência por geração (confirme pela etiqueta
   do câmbio: há variações por aplicação).
   Textos: chaves calc.* em content/pt.js e en.js.
   ============================================================ */
(function () {
  var root = document.querySelector('[data-calc]');
  if (!root) return;

  var RATIOS = {
    "1": [4.714, 3.143, 2.106, 1.667, 1.285, 1.000, 0.839, 0.667],
    "2": [5.000, 3.200, 2.143, 1.720, 1.314, 1.000, 0.822, 0.640]
  };
  var $ = function (id) { return document.getElementById(id); };
  var gen = $('cGen'), rpm = $('cRpm'), rpmOut = $('cRpmOut'), w = $('cW'), a = $('cA'), r = $('cR'), d = $('cD');
  var body = $('cBody'), sum = $('cSum'), wa = $('cWa');

  function num(el, fallback, min, max) {
    var v = parseFloat(String(el.value).replace(',', '.'));
    if (!isFinite(v)) return fallback;
    return Math.min(max, Math.max(min, v));
  }
  function locale() { return window.LANG === 'en' ? 'en-US' : 'pt-BR'; }
  function fmt(n, dec) {
    return n.toLocaleString(locale(), { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 });
  }
  function ord(i) { return window.LANG === 'en' ? ['1st','2nd','3rd','4th','5th','6th','7th','8th'][i] : (i + 1) + 'ª'; }
  function t(k, f) { return window.t ? window.t(k, f) : f; }

  function calc() {
    var g = RATIOS[gen.value] || RATIOS["1"];
    var R = num(rpm, 7000, 1000, 12000);
    var W = num(w, 275, 125, 405), A = num(a, 35, 20, 90), Rim = num(r, 19, 12, 24), D = num(d, 3.15, 1.5, 6);
    var diameter = Rim * 25.4 + 2 * W * A / 100;          /* mm */
    var circ = Math.PI * diameter / 1000;                 /* m */
    var unit = window.LANG === 'en' ? 'mph' : 'km/h';
    var k = window.LANG === 'en' ? 0.621371 : 1;
    var speeds = g.map(function (ratio) { return R / (ratio * D) * circ * 60 / 1000 * k; });
    var max = speeds[speeds.length - 1];

    rpmOut.textContent = fmt(R) + ' rpm';
    body.innerHTML = g.map(function (ratio, i) {
      var next = g[i + 1];
      var drop = next ? fmt(R * next / ratio) + ' rpm' : '—';
      var pct = Math.max(4, speeds[i] / max * 100);
      return '<tr' + (i === g.length - 1 ? ' class="top"' : '') + '>' +
        '<td class="g">' + ord(i) + '</td>' +
        '<td class="hide-s">' + fmt(ratio, 3) + '</td>' +
        '<td>' + fmt(speeds[i]) + ' ' + unit + '<span class="bar" style="width:' + pct.toFixed(1) + '%"></span></td>' +
        '<td>' + drop + '</td></tr>';
    }).join('');

    sum.innerHTML = t('calc.sum', 'Em {g}, a {rpm}: <b>{v}</b> teóricos.')
      .replace('{g}', ord(g.length - 1))
      .replace('{rpm}', fmt(R) + ' rpm')
      .replace('{v}', fmt(max) + ' ' + unit);

    var genTxt = gen.options[gen.selectedIndex].textContent;
    var msg = t('calc.msg', 'Olá! Calculei no site: ZF8HP {gen}, troca a {rpm}, pneu {tyre}, diferencial {diff} ({v} em 8ª). Meu carro/motor é: ')
      .replace('{gen}', genTxt)
      .replace('{rpm}', fmt(R) + ' rpm')
      .replace('{tyre}', W + '/' + A + ' R' + Rim)
      .replace('{diff}', fmt(D, 2))
      .replace('{v}', fmt(max) + ' ' + unit);
    if (window.waLink) {
      wa.href = window.waLink(msg);
      wa.target = '_blank';
      wa.rel = 'noopener';
    }
  }

  [gen, rpm, w, a, r, d].forEach(function (el) {
    el.addEventListener('input', calc);
    el.addEventListener('change', calc);
  });
  document.addEventListener('langchange', calc);
  calc();
})();

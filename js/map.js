/* ============================================================
   Hero — mapa de ignição 3D interativo
   Zoom FIXO (enquadramento sempre igual, em qualquer tela).
   ============================================================ */

/* loader de abertura */
(function () {
  var arc = document.getElementById('bootArc');
  var loader = document.getElementById('bootLoader');
  if (!loader) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (arc && !reduced) {
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { arc.style.strokeDashoffset = '0'; });
    });
  }
  setTimeout(function () {
    loader.style.opacity = '0';
    loader.style.pointerEvents = 'none';
    setTimeout(function () { loader.remove(); }, 550);
  }, reduced ? 100 : 900);
})();

/* faixa de marcas de injeção programável */
(function () {
  /* lista de marcas: content/brands.js -> "marquee" */
  var brands = (window.BRANDS && window.BRANDS.marquee) ||
               ["FuelTech", "MaxxECU", "ECUMaster", "ACES EFI", "MoTeC"];
  var el = document.getElementById('marquee');
  if (!el) return;
  brands.concat(brands).forEach(function (b) {
    var span = document.createElement('span');
    span.textContent = b;
    el.appendChild(span);
  });
})();

/* CTA magnético (só em ponteiro fino / desktop) */
(function () {
  var cta = document.getElementById('ctaBtn');
  if (!cta || !window.matchMedia('(hover:hover) and (pointer:fine)').matches) return;
  var radius = 95, strengthMax = 12;
  window.addEventListener('mousemove', function (e) {
    var rect = cta.getBoundingClientRect();
    var cx = rect.left + rect.width / 2, cy = rect.top + rect.height / 2;
    var dx = e.clientX - cx, dy = e.clientY - cy;
    var dist = Math.hypot(dx, dy);
    if (dist < radius && dist > 0) {
      var s = (1 - dist / radius) * strengthMax;
      cta.style.transform = 'translate(' + (dx / dist) * s + 'px,' + (dy / dist) * s + 'px)';
    } else {
      cta.style.transform = 'translate(0,0)';
    }
  }, { passive: true });
})();

/* ---------------- mapa 3D ---------------- */
(function () {
  var canvas = document.getElementById('mapCanvas');
  if (!canvas) return;
  var ctx = canvas.getContext('2d');
  var stage = document.getElementById('heroStage');
  var vTable = document.getElementById('vTable');
  var vRpm = document.getElementById('vRpm');
  var vLoad = document.getElementById('vLoad');
  var toast = document.getElementById('toast');
  var toastText = document.getElementById('toastText');
  var topChrome = document.querySelector('.hero-top');
  var botChrome = document.querySelector('.hero-bottom');

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var isCoarse = window.matchMedia('(pointer:coarse)').matches;

  /* frases do balão: content/pt.js e en.js -> "home.hero.phrases" */
  function phrases() { return window.t('home.hero.phrases', []); }
  var toastTimer = null;
  function showToast() {
    if (!toast) return;
    var P = phrases();
    if (!P.length) return;
    toastText.textContent = P[Math.floor(Math.random() * P.length)];
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 3600);
  }

  /* malha mais leve no celular = mais FPS e menos bateria */
  var COLS = isCoarse ? 18 : 26;
  var ROWS = isCoarse ? 11 : 15;
  var ZBASE = 4.8, ZLIFT = 1.9, ZPRESS = 2.6;

  /* ---- enquadramento fixo: mesma inclinação e mesma distância sempre ---- */
  var THETA_HOME = 0.42;
  var theta = THETA_HOME, thetaTarget = THETA_HOME;
  var THETA_RANGE = 0.34;                 /* limite do giro manual */
  var PHI = 24 * Math.PI / 180;
  var ZOOM = 1;                           /* travado — não muda com scroll/pinça */
  var unit = 60, offsetX = 0, offsetY = 0;
  var LIFT_RADIUS = 85, LIFT_DECAY = 0.90, PRESS_DECAY = 0.955;

  var mouse = { x: -9999, y: -9999 };
  var dragging = false, downX = 0, downY = 0, downTime = 0, moved = false;

  /* ponteiro fino: hover lê o mapa, arrasto gira dentro de um limite */
  window.addEventListener('mousemove', function (e) {
    mouse.x = e.clientX; mouse.y = e.clientY;
    if (dragging) {
      if (Math.abs(e.clientX - downX) > 5 || Math.abs(e.clientY - downY) > 5) moved = true;
      thetaTarget += (e.clientX - downX) * 0.0018;
      thetaTarget = Math.max(THETA_HOME - THETA_RANGE, Math.min(THETA_HOME + THETA_RANGE, thetaTarget));
      downX = e.clientX;
    }
  }, { passive: true });
  canvas.addEventListener('mousedown', function (e) {
    dragging = true; moved = false; downX = e.clientX; downY = e.clientY; downTime = Date.now();
  });
  window.addEventListener('mouseup', function (e) {
    if (dragging && !moved && Date.now() - downTime < 400) handleTap(e.clientX, e.clientY);
    dragging = false;
  });
  window.addEventListener('mouseleave', function () { mouse.x = -9999; mouse.y = -9999; });

  /* toque: um dedo lê o mapa e o scroll vertical da página continua livre
     (touch-action:pan-y no CSS). Sem pinça, sem zoom. */
  canvas.addEventListener('touchstart', function (e) {
    var t = e.touches[0];
    downX = t.clientX; downY = t.clientY; downTime = Date.now(); moved = false;
    mouse.x = t.clientX; mouse.y = t.clientY;
  }, { passive: true });
  canvas.addEventListener('touchmove', function (e) {
    var t = e.touches[0];
    mouse.x = t.clientX; mouse.y = t.clientY;
    if (Math.abs(t.clientX - downX) > 8 || Math.abs(t.clientY - downY) > 8) moved = true;
  }, { passive: true });
  canvas.addEventListener('touchend', function () {
    if (!moved && Date.now() - downTime < 400) handleTap(downX, downY);
    setTimeout(function () { mouse.x = -9999; mouse.y = -9999; }, 2200);
  }, { passive: true });

  var press = [], lift = [];
  for (var j0 = 0; j0 < ROWS; j0++) { press.push(new Array(COLS).fill(0)); lift.push(new Array(COLS).fill(0)); }

  function smoothstep(t) { t = Math.max(0, Math.min(1, t)); return t * t * (3 - 2 * t); }
  function heightAt(i, j) {
    var x = smoothstep(i / (COLS - 1)), y = smoothstep(j / (ROWS - 1));
    return Math.min(1, x * 0.62 + y * 0.42);
  }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function hexToRgb(h) { h = h.replace('#', ''); return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)]; }
  var stops = [
    { t: 0.0, c: hexToRgb('0B2E7A') }, { t: 0.5, c: hexToRgb('1E6FFF') },
    { t: 0.82, c: hexToRgb('AEB4BC') }, { t: 1.0, c: hexToRgb('F5A623') }
  ];
  function colorAt(t) {
    t = Math.max(0, Math.min(1, t));
    for (var k = 0; k < stops.length - 1; k++) {
      if (t >= stops[k].t && t <= stops[k + 1].t) {
        var lt = (t - stops[k].t) / (stops[k + 1].t - stops[k].t || 1);
        var c1 = stops[k].c, c2 = stops[k + 1].c;
        return [Math.round(lerp(c1[0], c2[0], lt)), Math.round(lerp(c1[1], c2[1], lt)), Math.round(lerp(c1[2], c2[2], lt))];
      }
    }
    return stops[stops.length - 1].c;
  }
  function rawProject(X, Y, Z) {
    var X1 = X * Math.cos(theta) - Y * Math.sin(theta);
    var Y1 = X * Math.sin(theta) + Y * Math.cos(theta);
    var Y2 = Y1 * Math.cos(PHI) - Z * Math.sin(PHI);
    var Z2 = Y1 * Math.sin(PHI) + Z * Math.cos(PHI);
    return { sx: X1, sy: -Z2, depth: Y2 };
  }
  function project(X, Y, Z) {
    var r = rawProject(X, Y, Z);
    return { x: offsetX + r.sx * unit, y: offsetY + r.sy * unit, depth: r.depth };
  }
  function projectGrid(i, j, z) { return project(i - (COLS - 1) / 2, j - (ROWS - 1) / 2, z); }

  /* margens medidas a partir do conteúdo real do hero:
     o mapa nunca passa por baixo do título nem do painel de leitura */
  function chromeMargins(H) {
    var stageTop = stage ? stage.getBoundingClientRect().top : 0;
    var top = 96, bottom = 96;
    if (topChrome) {
      var r = topChrome.getBoundingClientRect();
      top = Math.max(70, r.bottom - stageTop + 18);
      /* No desktop o título ocupa só a faixa esquerda: a parte alta do mapa
         fica à direita dele, então dá para subir o enquadramento sem colisão.
         No celular o título atravessa a tela inteira — aí a folga é integral. */
      if (window.innerWidth >= 768) top *= 0.62;
    }
    if (botChrome) {
      var rb = botChrome.getBoundingClientRect();
      bottom = Math.max(70, H - (rb.top - stageTop) + 18);
    }
    /* nunca deixa o mapa sem espaço em telas baixas */
    if (top + bottom > H * 0.78) {
      var k = (H * 0.78) / (top + bottom);
      top *= k; bottom *= k;
    }
    return { top: top, bottom: bottom };
  }

  /* extensão real do que é desenhado: a superfície + o piso tracejado.
     Enquadrar pela geometria real (e não por uma caixa cheia de ar vazio)
     mantém o mapa no mesmo tamanho relativo em qualquer altura de tela. */
  function updateFit(W, H) {
    var halfW = (COLS - 1) / 2, halfH = (ROWS - 1) / 2;
    var minSX = Infinity, maxSX = -Infinity, minSY = Infinity, maxSY = -Infinity;
    function add(X, Y, Z) {
      var r = rawProject(X, Y, Z);
      if (r.sx < minSX) minSX = r.sx;
      if (r.sx > maxSX) maxSX = r.sx;
      if (r.sy < minSY) minSY = r.sy;
      if (r.sy > maxSY) maxSY = r.sy;
    }
    /* superfície, com uma folga para o relevo que sobe sob o cursor */
    for (var j = 0; j < ROWS; j++) {
      for (var i = 0; i < COLS; i++) {
        add(i - halfW, j - halfH, heightAt(i, j) * ZBASE + ZLIFT * 0.30);
      }
    }
    /* piso tracejado */
    add(-halfW, -halfH, 0); add(halfW, -halfH, 0);
    add(halfW, halfH, 0); add(-halfW, halfH, 0);

    var m = chromeMargins(H);
    /* margem esquerda maior: é onde ficam os rótulos de carga (0%…100%),
       que são desenhados fora da malha e não entram no cálculo de extensão */
    var padL = W < 640 ? 42 : 56;
    var padR = W < 640 ? 16 : 44;
    var availW = Math.max(100, W - padL - padR);
    var availH = Math.max(100, H - m.top - m.bottom);
    unit = Math.min(availW / (maxSX - minSX || 1), availH / (maxSY - minSY || 1)) * ZOOM;
    offsetX = padL + availW / 2 - ((minSX + maxSX) / 2) * unit;
    offsetY = m.top + availH / 2 - ((minSY + maxSY) / 2) * unit;
  }

  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, isCoarse ? 1.75 : 2);
    canvas.width = Math.round(canvas.clientWidth * dpr);
    canvas.height = Math.round(canvas.clientHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  var rzTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(rzTimer);
    rzTimer = setTimeout(function () { resize(); start(); }, 120);
  });
  resize();

  function rpmAt(i) { return Math.round(lerp(800, 12000, i / (COLS - 1)) / 50) * 50; }
  function loadAt(j) { return Math.round(lerp(0, 100, j / (ROWS - 1))); }
  function tableAt(norm) { return (14 + norm * 40).toFixed(1); }

  function handleTap(x, y) {
    var nearest = null, nearestDist = Infinity;
    for (var j = 0; j < ROWS; j++) for (var i = 0; i < COLS; i++) {
      var p = projectGrid(i, j, heightAt(i, j) * ZBASE);
      var d = Math.hypot(p.x - x, p.y - y);
      if (d < nearestDist) { nearestDist = d; nearest = { i: i, j: j }; }
    }
    if (nearest && nearestDist < 130) {
      for (var jj = 0; jj < ROWS; jj++) for (var ii = 0; ii < COLS; ii++) {
        var dg = Math.hypot(ii - nearest.i, jj - nearest.j);
        press[jj][ii] = Math.max(press[jj][ii], Math.exp(-(dg * dg) / (2 * 2.1 * 2.1)));
      }
      showToast();
    }
  }

  /* só anima enquanto o hero está visível — economiza CPU/bateria */
  var visible = true;
  var animate = !reduced;
  var rafId = null;

  /* um único frame agendado por vez */
  function start() { if (rafId === null) rafId = requestAnimationFrame(step); }

  if ('IntersectionObserver' in window && stage) {
    new IntersectionObserver(function (en) {
      visible = en[0].isIntersecting;
      if (visible) start();
    }, { threshold: 0.01 }).observe(stage);
  }
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden && visible) start();
  });

  function step() {
    rafId = null;
    if (!visible || document.hidden) return;

    var W = canvas.clientWidth, H = canvas.clientHeight;
    if (canvas.width !== Math.round(W * Math.min(window.devicePixelRatio || 1, isCoarse ? 1.75 : 2))) resize();
    ctx.clearRect(0, 0, W, H);
    theta += (thetaTarget - theta) * 0.08;
    updateFit(W, H);

    var i, j;
    var baseVerts = [];
    for (j = 0; j < ROWS; j++) {
      baseVerts.push([]);
      for (i = 0; i < COLS; i++) baseVerts[j].push(projectGrid(i, j, heightAt(i, j) * ZBASE));
    }

    var nearest = null, nearestDist = Infinity;
    for (j = 0; j < ROWS; j++) for (i = 0; i < COLS; i++) {
      var bp = baseVerts[j][i];
      var dx = bp.x - mouse.x, dy = bp.y - mouse.y;
      var dist = Math.sqrt(dx * dx + dy * dy);
      lift[j][i] = Math.max(lift[j][i] * LIFT_DECAY, Math.exp(-(dist * dist) / (2 * LIFT_RADIUS * LIFT_RADIUS)));
      press[j][i] *= PRESS_DECAY;
      if (dist < nearestDist) { nearestDist = dist; nearest = { i: i, j: j }; }
    }

    if (vTable) {
      if (mouse.x > -100 && nearestDist < 140) {
        var norm = heightAt(nearest.i, nearest.j) + lift[nearest.j][nearest.i] * 0.5 - press[nearest.j][nearest.i] * 0.5;
        vTable.textContent = tableAt(Math.max(0, Math.min(1, norm))) + '°';
        vRpm.textContent = rpmAt(nearest.i);
        vLoad.textContent = loadAt(nearest.j) + '%';
      } else {
        vTable.textContent = '—'; vRpm.textContent = '—'; vLoad.textContent = '—';
      }
    }

    /* caixa de referência */
    var corners = [
      projectGrid(0, 0, 0), projectGrid(COLS - 1, 0, 0),
      projectGrid(COLS - 1, ROWS - 1, 0), projectGrid(0, ROWS - 1, 0),
      projectGrid(0, 0, ZBASE + ZLIFT), projectGrid(COLS - 1, 0, ZBASE + ZLIFT)
    ];
    ctx.strokeStyle = 'rgba(174,180,188,0.30)';
    ctx.lineWidth = 1;
    ctx.setLineDash([3, 4]);
    ctx.beginPath();
    ctx.moveTo(corners[0].x, corners[0].y); ctx.lineTo(corners[1].x, corners[1].y);
    ctx.lineTo(corners[2].x, corners[2].y); ctx.lineTo(corners[3].x, corners[3].y); ctx.closePath();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(corners[0].x, corners[0].y); ctx.lineTo(corners[4].x, corners[4].y);
    ctx.moveTo(corners[1].x, corners[1].y); ctx.lineTo(corners[5].x, corners[5].y);
    ctx.moveTo(corners[4].x, corners[4].y); ctx.lineTo(corners[5].x, corners[5].y);
    ctx.stroke();
    ctx.setLineDash([]);

    /* eixos RPM / carga */
    ctx.fillStyle = 'rgba(139,149,160,0.85)';
    ctx.font = (W < 640 ? "9px " : "10px ") + "'Hanken Grotesk',sans-serif";
    ctx.textAlign = 'center';
    var stepI = W < 640 ? 4 : 3;
    for (i = 0; i < COLS; i += stepI) {
      var base = projectGrid(i, ROWS - 1, 0);
      var top = projectGrid(i, ROWS - 1, heightAt(i, ROWS - 1) * ZBASE);
      ctx.strokeStyle = 'rgba(139,149,160,0.18)';
      ctx.setLineDash([2, 3]);
      ctx.beginPath(); ctx.moveTo(base.x, base.y); ctx.lineTo(top.x, top.y); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillText(rpmAt(i), base.x, base.y + 14);
    }
    ctx.textAlign = 'right';
    for (j = 0; j < ROWS; j += 2) {
      var b2 = projectGrid(0, j, 0);
      ctx.fillText(loadAt(j) + '%', b2.x - 8, b2.y + 3);
    }

    /* superfície */
    var verts = [];
    for (j = 0; j < ROWS; j++) {
      verts.push([]);
      for (i = 0; i < COLS; i++) {
        var baseNorm = heightAt(i, j);
        var total = baseNorm * ZBASE + lift[j][i] * ZLIFT - press[j][i] * ZPRESS;
        var p = projectGrid(i, j, total);
        p.t = Math.max(0, Math.min(1, baseNorm + lift[j][i] * 0.6 - press[j][i] * 0.6));
        verts[j].push(p);
      }
    }
    var quads = [];
    for (j = 0; j < ROWS - 1; j++) for (i = 0; i < COLS - 1; i++) {
      var a = verts[j][i], b = verts[j][i + 1], c = verts[j + 1][i + 1], d = verts[j + 1][i];
      quads.push({ a: a, b: b, c: c, d: d, depth: (a.depth + b.depth + c.depth + d.depth) / 4, t: (a.t + b.t + c.t + d.t) / 4 });
    }
    quads.sort(function (p, q) { return q.depth - p.depth; });
    quads.forEach(function (q) {
      ctx.beginPath();
      ctx.moveTo(q.a.x, q.a.y); ctx.lineTo(q.b.x, q.b.y);
      ctx.lineTo(q.c.x, q.c.y); ctx.lineTo(q.d.x, q.d.y);
      ctx.closePath();
      var col = colorAt(q.t);
      ctx.fillStyle = 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',0.11)';
      ctx.fill();
      ctx.strokeStyle = 'rgba(' + col[0] + ',' + col[1] + ',' + col[2] + ',0.9)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    });

    if (nearest && nearestDist < 140 && mouse.x > -100) {
      var bn = heightAt(nearest.i, nearest.j);
      var tot = bn * ZBASE + lift[nearest.j][nearest.i] * ZLIFT - press[nearest.j][nearest.i] * ZPRESS;
      var pp = projectGrid(nearest.i, nearest.j, tot);
      ctx.beginPath(); ctx.arc(pp.x, pp.y, 4, 0, Math.PI * 2);
      ctx.fillStyle = '#fff'; ctx.fill();
      ctx.strokeStyle = '#1E6FFF'; ctx.lineWidth = 1.5; ctx.stroke();
    }

    if (animate) rafId = requestAnimationFrame(step);
  }

  /* com movimento reduzido o mapa é desenhado uma vez, sem loop contínuo */
  if (reduced) {
    window.addEventListener('resize', function () { setTimeout(start, 160); });
  }
  start();
})();

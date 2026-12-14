/* Demonstração do ZF8HP trocando de marcha (página /zf8hp).
   Cinco elementos (freios A, B e embreagens C, D, E): em cada marcha três ficam
   fechados; na troca um solta e outro aplica. Mostra o tempo de troca, a pressão
   e a queda de torque. Relações: referência da 1ª geração do 8HP.
   Textos em content/pt.js e en.js (chaves demo.zf.*). */
(function () {
  var svg = document.getElementById("zfSvg");
  if (!svg) return;
  var NS = "http://www.w3.org/2000/svg";
  var BLUE = "#1E6FFF", AMBER = "#F5A623", MUTED = "#A9B1BB", LINE = "#3A4250", PANEL = "#171C25", STEEL = "#C4CAD2";
  var t = function (k, f) { return window.t ? window.t(k, f) : f; };
  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  var RATIO = [0, 4.714, 3.143, 2.106, 1.667, 1.285, 1.0, 0.839, 0.667];
  var TABLE = [null, "ABC", "ABD", "BCD", "BDE", "BCE", "CDE", "ACE", "ADE"];
  var NAMES = ["A", "B", "C", "D", "E"];
  var IS_BRAKE = { A: true, B: true, C: false, D: false, E: false };

  var S = { gear: 1, from: 1, to: 1, u: 1, ms: 250, slow: 8, auto: false, autoDir: 1, hold: 0, rpm: 2400, rpmFrom: 2400, rpmTo: 2400, queue: [] };
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) S.slow = 1;

  /* ---- elementos (pacotes de discos) ---- */
  var PX0 = 70, PW = 150, PGAP = 28, PY = 52;
  var packs = {};
  NAMES.forEach(function (n, i) {
    var x = PX0 + i * (PW + PGAP), g = el("g", {}, svg), p = { x: x, plates: [] };
    p.frame = el("rect", { x: x, y: PY, width: PW, height: 168, rx: 10, fill: PANEL, stroke: LINE, "stroke-width": 1.5 }, g);
    p.head = el("text", { x: x + 14, y: PY + 26, class: "dm-t" }, g);
    p.kind = el("text", { x: x + PW - 14, y: PY + 26, class: "dm-s", fill: MUTED, "text-anchor": "end" }, g);
    p.piston = el("rect", { x: x + 14, y: PY + 46, width: 10, height: 74, rx: 2, fill: AMBER }, g);
    for (var k = 0; k < 7; k++) {
      p.plates.push(el("rect", { x: 0, y: PY + 52 + (k % 2 ? 4 : 0), width: 7, height: k % 2 ? 62 : 70, rx: 1.5, fill: k % 2 ? "#8A93A0" : STEEL }, g));
    }
    el("rect", { x: x + 14, y: PY + 136, width: PW - 28, height: 7, rx: 3.5, fill: "#11151C" }, g);
    p.bar = el("rect", { x: x + 14, y: PY + 136, width: 0, height: 7, rx: 3.5, fill: BLUE }, g);
    p.state = el("text", { x: x + 14, y: PY + 162, class: "dm-s", fill: MUTED }, g);
    packs[n] = p;
  });

  /* ---- painel central ---- */
  var CY = 262;
  var gearTx = el("text", { x: 70, y: CY + 78, class: "dm-big" }, svg);
  var gearLb = el("text", { x: 70, y: CY + 6, class: "dm-s", fill: MUTED }, svg);
  var ratioLb = el("text", { x: 190, y: CY + 6, class: "dm-s", fill: MUTED }, svg);
  var ratioTx = el("text", { x: 190, y: CY + 50, class: "dm-m" }, svg);
  var rpmLb = el("text", { x: 400, y: CY + 6, class: "dm-s", fill: MUTED }, svg);
  var rpmTx = el("text", { x: 400, y: CY + 50, class: "dm-m" }, svg);
  el("rect", { x: 400, y: CY + 66, width: 300, height: 10, rx: 5, fill: "#11151C" }, svg);
  var rpmBar = el("rect", { x: 400, y: CY + 66, width: 0, height: 10, rx: 5, fill: BLUE }, svg);
  var msLb = el("text", { x: 760, y: CY + 6, class: "dm-s", fill: MUTED }, svg);
  var msTx = el("text", { x: 760, y: CY + 50, class: "dm-m", fill: AMBER }, svg);
  var slowTx = el("text", { x: 760, y: CY + 78, class: "dm-s", fill: MUTED }, svg);

  /* ---- gráfico de pressão ---- */
  var CX0 = 70, CX1 = 890, CT = 372, CB = 492, CH = CB - CT;
  el("rect", { x: CX0 - 10, y: CT - 22, width: CX1 - CX0 + 20, height: CH + 62, rx: 10, fill: PANEL, stroke: LINE, "stroke-width": 1.5 }, svg);
  el("line", { x1: CX0, y1: CB, x2: CX1, y2: CB, stroke: LINE }, svg);
  el("line", { x1: CX0, y1: CT, x2: CX0, y2: CB, stroke: LINE }, svg);
  var chartLb = el("text", { x: CX0, y: CT - 6, class: "dm-s", fill: MUTED }, svg);
  var legOff = el("text", { x: CX1 - 330, y: CT - 6, class: "dm-xs", fill: STEEL }, svg);
  var legOn = el("text", { x: CX1 - 210, y: CT - 6, class: "dm-xs", fill: BLUE }, svg);
  var legTq = el("text", { x: CX1 - 90, y: CT - 6, class: "dm-xs", fill: AMBER }, svg);
  var cOff = el("path", { fill: "none", stroke: STEEL, "stroke-width": 2.5 }, svg);
  var cOn = el("path", { fill: "none", stroke: BLUE, "stroke-width": 3 }, svg);
  var cTq = el("path", { fill: "none", stroke: AMBER, "stroke-width": 2, "stroke-dasharray": "5 5" }, svg);
  var cursor = el("line", { x1: CX0, y1: CT, x2: CX0, y2: CB, stroke: "#fff", "stroke-width": 1.5, opacity: 0.8 }, svg);
  var axT0 = el("text", { x: CX0, y: CB + 18, class: "dm-xs", fill: MUTED }, svg);
  var axT1 = el("text", { x: CX1, y: CB + 18, class: "dm-xs", fill: MUTED, "text-anchor": "end" }, svg);

  /* ---- matemática da troca ---- */
  function ss(x) { x = Math.max(0, Math.min(1, x)); return x * x * (3 - 2 * x); }
  function pOff(u) { return 1 - ss((u - 0.05) / 0.65); }
  function pOn(u) { return ss((u - 0.2) / 0.75); }
  function tq(u, up) { var d = Math.sin(Math.PI * Math.max(0, Math.min(1, (u - 0.1) / 0.8))); return up ? 1 - 0.55 * d : 1 + 0.18 * d; }
  function sets(a, b) {
    var A = TABLE[a], B = TABLE[b], off = "", on = "";
    NAMES.forEach(function (n) { if (A.indexOf(n) >= 0 && B.indexOf(n) < 0) off = n; if (B.indexOf(n) >= 0 && A.indexOf(n) < 0) on = n; });
    return { off: off, on: on };
  }
  function elName(n) { return (IS_BRAKE[n] ? t("demo.zf.brake", "freio") : t("demo.zf.clutch", "embreagem")).toLowerCase() + " " + n; }

  var curve = { up: true, off: "", on: "" };
  function drawCurves() {
    var N = 60, a = [], b = [], c = [];
    for (var i = 0; i <= N; i++) {
      var u = i / N, x = CX0 + 20 + u * (CX1 - CX0 - 40);
      a.push((i ? "L" : "M") + x + " " + (CB - 6 - pOff(u) * (CH - 14)));
      b.push((i ? "L" : "M") + x + " " + (CB - 6 - pOn(u) * (CH - 14)));
      c.push((i ? "L" : "M") + x + " " + (CB - 6 - tq(u, curve.up) * 0.8 * (CH - 14)));
    }
    cOff.setAttribute("d", a.join("")); cOn.setAttribute("d", b.join("")); cTq.setAttribute("d", c.join(""));
  }

  /* ---- controle de troca ---- */
  function begin(to) {
    S.from = S.gear; S.to = to; S.u = 0;
    S.rpmFrom = S.rpm;
    S.rpmTo = Math.max(900, Math.min(7200, S.rpm * RATIO[to] / RATIO[S.from]));
    var s = sets(S.from, to);
    curve = { up: to > S.from, off: s.off, on: s.on };
    drawCurves();
    legOff.textContent = "— " + elName(s.off);
    legOn.textContent = "— " + elName(s.on);
  }
  function request(target) {
    target = Math.max(1, Math.min(8, target));
    var base = S.queue.length ? S.queue[S.queue.length - 1] : (S.u < 1 ? S.to : S.gear);
    if (target === base) return;
    var dir = target > base ? 1 : -1;
    for (var g = base + dir; dir > 0 ? g <= target : g >= target; g += dir) S.queue.push(g);
  }

  function ratioTxt(g) { return RATIO[g].toFixed(3).replace(".", ","); }

  function render() {
    var shifting = S.u < 1, now = shifting ? sets(S.from, S.to) : null;
    var u = S.u;
    NAMES.forEach(function (n) {
      var p = packs[n], cur = TABLE[shifting ? S.from : S.gear].indexOf(n) >= 0, nxt = shifting ? TABLE[S.to].indexOf(n) >= 0 : cur;
      var pr = cur && nxt ? 1 : (!shifting ? (cur ? 1 : 0) : (n === now.off ? pOff(u) : n === now.on ? pOn(u) : 0));
      var gap = (1 - pr) * 9, w = 7 * 7 + gap * 6, sx = p.x + PW / 2 - w / 2 + 12;
      p.plates.forEach(function (r, k) { r.setAttribute("x", sx + k * (7 + gap)); });
      p.piston.setAttribute("x", sx - 14 - (1 - pr) * 10);
      p.piston.setAttribute("fill", pr > 0.5 ? BLUE : AMBER);
      p.bar.setAttribute("width", (PW - 28) * pr);
      var active = shifting && (n === now.off || n === now.on);
      p.frame.setAttribute("stroke", active ? AMBER : LINE);
      p.head.textContent = n;
      p.kind.textContent = IS_BRAKE[n] ? t("demo.zf.brake", "Freio") : t("demo.zf.clutch", "Embreagem");
      p.state.textContent = active ? (n === now.on ? t("demo.zf.applying", "Aplicando") : t("demo.zf.releasing", "Soltando")) :
        (pr > 0.5 ? t("demo.zf.on", "Engatada") : t("demo.zf.off", "Solta"));
      p.state.setAttribute("fill", active ? AMBER : (pr > 0.5 ? "#7FB0FF" : MUTED));
    });
    var showG = shifting ? (u < 0.5 ? S.from : S.to) : S.gear;
    gearLb.textContent = t("demo.zf.gear", "Marcha");
    gearTx.textContent = showG;
    ratioLb.textContent = t("demo.zf.ratio", "Relação");
    ratioTx.textContent = ratioTxt(showG) + ":1";
    var rpm = shifting ? S.rpmFrom + (S.rpmTo - S.rpmFrom) * ss((u - 0.15) / 0.7) : S.rpm;
    rpmLb.textContent = t("demo.zf.rpm", "Rotação do motor");
    rpmTx.textContent = Math.round(rpm).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".") + " rpm";
    rpmBar.setAttribute("width", 300 * Math.min(1, rpm / 7200));
    rpmBar.setAttribute("fill", rpm > 6200 ? AMBER : BLUE);
    msLb.textContent = t("demo.zf.time", "Tempo de troca");
    msTx.textContent = S.ms + " ms";
    slowTx.textContent = S.slow > 1 ? t("demo.zf.slowOn", "câmera lenta ×8") : t("demo.zf.slowOff", "tempo real");
    chartLb.textContent = t("demo.zf.pressure", "Pressão nos elementos e torque do motor");
    legTq.textContent = "-- " + t("demo.zf.tq", "torque");
    axT0.textContent = "0";
    axT1.textContent = S.ms + " ms";
    var cx = CX0 + 20 + Math.min(1, u) * (CX1 - CX0 - 40);
    cursor.setAttribute("x1", cx); cursor.setAttribute("x2", cx);
    cursor.setAttribute("opacity", shifting ? 0.85 : 0);
    var msg = document.getElementById("zfMsg");
    if (msg) {
      msg.textContent = shifting
        ? t("demo.zf.shift", "Troca {a}→{b}: a {off} solta enquanto a {on} aplica. As outras duas seguem travadas.")
            .replace("{a}", S.from).replace("{b}", S.to).replace("{off}", elName(now.off)).replace("{on}", elName(now.on))
        : t("demo.zf.idle", "Escolha uma marcha ou ligue o modo automático.");
    }
    svg.setAttribute("aria-label", t("demo.zf.aria", "Diagrama do ZF8HP trocando de marcha"));
  }

  /* ---- laço ---- */
  var last = 0, raf = 0;
  function frame(ts) {
    var dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts;
    if (S.u < 1) {
      S.u = Math.min(1, S.u + dt / ((S.ms / 1000) * S.slow));
      if (S.u >= 1) { S.gear = S.to; S.rpm = S.rpmTo; S.hold = 0.5; }
    } else {
      if (S.queue.length) begin(S.queue.shift());
      else {
        S.hold -= dt;
        if (S.auto) {
          S.rpm = Math.min(6800, S.rpm + 1500 * dt * (S.slow > 1 ? 0.6 : 1));
          if (S.hold <= 0 && S.autoDir > 0 && (S.rpm > 5600 || S.gear === 1 && S.rpm > 4200)) { if (S.gear < 8) request(S.gear + 1); else { S.autoDir = -1; S.hold = 0.8; } }
          else if (S.hold <= 0 && S.autoDir < 0) { if (S.gear > 1) { S.rpm = Math.max(S.rpm, 2400); request(S.gear - 1); S.hold = 0.9; } else { S.autoDir = 1; S.rpm = 2400; S.hold = 0.8; } }
        }
      }
    }
    render();
    raf = requestAnimationFrame(frame);
  }
  function start() { if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; render(); } }

  /* ---- botões ---- */
  function $(id) { return document.getElementById(id); }
  $("zfUp").addEventListener("click", function () { S.auto = false; syncAuto(); request((S.queue.length ? S.queue[S.queue.length - 1] : (S.u < 1 ? S.to : S.gear)) + 1); start(); });
  $("zfDown").addEventListener("click", function () { S.auto = false; syncAuto(); request((S.queue.length ? S.queue[S.queue.length - 1] : (S.u < 1 ? S.to : S.gear)) - 1); start(); });
  function syncAuto() {
    var b = $("zfAuto");
    b.setAttribute("aria-pressed", S.auto ? "true" : "false");
    b.textContent = S.auto ? t("demo.zf.autoStop", "Parar auto") : t("demo.zf.auto", "Auto 1→8→1");
  }
  $("zfAuto").addEventListener("click", function () {
    S.auto = !S.auto; S.autoDir = 1; S.hold = 0.4;
    if (S.auto && S.gear !== 1 && S.u >= 1) { S.queue = []; S.rpm = 2400; S.gear = 1; }
    syncAuto(); start();
  });
  var rng = $("zfMs");
  function setMs(v) { S.ms = Math.max(80, Math.min(800, +v)); rng.value = S.ms; $("zfMsOut").textContent = S.ms + " ms"; render(); }
  rng.addEventListener("input", function () { setMs(rng.value); });
  document.querySelectorAll("[data-zf-ms]").forEach(function (b) {
    b.addEventListener("click", function () { setMs(b.getAttribute("data-zf-ms")); });
  });
  var sl = $("zfSlow");
  sl.checked = S.slow > 1;
  sl.addEventListener("change", function () { S.slow = sl.checked ? 8 : 1; render(); });
  document.addEventListener("langchange", function () { syncAuto(); render(); });

  drawCurves(); syncAuto(); setMs(S.ms); render();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }, { threshold: 0.1 }).observe(svg);
  } else start();
})();

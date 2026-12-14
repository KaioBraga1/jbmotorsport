/* Demonstração da rede CAN (página /integracao-can).
   Módulos ligados por um barramento de dois fios; pulsos mostram as mensagens
   (rotação, torque, acelerador, marcha). O botão corta a rede e mostra o efeito.
   Textos em content/pt.js e en.js (chaves demo.can.*). */
(function () {
  var svg = document.getElementById("canSvg");
  if (!svg) return;
  var NS = "http://www.w3.org/2000/svg";
  var BLUE = "#1E6FFF", AMBER = "#F5A623", MUTED = "#A9B1BB", LINE = "#3A4250", PANEL = "#171C25";
  var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var t = function (k, f) { return window.t ? window.t(k, f) : f; };

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  var BUS_Y = 230, X0 = 130, X1 = 830, CUT_X = 300;
  var nodes = {
    ecu: { cx: 235, top: true, key: "demo.can.ecu" },
    dash: { cx: 705, top: true, key: "demo.can.dash" },
    tcu: { cx: 365, top: false, key: "demo.can.tcu" },
    sel: { cx: 705, top: false, key: "demo.can.sel" }
  };
  var W = 190, H = 76;
  Object.keys(nodes).forEach(function (id) {
    var n = nodes[id];
    n.x = n.cx - W / 2;
    n.y = n.top ? 44 : 330;
    n.edge = n.top ? n.y + H : n.y;           // ponta que toca o fio da derivação
  });

  /* ---- desenho fixo ---- */
  var gDrops = el("g", {}, svg), gBus = el("g", {}, svg), gNodes = el("g", {}, svg), gPulse = el("g", {}, svg);

  Object.keys(nodes).forEach(function (id) {
    var n = nodes[id];
    el("line", { x1: n.cx, y1: n.edge, x2: n.cx, y2: BUS_Y, stroke: LINE, "stroke-width": 2 }, gDrops);
    el("circle", { cx: n.cx, cy: BUS_Y, r: 4, fill: MUTED }, gDrops);
  });

  var busH = el("line", { x1: X0, y1: BUS_Y - 6, x2: X1, y2: BUS_Y - 6, stroke: AMBER, "stroke-width": 2.5, "stroke-linecap": "round" }, gBus);
  var busL = el("line", { x1: X0, y1: BUS_Y + 6, x2: X1, y2: BUS_Y + 6, stroke: BLUE, "stroke-width": 2.5, "stroke-linecap": "round" }, gBus);
  el("text", { x: X1 + 14, y: BUS_Y - 3, class: "dm-s", fill: AMBER }, gBus).textContent = "CAN H";
  el("text", { x: X1 + 14, y: BUS_Y + 14, class: "dm-s", fill: BLUE }, gBus).textContent = "CAN L";
  [X0 - 22, X1].forEach(function (x) {
    el("rect", { x: x, y: BUS_Y - 14, width: 22, height: 28, rx: 4, fill: PANEL, stroke: MUTED }, gBus);
    el("text", { x: x + 11, y: BUS_Y + 4, "text-anchor": "middle", class: "dm-xs", fill: MUTED }, gBus).textContent = "120Ω";
  });

  /* marca do corte (só aparece com a rede cortada) */
  var cut = el("g", { opacity: 0 }, gBus);
  el("rect", { x: CUT_X - 9, y: BUS_Y - 16, width: 18, height: 32, fill: "#11151C" }, cut);
  el("path", { d: "M" + (CUT_X - 7) + " " + (BUS_Y - 22) + "L" + (CUT_X + 7) + " " + (BUS_Y + 22) + "M" + (CUT_X + 7) + " " + (BUS_Y - 22) + "L" + (CUT_X - 7) + " " + (BUS_Y + 22), stroke: AMBER, "stroke-width": 3, "stroke-linecap": "round" }, cut);
  var cutLbl = el("text", { x: CUT_X, y: BUS_Y + 44, "text-anchor": "middle", class: "dm-s", fill: AMBER }, cut);

  /* módulos */
  var out = {};
  Object.keys(nodes).forEach(function (id) {
    var n = nodes[id], g = el("g", {}, gNodes);
    n.rect = el("rect", { x: n.x, y: n.y, width: W, height: H, rx: 10, fill: PANEL, stroke: LINE, "stroke-width": 1.5 }, g);
    n.title = el("text", { x: n.x + 14, y: n.y + 26, class: "dm-t" }, g);
    n.l1 = el("text", { x: n.x + 14, y: n.y + 48, class: "dm-s", fill: MUTED }, g);
    n.l2 = el("text", { x: n.x + 14, y: n.y + 65, class: "dm-s", fill: MUTED }, g);
  });

  /* ---- estado simulado ---- */
  var RATIO = [0, 4.714, 3.143, 2.106, 1.667, 1.285, 1.0, 0.839, 0.667];
  var st = { rpm: 2200, tq: 300, tps: 40, gear: 1, linked: true, seen: { rpm: null, tq: null, tps: null, gear: null } };
  var pulses = [];

  function fmt(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, "."); }

  function paint() {
    var on = st.linked, no = t("demo.can.nosig", "sem sinal");
    nodes.ecu.title.textContent = t(nodes.ecu.key, "Injeção (ECU)");
    nodes.dash.title.textContent = t(nodes.dash.key, "Painel");
    nodes.tcu.title.textContent = t(nodes.tcu.key, "TCU do câmbio");
    nodes.sel.title.textContent = t(nodes.sel.key, "Seletor / paddle");
    nodes.ecu.l1.textContent = t("demo.can.rpm", "Rotação") + " " + fmt(st.rpm) + " rpm";
    nodes.ecu.l2.textContent = t("demo.can.tq", "Torque") + " " + fmt(st.tq) + " Nm · " + t("demo.can.tps", "Acelerador") + " " + fmt(st.tps) + "%";
    nodes.dash.l1.textContent = t("demo.can.rpm", "Rotação") + " " + (on ? fmt(st.rpm) + " rpm" : "—");
    nodes.dash.l2.textContent = t("demo.can.gear", "Marcha") + " " + (on ? st.gear : "—");
    nodes.tcu.l1.textContent = on ? t("demo.can.rpm", "Rotação") + " " + fmt(st.rpm) + " · " + t("demo.can.tq", "Torque") + " " + fmt(st.tq) : no;
    nodes.tcu.l2.textContent = on ? t("demo.can.gear", "Marcha") + " " + st.gear : t("demo.can.nogear", "não sabe quando trocar");
    nodes.sel.l1.textContent = t("demo.can.paddle", "Paddle +") + " / −";
    nodes.sel.l2.textContent = t("demo.can.auto", "Modo automático");
    nodes.tcu.rect.setAttribute("stroke", on ? LINE : AMBER);
    nodes.dash.rect.setAttribute("stroke", on ? LINE : AMBER);
    cut.setAttribute("opacity", on ? 0 : 1);
    cutLbl.textContent = t("demo.can.cut", "corte");
    svg.setAttribute("aria-label", t("demo.can.aria", "Diagrama animado da rede CAN"));
    var s = document.getElementById("canStatus");
    if (s) s.textContent = on ? t("demo.can.stOn", "") : t("demo.can.stOff", "");
    var b = document.getElementById("canToggle");
    if (b) {
      b.setAttribute("aria-pressed", on ? "false" : "true");
      b.textContent = on ? t("demo.can.cutBtn", "Cortar a rede") : t("demo.can.fixBtn", "Reconectar a rede");
    }
  }

  /* ---- pulsos ---- */
  function route(from, to) {
    var a = nodes[from], b = nodes[to];
    var pts = [[a.cx, a.edge], [a.cx, BUS_Y], [b.cx, BUS_Y], [b.cx, b.edge]], blocked = false;
    if (!st.linked && Math.min(a.cx, b.cx) < CUT_X && Math.max(a.cx, b.cx) > CUT_X) {
      blocked = true;
      var dir = a.cx < CUT_X ? -1 : 1;
      pts = [[a.cx, a.edge], [a.cx, BUS_Y], [CUT_X + dir * -10, BUS_Y]];
      if (a.cx > CUT_X) pts[2][0] = CUT_X + 10; else pts[2][0] = CUT_X - 10;
    }
    return { pts: pts, blocked: blocked };
  }

  function send(from, tos, label, color, apply) {
    tos.forEach(function (to) {
      var r = route(from, to), len = 0, segs = [];
      for (var i = 1; i < r.pts.length; i++) {
        var l = Math.hypot(r.pts[i][0] - r.pts[i - 1][0], r.pts[i][1] - r.pts[i - 1][1]);
        segs.push(l); len += l;
      }
      var c = el("circle", { r: 6, fill: r.blocked ? AMBER : color, opacity: 0.95 }, gPulse);
      var tx = el("text", { class: "dm-xs", fill: color, "text-anchor": "middle" }, gPulse);
      tx.textContent = label;
      pulses.push({ c: c, tx: tx, pts: r.pts, segs: segs, len: len, d: 0, blocked: r.blocked, apply: apply, to: to });
    });
  }

  function stepPulses(dt) {
    var speed = 380;
    for (var i = pulses.length - 1; i >= 0; i--) {
      var p = pulses[i];
      p.d += speed * dt;
      var d = Math.min(p.d, p.len), k = 0;
      while (k < p.segs.length - 1 && d > p.segs[k]) { d -= p.segs[k]; k++; }
      var f = p.segs[k] ? d / p.segs[k] : 1;
      var x = p.pts[k][0] + (p.pts[k + 1][0] - p.pts[k][0]) * f;
      var y = p.pts[k][1] + (p.pts[k + 1][1] - p.pts[k][1]) * f;
      p.c.setAttribute("cx", x); p.c.setAttribute("cy", y);
      p.tx.setAttribute("x", x); p.tx.setAttribute("y", y - 12);
      if (p.d >= p.len) {
        if (!p.blocked && p.apply) p.apply();
        p.c.remove(); p.tx.remove(); pulses.splice(i, 1);
      }
    }
  }

  /* ---- simulação do motor + mensagens ---- */
  var clock = 0, nextRpm = 0, nextTq = 0.25, nextTps = 0.5, last = 0, raf = 0;

  function tickSim(dt) {
    st.rpm += (900 + 520 * (0.6 + 0.4 * Math.sin(clock))) * dt * 1.15;
    st.tq = 260 + 140 * Math.sin(clock * 1.3);
    st.tps = 55 + 35 * Math.sin(clock * 0.9);
    if (st.rpm > 6300) {
      if (st.gear < 8) { var g = st.gear + 1; st.rpm = Math.max(2000, st.rpm * RATIO[g] / RATIO[st.gear]); st.gear = g; sendGear(); }
      else { st.gear = 1; st.rpm = 2200; sendGear(); }
    }
  }
  function sendGear() {
    send("tcu", ["dash", "ecu"], t("demo.can.gear", "Marcha"), "#ffffff", paint);
  }

  function frame(ts) {
    var dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts;
    clock += dt;
    tickSim(dt);
    nextRpm -= dt; nextTq -= dt; nextTps -= dt;
    if (nextRpm <= 0) { nextRpm = 1.4; send("ecu", ["tcu", "dash"], t("demo.can.rpm", "Rotação"), AMBER, paint); }
    if (nextTq <= 0) { nextTq = 1.4; send("ecu", ["tcu"], t("demo.can.tq", "Torque"), "#7FB0FF", paint); }
    if (nextTps <= 0) { nextTps = 1.4; send("ecu", ["tcu"], t("demo.can.tps", "Acelerador"), "#7FB0FF", paint); }
    if (Math.floor(clock * 2) % 13 === 0 && !frame.pad) { frame.pad = true; send("sel", ["tcu"], t("demo.can.paddle", "Paddle +"), "#ffffff"); }
    if (Math.floor(clock * 2) % 13 !== 0) frame.pad = false;
    stepPulses(dt);
    if (Math.floor(clock * 6) !== frame.pt) { frame.pt = Math.floor(clock * 6); paint(); }
    raf = requestAnimationFrame(frame);
  }

  function start() { if (!raf && !reduce) { last = performance.now(); raf = requestAnimationFrame(frame); } }
  function stop() { if (raf) { cancelAnimationFrame(raf); raf = 0; } }

  var tgl = document.getElementById("canToggle");
  if (tgl) tgl.addEventListener("click", function () {
    st.linked = !st.linked;
    pulses.forEach(function (p) { p.c.remove(); p.tx.remove(); });
    pulses = [];
    paint();
  });
  document.addEventListener("langchange", paint);

  paint();
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(function (es) { es[0].isIntersecting ? start() : stop(); }, { threshold: 0.15 }).observe(svg);
  } else start();
})();

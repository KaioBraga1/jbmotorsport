/* Fundo animado: feixes de linhas (como um chicote) correndo atrás do hero
   e do fechamento azuis. SVG gerado aqui; o movimento é CSS (.paths-bg). */
(function () {
  var NS = "http://www.w3.org/2000/svg";

  function paths(pos) {
    var out = [];
    for (var i = 0; i < 36; i++) {
      var k = i * 5 * pos;
      var d = "M" + (-(380 - k)) + " " + (-(189 + i * 6)) +
        "C" + (-(380 - k)) + " " + (-(189 + i * 6)) + " " + (-(312 - k)) + " " + (216 - i * 6) + " " + (152 - k) + " " + (343 - i * 6) +
        "C" + (616 - k) + " " + (470 - i * 6) + " " + (684 - k) + " " + (875 - i * 6) + " " + (684 - k) + " " + (875 - i * 6);
      out.push({ d: d, i: i });
    }
    return out;
  }

  function build() {
    var svg = document.createElementNS(NS, "svg");
    svg.setAttribute("viewBox", "0 0 696 316");
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.setAttribute("fill", "none");
    svg.setAttribute("focusable", "false");
    [[1, "pb-dark"], [-1, "pb-light"]].forEach(function (g) {
      paths(g[0]).forEach(function (p) {
        var el = document.createElementNS(NS, "path");
        el.setAttribute("d", p.d);
        el.setAttribute("pathLength", "1");
        el.setAttribute("class", g[1]);
        el.setAttribute("stroke-width", (0.35 + p.i * 0.02).toFixed(2));
        el.style.setProperty("--o", (0.07 + p.i * 0.007).toFixed(3));
        el.style.setProperty("--t", (22 + (p.i * 7) % 14) + "s");
        el.style.setProperty("--dl", "-" + ((p.i * 3) % 20) + "s");
        svg.appendChild(el);
      });
    });
    return svg;
  }

  document.querySelectorAll(".hero, .close").forEach(function (sec) {
    if (sec.querySelector(":scope > .paths-bg")) return;
    var box = document.createElement("div");
    box.className = "paths-bg";
    box.setAttribute("aria-hidden", "true");
    box.appendChild(build());
    sec.insertBefore(box, sec.firstChild);
  });
})();

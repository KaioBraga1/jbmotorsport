/* Página Parceiros — monta a lista a partir de content/partners.js.
   Para mudar os parceiros edite content/partners.js (não este arquivo). */
(function () {
  var box = document.getElementById("partnerList");
  if (!box || !window.PARTNERS) return;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function render() {
    var lang = window.LANG === "en" ? "en" : "pt";
    var groups = window.PARTNERS.filter(function (g) { return g.items && g.items.length; });
    if (!groups.length) return; /* mantém o texto "em breve" do HTML */
    box.innerHTML = '<div class="partner-groups">' + groups.map(function (g) {
      var title = (g.title && (g.title[lang] || g.title.pt)) || "";
      return '<div class="rows"><h3 class="grp-title" style="font-size:var(--step-lead);margin-bottom:20px">' + esc(title) + "</h3><ul>" +
        g.items.map(function (p) {
          var logo = p.logo ? '<img class="partner-logo" src="' + esc(p.logo) + '" alt="" loading="lazy">' : "";
          var name = p.url
            ? '<a class="nm" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + logo + esc(p.name) + "</a>"
            : '<span class="nm">' + logo + esc(p.name) + "</span>";
          return "<li>" + name + '<span class="vl">' + esc(p.note || "") + "</span></li>";
        }).join("") + "</ul></div>";
    }).join("") + "</div>";
  }

  render();
  document.addEventListener("langchange", render);
})();

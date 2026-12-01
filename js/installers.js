/* Seção "Instalador oficial" — monta os cards a partir de content/brands.js.
   Para mudar as marcas edite content/brands.js (não este arquivo). */
(function () {
  var grid = document.getElementById("installerGrid");
  if (!grid || !window.BRANDS) return;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  var CHECK = '<svg width="11" height="11" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.2 4.2L19 7"/></svg>';

  function render() {
    var badge = window.t("home.installers.badge");
    grid.innerHTML = window.BRANDS.installers.map(function (b) {
      var mark = b.logo
        ? '<img src="' + esc(b.logo) + '" alt="' + esc(b.name) + '" loading="lazy">'
        : '<span class="ib-name">' + esc(b.name) + "</span>";
      return '<div class="installer-card">' + mark +
        '<span class="ib-badge">' + CHECK + esc(badge) + "</span></div>";
    }).join("");
  }

  render();
  document.addEventListener("langchange", render);
})();

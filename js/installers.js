/* "Instalador oficial" — monta a lista a partir de content/brands.js.
   Para mudar as marcas edite content/brands.js (não este arquivo).
   Aceita dois formatos de página:
     #installerRows  -> lista de linhas (home nova)
     #installerGrid  -> cards (formato antigo) */
(function () {
  if (!window.BRANDS) return;
  var rows = document.getElementById("installerRows");
  var grid = document.getElementById("installerGrid");
  if (!rows && !grid) return;

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c];
    });
  }

  function render() {
    var badge = window.t("home.installers.badge");
    var list = window.BRANDS.installers || [];
    if (rows) {
      rows.innerHTML = list.map(function (b) {
        var inner = b.logo ? '<img src="' + esc(b.logo) + '" alt="' + esc(b.name) + '" loading="lazy" decoding="async">' : '<span>' + esc(b.name) + "</span>";
        return '<li class="chip' + (b.logo ? " has-logo" : "") + '"' + (b.bg ? ' style="background:' + esc(b.bg) + '"' : "") + ">" + inner + "</li>";
      }).join("");
    }
    if (grid) {
      grid.innerHTML = list.map(function (b) {
        return '<div class="installer-card"><span class="ib-name">' + esc(b.name) + "</span></div>";
      }).join("");
    }
  }

  render();
  document.addEventListener("langchange", render);
})();

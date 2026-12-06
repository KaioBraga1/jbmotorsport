/* ============================================================
   JB Motorsport — configuração central do site
   ------------------------------------------------------------
   >>> EDITE APENAS ESTE BLOCO para trocar telefone, e-mail,
       endereço e Instagram em TODAS as páginas de uma vez.
   >>> Os TEXTOS (descrições, títulos, horários, mensagem do
       WhatsApp) ficam em content/pt.js e content/en.js.
   >>> Os mesmos dados também aparecem no JSON-LD (schema.org)
       no <head> de index.html e contato.html — atualize lá
       também para o Google ler a informação correta.
   ============================================================ */
window.SITE = {
  /* número no formato internacional, só dígitos: 55 + DDD + número */
  whatsapp: "5511939331390",
  /* como o telefone aparece escrito na tela */
  telefoneExibicao: "(11) 93933-1390",
  email: "contato@jbmotorsport.com.br",
  endereco: "Rua São João, 246B — Jordanopolis",
  cidade: "Arujá",
  estado: "SP",
  cep: "07411-185",
  instagram: "https://www.instagram.com/injecaodesprogramavel/"
  /* horários de atendimento e mensagem padrão do WhatsApp:
     chaves "site.hours" e "site.defaultMsg" em content/pt.js e en.js */
};

(function () {
  var S = window.SITE;

  /* monta o link do WhatsApp com mensagem pré-preenchida */
  window.waLink = function (msg) {
    return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(msg || window.t("site.defaultMsg"));
  };

  function fill() {
    /* textos: <span data-site="telefone"></span> */
    document.querySelectorAll("[data-site]").forEach(function (el) {
      var k = el.getAttribute("data-site");
      var v = {
        telefone: S.telefoneExibicao,
        email: S.email,
        endereco: S.endereco,
        cidade: S.cidade,
        estado: S.estado,
        cep: S.cep,
        cidadeUf: S.cidade + " — " + S.estado,
        enderecoCompleto: S.endereco + " · " + S.cidade + " — " + S.estado
      }[k];
      if (v) el.textContent = v;
    });

    /* links diretos */
    document.querySelectorAll('[data-href="email"]').forEach(function (a) {
      a.href = "mailto:" + S.email;
    });
    document.querySelectorAll('[data-href="tel"]').forEach(function (a) {
      a.href = "tel:+" + S.whatsapp;
    });
    document.querySelectorAll('[data-href="instagram"]').forEach(function (a) {
      a.href = S.instagram;
      a.target = "_blank";
      a.rel = "noopener";
    });
    document.querySelectorAll('[data-href="maps"]').forEach(function (a) {
      a.href = "https://www.google.com/maps/search/?api=1&query=" +
        encodeURIComponent(S.endereco + ", " + S.cidade + " - " + S.estado);
      a.target = "_blank";
      a.rel = "noopener";
    });

    /* qualquer elemento com data-wa vira link de WhatsApp;
       data-wa pode conter a mensagem específica daquele botão */
    document.querySelectorAll("[data-wa]").forEach(function (el) {
      var msg = el.getAttribute("data-wa");
      var href = window.waLink(msg && msg.trim() ? msg : null);
      if (el.tagName === "A") {
        el.href = href;
        el.target = "_blank";
        el.rel = "noopener";
      } else if (!el._waBound) {
        el._waBound = true;
        el.addEventListener("click", function () {
          var m = el.getAttribute("data-wa");
          window.open(window.waLink(m && m.trim() ? m : null), "_blank", "noopener");
        });
      }
    });

    /* tabela de horários */
    var box = document.getElementById("hoursBox");
    if (box) {
      box.innerHTML = window.t("site.hours", []).map(function (h) {
        return '<div><span class="hd">' + h[0] + '</span><span class="hv">' + h[1] + '</span></div>';
      }).join("");
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fill);
  } else {
    fill();
  }
  /* trocou o idioma: refaz links do WhatsApp e horários */
  document.addEventListener("langchange", fill);
})();

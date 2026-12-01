/* ============================================================
   JB Motorsport — idiomas (Português / English)
   ------------------------------------------------------------
   NÃO precisa mexer neste arquivo para trocar textos.
   Os textos ficam em:  content/pt.js  e  content/en.js

   Como funciona:
   - No HTML, cada texto traduzível tem  data-i18n="chave".
     Este script troca o conteúdo do elemento pelo texto da
     chave no idioma escolhido (content/pt.js ou content/en.js).
   - data-i18n-attr="aria-label:chave;placeholder:outra"  traduz
     atributos (placeholder, aria-label...).
   - data-i18n-wa="chave"  traduz a mensagem pré-pronta do WhatsApp.
   - Título e descrição da página (Google) vêm das chaves
     "<pagina>.meta.title" e "<pagina>.meta.description".
   - O idioma escolhido fica salvo no navegador do visitante.
     Dá para forçar com ?lang=en ou ?lang=pt na URL.
   - Se faltar uma chave no inglês, aparece o texto em português.
   ============================================================ */
(function () {
  var STORE = "jb-lang";
  var DEFAULT = "pt";
  var SUPPORTED = ["pt", "en"];
  var dict = window.I18N || {};

  function pickLang() {
    var q = /[?&]lang=(pt|en)/.exec(location.search);
    if (q) return q[1];
    try {
      var s = localStorage.getItem(STORE);
      if (s && SUPPORTED.indexOf(s) !== -1) return s;
    } catch (e) {}
    return DEFAULT;
  }

  window.LANG = pickLang();

  /* t("chave") -> texto no idioma atual (cai para PT se faltar) */
  window.t = function (key, fallback) {
    var cur = dict[window.LANG];
    if (cur && Object.prototype.hasOwnProperty.call(cur, key)) return cur[key];
    var pt = dict.pt;
    if (pt && Object.prototype.hasOwnProperty.call(pt, key)) return pt[key];
    return fallback === undefined ? key : fallback;
  };

  function setMeta(sel, attr, val) {
    var el = document.querySelector(sel);
    if (el && val) el.setAttribute(attr, val);
  }

  function apply() {
    var lang = window.LANG;
    document.documentElement.lang = lang === "en" ? "en" : "pt-BR";

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      var v = window.t(key, null);
      if (typeof v === "string") el.innerHTML = v;
    });

    document.querySelectorAll("[data-i18n-attr]").forEach(function (el) {
      el.getAttribute("data-i18n-attr").split(";").forEach(function (pair) {
        var i = pair.indexOf(":");
        if (i < 0) return;
        var v = window.t(pair.slice(i + 1), null);
        if (typeof v === "string") el.setAttribute(pair.slice(0, i), v);
      });
    });

    document.querySelectorAll("[data-i18n-wa]").forEach(function (el) {
      var v = window.t(el.getAttribute("data-i18n-wa"), null);
      if (typeof v === "string") el.setAttribute("data-wa", v);
    });

    var page = document.documentElement.getAttribute("data-page");
    if (page) {
      var title = window.t(page + ".meta.title", null);
      var desc = window.t(page + ".meta.description", null);
      if (title) {
        document.title = title;
        setMeta('meta[property="og:title"]', "content", title);
      }
      if (desc) {
        setMeta('meta[name="description"]', "content", desc);
        setMeta('meta[property="og:description"]', "content", desc);
      }
      setMeta('meta[property="og:locale"]', "content", lang === "en" ? "en_US" : "pt_BR");
    }

    document.querySelectorAll("[data-lang]").forEach(function (b) {
      var on = b.getAttribute("data-lang") === lang;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", on ? "true" : "false");
    });

    document.dispatchEvent(new CustomEvent("langchange", { detail: lang }));
  }

  window.setLang = function (lang) {
    if (SUPPORTED.indexOf(lang) === -1 || lang === window.LANG) return;
    window.LANG = lang;
    try { localStorage.setItem(STORE, lang); } catch (e) {}
    apply();
  };

  document.addEventListener("click", function (e) {
    var b = e.target.closest && e.target.closest("[data-lang]");
    if (b) window.setLang(b.getAttribute("data-lang"));
  });

  apply();
})();

#!/usr/bin/env python3
"""
JB Motorsport — script de manutenção (OPCIONAL).

O site funciona sem rodar nada: os textos vêm de content/pt.js e content/en.js
e são aplicados pelo navegador. Este script só serve para:

  1) Reinjetar o MENU e o RODAPÉ em todas as páginas (marcadores
     <!--#NAV#--> e <!--#FOOTER#-->). Se você mudar o menu/rodapé aqui,
     rode de novo.
  2) Copiar os textos de content/pt.js para dentro do HTML (texto "de
     reserva" que o Google e navegadores sem JavaScript enxergam).
     Rode depois de editar o content/pt.js se quiser o HTML sincronizado.

Como rodar (na pasta do site):   python3 build-partials.py
"""
import json, pathlib, re
from html.parser import HTMLParser

ROOT = pathlib.Path(__file__).resolve().parent

# ---------------------------------------------------------------- páginas
# arquivo -> chave do texto do menu. A ORDEM daqui é a ordem do menu do celular.
ORDER = [
    ("index.html",             "nav.home"),
    ("zf8hp.html",             "nav.zf"),
    ("integracao-can.html",    "nav.can"),
    ("servicos.html",          "nav.servicos"),
    ("projetos.html",          "nav.projetos"),
    ("monte-seu-projeto.html", "nav.monte"),
    ("parceiros.html",         "nav.parceiros"),
    ("faq.html",               "nav.faq"),
    ("contato.html",           "nav.contato"),
]
# links da barra do computador (os outros ficam no menu do celular e no rodapé)
DESKTOP = ["zf8hp.html", "integracao-can.html", "servicos.html", "projetos.html", "parceiros.html", "contato.html"]


def url(fname):
    return "/" if fname == "index.html" else "/" + fname[:-5]


# ---------------------------------------------------------------- textos PT
def load_pt():
    """Lê content/pt.js (JS com comentários //) e devolve um dict."""
    raw = (ROOT / "content" / "pt.js").read_text(encoding="utf-8")
    body = raw[raw.index("window.I18N.pt") + len("window.I18N.pt"):]
    body = body[body.index("{"):]
    lines = [l for l in body.split("\n") if not l.strip().startswith("//")]
    body = "\n".join(lines).strip().rstrip(";")
    body = re.sub(r",(\s*[}\]])", r"\1", body)  # vírgula sobrando no fim
    return json.loads(body)


PT = load_pt()


def T(key):
    return PT[key]


def tx(key, tag_attrs=""):
    """atributo data-i18n + texto em PT (para uso dentro de f-strings)."""
    return f'data-i18n="{key}"'


WA_ICON = ('<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M17.5 14.4c-.3-.2-1.7-.9-2-1-.3-.1-.5-.1-.7.2'
           '-.2.3-.7 1-.9 1.1-.2.2-.3.2-.6.1-.3-.2-1.2-.5-2.3-1.4-.9-.8-1.4-1.7-1.6-2-.2-.3 0-.5.1-.6l.5-.5c.1-.2.2-.3.3-.5'
           ' 0-.2 0-.4 0-.5 0-.2-.7-1.6-.9-2.2-.2-.5-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.1.2 2.1'
           ' 3.2 5 4.4.7.3 1.2.5 1.7.6.7.2 1.3.2 1.8.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 0'
           ' 0-8.6 15L2 22l5.2-1.4A10 10 0 1 0 12 2z"/></svg>')

# Marca original da JB Motorsport: duas barras inclinadas (azul e prata),
# "JB Motorsport" em itálico e o slogan embaixo.
LOGO = '<span class="brand-mark" aria-hidden="true"><span></span><span></span></span>'


def brand_text(sub=True):
    s = f'<span class="brand-sub" data-i18n="brand.slogan">{T("brand.slogan")}</span>' if sub else ""
    return f'<span class="brand-text"><span class="brand-jb">JB Motorsport</span>{s}</span>'


LANG_TOGGLE = ('<div class="lang-toggle" role="group" aria-label="{aria}" data-i18n-attr="aria-label:nav.langAria">'
               '<button type="button" data-lang="pt">PT</button><span aria-hidden="true">/</span>'
               '<button type="button" data-lang="en">EN</button></div>')


# ---------------------------------------------------------------- MENU
def nav(current):
    keys = dict(ORDER)
    links = "\n    ".join(
        '<a href="{h}"{cls} data-i18n="{k}">{t}</a>'.format(
            h=url(f), k=keys[f], t=T(keys[f]), cls=' class="active" aria-current="page"' if f == current else "")
        for f in DESKTOP)
    mlinks = "\n  ".join(
        '<a class="mm-link" href="{h}" data-i18n="{k}">{t}</a>'.format(h=url(f), k=k, t=T(k))
        for f, k in ORDER)
    return f'''<a class="sr-only" href="#conteudo" data-i18n="nav.skip">{T("nav.skip")}</a>
<header class="site-nav" id="siteNav">
  <a href="/" class="brand" aria-label="{T("nav.homeAria")}" data-i18n-attr="aria-label:nav.homeAria">{LOGO}{brand_text()}</a>
  <nav class="nav-links" aria-label="{T("nav.mainAria")}" data-i18n-attr="aria-label:nav.mainAria">
    {links}
  </nav>
  <div class="nav-right">
    {LANG_TOGGLE.format(aria=T("nav.langAria"))}
    <a href="#" class="whats-btn" data-wa="">{WA_ICON}<span data-i18n="nav.whatsapp">{T("nav.whatsapp")}</span></a>
    <button class="nav-burger" id="burgerBtn" aria-label="{T("nav.openMenu")}" data-i18n-attr="aria-label:nav.openMenu" aria-expanded="false" aria-controls="mobileMenu"><span></span><span></span><span></span></button>
  </div>
</header>

<div class="mobile-menu" id="mobileMenu">
  <div class="mm-head">
    <a href="/" class="brand">{LOGO}{brand_text()}</a>
    <button class="close-btn" id="closeMenu" aria-label="{T("nav.closeMenu")}" data-i18n-attr="aria-label:nav.closeMenu">&times;</button>
  </div>
  {mlinks}
  <div class="mm-foot">
    <a href="#" class="btn btn-night" data-wa="">{WA_ICON}<span data-i18n="nav.whatsapp">{T("nav.whatsapp")}</span></a>
    <div class="mm-contact">
      <a href="#" data-href="tel" data-site="telefone">(11) 93933-1390</a><br>
      <span data-site="cidadeUf">Arujá — SP</span>
    </div>
  </div>
</div>'''


# ---------------------------------------------------------------- RODAPÉ
def footer():
    return f'''<footer class="site-footer" data-chapter="dark">
  <div class="f-row">
    <div class="f-brand">
      <a href="/" class="brand brand-lg" aria-label="{T("nav.homeAria")}" data-i18n-attr="aria-label:nav.homeAria">{LOGO}{brand_text()}</a>
    <div class="f-places">
      <a href="#" data-wa=""><span data-site="telefone">(11) 93933-1390</span></a>
      <a href="#" data-href="email" data-site="email">contato@jbmotorsport.com.br</a>
      <a href="#" data-href="instagram">@injecaodesprogramavel</a>
      <a href="#" data-href="maps" class="addr"><span data-site="endereco">Rua São João, 246B — Jordanopolis</span>, <span data-site="cidadeUf">Arujá — SP</span></a>
    </div>
    </div>
    <div class="f-cols">
      <div class="f-col">
        <h2 data-i18n="footer.h.zf">{T("footer.h.zf")}</h2>
        <a href="/zf8hp" data-i18n="footer.zf1">{T("footer.zf1")}</a>
        <a href="/zf8hp#calculadora" data-i18n="footer.zf2">{T("footer.zf2")}</a>
        <a href="/zf8hp#perguntas" data-i18n="footer.zf3">{T("footer.zf3")}</a>
      </div>
      <div class="f-col">
        <h2 data-i18n="footer.h.services">{T("footer.h.services")}</h2>
        <a href="/servicos" data-i18n="footer.s1">{T("footer.s1")}</a>
        <a href="/servicos" data-i18n="footer.s2">{T("footer.s2")}</a>
        <a href="/servicos" data-i18n="footer.s3">{T("footer.s3")}</a>
        <a href="/servicos" data-i18n="footer.s4">{T("footer.s4")}</a>
      </div>
      <div class="f-col">
        <h2 data-i18n="footer.h.company">{T("footer.h.company")}</h2>
        <a href="/projetos" data-i18n="nav.projetos">{T("nav.projetos")}</a>
        <a href="/monte-seu-projeto" data-i18n="nav.monte">{T("nav.monte")}</a>
        <a href="/parceiros" data-i18n="nav.parceiros">{T("nav.parceiros")}</a>
        <a href="/faq" data-i18n="footer.faq">{T("footer.faq")}</a>
        <a href="/contato" data-i18n="nav.contato">{T("nav.contato")}</a>
      </div>
    </div>
  </div>
  <nav class="f-links" aria-label="{T("footer.l.aria")}" data-i18n-attr="aria-label:footer.l.aria">
    <a href="/faq" data-i18n="footer.l.faq">{T("footer.l.faq")}</a>
    <a href="/privacidade" data-i18n="footer.l.priv">{T("footer.l.priv")}</a>
    <a href="/termos-de-uso" data-i18n="footer.l.terms">{T("footer.l.terms")}</a>
    <a href="/garantia" data-i18n="footer.l.warranty">{T("footer.l.warranty")}</a>
    <a href="/termos-de-utilizacao" data-i18n="footer.l.use">{T("footer.l.use")}</a>
    <a href="/recomendacoes-de-uso" data-i18n="footer.l.recs">{T("footer.l.recs")}</a>
  </nav>
  <div class="f-legal">
    <span>&copy; <span id="yr">2026</span> JB Motorsport. <span data-i18n="footer.rights">{T("footer.rights")}</span> <span class="f-sep" aria-hidden="true">|</span> <span data-i18n="footer.dev">{T("footer.dev")}</span></span>
    <span data-i18n="footer.hours">{T("footer.hours")}</span>
    <a href="#conteudo" data-i18n="footer.top">{T("footer.top")}</a>
  </div>
</footer>

<a href="#" class="wa-float" data-wa="" aria-label="{T("nav.whatsapp")}" data-i18n-attr="aria-label:nav.whatsapp">{WA_ICON}</a>
<script>document.getElementById('yr').textContent=new Date().getFullYear();</script>'''


# ------------------------------------------------- achar elementos no HTML
class _Range(HTMLParser):
    """Guarda (inicio_interno, fim_interno, atributos) de cada elemento."""
    VOID = {"br", "img", "input", "meta", "link", "hr"}

    def __init__(self, text):
        super().__init__(convert_charrefs=False)
        self.text, self.lo, self.stack, self.found = text, [0], [], []
        for m in re.finditer("\n", text):
            self.lo.append(m.end())

    def _off(self):
        l, c = self.getpos()
        return self.lo[l - 1] + c

    def handle_starttag(self, tag, attrs):
        if tag in self.VOID:
            return
        st = self._off()
        self.stack.append((tag, dict(attrs), st + len(self.get_starttag_text())))

    def handle_endtag(self, tag):
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                t, attrs, istart = self.stack[i]
                del self.stack[i:]
                self.found.append((istart, self._off(), attrs))
                return


def sync_pt(html):
    """Escreve o texto PT de content/pt.js dentro de cada [data-i18n]."""
    p = _Range(html)
    p.feed(html)
    edits = [(a, b, PT[at["data-i18n"]]) for a, b, at in p.found
             if "data-i18n" in at and at["data-i18n"] in PT and isinstance(PT[at["data-i18n"]], str)]
    for a, b, new in sorted(edits, reverse=True):
        html = html[:a] + new + html[b:]
    # <title> e meta description
    page = re.search(r'<html[^>]*data-page="([^"]+)"', html)
    if page:
        pg = page.group(1)
        if f"{pg}.meta.title" in PT:
            html = re.sub(r"<title>.*?</title>", lambda m: f"<title>{PT[pg + '.meta.title']}</title>", html, count=1, flags=re.S)
            html = re.sub(r'(<meta property="og:title" content=")[^"]*(")', lambda m: m.group(1) + PT[pg + ".meta.title"].replace('"', "&quot;") + m.group(2), html, count=1)
        if f"{pg}.meta.description" in PT:
            d = PT[pg + ".meta.description"].replace('"', "&quot;")
            html = re.sub(r'(<meta name="description" content=")[^"]*(")', lambda m: m.group(1) + d + m.group(2), html, count=1)
    return html


# ---------------------------------------------------------------- principal
EXTRA = [(f, None) for f in ("privacidade.html", "termos-de-uso.html", "garantia.html", "termos-de-utilizacao.html", "recomendacoes-de-uso.html")]
for fname, _ in ORDER + EXTRA:
    path = ROOT / fname
    html = path.read_text(encoding="utf-8")
    html = re.sub(r"<!--#NAV#-->.*?<!--#/NAV#-->", "<!--#NAV#-->", html, flags=re.S)
    html = re.sub(r"<!--#FOOTER#-->.*?<!--#/FOOTER#-->", "<!--#FOOTER#-->", html, flags=re.S)
    html = html.replace("<!--#NAV#-->", "<!--#NAV#-->\n" + nav(fname) + "\n<!--#/NAV#-->")
    html = html.replace("<!--#FOOTER#-->", "<!--#FOOTER#-->\n" + footer() + "\n<!--#/FOOTER#-->")
    html = sync_pt(html)
    path.write_text(html, encoding="utf-8")
    print("ok", fname)

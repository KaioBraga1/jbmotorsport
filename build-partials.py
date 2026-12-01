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
# arquivo -> (chave do texto do menu, ...). A ORDEM daqui é a ordem do menu.
ORDER = [
    ("index.html",             "nav.home"),
    ("projetos.html",          "nav.projetos"),
    ("servicos.html",          "nav.servicos"),
    ("monte-seu-projeto.html", "nav.monte"),
    ("faq.html",               "nav.faq"),
    ("contato.html",           "nav.contato"),
]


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

LANG_TOGGLE = ('<div class="lang-toggle" role="group" aria-label="{aria}" data-i18n-attr="aria-label:nav.langAria">'
               '<button type="button" data-lang="pt">PT</button><span aria-hidden="true">/</span>'
               '<button type="button" data-lang="en">EN</button></div>')


# ---------------------------------------------------------------- MENU
def nav(current):
    links = "\n    ".join(
        '<a href="{h}"{cls} data-i18n="{k}">{t}</a>'.format(
            h=h, k=k, t=T(k), cls=' class="active" aria-current="page"' if h == current else "")
        for h, k in ORDER)
    mlinks = "\n  ".join(
        '<a class="mm-link" href="{h}"><span class="mm-t" data-i18n="{k}">{t}</span><span>0{i}</span></a>'.format(
            h=h, k=k, t=T(k), i=i + 1)
        for i, (h, k) in enumerate(ORDER))
    return f'''<a class="sr-only" href="#conteudo" data-i18n="nav.skip">{T("nav.skip")}</a>
<nav class="site-nav">
  <a href="index.html" class="brand" aria-label="{T("nav.homeAria")}" data-i18n-attr="aria-label:nav.homeAria">
    <div class="brand-mark" aria-hidden="true"><span></span><span></span></div>
    <div class="brand-text">
      <span class="brand-jb">JB Motorsport</span>
      <span class="brand-sub" data-i18n="brand.slogan">{T("brand.slogan")}</span>
    </div>
  </a>
  <div class="nav-links">
    {links}
  </div>
  <div class="nav-right">
    {LANG_TOGGLE.format(aria=T("nav.langAria"))}
    <a href="#" class="whats-btn" data-wa="">{WA_ICON}<span data-i18n="nav.whatsapp">{T("nav.whatsapp")}</span></a>
    <button class="nav-burger" id="burgerBtn" aria-label="{T("nav.openMenu")}" data-i18n-attr="aria-label:nav.openMenu" aria-expanded="false"><span></span><span></span><span></span></button>
  </div>
</nav>

<div class="mobile-menu" id="mobileMenu">
  <div class="mm-head">
    <div class="brand">
      <div class="brand-mark" aria-hidden="true"><span></span><span></span></div>
      <div class="brand-text"><span class="brand-jb">JB Motorsport</span></div>
    </div>
    <button class="close-btn" id="closeMenu" aria-label="{T("nav.closeMenu")}" data-i18n-attr="aria-label:nav.closeMenu">&times;</button>
  </div>
  {mlinks}
  <div class="mm-foot">
    <a href="#" class="btn btn-wa" data-wa="">{WA_ICON}<span data-i18n="nav.whatsapp">{T("nav.whatsapp")}</span></a>
    <div class="mm-contact">
      <a href="#" data-href="tel" data-site="telefone">(11) 93933-1390</a><br>
      <a href="#" data-href="email" data-site="email">contato@jbmotorsport.com.br</a><br>
      <span data-site="cidadeUf">São Paulo — SP</span>
    </div>
  </div>
</div>'''


# ---------------------------------------------------------------- RODAPÉ
def footer():
    return f'''<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">

      <div class="footer-col">
        <a href="index.html" class="brand" style="margin-bottom:14px;">
          <div class="brand-mark" aria-hidden="true"><span></span><span></span></div>
          <div class="brand-text">
            <span class="brand-jb">JB Motorsport</span>
            <span class="brand-sub" data-i18n="brand.slogan">{T("brand.slogan")}</span>
          </div>
        </a>
        <p data-i18n="footer.about">{T("footer.about")}</p>
        <p class="tagline" style="margin-top:14px;" data-i18n="footer.brandsLine">{T("footer.brandsLine")}</p>
      </div>

      <div class="footer-col">
        <h4 data-i18n="footer.h.nav">{T("footer.h.nav")}</h4>
        <a href="index.html" data-i18n="nav.home">{T("nav.home")}</a>
        <a href="projetos.html" data-i18n="nav.projetos">{T("nav.projetos")}</a>
        <a href="servicos.html" data-i18n="nav.servicos">{T("nav.servicos")}</a>
        <a href="monte-seu-projeto.html" data-i18n="nav.monte">{T("nav.monte")}</a>
        <a href="faq.html" data-i18n="footer.faq">{T("footer.faq")}</a>
        <a href="contato.html" data-i18n="nav.contato">{T("nav.contato")}</a>
      </div>

      <div class="footer-col">
        <h4 data-i18n="footer.h.services">{T("footer.h.services")}</h4>
        <a href="servicos.html" data-i18n="footer.s1">{T("footer.s1")}</a>
        <a href="servicos.html" data-i18n="footer.s2">{T("footer.s2")}</a>
        <a href="servicos.html" data-i18n="footer.s3">{T("footer.s3")}</a>
        <a href="servicos.html" data-i18n="footer.s4">{T("footer.s4")}</a>
        <a href="servicos.html" data-i18n="footer.s5">{T("footer.s5")}</a>
        <a href="servicos.html" data-i18n="footer.s6">{T("footer.s6")}</a>
      </div>

      <div class="footer-col">
        <h4 data-i18n="footer.h.contact">{T("footer.h.contact")}</h4>
        <a href="#" data-wa=""><span data-i18n="footer.waLabel">{T("footer.waLabel")}</span> <span data-site="telefone">(11) 93933-1390</span></a>
        <a href="#" data-href="email" data-site="email">contato@jbmotorsport.com.br</a>
        <a href="#" data-href="maps"><span data-site="endereco">Rua Exemplo, 000</span></a>
        <a href="#" data-href="maps"><span data-site="cidadeUf">São Paulo — SP</span></a>
        <a href="#" data-href="instagram">Instagram</a>
        <p style="margin-top:12px;font-size:12px;" data-i18n="footer.hours">{T("footer.hours")}</p>
      </div>

    </div>
    <div class="footer-bottom">
      <span>&copy; <span id="yr">2026</span> <span data-i18n="footer.copyright">{T("footer.copyright")}</span></span>
      <span><span data-i18n="footer.bottomRight">{T("footer.bottomRight")}</span> <span data-site="cidadeUf">São Paulo — SP</span></span>
    </div>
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
for fname, _ in ORDER:
    path = ROOT / fname
    html = path.read_text(encoding="utf-8")
    html = re.sub(r"<!--#NAV#-->.*?<!--#/NAV#-->", "<!--#NAV#-->", html, flags=re.S)
    html = re.sub(r"<!--#FOOTER#-->.*?<!--#/FOOTER#-->", "<!--#FOOTER#-->", html, flags=re.S)
    html = html.replace("<!--#NAV#-->", "<!--#NAV#-->\n" + nav(fname) + "\n<!--#/NAV#-->")
    html = html.replace("<!--#FOOTER#-->", "<!--#FOOTER#-->\n" + footer() + "\n<!--#/FOOTER#-->")
    html = sync_pt(html)
    path.write_text(html, encoding="utf-8")
    print("ok", fname)

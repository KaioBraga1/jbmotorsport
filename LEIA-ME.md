# JB Motorsport — Guia de edição do site

Site estático (HTML + CSS + JS). Não precisa instalar nada: dá para abrir o
`index.html` direto no navegador ou subir a pasta inteira em qualquer hospedagem.

Idiomas: **Português** e **English** (botão `PT / EN` no topo de todas as páginas).

---

## 1. Onde mudar cada coisa

| O que você quer mudar | Arquivo |
|---|---|
| **Qualquer texto** (títulos, descrições, FAQ, serviços, níveis de projeto, rodapé, menu) em **português** | `content/pt.js` |
| Os mesmos textos em **inglês** | `content/en.js` |
| **Marcas** — seção "Instalador oficial" e a faixa que rola na home | `content/brands.js` |
| **Slogan** ("CAR SWAP ENGINEERING") | `content/pt.js` e `content/en.js` → chave `"brand.slogan"` |
| Telefone, WhatsApp, e-mail, endereço, Instagram | `js/site.js` (bloco `window.SITE` no topo) |
| Horário de atendimento e mensagem padrão do WhatsApp | `content/pt.js` / `en.js` → chaves `"site.hours"` e `"site.defaultMsg"` |
| Fotos dos projetos | pasta `img/projetos/` (+ os cards em `projetos.html` e `index.html`) |
| Cores, fontes, espaçamentos | `css/style.css` (variáveis `:root` no topo) |

---

## 2. Como editar um texto (passo a passo)

1. Abra `content/pt.js` num editor de texto (VS Code, Bloco de Notas, etc.).
2. Use **Ctrl+F** (Cmd+F no Mac) e procure um pedaço do texto que aparece no site.
3. Você vai ver uma linha assim:

   ```js
   "home.02-da-bancada.04-chicote-sob-medida": "Chicote sob medida",
   ```

   - **Esquerda dos dois pontos** = a *chave* (identificador). **Não mude.**
   - **Direita** (entre aspas) = o texto que aparece no site. **É isso que você edita.**
   - Mantenha as aspas e a **vírgula no final da linha**.
4. Abra `content/en.js`, procure a **mesma chave** e edite a versão em inglês.
5. Salve e recarregue o site (F5).

### Dicas de formatação dentro do texto

- Quebra de linha em título: `<br>` → `"Da bancada ao motor<br>rodando redondo"`
- Negrito: `<strong>texto</strong>` ou `<b>texto</b>`
- Aspas dentro do texto: use `\"` ou aspas curvas “ ”
- Link no meio do texto: `<a href="contato.html" class="link">fale conosco</a>`
- Se faltar uma chave no `en.js`, o site mostra o texto em português (não quebra).

### Como o arquivo está organizado

O `pt.js` está dividido em blocos com comentários (`// ====`), na mesma ordem
das páginas: **COMUM** (menu/rodapé) → **Home** → **Projetos** → **Serviços** →
**Monte seu Projeto** → **FAQ** → **Contato**. A chave começa com o nome da
página (`home.`, `servicos.`, `faq.`...), seguida do bloco da página e de um
resumo das primeiras palavras do texto — por isso dá para achar pelo Ctrl+F.

---

## 3. Adicionar / remover itens

### Marcas (Instalador oficial)
Abra `content/brands.js`:

```js
installers: [
  { name: "MaxxECU",  logo: "" },
  { name: "FuelTech", logo: "" },
  ...
]
```

- **Adicionar:** copie uma linha, cole embaixo e troque o nome.
- **Remover:** apague a linha.
- **Ordem:** mova a linha.
- **Logo:** salve a imagem em `img/marcas/` e preencha `logo: "img/marcas/fueltech.png"`.

> Deixe na lista apenas marcas das quais a JB é realmente instaladora oficial.

### Pergunta no FAQ
Em `faq.html`, copie um bloco `<div class="acc-item"> ... </div>`, cole embaixo
e troque as chaves `data-i18n="..."` por novas (ex.: `faq.nova.01-pergunta`,
`faq.nova.02-resposta`). Depois crie essas chaves em `pt.js` e `en.js`.

### Foto de projeto
1. Coloque a foto em `img/projetos/` (JPG, ideal ≤ 400 KB).
2. Em `projetos.html`, copie um bloco `<article class="pcard-photo pcard show"> ... </article>`
   e troque `src`, `alt`, o nome (`<h3>`) e a categoria (`data-cat`).
   Categorias dos filtros: `street`, `turbo`, `drift`, `track`, `swap`.
3. Crie as chaves de texto do nome em `pt.js`/`en.js` (ou escreva o nome direto no `<h3>`, sem `data-i18n`, pois nome de carro não muda de idioma).

---

## 4. Se mudar menu ou rodapé (opcional)

O menu e o rodapé aparecem em todas as páginas. Os **textos** deles ficam em
`content/pt.js` (chaves `nav.*` e `footer.*`). Para mudar a **estrutura** (incluir
um link novo, por exemplo) edite `build-partials.py` e rode, na pasta do site:

```
python3 build-partials.py
```

Esse comando também copia os textos de `pt.js` para dentro dos HTML (texto de
reserva para o Google e navegadores sem JavaScript). **Não é obrigatório** rodar
para os textos aparecerem — o navegador já lê `pt.js`/`en.js`.

---

## 5. Estrutura de pastas

```
index.html · projetos.html · servicos.html
monte-seu-projeto.html · faq.html · contato.html
content/
  pt.js        ← textos em português (EDITE AQUI)
  en.js        ← textos em inglês    (EDITE AQUI)
  brands.js    ← marcas              (EDITE AQUI)
js/
  site.js      ← telefone, e-mail, endereço
  i18n.js      ← troca de idioma (não precisa mexer)
  installers.js, nav.js, map.js (não precisa mexer)
css/style.css  ← visual
img/projetos/  ← fotos
build-partials.py  ← script opcional (menu/rodapé)
```

## 6. Antes de publicar

- Troque o telefone/WhatsApp/endereço em `js/site.js` (hoje são dados de exemplo).
- Atualize também o bloco JSON-LD (`<script type="application/ld+json">`) no
  `<head>` de `index.html` e `contato.html` com os mesmos dados (é o que o Google lê).
- Confira `sitemap.xml` e `robots.txt` com o domínio final.

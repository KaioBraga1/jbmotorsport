// ====================================================================
//  TEXTOS DO SITE — PORTUGUÊS (pt)
// ====================================================================
//  Este é o arquivo que o dono do site edita para mudar QUALQUER texto.
//
//  COMO EDITAR
//   1. Procure (Ctrl+F / Cmd+F) o trecho do texto que quer mudar.
//   2. Altere SOMENTE o que está entre aspas, depois dos dois pontos.
//      "chave.do.texto": "ESTE TEXTO AQUI É O QUE APARECE NO SITE",
//   3. NÃO mude a chave (o nome à esquerda) e NÃO apague a vírgula no fim.
//   4. Para quebrar linha dentro de um título use <br>.
//      Para negrito use <strong>texto</strong> ou <b>texto</b>.
//   5. Se precisar de aspas dentro do texto, use \" (barra + aspas)
//      ou use aspas curvas “ ”.
//   6. A versão em inglês é o arquivo en.js (mesmas chaves). Se mudar
//      aqui, mude lá também.
//
//  Telefone, e-mail e endereço NÃO ficam aqui: estão em js/site.js.
//  As marcas (instaladores oficiais) ficam em content/brands.js.
//  Leia o arquivo LEIA-ME.md na raiz do projeto para o passo a passo.
// ====================================================================
window.I18N = window.I18N || {};
window.I18N.pt = {

  // ======================================================================
  // COMUM A TODAS AS PÁGINAS (menu, rodapé, WhatsApp, horários)
  // ======================================================================
  "brand.slogan": "CAR SWAP ENGINEERING",
  "nav.skip": "Pular para o conteúdo",
  "nav.homeAria": "JB Motorsport — página inicial",
  "nav.home": "Home",
  "nav.projetos": "Projetos",
  "nav.servicos": "Serviços",
  "nav.monte": "Monte seu Projeto",
  "nav.faq": "FAQ",
  "nav.contato": "Contato",
  "nav.whatsapp": "Falar no WhatsApp",
  "nav.openMenu": "Abrir menu",
  "nav.closeMenu": "Fechar menu",
  "nav.langAria": "Idioma",
  "footer.about": "Preparação eletrônica automotiva: chicote sob medida, instalação e calibração de injeção programável para carros preparados de rua, pista e competição.",
  "footer.brandsLine": "FUELTECH · MAXXECU · ECUMASTER · PANDOO · INJEPRO · MEGASQUIRT · TURBOLAMIK · OCTTANE · IGNITRON",
  "footer.h.nav": "Navegação",
  "footer.h.services": "Serviços",
  "footer.h.contact": "Contato",
  "footer.faq": "Perguntas frequentes",
  "footer.s1": "Chicote sob medida",
  "footer.s2": "Calibração de injeção",
  "footer.s3": "Instalação de injeção programável",
  "footer.s4": "Diagnóstico elétrico",
  "footer.s5": "Dinamômetro",
  "footer.s6": "Consultoria técnica",
  "footer.hours": "Seg a sex 08h–18h · Sáb 08h–12h<br>Atendimento com agendamento.",
  "footer.copyright": "JB Motorsport — Preparação eletrônica de alta performance",
  "footer.bottomRight": "Chicote sob medida · Injeção programável ·",
  "footer.waLabel": "WhatsApp ·",
  "site.defaultMsg": "Olá! Vim pelo site da JB Motorsport e quero falar sobre um projeto de chicote / injeção programável.",
  "site.hours": [["Segunda a sexta", "08h — 18h"], ["Sábado", "08h — 12h"], ["Domingo e feriados", "Fechado"]],

  // ======================================================================
  // PÁGINA INICIAL (index.html)
  // ======================================================================

  // --- bloco: meta
  "home.meta.title": "JB Motorsport — Chicote Sob Medida e Calibração de Injeção Programável",
  "home.meta.description": "Chicote automotivo sob medida, instalação e calibração de injeção programável para carros preparados de rua, pista e competição. Trabalhamos com FuelTech, Octtane, Pandoo, MaxxECU, Injepro, Megasquirt, etc. Fale direto no WhatsApp.",

  // --- bloco: um-mapa
  "home.01-um-mapa.01-ign-main-mapa": "IGN MAIN — MAPA DE AVANÇO",
  "home.01-um-mapa.02-um-mapa-semburacos": "Um mapa sem<br>buracos, ponto a ponto",
  "home.01-um-mapa.03-chicote-sob-medida": "Chicote sob medida, instalação e <strong>calibração de injeção programável</strong> para carros preparados de rua, pista e competição.",
  "home.01-um-mapa.04-monte-seu-projeto": "Monte seu Projeto →",
  "home.01-um-mapa.05-passe-o-cursor": "Passe o cursor ou toque no mapa",
  "home.01-um-mapa.06-trabalhamos-com": "<span class=\"dot\"></span><span>TRABALHAMOS COM</span>",

  // --- bloco: da-bancada
  "home.02-da-bancada.01-preparacao-eletronica-automotiva": "Preparação eletrônica automotiva",
  "home.02-da-bancada.02-da-bancada-ao": "Da bancada ao motor<br>rodando redondo",
  "home.02-da-bancada.03-a-jb-motorsport": "A JB Motorsport é especializada em <strong>calibração de motores e câmbios standalone</strong>. Cada projeto sai daqui com fiação documentada e mapa acertado ponto a ponto — não com ajuste genérico copiado de outro carro.",
  "home.02-da-bancada.04-chicote-sob-medida": "Chicote sob medida",
  "home.02-da-bancada.05-construido-fio-a": "Construído fio a fio para a sua configuração exata de motor, sensores e ECU. Fio automotivo certificado e acabamentos de primeira linha.",
  "home.02-da-bancada.06-calibracao-de-injecao": "Calibração de injeção",
  "home.02-da-bancada.07-mapeamento-de-ignicao": "Mapeamento de ignição e combustível ajustado em dinamômetro, com log de validação. FuelTech, Octtane, Haltech, MaxxECU, ECUMaster, Megasquirt.",
  "home.02-da-bancada.08-cambio-zf8hp": "Câmbio ZF8HP",
  "home.02-da-bancada.09-trabalhamos-exclusivamente-com": "Trabalhamos exclusivamente com controles standalone para o ZF8HP — Turbolamik, MaxxECU, CANTCU e FuelTech. Integração total ao mapa de motor.",
  "home.02-da-bancada.10-dos-chicotes-entregues": "dos chicotes entregues com diagrama as-built",
  "home.02-da-bancada.11-plataformas-de-injecao": "plataformas de injeção programável atendidas",
  "home.02-da-bancada.12-dyno": "Dyno",
  "home.02-da-bancada.13-acerto-validado-em": "acerto validado em dinamômetro, não no “ouvido”",
  "home.02-da-bancada.14-br": "BR",
  "home.02-da-bancada.15-atendemos-clientes-de": "atendemos clientes de outras cidades e estados",
  "home.02-da-bancada.16-ver-todos-os": "Ver todos os serviços →",

  // --- bloco: conheca-nossos
  "home.03-conheca-nossos.01-builds-recentes": "Builds recentes",
  "home.03-conheca-nossos.02-conheca-nossos-projetos": "Conheça nossos projetos",
  "home.03-conheca-nossos.03-ver-todos": "Ver todos →",
  "home.03-conheca-nossos.04-toyota-gr-supra": "Toyota GR Supra",
  "home.03-conheca-nossos.05-chicote": "Chicote",
  "home.03-conheca-nossos.06-vw-gol": "VW Gol",
  "home.03-conheca-nossos.07-street": "Street",
  "home.03-conheca-nossos.08-fiat-147": "Fiat 147",
  "home.03-conheca-nossos.09-honda-civic": "Honda Civic",

  // --- bloco: ZF8HP (seção "Especialista em ZF8HP" da home)
  "home.zf8.kicker": "ZF8HP · Câmbio automático de 8 marchas",
  "home.zf8.title": "Especialista em ZF8HP<br>com controle standalone",
  "home.zf8.lead": "O câmbio mais usado nos swaps de alto nível do mundo, agora sem depender do módulo original. Instalamos, integramos e calibramos o ZF8HP com <strong>TCU standalone</strong>, conversando com a ECU do motor pela rede CAN, para trocas rápidas, previsíveis e feitas para o seu uso.",
  "home.zf8.chipsLabel": "Controles com que trabalhamos",
  "home.zf8.cta": "Falar sobre ZF8HP →",
  "home.zf8.ctaMsg": "Olá! Quero falar sobre um projeto com câmbio ZF8HP. Meu carro/motor é: ",
  "home.zf8.cta2": "Ver níveis de projeto",
  "home.zf8.f1t": "Controle standalone",
  "home.zf8.f1d": "O câmbio passa a ser comandado por um TCU dedicado, e não mais pelo módulo original do carro doador. Sem imobilizador, sem rede de fábrica e sem gambiarra para enganar o sistema.",
  "home.zf8.f2t": "Integração CAN universal",
  "home.zf8.f2d": "TCU, ECU do motor, painel e dash compartilham rotação, torque, TPS e marcha em tempo real pela rede CAN, seja qual for a plataforma de injeção do carro.",
  "home.zf8.f3t": "Projetos de nível superior",
  "home.zf8.f3d": "Swaps com ZF8HP em carros que nunca tiveram esse câmbio. Motor, câmbio, chicote, painel e rede CAN projetados juntos, como um sistema só, do diagrama à entrega.",
  "home.zf8.f4t": "Calibração de trocas",
  "home.zf8.f4d": "Pontos de troca, pressão das embreagens, tempo de troca e lock-up do conversor ajustados para o uso real do carro: rua, arrancada ou pista.",
  "home.zf8.f5t": "Seletor e paddle shift",
  "home.zf8.f5d": "Seletor original ou aftermarket, borboletas no volante e modos de condução — automático, sport e manual — configurados do seu jeito.",
  "home.zf8.f6t": "Proteções e telemetria",
  "home.zf8.f6d": "Limite de torque por marcha, proteção por temperatura do óleo e log de cada troca. Quando algo muda, o diagnóstico é feito por dado, não por tentativa.",

  // --- bloco: seu-carro
  "home.04-seu-carro.01-seu-carro-pode": "Seu carro pode ser<br>o próximo projeto",
  "home.04-seu-carro.02-manda-o-que": "Manda o que você tem hoje e onde quer chegar. A gente te diz o caminho — sem enrolação e sem formulário.",
  "home.04-seu-carro.03-falar-no-whatsapp": "Falar no WhatsApp",

  // --- bloco: extra
  "home.hero.canvasAria": "Mapa de ignição 3D interativo — avanço por RPM e carga",
  "home.hero.phrases": ["Cada ponto tem um motivo pra estar aí.", "Não existe acerto genérico. Existe o seu.", "É aqui que a maioria erra — e a gente não.", "Sem buraco no mapa. Sem desculpa no acerto.", "Isso não é estética. É resposta de motor.", "Ignição certa, motor inteiro.", "Achou um ponto interessante? Seu carro tem um também."],
  "home.installers.kicker": "Instalador oficial",
  "home.installers.title": "Instalador oficial das principais<br>injeções programáveis",
  "home.installers.lead": "A JB Motorsport atua como instaladora oficial das marcas abaixo: instalação, configuração e calibração feitas por quem trabalha com cada plataforma todo dia.",
  "home.installers.badge": "Instalador oficial",
  "home.installers.cta": "Perguntar sobre a minha ECU →",
  "home.installers.ctaMsg": "Olá! Vi que vocês são instaladores oficiais e quero saber sobre a injeção programável para o meu carro: ",
  "home.installers.note": "Não achou a marca da sua ECU? Pergunte — a lista cresce e muitas plataformas atendemos sob consulta.",

  // ======================================================================
  // PÁGINA PROJETOS (projetos.html)
  // ======================================================================

  // --- bloco: meta
  "projetos.meta.title": "Projetos — Chicotes e Calibrações Realizadas | JB Motorsport",
  "projetos.meta.description": "Portfólio de projetos de chicote sob medida e calibração de injeção programável: carros de rua preparados, drift, arrancada, track day e motor swap. Veja resultados reais em dinamômetro.",

  // --- bloco: projetos-que
  "projetos.01-projetos-que.01-portfolio": "Portfólio",
  "projetos.01-projetos-que.02-projetos-que-japassaram": "Projetos que já<br>passaram pela bancada",
  "projetos.01-projetos-que.03-cada-carro-preparado": "Cada carro preparado tem uma configuração própria de motor, sensor e ECU. Estes são alguns projetos de <strong>chicote sob medida</strong> e <strong>calibração de injeção programável</strong> feitos aqui.",

  // --- bloco: vw-gol
  "projetos.02-vw-gol.01-street": "STREET",
  "projetos.02-vw-gol.02-vw-gol": "VW Gol",
  "projetos.02-vw-gol.03-preparado": "PREPARADO",
  "projetos.02-vw-gol.04-dyno": "DYNO",
  "projetos.02-vw-gol.05-fiat-147": "Fiat 147",
  "projetos.02-vw-gol.06-toyota-corolla": "Toyota Corolla",
  "projetos.02-vw-gol.07-chicote": "CHICOTE",
  "projetos.02-vw-gol.08-toyota-gr-supra": "Toyota GR Supra",
  "projetos.02-vw-gol.09-classico": "CLÁSSICO",
  "projetos.02-vw-gol.10-dodge-dart": "Dodge Dart",
  "projetos.02-vw-gol.11-instalacao": "INSTALAÇÃO",
  "projetos.02-vw-gol.12-jaguar-f-pace": "Jaguar",
  "projetos.02-vw-gol.13-bmw-e36": "BMW E36",
  "projetos.02-vw-gol.14-honda-civic": "Honda Civic",
  "projetos.02-vw-gol.16-vw-passat": "VW Passat",
  "projetos.filters.all": "Todos",
  "projetos.filters.street": "Rua preparada",
  "projetos.filters.turbo": "Turbo",
  "projetos.filters.drift": "Drift",
  "projetos.filters.track": "Pista",
  "projetos.filters.swap": "Motor swap",
  "projetos.02-vw-gol.15-quer-ver-mais": "<strong>Quer ver mais?</strong> A bancada aparece com frequência no <a href=\"#\" data-href=\"instagram\" class=\"link\">Instagram</a> — chicotes em construção, testes de continuidade e resultados de dinamômetro em tempo real.",

  // --- bloco: seu-carro
  "projetos.03-seu-carro.01-seu-carro-pode": "Seu carro pode ser<br>o próximo dessa lista",
  "projetos.03-seu-carro.02-descubra-em-qual": "Descubra em qual nível o seu projeto se encaixa e abra a conversa já com a parte técnica resolvida.",
  "projetos.03-seu-carro.03-monte-seu-projeto": "Monte seu Projeto →",

  // --- bloco: atributos
  "projetos.attrs.01-filtrar-projetos-por": "Filtrar projetos por categoria",

  // ======================================================================
  // PÁGINA SERVIÇOS (servicos.html)
  // ======================================================================

  // --- bloco: meta
  "servicos.meta.title": "Serviços — Chicote, Instalação e Calibração de Injeção | JB Motorsport",
  "servicos.meta.description": "Chicote automotivo sob medida, instalação de injeção programável, calibração em dinamômetro, diagnóstico elétrico e consultoria técnica para carros preparados. FuelTech, Link ECU, Haltech, MaxxECU, ECUMaster e ACES EFI.",

  // --- bloco: servicos
  "servicos.01-servicos.01-o-que-fazemos": "O que fazemos",
  "servicos.01-servicos.02-servicos": "Serviços",
  "servicos.01-servicos.03-da-bancada-ao": "Da bancada ao motor rodando redondo. Cada serviço pode ser contratado separado ou dentro de um projeto completo de <strong>chicote sob medida</strong> e <strong>injeção programável</strong>.",

  // --- bloco: chicote-automotivo
  "servicos.02-chicote-automotivo.01-chicote-automotivo-sob": "Chicote automotivo sob medida",
  "servicos.02-chicote-automotivo.02-construido-fio-a": "Construído fio a fio para a sua configuração exata de motor, sensores e ECU. Sem gambiarra, sem emenda escondida e com cada via identificada.",
  "servicos.02-chicote-automotivo.03-fio-txl-ou": "Fio <b>TXL</b> ou <b>Tefzel</b> com bitola calculada por circuito",
  "servicos.02-chicote-automotivo.04-conectores-deutsch-dt": "Conectores <b>Deutsch DT/DTM</b> ou <b>Autosport AS</b>",
  "servicos.02-chicote-automotivo.05-protecao-dr-25": "Proteção <b>DR-25</b> e termo-retrátil adesivo nas transições",
  "servicos.02-chicote-automotivo.06-aterramento-em-estrela": "Aterramento em estrela e sinais críticos blindados",
  "servicos.02-chicote-automotivo.07-diagrama-as-built": "Diagrama <b>as-built</b> e pinout entregues ao cliente",
  "servicos.02-chicote-automotivo.08-calibracao-de-injecao": "Calibração de injeção programável",
  "servicos.02-chicote-automotivo.09-mapa-de-ignicao": "Mapa de ignição e combustível ajustado ponto a ponto em dinamômetro, com log de validação — não com acerto genérico copiado de outro carro.",
  "servicos.02-chicote-automotivo.10-fueltech-link-ecu": "<b>FuelTech, Link ECU, Haltech, MaxxECU, ECUMaster, ACES EFI, MoTeC</b>",
  "servicos.02-chicote-automotivo.11-gasolina-etanol-metanol": "Gasolina, etanol, metanol, flex e GNV",
  "servicos.02-chicote-automotivo.12-marcha-lenta-partida": "Marcha lenta, partida a frio, transição e alta carga",
  "servicos.02-chicote-automotivo.13-protecoes-pressao-de": "Proteções: pressão de óleo, lambda, detonação e temperatura",
  "servicos.02-chicote-automotivo.14-arquivo-do-mapa": "Arquivo do mapa final entregue a você",
  "servicos.02-chicote-automotivo.15-instalacao-completa-de": "Instalação completa de injeção",
  "servicos.02-chicote-automotivo.16-montagem-de-ecu": "Montagem de ECU, sensores, bicos injetores, bomba e comando de ignição com roteamento pensado contra calor, vibração e ruído elétrico.",
  "servicos.02-chicote-automotivo.17-posicionamento-e-fixacao": "Posicionamento e fixação da ECU longe de calor e água",
  "servicos.02-chicote-automotivo.18-sensores-map-tps": "Sensores MAP, TPS, IAT, CLT, CKP, CMP e wideband",
  "servicos.02-chicote-automotivo.19-caixa-de-fusiveis": "Caixa de fusíveis e relés selada ou <b>PDM</b>",
  "servicos.02-chicote-automotivo.20-teste-de-continuidade": "Teste de continuidade via a via antes da primeira partida",
  "servicos.02-chicote-automotivo.21-diagnostico-eletrico-automotivo": "Diagnóstico elétrico automotivo",
  "servicos.02-chicote-automotivo.22-aquele-defeito-que": "Aquele defeito que ninguém acha: motor que corta em alta, ECU que reseta, sensor que “enlouquece” do nada. A gente investiga com instrumento, não com tentativa.",
  "servicos.02-chicote-automotivo.23-medicao-de-queda": "Medição de queda de tensão sob carga real",
  "servicos.02-chicote-automotivo.24-rastreio-de-aterramento": "Rastreio de aterramento e massas mal distribuídas",
  "servicos.02-chicote-automotivo.25-verificacao-de-sinal": "Verificação de sinal de rotação e fase no osciloscópio",
  "servicos.02-chicote-automotivo.26-relatorio-do-que": "Relatório do que foi encontrado e do que precisa ser feito",
  "servicos.02-chicote-automotivo.27-acompanhamento-em-dinamometro": "Acompanhamento em dinamômetro",
  "servicos.02-chicote-automotivo.28-curva-de-potencia": "Curva de potência e torque medida em bancada, com ajuste em tempo real conforme a resposta do motor — e comparativo antes/depois.",
  "servicos.02-chicote-automotivo.29-validacao-de-lambda": "Validação de lambda alvo em toda a faixa de carga",
  "servicos.02-chicote-automotivo.30-ajuste-de-avanco": "Ajuste de avanço com margem de segurança à detonação",
  "servicos.02-chicote-automotivo.31-log-completo-da": "Log completo da sessão entregue ao cliente",
  "servicos.02-chicote-automotivo.32-consultoria-tecnica-de": "Consultoria técnica de projeto",
  "servicos.02-chicote-automotivo.33-ajuda-para-planejar": "Ajuda para planejar o projeto certo <em>antes</em> de comprar peça — evitando incompatibilidade, retrabalho e dinheiro jogado fora.",
  "servicos.02-chicote-automotivo.34-escolha-da-injecao": "Escolha da injeção programável conforme o objetivo",
  "servicos.02-chicote-automotivo.35-dimensionamento-de-bicos": "Dimensionamento de bicos, bomba e sensores",
  "servicos.02-chicote-automotivo.36-viabilidade-de-motor": "Viabilidade de <b>motor swap</b> e integração com câmbio e painel",
  "servicos.02-chicote-automotivo.37-sequencia-de-investimento": "Sequência de investimento: o que fazer primeiro e o que pode esperar",
  "servicos.02-chicote-automotivo.38-importante-nossa-especialidade": "<strong>Importante:</strong> nossa especialidade é a construção de chicotes, a instalação e a calibração de injeções programáveis. Serviços mecânicos internos (retífica, montagem de motor) são realizados apenas em projetos específicos, mediante avaliação, ou encaminhados a parceiros de confiança.",

  // --- bloco: injecoes-programaveisque
  "servicos.03-injecoes-programaveisque.01-plataformas": "Plataformas",
  "servicos.03-injecoes-programaveisque.02-injecoes-programaveisque-atendemos": "Injeções programáveis<br>que atendemos",
  "servicos.03-injecoes-programaveisque.03-trabalhamos-com-as": "Trabalhamos com as principais plataformas do mercado — <strong>FuelTech</strong> (FT450, FT550, FT600), <strong>Link ECU</strong> (G4X plug-in e wire-in), <strong>Haltech</strong> (Elite e Nexus), <strong>MaxxECU</strong>, <strong>ECUMaster</strong> (EMU Black e Classic) e <strong>ACES EFI</strong> (Jackpot e Killshot), além de <strong>MoTeC</strong> e <strong>Bosch Motorsport</strong> em projetos de competição.",
  "servicos.03-injecoes-programaveisque.04-a-escolha-certa": "A escolha certa não é a mais cara: é a que atende o objetivo do carro, o número de sensores e as estratégias que você realmente vai usar. Se ainda não comprou a ECU, converse com a gente antes — essa decisão define o chicote inteiro.",
  "servicos.03-injecoes-programaveisque.05-ver-os-niveis": "Ver os níveis de projeto",
  "servicos.03-injecoes-programaveisque.06-perguntar-no-whatsapp": "Perguntar no WhatsApp",

  // --- bloco: nao-sabe
  "servicos.04-nao-sabe.01-nao-sabe-por": "Não sabe por onde começar?",
  "servicos.04-nao-sabe.02-os-quatro-niveis": "Os quatro níveis de projeto mostram exatamente o que entra em cada tipo de serviço — do carro de rua ao projeto exclusivo.",
  "servicos.04-nao-sabe.03-monte-seu-projeto": "Monte seu Projeto →",

  // --- bloco: mensagens-whatsapp
  "servicos.whatsapp.01-ola-quero-saber": "Olá! Quero saber qual injeção programável faz sentido pro meu carro: ",

  // ======================================================================
  // PÁGINA MONTE SEU PROJETO (monte-seu-projeto.html)
  // ======================================================================

  // --- bloco: meta
  "monte.meta.title": "Monte seu Projeto — Níveis de Chicote e Injeção Programável | JB Motorsport",
  "monte.meta.description": "Entenda os 4 níveis de projeto de chicote automotivo sob medida e injeção programável: rua preparado, performance turbo, competição e projetos exclusivos. Escopo, materiais, prazos e o que você recebe. Fale no WhatsApp.",

  // --- bloco: monte-seu
  "monte.01-monte-seu.01-guia-de-projeto": "Guia de projeto",
  "monte.01-monte-seu.02-monte-seu-projeto": "Monte seu Projeto",
  "monte.01-monte-seu.03-todo-carro-preparado": "Todo carro preparado é um caso diferente — mas todo projeto de <strong>chicote sob medida</strong> e <strong>injeção programável</strong> cai em um de quatro níveis. Descubra o seu, veja exatamente o que entra em cada um e fale com a gente já sabendo do que está falando.",
  "monte.01-monte-seu.04-ver-os-niveis": "Ver os níveis de projeto ↓",
  "monte.01-monte-seu.05-falar-direto-no": "Falar direto no WhatsApp",

  // --- bloco: quatro-niveis
  "monte.02-quatro-niveis.01-escolha-o-nivel": "Escolha o nível",
  "monte.02-quatro-niveis.02-quatro-niveis-de": "Quatro níveis de projeto",
  "monte.02-quatro-niveis.03-do-carro-de": "Do carro de rua com preparação leve ao projeto exclusivo feito do zero. Toque em um nível para ver escopo, materiais, plataformas de injeção e prazo médio.",
  "monte.02-quatro-niveis.04-nivel-01": "NÍVEL 01",
  "monte.02-quatro-niveis.05-rua-preparada": "Rua preparado",
  "monte.02-quatro-niveis.06-nivel-02": "NÍVEL 02",
  "monte.02-quatro-niveis.07-performance": "Performance",
  "monte.02-quatro-niveis.08-nivel-03": "NÍVEL 03",
  "monte.02-quatro-niveis.09-competicao": "Competição",
  "monte.02-quatro-niveis.10-nivel-04": "NÍVEL 04",
  "monte.02-quatro-niveis.11-exclusivo": "Exclusivo",
  "monte.02-quatro-niveis.12-nivel-01-rua": "Nível 01 — rua preparado",
  "monte.02-quatro-niveis.13-carro-de-uso": "Carro de uso diário com preparação leve a moderada: admissão, escape, turbo de baixa pressão ou apenas a troca da injeção original por uma programável. O foco aqui é dirigibilidade, partida a frio e consumo — o carro precisa continuar bom de rua.",
  "monte.02-quatro-niveis.14-escopo-do-chicote": "Escopo do chicote",
  "monte.02-quatro-niveis.15-sub-chicote-dedicado": "<b>Sub-chicote dedicado</b> para a injeção programável, ligado ao original de forma reversível",
  "monte.02-quatro-niveis.16-revisao-do-chicote": "Revisão do chicote de fábrica: emendas, oxidação e pontos de <b>aterramento</b> refeitos",
  "monte.02-quatro-niveis.17-fio-txl-de": "Fio de bitola correta por circuito, conectores de padrão automotivo vedados",
  "monte.02-quatro-niveis.18-protecao-textil-e": "Proteção em malha e termo-retrátil adesivo nas transições",
  "monte.02-quatro-niveis.19-eletronica-e-calibracao": "Eletrônica e calibração",
  "monte.02-quatro-niveis.20-ecu-plug-in": "ECU plug-in ou standalone de entrada: <b>FuelTech FT450/FT470</b>, <b>Octtane G2/G3</b>, <b>Pandoo</b>",
  "monte.02-quatro-niveis.21-wideband-sensor-de": "Wideband, sensor de temperatura e MAP conferidos ou instalados",
  "monte.02-quatro-niveis.22-mapa-base-acerto": "Mapa base + acerto de marcha lenta, partida a frio e transição",
  "monte.02-quatro-niveis.23-validacao-em-rua": "Validação em rua e, quando o projeto pede, em dinamômetro",
  "monte.02-quatro-niveis.24-ideal-para-quem": "Ideal para quem",
  "monte.02-quatro-niveis.25-usa-o-carro": "Usa o carro no dia a dia e quer ganho real sem perder confiabilidade",
  "monte.02-quatro-niveis.26-trocou-de-combustivel": "Trocou de combustível (etanol/flex) e o mapa original não acompanha",
  "monte.02-quatro-niveis.27-vai-comecar-a": "Vai começar a preparação agora e quer uma base que cresça depois",
  "monte.02-quatro-niveis.28-voce-recebe": "Você recebe",
  "monte.02-quatro-niveis.29-diagrama-simplificado-do": "Diagrama simplificado do que foi alterado",
  "monte.02-quatro-niveis.30-arquivo-do-mapa": "Arquivo do mapa final salvo e enviado a você",
  "monte.02-quatro-niveis.31-orientacao-de-manutencao": "Orientação de manutenção e limites do acerto",
  "monte.02-quatro-niveis.32-prazo-medio-em": "PRAZO MÉDIO EM BANCADA: <b>5 a 7 dias úteis</b>",
  "monte.02-quatro-niveis.33-falar-sobre-um": "Falar sobre um Nível 01 →",
  "monte.02-quatro-niveis.34-nivel-02-performance": "Nível 02 — Performance",
  "monte.02-quatro-niveis.35-turbo-de-pressao": "Turbo de pressão elevada, bicos maiores, comando, sensores adicionais e controle de boost. O motor já pede um chicote novo — adaptar o original aqui só empurra o problema para frente. É o nível mais comum em carro de rua rápido e track day amador.",
  "monte.02-quatro-niveis.36-chicote-novo-de": "<b>Chicote novo de motor e injeção</b>, construído fio a fio para o seu layout",
  "monte.02-quatro-niveis.37-conectores-deutsch-dt": "Conectores <b>Deutsch DT/DTM</b> vedados; boots e transições seladas",
  "monte.02-quatro-niveis.38-protecao-dr-25": "Proteção <b>DR-25</b> nas áreas quentes e passagem afastada de coletor e turbina",
  "monte.02-quatro-niveis.39-sinais-de-ckp": "Sinais de <b>CKP/CMP e knock blindados</b>, com dreno aterrado em uma ponta só",
  "monte.02-quatro-niveis.40-aterramento-em-estrela": "Aterramento em estrela, caixa de fusíveis e relés selada",
  "monte.02-quatro-niveis.41-fueltech-ft550-ft600": "<b>FuelTech FT550/FT600</b>, <b>Link G4X</b>, <b>Haltech Elite</b>, <b>ECUMaster</b>, <b>ACES EFI</b>",
  "monte.02-quatro-niveis.42-controle-de-boost": "Controle de boost, sensores de pressão e temperatura de óleo, combustível e ar",
  "monte.02-quatro-niveis.43-calibracao-completa-em": "Calibração completa em <b>dinamômetro</b>: ignição, combustível, lambda alvo e transição",
  "monte.02-quatro-niveis.44-protecoes-ativas-corte": "Proteções ativas: corte por pressão de óleo, lambda pobre, detonação e superaquecimento",
  "monte.02-quatro-niveis.45-subiu-de-pressao": "Subiu de pressão e o chicote atual já deu sinal de fadiga",
  "monte.02-quatro-niveis.46-quer-confiabilidade-para": "Quer confiabilidade para rodar em pista sem medo de perder o motor",
  "monte.02-quatro-niveis.47-cansou-de-instalacao": "Cansou de instalação improvisada feita por terceiros",
  "monte.02-quatro-niveis.48-diagrama-as-built": "<b>Diagrama as-built</b> e pinout completo da ECU",
  "monte.02-quatro-niveis.49-relatorio-de-teste": "Relatório de teste de continuidade antes da primeira partida",
  "monte.02-quatro-niveis.50-log-de-validacao": "Log de validação do dinamômetro e curva de potência",
  "monte.02-quatro-niveis.51-prazo-medio-em": "PRAZO MÉDIO EM BANCADA: <b>7 a 15 dias úteis</b>",
  "monte.02-quatro-niveis.52-falar-sobre-um": "Falar sobre um Nível 02 →",
  "monte.02-quatro-niveis.53-nivel-03-competicao": "Nível 03 — Competição",
  "monte.02-quatro-niveis.54-arrancada-drift-pista": "Arrancada, drift, pista e rally. Aqui a fiação é tratada como componente de segurança: peso, roteamento, resistência a vibração e facilidade de manutenção no box valem tanto quanto potência. Chicote full custom em padrão motorsport.",
  "monte.02-quatro-niveis.55-chicote-motorsport-full": "<b>Chicote motorsport full custom</b>, fio <b>Tefzel (ETFE)</b> de parede fina",
  "monte.02-quatro-niveis.56-concentric-twist-por": "<b>Concentric twist</b> por seção e boots moldados nas saídas",
  "monte.02-quatro-niveis.57-protecao-raychem-dr": "Proteção <b>Raychem DR-25</b> integral com termo-retrátil adesivo",
  "monte.02-quatro-niveis.58-conectores-autosport-as": "Conectores <b>Autosport AS / Deutsch Autosport</b> com trava mecânica",
  "monte.02-quatro-niveis.59-painel-de-fusiveis": "Painel de fusíveis selado ou <b>PDM</b>, chave geral e desligamento seguro",
  "monte.02-quatro-niveis.60-chicote-destacavel-do": "Chicote destacável do motor para troca rápida em manutenção",
  "monte.02-quatro-niveis.61-link-g4x-haltech": "<b>Link G4X</b>, <b>Haltech Elite 2500</b>, <b>MaxxECU</b>, <b>ECUMaster</b>, <b>MoTeC</b>",
  "monte.02-quatro-niveis.62-estrategias-de-competicao": "Estratégias de competição: launch, flat shift, antilag, traction, mapas alternados",
  "monte.02-quatro-niveis.63-aquisicao-de-dados": "Aquisição de dados via <b>CAN</b>, dash digital e logger",
  "monte.02-quatro-niveis.64-calibracao-em-dinamometro": "Calibração em dinamômetro + refino com log de pista",
  "monte.02-quatro-niveis.65-corre-de-verdade": "Corre de verdade e não pode perder final por problema elétrico",
  "monte.02-quatro-niveis.66-precisa-de-fiacao": "Precisa de fiação que aguente vibração, calor e lavagem de box",
  "monte.02-quatro-niveis.67-quer-diagnosticar-o": "Quer diagnosticar o carro por dado, não por tentativa",
  "monte.02-quatro-niveis.68-documentacao-completa-as": "Documentação completa: as-built, pinout e mapa de conectores",
  "monte.02-quatro-niveis.69-etiquetagem-permanente-em": "Etiquetagem permanente em cada ramo do chicote",
  "monte.02-quatro-niveis.70-checklist-de-pre": "Checklist de pré-corrida e plano de inspeção periódica",
  "monte.02-quatro-niveis.71-suporte-tecnico-para": "Suporte técnico para ajustes entre eventos",
  "monte.02-quatro-niveis.72-prazo-medio-em": "PRAZO MÉDIO EM BANCADA: <b>15 a 30 dias úteis</b>",
  "monte.02-quatro-niveis.73-falar-sobre-um": "Falar sobre um Nível 03 →",
  "monte.02-quatro-niveis.74-nivel-04-exclusivo": "Nível 04 — Exclusivo",
  "monte.02-quatro-niveis.75-motor-swap-restomod": "Motor swap, restomod, protótipo, carro de exposição ou qualquer projeto que não existe em manual nenhum. Aqui a gente não adapta: projeta a elétrica do carro inteiro do zero, com acabamento à altura da montagem.",
  "monte.02-quatro-niveis.76-escopo-do-projeto": "Escopo do projeto",
  "monte.02-quatro-niveis.77-projeto-eletrico-completo": "<b>Projeto elétrico completo</b>: motor, carroceria, painel e periféricos",
  "monte.02-quatro-niveis.78-pdm-modulo-de": "<b>PDM</b> (módulo de distribuição de potência) no lugar de fusíveis e relés convencionais",
  "monte.02-quatro-niveis.79-keypad-can-dash": "<b>Keypad CAN</b>, dash digital e integração de módulos por rede",
  "monte.02-quatro-niveis.80-roteamento-invisivel-passagens": "Roteamento invisível, passagens internas e acabamento de exposição",
  "monte.02-quatro-niveis.81-compatibilizacao-de-motor": "Compatibilização de <b>motor swap</b>: sinal de rotação, imobilizador, câmbio, painel e ABS",
  "monte.02-quatro-niveis.82-plataforma-escolhida-junto": "Plataforma escolhida junto com você conforme o objetivo e o orçamento",
  "monte.02-quatro-niveis.83-integracao-de-cambio": "Integração de câmbio automático/sequencial, borboleta eletrônica e controle de tração",
  "monte.02-quatro-niveis.84-calibracao-completa-em": "Calibração completa em dinamômetro com acompanhamento em várias fases",
  "monte.02-quatro-niveis.85-esta-fazendo-um": "Está fazendo um swap que ninguém documentou ainda",
  "monte.02-quatro-niveis.86-quer-um-carro": "Quer um carro exclusivo com elétrica no mesmo nível do resto da montagem",
  "monte.02-quatro-niveis.87-precisa-de-um": "Precisa de um parceiro técnico do início ao fim do projeto",
  "monte.02-quatro-niveis.88-projeto-eletrico-documentado": "Projeto elétrico documentado, revisão por revisão",
  "monte.02-quatro-niveis.89-manual-do-carro": "Manual do carro: pinout, diagramas, funções do keypad e procedimentos",
  "monte.02-quatro-niveis.90-registro-fotografico-das": "Registro fotográfico das etapas de construção",
  "monte.02-quatro-niveis.91-suporte-pos-entrega": "Suporte pós-entrega e evolução do projeto ao longo do tempo",
  "monte.02-quatro-niveis.92-prazo-sob-consulta": "PRAZO: <b>sob consulta — a partir de 30 dias</b>",
  "monte.02-quatro-niveis.93-falar-sobre-um": "Falar sobre um Nível 04 →",
  "monte.02-quatro-niveis.94-nao-sabe-em": "<strong>Não sabe em qual nível seu carro se encaixa?</strong> Normal — é justamente isso que a gente resolve na conversa. Manda o que você tem hoje e onde quer chegar que a gente indica o caminho, mesmo que a resposta seja “ainda não é hora de mexer nisso”.",

  // --- bloco: o-que
  "monte.03-o-que.01-por-dentro-do": "Por dentro do serviço",
  "monte.03-o-que.02-o-que-existe": "O que existe dentro de um<br>chicote sob medida",
  "monte.03-o-que.03-chicote-bom-nao": "Chicote bom não se vê — se percebe quando o carro roda três temporadas sem falha elétrica. Estes são os pontos que separam um chicote profissional de uma instalação improvisada.",
  "monte.03-o-que.04-condutor-certo-bitola": "Condutor certo, bitola certa",
  "monte.03-o-que.05-fio-txl-ou": "Fio <strong>TXL</strong> ou <strong>Tefzel (ETFE)</strong> conforme o nível do projeto, com bitola calculada por corrente e comprimento do circuito. Fio fino demais esquenta, cai tensão e faz o sensor mentir para a ECU.",
  "monte.03-o-que.06-conector-que-nao": "Conector que não solta",
  "monte.03-o-que.07-deutsch-dt-dtm": "Deutsch DT/DTM em projetos de rua e performance, Autosport AS em competição. Terminal crimpado com ferramenta calibrada — nunca com alicate universal, nunca com solda no lugar da crimpagem.",
  "monte.03-o-que.08-protecao-termica-e": "Proteção térmica e mecânica",
  "monte.03-o-que.09-raychem-dr-25": "Raychem <strong>DR-25</strong> e termo-retrátil adesivo nas transições, com roteamento afastado de coletor, turbina e pontos de atrito da suspensão.",
  "monte.03-o-que.10-aterramento-em-estrela": "Aterramento em estrela",
  "monte.03-o-que.11-massa-de-sensor": "Massa de sensor, de potência e de carroceria separadas e convergindo em um ponto único. É o erro mais comum que recebemos aqui — e a causa de metade dos “fantasmas” eletrônicos.",
  "monte.03-o-que.12-sinais-blindados": "Sinais blindados",
  "monte.03-o-que.13-rotacao-fase-e": "Rotação, fase e detonação em cabo blindado, com a malha aterrada em uma extremidade só. Sem isso o motor corta em alta e ninguém descobre o motivo.",
  "monte.03-o-que.14-documentacao-entregue": "Documentação entregue",
  "monte.03-o-que.15-cada-via-etiquetada": "Cada via etiquetada, pinout e diagrama <strong>as-built</strong> entregues ao cliente. Se um dia outro profissional mexer no carro, ele encontra o projeto pronto — não um enigma.",

  // --- bloco: como-o
  "monte.04-como-o.01-passo-a-passo": "Passo a passo",
  "monte.04-como-o.02-como-o-projeto": "Como o projeto anda,<br>da conversa à entrega",
  "monte.04-como-o.03-conversa-tecnica": "Conversa técnica",
  "monte.04-como-o.04-voce-manda-carro": "Você manda carro, motor, objetivo e fotos pelo WhatsApp. A gente responde o que faz sentido e o que não faz — inclusive quando o melhor caminho é gastar menos.",
  "monte.04-como-o.05-escopo-e-orcamento": "Escopo e orçamento",
  "monte.04-como-o.06-nivel-do-projeto": "Nível do projeto, ECU indicada, sensores, prazo e valor definidos por escrito. Nada começa antes de você aprovar o escopo.",
  "monte.04-como-o.07-agendamento": "Agendamento",
  "monte.04-como-o.08-reservamos-a-data": "Reservamos a data de entrada do carro. Cliente de outra cidade: a gente planeja a estadia do veículo para o serviço sair em sequência.",
  "monte.04-como-o.09-bancada": "Bancada",
  "monte.04-como-o.10-construcao-do-chicote": "Construção do chicote fio a fio, instalação, sensores e aterramento. Teste de continuidade via a via <em>antes</em> de dar a primeira partida.",
  "monte.04-como-o.11-primeira-partida-e": "Primeira partida e calibração",
  "monte.04-como-o.12-verificacao-de-sinal": "Verificação de sinal de rotação e fase, lambda, pressão de combustível e proteções. Só então o mapa começa a ser trabalhado.",
  "monte.04-como-o.13-dinamometro-e-entrega": "Dinamômetro e entrega",
  "monte.04-como-o.14-acerto-ponto-a": "Acerto ponto a ponto, log de validação, curva de potência e diagrama as-built na sua mão — com orientação de manutenção.",

  // --- bloco: o-que
  "monte.05-o-que.01-antes-de-chamar": "Antes de chamar",
  "monte.05-o-que.02-o-que-ter": "O que ter em mãos",
  "monte.05-o-que.03-quanto-mais-completo": "Quanto mais completo o primeiro contato, mais rápido sai o escopo. Não precisa saber tudo — mande o que souber.",
  "monte.05-o-que.04-marca-modelo-ano": "<b>Marca, modelo, ano</b> e motorização",
  "monte.05-o-que.05-o-que-ja": "<b>O que já é preparado</b>: turbo, bicos, comando, internos",
  "monte.05-o-que.06-ecu-que-voce": "<b>ECU</b> que você tem ou pretende usar",
  "monte.05-o-que.07-combustivel-gasolina-etanol": "<b>Combustível</b>: gasolina, etanol, metanol ou flex",
  "monte.05-o-que.08-objetivo-rua-arrancada": "<b>Objetivo</b>: rua, arrancada, drift, pista ou rally",
  "monte.05-o-que.09-cidade-e-estado": "<b>Cidade e estado</b> de onde o carro sai",
  "monte.05-o-que.10-fotos-do-vao": "<b>Fotos</b> do vão do motor, do chicote atual e da ECU",
  "monte.05-o-que.11-se-tiver-diagrama": "<b>Se tiver</b>: diagrama, pinout ou arquivo do mapa atual",
  "monte.05-o-que.12-abrir-whatsapp-com": "Abrir WhatsApp com o roteiro pronto",
  "monte.05-o-que.13-sobre-valores-nao": "<strong>Sobre valores:</strong> não trabalhamos com tabela fechada. Chicote e calibração dependem da quantidade de vias, do estado do carro e do objetivo — coisas que só a avaliação mostra. O que você recebe no primeiro contato é a <strong>faixa de investimento</strong> do nível do seu projeto, e o valor fechado depois da avaliação.",

  // --- bloco: sem-formulario
  "monte.06-sem-formulario.01-sem-formulario-so": "Sem formulário.<br>Só uma conversa técnica.",
  "monte.06-sem-formulario.02-manda-o-que": "Manda o que você tem hoje e onde quer chegar. A resposta vem de quem constrói o chicote e faz o acerto — não de um atendente.",
  "monte.06-sem-formulario.03-falar-no-whatsapp": "Falar no WhatsApp",

  // --- bloco: mensagens-whatsapp
  "monte.whatsapp.01-ola-vim-pelo": "Olá! Vim pelo site e quero montar um projeto. Meu carro é: ",

  // --- bloco: atributos
  "monte.attrs.01-niveis-de-projeto": "Níveis de projeto",

  // --- bloco: mensagens-whatsapp
  "monte.whatsapp.02-ola-quero-um": "Olá! Quero um projeto NÍVEL 01 — rua preparado. Meu carro é: ",
  "monte.whatsapp.03-ola-quero-um": "Olá! Quero um projeto NÍVEL 02 — Performance. Meu carro é: ",
  "monte.whatsapp.04-ola-quero-um": "Olá! Quero um projeto NÍVEL 03 — Competição. Meu carro/categoria é: ",
  "monte.whatsapp.05-ola-quero-um": "Olá! Quero um projeto NÍVEL 04 — Exclusivo. Descrição do projeto: ",
  "monte.whatsapp.06-ola-vim-pelo": "Olá! Vim pelo Monte seu Projeto e quero falar sobre o meu carro: ",

  // --- bloco: extra
  "monte.roteiro": "Olá! Vim pelo site da JB Motorsport e quero montar um projeto.\n\nCarro: \nMotor: \nO que já é preparado: \nECU (que tenho ou pretendo usar): \nCombustível: \nObjetivo (rua / arrancada / drift / pista / rally): \nCidade e estado: \nObservações: ",
  "monte.copyNote": "O roteiro já vai preenchido com os campos — é só completar e enviar.",
  "monte.copied": "Roteiro copiado — cole no WhatsApp e complete os campos.",
  "monte.copyFail": "Não consegui copiar — use o botão do WhatsApp ao lado.",
  "monte.copyBtn": "Copiar roteiro",

  // ======================================================================
  // PÁGINA FAQ (faq.html)
  // ======================================================================

  // --- bloco: meta
  "faq.meta.title": "Perguntas Frequentes sobre Chicote e Injeção Programável | JB Motorsport",
  "faq.meta.description": "Dúvidas frequentes sobre chicote automotivo sob medida, calibração de injeção programável, prazos, valores, ECUs atendidas e atendimento a clientes de outras cidades.",

  // --- bloco: perguntas-frequentes
  "faq.01-perguntas-frequentes.01-duvidas-frequentes": "Dúvidas frequentes",
  "faq.01-perguntas-frequentes.02-perguntas-frequentes": "Perguntas Frequentes",
  "faq.01-perguntas-frequentes.03-prazos-valores-ecus": "Prazos, valores, ECUs atendidas e como funciona um projeto de <strong>chicote sob medida</strong> e <strong>calibração de injeção programável</strong>. Filtre por assunto ou busque pela sua dúvida.",

  // --- bloco: bloco
  "faq.02-bloco.01-preciso-levar-o": "Preciso levar o carro pessoalmente?",
  "faq.02-bloco.02-atendimento": "Atendimento",
  "faq.02-bloco.03-para-construcao-de": "Para construção de chicote, instalação e calibração de injeção, sim — o carro precisa estar na nossa bancada. Já a conversa técnica, a definição de escopo e o orçamento acontecem antes, à distância, pelo WhatsApp.",
  "faq.02-bloco.04-voces-atendem-outras": "Vocês atendem outras cidades ou estados?",
  "faq.02-bloco.05-sim-com-frequencia": "Sim, com frequência. Nesse caso agendamos com antecedência e planejamos a estadia do veículo, para o serviço sair em sequência — o carro não fica parado esperando peça ou etapa.",
  "faq.02-bloco.06-quanto-tempo-demora": "Quanto tempo demora um chicote sob medida?",
  "faq.02-bloco.07-prazos-e-valores": "Prazos e valores",
  "faq.02-bloco.08-depende-do-nivel": "Depende do nível do projeto: <b>Nível 01</b> (rua preparada) de 3 a 7 dias úteis; <b>Nível 02</b> (performance) de 7 a 15 dias; <b>Nível 03</b> (competição) de 15 a 30 dias; e o <b>Nível 04</b> (exclusivo) é orçado sob consulta.",
  "faq.02-bloco.09-os-niveis-estao": "Os níveis estão detalhados em <a href=\"/monte-seu-projeto\" class=\"link\">Monte seu Projeto</a>.",
  "faq.02-bloco.10-quanto-custa-um": "Quanto custa um chicote sob medida e a calibração?",
  "faq.02-bloco.11-nao-trabalhamos-com": "Não trabalhamos com tabela fechada: o valor depende da quantidade de vias, do estado da elétrica atual e do objetivo do carro. No primeiro contato você recebe a <b>faixa de investimento</b> do nível do seu projeto; o valor fechado sai depois da avaliação do veículo.",
  "faq.02-bloco.12-com-quais-ecus": "Com quais ECUs vocês trabalham?",
  "faq.02-bloco.13-calibracao": "Calibração",
  "faq.02-bloco.14-fueltech-link-ecu": "FuelTech, Link ECU, Haltech, MaxxECU, ECUMaster, ACES EFI, MoTeC e Bosch Motorsport, entre outras plataformas de injeção programável. Se o seu carro usa outra, pergunte antes de comprar — a gente diz se atende.",
  "faq.02-bloco.15-ainda-nao-comprei": "Ainda não comprei a ECU. Posso falar com vocês antes?",
  "faq.02-bloco.16-deve-inclusive-a": "Deve, inclusive. A escolha da injeção programável define o chicote, os sensores e o que dá para fazer na calibração depois. Uma conversa antes da compra costuma economizar bastante dinheiro e evitar incompatibilidade.",
  "faq.02-bloco.17-da-para-aproveitar": "Dá para aproveitar o chicote original do carro?",
  "faq.02-bloco.18-chicote": "Chicote",
  "faq.02-bloco.19-em-projeto-de": "Em projeto de rua com preparação leve, sim: revisamos o original, corrigimos aterramento e emendas e acrescentamos um sub-chicote dedicado à ECU. A partir de turbo com pressão elevada e sensores adicionais, o chicote novo compensa mais — sai mais barato do que refazer duas vezes.",
  "faq.02-bloco.20-que-material-voces": "Que material vocês usam no chicote?",
  "faq.02-bloco.21-conforme-o-nivel": "Conforme o nível do projeto: fio <b>TXL</b> ou <b>Tefzel (ETFE)</b> de parede fina, conectores <b>Deutsch DT/DTM</b> e <b>Autosport AS</b>, proteção <b>Raychem DR-25</b>, termo-retrátil adesivo e boots moldados. Terminal sempre crimpado com ferramenta calibrada, nunca soldado no lugar da crimpagem.",
  "faq.02-bloco.22-meu-carro-apaga": "Meu carro apaga, corta em alta ou reseta a ECU. É mapa ou elétrica?",
  "faq.02-bloco.23-na-maior-parte": "Na maior parte dos casos que chegam aqui, é <b>elétrica</b>: aterramento em ponto errado, sinal de rotação sem blindagem, emenda oxidada ou queda de tensão sob carga. Por isso o diagnóstico começa sempre pela fiação — mexer no mapa antes disso só mascara o sintoma.",
  "faq.02-bloco.24-a-calibracao-e": "A calibração é feita em dinamômetro?",
  "faq.02-bloco.25-sim-o-acerto": "Sim. O acerto fino de ignição e combustível é feito em dinamômetro, com log de validação e curva de potência. Marcha lenta, partida a frio e transição também são conferidas em condição real de uso.",
  "faq.02-bloco.26-voces-fazem-servico": "Vocês fazem serviço em motor (retífica, internos)?",
  "faq.02-bloco.27-nossa-especialidade-e": "Nossa especialidade é chicote, instalação e calibração de injeção programável. Serviços mecânicos internos entram apenas em projetos específicos, mediante avaliação, ou são encaminhados a parceiros de confiança.",
  "faq.02-bloco.28-o-que-eu": "O que eu recebo junto com o serviço?",
  "faq.02-bloco.29-diagrama-as-built": "Diagrama <b>as-built</b> da fiação, pinout da ECU, arquivo do mapa final e orientações de manutenção. Em projetos de competição entra também checklist de pré-corrida e plano de inspeção periódica.",
  "faq.02-bloco.30-voces-dao-garantia": "Vocês dão garantia?",
  "faq.02-bloco.31-sim-sobre-a": "Sim, sobre a fiação construída e a mão de obra de instalação. Alterações feitas por terceiros no chicote depois da entrega, ou uso fora do que foi calibrado (mudança de combustível, pressão ou peça sem aviso), ficam fora da cobertura.",
  "faq.02-bloco.32-como-funciona-o": "Como funciona o pagamento?",
  "faq.02-bloco.33-projetos-sao-divididos": "Projetos são divididos entre entrada na aprovação do escopo e saldo na entrega. Peças e componentes específicos do projeto entram à parte, com nota, e são sempre aprovados por você antes da compra.",
  "faq.02-bloco.34-nenhuma-pergunta-encontrada": "Nenhuma pergunta encontrada com esse termo.<br> <a href=\"#\" data-wa=\"Olá! Não achei minha dúvida no FAQ do site. Minha pergunta é: \" class=\"link link-block\">Manda a sua dúvida no WhatsApp →</a>",
  "faq.cats.all": "Todas",

  // --- bloco: sua-duvida
  "faq.03-sua-duvida.01-sua-duvida-nao": "Sua dúvida não estava aqui?",
  "faq.03-sua-duvida.02-pergunta-direto-responder": "Pergunta direto. Responder dúvida técnica antes do serviço faz parte do trabalho.",
  "faq.03-sua-duvida.03-perguntar-no-whatsapp": "Perguntar no WhatsApp",

  // --- bloco: atributos
  "faq.attrs.01-buscar-por-prazo": "Buscar por prazo, valor, ECU, garantia...",
  "faq.attrs.02-buscar-nas-perguntas": "Buscar nas perguntas frequentes",
  "faq.attrs.03-filtrar-por-assunto": "Filtrar por assunto",

  // --- bloco: mensagens-whatsapp
  "faq.whatsapp.02-ola-tenho-uma": "Olá! Tenho uma dúvida sobre chicote / injeção programável: ",

  // ======================================================================
  // PÁGINA CONTATO (contato.html)
  // ======================================================================

  // --- bloco: meta
  "contato.meta.title": "Contato — Telefone, Endereço e Horário | JB Motorsport",
  "contato.meta.description": "Fale com a JB Motorsport: WhatsApp, telefone, e-mail, endereço da oficina e horário de funcionamento. Preparação eletrônica, chicote sob medida e calibração de injeção programável.",

  // --- bloco: contato
  "contato.01-contato.01-fale-com-a": "Fale com a gente",
  "contato.01-contato.02-contato": "Contato",
  "contato.01-contato.03-o-atendimento-tecnico": "O atendimento técnico da JB Motorsport é feito por <strong>WhatsApp</strong> — é onde as fotos, os diagramas e os arquivos de mapa circulam mais rápido. Quem responde é quem constrói o chicote e faz a calibração.",

  // --- bloco: whatsapp
  "contato.02-whatsapp.01-whatsapp": "WhatsApp",
  "contato.02-whatsapp.02-canal-principal-resposta": "Canal principal. Resposta em horário comercial, normalmente no mesmo dia.",
  "contato.02-whatsapp.03-abrir-conversa": "Abrir conversa →",
  "contato.02-whatsapp.04-telefone": "Telefone",
  "contato.02-whatsapp.05-para-agendamento-e": "Para agendamento e assuntos rápidos durante o expediente.",
  "contato.02-whatsapp.06-ligar-agora": "Ligar agora →",
  "contato.02-whatsapp.07-e-mail": "E-mail",
  "contato.02-whatsapp.08-orcamentos-formais-notas": "Orçamentos formais, notas fiscais e parcerias com equipes e lojas.",
  "contato.02-whatsapp.09-enviar-e-mail": "Enviar e-mail →",
  "contato.02-whatsapp.10-instagram": "Instagram",
  "contato.02-whatsapp.11-bastidores-da-bancada": "Bastidores da bancada, chicotes em construção e resultados de dinamômetro.",
  "contato.02-whatsapp.12-ver-o-perfil": "Ver o perfil →",
  "contato.02-whatsapp.13-horario-de-funcionamento": "Horário de funcionamento",
  "contato.02-whatsapp.14-atendimento-em-bancada": "Atendimento em bancada apenas com agendamento prévio — a agenda de calibração e construção de chicote costuma fechar com antecedência.",
  "contato.02-whatsapp.15-onde-ficamos": "Onde ficamos",
  "contato.02-whatsapp.16-recebemos-clientes-de": "Recebemos clientes de outras cidades e estados. Nesse caso, alinhamos a data de entrada e a estadia do veículo antes de o carro sair.",
  "contato.02-whatsapp.17-abrir-no-google": "Abrir no Google Maps →",
  "contato.02-whatsapp.18-mapa-localizacao-da": "MAPA — LOCALIZAÇÃO DA OFICINA",
  "contato.02-whatsapp.19-quer-adiantar-o": "<strong>Quer adiantar o atendimento?</strong> Passe antes pelo <a href=\"/monte-seu-projeto\" class=\"link\">Monte seu Projeto</a>: lá você identifica o nível do seu projeto de chicote e injeção programável e já abre a conversa com o roteiro técnico pronto.",

  // --- bloco: chama-no
  "contato.03-chama-no.01-chama-no-whatsapp": "Chama no WhatsApp",
  "contato.03-chama-no.02-carro-motor-objetivo": "Carro, motor, objetivo e algumas fotos já bastam para a gente te dar uma direção técnica.",
  "contato.03-chama-no.03-falar-no-whatsapp": "Falar no WhatsApp",
};

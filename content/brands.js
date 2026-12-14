// ====================================================================
//  MARCAS DO SITE
// ====================================================================
//  Aqui o dono do site adiciona, remove ou reordena as marcas.
//
//  1) installers  -> cards da seção "Instalador oficial" (página inicial)
//  2) marquee     -> faixa que rola na página inicial ("Trabalhamos com")
//
//  PARA ADICIONAR uma marca: copie uma linha, cole embaixo e troque o nome.
//  PARA REMOVER: apague a linha inteira (ou coloque // na frente).
//  PARA TROCAR A ORDEM: mova a linha de lugar.
//
//  BG (opcional): cor de fundo do cartão, ex.: bg: "#0B0D10" (para logos claros).
//  LOGO (opcional): coloque a imagem em  img/marcas/  e informe o caminho
//  em  logo:  — ex.:  { name: "FuelTech", note: { pt: "Injeção programável", en: "Programmable ECU" }, logo: "img/marcas/fueltech.png" }
//  Sem logo, o card mostra o nome da marca em letras grandes.
//  Dica: use PNG/SVG com fundo transparente e cores claras.
//
//  IMPORTANTE: deixe em "installers" apenas as marcas das quais a JB
//  Motorsport é, de fato, instaladora oficial.
// ====================================================================
window.BRANDS = {

  // ---- SEÇÃO "INSTALADOR OFICIAL" --------------------------------
  installers: [
    { name: "CAN TCU", note: { pt: "TCU standalone", en: "Standalone TCU" },    logo: "img/marcas/can-tcu.png" },
    { name: "Turbolamik", note: { pt: "Controle dedicado ao ZF8HP", en: "Dedicated ZF8HP control" }, logo: "img/marcas/turbolamik.png", bg: "#0B0D10" },
    { name: "FuelTech",   logo: "img/marcas/fueltech.png" },
    { name: "Octane",     logo: "img/marcas/octane.png" },
    { name: "MaxxECU", note: { pt: "Injeção e TCU", en: "ECU and TCU" },    logo: "img/marcas/maxxecu.png" },
    { name: "AEM", note: { pt: "Injeção programável", en: "Programmable ECU" },        logo: "img/marcas/aem.png" },
    { name: "Stigtech",  logo: "img/marcas/stigtech.png", bg: "#000000" }
  ],


  // ---- FAIXA QUE ROLA NO TOPO DA PÁGINA INICIAL -------------------
  marquee: [
    "CAN TCU", "Turbolamik", "FuelTech", "Octane", "MaxxECU", "AEM", "Stigtech"
  ]
};

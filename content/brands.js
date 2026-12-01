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
//  LOGO (opcional): coloque a imagem em  img/marcas/  e informe o caminho
//  em  logo:  — ex.:  { name: "FuelTech", logo: "img/marcas/fueltech.png" }
//  Sem logo, o card mostra o nome da marca em letras grandes.
//  Dica: use PNG/SVG com fundo transparente e cores claras.
//
//  IMPORTANTE: deixe em "installers" apenas as marcas das quais a JB
//  Motorsport é, de fato, instaladora oficial.
// ====================================================================
window.BRANDS = {

  // ---- SEÇÃO "INSTALADOR OFICIAL" --------------------------------
  installers: [
    { name: "MaxxECU",         logo: "" },
    { name: "CAN TCU",         logo: "" },
    { name: "FuelTech",        logo: "" },
    { name: "Ignitron ECU",    logo: "" },
    { name: "Octane",          logo: "" },
    { name: "ECUMaster",       logo: "" },
    { name: "ACES EFI",        logo: "" },
    { name: "Bosch Motorsport", logo: "" },
    { name: "MoTeC",           logo: "" },
    { name: "AEM",             logo: "" },
    { name: "Injepro",         logo: "" }
  ],

  // ---- FAIXA QUE ROLA NO TOPO DA PÁGINA INICIAL -------------------
  marquee: [
    "FuelTech", "MaxxECU", "CAN TCU", "Link ECU", "Haltech", "ECUMaster",
    "ACES EFI", "Bosch Motorsport", "MoTeC", "AEM", "Injepro",
    "Octane", "Ignitron ECU"
  ]
};

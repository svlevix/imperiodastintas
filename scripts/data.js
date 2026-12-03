/**
 * IMPÉRIO DAS TINTAS (Manaus - AM)
 * Brand Logos, Researched Retail Prices, Product Catalog, Hero Videos & Scroll Benefits
 */

export const WHATSAPP_URL = 'https://wa.me/message/C6Y3QMQRJ55UL1';
export const WHATSAPP_PHONE = '5592986335993';

export const BRAND_LOGOS = [
  { name: 'Suvinil', src: './public/assets/logos/logo-suvinil.png', sizeClass: 'logo--rect' },
  { name: 'Glasu!', src: './public/assets/logos/logo-glasu.png', sizeClass: 'logo--wordmark' },
  { name: 'Coral', src: './public/assets/logos/logo-coral.png', sizeClass: 'logo--tall' },
  { name: 'Iquine', src: './public/assets/logos/logo-iquine.png', sizeClass: 'logo--badge' },
  { name: 'NS Brazil', src: './public/assets/logos/logo-nsbrazil.png', sizeClass: 'logo--medium' },
  { name: 'Sherwin-Williams Automotive Finishes', src: './public/assets/logos/logo-sherwin-williams.png', sizeClass: 'logo--wide' },
  { name: 'Wanda', src: './public/assets/logos/logo-wanda.png', sizeClass: 'logo--badge' },
  { name: 'Anjo Tintas', src: './public/assets/logos/logo-anjo.png', sizeClass: 'logo--medium' },
];

export const HERO_SLIDES = [
  {
    headline: 'A cor que você imaginou.<br />Na lata certa, pronta pra levar.',
    subtitle:
      'Máquina pigmentadora na hora, grandes marcas em latas e galões e suporte técnico garantido em Manaus.',
    cta: 'Explorar catálogo',
  },
  {
    headline: 'Renove sua casa pro Natal.<br />Com Glasu! quem faz acontecer é você.',
    subtitle:
      'Glasu! Muda Fácil em galões de 3,6L e latas de 18L à pronta entrega em Manaus. Menos respingos e sem cheiro.',
    cta: 'Explorar catálogo',
  },
];

/**
 * Scroll-Scrubbed Cinematic Video Benefits (Coral Rende Muito — showcase-video.mp4)
 * Each benefit smoothly drives a left <-> right studio turn on scroll.
 */
export const SCROLL_BENEFITS = [
  {
    id: 'concentrada',
    stepLabel: 'Fórmula concentrada',
    titleLine1: 'Rendimento que',
    titlePlain: 'vai muito',
    titleItalic: 'além.',
    description:
      'Tecnologia concentrada que permite maior diluição em água, entregando mais metros quadrados pintados por galão.',
    directionLabel: 'Virada esquerda',
  },
  {
    id: 'cobertura',
    stepLabel: 'Ótima cobertura',
    titleLine1: 'Cobertura firme',
    titlePlain: 'em menos',
    titleItalic: 'demãos.',
    description:
      'Acabamento acrílico fosco uniforme que cobre com precisão e ajuda a disfarçar pequenas imperfeições da parede.',
    directionLabel: 'Virada direita',
  },
  {
    id: 'baixo-odor',
    stepLabel: 'Baixo odor',
    titleLine1: 'Conforto em',
    titlePlain: 'cada',
    titleItalic: 'ambiente.',
    description:
      'Fórmula de baixo odor pensada para renovar salas, quartos e escritórios sem interromper a rotina da sua casa.',
    directionLabel: 'Virada esquerda',
  },
  {
    id: 'versatil',
    stepLabel: 'Interior e exterior',
    titleLine1: 'Proteção para',
    titlePlain: 'qualquer',
    titleItalic: 'parede.',
    description:
      'Resistência standard para áreas internas e fachadas, enfrentando com firmeza o calor e a umidade de Manaus.',
    directionLabel: 'Virada direita',
  },
  {
    id: 'pronta-entrega',
    stepLabel: 'Pronta na Império',
    titleLine1: 'Na cor certa,',
    titlePlain: 'pronta pra',
    titleItalic: 'levar.',
    description:
      'Preparada na hora na nossa máquina pigmentadora e disponível em galões e latas com atendimento rápido pelo WhatsApp.',
    directionLabel: 'Destaque central',
  },
];

export const ALL_PRODUCTS = [
  {
    id: 'suvinil-rende-cobre',
    name: 'Suvinil Rende e Cobre Muito',
    titlePrimary: 'Suvinil',
    titleSecondary: 'Rende e Cobre Muito',
    shortLabel: 'SUVINIL RENDE E COBRE',
    brand: 'Suvinil',
    line: 'imobiliaria',
    lineLabel: 'Linha Imobiliária',
    categoryTag: 'ACRÍLICO STANDARD FOSCO',
    subtitle: 'Pintura lisa, uniforme e alto rendimento · 900 ml.',
    volume: '900 ml',
    price: 44.9,
    presentations: [
      { label: '900 ml', price: 44.9 },
      { label: '3,6 L', price: 134.9 },
      { label: '18 L', price: 399.9 },
    ],
    tag: 'Mais vendido',
    image: './public/assets/cards/suvinil-rende-cobre.jpg',
    about:
      'Tinta acrílica standard com acabamento fosco que disfarça pequenas imperfeições da parede. Ideal para ambientes internos e externos com ótima resistência à limpeza.',
    yieldInfo:
      'Até 100 m² acabados por galão de 3,6 L (conforme diluição e superfície). Secagem ao toque em 2h, entre demãos 4h e final em 12h.',
    howToUse:
      'Dilua com água potável conforme recomendação da embalagem e aplique 2 a 3 demãos com rolo de lã de pelo baixo ou pincel de cerdas macias.',
  },
  {
    id: 'glasu-muda-facil',
    name: 'Glasu! Muda Fácil',
    titlePrimary: 'Glasu!',
    titleSecondary: 'Muda Fácil',
    shortLabel: 'GLASU! MUDA FÁCIL',
    brand: 'Glasu! (Suvinil)',
    line: 'imobiliaria',
    lineLabel: 'Linha Imobiliária',
    categoryTag: 'ACRÍLICO FOSCO ECONÔMICO',
    subtitle: 'Menos respingos, sem cheiro e proteção contra mofo · 3,6 L.',
    volume: '3,6 L',
    price: 79.9,
    presentations: [
      { label: '3,6 L', price: 79.9 },
      { label: '18 L', price: 229.9 },
    ],
    tag: 'Destaque Natal',
    image: './public/assets/cards/glasu-muda-facil.jpg',
    about:
      'Qualidade aprovada Suvinil para renovar ambientes internos com praticidade, menos respingos, sem cheiro após 3 horas e maior proteção contra mofo.',
    yieldInfo:
      'Excelente cobertura e rendimento econômico para salas, quartos e corredores. Secagem ao toque em 2h e final em 12h.',
    howToUse:
      'Misture bem antes de usar, dilua com água potável seguindo o rótulo e aplique em camadas uniformes com rolo de lã baixa.',
  },
  {
    id: 'coral-rende-muito',
    name: 'Coral Rende Muito',
    titlePrimary: 'Coral',
    titleSecondary: 'Rende Muito',
    shortLabel: 'CORAL RENDE MUITO',
    brand: 'Coral · AkzoNobel',
    line: 'imobiliaria',
    lineLabel: 'Linha Imobiliária',
    categoryTag: 'TINTA CONCENTRADA FOSCA',
    subtitle: 'Fórmula concentrada com ótima cobertura e baixo odor · 3,6 L.',
    volume: '3,6 L',
    price: 129.9,
    presentations: [
      { label: '3,6 L', price: 129.9 },
      { label: '18 L', price: 389.9 },
    ],
    tag: 'Tinta concentrada',
    image: './public/assets/cards/coral-rende-muito.jpg',
    about:
      'Tinta acrílica concentrada standard para exteriores e interiores. Permite maior diluição em água entregando o rendimento e a cobertura que você já confia.',
    yieldInfo:
      'Rendimento ampliado graças à tecnologia concentrada. Secagem ao toque em 30 min, entre demãos 4h e final em 4h.',
    howToUse:
      'Dilua com água potável conforme a cor e superfície. Aplique de 2 a 3 demãos uniformes.',
  },
  {
    id: 'glasu-maxima-eficiencia',
    name: 'Glasu! Máxima Eficiência',
    titlePrimary: 'Glasu!',
    titleSecondary: 'Máxima Eficiência',
    shortLabel: 'MÁXIMA EFICIÊNCIA 18L',
    brand: 'Glasu! (Suvinil)',
    line: 'imobiliaria',
    lineLabel: 'Linha Imobiliária',
    categoryTag: 'ACRÍLICO FOSCO STANDARD · 18L',
    subtitle: 'Pinta mais com menos tinta e protege contra mofo · 18 L.',
    volume: '18 L',
    price: 379.9,
    presentations: [
      { label: '18 L', price: 379.9 },
      { label: '3,6 L', price: 114.9 },
    ],
    tag: 'Alto rendimento',
    image: './public/assets/cards/glasu-maxima-eficiencia.jpg',
    about:
      'Acrílico fosco standard indicado para interior e exterior. Fórmula de alta eficiência que cobre muito e protege a parede contra mofo e algas no clima úmido de Manaus.',
    yieldInfo:
      'Lata de 18 L ideal para obras completas e grandes áreas internas ou fachadas. Secagem rápida com acabamento uniforme.',
    howToUse:
      'Certifique-se de que a superfície esteja limpa, seca e selada. Aplique 2 a 3 demãos com intervalo de 4 horas.',
  },
  {
    id: 'glasu-brilho-pratico',
    name: 'Glasu! Brilho Prático',
    titlePrimary: 'Glasu!',
    titleSecondary: 'Brilho Prático',
    shortLabel: 'BRILHO PRÁTICO 18L',
    brand: 'Glasu! (Suvinil)',
    line: 'imobiliaria',
    lineLabel: 'Linha Imobiliária',
    categoryTag: 'ACRÍLICO SEMIBRILHO · 18L',
    subtitle: 'Brilho duradouro, resiste ao sol e à chuva · 18 L.',
    volume: '18 L',
    price: 489.9,
    presentations: [
      { label: '18 L', price: 489.9 },
      { label: '3,6 L', price: 139.9 },
    ],
    tag: 'Fácil limpeza',
    image: './public/assets/cards/glasu-brilho-pratico.jpg',
    about:
      'Tinta acrílica semibrilho standard para áreas internas e externas. Facilita a remoção de sujeiras do dia a dia e entrega excelente resistência a sol e chuva.',
    yieldInfo:
      'Lata de 18 L de alto rendimento com acabamento semibrilho elegante e lavável.',
    howToUse:
      'Aplicar sobre massa acrílica, massa corrida (em interiores) ou reboco curado e selado, em 2 a 3 demãos.',
  },
  {
    id: 'glasu-pintura-essencial',
    name: 'Glasu! Pintura Essencial',
    titlePrimary: 'Glasu!',
    titleSecondary: 'Pintura Essencial',
    shortLabel: 'PINTURA ESSENCIAL 18L',
    brand: 'Glasu! (Suvinil)',
    line: 'imobiliaria',
    lineLabel: 'Linha Imobiliária',
    categoryTag: 'ACRÍLICO FOSCO · 18L',
    subtitle: 'Economia na hora de pintar, já vem pronta pra usar · 18 L.',
    volume: '18 L',
    price: 199.9,
    presentations: [{ label: '18 L', price: 199.9 }],
    tag: 'Pronta pra usar',
    image: './public/assets/cards/glasu-pintura-essencial.jpg',
    about:
      'Acrílico fosco econômico para ambientes internos com excelente custo-benefício, baixo odor e praticidade — já vem pronta para aplicar.',
    yieldInfo:
      'Lata econômica de 18 L pensada para reformas rápidas, apartamentos e entregas de imóveis.',
    howToUse:
      'Homogeneíze bem o conteúdo antes da aplicação e utilize rolo de lã para cobertura rápida e uniforme.',
  },
  {
    id: 'iquine-decoratto-marmore',
    name: 'Iquine Decoratto Mármore',
    titlePrimary: 'Iquine',
    titleSecondary: 'Decoratto Mármore',
    shortLabel: 'DECORATTO MÁRMORE',
    brand: 'Iquine',
    line: 'imobiliaria',
    lineLabel: 'Linha Imobiliária',
    categoryTag: 'TEXTURA ACRÍLICA PREMIUM',
    subtitle: 'Multiefeitos, pronto para uso e brilho intenso · 20 kg.',
    volume: '20 kg',
    price: 389.9,
    presentations: [{ label: '20 kg / 22 kg', price: 389.9 }],
    tag: 'Efeito mármore',
    image: './public/assets/cards/iquine-decoratto-marmore.jpg',
    about:
      'Massa para efeitos decorativos marmorizados em interiores. Nova fórmula com brilho mais intenso, fácil aplicação e acabamento sofisticado de alto padrão.',
    yieldInfo:
      'Embalagem de 20 kg / 22 kg pronta para uso em paredes de destaque, halls, salas e projetos arquitetônicos.',
    howToUse:
      'Aplique camadas finas e cruzadas com desempenadeira de aço inox de cantos arredondados e finalize com polimento para brilho intenso.',
  },
  {
    id: 'lazzudur-verniz-6100',
    name: 'Lazzudur Verniz PU 6100',
    titlePrimary: 'Lazzudur',
    titleSecondary: 'Verniz PU 6100',
    shortLabel: 'LAZZUDUR VERNIZ 6100',
    brand: 'Sherwin-Williams Automotive',
    line: 'automotiva',
    lineLabel: 'Linha Automotiva',
    categoryTag: 'VERNIZ POLIURETANO ALTO BRILHO',
    subtitle: 'Kit verniz 750 ml + Endurecedor 610 alto brilho.',
    volume: 'Kit 900 ml',
    price: 54.9,
    presentations: [{ label: 'Kit 900 ml (750ml + 150ml)', price: 54.9 }],
    tag: 'Alto brilho PU',
    image: './public/assets/cards/lazzudur-verniz-6100.jpg',
    about:
      'Verniz poliuretano bi-componente de alto brilho da Sherwin-Williams Automotive Finishes, acompanhado do Endurecedor 610 para máxima resistência química e profundidade de brilho.',
    yieldInfo:
      'Alta retenção de brilho, excelente alastramento e secagem rápida para oficinas e retoques profissionais.',
    howToUse:
      'Catalise na proporção recomendada com o Endurecedor 610 e aplique 2 demãos cruzadas com pistola HVLP sobre base poliéster.',
  },
  {
    id: 'anjo-octano-fx',
    name: 'Anjo Massa Poliéster Octano FX',
    titlePrimary: 'Anjo',
    titleSecondary: 'Massa Poliéster Octano FX',
    shortLabel: 'ANJO OCTANO FX',
    brand: 'Anjo Tintas',
    line: 'automotiva',
    lineLabel: 'Linha Automotiva',
    categoryTag: 'MASSA POLIÉSTER AUTOMOTIVA',
    subtitle: 'Alto enchimento, secagem rápida e lixamento macio · 900 g.',
    volume: '900 g',
    price: 44.9,
    presentations: [{ label: '900 g', price: 44.9 }],
    tag: 'Fácil lixamento',
    image: './public/assets/cards/anjo-octano-fx.jpg',
    about:
      'Massa poliéster automotiva de alta performance para correção de imperfeições em superfícies metálicas e peças automotivas, com excelente aderência e lixamento leve.',
    yieldInfo:
      'Lata de 900 g com catalisador peróxido. Secagem rápida pronta para lixamento em poucos minutos.',
    howToUse:
      'Misture a quantidade necessária com o catalisador na proporção indicada e aplique com aplicador plástico em camadas finas.',
  },
];

export const MEGAMENU_DATA = {
  imobiliaria: {
    categories: [
      {
        id: 'destaques',
        label: 'Destaques da loja',
        productIds: [
          'suvinil-rende-cobre',
          'glasu-muda-facil',
          'coral-rende-muito',
          'iquine-decoratto-marmore',
        ],
      },
      {
        id: 'latas-18l',
        label: 'Latas 18L',
        productIds: [
          'glasu-maxima-eficiencia',
          'glasu-brilho-pratico',
          'glasu-pintura-essencial',
          'iquine-decoratto-marmore',
        ],
      },
      {
        id: 'galoes',
        label: 'Galões 3,6L e 900ml',
        productIds: [
          'suvinil-rende-cobre',
          'glasu-muda-facil',
          'coral-rende-muito',
          'glasu-maxima-eficiencia',
        ],
      },
      {
        id: 'linha-glasu',
        label: 'Linha Glasu! (Suvinil)',
        productIds: [
          'glasu-muda-facil',
          'glasu-maxima-eficiencia',
          'glasu-brilho-pratico',
          'glasu-pintura-essencial',
        ],
      },
      {
        id: 'efeitos',
        label: 'Efeitos e texturas',
        productIds: [
          'iquine-decoratto-marmore',
          'suvinil-rende-cobre',
          'coral-rende-muito',
          'glasu-brilho-pratico',
        ],
      },
    ],
  },
  automotiva: {
    categories: [
      {
        id: 'vernizes',
        label: 'Vernizes e acabamento',
        productIds: ['lazzudur-verniz-6100', 'anjo-octano-fx'],
      },
      {
        id: 'preparacao',
        label: 'Massas e preparação',
        productIds: ['anjo-octano-fx', 'lazzudur-verniz-6100'],
      },
    ],
  },
};

export const AUTOMOTIVA_SERVICE_CARDS = [
  {
    eyebrow: 'SISTEMA TINTOMÉTRICO',
    title: 'Cor automotiva na hora',
    desc: 'Preparamos bases poliéster e tonalidades originais sob medida na nossa máquina em Manaus.',
    ctaLabel: 'Consultar cor',
    href: WHATSAPP_URL,
  },
  {
    eyebrow: 'ESTOQUE COMPLETO',
    title: 'Sherwin-Williams, Wanda & Anjo',
    desc: 'Precisa de catalisadores, primers ou outra linha automotiva? Nossa equipe separa seu pedido.',
    ctaLabel: 'Falar no WhatsApp',
    href: WHATSAPP_URL,
  },
];

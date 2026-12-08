
/* Preencha exclusivamente com dados aprovados pelo proprietário. */
window.siteConfig = {
  whatsappNumber: "5588988565952",
  social: { instagram: "", github: "https://github.com/temagua29", linkedin: "" },
  portrait: { src: "", alt: "Retrato profissional de Thiago Tavares" },
  privacyUrl: "",
  whatsapp: {
    "orcamento": "https://wa.me/5588988565952?text=Ol%C3%A1%2C%20Thiago!%20Tudo%20bem%3F%20Acessei%20seu%20site%20e%20tenho%20interesse%20em%20desenvolver%20uma%20landing%20page%20para%20meu%20neg%C3%B3cio.%20Gostaria%20de%20saber%20mais%20sobre%20seus%20servi%C3%A7os%20e%20solicitar%20um%20or%C3%A7amento%20personalizado.",
    "essencial": "https://wa.me/5588988565952?text=Ol%C3%A1%2C%20Thiago!%20Conheci%20seu%20trabalho%20atrav%C3%A9s%20do%20seu%20site%20e%20tenho%20interesse%20no%20Plano%20Essencial%20de%20R%24%20497.%20Gostaria%20de%20conversar%20sobre%20meu%20projeto%20e%20saber%20como%20podemos%20come%C3%A7ar.",
    "profissional": "https://wa.me/5588988565952?text=Ol%C3%A1%2C%20Thiago!%20Acessei%20seu%20site%20e%20tenho%20interesse%20no%20Plano%20Profissional%20de%20R%24%20897.%20Gostaria%20de%20desenvolver%20uma%20landing%20page%20para%20meu%20neg%C3%B3cio%20e%20conhecer%20os%20pr%C3%B3ximos%20passos%20para%20a%20contrata%C3%A7%C3%A3o.",
    "premium": "https://wa.me/5588988565952?text=Ol%C3%A1%2C%20Thiago!%20Tenho%20interesse%20no%20Plano%20Premium%20de%20R%24%201.497.%20Gostaria%20de%20conversar%20sobre%20as%20necessidades%20do%20meu%20neg%C3%B3cio%20e%20desenvolver%20uma%20landing%20page%20personalizada.",
    "manutencao": "https://wa.me/5588988565952?text=Ol%C3%A1%2C%20Thiago!%20Tenho%20interesse%20no%20servi%C3%A7o%20de%20manuten%C3%A7%C3%A3o%20mensal%20de%20sites.%20Gostaria%20de%20conhecer%20as%20op%C3%A7%C3%B5es%20dispon%C3%ADveis%2C%20os%20valores%20e%20os%20servi%C3%A7os%20inclusos."
  },
  maintenance: { min: 79, max: 199 },
  plans: [
    { id: "essential", whatsapp: "essencial", name: "Essencial", price: 497, days: [3, 5], description: "Ideal para pequenos negócios e profissionais autônomos.", features: ["Landing page com até 5 seções", "Design responsivo", "Integração com WhatsApp", "SEO básico", "Otimização de carregamento", "1 rodada de alterações", "Auxílio na publicação"] },
    { id: "professional", whatsapp: "profissional", name: "Profissional", price: 897, days: [5, 7], recommended: true, description: "Ideal para empresas que desejam fortalecer sua presença digital e captar clientes.", features: ["Landing page com até 8 seções", "Design personalizado", "Integração com WhatsApp", "Formulário de captação", "Animações e microinterações", "SEO básico", "Otimização de performance", "Configuração do Google Analytics", "2 rodadas de alterações", "Auxílio na publicação"] },
    { id: "premium", whatsapp: "premium", name: "Premium", price: 1497, days: [7, 10], description: "Ideal para empresas que precisam de uma solução mais completa.", features: ["Design exclusivo", "Estrutura personalizada", "Copywriting", "Animações avançadas", "Integrações personalizadas conforme escopo", "Google Analytics", "Pixel e eventos de conversão", "SEO básico", "Otimização de performance", "3 rodadas de alterações", "Auxílio na publicação", "Suporte técnico por 30 dias"] }
  ],
  projects: [
    {
      "id": "vertice",
      "name": "Vértice",
      "category": "Arquitetura e interiores",
      "description": "Portfólio editorial para um estúdio de arquitetura e interiores. Fotografias em grande formato e galerias de projetos apresentam os espaços e conduzem à seção de contato.",
      "url": "https://temagua29.github.io/vertice/",
      "desktopImage": "assets/images/projects/vertice-desktop.webp",
      "mobileImage": "assets/images/projects/vertice-mobile.webp",
      "alt": "capa em tons naturais com fotografia de arquitetura",
      "technologies": [
        "HTML5",
        "CSS3",
        "JavaScript"
      ],
      "concept": true,
      "featured": true
    },
    {
      "id": "rua85",
      "name": "RUA 85",
      "category": "Moda streetwear",
      "description": "Vitrine neobrutalista para o lançamento Território. Tipografia condensada, detalhes em laranja, catálogo e lookbook traduzem a identidade urbana da coleção.",
      "url": "https://temagua29.github.io/rua85/",
      "desktopImage": "assets/images/projects/rua85-desktop.webp",
      "mobileImage": "assets/images/projects/rua85-mobile.webp",
      "alt": "capa com tipografia condensada e acentos em laranja",
      "technologies": [
        "HTML5",
        "CSS3",
        "JavaScript"
      ],
      "concept": true
    },
    {
      "id": "essenza",
      "name": "Essenza",
      "category": "Odontologia",
      "description": "Landing page de odontologia com paleta verde e creme. Organiza os tratamentos, apresenta os espaços da clínica e orienta o visitante pelo formulário de solicitação de avaliação.",
      "url": "https://temagua29.github.io/essenza/",
      "desktopImage": "assets/images/projects/essenza-desktop.webp",
      "mobileImage": "assets/images/projects/essenza-mobile.webp",
      "alt": "capa em verde e creme com retrato de uma mulher sorrindo",
      "technologies": [
        "HTML5",
        "CSS3",
        "JavaScript"
      ],
      "concept": true
    },
    {
      "id": "solaris",
      "name": "Solaris",
      "category": "Energia solar",
      "description": "Página de soluções fotovoltaicas para residências, empresas e propriedades rurais. Um simulador interativo compara a despesa atual à estimada e encaminha o visitante para o orçamento.",
      "url": "https://temagua29.github.io/solaris/",
      "desktopImage": "assets/images/projects/solaris-desktop.webp",
      "mobileImage": "assets/images/projects/solaris-mobile.webp",
      "alt": "capa de energia solar com fotografia de painéis",
      "technologies": [
        "HTML5",
        "CSS3",
        "JavaScript"
      ],
      "concept": true
    },
    {
      "id": "vitor",
      "name": "Vitor Martins Performance",
      "category": "Consultoria fitness",
      "description": "Landing page de consultoria de treino com contraste alto e tipografia esportiva. Apresenta o método de acompanhamento e usa um quiz para indicar uma opção entre os planos demonstrativos.",
      "url": "https://temagua29.github.io/Vitor-Martins-Performance/",
      "desktopImage": "assets/images/projects/vitor-desktop.webp",
      "mobileImage": "assets/images/projects/vitor-mobile.webp",
      "alt": "capa esportiva com título condensado sobre fundo escuro",
      "technologies": [
        "HTML5",
        "CSS3",
        "JavaScript"
      ],
      "concept": true
    }
  ]
};

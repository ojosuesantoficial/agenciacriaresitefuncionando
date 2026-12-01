export const BRAND = {
  name: "Agencia Criare",
  shortName: "Criare",
  studioLine: "Estúdio Digital & Criativo",
  email: "contato@agenciacriare.com.br",
  phoneDisplay: "+55 41 99127-8579",
  phoneRaw: "5541991278579",
  city: "Curitiba, Brasil",
  siteUrl: "https://agenciacriare.com.br",
};

export const WHATSAPP_MESSAGE =
  "Olá! Estou no site e quero fazer meu site. Pode me ajudar?";

export const whatsappLink = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${BRAND.phoneRaw}?text=${encodeURIComponent(message)}`;

export const NAV_LINKS = [
  { id: "services", label: "Serviços", href: "#services" },
  { id: "work", label: "Portfólio", href: "#work" },
  { id: "reviews", label: "Avaliações", href: "#reviews" },
  { id: "studio", label: "Equipe", href: "#studio" },
  { id: "referral", label: "Parceiros", href: "#referral" },
  { id: "faq", label: "FAQ", href: "#faq" },
  { id: "contact", label: "Contato", href: "#contact" },
];

export type ServiceCategory =
  | "Desenvolvimento Web"
  | "Sites 3D Animados"
  | "Desenvolvimento E-commerce"
  | "Design Gráfico"
  | "Animação 3D em Vídeo"
  | "Deploy & Configuração Cloud"
  | "Manutenção de Sites";

export type BusinessCategory =
  | "Restaurante"
  | "Imobiliária"
  | "Designers"
  | "Cabeleireiros"
  | "Pizzarias"
  | "Hamburguerias"
  | "Academia"
  | "E-commerce"
  | "Portfólio"
  | "Automotivo"
  | "Fotografia"
  | "Cafeterias"
  | "Turismo";

export interface Service {
  id: string;
  number: string;
  title: ServiceCategory;
  category: string;
  icon: string;
  description: string;
  longDescription: string;
  tech: string[];
  subcategories: string[];
  deliverables: string[];
  timeline: string;
  image: string;
  accent: string;
}

export const SERVICES: Service[] = [
  {
    id: "srv-1",
    number: "01",
    title: "Desenvolvimento Web",
    category: "Engenharia",
    icon: "Globe",
    description:
      "Aplicações web sob medida, sites WordPress e plataformas de alta performance feitas para o seu negócio. Rápidas, responsivas e prontas para SEO.",
    longDescription:
      "Desenvolvemos sites e aplicações web escritos à mão, sem templates genéricos: arquitetura limpa, animações fluidas e performance de primeira linha para empresas que querem se destacar.",
    tech: ["Código Sob Medida", "WordPress & CMS", "Tailwind & TS", "Next.js 15"],
    subcategories: [
      "Sites Empresariais",
      "Sites de Portfólio",
      "Landing Pages",
      "Sites Corporativos",
      "Sites Personalizados",
      "Redesign & Revitalização",
    ],
    deliverables: [
      "Código próprio e aplicações web modernas",
      "Integração com WordPress & CMS",
      "SEO e Core Web Vitals 99+",
      "Código-fonte completo e painel administrativo",
    ],
    timeline: "Definido conforme o escopo do projeto",
    image: "/images/services/service_web_dev_1790513257884.jpg",
    accent: "sky",
  },
  {
    id: "srv-2",
    number: "02",
    title: "Sites 3D Animados",
    category: "Tecnologia Criativa",
    icon: "Box",
    description:
      "Experiências digitais imersivas em três disciplinas distintas: atmosferas 3D cinematográficas, produtos interativos no hero e revelações guiadas por scroll.",
    longDescription:
      "Criamos experiências espaciais com qualidade de cinema, modelos interativos acelerados por GPU e atmosferas WebGL fluidas, otimizadas para 60 FPS.",
    tech: ["Three.js & 3D WebGL", "Shaders WebGL", "Canvas 60 FPS"],
    subcategories: [
      "Experiências Interativas de Produto 3D",
      "Sites 3D Cinematográficos",
      "Animação Guiada por Scroll",
    ],
    deliverables: [
      "Hero interativo com motor de variantes de produto",
      "Fundos cinematográficos em vídeo por seção",
      "Scrub frame-a-frame no padrão Apple",
      "Streaming abaixo de 2MB e 60 FPS no celular",
    ],
    timeline: "Definido conforme o escopo do projeto",
    image: "/images/services/service_3d_web_1790513273723.jpg",
    accent: "violet",
  },
  {
    id: "srv-3",
    number: "03",
    title: "Desenvolvimento E-commerce",
    category: "Comércio",
    icon: "ShoppingBag",
    description:
      "Lojas virtuais de alta conversão em Shopify, WooCommerce ou arquitetura própria em React / Next.js, com checkout rápido e pagamentos seguros.",
    longDescription:
      "Montamos operações de venda completas — do catálogo ao checkout — com foco absoluto em conversão, velocidade e experiência de compra impecável.",
    tech: ["Shopify & Plus", "WooCommerce", "Loja Sob Medida", "Checkout Stripe"],
    subcategories: [
      "Loja para Qualquer Nicho",
      "Atacado B2B & Compras em Volume",
      "Marketplace Multivendedor",
      "Produtos Digitais & Assinaturas",
    ],
    deliverables: [
      "Lojas Shopify, WooCommerce e React sob medida",
      "Carrinho em menos de 1s e checkout em 1 clique",
      "Sincronização de estoque e moedas",
      "Otimização de funil e taxa de conversão",
    ],
    timeline: "Definido conforme o escopo do projeto",
    image: "/images/services/service_ecommerce_1790513288467.jpg",
    accent: "emerald",
  },
  {
    id: "srv-4",
    number: "04",
    title: "Design Gráfico",
    category: "Design & Identidade",
    icon: "Palette",
    description:
      "Identidades de marca memoráveis, logotipos, materiais de marketing e visuais modernos que fazem o seu negócio se destacar.",
    longDescription:
      "Construímos sistemas visuais completos: estratégia de marca, tipografia, paleta, vetores e peças de campanha com acabamento premium.",
    tech: ["Figma Systems", "Brand Kits", "Vetores", "Tipografia"],
    subcategories: [
      "Design de Logo",
      "Design de Produto",
      "Design de Thumbnail",
      "Design para Redes Sociais",
    ],
    deliverables: [
      "Manual de marca completo e kit vetorial",
      "Design system no Figma",
      "Arquivos em alta resolução",
      "Regras de tipografia e paleta",
    ],
    timeline: "Definido conforme o escopo do projeto",
    image: "/images/services/service_brand_design_1790513301396.jpg",
    accent: "pink",
  },
  {
    id: "srv-5",
    number: "05",
    title: "Animação 3D em Vídeo",
    category: "Estúdio de Vídeo",
    icon: "Film",
    description:
      "Vídeos curtos em 3D, revelações de logo, demonstrações de produto e promos para redes sociais com alto impacto.",
    longDescription:
      "Produzimos animações 3D cinematográficas, com iluminação realista, som e cortes otimizados para cada plataforma.",
    tech: ["3D Cinematográfico", "4K 60fps", "WebM Transparente", "Efeitos Sonoros"],
    subcategories: [
      "Animação de Logo",
      "Animação de Produto",
      "Animação de Marca",
      "Vídeos Promocionais",
    ],
    deliverables: [
      "Master 4K 60fps (até 1 minuto)",
      "WebM com canal alpha para sites",
      "Efeitos sonoros e legendas cinéticas",
      "Formatos multiplataforma (16:9, 9:16)",
    ],
    timeline: "Definido conforme o escopo do projeto",
    image: "/images/services/service_video_anim_1790513313691.jpg",
    accent: "amber",
  },
  {
    id: "srv-6",
    number: "06",
    title: "Deploy & Configuração Cloud",
    category: "Cloud & Infraestrutura",
    icon: "Cloud",
    description:
      "Hospedagem em cloud sem downtime, configuração de VPS, pipelines de CI/CD automatizados e segurança de domínio.",
    longDescription:
      "Colocamos o seu produto no ar com infraestrutura profissional: CDN global, SSL, containers, monitoramento e automação de deploy.",
    tech: ["Cloudflare Edge", "Linux VPS & Docker", "Vercel & AWS", "SSL / HSTS"],
    subcategories: [
      "Deploy de Frontend & Aplicações",
      "Configuração de Linux VPS & Docker",
      "Domínio, DNS & Segurança Cloudflare",
      "CI/CD Automatizado & GitHub Actions",
    ],
    deliverables: [
      "Infraestrutura Cloudflare / AWS / Azure / Vercel",
      "SSL e HSTS automatizados",
      "Cache global na borda (CDN)",
      "Pipelines CI/CD com GitHub Actions",
    ],
    timeline: "Definido conforme o escopo do projeto",
    image: "/images/services/service_cloud_setup_1790513329153.jpg",
    accent: "cyan",
  },
  {
    id: "srv-7",
    number: "07",
    title: "Manutenção de Sites",
    category: "Suporte & SRE",
    icon: "ShieldCheck",
    description:
      "Monitoramento de disponibilidade 24/7, atualizações de segurança, correção de bugs e otimização contínua de velocidade.",
    longDescription:
      "Cuidamos do seu site todos os dias: monitoramento, patches, backup, hardening e ajustes finos de performance.",
    tech: ["Monitoramento 24/7", "Correção de Bugs", "Velocidade 95+", "Patches"],
    subcategories: ["Correção de Bugs", "Atualizações", "Otimização de Performance"],
    deliverables: [
      "Alertas de disponibilidade em tempo real",
      "Auditorias de segurança proativas",
      "Tuning de consultas e banco de dados",
      "SLA de resposta prioritária",
    ],
    timeline: "Definido conforme o escopo do projeto",
    image: "/images/services/service_maintenance_1790513345000.jpg",
    accent: "teal",
  },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  businessCategory?: BusinessCategory;
  demoSlug?: string;
  subcategory: string;
  technologies: string[];
  imageUrl: string;
  liveUrl: string;
  client: string;
  year: string;
  metrics: string;
  type?: "video" | "artwork" | "website";
}

export const PROJECTS: Project[] = [
  {
    id: "proj-velora-perfumes",
    title: "VELORA – Site E-commerce de Perfumaria de Luxo",
    description:
      "Um site elegante de perfumaria de luxo inspirado na alta perfumaria parisiense, com fragrâncias premium, visuais imersivos e uma experiência de compra sofisticada.",
    category: "Sites 3D Animados",
    businessCategory: "E-commerce",
    subcategory: "Sites 3D Cinematográficos",
    technologies: ["Three.js", "WebGL", "React", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Visualizador 3D"],
    imageUrl: "/images/showcases/velora.webp",
    liveUrl: "https://velora-parfums-paris.fatimakhan72880.workers.dev/",
    client: "VELORA Parfums Paris",
    year: "2026",
    metrics: "Visualizador 3D cinematográfico · Estética de luxo parisiense · Motor de e-commerce",
    type: "website",
  },
  {
    id: "proj-juicydrop",
    title: "JuicyDrop – Site E-commerce de Bebidas Premium",
    description:
      "Um site vibrante de bebidas com refrigerantes gelados, vitrines interativas de produto, montagem personalizada de kits de 12 unidades e uma experiência de compra fluida.",
    category: "Sites 3D Animados",
    businessCategory: "E-commerce",
    subcategory: "Experiências Interativas de Produto 3D",
    technologies: ["Three.js", "WebGL", "React", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Vitrine 3D Interativa"],
    imageUrl: "/images/showcases/juicydrop.webp",
    liveUrl: "https://juicydrop.fatimakhan72880.workers.dev/",
    client: "JuicyDrop Sparkling Drinks",
    year: "2026",
    metrics: "Rotação 3D interativa da lata · Configurador de kit de 12 · Experiência em 60fps",
    type: "website",
  },
  {
    id: "proj-vauban-geneve",
    title: "VAUBAN GENÈVE – Site de Relógios Suíços de Luxo",
    description:
      "Um site premium de relógios suíços que apresenta alta relojoaria, peças exclusivas, maestria artesanal e serviços de concierge sob medida em uma experiência elegante.",
    category: "Sites 3D Animados",
    businessCategory: "E-commerce",
    subcategory: "Animação Guiada por Scroll",
    technologies: ["Three.js", "WebGL", "GSAP", "React", "TypeScript", "Tailwind CSS", "Animação por Scroll", "Cloudflare Workers"],
    imageUrl: "/images/showcases/vauban-geneve.webp",
    liveUrl: "https://vauban-gen-ve-web.fatimakhan72880.workers.dev/",
    client: "VAUBAN GENÈVE Haute Horlogerie",
    year: "2026",
    metrics: "Coreografia 3D por scroll · Alta relojoaria suíça · Experiência de luxo sob medida",
    type: "website",
  },
  {
    id: "proj-la-veranda",
    title: "La Véranda – Site de Restaurante de Luxo",
    description:
      "Um site premium de alta gastronomia italiana com visuais elegantes, menu refinado, experiências gastronômicas imersivas e reservas de mesa integradas.",
    category: "Desenvolvimento Web",
    businessCategory: "Restaurante",
    subcategory: "Sites Empresariais",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Interface Interativa"],
    imageUrl: "/images/showcases/la-veranda.png",
    liveUrl: "https://v-la-v-randa-web-servicecc.fatimakhan72880.workers.dev/",
    client: "La Véranda Ristorante Storico",
    year: "2026",
    metrics: "100% responsivo · Reservas de mesa integradas · Luxo em alta gastronomia",
    type: "website",
  },
  {
    id: "proj-marginal",
    title: "Marginal – Site de Estúdio Criativo & Tipografia",
    description:
      "Um site sofisticado de estúdio criativo que apresenta identidade de marca, tipografia autoral e design editorial, com estética minimalista e galerias imersivas.",
    category: "Desenvolvimento Web",
    businessCategory: "Designers",
    subcategory: "Sites de Portfólio",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Grid Editorial", "Design Tipográfico"],
    imageUrl: "/images/showcases/marginal.png",
    liveUrl: "https://marginal.fatimakhan72880.workers.dev/",
    client: "Marginal Type & Design Practice",
    year: "2026",
    metrics: "Layout editorial · Arquitetura tipográfica autoral · Microinterações em 60fps",
    type: "website",
  },
  {
    id: "proj-aurelia-automobili",
    title: "AURELIA – Site de Automotiva Elétrica de Luxo",
    description:
      "Um site automotivo premium que apresenta grand tourers elétricos exclusivos, engenharia de ponta, interiores elegantes e personalização imersiva do veículo.",
    category: "Desenvolvimento Web",
    businessCategory: "Automotivo",
    subcategory: "Sites Personalizados",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Configurador de Veículo", "UI Grand Tourer"],
    imageUrl: "/images/showcases/aurelia.webp",
    liveUrl: "https://aurelia-automobili-modena.fatimakhan72880.workers.dev/",
    client: "AURELIA Automobili Modena",
    year: "2026",
    metrics: "Grand tourer elétrico exclusivo · Configurador imersivo · Experiência automotiva de luxo",
    type: "website",
  },
  {
    id: "proj-luxora-estates",
    title: "LUXORA ESTATES – Site de Imóveis de Alto Padrão",
    description:
      "Um site imobiliário premium com residências privadas exclusivas, arquitetura de classe mundial, interiores sob medida e imóveis em Dubai, Marbella, Paris e na Riviera Francesa.",
    category: "Desenvolvimento Web",
    businessCategory: "Imobiliária",
    subcategory: "Sites Corporativos",
    technologies: ["React", "TypeScript", "Tailwind CSS", "Cloudflare Workers", "Vitrine de Imóveis", "Galeria de Alta Performance"],
    imageUrl: "/images/showcases/luxora.webp",
    liveUrl: "https://luxora-estatess.fatimakhan72880.workers.dev/",
    client: "LUXORA ESTATES International",
    year: "2026",
    metrics: "Imóveis de ultra luxo · Portfólios globais · Vitrines arquitetônicas exclusivas",
    type: "website",
  },
  {
    id: "proj-brand-identity-corporate-logos",
    title: "Identidade Visual",
    description:
      "Vitrine profissional de logotipos com designs corporativos, criada com detalhes estéticos modernos e pensada para apresentação visual limpa.",
    category: "Design Gráfico",
    businessCategory: "Designers",
    subcategory: "Design de Logo",
    technologies: ["Adobe Illustrator", "Vetores", "Identidade Corporativa", "Manual de Marca", "Tipografia de Precisão", "Apresentação Full HD"],
    imageUrl: "/images/showcases/brand-identity.jpg",
    liveUrl: "/images/showcases/brand-identity.jpg",
    client: "Marcas corporativas & comerciais",
    year: "2026",
    metrics: "4 conceitos de marca únicos · Detalhes estéticos modernos · Entrega 100% vetorial",
    type: "artwork",
  },
  {
    id: "proj-pro-audio-product-design",
    title: "Pro Audio",
    description:
      "Sistema de som com qualidade de estúdio, com design acústico de alto nível e construído para performance sonora cristalina.",
    category: "Design Gráfico",
    businessCategory: "Designers",
    subcategory: "Design de Produto",
    technologies: ["Embalagem de Produto", "Mockup 3D", "Adobe Photoshop", "Adobe Illustrator", "Campanha Comercial", "Visuais em Alta Resolução"],
    imageUrl: "/images/showcases/pro-audio.jpg",
    liveUrl: "/images/showcases/pro-audio.jpg",
    client: "Pro Audio",
    year: "2026",
    metrics: "Design acústico de estúdio · Mockup 3D de produto · Arte comercial premium",
    type: "artwork",
  },
  {
    id: "proj-yt-thumbnail-design",
    title: "Thumbnail para YouTube",
    description:
      "Layout de vídeo com alto CTR, desenhado para máxima retenção de audiência e apresentação visual limpa.",
    category: "Design Gráfico",
    businessCategory: "Designers",
    subcategory: "Design de Thumbnail",
    technologies: ["Thumbnail YouTube", "Adobe Photoshop", "Estratégia de Alto CTR", "Tipografia & Recortes", "1080p Full HD", "Engajamento Visual"],
    imageUrl: "/images/showcases/thumbnail.jpg",
    liveUrl: "/images/showcases/thumbnail.jpg",
    client: "Criadores de conteúdo & canais",
    year: "2026",
    metrics: "Layout de alto CTR · 1920x1080 Full HD · Máximo engajamento",
    type: "artwork",
  },
  {
    id: "proj-social-design-confections",
    title: "Design para Redes Sociais",
    description:
      "Banner promocional para marca de confeitaria artesanal, criado com detalhes estéticos elegantes e apresentação visual limpa.",
    category: "Design Gráfico",
    businessCategory: "Designers",
    subcategory: "Design para Redes Sociais",
    technologies: ["Banner para Redes", "Adobe Photoshop", "Campanha de Marca", "Publicidade Digital", "Tipografia & Layout", "Visuais em Alta Resolução"],
    imageUrl: "/images/showcases/social-design.jpg",
    liveUrl: "/images/showcases/social-design.jpg",
    client: "Divine Confections",
    year: "2026",
    metrics: "Banner promocional artesanal · Detalhes estéticos elegantes · Campanha em alta resolução",
    type: "artwork",
  },

  {
    id: "demo-brasa-e-mel",
    title: "Brasa & Mel — Restaurante Autoral",
    description: "Uma presença editorial para restaurante autoral, com cardápio por momentos, reservas rápidas e uma atmosfera quente inspirada em Brasa & Mel.",
    category: "Desenvolvimento Web",
    businessCategory: "Restaurante",
    demoSlug: "brasa-e-mel",
    subcategory: "Sites Empresariais",
    technologies: ["React", "Direção de Arte", "Cardápio Digital", "Reservas", "Tailwind CSS"],
    imageUrl: "/images/templates/vibran-modelos.webp",
    liveUrl: "/demo/brasa-e-mel",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Cardápio por experiência · Reservas com CTA direto",
    type: "website",
  },
  {
    id: "demo-luxora-residencias",
    title: "Luxora Residências — Imobiliária",
    description: "Vitrine imobiliária de alto padrão com busca visual, imóveis selecionados e atendimento concierge para compradores exigentes.",
    category: "Desenvolvimento Web",
    businessCategory: "Imobiliária",
    demoSlug: "luxora-residencias",
    subcategory: "Sites Corporativos",
    technologies: ["React", "Busca de Imóveis", "Galeria Editorial", "Filtros", "Tailwind CSS"],
    imageUrl: "/images/templates/origem-aplicativos.webp",
    liveUrl: "/demo/luxora-residencias",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Filtros de imóveis · Agendamento de visita",
    type: "website",
  },
  {
    id: "demo-lumora-studio",
    title: "Lumora Studio — Designers",
    description: "Portfólio de design e engenharia com narrativa visual escura, projetos selecionados e contato para novas colaborações.",
    category: "Desenvolvimento Web",
    businessCategory: "Designers",
    demoSlug: "lumora-studio",
    subcategory: "Sites de Portfólio",
    technologies: ["React", "Direção de Arte", "Motion UI", "Case Studies", "Tailwind CSS"],
    imageUrl: "/images/templates/lumora.webp",
    liveUrl: "/demo/lumora-studio",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Portfólio editorial · Apresentação de cases",
    type: "website",
  },
  {
    id: "demo-studio-fio",
    title: "Studio Fio — Cabeleireiros",
    description: "Landing elegante para salão contemporâneo, com serviços, profissionais, agenda e uma experiência de marca pronta para converter.",
    category: "Desenvolvimento Web",
    businessCategory: "Cabeleireiros",
    demoSlug: "studio-fio",
    subcategory: "Landing Pages",
    technologies: ["React", "Agenda de Serviços", "Branding", "Mobile First", "Tailwind CSS"],
    imageUrl: "/images/templates/drip.webp",
    liveUrl: "/demo/studio-fio",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Menu de serviços · Agendamento via WhatsApp",
    type: "website",
  },
  {
    id: "demo-forno-dezessete",
    title: "Forno 17 — Pizzaria",
    description: "Site de pizzaria artesanal com sabores da casa, massa de longa fermentação, pedido rápido e identidade inspirada em forno aceso.",
    category: "Desenvolvimento E-commerce",
    businessCategory: "Pizzarias",
    demoSlug: "forno-17",
    subcategory: "Loja para Qualquer Nicho",
    technologies: ["React", "Menu Digital", "Pedido Rápido", "Microinterações", "Tailwind CSS"],
    imageUrl: "/images/templates/vibran-modelos.webp",
    liveUrl: "/demo/forno-17",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Sabores da casa · Pedido pelo WhatsApp",
    type: "website",
  },
  {
    id: "demo-burguer-club",
    title: "Burguer Club — Hamburgueria",
    description: "Cardápio digital com combos, adicionais e destaque para o lanche campeão, pensado para reduzir o caminho entre desejo e pedido.",
    category: "Desenvolvimento E-commerce",
    businessCategory: "Hamburguerias",
    demoSlug: "burguer-club",
    subcategory: "Loja para Qualquer Nicho",
    technologies: ["React", "Cardápio Digital", "Combos", "Carrinho", "Tailwind CSS"],
    imageUrl: "/images/templates/origem-aplicativos.webp",
    liveUrl: "/demo/burguer-club",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Combos e adicionais · CTA de pedido rápido",
    type: "website",
  },
  {
    id: "demo-baseline-club",
    title: "Baseline Club — Academia",
    description: "Experiência esportiva para academia e clube, com aulas, planos, professores e uma chamada clara para começar a treinar.",
    category: "Desenvolvimento Web",
    businessCategory: "Academia",
    demoSlug: "baseline-club",
    subcategory: "Sites Empresariais",
    technologies: ["React", "Grade de Aulas", "Planos", "Performance", "Tailwind CSS"],
    imageUrl: "/images/templates/baseline.webp",
    liveUrl: "/demo/baseline-club",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Grade de aulas · Planos e inscrição",
    type: "website",
  },
  {
    id: "demo-soda-lab",
    title: "Soda Lab — E-commerce de Bebidas",
    description: "Vitrine de bebidas com sabores, kits, seleção de produtos e um palco colorido para uma marca DTC com personalidade.",
    category: "Desenvolvimento E-commerce",
    businessCategory: "E-commerce",
    demoSlug: "soda-lab",
    subcategory: "Loja para Qualquer Nicho",
    technologies: ["React", "Vitrine de Produto", "Kits", "Carrinho", "Tailwind CSS"],
    imageUrl: "/images/templates/soda.webp",
    liveUrl: "/demo/soda-lab",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Vitrine de sabores · Kits de assinatura",
    type: "website",
  },
  {
    id: "demo-laocoon-atelier",
    title: "Laocoon Atelier — Portfólio",
    description: "Portfólio de artista e diretor de arte com ritmo cinematográfico, trabalhos em destaque e contato para projetos especiais.",
    category: "Sites 3D Animados",
    businessCategory: "Portfólio",
    demoSlug: "laocoon-atelier",
    subcategory: "Sites 3D Cinematográficos",
    technologies: ["React", "Portfólio Visual", "Motion Design", "Scroll Storytelling", "Tailwind CSS"],
    imageUrl: "/images/templates/laocoon.webp",
    liveUrl: "/demo/laocoon-atelier",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Cases em destaque · Narrativa visual",
    type: "website",
  },
  {
    id: "demo-polaroid-foto",
    title: "Polaroid — Fotografia",
    description: "Portfólio fotográfico com galeria em varal, seleção de ensaios e uma apresentação leve para fotógrafos autorais.",
    category: "Desenvolvimento Web",
    businessCategory: "Fotografia",
    demoSlug: "polaroid-foto",
    subcategory: "Sites de Portfólio",
    technologies: ["React", "Galeria Interativa", "Editorial", "Contato", "Tailwind CSS"],
    imageUrl: "/images/templates/polaroid.webp",
    liveUrl: "/demo/polaroid-foto",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Galeria de ensaios · Orçamento de sessão",
    type: "website",
  },
  {
    id: "demo-bate-forte",
    title: "Bate Forte — Cafeteria",
    description: "Uma cafeteria vibrante com cafés especiais, milkshakes, brunch e uma pausa gostosa para todos os ritmos do dia.",
    category: "Desenvolvimento Web",
    businessCategory: "Cafeterias",
    demoSlug: "bate-forte",
    subcategory: "Sites Empresariais",
    technologies: ["React", "Cardápio Digital", "Direção de Arte", "Mobile First", "Tailwind CSS"],
    imageUrl: "/images/templates/vibran-modelos.webp",
    liveUrl: "/demo/bate-forte",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Cardápio de bebidas · Experiência de cafeteria",
    type: "website",
  },

  {
    id: "prompt-maison-horlogerie",
    title: "Maison Horlogerie — Relógios de Luxo",
    description: "Maison de alta relojoaria com coleções cromáticas, relógio central em motion, partículas e narrativa por scroll.",
    category: "Sites 3D Animados",
    businessCategory: "E-commerce",
    demoSlug: "maison-horlogerie",
    subcategory: "Sites 3D Cinematográficos",
    technologies: ["React", "Motion 3D", "Collections Scroll", "Parallax", "Tailwind CSS"],
    imageUrl: "/images/showcases/vauban-geneve.webp",
    liveUrl: "/demo/prompt/maison-horlogerie",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Coleções interativas · Narrativa de alta relojoaria",
    type: "website",
  },
  {
    id: "prompt-basilico",
    title: "Basilico — Restaurante Cinematográfico",
    description: "Experiência de fine dining com vídeo hero, menu em modal, pratos em destaque e reserva de mesa em motion lento.",
    category: "Sites 3D Animados",
    businessCategory: "Restaurante",
    demoSlug: "basilico",
    subcategory: "Sites 3D Cinematográficos",
    technologies: ["React", "Hero em Vídeo", "Menu Modal", "Scroll Reveal", "Tailwind CSS"],
    imageUrl: "/images/showcases/la-veranda.png",
    liveUrl: "/demo/prompt/basilico",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Menu modal · Reserva com CTA direto",
    type: "website",
  },
  {
    id: "prompt-zedian",
    title: "ZEDIAN — Portfólio Interativo",
    description: "Portfólio de designer com cartão de identificação arrastável, deck de projetos empilhados e transições com física.",
    category: "Sites 3D Animados",
    businessCategory: "Designers",
    demoSlug: "zedian",
    subcategory: "Sites 3D Cinematográficos",
    technologies: ["React", "Drag Physics", "Stacked Cards", "Framer Motion", "Tailwind CSS"],
    imageUrl: "/images/showcases/marginal.png",
    liveUrl: "/demo/prompt/zedian",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Cartão arrastável · Deck 3D de projetos",
    type: "website",
  },
  {
    id: "prompt-northline",
    title: "NORTHLINE — Imobiliária Comercial",
    description: "Landing premium de real estate com vídeo hero, cards de propriedades em glassmorphism e destaque dourado por hover.",
    category: "Sites 3D Animados",
    businessCategory: "Imobiliária",
    demoSlug: "northline-commercial",
    subcategory: "Sites 3D Cinematográficos",
    technologies: ["React", "Hero em Vídeo", "Glassmorphism", "Scroll Reveal", "Tailwind CSS"],
    imageUrl: "/images/showcases/luxora.webp",
    liveUrl: "/demo/prompt/northline-commercial",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Propriedades em destaque · CTA comercial",
    type: "website",
  },
  {
    id: "prompt-luxonn",
    title: "LUXONN — Residências de Luxo",
    description: "Vitrine global de residências com vídeo de fundo, cartões flutuantes, parallax arquitetônico e showcase horizontal.",
    category: "Sites 3D Animados",
    businessCategory: "Imobiliária",
    demoSlug: "luxonn",
    subcategory: "Animação Guiada por Scroll",
    technologies: ["React", "Parallax", "Showcase Horizontal", "Cards Flutuantes", "Tailwind CSS"],
    imageUrl: "/images/showcases/aurelia.webp",
    liveUrl: "/demo/prompt/luxonn",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Showcase horizontal · Residências globais",
    type: "website",
  },
  {
    id: "prompt-oynta",
    title: "OYNTA — Agência de Experiências",
    description: "Site de agência com fundo líquido inspirado em WebGL, badge circular giratório e projetos em pilha 3D arrastável.",
    category: "Sites 3D Animados",
    businessCategory: "Designers",
    demoSlug: "oynta",
    subcategory: "Experiências Interativas de Produto 3D",
    technologies: ["React", "WebGL-inspired", "Stacked Cards", "Marquee Motion", "Tailwind CSS"],
    imageUrl: "/images/showcases/brand-identity.jpg",
    liveUrl: "/demo/prompt/oynta",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Fundo líquido · Pilha de projetos interativa",
    type: "website",
  },
  {
    id: "prompt-wanderly",
    title: "Wanderly — Turismo Premium",
    description: "Site de viagens com hero cinematográfico, destinos em bento grid, experiências e modal de descoberta.",
    category: "Sites 3D Animados",
    businessCategory: "Turismo",
    demoSlug: "wanderly",
    subcategory: "Sites 3D Cinematográficos",
    technologies: ["React", "Hero Cinematográfico", "Bento Grid", "Destination Modal", "Tailwind CSS"],
    imageUrl: "/images/templates/origem-aplicativos.webp",
    liveUrl: "/demo/prompt/wanderly",
    client: "Projeto experimental Criare",
    year: "2026",
    metrics: "Demo interna · Destinos interativos · Planejador de viagem",
    type: "website",
  },
];

export const PORTFOLIO_CATEGORIES: (BusinessCategory | "Todos")[] = [
  "Todos",
  "Restaurante",
  "Imobiliária",
  "Designers",
  "Cabeleireiros",
  "Pizzarias",
  "Hamburguerias",
  "Academia",
  "E-commerce",
  "Portfólio",
  "Automotivo",
  "Fotografia",
  "Cafeterias",
  "Turismo",
];

export interface FreeTemplate {
  id: string;
  title: string;
  category: string;
  source: string;
  previewUrl: string;
  previewImage: string;
  description: string;
  badge: string;
}

// Templates gratuitos identificados nos catálogos públicos. Cada card mantém a
// prévia navegável do site de origem, sem copiar conteúdo de áreas pagas.
export const FREE_TEMPLATES: FreeTemplate[] = [
  {
    id: "soda",
    previewImage: "/images/templates/soda.webp",
    title: "Soda",
    category: "E-commerce",
    source: "https://www.getlayers.ai/layer/soda",
    previewUrl: "https://www.getlayers.ai/layer/soda",
    description: "Bebida 3D com sabores, frutas flutuantes e interação por cursor.",
    badge: "GetLayers · Grátis",
  },
  {
    id: "lumora",
    previewImage: "/images/templates/lumora.webp",
    title: "Lumora",
    category: "Design 3D",
    source: "https://www.getlayers.ai/layer/lumora",
    previewUrl: "https://www.getlayers.ai/layer/lumora",
    description: "Estúdio de design e engenharia com atmosfera escura e movimento fluido.",
    badge: "GetLayers · Grátis",
  },
  {
    id: "laocoon",
    previewImage: "/images/templates/laocoon.webp",
    title: "Laocoon",
    category: "Portfólio",
    source: "https://www.getlayers.ai/layer/laocoon",
    previewUrl: "https://www.getlayers.ai/layer/laocoon",
    description: "Portfólio WebGL cinematográfico com escultura metálica e scroll imersivo.",
    badge: "GetLayers · Grátis",
  },
  {
    id: "bate-forte",
    previewImage: "/images/templates/vibran-modelos.webp",
    title: "Bate Forte",
    category: "Cafeteria",
    source: "https://vibran.dev/modelos.html#",
    previewUrl: "https://vibran.dev/modelos.html#",
    description: "Carrossel de milkshakes com sabores, parallax e menu que muda de cor.",
    badge: "Vibran · Grátis",
  },
  {
    id: "rastro-noturno",
    previewImage: "/images/templates/vibran-modelos.webp",
    title: "Rastro Noturno",
    category: "Automotivo",
    source: "https://vibran.dev/modelos.html#",
    previewUrl: "https://vibran.dev/modelos.html#",
    description: "Clube de carros com telemetria, conta-giros e estrada desenhada em SVG.",
    badge: "Vibran · Grátis",
  },
  {
    id: "brasa-mel",
    previewImage: "/images/templates/vibran-modelos.webp",
    title: "Brasa & Mel",
    category: "Restaurante",
    source: "https://vibran.dev/modelos.html#",
    previewUrl: "https://vibran.dev/modelos.html#",
    description: "Restaurante à luz de vela com cardápio animado e clima editorial.",
    badge: "Vibran · Grátis",
  },
  {
    id: "cardapio-burger",
    previewImage: "/images/templates/origem-aplicativos.webp",
    title: "Cardápio digital",
    category: "Hamburgueria",
    source: "https://origemdigital-br.floot.app/aplicativos",
    previewUrl: "https://origemdigital-br.floot.app/aplicativos",
    description: "Cardápio mobile com carrinho, pedido e atendimento pelo WhatsApp.",
    badge: "Origem Digital · Demo",
  },
  {
    id: "vitrine-imoveis",
    previewImage: "/images/templates/origem-aplicativos.webp",
    title: "Vitrine de imóveis",
    category: "Imobiliária",
    source: "https://origemdigital-br.floot.app/aplicativos",
    previewUrl: "https://origemdigital-br.floot.app/aplicativos",
    description: "Busca de imóveis com filtros de venda e locação e ficha detalhada.",
    badge: "Origem Digital · Demo",
  },
  {
    id: "grade-aulas",
    previewImage: "/images/templates/origem-aplicativos.webp",
    title: "Grade de aulas",
    category: "Academia",
    source: "https://origemdigital-br.floot.app/aplicativos",
    previewUrl: "https://origemdigital-br.floot.app/aplicativos",
    description: "Agenda de modalidades, horários e matrícula pelo WhatsApp.",
    badge: "Origem Digital · Demo",
  },
  {
    id: "drip",
    previewImage: "/images/templates/drip.webp",
    title: "Drip",
    category: "Esmalteria",
    source: "https://profitize.com.br/build/landing-pages/drip",
    previewUrl: "https://profitize.com.br/build/landing-pages/drip",
    description: "Landing page de esmalteria com cartas de serviços em leque.",
    badge: "Profitize · Grátis",
  },
  {
    id: "polaroid",
    previewImage: "/images/templates/polaroid.webp",
    title: "Polaroid Line Carousel",
    category: "Fotografia",
    source: "https://profitize.com.br/build/componentes/polaroid-line-carousel",
    previewUrl: "https://profitize.com.br/build/componentes/polaroid-line-carousel",
    description: "Galeria em varal com fotos que deslizam e balançam ao arrastar.",
    badge: "Profitize · Grátis",
  },
  {
    id: "baseline",
    previewImage: "/images/templates/baseline.webp",
    title: "Baseline",
    category: "Academia / Esportes",
    source: "https://www.getlayers.ai/layer/baseline",
    previewUrl: "https://www.getlayers.ai/layer/baseline",
    description: "Clube e academia de tênis com quadras, coaching e histórico.",
    badge: "GetLayers · Grátis",
  },
];

export const TECH_STACK = [
  { name: "Código Sob Medida & React 19", tag: "Desenvolvimento Web" },
  { name: "Next.js 15 & TypeScript", tag: "Full-Stack" },
  { name: ".NET & ASP.NET Core (C#)", tag: "Backend" },
  { name: "Three.js & 3D WebGL", tag: "Sites 3D" },
  { name: "Shaders WebGL & Canvas", tag: "Tecnologia Criativa" },
  { name: "Shopify & Shopify Plus", tag: "E-commerce" },
  { name: "WordPress & WooCommerce", tag: "CMS de Loja" },
  { name: "Design Systems no Figma", tag: "Design Gráfico" },
  { name: "Identidade Visual & Vetores", tag: "Branding" },
  { name: "Cinema 4D & After Effects", tag: "Animação em Vídeo" },
  { name: "GSAP & Motion Cinético", tag: "Motion Design" },
  { name: "Cloudflare & AWS Cloud", tag: "Cloud" },
  { name: "Docker, Kubernetes & Linux VPS", tag: "DevOps" },
  { name: "Azure & GitHub CI/CD", tag: "DevOps" },
  { name: "Checkout Global Stripe", tag: "Pagamentos" },
  { name: "Segurança & Monitoramento 24/7", tag: "Cuidado do Site" },
];

export const MILESTONES = [
  {
    stage: "Etapa 01 · Início do Projeto",
    percent: "25%",
    text: "Adiantamento inicial para reservar a agenda, fechar a arquitetura e começar o UI/UX e a configuração.",
  },
  {
    stage: "Etapa 02 · Meio do Projeto",
    percent: "35%",
    text: "Marco intermediário após a revisão do progresso de engenharia e do preview ao vivo em staging.",
  },
  {
    stage: "Etapa 03 · Entrega Final",
    percent: "40%",
    text: "Pago na conclusão do projeto, aprovação de QA, publicação ao vivo e transferência de 100% do código-fonte.",
  },
];

export interface Review {
  id: string;
  name: string;
  role: string;
  location: string;
  flag: string;
  projectType: string;
  quote: string;
  rating: number;
}

export const REVIEWS: Review[] = [
  {
    id: "rev-1",
    name: "Daniel Carter",
    role: "Gerente de Operações",
    location: "Austin, TX",
    flag: "🇺🇸",
    projectType: "Desenvolvimento Web",
    quote:
      "Queríamos sair do nosso WordPress travado e a equipe da Criare refez o site da empresa do zero em Next.js. Não tentaram nos vender o que não precisávamos, mantiveram tudo atualizado no WhatsApp e nossa nota de velocidade no celular saltou de 42 para 96.",
    rating: 5,
  },
  {
    id: "rev-2",
    name: "Bilal Qureshi",
    role: "Fundador",
    location: "Lahore, Paquistão",
    flag: "🇵🇰",
    projectType: "Design Gráfico",
    quote:
      "Recebemos o novo logo da marca, os arquivos da embalagem e o layout da landing page no Figma. Sem enrolação com infinitas versões — depois de dois ajustes de fonte e cor tínhamos arquivos prontos para impressão.",
    rating: 5,
  },
  {
    id: "rev-3",
    name: "Sarah Jenkins",
    role: "Proprietária de Loja",
    location: "Manchester, Reino Unido",
    flag: "🇬🇧",
    projectType: "Desenvolvimento E-commerce",
    quote:
      "Contratamos a Criare para redesenhar nossa loja Shopify e remover 9 apps pesados que travavam o checkout. As páginas de produto carregam muito mais rápido agora. Passamos um dia extra ajustando o espaçamento dos filtros no celular e resolveram na hora.",
    rating: 4.5,
  },
  {
    id: "rev-4",
    name: "Jonas Weber",
    role: "Cofundador",
    location: "Munique, Alemanha",
    flag: "🇩🇪",
    projectType: "Deploy & Configuração Cloud",
    quote:
      "Boa experiência migrando nosso SaaS da hospedagem compartilhada para Docker em um VPS de verdade com GitHub Actions e Cloudflare. O ambiente de staging precisou de alguns ajustes para nosso serviço antigo de webhooks; depois disso ficou sólido.",
    rating: 4,
  },
  {
    id: "rev-5",
    name: "Tomas Novak",
    role: "Diretor de Marketing",
    location: "Praga, Tchéquia",
    flag: "🇨🇿",
    projectType: "Sites 3D Animados",
    quote:
      "Tínhamos receio de que uma vitrine 3D em Three.js travasse em celulares comuns, então testamos em vários Androids intermediários antes de pagar a etapa final. Rodou perfeitamente e a taxa de rejeição da nossa landing caiu.",
    rating: 5,
  },
  {
    id: "rev-6",
    name: "Faisal Al-Harbi",
    role: "Sócio-Gerente",
    location: "Jeddah, Arábia Saudita",
    flag: "🇸🇦",
    projectType: "Desenvolvimento E-commerce",
    quote:
      "Nossa loja WooCommerce vivia dando erro fatal depois de uma atualização de plugin e o checkout levava mais de 6 segundos. Limparam o banco de dados, migraram para HPOS e alinharam o layout árabe/inglês corretamente.",
    rating: 5,
  },
  {
    id: "rev-7",
    name: "Claire Bennett",
    role: "Gerente de Marca",
    location: "Toronto, Canadá",
    flag: "🇨🇦",
    projectType: "Animação 3D em Vídeo",
    quote:
      "Precisávamos de um vídeo 3D de produto e cortes verticais para Reels para o lançamento no Kickstarter. A iluminação ficou natural, sem aquele CGI exagerado. Um ângulo precisou de nova renderização para respeitar as áreas seguras do TikTok e entregaram na mesma noite.",
    rating: 4.5,
  },
  {
    id: "rev-8",
    name: "Hassan Raza",
    role: "Cofundador",
    location: "Dubai, Emirados Árabes",
    flag: "🇦🇪",
    projectType: "Manutenção de Sites",
    quote:
      "Estamos no plano mensal de manutenção há 7 meses, depois de um problema de malware no nosso WordPress antigo. Limparam tudo na mesma noite, reforçaram o WAF da Cloudflare e fazem as atualizações antes de qualquer coisa quebrar.",
    rating: 5,
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    id: "faq-1",
    question: "Como é definido o prazo de entrega e o cronograma do projeto?",
    answer:
      "Os prazos e marcos de entrega são definidos especificamente para o seu escopo, requisitos e complexidade. Na nossa consulta direta, discutimos e fechamos o cronograma exato antes do início do trabalho.",
  },
  {
    id: "faq-2",
    question: "A propriedade do código-fonte, dos assets 3D e do repositório é 100% nossa?",
    answer:
      "Sim, absolutamente. Após a quitação da etapa final, 100% da propriedade intelectual, o repositório completo no GitHub, os arquivos do Figma, os assets 3D e as chaves de deploy são transferidos sem condições para você. Não retemos nenhuma trava proprietária.",
  },
  {
    id: "faq-3",
    question: "Vocês fazem sites em WordPress e Shopify além de código sob medida?",
    answer:
      "Sim, absolutamente! Construímos todo tipo de site conforme a necessidade exata do seu negócio. Seja um site em código próprio, uma loja Shopify / Shopify Plus de alta conversão, um WordPress & WooCommerce fácil de gerenciar ou uma experiência interativa Three.js / WebGL — entregamos em qualquer plataforma com velocidade, arquitetura limpa e suporte completo.",
  },
  {
    id: "faq-4",
    question: "Animações 3D e WebGL vão deixar meu site lento ou consumir muita bateria?",
    answer:
      "Não com a nossa arquitetura. Usamos renderização acelerada por GPU, compressão de texturas, culling por viewport e fallbacks de baixo consumo no celular. Nossas experiências 3D mantêm 60 FPS com Lighthouse acima de 95 e carregamento abaixo de 1 segundo.",
  },
  {
    id: "faq-5",
    question: "Como funcionam os pagamentos por etapa e as transações internacionais?",
    answer:
      "Cada projeto segue um cronograma transparente em 3 etapas: 25% no início para reservar a agenda e começar a arquitetura e o design, 35% na metade após a revisão do build funcional ou do preview em staging, e os 40% restantes na conclusão, aprovação de QA e entrega de 100% do código-fonte. Aceitamos Pix, transferência bancária, Wise, Payoneer, cartão e USDT.",
  },
  {
    id: "faq-6",
    question: "Vocês assinam um NDA antes de discutirmos os detalhes?",
    answer:
      "Certamente. Assinamos acordos mútuos de confidencialidade antes de analisar apresentações, PRDs ou lógicas de negócio proprietárias. Sua ideia, estratégia de marca e código permanecem estritamente confidenciais.",
  },
  {
    id: "faq-7",
    question: "O que acontece depois do lançamento? Existe suporte e correção de bugs?",
    answer:
      "Todo projeto inclui uma garantia pós-lançamento dedicada, cobrindo bugs e casos inesperados. Também oferecemos planos mensais de manutenção para evolução contínua de features, patches de segurança e monitoramento de infraestrutura.",
  },
];

export const TEAM = [
  {
    id: "leader-1",
    name: "Direção Criare",
    role: "Fundador & Diretor Técnico",
    tagline: "Estratégia, engenharia full-stack e direção de produto",
    location: "Brasil",
    flag: "🇧🇷",
    badge: "Fundador & Líder",
    initials: "AC",
  },
  {
    id: "leader-2",
    name: "Parcerias Criare",
    role: "Sócio & Parcerias",
    tagline: "Relacionamento com clientes, contratos e novos negócios",
    location: "Brasil",
    flag: "🇧🇷",
    badge: "Parcerias",
    initials: "PC",
  },
  {
    id: "leader-3",
    name: "Engenharia Criare",
    role: "Líder de Engenharia",
    tagline: "Desenvolvimento, QA e entrega em produção",
    location: "Brasil",
    flag: "🇧🇷",
    badge: "Engenharia",
    initials: "EC",
  },
];

export interface ThreeDType {
  id: string;
  name: string;
  tagline: string;
  whatIsIt: string;
  whatClientGets: string[];
  pagesIncluded: string[];
  keyFeatures: string[];
  techStack: string[];
  bestFor: string;
  estimatedDelivery: string;
  image: string;
}

export const THREE_D_TYPES: ThreeDType[] = [
  {
    id: "interactive-variant-studio",
    name: "Experiências Interativas de Produto 3D",
    tagline:
      "Personalizador de produto no hero com troca instantânea de variantes sobre fundo fixo, com motion GSAP nas seções seguintes.",
    whatIsIt:
      "Sites em que o visitante interage diretamente com o seu produto na seção hero. Ao clicar nas setas ou amostras de cor, o site troca cores, acabamentos e modelos de forma fluida sobre um fundo estável, enquanto as seções seguintes revelam detalhes técnicos com animações GSAP.",
    whatClientGets: [
      "Palco interativo do produto no hero",
      "Troca instantânea de cor, acabamento e modelo",
      "Transições de variantes com easing fluido",
      "Revelações de especificações com GSAP Scroll",
      "Hotspots interativos de componentes",
      "Gestos de toque e swipe no celular",
      "CDN de produção e entrega completa do código",
    ],
    pagesIncluded: [
      "Hero Interativo (controles de variante direto em um canvas estável)",
      "Scroll Narrativo com GSAP (detalhamento de componentes e features)",
      "Hotspots de Especificação (callouts clicáveis de material e engenharia)",
      "Barra de Conversão (CTA fixo de orçamento/checkout sincronizado com a variante ativa)",
    ],
    keyFeatures: [
      "Interação direta no hero: setas ou amostras trocam o estilo do produto na hora",
      "Fundo ambiente estável que mantém o foco total nas mudanças do produto",
      "Curvas de easing cinematográficas para trocas de variante suaves",
      "Seções seguintes com revelações de features disparadas pelo scroll",
    ],
    techStack: ["Código Sob Medida", "Integração 3D Shopify", "3D WordPress & WooCommerce", "Three.js & WebGL", "GSAP", "Tailwind CSS"],
    bestFor:
      "Tênis e calçados, relógios de luxo, equipamentos de áudio, eletrônicos de consumo e marcas DTC modernas.",
    estimatedDelivery: "Definido Após Conversa",
    image: "/images/showcases/juicydrop.webp",
  },
  {
    id: "cinematic-video-atmosphere",
    name: "Sites 3D Cinematográficos",
    tagline:
      "Fundos de vídeo 3D cinematográficos em tela cheia distribuídos pelas seções, para uma presença de marca imersiva e de luxo.",
    whatIsIt:
      "Sites que usam fundos de vídeo 3D animados em tela cheia em diversas seções. As seções principais têm atmosferas em loop contínuo, enquanto as seções de apoio combinam visuais 3D dedicados com tipografia em vidro fosco para uma experiência de prestígio.",
    whatClientGets: [
      "Motor de fundos de vídeo 3D em múltiplas seções",
      "Vídeo em loop contínuo nas seções principais",
      "Visuais 3D dedicados para seções de apoio",
      "Tipografia sobre vidro fosco (glassmorphism)",
      "Paisagem sonora ambiente com controle de áudio",
      "Streaming rápido abaixo de 2MB (WebM + MP4)",
      "CDN de produção e entrega completa do código",
    ],
    pagesIncluded: [
      "Hero Cinematográfico (atmosfera 3D em loop, tela cheia)",
      "Seções de Destaque em Vídeo Contínuo",
      "Seções Editoriais (stills 3D e narrativa de produto)",
      "Controlador de Áudio (botão discreto de som ambiente)",
    ],
    keyFeatures: [
      "Fundos de vídeo 3D em tela cheia entregam atmosfera de campanha de moda",
      "Ritmo em múltiplas seções: vídeo no hero e visuais 3D dedicados nas demais",
      "Sobreposições em vidro fosco garantem contraste e legibilidade editorial",
      "Streaming em dois codecs abaixo de 2MB para tocar instantaneamente",
    ],
    techStack: ["Código Sob Medida", "Lojas Shopify com Vídeo", "WordPress & WooCommerce com Vídeo", "HTML5 Video Engine", "GSAP", "Tailwind CSS"],
    bestFor:
      "Produtos de luxo, perfumaria, joalheria fina, destilados e bebidas premium e imóveis de alto padrão.",
    estimatedDelivery: "Definido Após Conversa",
    image: "/images/showcases/velora.webp",
  },
  {
    id: "scroll-driven-video-hero",
    name: "Animação Guiada por Scroll",
    tagline:
      "Animação quadro a quadro em que rolar para baixo avança o movimento e rolar para cima reverte, como nas revelações de produto da Apple.",
    whatIsIt:
      "Sites em que uma sequência de animação é dividida em quadros de alta resolução. Conforme o visitante rola para baixo, os quadros avançam como um vídeo; ao rolar para cima, a sequência é revertida quadro a quadro. Isso permite que o produto abra, gire ou revele a engenharia interna em sincronia direta com o gesto de scroll.",
    whatClientGets: [
      "Motor de scrub quadro a quadro por scroll",
      "Controle bidirecional de avanço e reversão",
      "Contêiner fixo (GSAP ScrollTrigger)",
      "Revelações graduais do produto (abrir, girar, explodir)",
      "Loop HTML5 Canvas em 60 FPS",
      "Callouts de especificação sincronizados",
      "CDN de produção e entrega completa do código",
    ],
    pagesIncluded: [
      "Palco Fixo (prende o hero enquanto o scroll comanda a sequência)",
      "Linha do Tempo Interativa (mapeia 0% a 100% do scroll em quadros precisos)",
      "Marcos de Especificação (cards que surgem em momentos específicos)",
      "Saída Suave (libera o scroll para preços, especificações ou contato)",
    ],
    keyFeatures: [
      "Sequência dividida em quadros de imagem otimizados",
      "A velocidade do scroll comanda o avanço e a reversão da animação",
      "O produto abre, gira ou revela a engenharia interna conforme a rolagem",
      "Renderização em HTML5 Canvas garante 60 FPS sem engasgos",
    ],
    techStack: ["Código Sob Medida", "Lojas Shopify com Scroll 3D", "WordPress & WooCommerce com Scroll 3D", "GSAP ScrollTrigger", "HTML5 Canvas", "Tailwind CSS"],
    bestFor:
      "Eletrônicos de consumo, eletrodomésticos premium, automóveis, equipamentos esportivos e lançamentos de produto.",
    estimatedDelivery: "Definido Após Conversa",
    image: "/images/showcases/vauban-geneve.webp",
  },
];

export const BUDGET_PRESETS = ["R$ 2.500", "R$ 5.000", "R$ 10.000", "R$ 25.000", "R$ 50.000", "R$ 100.000+"];

export const PAYOUT_METHODS = [
  "Pix (Brasil)",
  "Transferência Bancária (TED)",
  "Wise / Remessa Internacional",
  "Payoneer / Wire Internacional",
  "PayPal",
  "USDT (Binance / TRC20)",
];

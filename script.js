const navShell = document.querySelector('.nav-shell');
const navToggle = document.querySelector('.nav-toggle');
const navPanel = document.getElementById('nav-panel');
const siteHeader = document.querySelector('.site-header');
const dropdownTriggers = document.querySelectorAll('.dropdown-trigger');
const langSwitcher = document.querySelector('.language-switcher');
const langButton = document.getElementById('lang-button');
const langOptions = document.querySelectorAll('.lang-option');
const i18nNodes = document.querySelectorAll('[data-i18n]');

const translations = {
  en: {
    navProduct: 'Products',
    navAbout: 'About Us',
    navModel: 'Business Model',
    navPlan: 'Development Plan',
    heroEyebrow: 'Next Generation Smart Power Infrastructure',
    heroTitle: 'Build Reliable Power Infrastructure for AI Computing Centers with Speed and Scale',
    heroText: '<span class="hero-tag">Microgrid Systems</span><span class="hero-tag">Battery Energy Storage</span><span class="hero-tag">AI Energy Dispatch</span>',
    ctaPrimary: 'Explore Solutions',
    ctaSecondary: 'Contact Team',
    storyEyebrow: 'Our Story',
    storyTitle: 'Powering the Next Generation of <span class="story-accent">AI Computing Centers</span>',
    storyBody1:
      "E-Power delivers integrated microgrid and energy storage solutions designed for AI-driven infrastructure. By combining advanced battery technologies, intelligent energy management systems, and virtual power plant control platforms, we enable reliable, scalable, and cost-efficient power systems. With China's manufacturing advantages, global patent protection, and U.S. delivery capabilities, E-Power helps accelerate the transition to high-performance, low-carbon energy infrastructure.",
    storyVideoPlaceholder: 'Video Placeholder',
    trustedByLabel: 'Trusted By:',
    trustedLinkLabel: 'Click to See List of Major Customers',
    trustedEyebrow: 'Trusted Customer',
    trustedTitle: 'Global Partners Building with E-POWER',
    trustedNote: 'Placeholder chips are ready to be replaced with your SVG customer logos.',
    dataEyebrow: 'Performance Data',
    dataTitle: 'Competitive Advantage: China Cost, Global Patents, US Delivery',
    dataCard1Body:
      "<strong>Lower Cost than Western Competitors</strong><br /><br /><strong>Supply Chain Premium</strong><br />Leveraging China's lithium battery, wind power,<br />PV, and power electronics industrial chains to<br />achieve significant cost advantages. R&amp;D<br />centers are located in China to maximize the<br />benefits of the engineer dividend.",
    dataCard2Body:
      '<strong>Global Patent Applications (35 Granted)</strong><br /><br /><strong>Deep Talent Pool</strong><br />Led by PhD team; core members possess<br />10+ years of industry experience.<br />Established comprehensive global<br />intellectual property moat covering China,<br />U.S., Japan, and South Korea.',
    dataCard3Body:
      '<strong>Fast Delivery Cycle</strong><br /><br /><strong>Global Implementation</strong><br />Possess US local compliance and project<br />execution capabilities (Permitting,<br />Interconnection), breaking down<br />geopolitical barriers to achieve<br />&quot;China Capabilities, US Monetization.&quot;',
    operationTitle: 'Integrated Energy Infrastructure for AI Computing Centers',
    opCard1Title: 'Infrastructure Development',
    opCard1Body: 'Design, construction, and operation of AI data center microgrids.',
    opCard2Title: 'Energy Monetization',
    opCard2Body: 'Revenue from long-term PPAs, electricity trading, and ancillary grid services.',
    opCard3Title: 'Platform Services',
    opCard3Body: 'AI-driven energy management and computing-energy co-dispatch systems.',
    opCard4Title: 'Scalable Deployment',
    opCard4Body: 'Modular microgrid solutions enabling rapid expansion across global AI campuses.',
    planEyebrow: 'Strategic Development Plan',
    strategicHeading: 'STRATEGIC FOUNDATION LOGIC',
    strategicPoint1:
      'AI data centers represent one of the most certain infrastructure demands over the next 10-20 years; electricity is the sole physical bottleneck for computing power.',
    strategicPoint2:
      'Whoever can solve the "power challenge for computing" at the lowest cost, highest reliability, and fastest speed will occupy the strategic high ground of infrastructure in the AI era.',
    footerTagline: 'Building resilient power systems for a cleaner and more productive world.'
  },
  zh: {
    navProduct: '产品',
    navAbout: '关于我们',
    navModel: '商业模式',
    navPlan: '发展规划',
    heroEyebrow: '新一代智能电力基础设施',
    heroTitle: '以可扩展蓝色科技能源系统驱动产业升级',
    heroText: '<span class="hero-tag">微电网系统</span><span class="hero-tag">电池储能</span><span class="hero-tag">AI 能源调度</span>',
    ctaPrimary: '查看解决方案',
    ctaSecondary: '联系团队',
    storyEyebrow: '品牌故事',
    storyTitle: '驱动下一代<span class="story-accent">AI 计算中心</span>',
    storyBody1:
      'E-Power 提供面向 AI 驱动基础设施的一体化微电网与储能解决方案。通过结合先进电池技术、智能能源管理系统和虚拟电厂控制平台，我们构建可靠、可扩展且高性价比的电力体系。依托中国制造优势、全球专利保护以及美国交付能力，E-Power 正在加速高性能、低碳能源基础设施的落地。',
    storyVideoPlaceholder: '视频占位',
    trustedByLabel: '合作客户：',
    trustedLinkLabel: '点击查看主要客户名单',
    trustedEyebrow: '受信赖客户',
    trustedTitle: '与 E-POWER 共建未来的全球伙伴',
    trustedNote: '当前为占位内容，后续可直接替换为你的 SVG 客户标识。',
    dataEyebrow: '核心数据',
    dataTitle: '竞争优势：中国成本、全球专利、美国交付',
    dataCard1Body:
      '<strong>成本低于西方竞争对手</strong><br /><br /><strong>供应链溢价优势</strong><br />依托中国锂电、风电、光伏与电力电子产业链，<br />实现显著成本优势。研发中心布局在中国，<br />最大化发挥工程师红利。',
    dataCard2Body:
      '<strong>全球专利申请（35 项已授权）</strong><br /><br /><strong>深厚人才储备</strong><br />由博士团队领衔，核心成员拥有<br />10 年以上行业经验。<br />已建立覆盖中国、美国、日本、韩国的<br />全球知识产权护城河。',
    dataCard3Body:
      '<strong>快速交付周期</strong><br /><br /><strong>全球实施能力</strong><br />具备美国本地合规与项目执行能力（许可审批、<br />并网接入），打通地缘壁垒，<br />实现“中国产能，美国变现”。',
    operationTitle: '面向 AI 计算中心的一体化能源基础设施',
    opCard1Title: '基础设施建设',
    opCard1Body: '面向 AI 数据中心微电网的设计、建设与运营。',
    opCard2Title: '能源变现',
    opCard2Body: '通过长期购电协议（PPA）、电力交易与辅助服务获得收益。',
    opCard3Title: '平台服务',
    opCard3Body: 'AI 驱动的能源管理与算电协同调度系统。',
    opCard4Title: '可扩展部署',
    opCard4Body: '模块化微电网方案，支持全球 AI 园区快速扩张。',
    planEyebrow: '战略发展规划',
    strategicHeading: '战略基础逻辑',
    strategicPoint1:
      '未来 10-20 年，AI 数据中心将是最确定的基础设施需求之一；电力是算力唯一的物理瓶颈。',
    strategicPoint2:
      '谁能以最低成本、最高可靠性和最快速度解决“算力用电难题”，谁就将占据 AI 时代基础设施制高点。',
    footerTagline: '构建更清洁、更高效、更具韧性的电力系统。'
  },
  fr: {
    navProduct: 'Produits',
    navAbout: 'A Propos',
    navModel: 'Modele',
    navPlan: 'Plan de developpement',
    heroEyebrow: "Infrastructure electrique intelligente de nouvelle generation",
    heroTitle: "Alimenter l'industrie avec des systemes energetiques blue-tech evolutifs",
    heroText: '<span class="hero-tag">Systèmes de Microreseau</span><span class="hero-tag">Stockage d\'Energie</span><span class="hero-tag">Distribution IA</span>',
    ctaPrimary: 'Explorer les solutions',
    ctaSecondary: "Contacter l'equipe",
    storyEyebrow: 'Notre histoire',
    storyTitle: 'Alimenter la prochaine generation de <span class="story-accent">centres de calcul IA</span>',
    storyBody1:
      "E-Power fournit des solutions integrees de microreseaux et de stockage d'energie concues pour les infrastructures pilotees par l'IA. En combinant des technologies de batteries avancees, des systemes intelligents de gestion de l'energie et des plateformes de controle de centrale virtuelle, nous proposons des systemes electriques fiables, evolutifs et economiques. Grace aux avantages de fabrication de la Chine, a la protection mondiale des brevets et aux capacites de livraison aux Etats-Unis, E-Power accelere la transition vers des infrastructures energetiques performantes et bas carbone.",
    storyVideoPlaceholder: 'Espace reserve video',
    trustedByLabel: 'Clients de confiance :',
    trustedLinkLabel: 'Cliquer pour voir la liste des principaux clients',
    trustedEyebrow: 'Clients de confiance',
    trustedTitle: 'Des partenaires mondiaux construisent avec E-POWER',
    trustedNote: 'Les blocs actuels peuvent etre remplaces ensuite par vos logos SVG.',
    dataEyebrow: 'Donnees de performance',
    dataTitle: 'Avantage concurrentiel : cout chinois, brevets mondiaux, livraison aux Etats-Unis',
    dataCard1Body:
      '<strong>Cout inferieur aux concurrents occidentaux</strong><br /><br /><strong>Prime de chaine d\'approvisionnement</strong><br />En s\'appuyant sur les chaines industrielles chinoises des batteries lithium, de l\'eolien, du PV et de l\'electronique de puissance,<br />nous obtenons un avantage de cout significatif. Les centres de R&amp;D sont installes en Chine pour maximiser les benefices du vivier d\'ingenieurs.',
    dataCard2Body:
      '<strong>Demandes mondiales de brevets (35 accordes)</strong><br /><br /><strong>Reserve de talents approfondie</strong><br />Equipe dirigee par des PhD; les membres cles ont plus de 10 ans d\'experience sectorielle.<br />Mise en place d\'un moat mondial de propriete intellectuelle couvrant la Chine, les Etats-Unis, le Japon et la Coree du Sud.',
    dataCard3Body:
      '<strong>Cycle de livraison rapide</strong><br /><br /><strong>Mise en oeuvre mondiale</strong><br />Capacites locales de conformite et d\'execution de projets aux Etats-Unis (Permitting, Interconnection), reduisant les barrieres geopolitiques pour atteindre &quot;Capacites chinoises, monetisation aux Etats-Unis.&quot;',
    operationTitle: 'Infrastructure energetique integree pour les centres de calcul IA',
    opCard1Title: 'Developpement des infrastructures',
    opCard1Body: 'Conception, construction et exploitation des microreseaux pour centres de donnees IA.',
    opCard2Title: 'Monetisation energetique',
    opCard2Body: 'Revenus issus des PPA long terme, du trading d\'electricite et des services reseau annexes.',
    opCard3Title: 'Services de plateforme',
    opCard3Body: 'Systemes pilotes par IA pour la gestion energetique et la co-dispatch energie-calcul.',
    opCard4Title: 'Deploiement evolutif',
    opCard4Body: 'Solutions modulaires de microreseaux permettant une extension rapide sur les campus IA mondiaux.',
    planEyebrow: 'Plan de developpement',
    strategicHeading: 'LOGIQUE FONDATRICE STRATEGIQUE',
    strategicPoint1:
      'Les centres de donnees IA representent l\'un des besoins d\'infrastructure les plus certains pour les 10-20 prochaines annees; l\'electricite est le seul goulot d\'etranglement physique de la puissance de calcul.',
    strategicPoint2:
      'Celui qui resout le "defi energetique du calcul" au cout le plus bas, avec la fiabilite la plus elevee et la vitesse la plus rapide, occupera la position strategique dominante de l\'infrastructure a l\'ere de l\'IA.',
    footerTagline: 'Construire des systemes electriques resilients pour un monde plus propre et productif.'
  }
};

function closeAllDropdowns() {
  document.querySelectorAll('.nav-item.open').forEach((item) => item.classList.remove('open'));
}

function setLanguage(langCode) {
  const dictionary = translations[langCode] || translations.en;

  i18nNodes.forEach((node) => {
    const key = node.dataset.i18n;
    const value = dictionary[key];

    if (!value) {
      return;
    }

    if (value.includes('<')) {
      node.innerHTML = value;
      return;
    }

    node.textContent = value;
  });

  const languageLabel = {
    en: 'English',
    zh: '中文',
    fr: 'Francais'
  };

  langButton.textContent = languageLabel[langCode] || 'English';
  document.documentElement.lang = langCode === 'zh' ? 'zh-CN' : langCode;
}

navToggle?.addEventListener('click', () => {
  const isOpen = navShell.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));

  if (!isOpen) {
    closeAllDropdowns();
    navPanel?.querySelectorAll('.open').forEach((item) => item.classList.remove('open'));
  }
});

dropdownTriggers.forEach((button) => {
  button.addEventListener('click', (event) => {
    const isMobileMenu = window.matchMedia('(max-width: 1100px)').matches;
    if (!isMobileMenu) {
      return;
    }

    event.preventDefault();
    const parent = button.closest('.nav-item');
    if (!parent) {
      return;
    }

    const isOpen = parent.classList.contains('open');
    closeAllDropdowns();

    if (!isOpen) {
      parent.classList.add('open');
    }
  });
});

langButton?.addEventListener('click', () => {
  const isOpen = langSwitcher.classList.toggle('open');
  langButton.setAttribute('aria-expanded', String(isOpen));
});

langOptions.forEach((button) => {
  button.addEventListener('click', () => {
    const nextLang = button.dataset.lang;
    setLanguage(nextLang || 'en');
    langSwitcher.classList.remove('open');
    langButton.setAttribute('aria-expanded', 'false');
  });
});

document.addEventListener('click', (event) => {
  const target = event.target;

  if (!(target instanceof Element)) {
    return;
  }

  if (!target.closest('.has-dropdown')) {
    closeAllDropdowns();
  }

  if (!target.closest('.language-switcher')) {
    langSwitcher?.classList.remove('open');
    langButton?.setAttribute('aria-expanded', 'false');
  }
});

window.addEventListener('resize', () => {
  if (!window.matchMedia('(max-width: 1100px)').matches) {
    closeAllDropdowns();
    navShell?.classList.remove('open');
    navToggle?.setAttribute('aria-expanded', 'false');
  }
});

function updateHeaderScrollState() {
  const isScrolled = window.scrollY > 20;
  siteHeader?.classList.toggle('scrolled', isScrolled);
}

window.addEventListener('scroll', updateHeaderScrollState, { passive: true });
updateHeaderScrollState();

setLanguage('en');

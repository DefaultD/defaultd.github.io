// Edite aqui a apresentação, os projetos e as informações do currículo nos dois idiomas.
const translations = {
  pt: {
    meta: {
      title: 'Kauê Sobral | Engenharia de Software',
      description: 'Portfólio de Kauê Sobral, desenvolvedor full-stack sênior com atuação full-cycle, da arquitetura ao deploy na AWS.',
    },
    ui: {
      skip: 'Pular para o conteúdo',
      navigation: 'Navegação principal',
      language: 'Idioma',
      filters: 'Filtrar projetos',
      openMenu: 'Abrir menu',
      closeMenu: 'Fechar menu',
      light: 'Ativar tema claro',
      dark: 'Ativar tema escuro',
    },
    nav: { about: 'Sobre', stack: 'Stack', projects: 'Projetos', experience: 'Experiência', contact: 'Contato' },
    hero: {
      kicker: 'OLÁ, EU SOU KAUÊ SOBRAL',
      titleStart: 'Do código',
      titleEnd: 'à produção.',
      role: 'Desenvolvedor Full-Stack Sênior',
      bio: 'Construo plataformas SaaS e levo produtos da arquitetura à AWS. Trabalho com automação de deploy, ambientes de teste e sistemas que escalam com a demanda.',
      projects: 'Ver projetos',
      cv: 'Baixar CV',
      cvLabel: 'Baixar currículo em português (PDF)',
      portrait: 'Retrato de Kauê Sobral',
      years: 'anos de experiência',
      cloud: 'da arquitetura ao deploy',
      explore: 'Explorar portfólio',
    },
    stack: {
      label: 'TECNOLOGIAS',
      title: 'Minha stack',
      intro: 'As ferramentas que uso para construir, entregar e operar produtos.',
      backend: 'Backend',
      frontend: 'Frontend',
      data: 'Dados',
      cloud: 'Cloud e infraestrutura',
      cloudExperience: 'Experiência profissional com AWS, Docker e Kubernetes, automação de deploy com CI/CD e ambientes de teste.',
      messaging: 'Mensageria',
      messagingExperience: 'Experiência profissional com RabbitMQ e desenvolvimento do zero de uma solução interna de mensageria.',
      ai: 'Inteligência artificial',
      aiKnowledge: 'Conhecimentos em LLMs, RAG, guardrails, criação de agentes, engenharia de prompts e avaliação de respostas.',
    },
    projects: {
      label: 'PORTFÓLIO',
      title: 'Projetos selecionados',
      intro: 'Produtos que estou construindo e código que compartilho no GitHub.',
      all: 'Todos',
      products: 'Produtos',
      count: count => `${count} projetos exibidos`,
      live: 'DISPONÍVEL ONLINE',
      developing: 'EM DESENVOLVIMENTO',
      private: 'Código privado',
      orbix: 'SaaS multi-tenant para oficinas e assistências técnicas. Reúne estoque, equipe, ordens de serviço, caixa e despesas, com suporte integrado pelo Orbix Admin.',
      orbixImage: 'Painel demonstrativo do OrbixHub',
      orbixDeploy: 'Abrir o site do OrbixHub',
      hub: 'Abrir Hub',
      management: 'Gestão operacional',
      orion: 'Plataforma para pesquisa de produtos, catálogo, estoque e campanhas de marketplace. A IA apoia a pesquisa e os rascunhos de mídia, com revisão humana.',
      tradezone: 'Plataforma de anúncios e trocas de cartas de Magic: The Gathering, com catálogo e perfis.',
      crud: 'Protótipo de painel comercial com telas de produtos e pedidos.',
      memoteca: 'Aplicação em Angular para criar e organizar um mural de pensamentos.',
      tradezoneRepo: 'Repositório do TradeZone no GitHub',
      crudRepo: 'Repositório do CRUD Vue + Firebase no GitHub',
      memotecaRepo: 'Repositório da Memoteca no GitHub',
    },
    experience: {
      label: 'TRAJETÓRIA',
      title: 'Experiência e formação',
      intro: 'Minha trajetória em desenvolvimento de produtos, arquitetura de software e liderança técnica.',
      sysDate: 'Desde jul. de 2021',
      sysRole: 'Desenvolvedor Full-Stack Sênior',
      sys: 'Arquitetura de APIs e SaaS multi-tenant, revisão de código, mentoria e automação de entregas com CI/CD.',
      studyDate: '2021–2023 · Formação concluída',
      studyRole: 'Análise e Desenvolvimento de Sistemas',
      study: 'Formação superior em desenvolvimento, modelagem e implementação de sistemas.',
      freelanceDate: 'Jul. de 2020 – fev. de 2021',
      freelanceRole: 'Desenvolvedor Full-Stack Freelancer',
      freelance: 'Criação de sites e aplicações web sob medida, do levantamento de requisitos à entrega, com Vue e Firebase.',
    },
    contact: {
      label: 'CONTATO',
      title: 'Vamos conversar?',
      intro: 'Estou aberto a conversar sobre projetos de software e oportunidades de engenharia.',
      email: 'Enviar e-mail',
    },
    footer: { rights: 'Todos os direitos reservados.', top: 'Voltar ao topo' },
  },
  en: {
    meta: {
      title: 'Kauê Sobral | Software Engineering',
      description: 'Portfolio of Kauê Sobral, a senior full-stack developer working across the full cycle from system design to deployment on AWS.',
    },
    ui: {
      skip: 'Skip to content',
      navigation: 'Main navigation',
      language: 'Language',
      filters: 'Filter projects',
      openMenu: 'Open menu',
      closeMenu: 'Close menu',
      light: 'Switch to light theme',
      dark: 'Switch to dark theme',
    },
    nav: { about: 'About', stack: 'Stack', projects: 'Projects', experience: 'Experience', contact: 'Contact' },
    hero: {
      kicker: 'HI, I’M KAUÊ SOBRAL',
      titleStart: 'From code',
      titleEnd: 'to production.',
      role: 'Senior Full-Stack Developer',
      bio: 'I build SaaS platforms and take products from system design to AWS. I work on deployment automation, test environments, and systems that scale with demand.',
      projects: 'View projects',
      cv: 'Download CV',
      cvLabel: 'Download Portuguese CV (PDF)',
      portrait: 'Portrait of Kauê Sobral',
      years: 'years of experience',
      cloud: 'from design to deployment',
      explore: 'Explore the portfolio',
    },
    stack: {
      label: 'TECHNOLOGIES',
      title: 'My tech stack',
      intro: 'The tools I use to build, ship, and operate software products.',
      backend: 'Backend',
      frontend: 'Frontend',
      data: 'Data',
      cloud: 'Cloud and infrastructure',
      cloudExperience: 'Professional experience with AWS, Docker, Kubernetes, CI/CD deployment automation, and test environments.',
      messaging: 'Messaging',
      messagingExperience: 'Professional experience with RabbitMQ and building an in-house messaging solution from scratch.',
      ai: 'Artificial intelligence',
      aiKnowledge: 'Knowledge of LLMs, RAG, guardrails, agent development, prompt engineering, and response evaluation.',
    },
    projects: {
      label: 'PORTFOLIO',
      title: 'Selected projects',
      intro: 'Products I’m building and code I share on GitHub.',
      all: 'All',
      products: 'Products',
      count: count => `${count} projects shown`,
      live: 'AVAILABLE ONLINE',
      developing: 'IN DEVELOPMENT',
      private: 'Private code',
      orbix: 'Multi-tenant SaaS for auto shops and repair businesses. It brings inventory, staff, work orders, checkout, and expenses together, with support through Orbix Admin.',
      orbixImage: 'OrbixHub sample dashboard',
      orbixDeploy: 'Open the OrbixHub website',
      hub: 'Open Hub',
      management: 'Operations management',
      orion: 'Marketplace platform for product research, catalog management, inventory, and campaigns. AI supports research and drafts campaign assets for human review.',
      tradezone: 'Marketplace for listing and trading Magic: The Gathering cards, with a catalog and user profiles.',
      crud: 'A prototype sales dashboard with product and order management screens.',
      memoteca: 'An Angular app for creating and organizing a board of personal notes.',
      tradezoneRepo: 'TradeZone repository on GitHub',
      crudRepo: 'CRUD Vue + Firebase repository on GitHub',
      memotecaRepo: 'Memoteca repository on GitHub',
    },
    experience: {
      label: 'CAREER',
      title: 'Experience and education',
      intro: 'My background in product development, software architecture, and technical leadership.',
      sysDate: 'Since Jul 2021',
      sysRole: 'Senior Full-Stack Developer',
      sys: 'API and multi-tenant SaaS architecture, code review, technical mentoring, and automated delivery with CI/CD.',
      studyDate: '2021–2023 · Degree completed',
      studyRole: 'Systems Analysis and Development',
      study: 'Higher education in software development, system modeling, and implementation.',
      freelanceDate: 'Jul 2020 – Feb 2021',
      freelanceRole: 'Freelance Full-Stack Developer',
      freelance: 'Built custom sites and web applications with Vue and Firebase, from requirements to delivery.',
    },
    contact: {
      label: 'CONTACT',
      title: 'Let’s talk.',
      intro: 'I’m open to talking about software projects and engineering opportunities.',
      email: 'Send an email',
    },
    footer: { rights: 'All rights reserved.', top: 'Back to top' },
  },
};

const root = document.documentElement;
const themeToggle = document.querySelector('#theme-toggle');
const menuToggle = document.querySelector('#menu-toggle');
const navigation = document.querySelector('#navigation');
const navLinks = [...navigation.querySelectorAll('a')];
const languageButtons = [...document.querySelectorAll('[data-language]')];
const filters = document.querySelector('#project-filters');
const filterButtons = [...filters.querySelectorAll('[data-filter]')];
const projectCards = [...document.querySelectorAll('[data-project]')];
const featuredGrid = document.querySelector('.project-grid');
const repoGrid = document.querySelector('.repo-grid');
const projectStatus = document.querySelector('#project-status');
const themeColor = document.querySelector('meta[name="theme-color"]');
const metaDescription = document.querySelector('meta[name="description"]');

const themeKey = 'ks-portfolio-theme';
const languageKey = 'ks-portfolio-language';

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // A página continua funcional mesmo quando o navegador bloqueia a persistência.
  }
}

let currentLanguage = readPreference(languageKey) === 'en' ? 'en' : 'pt';
let currentFilter = 'all';

function updateControlLabels() {
  const { ui } = translations[currentLanguage];
  const themeLabel = root.dataset.theme === 'dark' ? ui.light : ui.dark;
  themeToggle.setAttribute('aria-label', themeLabel);
  themeToggle.title = themeLabel;
  const menuOpen = menuToggle.getAttribute('aria-expanded') === 'true';
  menuToggle.setAttribute('aria-label', menuOpen ? ui.closeMenu : ui.openMenu);
}

function setTheme(theme) {
  root.dataset.theme = theme;
  themeColor.content = theme === 'dark' ? '#0b0b0c' : '#f7f6f6';
  updateControlLabels();
}

function setLanguage(language) {
  currentLanguage = language;
  const dictionary = translations[language];
  root.lang = language === 'pt' ? 'pt-BR' : 'en';
  document.title = dictionary.meta.title;
  metaDescription.content = dictionary.meta.description;

  const lookup = key => key.split('.').reduce((value, segment) => value[segment], dictionary);
  for (const element of document.querySelectorAll('[data-i18n]')) {
    element.textContent = lookup(element.dataset.i18n);
  }
  for (const element of document.querySelectorAll('[data-i18n-label]')) {
    element.setAttribute('aria-label', lookup(element.dataset.i18nLabel));
  }
  for (const image of document.querySelectorAll('[data-i18n-alt]')) {
    image.alt = lookup(image.dataset.i18nAlt);
  }
  for (const button of languageButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.language === language));
  }
  updateControlLabels();
  updateProjectStatus();
}

function setMenu(open) {
  navigation.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', String(open));
  updateControlLabels();
}

function updateProjectStatus() {
  const count = projectCards.filter(card => currentFilter === 'all' || card.dataset.project === currentFilter).length;
  projectStatus.textContent = translations[currentLanguage].projects.count(count);
}

function filterProjects(filter) {
  currentFilter = filter;
  featuredGrid.hidden = filter === 'repo';
  repoGrid.hidden = filter === 'product';
  for (const button of filterButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === filter));
  }
  updateProjectStatus();
}

root.classList.add('js');
filters.hidden = false;
document.querySelector('#copyright-year').textContent = new Date().getFullYear();
setTheme(root.dataset.theme);
setLanguage(currentLanguage);

for (const button of languageButtons) {
  button.addEventListener('click', () => {
    setLanguage(button.dataset.language);
    savePreference(languageKey, currentLanguage);
  });
}

themeToggle.addEventListener('click', () => {
  const nextTheme = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(nextTheme);
  savePreference(themeKey, nextTheme);
});

menuToggle.addEventListener('click', () => setMenu(menuToggle.getAttribute('aria-expanded') === 'false'));
for (const link of navLinks) {
  link.addEventListener('click', () => {
    if (menuToggle.getAttribute('aria-expanded') === 'true') {
      setMenu(false);
      document.querySelector(link.hash).focus({ preventScroll: true });
    }
  });
}
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menuToggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menuToggle.focus();
  }
});

for (const button of filterButtons) {
  button.addEventListener('click', () => filterProjects(button.dataset.filter));
}

const sections = navLinks.map(link => document.querySelector(link.hash));
let scrollFrame = 0;

function updateActiveLink() {
  const marker = window.innerHeight * 0.24;
  let activeIndex = 0;
  for (const [index, section] of sections.entries()) {
    if (section.getBoundingClientRect().top <= marker) activeIndex = index;
  }
  if (window.scrollY + window.innerHeight >= root.scrollHeight - 3) activeIndex = sections.length - 1;
  for (const [index, link] of navLinks.entries()) {
    if (index === activeIndex) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
  scrollFrame = 0;
}

function scheduleActiveLink() {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateActiveLink);
}

window.addEventListener('scroll', scheduleActiveLink, { passive: true });
window.addEventListener('resize', scheduleActiveLink);
scheduleActiveLink();

// Anima em sequência os itens que entram juntos na tela. Cada item aparece uma vez.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(entries => {
    const entering = entries.filter(entry => entry.isIntersecting);
    for (const [index, entry] of entering.entries()) {
      entry.target.style.setProperty('--reveal-delay', Math.min(index * 85, 255) + 'ms');
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -9% 0px', threshold: 0.12 });

  root.classList.add('motion-ready');
  for (const element of document.querySelectorAll('[data-reveal]')) observer.observe(element);
  document.addEventListener('focusin', event => {
    const card = event.target.closest('[data-reveal]');
    if (card) {
      card.classList.add('is-visible');
      observer.unobserve(card);
    }
  });
}

window.addEventListener('DOMContentLoaded', () => {
  window.lucide?.createIcons({ attrs: { 'aria-hidden': 'true', 'stroke-width': 1.8 } });
});

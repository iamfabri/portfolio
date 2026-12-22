import { withBase } from './url';

export const languages = ['en', 'pt-br'] as const;
export type Lang = (typeof languages)[number];

export const htmlLang: Record<Lang, string> = { en: 'en', 'pt-br': 'pt-BR' };

/** Path of a page (without language prefix) in the given language. */
export const pagePath = (lang: Lang, page = ''): string =>
  withBase(lang === 'en' ? page : `pt-br/${page}`);

export const otherLang = (lang: Lang): Lang => (lang === 'en' ? 'pt-br' : 'en');

export const links = {
  linkedin: 'https://www.linkedin.com/in/iamfabri/',
  github: 'https://github.com/iamfabri',
  hub: 'https://iamfabri.com',
};

const en = {
  siteName: 'Fabri · Portfolio',
  title: 'Fabri · From idea to working software',
  description:
    'Fabrício Figueiredo (Fabri) builds tools and prototypes with AI and automation. Live projects you can open and try.',
  skip: 'Skip to content',
  nav: { projects: 'Projects', method: 'How I work', about: 'About' },
  navLabel: 'Main',
  switchLabel: 'Ver em português',
  switchText: 'PT-BR',
  theme: 'Dark mode',
  h1: 'First in my head. Next on the blueprint. Then AI lays the bricks.',
  intro:
    "I'm Fabri, an English teacher from Varginha, Brazil, with degrees in Languages and in Systems Analysis and Development. I turn ideas into prototypes you can open and test.",
  seeProjects: 'See the projects',
  linkedin: 'My LinkedIn',
  projects: 'Projects',
  projectsIntro: 'Most of them are online: open them and try.',
  readMore: 'How it was made',
  readMoreLabel: (title: string) => `How it was made: ${title}`,
  smaller: 'Smaller projects',
  method: 'How I work with AI',
  methodIntro:
    'I understand the problem, write the specification, choose the path, orchestrate the models, then read the code, test, fix and publish. AI lays the bricks, but nothing ships until I have inspected the work.',
  steps: [
    {
      title: 'Understand the problem',
      text: 'Start from something real that gets in the way.',
      example: 'Usage limits in AI tools can run out in the middle of a task. Seeing that coming became the',
      slug: 'lighthouse-statusline',
    },
    {
      title: 'Specify',
      text: 'Write down what has to happen, including when things go wrong.',
      example: 'Check the feed every 6 hours, save only real changes, fail visibly. Those are the rules behind',
      slug: 'claudia-cordeiro',
    },
    {
      title: 'Direct and review',
      text: 'Guide the models, read what comes back, test it and fix it.',
      example: 'I defined what to show, then tested and adjusted the',
      slug: 'lighthouse-statusline',
    },
    {
      title: 'Automate and publish',
      text: 'Whatever repeats goes to a script or a pipeline.',
      example: 'One push builds, checks the internal links and publishes the',
      slug: 'iamfabri-hub',
    },
  ],
  automations: 'Automations running today',
  trigger: 'Trigger',
  action: 'Action',
  result: 'Result',
  flows: [
    {
      name: 'Videos on the Claudia Cordeiro site',
      slug: 'claudia-cordeiro',
      trigger: 'Every 6 hours',
      running: false,
      action: "A GitHub Action runs Python, which reads the channel's public feed",
      result: 'Saves only when something changed. If the feed fails, the run shows as failed',
    },
    {
      name: 'Publishing the hub',
      slug: 'iamfabri-hub',
      trigger: 'A push to the main branch',
      running: true,
      action: 'Builds both languages and checks the internal links',
      result: 'The site is published',
    },
    {
      name: 'Publishing the English lessons',
      slug: 'teacher-fabri',
      trigger: 'A push to the main branch',
      running: true,
      action: 'Runs the type check and the tests, then builds',
      result: 'Published only if everything passes',
    },
  ],
  tools: 'Tools, and where I used them',
  toolGroups: { ai: 'AI', automation: 'Automation', web: 'Web', studying: 'Studying now', games: 'Games' },
  lantern: 'Lantern light',
  assistants: 'AI coding assistants (such as Claude Code)',
  specReview: 'Specifying and reviewing generated code',
  noProof: 'no public project yet',
  about: 'About and contact',
  aboutText: [
    'I am a teacher, trained in Languages and in Systems Analysis and Development. To teach something, you first have to learn it and master it. Exploring the intersection of code and teaching, I connect different ways of thinking to build solutions. Teaching also taught me to explain one thing clearly, notice where the explanation failed and try again. A good specification asks for the same.',
    'I speak Portuguese (native), English and Spanish. I am studying Python and Django, and building Pathfinder along the way. My goal is to grow as a software architect, working remotely: understand the problem, design the solution and deliver something that works and is easy to maintain. I value a balanced routine, with room to keep learning and creating.',
  ],
  contact: 'Professional contact through LinkedIn or GitHub.',
  hub: 'iamfabri.com, my hub',
  footer: 'Fabrício Figueiredo',
  back: 'All projects',
  status: 'Status',
  next: 'Next project',
  links: 'Links',
  notFound: 'Page not found',
  notFoundHome: 'Go to the home page',
};

const pt: typeof en = {
  siteName: 'Fabri · Portfólio',
  title: 'Fabri · Da ideia ao software funcionando',
  description:
    'Fabrício Figueiredo (Fabri) cria ferramentas e protótipos com IA e automação. Projetos no ar para abrir e testar.',
  skip: 'Pular para o conteúdo',
  nav: { projects: 'Projetos', method: 'Como trabalho', about: 'Sobre' },
  navLabel: 'Principal',
  switchLabel: 'View in English',
  switchText: 'EN',
  theme: 'Modo escuro',
  h1: 'Primeiro na cabeça. Depois na planta. Aí a IA assenta os tijolos.',
  intro:
    'Sou o Fabri, professor de inglês de Varginha (MG), formado em Letras e em Análise e Desenvolvimento de Sistemas. Transformo ideias em protótipos que dá para abrir e testar.',
  seeProjects: 'Ver os projetos',
  linkedin: 'Meu LinkedIn',
  projects: 'Projetos',
  projectsIntro: 'A maioria está no ar: abra e teste.',
  readMore: 'Como foi feito',
  readMoreLabel: (title: string) => `Como foi feito: ${title}`,
  smaller: 'Projetos menores',
  method: 'Como eu trabalho com IA',
  methodIntro:
    'Entendo o problema, escrevo a especificação, escolho o caminho, orquestro os modelos, leio o código, testo, corrijo e publico. A IA assenta os tijolos, mas nada vai ao ar sem a minha vistoria.',
  steps: [
    {
      title: 'Entender o problema',
      text: 'Partir de algo real que atrapalha.',
      example: 'Os limites de uso das ferramentas de IA podem acabar no meio de uma tarefa. Enxergar isso antes virou a',
      slug: 'lighthouse-statusline',
    },
    {
      title: 'Especificar',
      text: 'Escrever o que precisa acontecer, inclusive quando algo dá errado.',
      example: 'Ler o feed a cada 6 horas, gravar só mudanças reais, falhar à vista. São as regras do',
      slug: 'claudia-cordeiro',
    },
    {
      title: 'Dirigir e revisar',
      text: 'Guiar os modelos, ler o que volta, testar e corrigir.',
      example: 'Defini o que mostrar, depois testei e ajustei a',
      slug: 'lighthouse-statusline',
    },
    {
      title: 'Automatizar e publicar',
      text: 'O que se repete vai para um script ou um fluxo automático.',
      example: 'Um push gera, confere os links internos e publica o',
      slug: 'iamfabri-hub',
    },
  ],
  automations: 'Automações que estão rodando',
  trigger: 'Gatilho',
  action: 'Ação',
  result: 'Resultado',
  flows: [
    {
      name: 'Vídeos no site da Claudia Cordeiro',
      slug: 'claudia-cordeiro',
      trigger: 'A cada 6 horas',
      running: false,
      action: 'Um GitHub Action roda Python, que lê o feed público do canal',
      result: 'Grava só quando algo mudou. Se o feed falha, a execução aparece como erro',
    },
    {
      name: 'Publicação do hub',
      slug: 'iamfabri-hub',
      trigger: 'Um push na branch principal',
      running: true,
      action: 'Gera os dois idiomas e confere os links internos',
      result: 'O site é publicado',
    },
    {
      name: 'Publicação das aulas de inglês',
      slug: 'teacher-fabri',
      trigger: 'Um push na branch principal',
      running: true,
      action: 'Checa os tipos, roda os testes e gera o site',
      result: 'Só publica se tudo passar',
    },
  ],
  tools: 'Ferramentas, e onde usei',
  toolGroups: { ai: 'IA', automation: 'Automação', web: 'Web', studying: 'Em estudo', games: 'Jogos' },
  lantern: 'Luz da lanterna',
  assistants: 'Assistentes de código com IA (como o Claude Code)',
  specReview: 'Especificação e revisão de código gerado',
  noProof: 'ainda sem projeto público',
  about: 'Sobre e contato',
  aboutText: [
    'Sou professor, formado em Letras e em Análise e Desenvolvimento de Sistemas. Para ensinar, é preciso antes aprender e dominar o conteúdo. Explorando a intersecção entre código e docência, conecto diferentes formas de pensar para construir soluções. Ensinar também me treinou a explicar uma coisa com clareza, perceber onde a explicação falhou e tentar de novo. Uma boa especificação pede o mesmo.',
    'Falo português (nativo), inglês e espanhol. Estudo Python e Django e, no caminho, estou construindo o Pathfinder. Meu objetivo é crescer como arquiteto de software, em trabalho remoto: entender o problema, desenhar a solução e entregar algo que funcione e seja fácil de manter. Valorizo uma rotina equilibrada, com espaço para continuar aprendendo e criando.',
  ],
  contact: 'Contato profissional pelo LinkedIn ou pelo GitHub.',
  hub: 'iamfabri.com, meu hub',
  footer: 'Fabrício Figueiredo',
  back: 'Todos os projetos',
  status: 'Situação',
  next: 'Próximo projeto',
  links: 'Links',
  notFound: 'Página não encontrada',
  notFoundHome: 'Ir para a página inicial',
};

export const ui: Record<Lang, typeof en> = { en, 'pt-br': pt };

import type { Lang } from './index';

interface Area {
  title: string;
  body: string;
  tags: string[];
}

interface HomeCopy {
  heroEyebrow: string;
  heroTitle: string;
  heroLead: string;
  ctaPrimary: string;
  ctaSecondary: string;
  facts: (merged: number, projects: number) => { value: string; label: string }[];
  featuredEyebrow: string;
  featuredTitle: string;
  readCase: string;
  projectsEyebrow: string;
  projectsTitle: string;
  projectsIntro: string;
  ossEyebrow: string;
  ossTitle: (merged: number, projects: number) => string;
  ossIntro: string;
  ossAll: string;
  expEyebrow: string;
  expTitle: string;
  expIntro: string;
  areas: Area[];
  workTitle: string;
  workBody: string;
  lookingTitle: string;
  lookingBody: string;
  contactEyebrow: string;
  contactTitle: string;
  contactIntro: string;
}

export const home: Record<Lang, HomeCopy> = {
  en: {
    heroEyebrow: 'Senior Full Stack Engineer · Brazil',
    heroTitle: 'I build reliable software, AI-powered products and the tooling around them.',
    heroLead:
      'Full stack engineer with about seven years of experience and a degree in Computer Science. I work across PHP, TypeScript and React, and lately on the hard parts of shipping AI: local models, guardrails, evaluation and desktop distribution.',
    ctaPrimary: 'CatScribe case study',
    ctaSecondary: 'Open source work',
    facts: (merged, projects) => [
      { value: '~7 yrs', label: 'building software' },
      { value: String(merged), label: 'merged upstream PRs' },
      { value: String(projects), label: 'open source projects' },
      { value: '4', label: 'stacks: TS, PHP, Python, C#' },
    ],
    featuredEyebrow: '01 — Featured project',
    featuredTitle: 'CatScribe Translate',
    readCase: 'Read the case study',
    projectsEyebrow: '02 — In development',
    projectsTitle: 'Research and tooling',
    projectsIntro:
      'Two private projects where I explore architecture for AI systems, and one public engineering project that modernizes a legacy game. The pages describe what is implemented and validated today, and mark everything else as in progress or planned.',
    ossEyebrow: '03 — Open source',
    ossTitle: (merged, projects) => `${merged} merged pull requests across ${projects} projects`,
    ossIntro:
      'Fixes to established projects in TypeScript, Python, PHP and C#, each with automated tests and each reviewed and merged by the maintainers. The work was prepared with an AI coding agent, which is disclosed in every PR.',
    ossAll: 'All contributions, with details',
    expEyebrow: '04 — Experience',
    expTitle: 'What I work on',
    expIntro:
      'About seven years of professional development, from web applications and complex business systems to AI-powered products.',
    areas: [
      {
        title: 'Full stack web',
        body: 'Web applications and complex systems end to end: data models, APIs, interfaces and the glue between them.',
        tags: ['PHP', 'TypeScript', 'React', 'Node.js', 'SQL'],
      },
      {
        title: 'AI-powered products',
        body: 'Integrating local and cloud models into real workflows, with deterministic guards, evaluation and graceful fallbacks.',
        tags: ['LLMs', 'Ollama', 'MT engines', 'OCR', 'Evaluation'],
      },
      {
        title: 'Software architecture',
        body: 'Explicit contracts, ADRs and boundaries that keep a large codebase understandable — including for AI agents working in it.',
        tags: ['Contracts', 'ADRs', 'Governance'],
      },
      {
        title: 'Desktop and distribution',
        body: 'Cross-platform desktop apps that bundle several runtimes, with installers, release channels and packaged-app smoke tests.',
        tags: ['Tauri', 'Rust', 'Python', 'CI/CD'],
      },
      {
        title: 'Cloud and infrastructure',
        body: 'Serverless APIs, job queues with retries and dead-letter handling, object storage and GPU workers.',
        tags: ['Cloudflare Workers', 'D1', 'R2', 'GitHub Actions'],
      },
      {
        title: 'Quality and testing',
        body: 'Regression tests that fail without the fix, end-to-end browser tests and benchmarks before decisions.',
        tags: ['Vitest', 'Playwright', 'pytest', 'PHPUnit'],
      },
    ],
    workTitle: 'How I work with AI agents',
    workBody:
      'I use AI coding agents (mainly Claude Code) every day and say so openly. I own the architecture, the decisions, the review and the tests; the agent speeds up implementation. Every claim on this site links to evidence or is marked with its real status.',
    lookingTitle: 'What I am looking for',
    lookingBody:
      'Senior Full Stack Engineer and Tech Lead roles where product quality, architecture and pragmatic use of AI matter. Based in Brazil.',
    contactEyebrow: '05 — Contact',
    contactTitle: 'Let’s talk',
    contactIntro:
      'The best way to reach me is on LinkedIn. My code and contributions are on GitHub, and CatScribe Translate has its own website.',
  },
  pt: {
    heroEyebrow: 'Engenheiro Full Stack Sênior · Brasil',
    heroTitle: 'Construo software confiável, produtos com IA e as ferramentas em volta deles.',
    heroLead:
      'Engenheiro full stack com cerca de sete anos de experiência e formação em Ciência da Computação. Trabalho com PHP, TypeScript e React e, ultimamente, com as partes difíceis de colocar IA em produção: modelos locais, salvaguardas, avaliação e distribuição desktop.',
    ctaPrimary: 'Estudo de caso do CatScribe',
    ctaSecondary: 'Trabalho open source',
    facts: (merged, projects) => [
      { value: '~7 anos', label: 'desenvolvendo software' },
      { value: String(merged), label: 'PRs mesclados upstream' },
      { value: String(projects), label: 'projetos open source' },
      { value: '4', label: 'stacks: TS, PHP, Python, C#' },
    ],
    featuredEyebrow: '01 — Projeto em destaque',
    featuredTitle: 'CatScribe Translate',
    readCase: 'Ler o estudo de caso',
    projectsEyebrow: '02 — Em desenvolvimento',
    projectsTitle: 'Pesquisa e ferramentas',
    projectsIntro:
      'Dois projetos privados em que exploro arquitetura para sistemas de IA e um projeto de engenharia público que moderniza um jogo legado. As páginas descrevem o que está implementado e validado hoje e marcam o resto como em andamento ou planejado.',
    ossEyebrow: '03 — Open source',
    ossTitle: (merged, projects) => `${merged} pull requests mesclados em ${projects} projetos`,
    ossIntro:
      'Correções em projetos consolidados, em TypeScript, Python, PHP e C#, todas com testes automatizados e todas revisadas e mescladas pelos mantenedores. O trabalho foi preparado com um agente de programação com IA, o que está declarado em cada PR.',
    ossAll: 'Todas as contribuições, com detalhes',
    expEyebrow: '04 — Experiência',
    expTitle: 'Com o que eu trabalho',
    expIntro:
      'Cerca de sete anos de desenvolvimento profissional, de aplicações web e sistemas de negócio complexos a produtos com IA.',
    areas: [
      {
        title: 'Web full stack',
        body: 'Aplicações web e sistemas complexos de ponta a ponta: modelos de dados, APIs, interfaces e a integração entre eles.',
        tags: ['PHP', 'TypeScript', 'React', 'Node.js', 'SQL'],
      },
      {
        title: 'Produtos com IA',
        body: 'Integração de modelos locais e na nuvem em fluxos reais, com proteções determinísticas, avaliação e alternativas quando algo falha.',
        tags: ['LLMs', 'Ollama', 'Engines de tradução', 'OCR', 'Avaliação'],
      },
      {
        title: 'Arquitetura de software',
        body: 'Contratos explícitos, ADRs e fronteiras que mantêm uma base de código grande compreensível — inclusive para agentes de IA que trabalham nela.',
        tags: ['Contratos', 'ADRs', 'Governança'],
      },
      {
        title: 'Desktop e distribuição',
        body: 'Apps desktop multiplataforma que empacotam vários runtimes, com instaladores, canais de release e smoke tests do app empacotado.',
        tags: ['Tauri', 'Rust', 'Python', 'CI/CD'],
      },
      {
        title: 'Nuvem e infraestrutura',
        body: 'APIs serverless, filas de jobs com retentativas e dead-letter, armazenamento de objetos e workers de GPU.',
        tags: ['Cloudflare Workers', 'D1', 'R2', 'GitHub Actions'],
      },
      {
        title: 'Qualidade e testes',
        body: 'Testes de regressão que falham sem a correção, testes ponta a ponta no navegador e benchmarks antes de decidir.',
        tags: ['Vitest', 'Playwright', 'pytest', 'PHPUnit'],
      },
    ],
    workTitle: 'Como trabalho com agentes de IA',
    workBody:
      'Uso agentes de programação com IA (principalmente o Claude Code) todos os dias e digo isso abertamente. A arquitetura, as decisões, a revisão e os testes são responsabilidade minha; o agente acelera a implementação. Toda afirmação deste site aponta para uma evidência ou está marcada com o estado real.',
    lookingTitle: 'O que procuro',
    lookingBody:
      'Vagas de Engenheiro Full Stack Sênior e Tech Lead em que qualidade de produto, arquitetura e uso pragmático de IA importam. Moro no Brasil.',
    contactEyebrow: '05 — Contato',
    contactTitle: 'Vamos conversar',
    contactIntro:
      'A melhor forma de falar comigo é pelo LinkedIn. Meu código e minhas contribuições estão no GitHub, e o CatScribe Translate tem site próprio.',
  },
};

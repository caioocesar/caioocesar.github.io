import type { Lang } from './index';

interface OssCopy {
  title: string;
  description: string;
  eyebrow: string;
  heading: (merged: number, projects: number) => string;
  intro: string;
  stats: (merged: number, projects: number, review: number) => { value: string; label: string }[];
  transparencyTitle: string;
  transparency: string[];
  highlightEyebrow: string;
  highlightTitle: string;
  highlightSteps: { title: string; body: string }[];
  mergedTitle: string;
  mergedIntro: string;
  reviewTitle: string;
  reviewIntro: string;
  verify: string;
  verifyLink: string;
}

export const oss: Record<Lang, OssCopy> = {
  en: {
    title: 'Open source contributions',
    description:
      'Eight merged pull requests to luma.gl, Elastica, ChunkHound and Subtitle Edit — an SSRF fix, optimistic concurrency in bulk writes, a render-path lookup and desktop fixes, all with tests.',
    eyebrow: 'Open source',
    heading: (merged, projects) => `${merged} merged pull requests in ${projects} established projects`,
    intro:
      'Bug fixes and improvements in TypeScript, Python, PHP and C#/.NET. Each one includes automated tests, was reviewed by the project’s maintainers and is linked below so you can read the code and the discussion.',
    stats: (merged, projects, review) => [
      { value: String(merged), label: 'merged' },
      { value: String(projects), label: 'projects' },
      { value: '4', label: 'languages' },
      { value: String(review), label: 'under review' },
    ],
    transparencyTitle: 'AI assistance',
    transparency: [
      'These pull requests were prepared with an AI coding agent (Claude Code). It is disclosed publicly: the commits carry a co-author trailer, and several descriptions include an explicit AI disclosure.',
      'I chose the issues, directed and reviewed the work, and handled the discussion with maintainers. Where a maintainer changed or extended the result, the card says so.',
    ],
    highlightEyebrow: 'Highlight · luma.gl #3790',
    highlightTitle: 'Accepting the simpler solution',
    highlightSteps: [
      {
        title: 'Proposal',
        body: 'A per-layout cache for shader binding lookups, addressing a performance issue reported on Safari.',
      },
      {
        title: 'Tests',
        body: 'A regression suite for exact names, uniform aliases, first-match order and layout mutation.',
      },
      {
        title: 'Maintainer review',
        body: 'The maintainer replaced the cache with a stateless lookup that normalizes the name once — smaller and without invalidation.',
      },
      {
        title: 'Merged',
        body: 'Five of the tests were kept (a 117-line spec file) and the squash commit is credited to me. No Safari benchmark of my own was run.',
      },
    ],
    mergedTitle: 'Merged',
    mergedIntro: 'Ordered by relevance. Dates are merge dates.',
    reviewTitle: 'Under review',
    reviewIntro: 'Open pull requests. They are not counted as merged and may still change or be closed.',
    verify: 'Every card links to its pull request on GitHub. The full search also lists older academic PRs and PRs to my own repositories, which are not counted here.',
    verifyLink: 'Merged pull requests by @caioocesar',
  },
  pt: {
    title: 'Contribuições open source',
    description:
      'Oito pull requests mesclados no luma.gl, Elastica, ChunkHound e Subtitle Edit — correção de SSRF, concorrência otimista em escritas bulk, busca no caminho de renderização e correções desktop, todos com testes.',
    eyebrow: 'Open source',
    heading: (merged, projects) => `${merged} pull requests mesclados em ${projects} projetos consolidados`,
    intro:
      'Correções e melhorias em TypeScript, Python, PHP e C#/.NET. Todas incluem testes automatizados, foram revisadas pelos mantenedores dos projetos e têm link abaixo para você ler o código e a discussão.',
    stats: (merged, projects, review) => [
      { value: String(merged), label: 'mesclados' },
      { value: String(projects), label: 'projetos' },
      { value: '4', label: 'linguagens' },
      { value: String(review), label: 'em revisão' },
    ],
    transparencyTitle: 'Assistência de IA',
    transparency: [
      'Estes pull requests foram preparados com um agente de programação com IA (Claude Code). Isso é público: os commits trazem um trailer de coautoria e várias descrições incluem uma declaração explícita de uso de IA.',
      'Eu escolhi as issues, dirigi e revisei o trabalho e conduzi a conversa com os mantenedores. Quando um mantenedor alterou ou ampliou o resultado, o card informa.',
    ],
    highlightEyebrow: 'Destaque · luma.gl #3790',
    highlightTitle: 'Aceitar a solução mais simples',
    highlightSteps: [
      {
        title: 'Proposta',
        body: 'Um cache por layout para a busca de bindings de shader, tratando um problema de performance relatado no Safari.',
      },
      {
        title: 'Testes',
        body: 'Uma suíte de regressão para nomes exatos, aliases de uniforms, ordem do primeiro match e mutação do layout.',
      },
      {
        title: 'Revisão do mantenedor',
        body: 'O mantenedor trocou o cache por uma busca stateless que normaliza o nome uma vez — menor e sem invalidação.',
      },
      {
        title: 'Mesclado',
        body: 'Cinco dos testes foram mantidos (um arquivo de 117 linhas) e o squash tem a minha autoria. Não fiz benchmark próprio no Safari.',
      },
    ],
    mergedTitle: 'Mesclados',
    mergedIntro: 'Ordenados por relevância. As datas são as do merge.',
    reviewTitle: 'Em revisão',
    reviewIntro: 'Pull requests abertos. Não entram na contagem de mesclados e ainda podem mudar ou ser fechados.',
    verify: 'Cada card aponta para o pull request no GitHub. A busca completa também mostra PRs acadêmicos antigos e PRs nos meus próprios repositórios, que não entram nesta contagem.',
    verifyLink: 'Pull requests mesclados de @caioocesar',
  },
};

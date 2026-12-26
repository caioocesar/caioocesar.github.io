# caioocesar.github.io

My professional portfolio, published at **https://caioocesar.github.io** (English) and **https://caioocesar.github.io/pt/** (Brazilian Portuguese).

It presents CatScribe Translate (the main case study), my merged open source contributions, two private projects in development (IEN Agent, formerly SEON, and AssetPipeline) and one public, unofficial engineering project (Wheel of Time Community Mod). Every claim either links to public evidence or is marked with its real status.

## Stack

| Concern | Choice |
|---|---|
| Framework | [Astro](https://astro.build) 7, fully static output |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 4 with CSS custom properties for light and dark themes |
| Content | Astro content collections (Markdown + JSON), validated with Zod schemas |
| Fonts | Inter and JetBrains Mono, self-hosted through Fontsource (no external requests) |
| Images | `astro:assets` — responsive WebP generated at build time |
| Tests | Node test runner (content and privacy checks), Playwright + axe-core (browser, accessibility) |
| Hosting | GitHub Pages, deployed by GitHub Actions |

No backend, database, analytics or third-party scripts.

## Structure

```text
src/
  content.config.ts          Collection schemas (projects, contributions)
  content/projects/en/*.md   One file per project and language
  content/projects/pt/*.md
  data/contributions.json    Open source pull requests, bilingual fields side by side
  i18n/                      UI strings, home and open source page copy, routing helpers
  components/                Reusable UI (cards, status badges, architecture diagram, feature table)
  layouts/Base.astro         HTML shell: SEO, hreflang, Open Graph, JSON-LD, theme bootstrapping
  views/                     Page bodies shared by both languages
  pages/                     Thin routes: English at the root, Portuguese under /pt/
public/                      Favicons, OG image, robots.txt
scripts/make-images.mjs      Regenerates the OG image and PNG favicons
tests/unit/                  Content rules and a scan of dist/ for private data
tests/e2e/                   Playwright suites (3 viewports)
```

## Local development

Requires Node.js 22.12 or newer.

```bash
npm ci
npm run dev        # http://localhost:4321
```

## Checks and build

```bash
npm run lint       # ESLint, including jsx-a11y rules for .astro files
npm run check      # astro check (TypeScript)
npm run build      # static site in dist/
npm test           # content rules + privacy scan of dist/ (run after build)
npx playwright install chromium
npm run test:e2e   # desktop, tablet and mobile: errors, overflow, images, SEO, hreflang,
                   # axe (light and dark), internal links, language switch, theme, menu
SCREENSHOTS=1 npx playwright test screenshots.spec.ts   # full-page screenshots in screenshots/
npm run verify     # everything above in order
```

## Deployment

Every push to `main` runs `.github/workflows/deploy.yml`: install, lint, typecheck, build, unit tests, browser tests, then deploy with the official `actions/deploy-pages`. Pull requests run the same checks without deploying. The workflow uses read-only repository permissions; only the deploy job gets `pages: write` and `id-token: write`. No secrets are needed.

GitHub Pages must be set to **Source: GitHub Actions** (Settings → Pages).

## Updating content

- **Add a project:** create `src/content/projects/en/<slug>.md` and `src/content/projects/pt/<slug>.md` with the same frontmatter fields (see `src/content.config.ts`). The pages `/projects/<slug>/` and `/pt/projects/<slug>/` are generated automatically and the project appears on the home page in `order`.
- **Feature status:** each item in `features` has a `state` — `available`, `beta`, `experimental`, `in-progress` or `planned`. Only mark something available when it is.
- **Add or update a pull request:** edit `src/data/contributions.json`. `status` is `merged` or `review`; counts on the site are derived from this file. Update `tests/unit/content.test.mjs` if the expected totals change.
- **Images:** put them in `src/assets/` and reference them relatively from the Markdown frontmatter. Only publish images you have the right to publish.
- **Privacy guard:** `tests/unit/content.test.mjs` fails the build if `dist/` contains internal hostnames, tokens, local paths, private repository names or third-party IP terms. Extend the list when needed.

## Internationalization

English is the default language at `/`; Brazilian Portuguese lives under `/pt/`. Every page exists in both languages with the same path after the prefix, so the language switch always lands on the equivalent page. Each page declares its canonical URL and reciprocal `hreflang` alternates (`en`, `pt-BR`, `x-default`), and the sitemap includes the alternates. Texts are written for each language, not machine-translated at runtime.

## Licences and attribution

- **Code** (components, layouts, configuration, tests): MIT, see [LICENSE](LICENSE).
- **Content** (texts, project descriptions, screenshots, logos, OG image): © Caio César, all rights reserved. CatScribe Translate screenshots and logo are from my own product.
- **Fonts:** Inter and JetBrains Mono, SIL Open Font License 1.1, via Fontsource.
- Project names such as luma.gl, Elastica, ChunkHound, Subtitle Edit and Sunshine belong to their owners; the site only links to my public pull requests. IEN Agent, formerly SEON, is an independent project, not affiliated with SEON Technologies.

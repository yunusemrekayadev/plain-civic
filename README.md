# Plain Civic

Plain Civic explains municipal terminology in Turkish and English. Browse 16 concepts across local government, urban planning, municipal services, and participation. Each entry includes a short definition, an everyday example, source references, related terms, and a direct link to its translation.

[Turkish glossary](https://yunusemrekayadev.github.io/plain-civic/tr/) · [English glossary](https://yunusemrekayadev.github.io/plain-civic/en/) · [GitHub Actions](https://github.com/yunusemrekayadev/plain-civic/actions/workflows/ci.yml)

## Screenshots

![Plain Civic desktop homepage in Turkish with topic filters and the glossary](docs/screenshots/glossary-tr.png)

| Mobile glossary in English | English term page |
| --- | --- |
| <img src="docs/screenshots/glossary-mobile.png" width="300" alt="Plain Civic glossary on a mobile device"> | ![Definition, everyday example, related terms, sources, and a direct Turkish translation link](docs/screenshots/entry-en.png) |

| Dark theme, Turkish glossary | Dark theme, English term page |
| --- | --- |
| ![Turkish glossary homepage in the dark theme](docs/screenshots/glossary-tr-dark.png) | ![Zoning plan term page in the dark theme](docs/screenshots/entry-en-dark.png) |

## Features

- Switch between Turkish and English editions. The site root opens the Turkish glossary.
- Search titles, aliases, definitions, and examples. Exact and prefix matches rank ahead of broader matches. Turkish and English queries are case- and accent-insensitive.
- Filter by topic and share a filtered URL. The language switch retains the search and topic on glossary pages.
- Browse all entries and read both translations with JavaScript disabled.
- Use the skip link and keyboard focus to reach the glossary. Press `/` to focus search when the keyboard is outside a field.
- Follow municipal and international sources from each entry.
- Switch between light and dark themes with the header toggle, labeled in Turkish and English. Without a saved choice, the site follows the system color scheme.

## Design and theming

The interface pairs Newsreader headings with Figtree body text. It uses a sticky translucent header with pill-shaped navigation and language switches, a pill search bar with a soft shadow, rounded term cards that lift on hover, and color-coded topic chips.

Every color is a CSS custom property at the top of `src/styles/global.css`. The light palette is the default and `:root[data-theme="dark"]` overrides it, so pages, cards, chips, and the term pages switch together.

| Token | Light | Dark | Used for |
| --- | --- | --- | --- |
| `--primary` | `#264B3B` | `#A3D9B5` | Buttons, links, active filters and language |
| `--gold` | `#C39438` | `#E0B75C` | Eyebrow marker |
| `--bg` / `--surface` | `#F6F5EE` / `#FFFEF9` | `#0D1411` / `#141D19` | Page and cards |
| `--warm-bg` | `#F5EEDD` | `#2A2416` | Translation card |
| Topic chips | Pale green, sand, teal, lilac | Deep green, brown, teal, plum | Government, planning, services, participation |

An inline script in `src/layouts/Site.astro` sets `data-theme` before the first paint from the saved choice (`plain-civic.theme` in localStorage) or `prefers-color-scheme`. The toggle only appears when JavaScript runs, so the no-JavaScript edition stays clean and follows the system theme. `src/domain/theme.ts` holds the pure theme rules and has unit tests. Its button labels live in `src/site/copy.ts` next to the other Turkish and English strings.

## Technology and architecture

| Technology | Purpose |
| --- | --- |
| Astro | Build static HTML for both locales, with a small TypeScript script enhancing the glossary. |
| Astro content collections and Zod | Validate glossary entries at build time. |
| TypeScript | Validate translated pairs and related links, and keep search ranking independent of the browser. |
| Local Markdown | Keep definitions, examples, and translations versioned without a database or hosted content system. |
| Node test runner, Playwright, and axe-core | Check ranking and catalog integrity, then exercise both editions in the built browser app. |

[Astro content collections](https://docs.astro.build/en/guides/content-collections/) · [Astro static hosting on GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)

~~~mermaid
flowchart LR
  MD["Turkish and English Markdown"] --> VALIDATE["Content collection schema and pair validation"]
  VALIDATE --> ASTRO["Static glossary pages and entry routes"]
  VALIDATE --> INDEX["Per-locale embedded search index"]
  INDEX --> SEARCH["Browser search and topic filters"]
  ASTRO --> PAGES["GitHub Pages"]
~~~

### Content schema

~~~mermaid
erDiagram
  CONCEPT ||--|{ ENTRY : translates
  ENTRY }o--o{ ENTRY : relates_to
  SOURCE }o--o{ ENTRY : grounds

  CONCEPT {
    string key PK
    string topic
  }
  ENTRY {
    string locale
    string slug
    string title
    string summary
    list aliases
    list related
    list sources
    string markdown_body
  }
  SOURCE {
    string id PK
    string url
    string language
  }
~~~

Each concept has exactly one Turkish entry and one English entry. Slugs are unique per locale, topics must match across translations, and related entries must exist. The Markdown body is the everyday example. Source IDs refer to the localized labels and URLs in `src/site/sources.ts`.

### Project layout

~~~text
plain-civic/
├── .github/workflows/ci.yml
├── docs/screenshots/
├── public/icon.svg
├── src/
│   ├── assets/civic-library.webp
│   ├── components/
│   ├── content/terms/en/
│   ├── content/terms/tr/
│   ├── content.config.ts
│   ├── domain/
│   ├── layouts/Site.astro
│   ├── pages/
│   ├── site/
│   └── styles/global.css
├── tests/browser/
├── tests/search.test.ts
├── tests/taxonomy.test.ts
├── tests/theme.test.ts
├── tools/screenshots.mjs
├── astro.config.mjs
└── playwright.config.ts
~~~

## Run locally

Use Node.js 24 or newer and npm.

~~~sh
npm ci
npm run dev
~~~

Open the URL Astro prints under `/plain-civic/`. Use `npm run build` and `npm run preview` to inspect the static release locally.

## Tests and GitHub environments

~~~sh
npm run check
npm test
npm run build
npx playwright install chromium
npm run test:e2e
~~~

The unit suite enforces at least 85% line coverage on the search, taxonomy, and theme modules. Browser tests verify the language switch, filters, available translations, reader links, keyboard navigation, the theme toggle in both languages, and automated accessibility in the light and dark themes. A route check follows all 32 entry pages and verifies reciprocal language metadata.

The `main` environment publishes to GitHub Pages after CI passes. The `dev` and `test` environments record verified previews and provide downloadable static builds. To host a fork, set its `site` and `base` in `astro.config.mjs` and select **GitHub Actions** as the Pages source. Commits follow Conventional Commits.

To regenerate screenshots after building, start `npm run preview -- --host 127.0.0.1 --port 4183` and then run `npm run screenshots` in another terminal.

## Future work

- Add more municipal topics and an editorial review workflow.
- Add stable, source-specific update dates for entries.
- Add a printable glossary view.

## Hero artwork

The built-in image generator created [civic-library.webp](src/assets/civic-library.webp). The prompt requested a realistic editorial photograph of a contemporary public library and civic plaza in an unnamed Turkish city, with a limestone facade, level pavement and ramp, a tree canopy, and three small figures in late-afternoon light. The brief called for warm sandstone, sage shadows, light grain, and no signage or branding.

## License

MIT. See [LICENSE](LICENSE).

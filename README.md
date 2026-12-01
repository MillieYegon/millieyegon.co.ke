# millieyegon.co.ke

Portfolio of Millicent (Yegon) Chepkirui, Senior QA Engineer. Built with Next.js, TypeScript and Tailwind CSS, hosted on Vercel, and tested with its own public Playwright suite.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run test:e2e     # builds, serves and runs the Playwright suite
BASE_URL=https://millieyegon.co.ke npm run test:e2e   # test the live site
```

## The test suite

The suite follows the same conventions described in the case studies on the site:

- **Page objects own every locator** (`tests/pages/`). Locators are `readonly` properties set in the constructor; dynamic ones are methods that return a `Locator`. Specs contain no selectors.
- **Assertions live only in specs** (`tests/specs/`). Page objects act and query; specs decide what's correct.
- **Specs import `test` and `expect` from `tests/fixtures`**, which provides the page objects, an accessibility scan and console-error collection.
- **Locator priority:** `data-test` (via `getByTestId`), then role with name, then text.
- **Expected content comes from `src/content/`**, the same source the site renders, through `tests/support/test-data.ts`. No sleeps; shared timeouts live in `tests/support/timeouts.ts`.
- **Tagged** `@regression` plus a feature tag, so you can run a slice: `npx playwright test --grep @theme`.
- **New tests run three times** (`--repeat-each=3`) as a first check for flakiness.

| Spec | Covers |
|---|---|
| `home.spec.ts` | Hero, all sections, one card per case study, contact links, CV downloads as a PDF, no empty recommendation quotes |
| `case-studies.spec.ts` | Every case study opens from its card and shows its sections, results and code samples; unknown slugs return 404 |
| `theme.spec.ts` | Light by default even when the OS prefers dark; dark theme switches on, survives a reload and switches off |
| `quality.spec.ts` | axe WCAG 2 A/AA scan on every page (light and dark), no horizontal scroll, no console errors, description, sitemap and robots |

Every test runs on desktop Chromium and mobile Safari (iPhone 14). CI runs on every push and pull request, and daily against production.

## Editing content

All copy is in `src/content/`. `site.ts` holds the profile, journey, skills, projects and recommendations; `case-studies.ts` holds the case studies. Recommendation entries with an empty `quote` are not rendered.

All code samples are original demonstration code. No employer code or confidential information is included.

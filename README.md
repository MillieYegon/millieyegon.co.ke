# millieyegon.co.ke

Portfolio of Millicent (Yegon) Chepkirui, Senior QA Engineer. Built with Next.js, TypeScript and Tailwind CSS, hosted on Vercel, and tested with its own public Playwright suite.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run test:e2e     # builds, serves and runs the Playwright suite
BASE_URL=https://millieyegon.co.ke npm run test:e2e   # test the live site
```

## What the test suite checks

| Spec | Covers |
|---|---|
| `tests/home.spec.ts` | Title and headline metrics, all sections present, contact links, CV downloads as a PDF, no empty recommendation quotes |
| `tests/case-studies.spec.ts` | Every case study is reachable, has problem / approach / outcome / results, and unknown slugs return 404 |
| `tests/quality.spec.ts` | axe WCAG 2 A/AA scan on every page, no horizontal scroll on mobile, no console errors, sitemap and robots |

Each test runs on desktop Chromium and mobile Safari (iPhone 14). CI runs on every push and PR, and runs daily against production.

## Editing content

All copy is in `src/content/`. `site.ts` holds the profile, journey, skills, projects and recommendations; `case-studies.ts` holds the case studies. Recommendation entries with an empty `quote` are not rendered.

All code samples are original demonstration code. No employer code or confidential information is included.

import { test, expect } from "../fixtures";
import { ALL_PAGES, ROUTES, caseStudies } from "../support/test-data";

test.describe("Quality checks on every page", { tag: ["@regression", "@quality"] }, () => {
  for (const path of ALL_PAGES) {
    test(`Verify that ${path} has no serious accessibility violations`, async ({ caseStudyPage, scanAccessibility }) => {
      await caseStudyPage.openPath(path);

      expect(await scanAccessibility()).toEqual([]);
    });

    test(`Verify that ${path} has no horizontal scroll and no console errors`, async ({ caseStudyPage, consoleErrors }) => {
      await caseStudyPage.openPath(path);

      expect(await caseStudyPage.horizontalOverflow()).toBeLessThanOrEqual(0);
      expect(consoleErrors).toEqual([]);
    });
  }

  for (const path of [ROUTES.home, ROUTES.caseStudy(caseStudies[0].slug)]) {
    test(`Verify that ${path} has no serious accessibility violations in dark theme`, async ({ caseStudyPage, scanAccessibility }) => {
      await caseStudyPage.storeThemePreference("dark");
      await caseStudyPage.openPath(path);

      await expect(caseStudyPage.rootElement).toHaveAttribute("data-theme", "dark");
      expect(await scanAccessibility()).toEqual([]);
    });
  }
});

test("Verify that the description, sitemap and robots.txt are published", { tag: ["@regression", "@seo"] }, async ({ homePage, request }) => {
  await homePage.open();
  await expect(homePage.descriptionMeta).toHaveAttribute("content", /.{50,}/);

  const sitemap = await (await request.get(ROUTES.sitemap)).text();
  for (const study of caseStudies) expect(sitemap).toContain(study.slug);
  expect((await request.get(ROUTES.robots)).ok()).toBeTruthy();
});

test("Verify that the old regression case study URL redirects permanently to the new one", { tag: ["@regression", "@seo"] }, async ({ request }) => {
  const response = await request.get(ROUTES.legacyRegressionCaseStudy, { maxRedirects: 0 });

  expect(response.status()).toBe(308);
  expect(response.headers()["location"]).toBe(ROUTES.regressionCaseStudy);
});

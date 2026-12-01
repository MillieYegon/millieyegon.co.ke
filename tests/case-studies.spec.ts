import { test, expect } from "@playwright/test";
import { caseStudies } from "../src/content/case-studies";

for (const study of caseStudies) {
  test.describe(`case study: ${study.slug}`, () => {
    test("is reachable from the home page", async ({ page }) => {
      await page.goto("/");
      await page.getByTestId("case-study-card").filter({ hasText: study.title }).click();
      await expect(page).toHaveURL(new RegExp(`/case-studies/${study.slug}$`));
      await expect(page.getByRole("heading", { level: 1 })).toHaveText(study.title);
    });

    test("shows problem, approach, outcome and measurable results", async ({ page }) => {
      await page.goto(`/case-studies/${study.slug}`);
      for (const h of ["The problem", "What I did", "Outcome"]) {
        await expect(page.getByRole("heading", { level: 2, name: h })).toBeVisible();
      }
      await expect(page.getByTestId("results").locator("dd")).toHaveCount(study.results.length);
      await expect(page.getByTestId("code-block")).toHaveCount(study.approach.filter((a) => a.code).length);
    });
  });
}

test("unknown case study returns a 404", async ({ page }) => {
  const res = await page.goto("/case-studies/does-not-exist");
  expect(res?.status()).toBe(404);
  await expect(page.getByText("expected page, received nothing")).toBeVisible();
});

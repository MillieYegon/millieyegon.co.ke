import { test, expect } from "../fixtures";
import { CASE_STUDY_SECTION_HEADINGS, ROUTES, caseStudies } from "../support/test-data";

for (const study of caseStudies) {
  test.describe(`Case study: ${study.title}`, { tag: ["@regression", "@case-studies"] }, () => {
    test("Verify that the case study opens from its home page card", async ({ homePage, caseStudyPage }) => {
      await homePage.open();
      await homePage.goToCaseStudy(study.title, study.slug);

      await expect(caseStudyPage.titleHeading).toHaveText(study.title);
    });

    test("Verify that the case study shows every section, its results and its code samples", async ({ caseStudyPage }) => {
      await caseStudyPage.open(study.slug);

      for (const heading of CASE_STUDY_SECTION_HEADINGS) {
        await expect(caseStudyPage.sectionHeading(heading)).toBeVisible();
      }
      await expect(caseStudyPage.resultValues).toHaveCount(study.results.length);
      await expect(caseStudyPage.codeBlocks).toHaveCount(study.approach.filter((step) => step.code).length);
    });
  });
}

test("Verify that an unknown case study returns a 404 page", { tag: ["@regression", "@case-studies"] }, async ({ caseStudyPage }) => {
  const response = await caseStudyPage.openPath(ROUTES.missingCaseStudy);

  expect(response?.status()).toBe(404);
  await expect(caseStudyPage.notFoundMessage).toBeVisible();
});

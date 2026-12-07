import { test, expect } from "../fixtures";
import { HOME_SECTION_HEADINGS, ROUTES, caseStudies, headlineStats, independentProjects, profile, recommendations } from "../support/test-data";

test.describe("Home page", { tag: ["@regression", "@home"] }, () => {
  test.beforeEach(async ({ homePage }) => {
    await homePage.open();
  });

  test("Verify that the hero shows name, title, positioning, location and headline metrics", async ({ page, homePage }) => {
    await expect(page).toHaveTitle(new RegExp(profile.title));
    await expect(homePage.heroHeading).toHaveText(profile.name);
    await expect(homePage.heroTitleText).toHaveText(`${profile.title}.`);
    await expect(homePage.heroPositioningText).toHaveText(`${profile.positioning}.`);
    await expect(homePage.heroLocationText).toHaveText(profile.location);
    for (const stat of headlineStats) {
      await expect(homePage.statsList).toContainText(stat.value);
    }
  });

  test("Verify that every main section is shown", async ({ homePage }) => {
    for (const heading of HOME_SECTION_HEADINGS) {
      await expect(homePage.sectionHeading(heading)).toBeVisible();
    }
  });

  test("Verify that the main sections appear in order, with case studies before the career journey", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 2 })).toHaveText([...HOME_SECTION_HEADINGS]);
  });

  test("Verify that there is one card per case study", async ({ homePage }) => {
    await expect(homePage.caseStudyCards).toHaveCount(caseStudies.length);
  });

  test("Verify that each project in development shows its status and only what is built", async ({ homePage }) => {
    await expect(homePage.independentProjectCards).toHaveCount(independentProjects.length);

    for (const project of independentProjects) {
      await expect(homePage.independentProjectStatus(project.name)).toHaveText(project.status);
      await expect(homePage.independentProjectBuiltItems(project.name)).toHaveText(project.built);
      // External links stay out until they are confirmed.
      await expect(homePage.independentProjectLinks(project.name)).toHaveCount(0);
    }
  });

  test("Verify that contact links point to email, LinkedIn and GitHub", async ({ homePage }) => {
    await expect(homePage.contactEmailLink).toHaveAttribute("href", `mailto:${profile.email}`);
    await expect(homePage.contactLinkedInLink).toHaveAttribute("href", profile.linkedin);
    await expect(homePage.contactGitHubLink).toHaveAttribute("href", profile.github);
  });

  test("Verify that the CV downloads as a PDF", async ({ homePage, request }) => {
    const response = await request.get(ROUTES.cv);
    expect(response.ok()).toBeTruthy();
    expect(response.headers()["content-type"]).toContain("application/pdf");

    const download = await homePage.downloadCvFromContact();
    expect(download.suggestedFilename()).toMatch(/\.pdf$/);
  });

  test("Verify that each recommendation is shown word for word with its paragraphs", async ({ homePage }) => {
    await expect(homePage.recommendationCards).toHaveCount(recommendations.length);

    for (const r of recommendations) {
      const paragraphs = r.quote.split("\n\n");
      paragraphs[0] = `“${paragraphs[0]}`;
      paragraphs[paragraphs.length - 1] = `${paragraphs[paragraphs.length - 1]}”`;
      await expect(homePage.recommendationParagraphs(r.name)).toHaveText(paragraphs);
    }
  });

  test("Verify that no empty recommendation quote is published", async ({ homePage }) => {
    for (const quote of await homePage.recommendationQuotes.all()) {
      await expect(quote).not.toHaveText(/^[“”\s]*$/);
    }
  });
});

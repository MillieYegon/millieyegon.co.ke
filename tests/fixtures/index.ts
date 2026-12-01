import { test as base } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { HomePage } from "../pages/home.page";
import { CaseStudyPage } from "../pages/case-study.page";

type Fixtures = {
  homePage: HomePage;
  caseStudyPage: CaseStudyPage;
  /** Runs an axe WCAG 2 A/AA scan and returns serious and critical violations as readable strings. */
  scanAccessibility: () => Promise<string[]>;
  /** Console errors collected for the whole test. */
  consoleErrors: string[];
};

export const test = base.extend<Fixtures>({
  homePage: async ({ page }, use) => {
    await use(new HomePage(page));
  },
  caseStudyPage: async ({ page }, use) => {
    await use(new CaseStudyPage(page));
  },
  scanAccessibility: async ({ page }, use) => {
    await use(async () => {
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
      return violations
        .filter((v) => v.impact === "serious" || v.impact === "critical")
        .map((v) => `${v.id}: ${v.help}`);
    });
  },
  consoleErrors: async ({ page }, use) => {
    const errors: string[] = [];
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });
    await use(errors);
  },
});

export { expect } from "@playwright/test";

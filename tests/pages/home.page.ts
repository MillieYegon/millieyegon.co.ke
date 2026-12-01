import type { Download, Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";
import { ROUTES } from "../support/test-data";
import { TIMEOUTS } from "../support/timeouts";

export class HomePage extends BasePage {
  readonly heroHeading: Locator;
  readonly heroTitleText: Locator;
  readonly heroPositioningText: Locator;
  readonly statsList: Locator;
  readonly caseStudyCards: Locator;
  readonly projectCards: Locator;
  readonly recommendationQuotes: Locator;
  readonly contactLinksList: Locator;
  readonly contactEmailLink: Locator;
  readonly contactLinkedInLink: Locator;
  readonly contactGitHubLink: Locator;
  readonly contactCvLink: Locator;

  constructor(page: Page) {
    super(page);
    this.heroHeading = page.getByRole("heading", { level: 1 });
    this.heroTitleText = page.getByTestId("hero-title");
    this.heroPositioningText = page.getByTestId("hero-positioning");
    this.statsList = page.getByTestId("stats");
    this.caseStudyCards = page.getByTestId("case-study-card");
    this.projectCards = page.getByTestId("project-card");
    this.recommendationQuotes = page.getByTestId("recommendation").locator("blockquote");
    this.contactLinksList = page.getByTestId("contact-links");
    this.contactEmailLink = this.contactLinksList.getByRole("link", { name: "Email me" });
    this.contactLinkedInLink = this.contactLinksList.getByRole("link", { name: "LinkedIn" });
    this.contactGitHubLink = this.contactLinksList.getByRole("link", { name: "GitHub" });
    this.contactCvLink = this.contactLinksList.getByRole("link", { name: "Download CV" });
  }

  sectionHeading(name: string): Locator {
    return this.page.getByRole("heading", { level: 2, name, exact: true });
  }

  caseStudyCard(title: string): Locator {
    return this.caseStudyCards.filter({ has: this.page.getByRole("heading", { name: title, exact: true }) });
  }

  async open() {
    await this.page.goto(ROUTES.home);
  }

  async goToCaseStudy(title: string, slug: string) {
    await this.caseStudyCard(title).click();
    await this.page.waitForURL(`**${ROUTES.caseStudy(slug)}`, { timeout: TIMEOUTS.navigation });
  }

  async downloadCvFromContact(): Promise<Download> {
    const download = this.page.waitForEvent("download", { timeout: TIMEOUTS.download });
    await this.contactCvLink.click();
    return download;
  }
}

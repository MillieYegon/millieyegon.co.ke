import type { Download, Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";
import { ROUTES } from "../support/test-data";
import { TIMEOUTS } from "../support/timeouts";

export class HomePage extends BasePage {
  readonly heroHeading: Locator;
  readonly heroTitleText: Locator;
  readonly heroPositioningText: Locator;
  readonly heroLocationText: Locator;
  readonly statsList: Locator;
  readonly caseStudyCards: Locator;
  readonly projectCards: Locator;
  readonly independentProjectCards: Locator;
  readonly recommendationQuotes: Locator;
  readonly recommendationCards: Locator;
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
    this.heroLocationText = page.getByTestId("hero-location");
    this.statsList = page.getByTestId("stats");
    this.caseStudyCards = page.getByTestId("case-study-card");
    this.projectCards = page.getByTestId("project-card");
    this.independentProjectCards = page.getByTestId("independent-project");
    this.recommendationCards = page.getByTestId("recommendation");
    this.recommendationQuotes = this.recommendationCards.locator("blockquote");
    this.contactLinksList = page.getByTestId("contact-links");
    this.contactEmailLink = this.contactLinksList.getByRole("link", { name: "Email me" });
    this.contactLinkedInLink = this.contactLinksList.getByRole("link", { name: "LinkedIn" });
    this.contactGitHubLink = this.contactLinksList.getByRole("link", { name: "GitHub" });
    this.contactCvLink = this.contactLinksList.getByRole("link", { name: "Download CV" });
  }

  sectionHeading(name: string): Locator {
    return this.page.getByRole("heading", { level: 2, name, exact: true });
  }

  independentProjectCard(name: string): Locator {
    return this.independentProjectCards.filter({ has: this.page.getByRole("heading", { name, exact: true }) });
  }

  independentProjectStatus(name: string): Locator {
    return this.independentProjectCard(name).getByTestId("project-status");
  }

  independentProjectBuiltItems(name: string): Locator {
    return this.independentProjectCard(name).getByTestId("project-built").getByRole("listitem");
  }

  independentProjectLinks(name: string): Locator {
    return this.independentProjectCard(name).getByRole("link");
  }

  recommendationCard(name: string): Locator {
    return this.recommendationCards.filter({ hasText: name });
  }

  recommendationParagraphs(name: string): Locator {
    return this.recommendationCard(name).locator("blockquote p");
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

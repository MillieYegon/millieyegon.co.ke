import type { Locator, Page, Response } from "@playwright/test";
import { BasePage } from "./base.page";
import { ROUTES } from "../support/test-data";

export class CaseStudyPage extends BasePage {
  readonly titleHeading: Locator;
  readonly resultValues: Locator;
  readonly codeBlocks: Locator;
  readonly notFoundMessage: Locator;

  constructor(page: Page) {
    super(page);
    this.titleHeading = page.getByRole("heading", { level: 1 });
    this.resultValues = page.getByTestId("results").locator("dd");
    this.codeBlocks = page.getByTestId("code-block");
    this.notFoundMessage = page.getByTestId("not-found-message");
  }

  sectionHeading(name: string): Locator {
    return this.page.getByRole("heading", { level: 2, name, exact: true });
  }

  /** Returns the response so specs can assert on the status code. */
  async open(slug: string): Promise<Response | null> {
    return this.page.goto(ROUTES.caseStudy(slug));
  }

  async openPath(path: string): Promise<Response | null> {
    return this.page.goto(path);
  }
}

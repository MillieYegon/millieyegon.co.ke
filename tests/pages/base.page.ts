import type { Locator, Page } from "@playwright/test";

/** Elements and behaviour shared by every page: the top bar and the theme. */
export abstract class BasePage {
  readonly rootElement: Locator;
  readonly themeToggleButton: Locator;
  readonly navCvLink: Locator;
  readonly descriptionMeta: Locator;

  constructor(protected readonly page: Page) {
    this.rootElement = page.locator("html");
    this.themeToggleButton = page.getByTestId("theme-toggle");
    this.navCvLink = page.getByTestId("nav-cv");
    this.descriptionMeta = page.locator('meta[name="description"]');
  }

  /** Stores a theme choice before the page loads, as a returning visitor would have. */
  async storeThemePreference(theme: "light" | "dark") {
    await this.page.addInitScript((value) => {
      localStorage.setItem("theme", value);
    }, theme);
  }

  async bodyBackgroundColour(): Promise<string> {
    return this.page.evaluate(() => getComputedStyle(document.body).backgroundColor);
  }

  /** Pixels the page is wider than the viewport. Zero or less means no horizontal scroll. */
  async horizontalOverflow(): Promise<number> {
    return this.page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  }
}

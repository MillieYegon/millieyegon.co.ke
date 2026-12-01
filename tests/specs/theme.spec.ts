import { test, expect } from "../fixtures";

test.describe("Theme toggle", { tag: ["@regression", "@theme"] }, () => {
  test.describe("when the operating system prefers dark", () => {
    test.use({ colorScheme: "dark" });

    test("Verify that the site still opens in the light theme", async ({ homePage }) => {
      await homePage.open();

      await expect(homePage.rootElement).not.toHaveAttribute("data-theme", "dark");
      await expect(homePage.themeToggleButton).toHaveAccessibleName("Switch to dark theme");
    });
  });

  test("Verify that dark theme can be switched on, survives a reload and can be switched off", async ({ page, homePage }) => {
    await homePage.open();
    const lightBackground = await homePage.bodyBackgroundColour();

    await homePage.themeToggleButton.click();
    await expect(homePage.rootElement).toHaveAttribute("data-theme", "dark");
    await expect(homePage.themeToggleButton).toHaveAccessibleName("Switch to light theme");
    expect(await homePage.bodyBackgroundColour()).not.toBe(lightBackground);

    await page.reload();
    await expect(homePage.rootElement).toHaveAttribute("data-theme", "dark");

    await homePage.themeToggleButton.click();
    await expect(homePage.rootElement).not.toHaveAttribute("data-theme", "dark");
    expect(await homePage.bodyBackgroundColour()).toBe(lightBackground);
  });
});

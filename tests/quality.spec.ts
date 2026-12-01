import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { caseStudies } from "../src/content/case-studies";

const routes = ["/", ...caseStudies.map((c) => `/case-studies/${c.slug}`)];

for (const route of routes) {
  test(`${route} has no serious accessibility violations`, async ({ page }) => {
    await page.goto(route);
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const serious = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });

  test(`${route} has no horizontal scroll and no console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    await page.goto(route);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    expect(errors).toEqual([]);
  });
}

test("SEO basics: description, sitemap and robots", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{50,}/);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const c of caseStudies) expect(sitemap).toContain(c.slug);
  expect((await request.get("/robots.txt")).ok()).toBeTruthy();
});

for (const route of ["/", routes[1]]) {
  test(`${route} has no serious accessibility violations in dark theme`, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("theme", "dark"));
    await page.goto(route);
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa"]).analyze();
    const serious = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
    expect(serious.map((v) => `${v.id}: ${v.help}`)).toEqual([]);
  });
}

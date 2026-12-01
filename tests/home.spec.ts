import { test, expect } from "@playwright/test";
import { caseStudies } from "../src/content/case-studies";
import { profile } from "../src/content/site";

test.describe("home page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("leads with role and headline metrics", async ({ page }) => {
    await expect(page).toHaveTitle(/Senior QA Engineer/);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(profile.name);
    await expect(page.getByText(`${profile.title}.`, { exact: true })).toBeVisible();
    await expect(page.getByText(`${profile.positioning}.`, { exact: true })).toBeVisible();
    await expect(page.getByTestId("stats")).toContainText("60 → <20");
  });

  test("renders every section a hiring manager looks for", async ({ page }) => {
    for (const title of ["From hardware labs", "Technical expertise", "Selected case studies", "Open-source projects", "Let’s connect"]) {
      await expect(page.getByRole("heading", { level: 2, name: new RegExp(title) })).toBeVisible();
    }
  });

  test("shows one card per case study", async ({ page }) => {
    await expect(page.getByTestId("case-study-card")).toHaveCount(caseStudies.length);
  });

  test("contact links point to the right places", async ({ page }) => {
    const contact = page.getByTestId("contact-links");
    await expect(contact.getByRole("link", { name: "Email me" })).toHaveAttribute("href", `mailto:${profile.email}`);
    await expect(contact.getByRole("link", { name: "LinkedIn" })).toHaveAttribute("href", profile.linkedin);
    await expect(contact.getByRole("link", { name: "GitHub" })).toHaveAttribute("href", profile.github);
  });

  test("CV is downloadable and is a PDF", async ({ page, request }) => {
    const res = await request.get(profile.cvPath);
    expect(res.ok()).toBeTruthy();
    expect(res.headers()["content-type"]).toContain("application/pdf");

    const download = page.waitForEvent("download");
    await page.getByTestId("contact-links").getByRole("link", { name: "Download CV" }).click();
    expect((await download).suggestedFilename()).toMatch(/\.pdf$/);
  });

  test("no empty recommendation quotes are published", async ({ page }) => {
    await expect(page.locator("blockquote", { hasText: /^“\s*”$/ })).toHaveCount(0);
  });
});

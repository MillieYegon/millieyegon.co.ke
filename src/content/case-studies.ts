// Case studies. All code samples are original demonstration code written for this site;
// none of it is taken from any employer's codebase.

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  stack: string[];
  results: { value: string; label: string }[];
  problem: string[];
  approach: { heading: string; body: string; code?: { lang: string; file: string; source: string } }[];
  outcome: string[];
  lessons: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "scalable-web-automation-framework",
    title: "Building a scalable web automation framework from scratch",
    summary:
      "Designing and building a Playwright and TypeScript framework focused on reliability, maintainability, test isolation and efficient execution in CI/CD.",
    stack: ["Playwright", "TypeScript", "GitHub Actions", "Docker", "Qase", "Claude Code"],
    results: [
      { value: "2.5×", label: "automated web coverage growth" },
      { value: "60+ → <20 min", label: "regression execution time" },
      { value: "7 → 20", label: "post-deployment smoke scenarios" },
      { value: "UI + API", label: "in one framework" },
    ],
    problem: [
      "Regression relied heavily on manual passes, and the automation that existed was hard to extend. Selectors were scattered across specs and tests shared accounts and data, so it was often unclear whether a failure meant a product bug or a problem with the suite.",
      "The team needed a framework that new contributors could pick up easily, and that could grow without becoming much slower or less reliable.",
    ],
    approach: [
      {
        heading: "Separate what a test checks from how it gets there",
        body: "Page objects own locators and interactions; specs describe behaviour and hold all the assertions. When an existing element changes, the fix is usually in one page object rather than in every spec that uses it. Locators prefer test IDs and roles over CSS, so they're less likely to break when styling changes. Row lookups match the name cell exactly, so a project called \"Site A\" never matches \"Site AB\".",
        code: {
          lang: "ts",
          file: "pages/projects.page.ts",
          source: `import type { Page, Locator } from "@playwright/test";

export class ProjectsPage {
  readonly newProjectButton: Locator;
  readonly projectNameInput: Locator;
  readonly createButton: Locator;
  readonly projectRows: Locator;

  constructor(private readonly page: Page) {
    this.newProjectButton = page.getByRole("button", { name: "New project" });
    this.projectNameInput = page.getByLabel("Project name");
    this.createButton = page.getByRole("button", { name: "Create" });
    this.projectRows = page.getByTestId("project-row");
  }

  async open() {
    await this.page.goto("/projects");
  }

  async createProject(name: string) {
    await this.newProjectButton.click();
    await this.projectNameInput.fill(name);
    await this.createButton.click();
  }

  // Exact match on the name cell: no regex, no partial matches.
  projectRow(name: string): Locator {
    return this.projectRows.filter({
      has: this.page.getByRole("cell", { name, exact: true }),
    });
  }
}`,
        },
      },
      {
        heading: "Set up test data through the API",
        body: "Creating data by clicking through the UI is slow, and it makes every test depend on screens it isn't testing. Fixtures create data through the API, hand the test a typed object, and delete the data in a finally block so cleanup runs even when the test fails. Names combine the worker index, the retry number and a random suffix, so parallel workers, retries and concurrent CI runs don't collide.",
        code: {
          lang: "ts",
          file: "fixtures/index.ts",
          source: `import { test as base } from "@playwright/test";
import { randomUUID } from "node:crypto";
import { ApiClient } from "../api/client";
import { ProjectsPage } from "../pages/projects.page";

type Fixtures = {
  api: ApiClient;
  projectsPage: ProjectsPage;
  seededProject: { id: string; name: string };
};

export const test = base.extend<Fixtures>({
  api: async ({ request }, use) => {
    await use(new ApiClient(request));
  },
  projectsPage: async ({ page }, use) => {
    await use(new ProjectsPage(page));
  },
  seededProject: async ({ api }, use, testInfo) => {
    // Unique across parallel workers, retries and concurrent CI runs.
    const name = \`e2e-w\${testInfo.workerIndex}-r\${testInfo.retry}-\${randomUUID().slice(0, 8)}\`;
    const project = await api.createProject(name);
    try {
      await use(project);
    } finally {
      await api.deleteProject(project.id);
    }
  },
});

export { expect } from "@playwright/test";`,
        },
      },
      {
        heading: "Specs that read like acceptance criteria",
        body: "With setup in fixtures and mechanics in page objects, a spec is a few lines that product and design can review against the acceptance criteria. Assertions stay in the spec, so it's clear what each test checks.",
        code: {
          lang: "ts",
          file: "tests/projects.spec.ts",
          source: `import { test, expect } from "../fixtures";

test("a renamed project keeps its history", async ({ projectsPage, seededProject, api }) => {
  const newName = \`\${seededProject.name} renamed\`;
  await api.renameProject(seededProject.id, newName);
  await projectsPage.open();

  await expect(projectsPage.projectRow(newName)).toBeVisible();
  const history = await api.history(seededProject.id);
  expect(history.at(-1)?.event).toBe("project.renamed");
});`,
        },
      },
      {
        heading: "AI-assisted test automation with human oversight",
        body: "At Sitemate I built a Claude Code skill, create-automated-test, that turns a manual test case from our test management tool into a Playwright test that follows the framework's conventions. It reads the case and the existing specs, page objects and fixtures, checks every locator against the application source, and presents a plan. It writes code only after a person confirms the plan. Anything it can't confirm, such as a missing locator or missing test data, is left as a TODO for a person instead of being guessed. New tests run several times before review as a first check for flakiness. That doesn't prove a test is stable, so flaky tests found later are still triaged like any other defect. The excerpt below comes from a generic version I rewrote for my public portfolio. It contains none of Sitemate's code or conventions.",
        code: {
          lang: "md",
          file: "create-automated-test/SKILL.md (public portfolio version, excerpt)",
          source: `## Rules while planning
- Never skip a step. Each step is implemented, or the whole case is blocked.
- "Any of A, B, C" means test all of them. No .first() standing in for a group.
- A success message is not proof. If the result says "X appears in Y",
  go to Y and assert X.

## Locator verification
A locator that can't be confirmed in the app source or a live page is never
added. Leave "// TODO: locator not found" and list it in the report.
Priority: data-test -> role with name -> text -> placeholder -> id or class.

## Code rules
- Locators are readonly properties in the page object. None in specs.
- Assertions in specs only. The test title is the case title, word for word.
- No sleeps. Wait on a signal.

Then type-check and run the new tests with --repeat-each=3.`,
        },
      },
      {
        heading: "CI results drive release decisions",
        body: "GitHub Actions runs the suite against each environment, posts a summary to Slack and sends results to Qase, so release decisions are based on a shared CI run rather than on results from someone's laptop. Running tests in Docker reduced differences between local and CI runs.",
      },
    ],
    outcome: [
      "Web automation coverage grew 2.5×, and regression time dropped from over 60 minutes to under 20 (case study 03 explains how).",
      "Post-deployment smoke coverage went from 7 to 20 scenarios, run automatically after deploys.",
      "API and UI tests share one client and one set of fixtures, so security and permissions checks (authorisation, IDOR, data exposure) sit next to the UI flows they protect.",
      "With the conventions written into a skill, AI drafts new tests in the house style, and a person reviews the plan before any code is written.",
    ],
    lessons: [
      "Naming conventions, test IDs and a review checklist did more for maintainability than any clever abstraction.",
      "A flaky test points to a problem in either the product or the framework, so I triage it like any other defect.",
    ],
  },
  {
    slug: "cross-platform-mobile-automation",
    title: "Building a cross-platform mobile automation framework",
    summary:
      "One set of Appium + WebdriverIO specs that runs against Android and iOS on a local emulator or on BrowserStack, starting from an audit of 479 critical-path regression scenarios.",
    stack: ["Appium", "WebdriverIO", "TypeScript", "BrowserStack", "Bitrise", "React Native"],
    results: [
      { value: "479", label: "regression scenarios audited for feasibility" },
      { value: "1", label: "spec set for Android + iOS" },
      { value: "2", label: "targets: local emulator & device cloud" },
    ],
    problem: [
      "Mobile regression for a React Native field app was almost entirely manual and took a large share of every release cycle. Elements had no stable identifiers, so early automation attempts broke on every build.",
      "Before writing code I needed to know which scenarios were worth automating, what the app needed to become testable, and what device infrastructure that implied.",
    ],
    approach: [
      {
        heading: "Audit first, automate second",
        body: "I reviewed 479 critical-path regression scenarios and scored each for business risk, automation feasibility and infrastructure needs (offline mode, camera, push notifications). That produced a roadmap the team could commit to instead of a wish list.",
      },
      {
        heading: "A test ID convention developers actually adopt",
        body: "Stable selectors are a product change, not a QA task. I proposed a small naming convention and a helper so every platform resolves the same ID the same way. Developers added IDs as part of normal feature work.",
        code: {
          lang: "ts",
          file: "support/selectors.ts",
          source: `// Convention: <screen>.<element>[.<qualifier>]  e.g. "form.submit", "list.item.3"
// React Native: <Pressable testID="form.submit" accessibilityLabel="form.submit" />

export function byId(id: string) {
  // Android exposes testID as resource-id; iOS as accessibility id.
  return driver.isAndroid
    ? \`android=new UiSelector().resourceIdMatches(".*\${id}$")\`
    : \`~\${id}\`;
}`,
        },
      },
      {
        heading: "Screens, not platforms, in the page objects",
        body: "Page objects describe screens once. Platform differences live in a single place, so a spec never branches on Android vs iOS.",
        code: {
          lang: "ts",
          file: "screens/form.screen.ts",
          source: `import { byId } from "../support/selectors";

export class FormScreen {
  get title() { return $(byId("form.title")); }
  get submit() { return $(byId("form.submit")); }
  field(name: string) { return $(byId(\`form.field.\${name}\`)); }

  async fill(values: Record<string, string>) {
    for (const [name, value] of Object.entries(values)) {
      await this.field(name).setValue(value);
    }
  }

  async submitAndWaitForSync() {
    await this.submit.click();
    await $(byId("sync.status.done")).waitForDisplayed({ timeout: 15_000 });
  }
}`,
        },
      },
      {
        heading: "One config, two execution targets",
        body: "The same specs run on a local emulator for fast feedback and on BrowserStack real devices in CI (Bitrise), selected by an environment variable rather than duplicated configs.",
        code: {
          lang: "ts",
          file: "wdio.conf.ts",
          source: `const target = process.env.TARGET ?? "local"; // "local" | "browserstack"
const platform = process.env.PLATFORM ?? "android";

const capabilities = {
  local: [{ platformName: "Android", "appium:automationName": "UiAutomator2", "appium:app": "./apps/app.apk" }],
  browserstack: [{
    platformName: platform === "ios" ? "iOS" : "Android",
    "appium:app": process.env.BS_APP_URL,
    "bstack:options": { deviceName: platform === "ios" ? "iPhone 15" : "Google Pixel 8", buildName: process.env.BUILD_ID },
  }],
}[target];

export const config: WebdriverIO.Config = {
  runner: "local",
  specs: ["./tests/**/*.spec.ts"],
  capabilities,
  services: target === "browserstack" ? ["browserstack"] : ["appium"],
  framework: "mocha",
  reporters: ["spec"],
};`,
        },
      },
    ],
    outcome: [
      "A prioritised, costed automation roadmap based on real scenario data instead of guesswork.",
      "Reusable screen objects and a test ID convention adopted by the mobile developers.",
      "Specs that run unchanged on emulators and on real devices in CI, plus automation standards and PR reviews that kept the framework maintainable as more engineers contributed.",
    ],
    lessons: [
      "On mobile, testability work pays off more than test-writing work. Get the IDs in first.",
      "Offline and flaky-network behaviour is where field apps break. Test it on purpose.",
    ],
  },
  {
    slug: "regression-60-to-20-minutes",
    title: "Cutting regression from over 60 minutes to under 20",
    summary:
      "How making tests independent of each other unlocked parallel execution and cut web regression time by more than two thirds while coverage kept growing.",
    stack: ["Playwright", "TypeScript", "GitHub Actions", "API seeding"],
    results: [
      { value: "60+ → <20", label: "minutes per regression run" },
      { value: ">66%", label: "faster feedback" },
      { value: "2.5×", label: "coverage over the same period" },
    ],
    problem: [
      "A full web regression took more than an hour. Engineers stopped waiting for it, so it ran less often and caught problems later. Simply adding workers made things worse: tests shared accounts and records, so running them in parallel produced random failures.",
      "The bottleneck was shared test data, not machine capacity.",
    ],
    approach: [
      {
        heading: "Measure before optimising",
        body: "I ranked specs by duration and failure rate from CI reports. A small number of long serial flows and UI-driven setup steps accounted for most of the runtime.",
      },
      {
        heading: "Worker-scoped isolation",
        body: "Each Playwright worker gets its own account and workspace, created once through the API and reused by every test on that worker. Tests on different workers can't touch each other's data, so parallelism becomes safe.",
        code: {
          lang: "ts",
          file: "fixtures/workspace.ts",
          source: `import { test as base } from "@playwright/test";
import { ApiClient } from "../api/client";

type WorkerFixtures = { workspace: { id: string; token: string } };

export const test = base.extend<{}, WorkerFixtures>({
  workspace: [
    async ({ playwright }, use, workerInfo) => {
      const api = new ApiClient(await playwright.request.newContext());
      const ws = await api.createWorkspace(\`w\${workerInfo.workerIndex}-\${Date.now()}\`);
      try {
        await use(ws);
      } finally {
        await api.deleteWorkspace(ws.id);
      }
    },
    { scope: "worker" },
  ],
});`,
        },
      },
      {
        heading: "Log in once, not once per test",
        body: "Authentication runs in a setup project and saves storage state. Every test starts already signed in, instead of repeating the login flow in each test.",
        code: {
          lang: "ts",
          file: "playwright.config.ts",
          source: `import { defineConfig } from "@playwright/test";

export default defineConfig({
  fullyParallel: true,
  workers: process.env.CI ? 4 : undefined,
  retries: process.env.CI ? 1 : 0,
  reporter: [["html"], ["github"]],
  projects: [
    { name: "setup", testMatch: /auth\\.setup\\.ts/ },
    {
      name: "chromium",
      dependencies: ["setup"],
      use: { storageState: ".auth/user.json" },
    },
  ],
});`,
        },
      },
      {
        heading: "Shard in CI",
        body: "With isolation in place, the suite splits across CI machines with a matrix. Each shard finishes in minutes and the reports merge into one.",
        code: {
          lang: "yaml",
          file: ".github/workflows/regression.yml",
          source: `jobs:
  e2e:
    strategy:
      fail-fast: false
      matrix:
        shard: [1, 2, 3, 4]
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci && npx playwright install --with-deps chromium
      - run: npx playwright test --shard=\${{ matrix.shard }}/4
      - uses: actions/upload-artifact@v4
        if: always()
        with: { name: blob-\${{ matrix.shard }}, path: blob-report }`,
        },
      },
      {
        heading: "Treat flakiness as a defect",
        body: "Retries are capped at one and every retried test gets tracked. Replacing fixed waits with web-first assertions and reusable wait utilities reduced flakiness significantly.",
      },
    ],
    outcome: [
      "Regression dropped from over 60 minutes to under 20, short enough to run on every merge.",
      "Coverage kept growing (2.5× overall) without runtime creeping back up, because new tests inherit isolation by default.",
      "Engineers wait for the result again, so problems are caught on the pull request that caused them.",
    ],
    lessons: [
      "Parallelism is a data-design problem before it's an infrastructure problem.",
      "Engineers only act on a suite they trust, so reliability and speed matter as much as coverage.",
    ],
  },
  {
    slug: "ai-test-case-generation",
    title: "Building an AI test case generator with human approval",
    summary:
      "A Claude Code skill that reads a ticket, checks what's already covered, and drafts only the missing test cases. A person approves every case before it reaches the regression suite.",
    stack: ["Claude Code", "Agent Skills", "MCP", "Jira", "Qase", "Zapier"],
    results: [
      { value: "0", label: "cases reach the suite without human approval" },
      { value: "Coverage-first", label: "searches existing cases before drafting" },
      { value: "2", label: "modes: interactive and scheduled agent" },
    ],
    problem: [
      "New features often ship without test cases, because writing them is the step QA skips under pressure. Regression suites fall behind the product, and when a bug escapes there's no case to point to.",
      "Getting an LLM to write test cases is easy. Getting test cases a team will trust is harder: duplicates, vague steps and cases that test nothing visible all erode confidence in the suite.",
    ],
    approach: [
      {
        heading: "Where it started",
        body: "At Sitemate I built and deployed an AI-powered test authoring workflow that connects Jira, Qase, Claude and Slack, with coverage deduplication and human review before any case is accepted. The open-source version described here follows the same design, using a synthetic ticket and none of Sitemate's data or prompts.",
      },
      {
        heading: "Decide whether there's anything to test",
        body: "The skill reads the ticket, acceptance criteria and linked specs and designs, through MCP or from pasted text. A relevance gate stops it early when the change has no user-visible behaviour, such as a dependency bump or a refactor.",
      },
      {
        heading: "Check coverage before writing anything",
        body: "Before drafting, it searches the existing library by ticket key and feature area. It writes only what's missing, proposes updates to cases that are now out of date, and suggests deprecating cases the new feature replaces. That way the library can shrink as well as grow.",
        code: {
          lang: "md",
          file: "generate-test-cases/SKILL.md (excerpt)",
          source: `## Steps
1. Read the ticket, its acceptance criteria and any linked spec or design.
2. Relevance gate: if nothing user-visible changes, stop and say why.
3. Coverage check: search existing cases by ticket key AND feature area.
   - Already covered      -> list the case IDs, write nothing
   - Partly covered       -> propose an update, not a new case
   - Superseded behaviour -> propose deprecation
4. Draft only the missing cases:
   - one behaviour per case, real values, observable expected results
   - no API-level checks; any tester must be able to run it
5. Save as DRAFT. Never mark a case as approved.`,
        },
      },
      {
        heading: "Drafts only, and a person decides",
        body: "Everything is saved as a draft in the test management tool, or as Markdown or CSV if no tool is connected. A person approves, edits or rejects each case. In agent mode the same skill returns structured output for a scheduled workflow, for example a Zapier trigger when a ticket reaches UAT, with approval by Slack reaction.",
      },
    ],
    outcome: [
      "A repeatable way to keep test cases in step with new features without writing every case by hand.",
      "Fewer duplicate cases, because the coverage check runs before any drafting.",
      "A clear line of responsibility: the agent drafts and a person approves what goes into the suite.",
      "The same human-in-the-loop design carried into a regression management agent that builds iOS and Android regression runs in Qase from Slack requests, validated against runs of 413 and 430 cases.",
      "The open-source version is on GitHub with a synthetic ticket and the cases it produced.",
    ],
    lessons: [
      "Trust in a suite is harder to win back than coverage, so the quality of each case matters more than the number generated.",
      "Human approval is part of the design. It's what makes the output usable.",
    ],
  },
  {
    slug: "evaluating-ai-bug-severity",
    title: "Evaluating an AI bug severity grader",
    summary:
      "A written severity rubric, 30 labelled public bug reports, a grading harness and a frozen holdout set, built to answer one question: can we trust an AI to set bug severity?",
    stack: ["Claude", "Node.js", "LLM evaluation", "GitHub CLI"],
    results: [
      { value: "93%", label: "within one severity level on the frozen holdout" },
      { value: "67%", label: "exact match on the frozen holdout" },
      { value: "30", label: "labelled public bug reports, split 15 / 15" },
    ],
    problem: [
      "Severity drives triage, fix priority and quality metrics. As AI agents start triaging bugs, someone has to show that their severity calls match the team's standard.",
      "Most teams don't have that standard written down. Without one, there's nothing to test the model against.",
    ],
    approach: [
      {
        heading: "Write the standard first",
        body: "The rubric comes down to one question: can the affected person still complete what they were trying to do? Extra rules cover security, money, workarounds, recoverability and silent failures.",
      },
      {
        heading: "Use realistic data, graded the way a triager would see it",
        body: "I used 30 closed bug reports from Saleor, an open-source commerce platform with payments, carts and stock. The grader sees only the title and the original description, not the discussion that followed, because that's all a triager has when a bug is first filed. The repo stores only a link, a one-line summary and the label; the report text is fetched at run time.",
      },
      {
        heading: "Protect the holdout",
        body: "Half the reports are a frozen holdout. Its hash is checked on every run, it runs only with a --final flag, and every look at it is logged. Tuning scores always look better, so only the holdout counts.",
        code: {
          lang: "js",
          file: "src/holdout-guard.mjs (illustrative)",
          source: `import { createHash } from "node:crypto";
import { readFileSync, appendFileSync } from "node:fs";

const EXPECTED = readFileSync("data/holdout.sha256", "utf8").trim();

export function loadHoldout({ final }) {
  if (!final) throw new Error("Holdout only runs with --final. Tune on the tuning set.");
  const raw = readFileSync("data/holdout.json");
  const actual = createHash("sha256").update(raw).digest("hex");
  if (actual !== EXPECTED) throw new Error("Holdout changed since it was frozen.");
  appendFileSync("results/holdout-runs.log", \`\${new Date().toISOString()}\\n\`);
  return JSON.parse(raw);
}`,
        },
      },
      {
        heading: "Score misses, not only accuracy",
        body: "Each run reports exact matches, within-one-level matches, a confusion matrix, and every miss with the grader's one-line reason. Reading the misses turned out to be the most useful part.",
      },
    ],
    outcome: [
      "Prompt v1 scored 80% exact and 93% within one level on tuning, and 67% exact and 93% within one level on the holdout.",
      "Several holdout misses were cases where the grader's reading was arguably better than my label. Those go to label review, not prompt changes.",
      "The tuning misses exposed two gaps in the rubric itself: crashes in one optional configuration with a working alternative, and breakage limited to one third-party integration.",
      "The labels are my own draft grades and haven't been reviewed by a second person yet. That review is the next step.",
    ],
    lessons: [
      "An eval shows ambiguity in your own standard before it shows weakness in the model, so fix the definition first.",
      "Spend review time on the cases where the grader and the label disagree, rather than regrading everything.",
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

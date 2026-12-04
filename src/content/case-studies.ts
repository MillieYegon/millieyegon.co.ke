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
      { value: "2.5×", label: "automated regression coverage" },
      { value: ">66%", label: "faster regression runs" },
      { value: "+186%", label: "smoke tests, still running in about 2 minutes" },
      { value: "73%", label: "of the suite's spec files written by me" },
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
        body: "Creating data by clicking through the UI is slow, and it makes every test depend on screens it isn't testing. Fixtures create data through the API, hand the test a typed object, and delete the data in a finally block so cleanup runs even when the test fails. Names combine the worker index, the retry number and a random suffix, so parallel workers, retries and concurrent CI runs each get distinct names.",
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
        body: "With setup in fixtures and mechanics in page objects, a spec is a few lines that product and design can review against the acceptance criteria. Assertions stay in the spec, so it's clear what each test checks. This example is deliberately hybrid: the rename happens through the API as setup, because the rename form has UI tests of its own. The UI assertion checks the list shows the new name, and the API assertion checks the audit history recorded it.",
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
        body: "At Sitemate I built a Claude Code skill that turns a manual test case from our test management tool into a Playwright test that follows the framework's conventions. It reads the case and the existing specs, page objects and fixtures, checks every locator against the application source, and presents a plan. It writes code only after a person confirms the plan. Anything it can't confirm, such as a missing locator or missing test data, is left as a TODO for a person instead of being guessed. New tests run several times before review as a first check for flakiness. That doesn't prove a test is stable, so flaky tests found later are still triaged like any other defect. The condensed rules below come from generate-playwright-test, a generic version I wrote for my public portfolio. It contains none of Sitemate's code or conventions.",
        code: {
          lang: "md",
          file: "generate-playwright-test/SKILL.md (public version, condensed)",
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
        heading: "Fix flaky tests at the cause, not with retries",
        body: "When the suite went parallel, new failures appeared that had nothing to do with the product. I made API requests resilient to environment limits and sized the worker pool from the test accounts available, instead of picking a number. Other flakes I traced one at a time to their root cause, several of them in the test code itself. Retries would have hidden them; fixing the cause removed them. I also added stable data-test attributes to the front-end components, so locators stopped depending on markup that changed with every redesign.",
      },
      {
        heading: "CI results drive release decisions",
        body: "GitHub Actions runs the suite against each environment, posts a summary to Slack and sends results to Qase, so nightly regression reports itself and release decisions are based on a shared CI run rather than on results from someone's laptop. Running tests in Docker reduced differences between local and CI runs. Trace files can contain auth headers, so I made sure sensitive headers are redacted before traces are stored.",
      },
    ],
    outcome: [
      "Automated regression coverage grew 2.5×, and I wrote 73% of the suite's spec files.",
      "Regression execution time fell by more than 66% (case study 03 explains how).",
      "The release smoke suite grew by 186% and still runs in about 2 minutes.",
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
      "Appium and WebdriverIO automation for two React Native apps, from a proof of concept on a physical device to suites that run on BrowserStack for every build, starting from a feasibility audit of the critical-path regression suite.",
    stack: ["Appium", "WebdriverIO", "TypeScript", "BrowserStack", "Bitrise", "React Native"],
    results: [
      { value: ">55%", label: "of the second app's spec files written by me" },
      { value: "Cross-platform", label: "one set of specs for Android and iOS" },
      { value: "CI-ready", label: "local devices and BrowserStack real devices" },
    ],
    problem: [
      "Mobile regression for a React Native field app was mostly manual, which lengthened release cycles. Many elements had no stable identifiers, so selectors based on visible text broke whenever copy or layout changed.",
      "Before writing code I needed to know which scenarios were worth automating, what the app needed to become testable, and what device infrastructure that implied.",
    ],
    approach: [
      {
        heading: "Audit first, automate second",
        body: "I reviewed every critical-path regression scenario and scored each for business risk, automation feasibility and infrastructure needs (offline mode, camera, push notifications). That produced a roadmap the team could commit to instead of a wish list.",
      },
      {
        heading: "Prove it on a real device first",
        body: "I built the Appium and WebdriverIO proof of concept that set the direction for mobile automation. I got it passing on a physical Android device for login, including the SMS code step, and data entry for four field types. Then I wrote the conventions down, so the remaining test cases could be converted using one reference test as the model.",
      },
      {
        heading: "A test ID convention developers actually adopt",
        body: "Testability is a shared engineering responsibility, so I contributed to the app code directly. I proposed a small naming convention and a helper so every platform resolves the same ID the same way, and added testIDs to key screens myself. In the shared React Native component library, I gave every table cell type and column header a unique, required testID, so both apps can find table content without relying on visible text.",
        code: {
          lang: "ts",
          file: "support/selectors.ts",
          source: `// Convention: <screen>.<element>[.<qualifier>]  e.g. "form.submit", "list.item.3"
// React Native: <Pressable testID="form.submit" accessibilityLabel="Submit form" />
// testID stays a test hook; accessibilityLabel stays human-readable for screen readers.

export function byId(id: string): string {
  // React Native 0.64+ maps testID to the Android resource-id and the iOS
  // accessibility identifier. Exact match, so no regex and nothing to escape.
  return driver.isAndroid
    ? \`android=new UiSelector().resourceId("\${id}")\`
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
        heading: "Make results trustworthy",
        body: "Every build now uploads to BrowserStack automatically, named after its release, and the suite writes JSON results for reporting. I fixed authentication-related false failures and made Android app restarts reliable. On the second app I wrote over 55% of the suite's spec files, covering form field data entry, navigation, photos, settings, and sync between the mobile and web apps.",
      },
      {
        heading: "Link every test to the case it covers",
        body: "I mapped each spec to the test cases it covers and updated their automation status in the test management tool, so coverage reports reflect what actually runs and the roadmap is planned from accurate numbers.",
      },
      {
        heading: "One config, two execution targets",
        body: "The same specs run locally on an Android emulator or iOS simulator for fast feedback, and on BrowserStack real devices in CI (Bitrise). Two environment variables pick the target and platform, rather than duplicated configs.",
        code: {
          lang: "ts",
          file: "wdio.conf.ts",
          source: `const target = process.env.TARGET ?? "local"; // "local" | "browserstack"
const ios = process.env.PLATFORM === "ios";   // default: android

const local = ios
  ? { platformName: "iOS", "appium:automationName": "XCUITest",
      "appium:deviceName": "iPhone 15", "appium:app": "./apps/App.app" } // simulator build
  : { platformName: "Android", "appium:automationName": "UiAutomator2",
      "appium:app": "./apps/app.apk" };

const browserstack = {
  platformName: ios ? "iOS" : "Android",
  "appium:automationName": ios ? "XCUITest" : "UiAutomator2",
  "appium:app": process.env.BS_APP_URL, // uploaded build: .ipa or .apk
  "bstack:options": {
    deviceName: ios ? "iPhone 15" : "Google Pixel 8",
    buildName: process.env.BUILD_ID,
  },
};

export const config: WebdriverIO.Config = {
  runner: "local",
  specs: ["./tests/**/*.spec.ts"],
  capabilities: [target === "browserstack" ? browserstack : local],
  services: target === "browserstack" ? ["browserstack"] : ["appium"],
  framework: "mocha",
  reporters: ["spec"],
};`,
        },
      },
    ],
    outcome: [
      "A prioritised automation roadmap based on real scenario data instead of guesswork.",
      "Smoke automation coverage reported accurately, traced to the specs that actually run.",
      "Reusable screen objects, and testIDs built into the shared component library so new screens are testable by default.",
      "Specs that run unchanged on local emulators and simulators and on real devices in CI, plus automation standards and PR reviews that kept the framework maintainable as more engineers contributed.",
    ],
    lessons: [
      "Investing in testability early reduces the long-term cost of automation. Get the IDs in first.",
      "Offline and flaky-network behaviour is where field apps break. Test it on purpose.",
    ],
  },
  {
    slug: "faster-regression-with-test-isolation",
    title: "Reducing regression execution time by over 66%",
    summary:
      "How making tests independent of each other unlocked parallel execution and cut web regression time by more than two thirds while coverage kept growing.",
    stack: ["Playwright", "TypeScript", "GitHub Actions", "API seeding"],
    results: [
      { value: ">66%", label: "reduction in regression execution time" },
      { value: "2.5×", label: "automated regression coverage over the same period" },
      { value: "Parallel", label: "isolated test execution" },
    ],
    problem: [
      "A full web regression run was too slow to give quick feedback on a change. Simply adding workers made things worse: tests shared accounts and records, so running them in parallel produced random failures.",
      "The bottleneck was shared test data, not machine capacity.",
    ],
    approach: [
      {
        heading: "Measure before optimising",
        body: "I ranked specs by duration and failure rate from CI reports. A small number of long serial flows and UI-driven setup steps accounted for most of the runtime.",
      },
      {
        heading: "Worker-scoped accounts, test-scoped data",
        body: "Each Playwright worker gets its own account, created through the API and signed in once. Its session is saved per worker, so no two workers ever share a login. That isolates workers from each other, but not tests on the same worker, so every test still creates its own records with unique names (the seededProject fixture in case study 01) and cleans them up. The request context is disposed of when the worker finishes, and names include a UUID so they stay unique across concurrent CI machines.",
        code: {
          lang: "ts",
          file: "fixtures/worker-account.ts",
          source: `import { test as base, request } from "@playwright/test";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { ApiClient, type Account } from "../api/client";

type WorkerFixtures = { account: Account; workerStorageState: string };

export const test = base.extend<{}, WorkerFixtures>({
  // Every test in this worker starts signed in as this worker's own account.
  storageState: ({ workerStorageState }, use) => use(workerStorageState),

  account: [
    async ({}, use, workerInfo) => {
      const context = await request.newContext({ baseURL: workerInfo.project.use.baseURL });
      const api = new ApiClient(context);
      const account = await api.createAccount(\`e2e-w\${workerInfo.parallelIndex}-\${randomUUID()}\`);
      try {
        await use(account);
      } finally {
        await api.deleteAccount(account.id);
        await context.dispose();
      }
    },
    { scope: "worker" },
  ],

  workerStorageState: [
    async ({ account }, use, workerInfo) => {
      const file = path.join(workerInfo.project.outputDir, \`.auth/worker-\${workerInfo.parallelIndex}.json\`);
      const context = await request.newContext({ baseURL: workerInfo.project.use.baseURL });
      try {
        await new ApiClient(context).signIn(account); // sets the session cookie
        await context.storageState({ path: file });
      } finally {
        await context.dispose();
      }
      await use(file);
    },
    { scope: "worker" },
  ],
});`,
        },
      },
      {
        heading: "Sign in once per worker, not once per test",
        body: "Signing in through the API once per worker replaces a UI login in every test. The config stays small: no shared storage state file and no setup project, because each worker builds its own session. In CI each shard writes a blob report for merging later.",
        code: {
          lang: "ts",
          file: "playwright.config.ts",
          source: `import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  fullyParallel: true,
  workers: process.env.CI ? 4 : undefined,
  retries: process.env.CI ? 1 : 0,
  // Shards write blob reports; the merge job turns them into one HTML report.
  reporter: process.env.CI ? [["blob"], ["github"]] : [["html"]],
  use: { baseURL: process.env.BASE_URL, trace: "on-first-retry" },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
});`,
        },
      },
      {
        heading: "Shard in CI",
        body: "With isolation in place, the suite splits across CI machines with a matrix. Each shard uploads its blob report, and a final job merges them into one HTML report, even when a shard fails.",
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
        with:
          name: blob-\${{ matrix.shard }}
          path: blob-report
          retention-days: 1

  merge-reports:
    if: always()
    needs: e2e
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: 22, cache: npm }
      - run: npm ci
      - uses: actions/download-artifact@v4
        with: { path: all-blob-reports, pattern: blob-*, merge-multiple: true }
      - run: npx playwright merge-reports --reporter html ./all-blob-reports
      - uses: actions/upload-artifact@v4
        with: { name: html-report, path: playwright-report }`,
        },
      },
      {
        heading: "Treat flakiness as a defect",
        body: "Retries are capped at one and every retried test gets tracked. Replacing fixed waits with web-first assertions and reusable wait utilities reduced flakiness significantly.",
      },
    ],
    outcome: [
      "Regression execution time fell by more than 66%.",
      "Coverage kept growing (2.5× over the same period) without runtime creeping back up, because new tests inherit isolation by default.",
      "Parallel failures now point to the product or a specific test, not to two tests fighting over the same data.",
    ],
    lessons: [
      "Parallelism is a data-design problem before it's an infrastructure problem.",
      "Engineers only act on a suite they trust, so reliability and speed matter as much as coverage.",
    ],
  },
  {
    slug: "ai-test-case-generation",
    title: "Building an AI test case agent with human approval",
    summary:
      "An event-driven agent that drafts test cases when a change reaches UAT, checks what's already covered, and waits for a person to approve them before anything reaches the regression suite.",
    stack: ["Claude managed agents", "Agent Skills", "MCP", "Jira", "Qase", "Slack", "Zapier"],
    results: [
      { value: "100%", label: "human approval required before a case goes live" },
      { value: "1 → 4", label: "products covered after a one-product pilot" },
      { value: "1 week", label: "from first version to all products" },
    ],
    problem: [
      "Manual test authoring can become a bottleneck in fast-moving engineering teams. When time is short it's the step that slips, regression suites fall behind the product, and when a bug escapes there's no case to point to.",
      "Getting an LLM to write test cases is easy. Getting test cases a team will trust is harder: duplicates, vague steps and cases that test nothing visible all erode confidence in the suite.",
    ],
    approach: [
      {
        heading: "Replace a manual step with a reviewed agent",
        body: "At Sitemate I designed, built and deployed an agent workflow that drafts test cases as changes reach UAT, connecting issue tracking, specs and designs, and test management through MCP and workflow automation. The agent drafts; the product's QA owner reviews and decides.",
        code: {
          lang: "text",
          file: "workflow (conceptual)",
          source: `Software change reaches UAT
  -> triage: new cases | update existing cases | run existing regression only | nothing
  -> coverage analysis: what is already covered? (duplicate detection)
  -> context retrieval: requirements, specs, designs
  -> generate cases as structured, reviewable DRAFTS
  -> human review: approve, request changes, or reject
  -> approved cases join the maintained test library`,
        },
      },
      {
        heading: "Pilot, then widen",
        body: "I piloted the agent on one mobile app, then widened it to all four products within a week. It's designed to be idempotent: it checks existing coverage before acting, so a repeat run doesn't create duplicate cases. I also extended an existing interactive test-generation skill into an agent-compatible one with structured output, user-observable scope and stronger duplicate detection.",
      },
      {
        heading: "The open-source version",
        body: "The steps below come from my public generate-test-cases skill. It follows the same design, using a synthetic ticket and none of Sitemate's data or prompts.",
      },
      {
        heading: "Decide whether there's anything to test",
        body: "The skill reads the ticket, acceptance criteria and linked specs and designs, through MCP or from pasted text, then triages the change. New behaviour needs new cases. Changed behaviour needs existing cases updated. A refactor or dependency bump writes no cases, but it can still break things, so the skill names the existing regression areas to run instead of reporting \"nothing to test\".",
      },
      {
        heading: "Check coverage before writing anything",
        body: "Before drafting, it searches the existing library by ticket key and feature area. It writes only what's missing, proposes updates to cases that are now out of date, and suggests deprecating cases the new feature replaces. That way the library can shrink as well as grow.",
        code: {
          lang: "md",
          file: "generate-test-cases/SKILL.md (condensed)",
          source: `## Steps
1. Read the ticket, its acceptance criteria and any linked spec or design.
2. Triage: new cases | update existing | run existing regression only | nothing.
   A refactor or dependency bump writes no cases but names the regression to run.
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
        body: "Everything is saved as a draft in the test management tool, or as Markdown or CSV if no tool is connected. A person approves, edits or rejects each case. In agent mode the same skill returns structured output for an event-driven workflow with human approval.",
      },
    ],
    outcome: [
      "Test cases now keep pace with work reaching UAT across four products, without anyone opening a form.",
      "Fewer duplicate cases, because the coverage check runs before any drafting.",
      "A clear line of responsibility: the agent drafts and a person approves what goes into the suite.",
      "The same human-in-the-loop design carried into a regression management agent that builds iOS and Android regression runs in Qase from Slack requests and flags unmatched cases as coverage gaps.",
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
      "Can we trust an AI to set bug severity? The evaluation method behind a severity-grading skill deployed for every product team's triage agents, plus an independent evaluation on public bug reports that you can run yourself.",
    stack: ["Claude", "Agent Skills", "LLM evaluation", "Braintrust", "Node.js"],
    results: [
      { value: "53% → 91%", label: "agreement after rewording the severity definitions" },
      { value: "~75%", label: "agreement with human grades in production" },
      { value: "67% · 93%", label: "exact · within one level on the public holdout" },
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
        heading: "Evaluate it like any other system",
        body: "At Sitemate I built graded datasets with frozen blind holdouts that were never tuned on, and iterated on the skill against them. One finding mattered more than any prompt change: rewording the severity definitions with examples raised agreement from 53% to 91%. The final version matched human grades about 75% of the time on a human-checked set, and I accepted all of its suggestions across two fresh batches. Eval fixtures were checked for personal data before merging.",
      },
      {
        heading: "A public version you can run",
        body: "The production data can't be shared, so I rebuilt the method as an independent project on public bug reports. The rest of this case study describes that version. The grader is Claude, called through the Claude Code CLI; the published run is from 24 November 2026. That run didn't pin a model version, which is the first thing I'd change for reproducibility.",
      },
      {
        heading: "Use realistic data, graded the way a triager would see it",
        body: "I used 30 closed bug reports from Saleor, an open-source commerce platform with payments, carts and stock. The grader sees only the title and the original description, not the discussion that followed, because that's all a triager has when a bug is first filed. The repo stores only a link, a one-line summary and the label; the report text is fetched at run time.",
      },
      {
        heading: "Protect the holdout",
        body: "Half the reports (15 of 30) are a frozen holdout. Its hash is checked on every run, it runs only with a --final flag, and every look at it is logged. Tuning scores always look better, so only the holdout counts. The hash proves the data hasn't changed; it can't stop someone tuning against the holdout after seeing its results. The log makes every look visible, and the right response to a holdout miss is label review or a fresh holdout, not a prompt change.",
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
        body: "Each run reports exact matches, within-one-level matches, a confusion matrix, and every miss with the grader's one-line reason. Reading the misses turned out to be the most useful part. Direction matters too: grading a Major bug as Medium costs more than the reverse, so within one level is a diagnostic, not a pass mark. On the holdout, three of the five misses were over-grades and two were under-grades, one of them a Major graded as Medium.",
      },
    ],
    outcome: [
      "The skill was deployed as a platform skill, so every product team's triage and fix agents apply one severity standard.",
      "In the public version, prompt v1 scored 80% exact and 93% within one level on tuning, and 67% exact and 93% within one level on the holdout.",
      "Several holdout misses were cases where the grader's reading was arguably better than my label. Those go to label review, not prompt changes.",
      "The tuning misses exposed two gaps in the rubric itself: crashes in one optional configuration with a working alternative, and breakage limited to one third-party integration.",
      "The public labels are my own draft grades and haven't been reviewed by a second person yet. That review is the next step.",
    ],
    lessons: [
      "An eval shows ambiguity in your own standard before it shows weakness in the model, so fix the definition first.",
      "Spend review time on the cases where the grader and the label disagree, rather than regrading everything.",
    ],
  },
  {
    slug: "measuring-escaped-defects",
    title: "Measuring escaped defects so quality can be managed",
    summary:
      "Turning \"is quality getting better?\" into a measure the business could act on, and finding the broken feedback loop between escaped bugs and new test coverage.",
    stack: ["Jira analytics", "Python", "Metric design", "Qase"],
    results: [
      { value: "4-tier", label: "escape measure: who found the bug × was it live" },
      { value: "Per 100 PRs", label: "Critical and Major escapes as the headline guardrail" },
      { value: "All products", label: "bugs analysed with one method" },
    ],
    problem: [
      "As QA Manager I was asked whether quality was getting better. A common answer comes from a single field recording who found each bug, but that field can't tell you whether the bug had already reached production.",
      "Without a trustworthy measure, the team couldn't tell which practices were working or where to invest.",
    ],
    approach: [
      {
        heading: "Combine two facts, not one",
        body: "I designed a four-tier escape measure that combines who found a bug with whether it was live in production, then applied it to bugs across every product. It also shows how escapes vary by severity, which matters more than the overall rate.",
      },
      {
        heading: "Compare teams to find what works",
        body: "The same measure applied to every team shows where practices are working. I used the strongest results as a model for other teams to learn from, rather than as a ranking.",
      },
      {
        heading: "Find the broken loop",
        body: "Every escaped bug should end with a decision about new test coverage. Checking whether that step actually happens, and making it a required part of closing a bug, became my top recommendation.",
      },
      {
        heading: "Pick a guardrail the business already understands",
        body: "I proposed Critical and Major escapes per 100 merged pull requests as the headline guardrail, using the same denominator as the company's main delivery metric so the two can be read together. Alongside it, I agreed a QA KPI set with my manager and reported quarterly actuals with the method shown for every number.",
      },
      {
        heading: "Fix the data at the source",
        body: "Measures are only as good as the fields behind them. I ran severity and discovery-attribution audits that fixed how bugs were classified when they were filed, and audited each product's test suites into \"automatable now\", \"needs setup\" and \"not automatable\" to plan automation in milestones.",
      },
    ],
    outcome: [
      "A baseline the business can track over time, with the method written down so anyone can reproduce it.",
      "A clear top recommendation: every escaped bug gets an explicit decision about new coverage.",
      "An automation roadmap broken into milestones each product team can plan around.",
    ],
    lessons: [
      "Check what the data actually records before trusting a metric built on it.",
      "Choose a denominator the business already uses, so quality is read alongside delivery rather than against it.",
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}

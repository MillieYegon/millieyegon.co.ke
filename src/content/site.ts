// All site copy lives here so it can be edited without touching components.
// Keep claims consistent with the CV. Never add employer code or confidential detail.

export const profile = {
  name: "Millicent (Yegon) Chepkirui",
  shortName: "Millicent (Yegon) Chepkirui",
  title: "Senior QA Engineer",
  positioning: "Championing Quality and User Experience",
  tagline: "Test Automation & AI-Driven Quality Engineering",
  location: "Nairobi, Kenya · working remotely across time zones",
  summary:
    "I have over seven years of experience across fintech, hardware and SaaS. I build web and mobile automation frameworks, improve release confidence, and use AI in testing workflows.",
  email: "millicentchepkirui11@gmail.com",
  linkedin: "https://www.linkedin.com/in/millicent-yegon",
  github: "https://github.com/MillieYegon",
  portfolioRepo: "https://github.com/MillieYegon/qa-portfolio",
  // Put a general-purpose CV at public/cv.pdf
  cvPath: "/cv.pdf",
};

export const headlineStats = [
  { value: "60 → <20", unit: "min", label: "Web regression runtime" },
  { value: "2.5×", unit: "", label: "Web automation coverage" },
  { value: "7 → 20", unit: "", label: "Post-deploy smoke scenarios" },
  { value: "479", unit: "", label: "Mobile regression scenarios audited" },
];

export const journey = [
  {
    role: "QA Manager",
    org: "Sitemate Technologies",
    where: "Remote · Sydney",
    period: "Jul 2026 – Nov 2026",
    points: [
      "Led a distributed QA team while staying hands-on with automation, code reviews and the hardest defect investigations.",
      "Owned QA and automation strategy across web and mobile: KPIs, roadmaps, release standards and defect-escape metrics.",
      "Introduced structured release sign-off criteria and caught critical data-loss defects before a major release shipped.",
      "Built and deployed an AI-powered test authoring workflow connecting Jira, Qase, Claude and Slack, with coverage deduplication and human review before acceptance.",
      "Built a regression management agent that creates iOS and Android regression runs in Qase from Slack requests and reports unmatched cases as coverage gaps, validated against runs of 413 and 430 cases.",
    ],
  },
  {
    role: "QA Engineer",
    org: "Sitemate Technologies",
    where: "Remote · Sydney",
    period: "Sep 2022 – Jul 2026",
    points: [
      "Designed and built Playwright + TypeScript frameworks from scratch for web and API testing.",
      "Expanded web coverage 2.5× while cutting regression from over 60 minutes to under 20.",
      "Found stored XSS, IDOR, authentication bypass and API data exposure issues through API and permissions testing.",
      "Owned UAT, release regression and post-deployment smoke verification.",
    ],
  },
  {
    role: "Product Test Engineer",
    org: "M-KOPA",
    where: "Nairobi",
    period: "Jan 2019 – Feb 2022",
    points: [
      "Tested payment-driven credit loading, device locking and PAYG cut-off behaviour across financed smartphones and solar systems.",
      "Led product validation across EVT, DVT and PVT; built manufacturing test plans and inline test tools.",
      "Supported the MK600B from design validation through mass production in China.",
    ],
  },
  {
    role: "Electrical Engineer & internships",
    org: "Umeme Services · KenGen · Safaricom · EAPC",
    where: "Kenya",
    period: "2015 – 2019",
    points: [
      "Site supervision, licensing and contractor oversight, plus internships in power generation, telecoms and manufacturing. BSc Electrical & Telecommunication Engineering, Multimedia University of Kenya (2018).",
    ],
  },
];

export const expertise = [
  {
    area: "Web automation",
    items: ["Playwright", "TypeScript", "Page objects", "Typed fixtures", "Parallel execution", "Visual & a11y checks"],
  },
  {
    area: "Mobile automation",
    items: ["Appium", "WebdriverIO", "React Native", "BrowserStack", "Bitrise", "Test ID conventions"],
  },
  {
    area: "API & security",
    items: ["REST", "Postman", "AuthN / AuthZ", "Permissions matrices", "IDOR & XSS", "Data integrity"],
  },
  {
    area: "CI/CD & observability",
    items: ["GitHub Actions", "Docker", "Qase", "Slack reporting", "Datadog", "Bugsnag", "HyperDX"],
  },
  {
    area: "AI-driven testing",
    items: ["Claude Code skills", "MCP", "Test case generation", "Test impact analysis", "LLM evaluation"],
  },
  {
    area: "Quality leadership",
    items: ["Risk-based strategy", "Release sign-off", "QA KPIs", "Mentoring", "Code review", "ISTQB"],
  },
];

export const projects = [
  {
    name: "Playwright framework",
    blurb: "Page objects, API-seeded data, worker-isolated parallel runs and CI reporting, plus a skill that turns test cases into specs.",
    href: "https://github.com/MillieYegon/qa-portfolio/tree/main/playwright-framework",
    tags: ["Playwright", "TypeScript", "GitHub Actions"],
  },
  {
    name: "Appium + WebdriverIO framework",
    blurb: "An open-source React Native app driven from the same specs on a local emulator and BrowserStack.",
    href: "https://github.com/MillieYegon/qa-portfolio/tree/main/appium-framework",
    tags: ["Appium", "WebdriverIO", "BrowserStack"],
  },
  {
    name: "AI test case generator",
    blurb: "A Claude Code skill that turns a ticket into reviewed, deduplicated test cases. Agents draft, humans approve.",
    href: "https://github.com/MillieYegon/qa-portfolio/tree/main/ai-test-case-generator",
    tags: ["Claude Code", "Agent Skills", "Qase"],
  },
  {
    name: "Bug severity eval",
    blurb: "A severity rubric, 30 labelled public bug reports, an LLM grading harness and a frozen holdout set.",
    href: "https://github.com/MillieYegon/qa-portfolio/tree/main/severity-eval",
    tags: ["LLM evaluation", "Python"],
  },
  {
    name: "Mobile automation guide",
    blurb: "How I build stable Appium and WebdriverIO suites for React Native apps, from test IDs to CI.",
    href: "https://github.com/MillieYegon/qa-portfolio/tree/main/mobile-automation-guide",
    tags: ["Guide", "React Native"],
  },
  {
    name: "This website",
    blurb: "Next.js + TypeScript, with its own public Playwright suite that runs on every push.",
    href: "https://github.com/MillieYegon/millieyegon.co.ke",
    tags: ["Next.js", "Playwright", "Vercel"],
  },
];

// Paste the exact LinkedIn recommendation text. Entries with an empty quote are not rendered,
// so nothing invented ever ships.
export const recommendations: { quote: string; name: string; role: string }[] = [
  { quote: "", name: "Hartley", role: "" },
  { quote: "", name: "Cameron", role: "" },
];

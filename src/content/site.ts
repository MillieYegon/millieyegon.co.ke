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
  { value: ">66%", unit: "", label: "Faster regression runs" },
  { value: "+76%", unit: "", label: "Automated regression cases" },
  { value: "+186%", unit: "", label: "Post-deploy smoke tests" },
  { value: "57%", unit: "", label: "Mobile smoke plan automated" },
];

export const journey = [
  {
    role: "QA Manager",
    org: "Sitemate Technologies",
    where: "Remote · Sydney",
    period: "Jul 2026 – Nov 2026",
    points: [
      "Stayed hands-on with automation, code reviews and the hardest defect investigations while owning release quality across four products: UAT, regression, smoke tests and release sign-off.",
      "Built and deployed an AI test authoring workflow connecting Jira, Qase, Claude and Slack, with coverage deduplication and human review before acceptance.",
      "Built an AI impact-analysis skill from the full test case library and the code module map that answers \"what does this change affect?\", and a UAT skill that grades testing notes with evidence, then explores to try to break the change.",
      "Built a regression management agent that creates iOS and Android regression runs from Slack requests and reports unmatched cases as coverage gaps.",
      "Introduced structured release sign-off criteria that stopped high-severity defects reaching production.",
      "Led and coached a team of three QA engineers, including AI-assisted ways of working, and set the hiring bar for QA roles.",
    ],
  },
  {
    role: "QA Engineer",
    org: "Sitemate Technologies",
    where: "Remote · Sydney",
    period: "Sep 2022 – Jul 2026",
    points: [
      "Designed and built Playwright + TypeScript frameworks from scratch for web and API testing.",
      "Grew automated regression coverage by 76% while making regression runs more than 66% faster.",
      "Led security-focused API and permissions testing: authorisation, IDOR, XSS and data exposure.",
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
    items: ["Appium", "WebdriverIO", "React Native", "BrowserStack", "Bitrise", "Testability in app code"],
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
    items: ["Claude Code", "Agent Skills", "MCP", "AI agents", "Context engineering", "LLM evaluation", "Braintrust"],
  },
  {
    area: "Quality leadership",
    items: ["Risk-based strategy", "Release sign-off", "QA KPIs", "Mentoring", "Code review", "ISTQB"],
  },
];

// Projects in development. "built" lists only what exists in the code today; "vision" is the plan.
// No links until they're confirmed, and no metrics until there's real data behind them.
export const independentProjects: {
  name: string;
  subtitle: string;
  status: string;
  summary: string;
  built: string[];
  vision: string;
  focus: string[];
}[] = [
  {
    name: "Moek Farm",
    subtitle: "Digital dairy farm management",
    status: "In active development",
    summary:
      "A progressive web app to digitise the operations of my family’s dairy farm in Kenya. It’s also where I practise product development and quality engineering on a real product I own end to end.",
    built: [
      "Cow profiles with photos, and records for milk production, health, breeding and calving",
      "Health follow-ups, upcoming calvings and conception-rate tracking",
      "Farm finance: income and expenses, including feed costs, cost per litre, and production-versus-sales reconciliation",
      "Tasks with push-notification reminders",
      "Owner and worker roles enforced with row-level security in the database",
      "Unit tests, Playwright end-to-end tests in CI, and error monitoring",
    ],
    vision:
      "One place for livestock records, milk production, breeding, animal health, feeding, expenses and farm performance.",
    focus: ["Product development", "PWA", "Data management", "Operational analytics", "Quality engineering"],
  },
  {
    name: "Moek Intelligence",
    subtitle: "AI for agricultural decision-making",
    status: "Early-stage, nothing released yet",
    summary:
      "Exploring how AI agents and the Model Context Protocol (MCP) can make agricultural knowledge and data more accessible, contextual and actionable for African farmers.",
    built: [],
    vision:
      "Connect farm operational data with agricultural research, local weather, animal health information and evidence-based farming practices to support better decisions. Moek Farm will be the first real-world environment for testing it.",
    focus: ["AI agents", "MCP", "Context engineering", "Data integration", "AI evaluation"],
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
    tags: ["LLM evaluation", "Node.js"],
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

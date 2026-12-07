// All site copy lives here so it can be edited without touching components.
// Keep claims consistent with the CV. Never add employer code or confidential detail.

export const profile = {
  name: "Millicent (Yegon) Chepkirui",
  shortName: "Millicent (Yegon) Chepkirui",
  title: "Senior QA Engineer & QA Lead",
  positioning: "I build the tools that make software easier to test and safer to release",
  tagline: "Test Automation & AI-Driven Quality Engineering",
  location: "Kenya · Open to remote opportunities",
  summary:
    "Over seven years of quality engineering experience across fintech, connected devices and SaaS. I build automation frameworks, develop AI-powered engineering tools and lead QA teams.",
  email: "millicentchepkirui11@gmail.com",
  linkedin: "https://www.linkedin.com/in/millicent-yegon",
  github: "https://github.com/MillieYegon",
  portfolioRepo: "https://github.com/MillieYegon/qa-portfolio",
  // Put a general-purpose CV at public/cv.pdf
  cvPath: "/cv.pdf",
};

export const headlineStats = [
  { value: "66%+", unit: "", label: "Regression runtime reduction" },
  { value: "2.5×", unit: "", label: "Regression coverage growth" },
  { value: "+186%", unit: "", label: "Smoke test coverage growth" },
  { value: "3", unit: "", label: "QA engineers led" },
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
      "Introduced structured release sign-off criteria to reduce the risk of high-severity defects reaching production.",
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
      "Grew automated regression coverage 2.5× while making regression runs more than 66% faster.",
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
    subtitle: "Farm management software for my family’s dairy farm",
    status: "Live in production · actively developed",
    summary:
      "A progressive web app I’m building for my family’s dairy farm in Kenya. The people working on the farm use it every day to keep their records. It’s where I practise product development and quality engineering on software I design, build and test end to end.",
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
      "Connect farm operational data with agricultural research, local weather, animal health information and evidence-based farming practices to support better decisions. The Moek Farm app, already in production, will be the first real-world environment for testing it.",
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

// Exact LinkedIn recommendation text (November 2026), paragraphs separated by blank lines.
// Never edit the wording. Entries with an empty quote are not rendered.
export const recommendations: { quote: string; name: string; role: string }[] = [
  {
    name: "Cameron Bourke",
    role: "Engineering Manager, Sitemate · managed Millicent directly",
    quote: "I managed Millie as QA Manager at Sitemate, and she's one of the most capable professionals I've worked with.\n\nWhen our QA lead left mid-year, Millie stepped into the role with no backfill and made it her own. In her first week she replaced top-down daily priorities with a handover routine the team ran themselves, gave every tester clear ownership of a product, and spread automation work across the team so everyone could grow. She kept a player-coach mentality, still jumping into regressions when releases were under pressure, while coaching her team and handling difficult conversations with real care.\n\nI almost never had to chase her. I could hand her a problem and know it would be closed out, as she showed when she owned QA's response to a production incident and changed how we test so it couldn't happen again.\n\nMillie's team was instrumental in getting Storm, Sitemate's AI agent, into customers' hands. She led them through testing the launch of a whole new product category at the company, and they caught critical data-loss issues before it shipped.\n\nShe's just as quick to put AI to work herself, and to bring her team with her. She built an agent that scans Jira across four products and drafts missing test cases for product owners to approve. She ran Claude agents overnight to write automated tests in batches of 100, and built a bug-severity classifier that our internal agent now uses.\n\nUnder her leadership, mobile releases went from monthly to fortnightly, our web test automation suite grew 2.5x while its run time dropped from over an hour to under 20 minutes, and she set AI goals for every person on her team.\n\nAny team looking for a QA leader who raises the bar on quality and brings people along on AI would be lucky to have her.",
  },
  {
    name: "Hartley Pike",
    role: "CEO, Sitemate · senior to Millicent",
    quote: "Millie was part of our QA team at Sitemate for four years, and I valued her reliability, ownership and care for the quality of our products. She took ownership of Dashpivot Web testing and helped improve how the team approached regression testing, including reusable test templates.\n\nShe was proactive about finding issues and following them through with product and engineering, rather than treating QA as a final box to tick. More recently, she also helped move our testing towards AI-assisted automation while keeping a practical focus on release priorities.\n\nMillie is someone you can count on, and I'd recommend her to a team looking for a thoughtful QA professional who takes pride in doing the job well.",
  },
];

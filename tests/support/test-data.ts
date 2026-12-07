// Expected content comes from the same source the site renders, so tests never drift from the copy.
import { caseStudies } from "../../src/content/case-studies";
import { headlineStats, independentProjects, profile, recommendations } from "../../src/content/site";

export { caseStudies, headlineStats, independentProjects, profile, recommendations };

export const HOME_SECTION_HEADINGS = [
  "From hardware labs to quality engineering",
  "Selected case studies",
  "Career journey",
  "Independent Projects & Open Source",
  "Technical expertise",
  "What colleagues say",
  "Let’s connect",
] as const;

export const CASE_STUDY_SECTION_HEADINGS = ["The problem", "What I did", "Outcome", "Lessons learned"] as const;

export const ROUTES = {
  home: "/",
  caseStudy: (slug: string) => `/case-studies/${slug}`,
  missingCaseStudy: "/case-studies/does-not-exist",
  // Renamed case study; the old URL must keep working for anyone who saved it.
  legacyRegressionCaseStudy: "/case-studies/regression-60-to-20-minutes",
  regressionCaseStudy: "/case-studies/faster-regression-with-test-isolation",
  cv: profile.cvPath,
  sitemap: "/sitemap.xml",
  robots: "/robots.txt",
} as const;

export const ALL_PAGES = [ROUTES.home, ...caseStudies.map((c) => ROUTES.caseStudy(c.slug))];

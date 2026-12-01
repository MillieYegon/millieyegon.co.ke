import type { MetadataRoute } from "next";
import { caseStudies } from "@/content/case-studies";

const base = "https://millieyegon.co.ke";

export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: base }, ...caseStudies.map((c) => ({ url: `${base}/case-studies/${c.slug}` }))];
}

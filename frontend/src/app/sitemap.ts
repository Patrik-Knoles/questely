import type { MetadataRoute } from "next";
import { getAllCaseStudies } from "@/lib/api";
import { SITE_URL } from "@/lib/seo";

const PAGES = [
  "", "/services", "/services/software-development", "/services/business-operations",
  "/services/branding", "/work", "/pricing", "/about", "/faq",
];

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const studies = await getAllCaseStudies(); // [] if the API is down
  return [
    ...PAGES.map((p) => ({ url: `${SITE_URL}${p}`, priority: p === "" ? 1 : 0.8 })),
    ...studies.map((s) => ({ url: `${SITE_URL}/work/${s.slug}`, priority: 0.6 })),
  ];
}

import type { CaseStudy, Market, PaginatedCaseStudies, PaginatedTestimonials, Testimonial } from "./types";

// Server-side only — Next.js Server Components run on the Node process, so
// this must be an absolute URL reachable from that process, not the browser.
// In production both processes live on the same Hostinger VPS (see
// ARCHITECTURE.md), so this stays a direct localhost call to Django,
// independent of the public Nginx routing.
const API_BASE_URL = process.env.API_BASE_URL ?? "http://127.0.0.1:8000";

async function safeFetch<T>(path: string, fallback: T): Promise<T> {
  try {
    const res = await fetch(`${API_BASE_URL}${path}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return fallback;
    return (await res.json()) as T;
  } catch {
    // Backend unreachable (e.g. local frontend-only dev) — degrade to empty
    // rather than crashing the page. This is a marketing site; a missing
    // case study is not worth a 500.
    return fallback;
  }
}

export async function getCaseStudies(market: Market): Promise<CaseStudy[]> {
  const data = await safeFetch<PaginatedCaseStudies>(
    `/api/case-studies/?market=${market}`,
    { count: 0, next: null, previous: null, results: [] }
  );
  return data.results;
}

export async function getCaseStudyBySlug(slug: string): Promise<CaseStudy | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/case-studies/${slug}/`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return (await res.json()) as CaseStudy;
  } catch {
    return null;
  }
}

export async function getAllCaseStudies(): Promise<CaseStudy[]> {
  const [local, intl] = await Promise.all([getCaseStudies("local"), getCaseStudies("international")]);
  return [...local, ...intl];
}

export async function getTestimonials(market: Market): Promise<Testimonial[]> {
  const data = await safeFetch<PaginatedTestimonials>(
    `/api/testimonials/?market=${market}`,
    { count: 0, next: null, previous: null, results: [] }
  );
  return data.results;
}

export type Market = "local" | "international";
export type CaseStudyCategory = "software" | "operations" | "branding";

export interface CaseStudy {
  id: number;
  market: Market;
  category: CaseStudyCategory;
  title: string;
  slug: string;
  tag: string;
  client_name: string;
  stack: string;
  timeline: string;
  description: string;
  quote: string;
  order: number;
  published_at: string | null;
}

export interface Testimonial {
  id: number;
  market: Market;
  client_name: string;
  company: string;
  quote: string;
  order: number;
  published_at: string | null;
}

interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export type PaginatedCaseStudies = Paginated<CaseStudy>;
export type PaginatedTestimonials = Paginated<Testimonial>;

// Sarkari job posts published by the daily jobs pipeline.
// Each entry must come from an official notification (source_url) — never invent vacancies.
import published from './published.json';

export interface JobPost {
  slug: string;
  title: string;
  organisation: string;
  category: string; // SSC | Banking | Railway | UPSC | Defence | State PSC | Teaching | PSU | Other
  total_posts?: string;
  qualification: string;
  age_limit?: string;
  salary?: string;
  application_fee?: string;
  important_dates: { label: string; date: string }[];
  eligibility: string[];
  selection_process: string[];
  how_to_apply: string[];
  apply_url: string;
  source_url: string;
  meta_description: string;
  body_markdown?: string;
  image?: string;
  image_alt?: string;
  faqs?: { q: string; a: string }[];
  valid_through?: string;
  published_at: string;
  updated_at: string;
}

export const jobs: JobPost[] = (published as JobPost[]).slice().sort(
  (a, b) => +new Date(b.published_at) - +new Date(a.published_at),
);

export function getJob(slug: string): JobPost | undefined {
  return jobs.find((j) => j.slug === slug);
}

// Guides published by the growth engine (growth/publish.mjs) after editor approval.
// published.json is generated — do not edit it by hand; edit the draft and re-publish instead.
import published from './published.json';

export interface GuideSource {
  url: string;
  publisher: string;
  title: string;
  published_at: string | null;
  retrieved_at: string;
}

export interface Guide {
  slug: string;
  title: string;
  meta_description: string;
  summary_answer: string;
  kind: string;
  primary_keyword: string;
  as_of: string;
  sources: GuideSource[];
  body_markdown: string;
  image?: string;
  image_alt?: string;
  og_title?: string;
  language?: string;
  faqs?: { q: string; a: string }[];
  related?: { label: string; href: string }[];
  reviewed_by: string | null;
  approved_at: string;
  published_at: string;
  updated_at: string;
}

export const guides: Guide[] = published as Guide[];

export function getGuide(slug: string): Guide | undefined {
  return guides.find((g) => g.slug === slug);
}

import posts from './posts.json';

export interface RatePost {
  slug: string; title: string; meta_description: string; summary_answer: string;
  primary_keyword: string; as_of: string; body_markdown: string;
  faqs: { q: string; a: string }[]; related: { label: string; href: string }[];
  sources: { publisher: string; url: string; title?: string }[];
  image: string; image_alt: string; published_at: string; updated_at: string;
}
export const ratePosts: RatePost[] = posts as RatePost[];
export const getRatePost = (slug: string) => ratePosts.find((p) => p.slug === slug);

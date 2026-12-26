import articles from './learn/articles.json';

export interface LearnArticle {
  slug: string; title: string; meta_description: string; summary_answer: string;
  primary_keyword: string; category: string; as_of: string; body_markdown: string;
  faqs: { q: string; a: string }[]; related: { label: string; href: string }[];
  sources: { publisher: string; url: string; title?: string }[];
  image: string; image_alt: string; published_at: string; updated_at: string;
}
export const learnArticles: LearnArticle[] = articles as LearnArticle[];
export const getLearnArticle = (slug: string) => learnArticles.find((a) => a.slug === slug);

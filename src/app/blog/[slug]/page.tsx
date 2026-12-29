import React from 'react';
import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import BlogPostClient from '../../blog-post/BlogPostClient';

import { loadAllBlogData } from '@/data/lazyBlogData';

// Astro blogs are hardcoded in BlogPostClient, let's include their slugs too
import { astroBlog1 } from '@/data/astroBlogs/astroBlog1';
import { astroBlog2 } from '@/data/astroBlogs/astroBlog2';
import { astroBlog3 } from '@/data/astroBlogs/astroBlog3';
import { astroBlog4 } from '@/data/astroBlogs/astroBlog4';
import { astroBlog5 } from '@/data/astroBlogs/astroBlog5';
import { astroBlog6 } from '@/data/astroBlogs/astroBlog6';

const allAstroBlogs = [
  astroBlog1, astroBlog2, astroBlog3, astroBlog4, astroBlog5, astroBlog6
];

// DEPLOY FIX 2026-12-29: legacy /blog articles are noindex and were removed
// from the sitemap on 2026-12-27. Generating ~833 static pages here cost
// ~4,165 files (5 per page) and pushed Cloudflare Pages over its 20,000-file
// deployment limit, blocking ALL deploys. Static generation is disabled:
// these legacy URLs now return the site 404 instead of a static page.
// Quality sections (guides/jobs/schemes/rates/calculators/learn) unaffected.
export const dynamicParams = false;

export async function generateStaticParams() {
  // output:'export' forbids an empty array, so generate exactly one slug;
  // it matches no post, so the page renders notFound() (the site 404).
  return [{ slug: 'legacy-archive' }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const resolvedParams = await params;
  const posts = await loadAllBlogData();
  let post = posts.find((p: any) => p && p.slug === resolvedParams.slug);
  
  if (!post) {
    post = allAstroBlogs.find(b => b.slug === resolvedParams.slug);
  }
  
  if (!post) {
    return { title: 'Post Not Found | MoneyCal Blog' };
  }

  const title = String(post.title || 'Finance Blog').replace(/\s*\|\s*MoneyCal(\.in)?\s*$/i, '');
  const description = post.excerpt || post.title || 'Read the latest finance blogs on MoneyCal.';
  const url = `https://moneycal.in/blog/${resolvedParams.slug}/`;
  const imageUrl = post.coverImage || post.featuredImage || 'https://moneycal.in/images/og-default.jpg';

  return {
    title,
    description,
    robots: { index: false, follow: true },

    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: 'MoneyCal Blog',
      locale: 'en_IN',
      type: 'article',
      images: [{ url: imageUrl, width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    }
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const resolvedParams = await params;
  const posts = await loadAllBlogData();
  let post = posts.find((p: any) => p && p.slug === resolvedParams.slug);
  
  if (!post) {
    post = allAstroBlogs.find(b => b.slug === resolvedParams.slug);
  }
  
  if (!post) {
    notFound();
  }

  // Render the article on the server so the HTML holds the text; only three related cards go with it.
  const related = posts
    .filter((p: any) => p && p.slug && p.slug !== post.slug && p.title)
    .slice(0, 3)
    .map((p: any) => ({ slug: p.slug, title: p.title, excerpt: p.excerpt ?? '', coverImage: p.coverImage ?? '', date: p.date ?? '' }));
  // The client never shows author bios; many stored bios carry credentials we can't verify, so they stay out of the page.
  const { authorBio: _bio, authorTitle: _title, authorImage: _img, ...publicPost } = post as any;
  return <BlogPostClient initialPost={publicPost} related={related} />;
}

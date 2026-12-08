import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BlogPostClient';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: "404 - Blog Post Not Found",
  description: "The blog post you're looking for doesn't exist or may have been moved.",
  alternates: {
    canonical: 'https://moneycal.in/blog-post/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

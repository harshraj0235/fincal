import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SEOBlogPostClient';

export const metadata: Metadata = {
  title: 'SEOBlog Post',
  description: "Explore SEOBlog Post on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/seoblog-post/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

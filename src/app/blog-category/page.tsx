import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BlogCategoryClient';

export const metadata: Metadata = {
  title: 'Blog Category',
  description: "Explore Blog Category on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/blog-category/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

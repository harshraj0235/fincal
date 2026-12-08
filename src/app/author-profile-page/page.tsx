import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AuthorProfilePageClient';

export const metadata: Metadata = {
  title: 'Author Profile Page',
  description: "Explore Author Profile Page on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/author-profile-page/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

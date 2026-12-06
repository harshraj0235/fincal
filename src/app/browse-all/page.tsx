import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BrowseAllClient';

export const metadata: Metadata = {
  title: "Browse All Pages",
  description: "This hub lists internal links across the site to reduce orphan pages and help discovery.",
  alternates: {
    canonical: 'https://moneycal.in/browse-all/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

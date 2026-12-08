import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CryptoArticlePostClient';

export const metadata: Metadata = {
  title: 'Crypto Article Post',
  description: "Explore Crypto Article Post on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/crypto-article-post/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

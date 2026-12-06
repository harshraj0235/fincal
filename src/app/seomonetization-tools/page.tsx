import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SEOMonetizationToolsClient';

export const metadata: Metadata = {
  title: "Festival SEO & Monetization Tools",
  description: "Grow your festival website traffic and revenue! Find keywords, track trends, optimize content, analyze competition, and maximize earnings with 70+…",
  alternates: {
    canonical: 'https://moneycal.in/seomonetization-tools/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

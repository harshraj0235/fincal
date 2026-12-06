import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AstroFinanceClient';

export const metadata: Metadata = {
  title: "Astro-Finance Insights Hub",
  description: "Discover how astrology and finance intersect to help you make smarter money decisions. Explore personalized financial horoscopes, zodiac-based investment…",
  alternates: {
    canonical: 'https://moneycal.in/astro-finance/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

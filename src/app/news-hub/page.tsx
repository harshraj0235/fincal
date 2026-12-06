import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NewsHubClient';

export const metadata: Metadata = {
  title: "Calculators, Blogs & Finance News",
  description: "Search across 200+ calculators, expert finance blogs, government schemes, and real-time market news — all in one place.",
  alternates: {
    canonical: 'https://moneycal.in/news-hub/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

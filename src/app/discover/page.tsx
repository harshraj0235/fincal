import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DiscoverClient';

export const metadata: Metadata = {
    robots: { index: false, follow: true },
  title: "Discover Finance",
  description: "Top trending stories, in-depth IPO reviews, and expert financial insights.",
  alternates: {
    canonical: 'https://moneycal.in/discover/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

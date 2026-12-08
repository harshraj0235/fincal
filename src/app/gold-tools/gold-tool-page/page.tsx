import React from 'react';
import { Metadata } from 'next';
import GoldToolPage from './GoldToolPage';

export const metadata: Metadata = {
  // Internal template route (the real pages import its component); keep it out of the index.
  robots: { index: false, follow: true },
  title: 'Gold Tool Page',
  description: 'Use our free Gold Tool Page to calculate and plan your finances accurately.',
  alternates: {
    canonical: 'https://moneycal.in/gold-tools/gold-tool-page/'
  }
};

export default function Page() {
  return <GoldToolPage />;
}

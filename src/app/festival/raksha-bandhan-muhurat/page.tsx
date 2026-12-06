import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RakshaBandhanMuhuratClient';

export const metadata: Metadata = {
  title: "Raksha Bandhan 2026 Muhurat Finder",
  description: "Find exact Shubh Muhurat for tying Rakhi in Delhi! Get Abhijit muhurat, avoid Bhadra & Rahu Kaal timings for perfect brother-sister celebration.",
  alternates: {
    canonical: 'https://moneycal.in/festival/raksha-bandhan-muhurat/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

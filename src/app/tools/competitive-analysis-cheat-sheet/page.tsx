import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CompetitiveAnalysisCheatSheetClient';

export const metadata: Metadata = {
  title: 'Competitive Analysis Cheat Sheet',
  description: "Explore Competitive Analysis Cheat Sheet on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/competitive-analysis-cheat-sheet/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

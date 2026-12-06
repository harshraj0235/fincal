import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundStarRatingsExplorerClient';

export const metadata: Metadata = {
  title: "Mutual Fund Star Ratings Explorer",
  description: "Explore and compare mutual funds by star ratings, performance metrics, and risk levels. Find the best-rated funds for your investment portfolio with…",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/mutual-fund-star-ratings-explorer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

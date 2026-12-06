import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundPortfolioRebalancerClient';

export const metadata: Metadata = {
  title: "Mutual Fund Portfolio Rebalancer",
  description: "Rebalance your mutual fund portfolio to maintain optimal asset allocation and maximize returns.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/mutual-fund-portfolio-rebalancer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

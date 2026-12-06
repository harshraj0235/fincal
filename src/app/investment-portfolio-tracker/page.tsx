import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InvestmentPortfolioTrackerClient';

export const metadata: Metadata = {
  title: "Investment Portfolio Tracker",
  description: "Track your investment portfolio performance, calculate returns, and monitor your financial growth across stocks, mutual funds, ETFs, and more.",
  alternates: {
    canonical: 'https://moneycal.in/investment-portfolio-tracker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

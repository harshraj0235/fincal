import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './TraderTurnoverEstimatorITRClient';

export const metadata: Metadata = {
  title: "Trader Turnover Estimator for ITR",
  description: "Calculate your trading turnover and determine your tax filing requirements",
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/trader-turnover-estimator-itr/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

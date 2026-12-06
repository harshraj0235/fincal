import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SIPMissedPaymentLossEstimatorClient';

export const metadata: Metadata = {
  title: "SIP Missed Payment Loss Estimator",
  description: "Calculate the impact of missing SIP payments on your investment goals and understand the long-term consequences of skipped investments.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/sipmissed-payment-loss-estimator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTPenaltyInterestCalculatorClient';

export const metadata: Metadata = {
  title: "GST Penalty & Interest Calculator",
  description: "Estimate interest for delay and late fees. Always verify current rates on the GST portal.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-penalty-interest-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

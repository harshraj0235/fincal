import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SIPReturnDeviationChartClient';

export const metadata: Metadata = {
  title: "SIP Return Deviation Chart",
  description: "Analyze SIP performance variations and track return deviations over time. Visualize how market volatility affects your systematic investment plan returns.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/sipreturn-deviation-chart/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

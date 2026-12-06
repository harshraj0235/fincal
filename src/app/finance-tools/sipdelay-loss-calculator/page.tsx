import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SIPDelayLossCalculatorClient';

export const metadata: Metadata = {
  title: "SIP Delay Loss Calculator",
  description: "Calculate the opportunity cost of delaying your SIP investments and understand the real impact of postponing your investment decisions",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/sipdelay-loss-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SIPStepUpPlannerClient';

export const metadata: Metadata = {
  title: "SIP Step-up Planner",
  description: "Step-up SIP generates significantly higher returns compared to regular SIP due to increased investment amounts over time",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/sipstep-up-planner/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

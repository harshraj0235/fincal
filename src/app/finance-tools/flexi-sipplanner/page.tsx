import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FlexiSIPPlannerClient';

export const metadata: Metadata = {
  title: 'Flexi SIPPlanner',
  description: "Explore Flexi SIPPlanner on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/finance-tools/flexi-sipplanner/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

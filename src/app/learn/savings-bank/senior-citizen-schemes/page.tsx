import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SeniorCitizenSchemesClient';

export const metadata: Metadata = {
  title: 'Senior Citizen Schemes',
  description: "Explore Senior Citizen Schemes on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/savings-bank/senior-citizen-schemes/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

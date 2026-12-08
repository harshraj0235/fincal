import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BillingCycleClient';

export const metadata: Metadata = {
  title: 'Credit Cards: Billing Cycle',
  description: "Credit Cards: Billing Cycle — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-cards/billing-cycle/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

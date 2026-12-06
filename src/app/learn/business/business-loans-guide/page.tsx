import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BusinessLoansGuideClient';

export const metadata: Metadata = {
  title: "Business Loans Guide",
  description: "MUDRA (Micro Units Development & Refinance Agency) = Govt scheme for small businesses. 3 categories: Shishu (up to ₹50K), Kishore (₹50K-₹5L), Tarun…",
  alternates: {
    canonical: 'https://moneycal.in/learn/business/business-loans-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

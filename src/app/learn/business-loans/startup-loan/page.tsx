import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StartupLoanClient';

export const metadata: Metadata = {
  title: "Startup Business Loan India | स्टार्टअप लोन गाइड",
  description: "Complete funding guide for startups - Angel investors, venture capital, government schemes, bank loans",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/startup-loan/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

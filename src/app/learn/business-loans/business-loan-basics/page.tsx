import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BusinessLoanBasicsClient';

export const metadata: Metadata = {
  title: "Business Loan Basics India | बिजनेस लोन की पूरी जानकारी",
  description: "Complete guide: Types, eligibility, interest rates, MSME loans, working capital - Grow your business!",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/business-loan-basics/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

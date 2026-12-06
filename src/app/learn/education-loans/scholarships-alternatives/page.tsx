import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ScholarshipsAlternativesClient';

export const metadata: Metadata = {
  title: "Scholarships & Education Loan Alternatives | स्कॉलरशिप और विकल्प",
  description: "Reduce loan burden by ₹5-50 lakh! Merit, need-based, government scholarships",
  alternates: {
    canonical: 'https://moneycal.in/learn/education-loans/scholarships-alternatives/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

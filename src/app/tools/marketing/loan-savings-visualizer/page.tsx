import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LoanSavingsVisualizerClient';

export const metadata: Metadata = {
  title: "Save Lakhs in Loan Interest",
  description: "By simply adding ₹5,000 to your monthly EMI of a ₹50 Lakh loan at 8.5% for 20 years.",
  alternates: {
    canonical: 'https://moneycal.in/tools/marketing/loan-savings-visualizer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

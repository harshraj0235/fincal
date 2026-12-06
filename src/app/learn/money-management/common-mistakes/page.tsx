import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CommonMistakesClient';

export const metadata: Metadata = {
  title: "Top 15 Financial Mistakes to Avoid",
  description: "Learn from others' expensive mistakes. Each mistake has real cost (in ₹). Avoid them → save lakhs!",
  alternates: {
    canonical: 'https://moneycal.in/learn/money-management/common-mistakes/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

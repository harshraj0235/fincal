import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './InterestRatesClient';

export const metadata: Metadata = {
  title: "Education Loan Interest Rates | एजुकेशन लोन ब्याज दरें",
  description: "Congratulations! You have completed all 10 lessons on education loans.",
  alternates: {
    canonical: 'https://moneycal.in/learn/education-loans/interest-rates/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

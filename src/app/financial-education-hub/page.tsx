import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './FinancialEducationHubClient';

export const metadata: Metadata = {
  title: "Financial Education Hub",
  description: "Master your finances with our comprehensive educational resources. From basic money management to advanced investment strategies, we provide everything…",
  alternates: {
    canonical: 'https://moneycal.in/financial-education-hub/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

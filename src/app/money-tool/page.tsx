import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MoneyToolClient';

export const metadata: Metadata = {
  title: "Financial Tools & Calculators",
  description: "Free financial calculators and tools to help you make informed decisions. From EMI calculations to investment tracking, we've got you covered.",
  alternates: {
    canonical: 'https://moneycal.in/money-tool/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

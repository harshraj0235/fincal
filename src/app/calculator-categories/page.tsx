import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CalculatorCategoriesClient';

export const metadata: Metadata = {
  title: 'Calculator Categories',
  description: "Explore Calculator Categories on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/calculator-categories/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

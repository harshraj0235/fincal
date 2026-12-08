import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CategoryCalculatorsClient';

export const metadata: Metadata = {
  title: 'Category Calculators',
  description: "Explore Category Calculators on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/category-calculators/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

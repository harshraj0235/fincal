import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DiscountProfitCalculatorClient';

export const metadata: Metadata = {
  title: 'Discount Profit Calculator',
  description: "Explore Discount Profit Calculator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/discount-profit-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AstroFinanceGemstoneCalculatorClient';

export const metadata: Metadata = {
  title: "Gemstone Calculator for Financial Success",
  description: "Discover the perfect gemstone to enhance your financial prosperity based on your zodiac sign",
  alternates: {
    canonical: 'https://moneycal.in/astro-finance-gemstone-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

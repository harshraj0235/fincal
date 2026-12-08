import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './WhatIsMoneyClient';

export const metadata: Metadata = {
  title: 'What Is Money',
  description: "Explore What Is Money on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/money-management/what-is-money/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

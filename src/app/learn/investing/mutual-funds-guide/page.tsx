import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MutualFundsGuideClient';

export const metadata: Metadata = {
  title: "Mutual Funds Complete Guide",
  description: "Mutual Fund is a pool of money collected from many investors (like you!) and managed by a professional fund manager who invests in stocks, bonds, and…",
  alternates: {
    canonical: 'https://moneycal.in/learn/investing/mutual-funds-guide/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

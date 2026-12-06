import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './CommoditiesTradingClient';

export const metadata: Metadata = {
  title: "Commodities Trading",
  description: "Commodity trading = Buying/selling raw materials (gold, silver, oil, agricultural products) on exchanges.",
  alternates: {
    canonical: 'https://moneycal.in/learn/advanced/commodities-trading/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

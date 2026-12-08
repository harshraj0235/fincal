import React from 'react';
import { Metadata } from 'next';
import MetalRateGuide from '@/components/market/MetalRateGuide';

export const metadata: Metadata = {
  title: 'Silver Rate Today in India: How It Is Set and Your Final Bill',
  description: "How India's daily silver rate is set, where to check the official benchmark, and a calculator for the final bill with making charges and 3% GST.",
  alternates: { canonical: 'https://moneycal.in/silver-rate/' }
};

export default function Page() {
  return <MetalRateGuide metal="silver" />;
}

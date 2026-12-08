import React from 'react';
import { Metadata } from 'next';
import MetalRateGuide from '@/components/market/MetalRateGuide';

export const metadata: Metadata = {
  title: 'Gold Rate Today in India: How It Is Set and Your Final Jewellery Bill',
  description: "How India's daily gold rate is set, where to check the official benchmark, and a calculator for the final jewellery bill with making charges and 3% GST.",
  alternates: { canonical: 'https://moneycal.in/gold-rate/' }
};

export default function Page() {
  return <MetalRateGuide metal="gold" />;
}

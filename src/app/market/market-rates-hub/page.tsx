import React from 'react';
import { Metadata } from 'next';
import MetalRateGuide from '@/components/market/MetalRateGuide';

// Duplicate of /gold-rate/: same content, canonical points there.
export const metadata: Metadata = {
  title: 'Gold Rate Today in India: How It Is Set and Your Final Jewellery Bill',
  description: "How India's daily gold rate is set, where to check the official benchmark, and a calculator for the final jewellery bill.",
  alternates: { canonical: 'https://moneycal.in/gold-rate/' }
};

export default function Page() {
  return <MetalRateGuide metal="gold" />;
}

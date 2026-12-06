import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PFvsNPSTaxGrowthComparisonClient';

export const metadata: Metadata = {
  title: "PF vs NPS Tax & Growth Comparison",
  description: "Compare EPF and NPS to find the best retirement planning option for your financial goals",
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/pfvs-npstax-growth-comparison/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

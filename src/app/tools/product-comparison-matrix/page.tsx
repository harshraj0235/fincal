import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ProductComparisonMatrixClient';

export const metadata: Metadata = {
  title: 'Product Comparison Matrix',
  description: "Explore Product Comparison Matrix on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/product-comparison-matrix/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

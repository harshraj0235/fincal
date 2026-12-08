import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PromoDesignerClient';

export const metadata: Metadata = {
  title: 'Promo Designer',
  description: "Explore Promo Designer on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/promo-designer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

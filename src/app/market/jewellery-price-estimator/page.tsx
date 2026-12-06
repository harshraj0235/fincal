import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './JewelleryPriceEstimatorClient';

export const metadata: Metadata = {
  title: "Jewellery Price Estimator",
  description: "Stop getting overcharged at the jewelry store. Use our transparent calculator to find the exact price breakdown including making charges and GST.",
  alternates: {
    canonical: 'https://moneycal.in/market/jewellery-price-estimator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

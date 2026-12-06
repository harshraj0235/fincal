import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DerivativesTradingClient';

export const metadata: Metadata = {
  title: "Derivatives Trading",
  description: "Derivatives are extremely risky. Only trade if you have ₹10L+ capital, 2+ years equity experience, and can afford 100% loss!",
  alternates: {
    canonical: 'https://moneycal.in/learn/advanced/derivatives-trading/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

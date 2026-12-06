import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EMICalculatorClient';

export const metadata: Metadata = {
  title: "Business Loan EMI Calculator | बिजनेस लोन EMI कैलकुलेटर",
  description: "Calculate monthly EMI for your business loan | अपना बिजनेस EMI कैलकुलेट करें",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/emicalculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

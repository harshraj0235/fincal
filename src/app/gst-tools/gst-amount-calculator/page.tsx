import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTAmountCalculatorPageClient';

export const metadata: Metadata = {
  title: "GST Amount Calculator India 2026 - Calculate GST, CGST, SGST, IGST with Discount Support",
  description: "Calculate GST amount, CGST, SGST, and IGST with precision. Support for discounts, intra-state and inter-state transactions, and all GST slabs in India.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-amount-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

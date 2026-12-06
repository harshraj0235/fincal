import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ReverseGSTCalculatorPageClient';

export const metadata: Metadata = {
  title: "Reverse GST Calculator India - Calculate Base Amount from GST Inclusive Price",
  description: "Calculate base amount from GST inclusive price. Separate GST components and find the original price before tax.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/reverse-gst-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

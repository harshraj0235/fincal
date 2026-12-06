import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './GSTLiabilityCalculatorPageClient';

export const metadata: Metadata = {
  title: "GST Liability Calculator",
  description: "Calculate net GST liability after ITC adjustment. Input tax credit utilization, TDS/TCS adjustments, and cash payment requirements.",
  alternates: {
    canonical: 'https://moneycal.in/gst-tools/gst-liability-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import ClientComponent from './LumpsumCalculatorClient';

export const metadata: Metadata = {
  title: "Lumpsum Investment Calculator",
  description: "Calculate the potential returns from your lumpsum investment with detailed analysis of maturity value, gains, and inflation-adjusted returns.",
  alternates: {
    canonical: 'https://moneycal.in/tools/lumpsum-calculator/'
  }
};

export default function Page() {
  return (
    <>
      <ClientComponent />
      <section className="max-w-5xl mx-auto px-4 pb-12">
        <h2 className="text-2xl font-semibold mb-2">Worked examples</h2>
        <p><Link href="/mutual-funds/" className="text-blue-700 underline">Lump sum and SIP growth tables from ₹1 lakh to ₹25 lakh</Link></p>
      </section>
    </>
  );
}

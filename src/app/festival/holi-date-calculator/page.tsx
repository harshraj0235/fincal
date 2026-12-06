import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HoliDateCalculatorClient';

export const metadata: Metadata = {
  title: "Holi 2026 Date Calculator",
  description: "Find exact Holika Dahan time, Dhulandi date & Purnima timing for Delhi! Accurate astronomical calculations for perfect Holi celebration planning.",
  alternates: {
    canonical: 'https://moneycal.in/festival/holi-date-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

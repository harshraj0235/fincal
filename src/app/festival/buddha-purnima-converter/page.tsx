import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BuddhaPurnimaConverterClient';

export const metadata: Metadata = {
  title: "Buddha Purnima 2026",
  description: "Find exact Buddha Purnima (Vesak) date & time in Delhi. Convert across Gregorian, Hindu lunar, and regional Indian calendars.",
  alternates: {
    canonical: 'https://moneycal.in/festival/buddha-purnima-converter/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

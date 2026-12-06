import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AstroFinanceDailyHoroscopeClient';

export const metadata: Metadata = {
  title: "Daily Financial Horoscope",
  description: "Today is excellent for taking financial risks and starting new investments.",
  alternates: {
    canonical: 'https://moneycal.in/astro-finance-daily-horoscope/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

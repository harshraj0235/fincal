import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AstroFinanceHoroscopeClient';

export const metadata: Metadata = {
  title: "Astro Finance Horoscope",
  description: "Discover how celestial influences can guide your financial decisions. Get personalized investment insights based on your zodiac sign and astrological…",
  alternates: {
    canonical: 'https://moneycal.in/astro-finance-horoscope/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SolarLunarConverterClient';

export const metadata: Metadata = {
  title: 'Solar Lunar Converter',
  description: "Explore Solar Lunar Converter on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/festival/solar-lunar-converter/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

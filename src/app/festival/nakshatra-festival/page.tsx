import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NakshatraFestivalClient';

export const metadata: Metadata = {
  title: "⭐ Nakshatra Festival Calculator",
  description: "Discover Your Birth Star (Nakshatra) for Any Festival Date | 27 Vedic Lunar Mansions",
  alternates: {
    canonical: 'https://moneycal.in/festival/nakshatra-festival/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

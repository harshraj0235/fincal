import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './LohriSunriseSunsetClient';

export const metadata: Metadata = {
  title: "Lohri 2026 Sunrise & Sunset Calculator",
  description: "The optimal time to light the bonfire is right at sunset (17:56). The sky becomes fully dark by 18:20, creating perfect ambiance!",
  alternates: {
    canonical: 'https://moneycal.in/festival/lohri-sunrise-sunset/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

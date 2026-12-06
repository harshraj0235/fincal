import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MakarSankrantiTithiClient';

export const metadata: Metadata = {
  title: "Makar Sankranti 2026",
  description: "Get precise Makar Sankranti tithi time for Delhi when Sun enters Capricorn (270°). Find Punya Kaal, sunrise, sunset & regional celebration details.",
  alternates: {
    canonical: 'https://moneycal.in/festival/makar-sankranti-tithi/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

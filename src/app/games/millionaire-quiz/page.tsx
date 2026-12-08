import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MillionaireQuizClient';

export const metadata: Metadata = {
  title: 'Millionaire Quiz',
  description: "Explore Millionaire Quiz on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/games/millionaire-quiz/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

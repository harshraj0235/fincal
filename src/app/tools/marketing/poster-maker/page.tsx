import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './PosterMakerClient';

export const metadata: Metadata = {
  title: 'Poster Maker',
  description: "Explore Poster Maker on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/marketing/poster-maker/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

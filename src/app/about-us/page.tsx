import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AboutUsClient';

export const metadata: Metadata = {
  title: 'About Us',
  description: "Explore About Us on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/about-us/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

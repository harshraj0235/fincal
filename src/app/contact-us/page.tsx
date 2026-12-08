import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ContactUsClient';

export const metadata: Metadata = {
  title: 'Contact Us',
  description: "Explore Contact Us on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/contact-us/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './QRCodeGeneratorClient';

export const metadata: Metadata = {
  title: 'QRCode Generator',
  description: "Explore QRCode Generator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/qrcode-generator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

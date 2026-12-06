import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './AkshayaTritiyaMuhuratClient';

export const metadata: Metadata = {
  title: "Akshaya Tritiya Muhurat Finder",
  description: "Check auspicious timing for Akshaya Tritiya purchases and investments.",
  alternates: {
    canonical: 'https://moneycal.in/festival/akshaya-tritiya-muhurat/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

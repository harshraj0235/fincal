import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './NotFound404Client';

export const metadata: Metadata = {
  title: 'Not Found404',
  description: "Explore Not Found404 on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/not-found404/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

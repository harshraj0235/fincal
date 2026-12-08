import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './MoneyBlogClient';

export const metadata: Metadata = {
  title: 'Money Blog',
  description: "Explore Money Blog on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/money-blog/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

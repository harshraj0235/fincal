import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ToolsPracticalApplicationClient';

export const metadata: Metadata = {
  title: 'Tools Practical Application',
  description: "Explore Tools Practical Application on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools-practical-application/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

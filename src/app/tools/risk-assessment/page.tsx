import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './RiskAssessmentClient';

export const metadata: Metadata = {
  title: "Investment Risk Assessment",
  description: "Discover your risk tolerance and get personalized investment recommendations based on your financial profile and goals.",
  alternates: {
    canonical: 'https://moneycal.in/tools/risk-assessment/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

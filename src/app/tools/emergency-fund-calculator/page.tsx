import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './EmergencyFundCalculatorClient';

export const metadata: Metadata = {
  title: "Emergency Fund Calculator",
  description: "Build your financial safety net with our comprehensive emergency fund calculator. Get personalized recommendations and create a plan for financial…",
  alternates: {
    canonical: 'https://moneycal.in/tools/emergency-fund-calculator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

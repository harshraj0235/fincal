import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ScenarioAnalysisSimulatorClient';

export const metadata: Metadata = {
  title: 'Scenario Analysis Simulator',
  description: "Explore Scenario Analysis Simulator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/corporate/scenario-analysis-simulator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

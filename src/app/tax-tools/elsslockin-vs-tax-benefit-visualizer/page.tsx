import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ELSSLockinVsTaxBenefitVisualizerClient';

export const metadata: Metadata = {
  title: "ELSS Lock-in vs Tax Benefit Visualizer",
  description: "Compare ELSS 3-year lock-in period with tax benefits to make informed investment decisions",
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/elsslockin-vs-tax-benefit-visualizer/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

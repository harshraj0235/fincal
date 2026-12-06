import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './ITRFormTypeHelperClient';

export const metadata: Metadata = {
  title: "ITR Form Type Helper",
  description: "Choose the right ITR form based on your income sources and circumstances",
  alternates: {
    canonical: 'https://moneycal.in/tax-tools/itrform-type-helper/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

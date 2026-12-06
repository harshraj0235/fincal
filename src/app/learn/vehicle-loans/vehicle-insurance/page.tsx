import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './VehicleInsuranceClient';

export const metadata: Metadata = {
  title: "Vehicle Insurance with Car Loan | वाहन बीमा गाइड",
  description: "Complete guide: Comprehensive vs Third Party, insurance requirements, best policies 2025",
  alternates: {
    canonical: 'https://moneycal.in/learn/vehicle-loans/vehicle-insurance/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

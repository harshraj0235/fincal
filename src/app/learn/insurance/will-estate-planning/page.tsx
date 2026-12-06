import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './WillEstatePlanningClient';

export const metadata: Metadata = {
  title: "Will & Estate Planning",
  description: "When you die, your family receives ALL assets (property, FDs, stocks, gold) without paying any inheritance tax.India abolished estate duty in 1985.",
  alternates: {
    canonical: 'https://moneycal.in/learn/insurance/will-estate-planning/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BuildFromScratchClient';

export const metadata: Metadata = {
  title: 'Credit Score: Build From Scratch',
  description: "Credit Score: Build From Scratch — a plain-English MoneyCal Learn guide with worked examples for India.",
  alternates: {
    canonical: 'https://moneycal.in/learn/credit-score/build-from-scratch/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SimpleFeedbackFormGeneratorClient';

export const metadata: Metadata = {
  title: 'Simple Feedback Form Generator',
  description: "Explore Simple Feedback Form Generator on MoneyCal: free financial tools and guides for India.",
  alternates: {
    canonical: 'https://moneycal.in/tools/simple-feedback-form-generator/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

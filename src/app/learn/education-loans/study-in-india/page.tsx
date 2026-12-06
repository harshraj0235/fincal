import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './StudyInIndiaClient';

export const metadata: Metadata = {
  title: "Education Loan for Study in India | भारत में पढ़ाई के लिए लोन",
  description: "IIT, NIT, AIIMS, IIM, Top Engineering & Medical colleges - Complete loan guide",
  alternates: {
    canonical: 'https://moneycal.in/learn/education-loans/study-in-india/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

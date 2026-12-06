import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './DocumentsRequiredClient';

export const metadata: Metadata = {
  title: "Business Loan Documents Required व्यापारिक ऋण के लिए आवश्यक दस्तावेज",
  description: "Complete checklist of all documents required for business loan application. Ensure you have all mandatory papers ready to speed up your loan approval…",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/documents-required/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

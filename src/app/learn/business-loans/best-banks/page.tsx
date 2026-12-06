import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './BestBanksClient';

export const metadata: Metadata = {
  title: "Best Banks for Business Loans व्यापारिक ऋण के लिए सर्वश्रेष्ठ बैंक",
  description: "Compare top banks and NBFCs offering business loans in India. Find the best interest rates, lowest processing fees, and most suitable features for your…",
  alternates: {
    canonical: 'https://moneycal.in/learn/business-loans/best-banks/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

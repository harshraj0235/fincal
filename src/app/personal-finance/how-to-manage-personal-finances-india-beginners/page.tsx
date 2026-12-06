import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './HowToManagePersonalFinancesIndiaBeginnersClient';

export const metadata: Metadata = {
  title: "How to Manage Personal Finances in India for Beginners",
  description: "A comprehensive guide to taking control of your financial future in India",
  alternates: {
    canonical: 'https://moneycal.in/personal-finance/how-to-manage-personal-finances-india-beginners/'
  }
};

export default function Page() {
  return <ClientComponent />;
}

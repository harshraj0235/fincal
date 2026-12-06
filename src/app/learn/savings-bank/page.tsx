import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { BookOpen, ChevronRight, ArrowLeft } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Savings Bank - Learn Finance | MoneyCal India',
  description: 'Learn everything about savings bank with MoneyCal. Free comprehensive guides, calculators, and expert tips for Indian investors.',
  alternates: {
    canonical: 'https://moneycal.in/learn/savings-bank/'
  }
};

const lessons = [
          { slug: 'bank-charges', name: 'Bank Charges' },
          { slug: 'fixed-deposits-guide', name: 'Fixed Deposits Guide' },
          { slug: 'high-interest-savings', name: 'High Interest Savings' },
          { slug: 'maximizing-returns', name: 'Maximizing Returns' },
          { slug: 'recurring-deposits', name: 'Recurring Deposits' },
          { slug: 'senior-citizen-schemes', name: 'Senior Citizen Schemes' },
          { slug: 'sweep-in-accounts', name: 'Sweep In Accounts' },
          { slug: 'types-of-savings-accounts', name: 'Types Of Savings Accounts' }
];

export default function Page() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-5xl mx-auto px-4 py-12">
        <Link href="/learn" className="inline-flex items-center text-blue-600 hover:text-blue-700 mb-8 group">
          <ArrowLeft className="w-4 h-4 mr-1 transition-transform group-hover:-translate-x-1" />
          Back to Learn
        </Link>
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl flex items-center justify-center shadow-lg">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">Savings Bank</h1>
          </div>
          <p className="text-gray-600 text-lg mt-2">Comprehensive guides and lessons on savings bank in India.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {lessons.map((lesson) => (
            <Link
              key={lesson.slug}
              href={`/learn/savings-bank/${lesson.slug}`}
              className="group flex items-center justify-between p-5 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all duration-200"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full group-hover:scale-125 transition-transform" />
                <span className="text-gray-800 font-medium group-hover:text-blue-600 transition-colors">{lesson.name}</span>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" />
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

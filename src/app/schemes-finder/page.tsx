import React from 'react';
import { Metadata } from 'next';
import ClientComponent from './SchemesFinderClient';

export const metadata: Metadata = {
  title: 'Mere Liye Sarkari Yojana Kaunsi Hai? Schemes Finder | MoneyCal',
  description: 'Umar, kaam, aay aur parivaar ke hisaab se apne liye sahi sarkari yojana dhundho — PM-Kisan, Ayushman Bharat, Sukanya Samriddhi, Atal Pension aur aur bhi, official apply link ke saath.',
  alternates: { canonical: 'https://moneycal.in/schemes-finder/' },
  keywords: 'sarkari yojana finder, mere liye yojana, government scheme eligibility check, PM Kisan Ayushman Sukanya',
};

export default function Page() {
  return (
    <main className="bg-slate-50">
      <section className="bg-gradient-to-br from-slate-950 via-blue-950 to-blue-800 text-white">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:py-12">
          <p className="text-xs font-black uppercase tracking-widest text-sky-300">MoneyCal · Schemes Finder</p>
          <p className="mt-2 max-w-3xl text-2xl font-black leading-tight sm:text-3xl">2 minute me pata karo — aapke liye kaunsi sarkari yojana hai</p>
          <p className="mt-3 max-w-3xl leading-relaxed text-blue-100">Bas kuch sawalon ke jawab do, hum aapki profile se match hone wali yojanaen official apply link ke saath dikhayenge. Login nahi, fees nahi.</p>
        </div>
      </section>
      <ClientComponent />
    </main>
  );
}

import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  PM_KISAN_ANNUAL_AMOUNT,
  PM_KISAN_CHECKED_AS_OF_HI,
  PM_KISAN_EKYC,
  PM_KISAN_INSTALMENT_AMOUNT,
  PM_KISAN_INSTALMENTS_PER_YEAR,
  PM_KISAN_LAST_INSTALMENT,
  PM_KISAN_NEXT_INSTALMENT,
  PM_KISAN_OFFICIAL_URL,
  pmKisanInr,
  pmKisanLastInstalmentLine,
  pmKisanNextInstalmentLine,
} from '@/lib/pmKisanInfo';

export const metadata: Metadata = {
  title: 'PM Kisan Status Hub — Kist, eKYC, Farmer ID, Sab Madad Ek Jagah',
  description:
    'PM Kisan Samman Nidhi: status kaise check karein, eKYC kaise karein, Farmer ID kaise banaye, paisa nahi aaya to kya karein, beneficiary list me naam — saare steps Hindi me, official link ke saath, ek hi page par.',
  keywords:
    'PM Kisan status, pm kisan kist kab aayegi, pm kisan eKYC, farmer id kaise banaye, pm kisan beneficiary list, पीएम किसान स्टेटस',
  alternates: { canonical: 'https://moneycal.in/pm-kisan-status/' },
  openGraph: {
    title: 'PM Kisan Status Hub — Kist, eKYC, Farmer ID Ek Jagah',
    description:
      'PM Kisan status check, eKYC, Farmer ID aur paisa na aane ki samasya ka hal — Hindi me step-by-step.',
    url: 'https://moneycal.in/pm-kisan-status/',
    type: 'website',
    locale: 'hi_IN',
    images: [{ url: 'https://moneycal.in/opengraph-image', width: 1200, height: 675, alt: 'MoneyCal' }],
  },
  twitter: { card: 'summary_large_image', images: ['https://moneycal.in/opengraph-image'] },
};

const STEPS = [
  {
    title: '1. Status Check Karein (2 minute)',
    body: 'pmkisan.gov.in kholein → "Know Your Status" par click karein → Registration Number ya mobile number dalein → captcha bharein → mobile par aaya OTP dalein. Aapki har kist ki jaankari (kab bheji, bank me gayi ya ruki) dikh jayegi.',
    link: { href: '/guides/pm-kisan-status-kaise-check-karein-2000-hindi-guide/', label: 'Status check ki poori guide →' },
  },
  {
    title: '2. eKYC Poora Karein — Bina Iske Kist Rukti Hai',
    body: 'eKYC do tareeke se hota hai: (a) pmkisan.gov.in par Aadhaar OTP se, ya (b) najdeeki CSC (Common Service Centre) par biometric se. Agar OTP wala fail ho raha hai to CSC wala tareeka sabse pakka hai.',
    link: { href: '/guides/pm-kisan-ekyc-kaise-karein-25vi-kist-hindi-guide/', label: 'eKYC kaise karein — guide →' },
  },
  {
    title: '3. Farmer ID Banayein',
    body: 'Ab kai rajyon me Farmer ID (Kisan Pehchan Patra) zaroori ho gaya hai. Apne rajya ke agri-stack / farmer registry portal par Aadhaar aur zameen ke kagaz se banta hai. Bina Farmer ID ke aane wali kist ruk sakti hai.',
    link: { href: '/guides/pm-kisan-farmer-id-kaise-banaye-25vi-kist-hindi-guide/', label: 'Farmer ID banane ki guide →' },
  },
  {
    title: '4. Beneficiary List Me Naam Dekhein',
    body: 'pmkisan.gov.in → "Beneficiary List" → rajya, jila, block, gaon chunein → apne gaon ki list me apna naam khojein. Naam nahi hai to registration ya land seeding me gadbad ho sakti hai.',
    link: { href: '/guides/pm-kisan-beneficiary-list-naam-kaise-dekhein-hindi-guide/', label: 'Beneficiary list guide →' },
  },
];

const PROBLEMS = [
  {
    q: 'Kist ka paisa nahi aaya — kya karoon?',
    a: 'Pehle status check karke wajah dekhein. Aam wajahen: eKYC adhura, bank khata Aadhaar se link nahi, land seeding "No" dikhna, ya naam me galti. Har wajah ka hal neeche ki guides me hai.',
    href: '/guides/pm-kisan-25vi-kist-paisa-nahi-aaya-kya-karein-hindi-guide/',
    label: 'Paisa nahi aaya — hal dekhein',
  },
  {
    q: 'Land Seeding me "No" dikh raha hai',
    a: 'Iska matlab zameen ka record PM Kisan se juda nahi hai. Patwari / tehsil me khatauni sudhar aur land seeding karwana padta hai.',
    href: '/guides/pm-kisan-land-seeding-no-dikhe-to-kya-karein-hindi-guide/',
    label: 'Land seeding sudhar guide',
  },
  {
    q: 'Naam galat hai — kaise sudharein?',
    a: 'Naam Aadhaar ke hisaab se hona chahiye. Sudhar ke liye CSC ya jila krishi adhikari ke karyalaya me Aadhaar ke saath aavedan karein.',
    href: '/guides/pm-kisan-naam-galat-hai-kaise-sudharein-hindi-guide/',
    label: 'Naam sudhar guide',
  },
  {
    q: 'Naya registration kaise karein?',
    a: 'pmkisan.gov.in par "New Farmer Registration" se Aadhaar, bank khata aur zameen ke kagaz ke saath online aavedan hota hai. CSC se bhi karwa sakte hain.',
    href: '/guides/pm-kisan-naya-registration-kaise-karein-25vi-kist-hindi-guide/',
    label: 'Naya registration guide',
  },
];

const FAQ = [
  {
    q: 'PM Kisan me saal bhar me kitna paisa milta hai?',
    a: `PM Kisan Samman Nidhi me patra kisan parivaar ko saal me ${pmKisanInr(PM_KISAN_ANNUAL_AMOUNT)} milte hain — ${pmKisanInr(PM_KISAN_INSTALMENT_AMOUNT)} ki ${PM_KISAN_INSTALMENTS_PER_YEAR} kist me, seedha bank khate me (DBT).`,
  },
  {
    q: `${PM_KISAN_NEXT_INSTALMENT.labelHi} kab aayegi?`,
    a: pmKisanNextInstalmentLine(),
  },
  {
    q: `${PM_KISAN_LAST_INSTALMENT.labelHi} aa gayi kya?`,
    a: `${pmKisanLastInstalmentLine()} Agar aapke khate me nahi aayi to status check karke wajah dekhein — aam taur par eKYC, bank-Aadhaar link ya land seeding me rukawat hoti hai.`,
  },
  {
    q: 'eKYC zaroori hai kya?',
    a: 'Haan, eKYC sabhi labharthiyon ke liye anivarya hai — bina eKYC kist ruk sakti hai. pmkisan.gov.in par Aadhaar OTP se, ya CSC par biometric se karwayein.',
  },
  {
    q: 'Status check ke liye kya-kya chahiye?',
    a: 'Registration number ya PM Kisan me diya gaya mobile number, aur usi mobile par OTP. Registration number bhool gaye hain to pmkisan.gov.in par mobile/Aadhaar se khoj sakte hain.',
  },
];

export default function PmKisanStatusPage() {
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };

  return (
    <main className="bg-[#f6f9ff]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />

      {/* ── Header ── */}
      <section className="border-b border-blue-100 bg-white px-4 pb-8 pt-8 sm:pt-12">
        <div className="mx-auto max-w-5xl text-center">
          <p className="text-[11px] font-black uppercase tracking-[0.3em] text-emerald-600">
            Kisan Bhaiyon Ke Liye · Hindi Me · Muft Madad
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl text-3xl font-black leading-tight tracking-tight text-slate-950 sm:text-5xl">
            PM Kisan Status Hub
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-600 sm:text-lg">
            Kist ka status, eKYC, Farmer ID, paisa na aane ki samasya — PM Kisan ki saari madad
            ek hi page par, seedhi Hindi me.
          </p>
          <div className="mx-auto mt-6 grid max-w-2xl grid-cols-3 gap-3 text-center">
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
              <p className="text-2xl font-black text-emerald-700">{pmKisanInr(PM_KISAN_ANNUAL_AMOUNT)}</p>
              <p className="mt-1 text-xs font-bold text-slate-600">Saal bhar kul</p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
              <p className="text-2xl font-black text-emerald-700">{pmKisanInr(PM_KISAN_INSTALMENT_AMOUNT)}</p>
              <p className="mt-1 text-xs font-bold text-slate-600">Har kist</p>
            </div>
            <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
              <p className="text-2xl font-black text-emerald-700">{PM_KISAN_INSTALMENTS_PER_YEAR} Kist</p>
              <p className="mt-1 text-xs font-bold text-slate-600">Har saal, DBT se</p>
            </div>
          </div>
          <div className="mx-auto mt-5 max-w-2xl space-y-3 text-left">
            <p className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-relaxed text-slate-700">
              <strong>✓ {PM_KISAN_LAST_INSTALMENT.labelHi} jaari ho chuki hai:</strong>{' '}
              {pmKisanLastInstalmentLine()}
            </p>
            <p className="rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-slate-700">
              <strong>{PM_KISAN_NEXT_INSTALMENT.labelHi} ki tarikh:</strong>{' '}
              {pmKisanNextInstalmentLine()}
            </p>
            <p className="text-center text-xs text-slate-500">
              Jaankari {PM_KISAN_CHECKED_AS_OF_HI} tak pmkisan.gov.in / PIB reporting se jaanchi gayi.
            </p>
          </div>
          <div className="mt-5 flex flex-wrap justify-center gap-2 text-sm font-bold">
            <a
              href={PM_KISAN_OFFICIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-emerald-600 px-4 py-2 text-white transition hover:bg-emerald-700"
            >
              Aadhikarik Website: pmkisan.gov.in ↗
            </a>
            <Link href="/government-schemes/pm-kisan-samman-nidhi-yojana-2025/" className="rounded-full border border-blue-200 bg-white px-4 py-2 text-[#0a2540] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white">
              Yojana Ki Poori Jaankari
            </Link>
            <Link href="/calculators/pm-kisan-benefit-year-tracker-calculator/" className="rounded-full border border-blue-200 bg-white px-4 py-2 text-[#0a2540] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white">
              Ab Tak Kitna Mila? Calculator
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-8">
        {/* ── Steps ── */}
        <section aria-label="Step by step madad">
          <h2 className="text-xl font-black text-slate-950 sm:text-2xl">Step-by-Step — Kya Karna Hai</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {STEPS.map((s) => (
              <article key={s.title} className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
                <h3 className="font-black leading-snug text-slate-950">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-slate-700">{s.body}</p>
                <Link href={s.link.href} className="mt-3 inline-block text-sm font-black text-blue-700 hover:underline">
                  {s.link.label}
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* ── eKYC checklist (master data: pmKisanInfo) ── */}
        <section className="mt-8 rounded-3xl border border-emerald-100 bg-white p-5 shadow-sm sm:p-7" aria-label="eKYC aur zaroori jaanch">
          <h2 className="text-xl font-black text-slate-950 sm:text-2xl">
            eKYC Anivarya Hai — {PM_KISAN_NEXT_INSTALMENT.labelHi} Se Pehle Jaanch Lein
          </h2>
          <p className="mt-2 text-[15px] leading-relaxed text-slate-700">
            Bina eKYC ke kist ruk sakti hai. Do tareeke hain:
          </p>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {PM_KISAN_EKYC.methods.map((m) => (
              <div key={m.name} className="rounded-2xl bg-emerald-50 p-4">
                <h3 className="font-black text-emerald-900">{m.name}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">{m.detail}</p>
              </div>
            ))}
          </div>
          <ul className="mt-4 space-y-1.5 text-[15px] leading-relaxed text-slate-700">
            {PM_KISAN_EKYC.alsoRequired.map((item) => (
              <li key={item}>✓ {item}</li>
            ))}
          </ul>
          <Link href="/mera-moneycal/" className="mt-4 inline-block text-sm font-black text-blue-700 hover:underline">
            Mera MoneyCal par PM Kisan alert pasand save karein →
          </Link>
        </section>

        {/* ── Problems ── */}
        <section className="mt-8" aria-label="Aam samasyaon ke hal">
          <h2 className="text-xl font-black text-slate-950 sm:text-2xl">सामान्य समस्या और उनका हल</h2>
          <div className="mt-4 space-y-4">
            {PROBLEMS.map((p) => (
              <article key={p.q} className="rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-6">
                <h3 className="font-black text-slate-950">{p.q}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-700">{p.a}</p>
                <Link href={p.href} className="mt-2 inline-block text-sm font-black text-blue-700 hover:underline">
                  {p.label} →
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* ── FAQ ── */}
        <section className="mt-8 rounded-3xl border border-blue-100 bg-white p-5 shadow-sm sm:p-7" aria-label="Aksar puche jaane wale sawaal">
          <h2 className="text-xl font-black text-slate-950 sm:text-2xl">अक्सर पूछे जाने वाले सवाल</h2>
          <div className="mt-4 space-y-4">
            {FAQ.map((f) => (
              <div key={f.q}>
                <h3 className="font-black text-slate-900">{f.q}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-slate-700">{f.a}</p>
              </div>
            ))}
          </div>
          <p className="mt-5 rounded-2xl bg-slate-50 p-4 text-xs leading-relaxed text-slate-500">
            Savdhaani: PM Kisan ke naam par koi phone karke OTP ya bank jaankari mange to kabhi na dein.
            Sarkar kabhi phone par OTP nahi mangti. Status sirf pmkisan.gov.in par hi check karein.
            Ye page jaankari ke liye hai; aadhikarik jaankari ke liye pmkisan.gov.in hi antim satya hai.
          </p>
          <div className="mt-4 flex flex-wrap gap-2 text-sm font-bold">
            <Link href="/mera-moneycal/" className="rounded-full bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700">
              Mera MoneyCal — Apna Page Banayein →
            </Link>
            <Link href="/schemes/" className="rounded-full border border-blue-200 px-4 py-2 text-[#0a2540] transition hover:border-blue-600 hover:bg-blue-600 hover:text-white">
              Saari Sarkari Yojana Dekhein
            </Link>
          </div>
        </section>
      </div>
    </main>
  );
}

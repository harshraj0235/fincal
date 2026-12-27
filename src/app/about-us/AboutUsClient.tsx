import React from 'react';
import Link from 'next/link';
import { Calculator, BookOpen, Briefcase, Landmark, IndianRupee, ShieldCheck, FileCheck2, Mail } from 'lucide-react';

const sections = [
  { icon: Calculator, title: 'Calculators', desc: 'EMI, SIP, income tax, PPF, GST, salary aur 150+ free tools — bina sign-up, seedha hisaab.', href: '/calculators/' },
  { icon: BookOpen, title: 'Finance Guides', desc: 'Bank, tax, EPFO, SEBI aur paiso ke naye niyam — Hindi me, table aur example ke saath.', href: '/guides/' },
  { icon: Briefcase, title: 'Sarkari Naukri', desc: 'Official notification par aadharit bharti jaankari — eligibility, last date aur apply link.', href: '/jobs/' },
  { icon: Landmark, title: 'Sarkari Yojana', desc: 'Kendriya aur rajya yojanaon ka laabh, patrata, documents aur aavedan ka tareeka.', href: '/schemes/' },
  { icon: IndianRupee, title: 'Daily Rates', desc: 'Sona, chandi, petrol, FD aur small-savings rates — date ke saath update.', href: '/rates/' },
];

export default function AboutUs() {
  return (
    <main className="min-h-screen bg-white text-slate-800">
      <section className="bg-blue-800 text-white">
        <div className="mx-auto max-w-4xl px-4 py-14">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-200">MoneyCal.in ke baare me</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight md:text-5xl">Paison ka hisaab, aasan Hindi me</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-blue-50">
            MoneyCal ek free Hindi finance website hai — calculators, finance guides, sarkari naukri,
            sarkari yojana aur daily rates ek hi jagah, taaki aam Bharatiya parivar bina jargon ke
            sahi jaankari par faisla le sake.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-4xl px-4 py-12">
        <h2 className="text-2xl font-bold text-slate-900">MoneyCal kya hai</h2>
        <p className="mt-4 leading-relaxed">
          Bahut se log EMI, SIP return, tax ya PF ka hisaab bina sahi tool ke andaze se karte hain.
          MoneyCal isi gap ko bharne ke liye banaya gaya hai: har calculator ke saath formula ki
          samajh, worked example aur aam sawalon ke jawab, aur har guide me official source ka link —
          taaki aap sirf number nahi, uske peeche ki wajah bhi samjhein.
        </p>
        <p className="mt-4 leading-relaxed">
          Site par calculators istemal karne ke liye sign-up nahi chahiye. Zyada tar calculators
          aapke browser me hi chalte hain, isliye aapke numbers aapke paas hi rehte hain.
        </p>

        <h2 className="mt-12 text-2xl font-bold text-slate-900">Yahan kya-kya milega</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {sections.map((s) => (
            <Link key={s.href} href={s.href} className="rounded-2xl border border-slate-200 bg-slate-50 p-5 transition hover:border-blue-300 hover:bg-blue-50">
              <s.icon className="h-7 w-7 text-blue-700" />
              <h3 className="mt-3 font-bold text-slate-900">{s.title}</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">{s.desc}</p>
            </Link>
          ))}
        </div>

        <h2 className="mt-12 text-2xl font-bold text-slate-900">Kaun chalata hai</h2>
        <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-6">
          <p className="leading-relaxed">
            MoneyCal ke sansthapak aur lekhak{' '}
            <Link href="/author/harsh-raj/" className="font-semibold text-blue-700 underline">Harsh Raj</Link>{' '}
            hain — software engineer (Java, Spring Boot, Node.js), B.Tech (Information Technology),
            Lakshmi Narain College of Technology, Bhopal. Ve Hindi me finance, sarkari naukri aur
            yojana guides official sources se jaanchkar likhte hain.
          </p>
          <p className="mt-3 leading-relaxed text-slate-600">
            Saaf baat: MoneyCal ek chhoti, swatantra website hai. Ham koi bank, NBFC ya SEBI-registered
            investment adviser nahi hain, aur yahan di gayi jaankari vyaktigat financial advice nahi hai.
          </p>
        </div>

        <h2 className="mt-12 text-2xl font-bold text-slate-900">Ham jaankari kaise jaanchte hain</h2>
        <ul className="mt-4 space-y-3">
          {[
            'Rates, tax slabs aur yojana ke niyam official sources — RBI, SEBI, EPFO, Income Tax Department aur sarkari notifications — se liye jate hain.',
            'Jo figure samay ke saath badal sakta hai, uske saath date likhi hoti hai; ghoshna aur lagu niyam alag-alag bataye jate hain.',
            'Calculator ke formula published niyamon par aadharit hain aur worked example se samjhaye jate hain.',
            'Galti mile to ham use chhupate nahi — sudhaar ka tareeka hamari corrections policy me saaf likha hai.',
          ].map((point) => (
            <li key={point} className="flex items-start gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-green-600" />
              <span className="leading-relaxed">{point}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm text-slate-600">
          Detail ke liye padhein:{' '}
          <Link href="/editorial-policy/" className="font-semibold text-blue-700 underline">Editorial Policy</Link>
          {' '}aur{' '}
          <Link href="/corrections-policy/" className="font-semibold text-blue-700 underline">Corrections Policy</Link>.
        </p>

        <div className="mt-12 rounded-2xl border border-amber-200 bg-amber-50 p-6">
          <h2 className="flex items-center gap-2 text-xl font-bold text-slate-900">
            <FileCheck2 className="h-6 w-6 text-amber-600" /> Ek zaroori baat
          </h2>
          <p className="mt-3 leading-relaxed">
            MoneyCal par di gayi jaankari sirf shiksha aur samanya margdarshan ke liye hai. Loan,
            nivesh, tax ya yojana ka antim faisla lene se pehle official website par jaankari zaroor
            jaanchein, aur zaroorat ho to apne bank ya yogya financial adviser se salah lein.
            Website chalane ke kharch ke liye site par vigyapan dikh sakte hain; vigyapan hamari
            sampadakiya jaankari ko nahi badalte.
          </p>
        </div>

        <div className="mt-12 rounded-2xl bg-blue-800 p-8 text-center text-white">
          <h2 className="text-2xl font-bold">Sawal ya sudhaar?</h2>
          <p className="mx-auto mt-3 max-w-2xl leading-relaxed text-blue-50">
            Koi jaankari galat lage, calculator me gadbad dikhe, ya koi topic chahiye ho — hamein batayein.
            Pathakon ke sudhaar hi MoneyCal ko behtar banate hain.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link href="/calculators/" className="rounded-full bg-white px-6 py-3 font-bold text-blue-800 hover:bg-blue-50">
              Calculators dekhein
            </Link>
            <Link href="/contact-us/" className="inline-flex items-center gap-2 rounded-full bg-blue-700 px-6 py-3 font-bold text-white hover:bg-blue-600">
              <Mail className="h-5 w-5" /> Sampark karein
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}

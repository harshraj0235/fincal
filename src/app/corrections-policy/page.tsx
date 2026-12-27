import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Corrections Policy — सुधार नीति',
  description: 'MoneyCal corrections policy: galti mile to hum kaise sudhaarte hain, update date kaise dikhate hain aur aap correction kaise bhej sakte hain.',
  alternates: { canonical: 'https://moneycal.in/corrections-policy/' },
};

export default function Page() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 text-slate-800">
      <h1 className="text-3xl font-bold text-slate-900">Corrections Policy — सुधार नीति</h1>
      <p className="mt-4 leading-relaxed">
        MoneyCal par har guide, rate post aur scheme jaankari official sources (RBI, SEBI, EPFO,
        Income Tax Department, sarkari notifications) se check karke publish hoti hai, aur har post
        par publish date, facts-as-of date aur source links diye jaate hain. Phir bhi agar koi
        galti reh jaaye, to use chhupana nahi, sudhaarna hamari policy hai.
      </p>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">Galti milne par hum kya karte hain</h2>
      <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed">
        <li>Sahi jaankari official source se dobara verify karke post turant update karte hain.</li>
        <li>Post ki “Updated” date badal jaati hai taaki reader ko pata chale ki content fresh hai.</li>
        <li>Badi galti (galat rate, galat last date, galat eligibility) par post ke andar correction note jodte hain.</li>
        <li>Expired job/scheme posts ko “last date nikal gayi” mark karte hain, open nahi dikhate.</li>
        <li>Rate badalne par purani date wali post ko nayi date ka jhootha fresh nahi banate — nayi dated post aati hai.</li>
      </ul>
      <h2 className="mt-8 text-xl font-semibold text-slate-900">Correction kaise bhejein</h2>
      <p className="mt-3 leading-relaxed">
        Kisi post me galti dikhe to <Link href="/contact-us/" className="text-blue-700 underline">Contact page</Link> se
        post ka link aur sahi jaankari ka official source bhejein. Hum verify karke sudhaar karenge.
        Hamari poori <Link href="/editorial-policy/" className="text-blue-700 underline">Editorial Policy</Link> aur
        lekhak <Link href="/author/harsh-raj/" className="text-blue-700 underline">Harsh Raj</Link> ki jaankari bhi uplabdh hai.
      </p>
      <p className="mt-6 text-sm text-slate-500">Last updated: 27 December 2026 · MoneyCal.in</p>
    </main>
  );
}

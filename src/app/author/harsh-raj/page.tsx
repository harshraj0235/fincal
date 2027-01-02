import type { Metadata } from 'next';
import Link from 'next/link';
export const metadata: Metadata = {
  title: 'Harsh Raj — लेखक, MoneyCal',
  description: 'Harsh Raj MoneyCal के संस्थापक और लेखक हैं। Software engineer (Java, Node.js), B.Tech IT, LNCT Bhopal। Hindi में finance, sarkari naukri और yojana guides official sources से जांचकर लिखते हैं।',
  alternates: { canonical: 'https://moneycal.in/author/harsh-raj/' },
  openGraph: { title: 'Harsh Raj — लेखक, MoneyCal', type: 'profile', url: 'https://moneycal.in/author/harsh-raj/', locale: 'hi_IN', siteName: 'MoneyCal.in', images: [{ url: 'https://moneycal.in/opengraph-image', width: 1200, height: 675, alt: 'Harsh Raj, MoneyCal' }] },
};
const jsonLd = { '@context':'https://schema.org','@type':'ProfilePage', mainEntity:{ '@type':'Person', name:'Harsh Raj', url:'https://moneycal.in/author/harsh-raj/', image:'https://moneycal.in/images/author-harsh-raj-v3.svg', jobTitle:'Founder & Editor, MoneyCal', description:'Software engineer aur MoneyCal ke sansthapak. Hindi finance guides official sources se jaanchkar likhte hain.', alumniOf:{'@type':'CollegeOrUniversity',name:'Lakshmi Narain College of Technology, Bhopal'}, knowsAbout:['Personal finance India','Sarkari naukri','Government schemes','Income tax','SIP and mutual funds'], sameAs:['https://github.com/harshraj0235','https://www.linkedin.com/in/harshitpatel9','https://x.com/moneycalindia','https://www.youtube.com/@moneycalindia','https://t.me/moneycalx','https://www.instagram.com/moneycal.in/'], worksFor:{'@type':'Organization',name:'MoneyCal.in',url:'https://moneycal.in'} } };
export default function AuthorPage(){
  return (<main className="mx-auto max-w-3xl px-4 py-10 text-slate-800" lang="hi-IN">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(jsonLd)}} />
    <nav className="mb-4 text-sm text-slate-500"><Link href="/" className="hover:underline">Home</Link> / लेखक</nav>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/author-harsh-raj-v3.svg" alt="Harsh Raj, MoneyCal ke sansthapak aur sampadak" width={96} height={96} className="mb-4 h-24 w-24 rounded-full object-cover" />
    <h1 className="text-3xl font-bold text-slate-900">Harsh Raj</h1>
    <p className="mt-2 font-semibold text-blue-700">संस्थापक और संपादक, MoneyCal</p>
    <p className="mt-4 leading-relaxed">Harsh Raj एक software engineer हैं (Java, Spring Boot, Node.js) और MoneyCal के संस्थापक हैं। उन्होंने B.Tech (Information Technology) Lakshmi Narain College of Technology, Bhopal से किया है। MoneyCal पर वे Hindi में finance ख़बरें, sarkari naukri, sarkari yojana, rates और calculators की जानकारी official sources — RBI, SEBI, EPFO, Income Tax Department, सरकारी notifications — से जांचकर आसान भाषा में प्रकाशित करते हैं।</p>
    <p className="mt-4 leading-relaxed">हर guide में sources, तारीख़ और worked example दिया जाता है ताकि पाठक खुद जांच सके। MoneyCal की सामग्री सामान्य जानकारी है, निवेश या tax सलाह नहीं। हमारी <Link href="/editorial-policy/" className="text-blue-700 underline">editorial policy</Link> और <Link href="/about-us/" className="text-blue-700 underline">About MoneyCal</Link> पढ़ें। ग़लती मिले तो <Link href="/contact-us/" className="text-blue-700 underline">संपर्क करें</Link> — correction उसी page पर update किया जाता है।</p>
    <h2 className="mt-8 text-xl font-semibold text-slate-900">Harsh Raj के ताज़ा लेख</h2>
    <ul className="mt-3 list-disc space-y-2 pl-6">
      <li><Link href="/guides/" className="text-blue-700 underline">Daily Hindi finance khabar — सभी guides</Link></li>
      <li><Link href="/jobs/" className="text-blue-700 underline">Sarkari naukri updates</Link></li>
      <li><Link href="/schemes/" className="text-blue-700 underline">Sarkari yojana guides</Link></li>
      <li><Link href="/rates/" className="text-blue-700 underline">Gold, FD और rates updates</Link></li>
    </ul>
  </main>);
}

import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { jobs, getJob } from '@/data/jobs';
import { ResponsiveAd } from '@/components/BannerAd';

export const dynamicParams = false;

export function generateStaticParams() {
  return jobs.length ? jobs.map((j) => ({ slug: j.slug })) : [{ slug: 'latest-sarkari-jobs' }];
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) return slug === 'latest-sarkari-jobs' ? { title: 'Latest Sarkari Jobs 2026 — Form Bharne Se Pehle Checklist', description: 'Sarkari naukri form bharne ki checklist: documents, photo/signature size, fee payment, last date aur common galtiyan jo form reject karwati hain.', alternates: { canonical: 'https://moneycal.in/jobs/latest-sarkari-jobs/' } } : {};
  return {
    title: job.title,
    description: job.meta_description,
    alternates: { canonical: `https://moneycal.in/jobs/${job.slug}/` },
    openGraph: {
      title: job.title, description: job.meta_description, type: 'article',
      url: `https://moneycal.in/jobs/${job.slug}/`,
      siteName: 'MoneyCal.in', locale: 'hi_IN',
      publishedTime: job.published_at, modifiedTime: job.updated_at || job.published_at,
      authors: ['https://moneycal.in/author/harsh-raj/'],
      images: [{ url: `https://moneycal.in/jobs/${job.slug}/opengraph-image`, width: 1200, height: 675, alt: job.image_alt || job.title }],
    },
    twitter: {
      card: 'summary_large_image', title: job.title, description: job.meta_description,
      images: [{ url: `https://moneycal.in/jobs/${job.slug}/opengraph-image`, alt: job.image_alt || job.title }],
    },
  };
}

export default async function JobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const job = getJob(slug);
  if (!job) {
    if (slug !== 'latest-sarkari-jobs') notFound();
    return (
      <main className="mx-auto max-w-4xl px-4 py-10">
        <nav className="text-sm text-slate-500"><Link href="/jobs/" className="underline">Sarkari Naukri</Link> / Checklist</nav>
        <h1 className="mt-3 text-3xl font-black leading-tight text-slate-900">Latest Sarkari Jobs 2026: Form Bharne Se Pehle Ye Checklist Dekh Lo</h1>
        <p className="mt-3 leading-relaxed text-slate-600">Har saal lakhon form chhoti galtiyon se reject hote hain — galat photo size, signature mismatch, category certificate purana, ya last date miss. Ye checklist har SSC, Banking, Railway aur State PSC form ke liye kaam aayegi.</p>
        <section className="mt-8">
          <h2 className="text-2xl font-black text-slate-900">Documents ready rakho</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
            <li>10th/12th/graduation marksheet aur certificate — naam aur date of birth har jagah ek jaisa ho</li>
            <li>Category certificate (OBC-NCL current financial year ka, EWS current year ka) — purana certificate sabse common rejection reason hai</li>
            <li>Aadhaar, PAN aur ek active mobile number/email jo poori process me chale</li>
            <li>Passport photo (recent, white background) aur signature scan — notification me diya size/KB limit follow karo</li>
          </ul>
        </section>
        <section className="mt-8">
          <h2 className="text-2xl font-black text-slate-900">Form bharte time ki galtiyan</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
            <li>Last date ka wait mat karo — server slow hota hai, fee payment fail hota hai. 3-4 din pehle bharo</li>
            <li>Post preference soch kar bharo, baad me change nahi hota</li>
            <li>Fee payment ke baad final submit aur printout/PDF zaroor save karo</li>
            <li>Sirf official website se apply karo — naukri ke naam par paise mangne wale fraud hain</li>
          </ul>
        </section>
        <section className="mt-8">
          <h2 className="text-2xl font-black text-slate-900">Salary samjho, phir post choose karo</h2>
          <p className="mt-3 leading-relaxed text-slate-700">Pay level dekh kar in-hand salary ka andaza lagana mushkil hota hai. DA, HRA aur NPS deduction ke baad kitna milega, ye <Link href="/calculators/ctc-calculator/" className="font-bold text-blue-700 underline">salary calculator</Link> se check karo, aur retirement benefits ke liye <Link href="/calculators/nps-calculator/" className="font-bold text-blue-700 underline">NPS calculator</Link> dekho.</p>
        </section>
        <div className="mt-10 flex flex-wrap gap-3">
          <Link href="/jobs/" className="rounded-full bg-blue-700 px-6 py-3 font-bold text-white">Latest Job Updates →</Link>
          <Link href="/schemes/" className="rounded-full border border-slate-300 px-6 py-3 font-bold text-slate-800">Sarkari Yojana</Link>
        </div>
      </main>
    );
  }

  // JobPosting description must be the full job description, not the meta
  // snippet. baseSalary is omitted on purpose: salary strings here are ranges
  // / pay-level text, and a non-numeric MonetaryAmount value invalidates the
  // rich result. The salary text stays visible in the summary table.
  const fullDescription = [job.meta_description, (job.body_markdown || '').replace(/^##\s+/gm, '').replace(/^-\s+/gm, '')]
    .filter(Boolean).join('\n\n');
  const schema = {
    '@context': 'https://schema.org', '@type': 'JobPosting',
    title: job.title, description: fullDescription,
    image: `https://moneycal.in/jobs/${job.slug}/opengraph-image`,
    url: `https://moneycal.in/jobs/${job.slug}/`,
    inLanguage: 'hi-IN',
    datePosted: job.published_at,
    ...(job.valid_through ? { validThrough: job.valid_through } : {}),
    hiringOrganization: { '@type': 'Organization', name: job.organisation, sameAs: job.apply_url }, directApply: false, identifier: { '@type': 'PropertyValue', name: job.organisation, value: job.slug }, applicantLocationRequirements: { '@type': 'Country', name: 'India' },
    employmentType: 'FULL_TIME',
    jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressCountry: 'IN' } },
    qualifications: job.qualification,
  };
  const faqSchema = job.faqs?.length ? {
    '@context': 'https://schema.org', '@type': 'FAQPage',
    mainEntity: job.faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  } : null;

  const rows: [string, string | undefined][] = [
    ['Organisation', job.organisation], ['Category', job.category], ['Total Posts', job.total_posts],
    ['Qualification', job.qualification], ['Age Limit', job.age_limit], ['Salary / Pay Scale', job.salary],
    ['Application Fee', job.application_fee],
  ];

  return (
    <main className="mx-auto max-w-4xl px-4 py-10">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
      <nav className="text-sm text-slate-500"><Link href="/jobs/" className="underline">Sarkari Naukri</Link> / {job.category}</nav>
      <h1 className="mt-3 text-3xl font-black leading-tight text-slate-900">{job.title}</h1>
      <p className="mt-3 text-sm text-slate-500">प्रकाशित {new Date(job.published_at).toLocaleString('en-IN',{day:'numeric',month:'long',year:'numeric',hour:'numeric',minute:'2-digit',hour12:true,timeZone:'Asia/Kolkata'})} IST · लेखक <Link href="/author/harsh-raj/" rel="author" className="underline">Harsh Raj</Link> (Founder &amp; Editor) · स्रोत: {job.organisation} official notification</p>
      <p className="mt-3 leading-relaxed text-slate-600">{job.meta_description}</p>
      <section aria-label="मुख्य बातें" className="mt-5 rounded-2xl border border-blue-100 bg-blue-50 p-5">
        <h2 className="text-sm font-bold uppercase tracking-wide text-blue-800">मुख्य बातें</h2>
        <ul className="mt-2 list-disc space-y-1.5 pl-5 leading-relaxed text-slate-800">
          <li>{job.organisation} में कुल {job.total_posts} पदों पर भर्ती है।</li>
          <li>{job.meta_description}</li>
          <li>आवेदन official website से करें — नीचे official notification और apply link दिए हैं।</li>
        </ul>
      </section>
      {job.image && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={`https://moneycal.in/jobs/${job.slug}/opengraph-image`} alt={job.image_alt || job.title} width={1200} height={675} className="mt-6 aspect-[16/9] w-full rounded-3xl object-cover" />
      )}

      <section aria-label="Job summary" className="mt-8 overflow-hidden rounded-3xl border bg-white">
        <table className="w-full text-left text-sm sm:text-base">
          <tbody>
            {rows.filter(([, v]) => v).map(([k, v]) => (
              <tr key={k} className="border-b last:border-0">
                <th className="w-44 bg-slate-50 px-4 py-3 font-bold text-slate-800">{k}</th>
                <td className="px-4 py-3 text-slate-700">{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section aria-label="Important dates" className="mt-8">
        <h2 className="text-2xl font-black text-slate-900">Important Dates</h2>
        <ul className="mt-3 space-y-2">
          {job.important_dates.map((d) => (
            <li key={d.label} className="flex justify-between rounded-2xl border bg-white px-4 py-3">
              <span className="font-semibold text-slate-800">{d.label}</span><span className="text-slate-600">{d.date}</span>
            </li>
          ))}
        </ul>
      </section>

      {([
        ['Eligibility', job.eligibility],
        ['Selection Process', job.selection_process],
        ['How to Apply — kaise apply karein', job.how_to_apply],
      ] as [string, string[]][]).map(([heading, items]) => items.length > 0 && (
        <section key={heading} className="mt-8">
          <h2 className="text-2xl font-black text-slate-900">{heading}</h2>
          <ul className="mt-3 list-disc space-y-2 pl-6 leading-relaxed text-slate-700">
            {items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      ))}

      <div className="mt-10 flex flex-wrap gap-3">
        <a href={job.apply_url} target="_blank" rel="noopener noreferrer" className="rounded-full bg-blue-700 px-6 py-3 font-bold text-white">Official Website par Apply Karein →</a>
        <a href={job.source_url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-slate-300 px-6 py-3 font-bold text-slate-800">Official Notification</a>
        <Link href="/calculators/ctc-calculator/" className="rounded-full border border-slate-300 px-6 py-3 font-bold text-slate-800">In-hand Salary Calculate Karo</Link>
      </div>

      {job.body_markdown && (
        <section aria-label="Job details in Hindi" className="mt-10 space-y-4 leading-relaxed text-slate-700 [&_a]:font-semibold [&_a]:text-blue-700 [&_a]:underline [&_h2]:pt-4 [&_h2]:text-2xl [&_h2]:font-black [&_h2]:text-slate-900 [&_h3]:pt-3 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-slate-900 [&_li]:ml-6 [&_ol]:list-decimal [&_table]:w-full [&_table]:border-collapse [&_td]:border [&_td]:p-2 [&_th]:border [&_th]:bg-slate-100 [&_th]:p-2 [&_ul]:list-disc">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>{job.body_markdown}</ReactMarkdown>
        </section>
      )}

      {job.faqs && job.faqs.length > 0 && (
        <section className="mt-10">
          <h2 className="text-2xl font-black text-slate-900">Sawaal-Jawaab</h2>
          <div className="mt-4 space-y-4">
            {job.faqs.map((f) => (
              <div key={f.q} className="rounded-3xl border bg-white p-5">
                <h3 className="font-extrabold text-slate-900">{f.q}</h3>
                <p className="mt-1 leading-relaxed text-slate-600">{f.a}</p>
              </div>
            ))}
          </div>
        </section>
      )}
      <ResponsiveAd slot="7354124908" className="mt-10" />
      <p className="mt-8 text-sm text-slate-500">Source: official notification ({job.source_url}). Apply karne se pehle official website par sab details verify karein. MoneyCal recruitment agency nahi hai aur naukri ke liye kabhi paise nahi mangta.</p>
    </main>
  );
}

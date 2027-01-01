import type { Metadata } from 'next';
import Link from 'next/link';
import { technologyPosts } from '@/data/technology-posts';

export const metadata: Metadata = {
  title: 'Technology Khabar Hindi Me — AI News, ChatGPT, Gemini',
  description: 'Roz ki technology aur AI khabar aasan Hindi me: ChatGPT, Gemini, Grok, naye AI tools, phone aur Bharat ki tech khabar. Daam aur asar ke saath, bina afwah ke.',
  alternates: { canonical: 'https://moneycal.in/technology/' },
  keywords: 'ai news hindi, technology news hindi, chatgpt news, gemini news, grok news',
};

const HUB_SCHEMA = {
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: 'Technology Khabar Hindi Me — AI News', url: 'https://moneycal.in/technology/', inLanguage: 'hi-IN', isPartOf: { '@type': 'WebSite', name: 'MoneyCal', url: 'https://moneycal.in/' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://moneycal.in/' },
      { '@type': 'ListItem', position: 2, name: 'Technology', item: 'https://moneycal.in/technology/' },
    ] },
  ],
};

export default function TechnologyHubPage() {
  const posts = [...technologyPosts].sort((a, b) => +new Date(b.published_at) - +new Date(a.published_at));
  return (
    <main className="mx-auto max-w-6xl px-4 py-10" lang="hi-IN">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(HUB_SCHEMA) }} />
      <p className="text-xs font-black uppercase tracking-widest text-blue-700">MoneyCal Technology · Roz ki AI khabar</p>
      <h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">Technology — AI khabar aasan Hindi me</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
        ChatGPT, Gemini, Grok aur naye AI tools ki khabar roz Hindi me. Har post me daam,
        taareekh aur aam aadmi ki jeb par asar saaf likha milega, taaki aap bina angrezi
        jargon ke samajh sakein ki khabar aapke kaam ki hai ya nahi.
      </p>
      <section className="mt-10">
        <h2 className="text-2xl font-black text-slate-900">ताज़ा Technology पोस्ट</h2>
        <ul className="mt-5 grid gap-5 sm:grid-cols-2">
          {posts.slice(0, 24).map((post) => (
            <li key={post.slug} className="overflow-hidden rounded-3xl border bg-white shadow-sm transition hover:shadow-lg">
              <Link href={`/technology/${post.slug}/`} className="block">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={post.image} alt={post.image_alt} width={1200} height={675} loading="lazy" className="aspect-[16/9] w-full object-cover" />
                <span className="block p-5">
                  <span className="block text-lg font-extrabold leading-snug text-slate-900">{post.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-slate-600">{post.summary_answer}</span>
                  <span className="mt-3 block font-bold text-blue-700">पढ़ो →</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mt-10 rounded-3xl bg-slate-950 p-6 text-white sm:p-8">
        <h2 className="text-2xl font-black">Technology ke saath paisa bhi</h2>
        <p className="mt-2 max-w-2xl text-slate-300">Sona bhav, DA, PM Kisan aur sarkari naukri ki khabar bhi roz yahin milti hai.</p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link href="/guides/" className="rounded-full bg-lime-300 px-5 py-2.5 font-bold text-slate-950">Daily Finance Khabar</Link>
          <Link href="/calculators/" className="rounded-full border border-slate-600 px-5 py-2.5 font-bold">Calculators</Link>
          <Link href="/jobs/" className="rounded-full border border-slate-600 px-5 py-2.5 font-bold">Sarkari Naukri</Link>
        </div>
      </section>
    </main>
  );
}

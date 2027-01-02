import type { Metadata } from 'next';
import Link from 'next/link';
import { technologyPosts } from '@/data/technology-posts';
import HubFilterList, { type HubCard } from '@/components/HubFilterList';

export const metadata: Metadata = {
  title: 'Technology Khabar Hindi Me — AI News, ChatGPT, Gemini',
  description: 'Roz ki technology aur AI khabar aasan Hindi me: ChatGPT, Gemini, Grok, naye AI tools, phone aur Bharat ki tech khabar. Daam aur asar ke saath, bina afwah ke.',
  alternates: { canonical: 'https://moneycal.in/technology/' },
  keywords: 'ai news hindi, technology news hindi, chatgpt news, gemini news, grok news',
};

const hubSchema = (posts: typeof technologyPosts) => ({
  '@context': 'https://schema.org',
  '@graph': [
    { '@type': 'CollectionPage', name: 'Technology Khabar Hindi Me — AI News', url: 'https://moneycal.in/technology/', inLanguage: 'hi-IN', isPartOf: { '@type': 'WebSite', name: 'MoneyCal', url: 'https://moneycal.in/' } },
    { '@type': 'BreadcrumbList', itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://moneycal.in/' },
      { '@type': 'ListItem', position: 2, name: 'Technology', item: 'https://moneycal.in/technology/' },
    ] },
    { '@type': 'ItemList', itemListOrder: 'https://schema.org/ItemListOrderDescending', numberOfItems: Math.min(posts.length, 20), itemListElement: posts.slice(0, 20).map((post, i) => ({ '@type': 'ListItem', position: i + 1, name: post.title, url: `https://moneycal.in/technology/${post.slug}/` })) },
  ],
});

export default function TechnologyHubPage() {
  const posts = [...technologyPosts].sort((a, b) => +new Date(b.published_at) - +new Date(a.published_at));
  return (
    <main className="mx-auto max-w-6xl px-4 py-10" lang="hi-IN">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(hubSchema(posts)) }} />
      <p className="text-xs font-black uppercase tracking-widest text-blue-700">MoneyCal Technology · Roz ki AI khabar</p>
      <h1 className="mt-2 text-3xl font-black text-slate-900 sm:text-4xl">Technology — AI khabar aasan Hindi me</h1>
      <p className="mt-3 max-w-3xl leading-relaxed text-slate-600">
        ChatGPT, Gemini, Grok aur naye AI tools ki khabar roz Hindi me. Har post me daam,
        taareekh aur aam aadmi ki jeb par asar saaf likha milega, taaki aap bina angrezi
        jargon ke samajh sakein ki khabar aapke kaam ki hai ya nahi.
      </p>
      <HubFilterList
        heading="ताज़ा Technology पोस्ट — filter करो, खोजो, पढ़ो"
        placeholder="AI khabar khojein… jaise ChatGPT, Gemini, Grok, daam"
        loadLabel="Aur technology posts dikhao"
        unitLabel="technology posts"
        filters={[['sab', 'सब'], ['ai', 'AI Model / Tool'], ['daam', 'Daam / Price'], ['bharat', 'Bharat / Sarkari'], ['business', 'Business / Startup'], ['phone', 'Phone / Gadget'], ['anya', 'अन्य']]}
        items={posts.map((post): HubCard => {
          const t = `${post.slug} ${post.title} ${post.primary_keyword}`.toLowerCase();
          const cat = /price|daam|mahina|rate|₹|\$/.test(t) ? 'daam'
            : /bharat|india|sarkari|meity|government/.test(t) ? 'bharat'
            : /startup|funding|business|company|naukri|salary/.test(t) ? 'business'
            : /phone|iphone|samsung|gadget|laptop/.test(t) ? 'phone'
            : /chatgpt|gemini|grok|ai|model|tool/.test(t) ? 'ai' : 'anya';
          return [`/technology/${post.slug}/`, post.title, post.summary_answer, post.published_at, cat, post.image, post.image_alt];
        })}
      />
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

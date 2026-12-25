import Link from "next/link";

export const metadata = { title: "Page nahi mila (404)", robots: { index: false, follow: true } };

const LINKS = [
  ["/calculators/", "Saare Calculators"],
  ["/guides/", "Finance Guides (Hindi)"],
  ["/jobs/", "Sarkari Jobs"],
  ["/schemes/", "Sarkari Yojana"],
  ["/rates/", "Aaj ke Rates — Gold, FD, PPF"],
  ["/learn/", "Finance Seekhein"],
] as const;

export default function NotFound() {
  return (
    <main className="mx-auto max-w-2xl px-4 py-16 text-center">
      <p className="text-6xl font-extrabold text-blue-700">404</p>
      <h1 className="mt-4 text-2xl font-bold">Ye page nahi mila</h1>
      <p className="mt-2 text-slate-600">
        Page hataya gaya hai ya link purana hai. Neeche se apna kaam ka section chunein —
        SIP, EMI, tax calculator, sarkari job ya yojana sab yahin hai.
      </p>
      <nav className="mt-8 grid gap-3 sm:grid-cols-2">
        {LINKS.map(([href, label]) => (
          <Link key={href} href={href} className="rounded-xl border border-blue-200 bg-white px-4 py-3 font-semibold text-blue-800 hover:bg-blue-50">
            {label}
          </Link>
        ))}
      </nav>
      <Link href="/" className="mt-8 inline-block rounded-full bg-blue-700 px-6 py-3 font-semibold text-white">
        Home par jayein
      </Link>
    </main>
  );
}

# Competitor gap plan: how MoneyCal wins Indian finance searches

_Written 2026-12-06. Rankings change daily and no change can guarantee a first-page position; this is the plan most likely to get there within Google's rules._

## Who ranks today and why

| Site type | Examples | Why Google ranks them | What MoneyCal can beat them on |
|---|---|---|---|
| Brokers / MF platforms | Groww, Zerodha, ET Money, Paytm Money | Fast, single-purpose calculators; huge brand search; clean URLs | Explanations in Hindi and Hinglish, worked examples, year-by-year tables, honest caveats |
| Tax platforms | ClearTax, Tax2win, Quicko | Always current tax rules; deep guides; trust | One tested tax engine shared by every tool (done); FY selector; slab tables on page |
| Loan / card marketplaces | BankBazaar, Paisabazaar | Rate tables, eligibility tools | Neutral comparisons without lead-gen bias |
| News | Economic Times, Moneycontrol, Business Today | Authority, freshness, Discover | Only cover news with a money angle and link it to a calculator |

## What this release fixed (ranking blockers)

1. **Wrong tax numbers.** Several tax tools used FY 2023-24/2024-25 slabs and a ₹7L rebate. All now use `src/lib/tax/incomeTax.ts` (FY 2026-27, tested).
2. **Canonical and duplicate signals.** 785 canonicals lacked the trailing slash that the site serves; the root layout pointed every page without its own canonical at the homepage. Fixed.
3. **3,893 indexed URLs returning 404** (`/hi/…`, old news paths, old learn sections, renamed tools, removed posts). Now permanent redirects to the closest live page, checked in CI.
4. **Sitemap** missed news, blog, schemes and IPO pages and stamped build time as lastmod. Fixed.
5. **Off-topic and harmful content.** 211 Discover posts (film, cricket, gossip, astrology, lottery, weather, phone leaks, and piracy-download pages) diluted the site's topical focus and risked a manual action. Removed and redirected.
6. **Unverifiable expert claims** ("Certified Financial Planner" with no named person). Removed: Google's raters treat fake credentials as low trust on money pages.

## Tool gaps versus Groww / ClearTax

| Tool | Status |
|---|---|
| SWP calculator | **Added** (`/calculators/swp-calculator/`), tested |
| Stock average calculator | **Added** (`/calculators/stock-average-calculator/`), tested |
| CTC → in-hand salary with automatic TDS | **Added** to the CTC calculator (new/old regime or manual) |
| KVP calculator | Not added: needs the current quarter's small-savings rate from the Ministry of Finance notification |
| Lumpsum, CAGR, XIRR, FD/RD, PPF, SSY, NPS, EPF, HRA, gratuity, EMI, GST, TDS | Present |

## Next 90 days (in order)

1. **Merge this branch to `main`** so Cloudflare deploys it, then in Search Console: submit `sitemap.xml`, request indexing for the 20 most important calculators, and watch the Pages report for the redirected URLs moving out of "Not found".
2. **One hub page per money topic** (tax, loans, investing, savings schemes, salary) that links every calculator and guide in that topic. Internal links are the cheapest ranking lever the site controls.
3. **Give every calculator the same skeleton**: answer first, tool, worked example, formula with source, FAQ, "last reviewed" date, named reviewer. The tax calculator is the template.
4. **Keep the growth engine in approval mode.** It finds about 10 opportunities every two hours and drafts the best ones; nothing about tax, loans or investing publishes without an editor's approval.
5. **Hindi**: the old `/hi/` pages now redirect to English. If Hindi traffic matters, build real Hindi pages with `hreflang`, not machine copies.
6. **Core Web Vitals**: check the mobile LCP of the five largest calculator pages after deploy; many ship heavy client bundles.

## What not to do

Buying links, mass AI pages, keyword-stuffed titles, fake reviewers, or doorway pages for every city. Each of these can earn a manual action that undoes years of work. Google's spam policies: https://developers.google.com/search/docs/essentials/spam-policies

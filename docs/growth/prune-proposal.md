# Proposal: focus the site on finance (needs owner approval)

Status: **proposal only. Nothing has been removed.** Removing or moving indexed URLs needs the owner's sign-off.

## Why

Search Console (coverage export, 8 Dec 2026) lists about 2,400 pages as "Crawled – currently not indexed" and about 4,200 as
"Discovered – currently not indexed". Google judges a site as a whole. Hundreds of pages on festivals, astrology, games, phone
launches and cricket tell it MoneyCal is a general site rather than a finance reference, and that weakens the calculators and
guides we want ranked.

## Candidates

`docs/growth/prune-candidates.csv` lists 543 URLs. Each has a section and a suggested action.

| Section | Pages | Suggested action |
|---|---|---|
| festival, festival-tools, religious | 216 | Move to a subdomain (as gkhindi.moneycal.in already is), with 301s, or remove |
| astro-finance | 14 | Move or remove |
| games, gk | 11 | Move or remove |
| discover | 142 | Review one by one: remove off-topic posts with a 301 to the nearest finance page; keep finance ones |
| news | 76 | Same as discover |
| blog | 84 | Same as discover |

The discover, news and blog rows were picked by a slug word filter, so they include false positives (for example
`/discover/8th-cpc-arrears-calculation/` is finance). Each needs a human check before anything moves.

## How it would be done

1. Owner marks each row keep, move or remove.
2. Moved or removed URLs get 301s in `src/data/redirects/manual-redirects.json`. A removed page with no close equivalent
   returns 404 instead of a misleading redirect.
3. Sitemap updated, build checked, merged, and the change watched in Search Console for four weeks.

## Not included

Finance pages that are thin are a separate list: improve or merge them rather than delete.

## Tools that show invented numbers (owner decision)

Fixed in code (Dec 2026): invented gold/silver prices, fear-and-greed meter, tax sentiment meter, random fund holdings,
random index moves in the watchlist, random returns in the equity/debt projection, random stock quantities.

Still on the site, now labelled, but better removed or rebuilt with real data:

| Page | Issue | Suggested action |
|---|---|---|
| /finance-tools/nifty-vs-sensex-performance-tracker/ | Random monthly index values and fixed return figures; now carries a "simulation" notice | Rebuild with real NSE/BSE history, or remove with a 301 to /mutual-funds/ |
| /calculators/virtual-card-issuer/ | Generates random card numbers | Remove |
| /festival-tools/auspicious-marriage-days/ | Random tithi values | Remove (off-topic list) |
| /astro-finance-compatibility-calculator/ | Random score | Remove (off-topic list) |
| Gold and silver rate pages | No price shown | Choose a licensed rate feed (e.g. IBJA data licence) |

## Empty articles (title only, no body) — owner decision

These sitemap URLs render a title and nothing else, so Google is likely to treat them as soft 404s.
Either write a real body (as done on 8 Dec for `/blog/how-to-calculate-home-loan-emi-in-excel/`) or
noindex/redirect them after review. Several promise a downloadable Excel template that does not exist
in `public/`.

| URL | Note |
|---|---|
| /blog/difference-between-reducing-and-flat-rate-emi-calculators/ | promises an Excel sheet |
| /blog/how-to-compare-personal-loan-offers-using-excel/ | promises an Excel sheet |
| /blog/how-to-track-your-daily-expenses-using-excel/ | promises an Excel sheet |
| /blog/simple-ways-to-automate-your-savings-with-excel/ | promises an Excel sheet |
| /blog/step-by-step-guide-prepaying-your-home-loan-with-excel-analysis/ | promises an Excel sheet |
| /blog/best-practices-for-managing-multiple-loans-in-one-excel-sheet/ | promises an Excel sheet |
| /blog/top-10-budgeting-mistakes-indians-make-and-how-to-fix-them/ | empty |
| /blog/kundli-me-dhan-yog-kaise-pahchane/ | astrology, off-topic |
| /blog/rashifal-se-jane-apna-vittiya-bhavishya/ | astrology, off-topic |
| /blog/share-bazar-me-nivesh-ke-liye-shubh-muhurt/ | astrology, off-topic |
| /blog/rashike-anusar-dhan-kamane-ke-tariqe/ | astrology, off-topic |
| /blog/jyotish-me-grahon-ka-vittiya-jeevan-par-prabhav/ | astrology, off-topic |
| /blog/rashike-anusar-dhan-kamane-ke-tariqe-jyotishiy-margdarshan/ | astrology, off-topic |

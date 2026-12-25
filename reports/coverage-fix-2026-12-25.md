# Search Console Coverage Fix — 2026-12-25

Source: moneycal.in-Coverage-2026-12-25.zip (data to 21 Dec 2026)
Indexed 1,202 · Not indexed 6,005 · Impressions ~10-25/day (declining from ~80-95 in Sep-Oct)

## Issues (Critical issues.csv)
- Crawled - currently not indexed: 2,621 (quality/thin programmatic pages)
- Page with redirect: 1,503 (mostly intentional 301 prune — normal, will drop as Google recrawls)
- Discovered - currently not indexed: 1,383 (crawl budget / orphan pages)
- Not found (404): 433
- Soft 404: 40
- Alternate page with proper canonical: 15 (normal)
- Redirect error: 8 (chains)
- Server error 5xx: 1
- Duplicate, Google chose different canonical: 1

## Fixes applied
1. Sitemap: ~500 real tool/learn/tax/gst/loan/insurance/gold/corporate/invoicing pages
   existed as routes but were missing from sitemap.xml (2,234 URLs, 0 redirect/404 in it).
   sitemap.ts now scans those sections automatically; pruned sections stay out.
2. Redirect chains flattened (religious-tools -> festival-tools -> festival-finance-money
   now direct 301). _redirects regenerated: 1,871 static + 10 dynamic.
3. Custom 404 page (src/app/not-found.tsx) with Hindi section links — reduces soft-404
   confusion and recovers users from the 433 dead URLs.
4. Already done earlier today: astro/festival/games prune with 301s, sitemap cleanup,
   robots disallow for pruned sections, canonicals present on sampled pages.

## Not code-fixable / next
- Crawled-not-indexed 2,621: thin programmatic pages. Fix is content quality + internal
  linking + pruning, in batches (daily CEO + Sunday refresh). Do NOT resubmit sitemap
  repeatedly; validate fixes in Search Console after deploy.
- In Search Console: Sitemaps > resubmit sitemap.xml once after deploy; Coverage >
  "Validate fix" for 404 and Redirect error.
- Impressions decline correlates with indexed count falling 1,567 (Oct) -> 1,202 (Dec):
  prune + quality batches are the recovery path, expect weeks not days.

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

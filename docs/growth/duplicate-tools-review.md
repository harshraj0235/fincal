# Duplicate tools: what was merged, and what needs the owner (2026-12-06)

Many tools are served at two or three URLs: `/insurance/…` and `/insurance-tools/…`, `/corporate/…` and `/corporate-finance/…`, `/invoice-generator-business/…` and `/invoicing-tools/…`, and `/tools/X` next to `/calculators/X`. Each extra copy splits links and relevance between URLs that compete with each other.

`node growth/duplicates.mjs` finds every group and records:
- which URLs Google has indexed (from `live-urls.json`);
- how alike the code is: identifier overlap, where 1.00 means the same code and about 0.3 means unrelated pages.

It writes the full table to [`duplicate-tools.csv`](duplicate-tools.csv) and the redirect rules to `src/data/redirects/duplicate-redirects.json`. CI checks that the rules are current, that every target is a real page, and that no indexed URL is redirected.

## Done in this release: 63 URLs redirected (31 rules)
A copy is redirected only when **Google never indexed it** and its code is **at least 60% the same** as the copy kept. These redirects move no ranking signals.

- **The copy kept:** the indexed one; if neither is, the one the site links to.
- **Folders merged:**
  - `/corporate/*` into `/corporate-finance/*`
  - `/insurance/*` into `/insurance-tools/*` (except the ULIP calculator, which goes the other way to its readable slug)
  - `/invoice-generator-business/*` into `/invoicing-tools/*`
  - squashed or letter-split slugs into their readable twin, e.g. `/tax-tools/i-t-r-form-type-helper/` → `/tax-tools/itrform-type-helper/`

No page files were deleted; a redirect runs before the page.

## Needs the owner: groups where more than one URL is indexed
Redirecting an indexed URL moves its rankings, so these wait for your decision. For each pair, Search Console → Performance → Pages shows which URL gets the clicks.

**Recommendation:**
- Keep the URL with more clicks over the last 3 months.
- If clicks are close, keep the `/calculators/` URL, because the site's menus, search and sitemap link there.
- Then 301 the other one. Tell me the decisions and I'll add them to the redirect list.

| Indexed URL | Also indexed | Suggested keep |
|---|---|---|
| `/gst-tools/gst-calculator/` | `/calculators/gst-calculator/` | whichever has more clicks |
| `/tools/home-loan-calculator/` | `/calculators/home-loan-calculator/` | `/calculators/` |
| `/tools/personal-loan-calculator/` | `/calculators/personal-loan-calculator/` | `/calculators/` |
| `/tools/compound-interest-calculator/` | `/calculators/compound-interest-calculator/` | `/calculators/` |
| `/tools/retirement-calculator/` | `/calculators/retirement-calculator/` | `/calculators/` |
| `/tools/emergency-fund-calculator/` | `/calculators/emergency-fund-calculator/` | `/calculators/` |
| `/tools/net-worth-calculator/` | `/calculators/net-worth-calculator/` | `/calculators/` |
| `/loan-tools/prepayment-calculator/` | `/calculators/prepayment-calculator/` | `/calculators/` |
| `/insurance-tools/life-insurance-calculator/` | `/calculators/life-insurance-calculator/` | `/calculators/` |
| `/schemes-finder/` | `/calculators/schemes-finder/` | whichever has more clicks |
| `/tools/marketing/*`: 7 tools (poster maker, email signature, referral message, risk profiler, retirement scorecard, loan savings and education cost visualizers, tax bucket) | `/calculators/<same>/` | `/calculators/` |

## Not urgent: same name, different page
These share a name, but the code is mostly different, or one side is the `/calculators/[id]` dispatcher, which can't be compared automatically. Each one should be opened and compared before any merge:
- **EMI copies:** `/loan-tools/emicalculator/`, `/loan-tools/e-m-i-calculator/` and three `/learn/*/emicalculator/` pages. None are indexed; they likely belong under `/calculators/emi-calculator/`.
- **Other unindexed `/tools/` vs `/calculators/` pairs:** `/tools/sipcalculator/`, `/tools/liquid-fund-calculator/`, `/calculators/income-tax-calculator/` (the real page is `/tools/income-tax-calculator/`), `/calculators/budget-calculator/` and others; see the CSV.
- **Festival pages:** `/festival/*` vs `/festival-tools/*`. Only 17–18% the same, so they are different pages under the same name.
- **Root-level copies:** `/debt-payoff-calculator/`, `/monthly-budget-planner/`, `/xirrcalculator/`, `/insurance/`, `/personal-finance/`.

## Hub pages
- **Nine hub stubs now redirect permanently (308), with the trailing slash so there's no extra hop:** `/insurance/`, `/corporate/`, `/festival/`, `/gold/`, `/religious/`, `/personal-finance/`, `/stamp-duty/`, `/excel-tools/`, `/gk/`. Before, they used a temporary 307, which tells Google to keep the old URL.
- **Left as it is, owner decision:** `/invoicing-tools/` is indexed but temporarily redirects to `/invoice-generator-business/`, which is not indexed. The invoice tools themselves now live under `/invoicing-tools/`.
  - **Suggestion:** serve the hub at `/invoicing-tools/` and redirect `/invoice-generator-business/` to it, so the hub and its tools share one folder.
  - This moves an indexed URL, so it waits for your OK.

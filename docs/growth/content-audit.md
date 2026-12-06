# Blog content audit (2026-12-06)

**Status:** proposal. Nothing has been deleted, noindexed or redirected. Each action below needs the owner's sign-off. Indexed pages are never removed without it.

- **Data:** one row per post in [`content-audit.csv`](content-audit.csv).
- **Script:** `growth/content-audit.ts`. It only reads; it changes no content.
- **Re-run:**

```bash
npx esbuild growth/content-audit.ts --bundle --platform=node --format=esm --alias:@=./src --outfile=/tmp/ca.mjs --log-level=error && node /tmp/ca.mjs
```

## How posts were scored
- **Words:** title, excerpt and body blocks.
- **Topic fit:** finance terms per 100 words, in English and Hindi. A post under 1.5 is flagged for review.
- **Near-duplicates:** titles sharing 80% or more of their words, with years ignored. The longer post is the proposed keeper.
- **Stale year:** a title naming 2024 or earlier.
- **Indexed:** whether the URL is in the indexed list (`live-urls.json`).

## Results: 826 posts (17 duplicate slugs in the data were skipped)

| Proposed action | Posts | Indexed | What it means |
|---|---|---|---|
| keep | 714 | | No issue found by these checks |
| update | 43 | | Title names 2024 or earlier. Check the rules and figures, then update the title. |
| improve | 11 | 11 | Indexed, but under 300 words. Expand rather than remove. |
| noindex or improve | 31 | 0 | Not indexed and mostly empty. Most are Excel-guide stubs with `content: []`, about 40 words. |
| merge | 2 | 2 | Near-duplicate titles; see below. |
| review: off-topic | 25 | 19 | Few finance terms; see below. |

### Decisions needed
1. **31 empty Excel stubs:** add `noindex` until each has a real guide. None are indexed, so this removes nothing from Google.
2. **About 9 general news posts:** "BREAKING / SHOCKING" items on the Independence Day speech, the Trump–Putin summit, the J&K cloudburst, the Pakistan floods, Humayun's Tomb, Khalistan protests, Operation Sindoor, quantum computing and the Mars mission. They are indexed but off-topic for a finance site. Their clickbait headlines can hurt how Google judges the whole site's quality. **Recommendation:** noindex, or 301 each to the closest finance hub. Owner decision because they are indexed.
3. **Other off-topic flags:** commodity, forex and IPO trading posts, the Aadhaar guide, and the ITI skilling guide. These are false positives or borderline. **Recommendation:** keep.
4. **Merges:** check each pair before any redirect.
   - `/blog/explosive-sectors-indian-stock-market-watch-expert-analysis/` and `/blog/explosive-sectors-indian-stock-market-watch-analysis/` look like true duplicates.
   - `/blog/equity-investment-for-beginners/` → `/blog/stock-market/` is less certain. Read both first.
5. **43 "update" posts:** these go to the formula and fact review queue. No figures will be changed without a source.

### Limits
- Traffic is not part of the score. GSC page data isn't in the repo, because it's public. Before acting on the off-topic or merge lists, check clicks in GSC; a post with real clicks should be kept and improved.
- Topic fit is a keyword count. It's good enough to rank posts for review, not to make decisions on its own.

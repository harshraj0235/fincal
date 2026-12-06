# Titles, descriptions and canonicals (2026-12-06)

## What was wrong
- **Generic metadata:** 603 pages, 234 of them indexed, shared one template description ("Explore X on MoneyCal, India's most comprehensive financial tools and calculators platform."). Their titles were built from folder names ("GSTCalculator", "Ipo Detail"). Google shows its own snippet for such pages, or treats them as near-duplicates.
- **Doubled brand:** 754 titles ended in "| MoneyCal" or "| MoneyCal India", and the site's title template adds "| MoneyCal.in" again. Results read "Holi Date Calculator | MoneyCal India | MoneyCal.in".
- **GST canonicals:** all 26 GST tools named an old `/gst/…` URL as canonical. Those URLs only redirect back, so Google was told the real page was somewhere else.
- **Unverifiable claims:** the site-wide description and the homepage claimed "India's #1 free financial platform".

## What changed
- **368 generic pages:**
  - Each page was opened in a browser, and its own H1 and first substantial paragraph became the title and description.
  - No new text was written. Emoji were removed, and years before 2026 were dropped from titles.
  - **72 were put back** to the old text because the paragraph didn't match the H1 (for example, a vacation planner whose first paragraph came from a home-loan widget).
  - **Net: 296 pages** have page-specific metadata.
- **Brand suffix** removed from 754 page titles; the template adds "| MoneyCal.in" once.
- **GST canonicals** now point at each page's own URL.
- **Site and homepage descriptions** are now factual; the homepage tax year is FY 2026-27.

## Still generic: 307 pages, 116 indexed
Listed in [`generic-metadata-remaining.csv`](generic-metadata-remaining.csv). Most have no H1, render nothing useful without user input, or share an H1 with another page, which makes them duplicate candidates. They belong in the content audit (keep and write real copy, merge, or noindex) rather than getting auto-generated text.

# MoneyCal Autonomous Growth Engine — Claude Code Skill

This package installs a Claude Code skill that makes Claude act as MoneyCal.in's CTO, technical SEO lead, finance research editor, and growth analyst.

## Install

Copy `.claude/skills/moneycal-cto/` into the root of the MoneyCal repository.

Then open Claude Code in that repository and run:

```text
/moneycal-cto
```

If slash-command discovery differs in your Claude Code version, ask Claude Code to read `.claude/skills/moneycal-cto/SKILL.md` and follow it.

## Important

- The skill is the operating instruction set; it does not itself run every two hours.
- Claude Code must inspect the existing repo and implement a scheduler (GitHub Actions or server cron) to make it recurring.
- First run is read-only. It should audit the repository/site and produce a plan before modifying production.
- Google Search Console access requires you to authorize OAuth and verify the property.
- Default mode is draft-only. Human approval is required for financial/tax/investment content, formula changes, page removals, redirects, noindex, and production deploys.
- No tool can guarantee first position, indexing, Discover placement, or one million visits.

## Included

- `SKILL.md`: main CTO operating system
- `references/automation-architecture.md`: scheduler and architecture blueprint
- `references/gsc-setup.md`: Google Search Console authorization
- `references/editorial-checklist.md`: financial content quality gate
- `references/opportunity-scoring.md`: evidence-based topic scoring

## First instruction to Claude Code

```text
Read the MoneyCal CTO skill completely. Inspect this repository and the live
MoneyCal.in site in read-only mode. Do not publish, delete, redirect, noindex,
change formulas, or deploy. Report the detected stack, URL inventory, technical
SEO baseline, calculator risks, GSC integration status, top 10 evidence-backed
opportunities, and a 30/60/90-day plan. Then propose the safest two-hour
automation architecture for this exact repository.
```

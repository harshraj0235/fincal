// Claude API calls for research briefs, drafts and an independent fact-check pass.
// Requires ANTHROPIC_API_KEY (or another credential the SDK resolves). Without one, the cycle
// still discovers, scores and audits, and simply skips research/drafting.
import Anthropic from '@anthropic-ai/sdk';

const FALLBACK_BETA = 'server-side-fallback-2026-07-01';

export function claudeConfigured(env = process.env) {
  return Boolean(env.ANTHROPIC_API_KEY || env.ANTHROPIC_AUTH_TOKEN);
}

let _client;
function client() {
  _client ??= new Anthropic({ maxRetries: 3, timeout: 15 * 60 * 1000 });
  return _client;
}

const EDITORIAL_RULES = `You work for MoneyCal.in, an Indian personal-finance and calculator site. Hard rules:
- Indian finance is high-stakes (YMYL). Never invent rates, slabs, limits, dates, circulars, eligibility rules, statistics, quotes, authors or credentials.
- Prefer primary sources: rbi.org.in, sebi.gov.in, incometax.gov.in, incometaxindia.gov.in, cbic-gst.gov.in, gstcouncil.gov.in, finmin.nic.in, pib.gov.in, indiabudget.gov.in, egazette.gov.in, epfindia.gov.in, pfrda.org.in, irdai.gov.in, npci.org.in, indiapost.gov.in, nsdl/nse/bse/amfi. Label anything else as secondary.
- Distinguish current rules, proposed rules and old rules, with effective dates.
- No individualized investment, tax or credit advice; no predictions of prices or returns; no hype, urgency or clickbait.
- Do not copy or closely paraphrase competitor articles.`;

async function run({ model, effort, system, prompt, tools, maxTokens = 32000 }) {
  const messages = [{ role: 'user', content: prompt }];
  let container;
  let response;
  for (let i = 0; i < 6; i++) {
    const params = {
      model,
      max_tokens: maxTokens,
      system,
      messages,
      thinking: { type: 'adaptive' },
      output_config: { effort },
      betas: [FALLBACK_BETA],
      fallbacks: 'default',
      ...(tools ? { tools } : {}),
      ...(container ? { container } : {}),
    };
    response = await client().beta.messages.stream(params).finalMessage();
    if (response.container?.id) container = response.container.id;
    if (response.stop_reason !== 'pause_turn') break;
    messages.push({ role: 'assistant', content: response.content });
  }
  if (response.stop_reason === 'pause_turn') throw new Error('Claude turn still paused after 6 resumes');
  if (response.stop_reason === 'refusal') throw new Error(`Claude declined (${response.stop_details?.category ?? 'unknown'})`);
  if (response.stop_reason === 'max_tokens') throw new Error('Claude response hit max_tokens');
  const text = response.content.filter((b) => b.type === 'text').map((b) => b.text).join('\n');
  return { text, usage: response.usage, model: response.model };
}

export function extractJson(text) {
  const fenced = [...text.matchAll(/```json\s*([\s\S]*?)```/g)].map((m) => m[1]);
  const candidates = fenced.length ? fenced.reverse() : [text.slice(text.indexOf('{'), text.lastIndexOf('}') + 1)];
  for (const c of candidates) {
    try { return JSON.parse(c); } catch { /* try next */ }
  }
  throw new Error('No parseable JSON object in Claude response');
}

const webSearch = (maxUses) => [{ type: 'web_search_20260318', name: 'web_search', max_uses: maxUses, user_location: { type: 'approximate', country: 'IN', timezone: 'Asia/Kolkata' } }];

export async function researchBrief(opportunity, { config, today, existingPages }) {
  const prompt = `Today is ${today} (India). Research this opportunity for MoneyCal.in and decide whether it deserves a page or an update.

Opportunity: ${JSON.stringify({ topic: opportunity.topic, kind: opportunity.kind, evidence: opportunity.evidence, link: opportunity.link, gsc: opportunity.gsc }, null, 2)}

Existing MoneyCal pages that may already cover it (title — path):
${existingPages.map((p) => `- ${p.title} — ${p.path}`).join('\n') || '- (none found)'}

Steps: search the web, open primary sources, confirm dates/applicability/effective dates, cross-check critical facts with a second authoritative source. Reject the topic if facts cannot be verified, if it is not useful to Indian readers' money decisions, or if an existing page already covers it adequately (then recommend updating that page).

Return ONLY a \`\`\`json block with:
{"decision":"proceed"|"reject","reject_reason":string|null,"recommended_action":"new-page"|"update-existing"|"none","existing_path":string|null,
"user_problem":string,"target_audience":string,"intent":"informational"|"transactional"|"tool"|"news",
"primary_keyword":string,"long_tail_variants":[string],"content_gap":string,
"sources":[{"url":string,"publisher":string,"title":string,"published_at":string|null,"effective_date":string|null,"official":boolean,"supports":string}],
"key_facts":[{"claim":string,"value":string,"source_url":string,"as_of":string}],
"current_vs_proposed":string,"open_questions":[string]}
Do not include search volume, keyword difficulty or traffic numbers unless a named provider supplied them — say "unknown".`;
  const { text, usage, model } = await run({ model: config.model.id, effort: config.model.effort_research, system: EDITORIAL_RULES, prompt, tools: webSearch(config.model.max_searches_per_research ?? 8) });
  return { brief: extractJson(text), usage, model };
}

export async function writeDraft(opportunity, brief, { config, today, linkTargets }) {
  const prompt = `Today is ${today}. Write an original MoneyCal.in article from this verified research brief.

Brief:
${JSON.stringify(brief, null, 2)}

Internal pages you may link to (use relative paths exactly as listed, only where they genuinely help):
${linkTargets.map((l) => `- ${l.title}: ${l.path}`).join('\n')}

Requirements:
- Answer the reader's question in the first paragraph. Explain with India-specific worked examples, assumptions, limitations and edge cases.
- Use ONLY facts in key_facts. Every ₹ amount and percentage in the body must appear in fact_ledger: either with the source_url it came from, or (for worked-example arithmetic) with a "derivation" showing the calculation.
- Markdown body with ## sections, no H1 (the page renders the title), no FAQ schema, no author bio, no images.
- Include a short "Sources" section listing the sources, and end with a one-line general-information disclaimer (not investment/tax advice; consult a qualified professional).
- Title ≤ 65 characters, accurate, no clickbait. meta_description 120–155 characters.

Return ONLY a \`\`\`json block:
{"title":string,"slug":string,"meta_description":string,"summary_answer":string,"primary_keyword":string,"as_of":"YYYY-MM-DD",
"body_markdown":string,"sources":[{"url":string,"publisher":string,"title":string,"published_at":string|null}],
"fact_ledger":[{"claim":string,"value":string,"source_url":string|null,"derivation":string|null}],"internal_links":[string]}`;
  const { text, usage, model } = await run({ model: config.model.id, effort: config.model.effort_writing, system: EDITORIAL_RULES, prompt });
  return { draft: extractJson(text), usage, model };
}

export async function factCheck(draftMeta, body, { config, today }) {
  const prompt = `Today is ${today}. You are MoneyCal's independent fact-checker. Verify this draft against its cited sources and other primary sources (search the web). Check every rate, slab, limit, date, eligibility rule and calculation; recompute worked examples. Flag anything unsupported, outdated, mis-dated, misleading, or advice-like.

Draft metadata: ${JSON.stringify({ title: draftMeta.title, as_of: draftMeta.as_of, sources: draftMeta.sources, fact_ledger: draftMeta.fact_ledger }, null, 2)}

Draft body:
${body}

Return ONLY a \`\`\`json block: {"verdict":"pass"|"fail","issues":[{"claim":string,"problem":string,"fix":string,"severity":"critical"|"major"|"minor"}],"checked_sources":[string]}
Use "fail" if there is any critical or major issue.`;
  const { text, usage, model } = await run({ model: config.model.id, effort: config.model.effort_factcheck, system: EDITORIAL_RULES, prompt, tools: webSearch(config.model.max_searches_per_factcheck ?? 10) });
  return { review: extractJson(text), usage, model };
}

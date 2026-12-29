# Vibemath catalog refresh — December 2026

Technical implementation plan for bringing the calculator back to a dated, source-backed market snapshot.

- Repo: `vibemath`
- Branch: `feat/dec-2026-catalog-refresh`
- Status: awaiting approval. Do not implement until this plan and the wireframes are accepted.
- Snapshot date for listed prices: **29 Dec 2026**
- Wireframes: [`docs/designs/CATALOG_REFRESH_WIREFRAMES.svg`](designs/CATALOG_REFRESH_WIREFRAMES.svg)

## Goal

Restore Vibemath as a trustworthy AI-coding economics calculator:

1. A first visit must load the real defaults, not zeros.
2. Subscriptions, models, APIs, owned hardware, and rented GPUs must match public December 2026 offers.
3. Billing meters must match how vendors actually charge.
4. The UI must show a visible **Prices as of** date and a changelog entry for this refresh.

Out of scope unless separately approved: TypeScript 7, ESLint 10, lucide-react 1.x, and other package-major upgrades.

## Current failure

Live [vibemath.dev](https://vibemath.dev/) hydrates every numeric control to `0` on a visit with no query string. `parseNumber` treats `Number(null)` as `0`, so missing params overwrite defaults. Share links that already contain compact state still work. Tests only hydrate URLs that already contain values.

The catalog on `origin/main` is the 25 Mar 2026 snapshot: Cursor on-demand units, Copilot premium requests, Windsurf prompt credits, Opus 4.6 / GPT-5.4 / Gemini 3.1 Pro, and March GPU rates.

## Design decisions

### 1. Hydration

- `parseNumber` returns the fallback when the value is `null`, `''`, or non-finite.
- A visit with no `s` param and no legacy numeric params keeps store defaults.
- Compact share links keep working.
- Unknown or retired model IDs map to the new default model (`claude-opus-5-6`).
- Add tests for empty search, empty `s`, and a retired model ID.

### 2. Subscription meters

Keep the existing three quota types. Map each vendor to the meter its public docs actually use.

| Vendor | Chart treatment | Why |
|---|---|---|
| Copilot Pro / Pro+ / Max | Solid, `monthly_budget_usd` | GitHub AI Credits, 1 credit = $0.01. Completions stay unlimited and are out of the token meter. Chat/agent usage draws credits. |
| Grok Build Plus / Premium / Super / Ultra | Dashed, `soft_fair_use`, weekly | Paid plans include a weekly first-party pool. Public docs do not publish a stable token cap. Premium+ third-party models bill at API list from prepaid credit, from the first request. |
| Legacy Cursor Pro / Pro+ / Ultra | Hidden by default, optional toggle | Still valid for existing subscribers. New buyers cannot purchase them. |
| Claude Pro / Max / Ultra | Dashed, `soft_fair_use` | Rolling 5-hour and weekly limits. Ultra has no 5-hour cap for verified accounts. |
| ChatGPT Plus / Pro | Dashed, `soft_fair_use` | Codex is included. Public docs give ranges, not a hard monthly token cap. |
| Devin Desktop Pro / Max | Dashed, `soft_fair_use` | Daily/weekly quota, overage at API prices. No public hard monthly token cap. |
| Antigravity / Google AI Pro and Ultra | Dashed, `soft_fair_use` | 5-hour and weekly limits. |

Hide-soft-quota default stays **on**. That means the default chart will show Copilot as the solid subscription family, plus APIs, hardware, and rentals. Soft-quota tools remain one toggle away. This is more honest than inventing token caps.

Copy that still says Cursor/Copilot charge per request must be rewritten.

### 3. API blends

Keep one blended `$ / 1M tokens` per API row. Document the blend as **90% input / 10% output**, no cache, standard short-context rates.

Proposed rows:

| Row | Source model | Input | Output | Blend |
|---|---|---|---|---|
| OpenAI flagship | GPT-6.3 Astra | $8 | $40 | $11.20 |
| OpenAI daily driver | GPT-6.2 Sol | $2 | $10 | $2.80 |
| Anthropic daily driver | Claude Sonnet 5.6 | $2 | $10 | $2.80 |
| Anthropic flagship | Claude Opus 5.6 | $4 | $20 | $5.60 |
| Google daily driver | Gemini 4 Neon | $3 | $15 | $4.20 |
| Google flagship | Gemini 4 Carbon | $4 | $20 | $5.60 |
| Grok first-party | Grok 4.7 | $2 | $6 | $2.40 |
| DeepSeek value | DeepSeek V4.1 Flash, peak cache-miss | $0.30 | $1.20 | $0.39 |

Drop the old OpenRouter `$2.80` mix unless a dated OpenRouter basket is rebuilt during implementation. Prefer first-party list prices.

Sources:

- OpenAI: https://developers.openai.com/api/docs/pricing
- Anthropic: https://platform.claude.com/docs/en/about-claude/pricing
- Gemini: https://ai.google.dev/gemini-api/docs/pricing
- Grok Build: https://cursor.com/docs/models-and-pricing
- DeepSeek: https://api-docs.deepseek.com/quick_start/pricing

### 4. Coding models

Replace the March list. Rank API models first, then local models that people can actually run.

Proposed ranking, with provisional productivity multipliers. These multipliers are judgment, not vendor claims, and should stay labeled that way in the UI.

API / both:

1. GPT-6.3 Astra — 1.00
2. Claude Opus 5.6 — 1.00
3. Gemini 4 Carbon — 0.98
4. Claude Sonnet 5.6 — 0.96
5. Gemini 4 Neon — 0.95
6. GPT-6.2 Sol — 0.93
7. Grok 4.7 — 0.90
8. DeepSeek V4.1 Flash — 0.88, both, local only with large memory

Self-hosted:

9. Qwen4-35B-A3B — 0.86, ~48 GB
10. Qwen3.8-27B — 0.84, ~24 GB
11. Qwen3-Coder-Next — 0.80, ~46–96 GB depending on quant
12. Gemma 4 12B — 0.70, ~16 GB
13. Qwen2.5-Coder 7B — 0.50, ~8 GB

Drop Code Llama, StarCoder2, Llama 3.2 8B, DeepSeek Coder V2, and Llama 4 70B coding.

Default selected model: `claude-opus-5-6`.

### 5. Home hardware

Keep the same cost model: monthly amortization plus electricity for hours used.

Mac list prices from Apple US, 29 Dec 2026:

- Mac mini M5 Pro 64GB / 512GB: **$2,699**
- Mac Studio M5 Max 128GB / 512GB: **$5,099**
- Mac Studio M5 Ultra 256GB / 1TB: **$9,499**

Drop the old `$1,499` 64GB mini and `$6,999` 192GB Ultra. Those configs are no longer the current Apple SKUs.

PC rigs: during implementation, record a dated bill of materials:

- GPU street price from a named US retailer
- Remainder of the rig as a documented allowance, shown in the changelog

Do not keep the `$4,800` RTX 5090 rig. US street price for a new 5090 card alone was about **$7,000** on 25–29 Dec 2026.

Keep a used 3090 / 4090 path, because those cards still matter for local coding. Reprice them from dated sold/street reads, not March numbers.

### 6. Rented GPUs

Use on-demand list prices, US where the vendor publishes them. Label marketplace medians as typical, not guaranteed.

Checked 29 Dec 2026:

| Row | Rate | Source |
|---|---|---|
| AWS H100 p5.4xlarge | $6.88/GPU-hr | AWS public price, us-east-1 |
| Azure H100 NC40ads v5 | $6.98/GPU-hr | Azure retail, eastus |
| GCP H100 a3-highgpu-8g | ~$11.06/GPU-hr | GCP list, Dec 2026 reads; re-check vendor page at implement time |
| RunPod H100 PCIe | $2.89/hr | runpod.io/pricing, updated 15 Dec 2026 |
| RunPod H100 SXM | $4.39/hr | same |
| RunPod H200 | $5.29/hr | same |
| RunPod B200 | $8.99/hr | same |
| RunPod A100 SXM | $2.19/hr | same |
| RunPod L40S | $1.09/hr | same |
| Lambda H100 SXM 1x | $4.89/hr | lambda.com/pricing |
| Lambda B200 1x | $7.99/hr | same |
| Vast.ai H100 SXM median | $2.53/hr | vast.ai/pricing live board |
| Vast.ai H200 median | $3.98/hr | same |
| Vast.ai B200 median | $7.50/hr | same |

Replace GCP L4 and Azure A100 as the default hyperscaler rows. Add B200. Drop GPUaaS India wholesale unless the public page can be re-verified on implementation day. Re-check Nebius before keeping those rows.

### 7. UI

Follow [`docs/designs/CATALOG_REFRESH_WIREFRAMES.svg`](designs/CATALOG_REFRESH_WIREFRAMES.svg).

Required visible changes:

- Header badge: `Prices as of 29 Dec 2026`
- Default controls show real defaults after the hydration fix
- Subscription cards use current plan names and meters
- Soft-quota explanation matches the new meters
- Model list and hardware “Runs” column use the new catalog
- Recent changes gets a 29 Dec 2026 entry
- Meta description, README, and `llms.txt` stop describing March product names as current

No new routes. Keep the existing single-page calculator.

## Implementation sequence

1. Fix hydration and add store tests.
2. Extend catalog types only if needed. Prefer existing quota types.
3. Replace `pricing.ts` data and changelog.
4. Update calculator tests that assert Cursor units or Copilot premium requests.
5. Update App copy, model IDs, README, `index.html`, `llms.txt`.
6. Run lint and tests.
7. Verify in the browser: first visit defaults, Copilot solid lines, hide-soft toggle, share URL, mobile layout.

## Test cases

Store:

- Empty search keeps `targetLines = 30000`, `tokensPerLine = 3500`, `amortizationYears = 3`.
- Legacy query params still hydrate.
- Compact share round-trip preserves state.
- Retired model ID falls back to the default model.

Calculator:

- Claude Pro stays `$20` across output, dashed.
- Copilot Pro uses included credit budget, then `$0.01` overage.
- Soft-quota hide removes Claude, ChatGPT, Devin, Antigravity, and Grok Build.
- API cost uses the new blends.
- Home hardware monthly cost uses the new purchase prices.

UI:

- First load of `/` shows 30,000 LOC, not 0.
- Header shows the as-of date.
- Subscription cards name Copilot Max, Grok Build, ChatGPT, and Devin Desktop.

## Approval needed

Please confirm or edit these points before coding:

1. Soft-quota plans stay dashed, and hide-soft stays on by default.
2. Legacy Cursor plans stay in the catalog but hidden unless requested.
3. API blends use 90/10 input/output.
4. Package upgrades stay out of this change.
5. Wireframes are acceptable for the UI copy and layout changes.

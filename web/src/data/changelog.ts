/** Human-edited log of pricing & provider updates (newest first). */

export type PricingChangelogEntry = {
  /** ISO date YYYY-MM-DD */
  date: string
  items: string[]
}

export function formatChangelogDate(isoDate: string): string {
  const d = new Date(`${isoDate}T12:00:00Z`)
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}

export const pricingChangelog: PricingChangelogEntry[] = [
  {
    date: '2026-12-29',
    items: [
      'Catalog refresh: Grok Build Plus/Premium/Super/Ultra, GitHub Copilot Pro/Pro+/Max, Claude Pro/Max/Ultra, ChatGPT Plus/Pro, Devin Desktop Pro/Max, and Antigravity Pro/Ultra. Legacy Cursor plans stay available behind a hide toggle.',
      'Quota fix: Corrected GitHub Copilot to use included AI credit budgets ($15/$70/$200) at a $2.80/M reference blend, rather than request counts.',
      'Models: Default to Claude Opus 5.6. Added GPT-6.3 Astra, Gemini 4 Carbon, and Grok 4.7; dropped retired 2025/early-2026 model IDs.',
      'Discovery: Added agent catalogs, MCP server card, markdown homepage negotiation, and WebMCP tools.',
      'Hardware: Updated Mac list prices (M5 Pro/Max/Ultra). RTX 5090 rig is $8,500: about $7,000 US street for the card plus a $1,500 dated remainder for the rest of the machine. Used 4090/3090 rigs repriced from late-December street reads.',
      'Infrastructure: Refreshed AWS, Azure, GCP, RunPod, Lambda, and Vast.ai on-demand rates from public Dec 2026 sources.',
      'Bugfix: Fixed hydration logic where first-visit defaults were incorrectly overwritten by zeros.',
    ],
  },
  {
    date: '2026-03-25',
    items: [
      'Marketplace: added RunPod H100 PCIe 80GB ($1.99/hr) and RunPod H200 141GB ($3.59/hr) from runpod.io/gpu-pricing.',
      'Marketplace: added Nebius HGX H100 ($2.95/GPU-hr) and HGX H200 ($3.50/GPU-hr) from nebius.com/prices.',
      'Marketplace: Lambda H100 SXM 80GB updated to $3.99/GPU-hr (lambda.ai instance pricing, Apr 2026 effective date on site).',
      'Marketplace: added GPUaaS H200 bare metal India (~$1.85/hr) as a wholesale-style reference (gpuaas.com).',
      'Labels: RunPod A100 clarified as SXM 80GB; Vast.ai A100 marked “(typical)” — live host rates vary; AWS H100 labeled as p5.4xlarge / GPU.',
    ],
  },
]

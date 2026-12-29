export type CostCategory =
  | 'subscription'
  | 'api'
  | 'home-hardware'
  | 'hyperscaler'
  | 'marketplace'

export type SubscriptionOffering = {
  id: string
  name: string
  provider: string
  tier: string
  category: 'subscription'
  monthlyPriceUsd: number
  color: string
  lineStyle?: 'solid' | 'dashed'
  quota:
    | {
        quotaType: 'monthly_budget_usd'
        includedBudgetUsd: number
        referenceApiUsdPerMillionTokens: number
        resetCycle: 'monthly'
      }
    | {
        quotaType: 'monthly_units'
        unitLabel: string
        includedUnits: number
        estimatedTokensPerUnit: number
        overageUsdPerUnit: number
        resetCycle: 'monthly'
      }
    | {
        quotaType: 'soft_fair_use'
        note: string
        resetCycle: 'rolling_5h' | 'weekly' | 'monthly'
      }
}

export type ApiOffering = {
  id: string
  name: string
  category: 'api'
  blendedUsdPerMillionTokens: number
  color: string
}

export type HomeHardwareOffering = {
  id: string
  name: string
  category: 'home-hardware'
  purchasePriceUsd: number
  powerWatts: number
  color: string
  /** VRAM or unified memory (GB) for self-hosted model capacity. Used to show which models each device can run. */
  vramGb?: number
}

/** Coding model ranked by vibe-coder consensus (best → worst). minVramGb = typical VRAM needed for 4-bit/8-bit self-hosted. */
export type CodingModel = {
  id: string
  name: string
  /** Typical min VRAM (GB) for self-hosted; omit for API-only. */
  minVramGb?: number
  /** API-only, self-hosted, or both. */
  availability: 'api' | 'self-hosted' | 'both'
  /** Productivity multiplier (1.0 = baseline SOTA). Weaker models require more iterations (lower multiplier). */
  productivityMultiplier: number
}

export type RentalOffering = {
  id: string
  name: string
  category: 'hyperscaler' | 'marketplace'
  hourlyRateUsd: number
  color: string
}

export type Offering =
  | SubscriptionOffering
  | ApiOffering
  | HomeHardwareOffering
  | RentalOffering

export const productivityTemplates = [
  { id: 'careful', label: 'Careful shipping', linesPerHour: 250, helper: 'Reviewed, accepted LOC/hour' },
  { id: 'strong', label: 'Strong AI pair', linesPerHour: 700, helper: 'Single lane, heavy agent assistance' },
  { id: 'vibe', label: 'Vibe sprint', linesPerHour: 1800, helper: 'High-output scaffold and refactor mode' },
] as const

export const parallelWorkstreamMultipliers = {
  1: 1,
  2: 1.75,
  3: 2.4,
  4: 3,
  5: 3.45,
} as const

export const complexityMultipliers = {
  simple: 1800,
  medium: 7000,
  complex: 18000,
} as const

/**
 * Token usage per net line of code (including context).
 * Real usage is dominated by context: files, chat history, tools. Output is ~25–40 tokens/line.
 * Sources: Claude Code ~78K tokens/request, ~500 tokens output (166:1 input:output); Cursor 50K+ for agent runs.
 */
export const tokenUsageTemplates = [
  {
    id: 'output-only',
    label: 'Output only (theoretical)',
    tokensPerLine: 40,
    helper: '~25–40 tokens/line for generated code only. Ignores context; underestimates real cost.',
  },
  {
    id: 'tight',
    label: 'Tight context',
    tokensPerLine: 800,
    helper: 'Small edits, few files in context. ~5–20K tokens per request.',
  },
  {
    id: 'normal',
    label: 'Normal (single file + chat)',
    tokensPerLine: 3500,
    helper: 'Typical Cursor/Claude session. Research: ~78K tokens/request, ~15–20 net LOC per request.',
  },
  {
    id: 'heavy',
    label: 'Heavy context (multi-file, agent)',
    tokensPerLine: 7800,
    helper: 'Large context, agent exploration. ~78K+ per request, ~10 net LOC per request.',
  },
  {
    id: 'max',
    label: 'Max (100K context, few lines)',
    tokensPerLine: 12000,
    helper: '100K context consumed while adding ~10 lines.',
  },
  {
    id: 'heavy-cursor-real',
    label: 'Heavy Cursor (Vibe Mode)',
    tokensPerLine: 20000,
    helper: 'High-volume usage, context-heavy agent runs.',
  },
  {
    id: 'maximum-agent',
    label: 'Vibe God (1.1B tok/mo)',
    tokensPerLine: 36000,
    helper: 'Real data: 1.1B tokens / 30k LOC. Context-heavy agent prompting (Opus/Sonnet mix).',
  },
] as const

export const subscriptions: SubscriptionOffering[] = [
  {
    id: 'grok-build-plus',
    name: 'Grok Build Plus',
    provider: 'Grok Build',
    tier: 'Plus',
    category: 'subscription',
    monthlyPriceUsd: 8,
    color: '#4de8ff',
    lineStyle: 'dashed',
    quota: {
      quotaType: 'soft_fair_use',
      note: 'Weekly first-party usage pool. Third-party models bill at API list.',
      resetCycle: 'weekly',
    },
  },
  {
    id: 'grok-build-premium',
    name: 'Grok Build Premium',
    provider: 'Grok Build',
    tier: 'Premium',
    category: 'subscription',
    monthlyPriceUsd: 30,
    color: '#72f1ff',
    lineStyle: 'dashed',
    quota: {
      quotaType: 'soft_fair_use',
      note: 'Higher weekly pool than Plus. Includes priority access.',
      resetCycle: 'weekly',
    },
  },
  {
    id: 'grok-build-super',
    name: 'Grok Build Super',
    provider: 'Grok Build',
    tier: 'Super',
    category: 'subscription',
    monthlyPriceUsd: 100,
    color: '#9af4ff',
    lineStyle: 'dashed',
    quota: {
      quotaType: 'soft_fair_use',
      note: 'Weekly first-party usage pool between Premium and Ultra.',
      resetCycle: 'weekly',
    },
  },
  {
    id: 'grok-build-ultra',
    name: 'Grok Build Ultra',
    provider: 'Grok Build',
    tier: 'Ultra',
    category: 'subscription',
    monthlyPriceUsd: 200,
    color: '#b8fbff',
    lineStyle: 'dashed',
    quota: {
      quotaType: 'soft_fair_use',
      note: 'Highest weekly pool. Replaces Cursor Ultra naming.',
      resetCycle: 'weekly',
    },
  },
  {
    id: 'copilot-pro',
    name: 'GitHub Copilot Pro',
    provider: 'GitHub Copilot',
    tier: 'Pro',
    category: 'subscription',
    monthlyPriceUsd: 10,
    color: '#9a7cff',
    quota: {
      quotaType: 'monthly_budget_usd',
      includedBudgetUsd: 15,
      referenceApiUsdPerMillionTokens: 2.8,
      resetCycle: 'monthly',
    },
  },
  {
    id: 'copilot-pro-plus',
    name: 'GitHub Copilot Pro+',
    provider: 'GitHub Copilot',
    tier: 'Pro+',
    category: 'subscription',
    monthlyPriceUsd: 39,
    color: '#c0a6ff',
    quota: {
      quotaType: 'monthly_budget_usd',
      includedBudgetUsd: 70,
      referenceApiUsdPerMillionTokens: 2.8,
      resetCycle: 'monthly',
    },
  },
  {
    id: 'copilot-max',
    name: 'GitHub Copilot Max',
    provider: 'GitHub Copilot',
    tier: 'Max',
    category: 'subscription',
    monthlyPriceUsd: 100,
    color: '#d0bfff',
    quota: {
      quotaType: 'monthly_budget_usd',
      includedBudgetUsd: 200,
      referenceApiUsdPerMillionTokens: 2.8,
      resetCycle: 'monthly',
    },
  },
  {
    id: 'claude-pro',
    name: 'Claude Pro',
    provider: 'Claude',
    tier: 'Pro',
    category: 'subscription',
    monthlyPriceUsd: 20,
    color: '#2dd4bf',
    lineStyle: 'dashed',
    quota: {
      quotaType: 'soft_fair_use',
      note: 'Rolling 5-hour and weekly limits across all surfaces.',
      resetCycle: 'rolling_5h',
    },
  },
  {
    id: 'claude-max',
    name: 'Claude Max',
    provider: 'Claude',
    tier: 'Max',
    category: 'subscription',
    monthlyPriceUsd: 100,
    color: '#92ffbd',
    lineStyle: 'dashed',
    quota: {
      quotaType: 'soft_fair_use',
      note: 'Higher rolling limits than Pro. No public hard monthly token cap.',
      resetCycle: 'rolling_5h',
    },
  },
  {
    id: 'claude-ultra',
    name: 'Claude Ultra',
    provider: 'Claude',
    tier: 'Ultra',
    category: 'subscription',
    monthlyPriceUsd: 200,
    color: '#d0ffd9',
    lineStyle: 'dashed',
    quota: {
      quotaType: 'soft_fair_use',
      note: 'Highest soft limit tier. Replaces Max 20x naming.',
      resetCycle: 'weekly',
    },
  },
  {
    id: 'chatgpt-plus',
    name: 'ChatGPT Plus',
    provider: 'OpenAI',
    tier: 'Plus',
    category: 'subscription',
    monthlyPriceUsd: 20,
    color: '#7fb4ff',
    lineStyle: 'dashed',
    quota: {
      quotaType: 'soft_fair_use',
      note: 'Includes Codex. Dynamic limits based on demand.',
      resetCycle: 'rolling_5h',
    },
  },
  {
    id: 'chatgpt-pro',
    name: 'ChatGPT Pro',
    provider: 'OpenAI',
    tier: 'Pro',
    category: 'subscription',
    monthlyPriceUsd: 100,
    color: '#9fc0ff',
    lineStyle: 'dashed',
    quota: {
      quotaType: 'soft_fair_use',
      note: 'Includes Codex. Higher usage than Plus, still without a public hard monthly token cap.',
      resetCycle: 'rolling_5h',
    },
  },
  {
    id: 'devin-desktop-pro',
    name: 'Devin Desktop Pro',
    provider: 'Devin',
    tier: 'Pro',
    category: 'subscription',
    monthlyPriceUsd: 20,
    color: '#f7b955',
    lineStyle: 'dashed',
    quota: {
      quotaType: 'soft_fair_use',
      note: 'Formerly Windsurf Pro. Daily and weekly usage quotas.',
      resetCycle: 'weekly',
    },
  },
  {
    id: 'devin-desktop-max',
    name: 'Devin Desktop Max',
    provider: 'Devin',
    tier: 'Max',
    category: 'subscription',
    monthlyPriceUsd: 200,
    color: '#ffd07a',
    lineStyle: 'dashed',
    quota: {
      quotaType: 'soft_fair_use',
      note: 'Higher daily and weekly quota than Pro. Overage at API prices.',
      resetCycle: 'weekly',
    },
  },
  {
    id: 'antigravity-pro',
    name: 'Antigravity Pro',
    provider: 'Antigravity',
    tier: 'Pro',
    category: 'subscription',
    monthlyPriceUsd: 19.99,
    color: '#ff77c8',
    lineStyle: 'dashed',
    quota: {
      quotaType: 'soft_fair_use',
      note: 'Google AI Pro. 5-hour and weekly limits; no public hard monthly token cap.',
      resetCycle: 'weekly',
    },
  },
  {
    id: 'antigravity-ultra',
    name: 'Antigravity Ultra',
    provider: 'Antigravity',
    tier: 'Ultra',
    category: 'subscription',
    monthlyPriceUsd: 99.99,
    color: '#ff9bd9',
    lineStyle: 'dashed',
    quota: {
      quotaType: 'soft_fair_use',
      note: 'Google AI Ultra rebranding. Higher priority pool than Pro.',
      resetCycle: 'rolling_5h',
    },
  },
  {
    id: 'cursor-pro-legacy',
    name: 'Legacy Cursor Pro',
    provider: 'Cursor',
    tier: 'Pro (Legacy)',
    category: 'subscription',
    monthlyPriceUsd: 20,
    color: '#4de8ff',
    quota: {
      quotaType: 'monthly_units',
      unitLabel: 'on-demand units',
      includedUnits: 50,
      estimatedTokensPerUnit: 1350000,
      overageUsdPerUnit: 1.2,
      resetCycle: 'monthly',
    },
  },
] as const

/**
 * Coding models vibe coders agree are ok-ish, best → worst.
 * Order reflects consensus quality (Dec 2026); minVramGb lets us map home hardware to "can run" models.
 */
export const DEFAULT_MODEL_ID = 'claude-opus-5-6'

export const vibeCoderModelsRanked: CodingModel[] = [
  { id: 'gpt-6-3-astra', name: 'GPT-6.3 Astra', availability: 'api', productivityMultiplier: 1.0 },
  { id: 'claude-opus-5-6', name: 'Claude Opus 5.6', availability: 'api', productivityMultiplier: 1.0 },
  { id: 'gemini-4-carbon', name: 'Gemini 4 Carbon', availability: 'api', productivityMultiplier: 0.98 },
  { id: 'claude-sonnet-5-6', name: 'Claude Sonnet 5.6', availability: 'api', productivityMultiplier: 0.96 },
  { id: 'gemini-4-neon', name: 'Gemini 4 Neon', availability: 'api', productivityMultiplier: 0.95 },
  { id: 'gpt-6-2-sol', name: 'GPT-6.2 Sol', availability: 'api', productivityMultiplier: 0.93 },
  { id: 'grok-4-7', name: 'Grok 4.7', availability: 'api', productivityMultiplier: 0.9 },
  { id: 'deepseek-v4-1-flash', name: 'DeepSeek V4.1 Flash', availability: 'both', minVramGb: 48, productivityMultiplier: 0.88 },
  { id: 'qwen4-35b-a3b', name: 'Qwen4-35B-A3B', availability: 'self-hosted', minVramGb: 48, productivityMultiplier: 0.86 },
  { id: 'qwen3-8-27b', name: 'Qwen3.8-27B', availability: 'self-hosted', minVramGb: 24, productivityMultiplier: 0.84 },
  { id: 'qwen3-coder-next', name: 'Qwen3-Coder-Next', availability: 'self-hosted', minVramGb: 46, productivityMultiplier: 0.8 },
  { id: 'gemma-4-12b', name: 'Gemma 4 12B', availability: 'self-hosted', minVramGb: 16, productivityMultiplier: 0.7 },
  { id: 'qwen-2-5-coder-7b', name: 'Qwen 2.5 Coder 7B', availability: 'self-hosted', minVramGb: 8, productivityMultiplier: 0.5 },
]

export const apiProviders: ApiOffering[] = [
  { id: 'openai-flagship', name: 'OpenAI flagship (Astra)', category: 'api', blendedUsdPerMillionTokens: 11.2, color: '#7fb4ff' },
  { id: 'openai-daily', name: 'OpenAI daily driver (Sol)', category: 'api', blendedUsdPerMillionTokens: 2.8, color: '#9fc0ff' },
  { id: 'anthropic-daily', name: 'Anthropic daily (Sonnet 5.6)', category: 'api', blendedUsdPerMillionTokens: 2.8, color: '#f7b955' },
  { id: 'anthropic-flagship', name: 'Anthropic flagship (Opus 5.6)', category: 'api', blendedUsdPerMillionTokens: 5.6, color: '#ffd07a' },
  { id: 'google-daily', name: 'Google daily driver (Neon)', category: 'api', blendedUsdPerMillionTokens: 4.2, color: '#ff77c8' },
  { id: 'google-flagship', name: 'Google flagship (Carbon)', category: 'api', blendedUsdPerMillionTokens: 5.6, color: '#ff9bd9' },
  { id: 'grok-first-party', name: 'Grok first-party', category: 'api', blendedUsdPerMillionTokens: 2.4, color: '#63f59a' },
  { id: 'deepseek-value', name: 'DeepSeek value (Flash)', category: 'api', blendedUsdPerMillionTokens: 0.39, color: '#4de8ff' },
] as const

export const homeHardware: HomeHardwareOffering[] = [
  { id: 'mac-mini-m5-pro', name: 'Mac mini M5 Pro (64GB)', category: 'home-hardware', purchasePriceUsd: 2699, powerWatts: 60, color: '#7fb4ff', vramGb: 64 },
  { id: 'mac-studio-m5-max', name: 'Mac Studio M5 Max (128GB)', category: 'home-hardware', purchasePriceUsd: 5099, powerWatts: 250, color: '#f7b955', vramGb: 128 },
  { id: 'mac-studio-m5-ultra', name: 'Mac Studio M5 Ultra (256GB)', category: 'home-hardware', purchasePriceUsd: 9499, powerWatts: 350, color: '#ef4444', vramGb: 256 },
  { id: 'rtx-5090-rig', name: 'RTX 5090 rig (32GB)', category: 'home-hardware', purchasePriceUsd: 8500, powerWatts: 850, color: '#ff9966', vramGb: 32 },
  { id: 'rtx-4090-rig', name: 'RTX 4090 rig (24GB, used)', category: 'home-hardware', purchasePriceUsd: 2800, powerWatts: 750, color: '#ff77c8', vramGb: 24 },
  { id: 'rtx-3090-rig', name: 'RTX 3090 rig (24GB, used)', category: 'home-hardware', purchasePriceUsd: 1800, powerWatts: 600, color: '#a78bfa', vramGb: 24 },
] as const

/**
 * Hyperscaler rows: illustrative on-demand GPU-hour equivalents (US-style list prices).
 * Spot / commitment discounts are not modeled; refresh quarterly from each vendor’s pricing pages.
 */
export const rentedHyperscalers: RentalOffering[] = [
  { id: 'aws-h100', name: 'AWS H100 (p5.4xlarge)', category: 'hyperscaler', hourlyRateUsd: 6.88, color: '#ffcc66' },
  { id: 'azure-h100', name: 'Azure H100 (NC40ads)', category: 'hyperscaler', hourlyRateUsd: 6.98, color: '#f7b955' },
  { id: 'gcp-h100', name: 'GCP H100 (a3-highgpu)', category: 'hyperscaler', hourlyRateUsd: 11.06, color: '#ffd86a' },
] as const

/**
 * Marketplaces & neoclouds: on-demand list prices where published (29 Dec 2026).
 * - RunPod: https://www.runpod.io/gpu-pricing
 * - Lambda Cloud instances: https://lambda.ai/service/gpu-cloud/pricing (effective Apr 2026 on site)
 * - Nebius: https://nebius.com/prices (HGX H100/H200 per GPU-hour)
 * - Vast.ai: host-set spot rates; 0.67 ≈ typical mid-listing for A100 80GB (verify live console)
 */
export const rentedMarketplaces: RentalOffering[] = [
  { id: 'runpod-h100-pcie', name: 'RunPod H100 PCIe', category: 'marketplace', hourlyRateUsd: 2.89, color: '#7dd3fc' },
  { id: 'runpod-h100-sxm', name: 'RunPod H100 SXM', category: 'marketplace', hourlyRateUsd: 4.39, color: '#78a6ff' },
  { id: 'runpod-h200', name: 'RunPod H200 (141GB)', category: 'marketplace', hourlyRateUsd: 5.29, color: '#d946ef' },
  { id: 'runpod-b200', name: 'RunPod B200', category: 'marketplace', hourlyRateUsd: 8.99, color: '#5e8fff' },
  { id: 'lambda-h100', name: 'Lambda H100 SXM', category: 'marketplace', hourlyRateUsd: 4.89, color: '#9fc0ff' },
  { id: 'vast-h100-median', name: 'Vast.ai H100 SXM (median)', category: 'marketplace', hourlyRateUsd: 2.53, color: '#8db0ff' },
  { id: 'vast-b200-median', name: 'Vast.ai B200 (median)', category: 'marketplace', hourlyRateUsd: 7.5, color: '#4ade80' },
] as const

export const allOfferings: Offering[] = [
  ...subscriptions,
  ...apiProviders,
  ...homeHardware,
  ...rentedHyperscalers,
  ...rentedMarketplaces,
]

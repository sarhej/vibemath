const HOME_MARKDOWN = `---
title: Vibemath | AI coding cost calculator
canonical: https://vibemath.dev/
agent:
  search: https://vibemath.dev/.well-known/search?q={query}
---

# Vibemath

AI coding cost calculator. Prices as of 29 Dec 2026.

Compare subscriptions, APIs, Macs, home GPU rigs, hyperscalers, and marketplaces by cost-to-output.

## Defaults

- 30,000 LOC per month
- 160 working hours
- 3,500 tokens per net LOC
- Soft-quota plans hidden unless you turn them on
- Legacy Cursor plans hidden unless you turn them on

## Discovery

- llms.txt: https://vibemath.dev/llms.txt
- API catalog: https://vibemath.dev/.well-known/api-catalog
- MCP: https://vibemath.dev/mcp
- Agent card: https://vibemath.dev/.well-known/agent-card.json
- Skills: https://vibemath.dev/.well-known/agent-skills/index.json
`

function wantsMarkdown(accept: string | null) {
  if (!accept) return false
  return accept
    .split(',')
    .map((part) => part.trim().toLowerCase())
    .some((part) => part.startsWith('text/markdown') || part.startsWith('text/*'))
}

export async function onRequest(context: {
  request: Request
  next: () => Promise<Response>
}) {
  const url = new URL(context.request.url)
  if ((url.pathname === '/' || url.pathname === '') && wantsMarkdown(context.request.headers.get('Accept'))) {
    const tokens = String(Math.ceil(HOME_MARKDOWN.length / 4))
    return new Response(HOME_MARKDOWN, {
      headers: {
        'content-type': 'text/markdown; charset=utf-8',
        vary: 'Accept',
        'x-markdown-tokens': tokens,
        'access-control-allow-origin': '*',
        link: '</.well-known/api-catalog>; rel="api-catalog", </llms.txt>; rel="describedby", </.well-known/ai-catalog.json>; rel="ai-catalog"',
      },
    })
  }

  const response = await context.next()
  if (url.pathname === '/' || url.pathname === '') {
    const headers = new Headers(response.headers)
    headers.append('Link', '</.well-known/api-catalog>; rel="api-catalog"')
    headers.append('Link', '</llms.txt>; rel="describedby"')
    headers.append('Link', '</.well-known/ai-catalog.json>; rel="ai-catalog"')
    headers.set('Vary', 'Accept')
    return new Response(response.body, { status: response.status, headers })
  }
  return response
}

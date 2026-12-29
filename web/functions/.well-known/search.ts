export function onRequest(context: { request: Request }) {
  const url = new URL(context.request.url)
  const query = (url.searchParams.get('q') ?? '').trim()
  const body = `# Search results

Query: ${query || '(empty)'}

Vibemath is an AI coding cost calculator. Prices as of 29 Dec 2026.

- [Homepage](https://vibemath.dev/)
- [llms.txt](https://vibemath.dev/llms.txt)
- [MCP catalog](https://vibemath.dev/mcp)
- [Agent skills](https://vibemath.dev/.well-known/agent-skills/index.json)
`
  return new Response(body, {
    headers: {
      'content-type': 'text/markdown; charset=utf-8',
      'accept-query': 'q',
      'access-control-allow-origin': '*',
    },
  })
}

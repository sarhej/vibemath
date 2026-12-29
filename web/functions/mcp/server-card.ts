const CARD = {
  $schema: 'https://static.modelcontextprotocol.io/schemas/v1/server-card.schema.json',
  name: 'dev.vibemath/catalog',
  version: '2026.12.29',
  title: 'Vibemath catalog',
  description: 'Read dated AI coding prices and calculator defaults.',
  remotes: [{ type: 'streamable-http', url: 'https://vibemath.dev/mcp' }],
}

export function onRequest() {
  return new Response(JSON.stringify(CARD), {
    headers: {
      'content-type': 'application/mcp-server-card+json; charset=utf-8',
      'access-control-allow-origin': '*',
      'cache-control': 'public, max-age=3600',
    },
  })
}

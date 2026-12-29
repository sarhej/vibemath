type JsonRpc = {
  jsonrpc?: string
  id?: string | number | null
  method?: string
  params?: Record<string, unknown>
}

const SERVER_INFO = {
  name: 'dev.vibemath/catalog',
  version: '2026.12.29',
}

const TOOLS = [
  {
    name: 'get_defaults',
    description: 'Return Vibemath calculator defaults and the Prices as of date.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
  {
    name: 'get_catalog',
    description: 'Return a short dated catalog summary for subscriptions, APIs, hardware, and GPUs.',
    inputSchema: { type: 'object', properties: {}, additionalProperties: false },
  },
]

function json(data: unknown, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'content-type': 'application/json; charset=utf-8',
      'access-control-allow-origin': '*',
      'access-control-allow-headers': 'content-type, mcp-session-id',
      'access-control-allow-methods': 'GET, POST, OPTIONS',
    },
  })
}

function rpcResult(id: JsonRpc['id'], result: unknown) {
  return json({ jsonrpc: '2.0', id: id ?? null, result })
}

function catalogSummary() {
  return {
    pricesAsOf: '2026-12-29',
    subscriptions: [
      'GitHub Copilot Pro $10 / $15 credits',
      'GitHub Copilot Pro+ $39 / $70 credits',
      'GitHub Copilot Max $100 / $200 credits',
      'Grok Build Plus $8, Premium $30, Super $100, Ultra $200',
      'Claude Pro $20, Max $100, Ultra $200',
      'ChatGPT Plus $20, Pro from $100',
    ],
    apis: [
      'GPT-6.3 Astra blend $11.20 / 1M',
      'Claude Opus 5.6 blend $5.60 / 1M',
      'Gemini 4 Neon blend $4.20 / 1M',
      'DeepSeek V4.1 Flash blend $0.39 / 1M',
    ],
    hardware: ['Mac mini M5 Pro 64GB $2,699', 'Mac Studio M5 Max 128GB $5,099', 'RTX 5090 rig $8,500'],
    gpus: ['RunPod H100 PCIe $2.89/hr', 'AWS H100 $6.88/hr', 'Vast.ai H100 SXM median $2.53/hr'],
  }
}

export async function onRequest(context: { request: Request }) {
  if (context.request.method === 'OPTIONS') {
    return json({ ok: true })
  }

  if (context.request.method === 'GET') {
    return json({
      name: SERVER_INFO.name,
      version: SERVER_INFO.version,
      transport: 'streamable-http',
      tools: TOOLS.map((tool) => tool.name),
    })
  }

  if (context.request.method !== 'POST') {
    return json({ error: 'method not allowed' }, 405)
  }

  const body = (await context.request.json()) as JsonRpc
  const method = body.method ?? ''

  if (method === 'initialize') {
    return rpcResult(body.id, {
      protocolVersion: '2025-03-26',
      capabilities: { tools: {} },
      serverInfo: SERVER_INFO,
    })
  }

  if (method === 'notifications/initialized' || method === 'ping') {
    return rpcResult(body.id, {})
  }

  if (method === 'tools/list') {
    return rpcResult(body.id, { tools: TOOLS })
  }

  if (method === 'tools/call') {
    const name = String(body.params?.name ?? '')
    if (name === 'get_defaults') {
      return rpcResult(body.id, {
        content: [
          {
            type: 'text',
            text: JSON.stringify({
              pricesAsOf: '2026-12-29',
              targetLines: 30000,
              slotHours: 160,
              tokensPerLine: 3500,
              hideSoftQuotaSubscriptions: true,
              hideLegacyCursorSubscriptions: true,
              defaultModelId: 'claude-opus-5-6',
            }),
          },
        ],
      })
    }
    if (name === 'get_catalog') {
      return rpcResult(body.id, {
        content: [{ type: 'text', text: JSON.stringify(catalogSummary()) }],
      })
    }
    return rpcResult(body.id, {
      isError: true,
      content: [{ type: 'text', text: `Unknown tool: ${name}` }],
    })
  }

  return json({ jsonrpc: '2.0', id: body.id ?? null, error: { code: -32601, message: `Unknown method ${method}` } })
}

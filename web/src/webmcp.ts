type ToolExecute = (input: Record<string, unknown>) => Promise<unknown> | unknown

type FlatTool = {
  name: string
  title?: string
  description: string
  inputSchema: Record<string, unknown>
  execute: ToolExecute
}

type SpecTool = {
  name: string
  title?: string
  naturalLanguageProperties: {
    description: string
    inputSchema: Record<string, unknown>
    outputSchema: Record<string, unknown>
  }
  execute: ToolExecute
}

type RegisterOptions = { signal?: AbortSignal }

type ToolManagerLike = {
  registerTool?: (tool: SpecTool, options?: RegisterOptions) => Promise<unknown> | unknown
}

type ModelContextLike = {
  registerTool?: (tool: FlatTool, options?: RegisterOptions) => Promise<unknown> | unknown
}

const defaultsSchema = { type: 'object', properties: {}, additionalProperties: false }
const defaultsOutput = {
  type: 'object',
  properties: {
    pricesAsOf: { type: 'string' },
    targetLines: { type: 'number' },
    slotHours: { type: 'number' },
    tokensPerLine: { type: 'number' },
    defaultModelId: { type: 'string' },
  },
}

const catalogSchema = { type: 'object', properties: {}, additionalProperties: false }
const catalogOutput = {
  type: 'object',
  properties: {
    homepage: { type: 'string' },
    llms: { type: 'string' },
    mcp: { type: 'string' },
  },
}

function registerFlat(context: ModelContextLike | null | undefined, tool: FlatTool, signal: AbortSignal) {
  context?.registerTool?.(tool, { signal })
}

export function registerVibemathWebMcp() {
  const win = window as Window & {
    toolManager?: ToolManagerLike
    modelContext?: ModelContextLike
  }
  const doc = document as Document & { modelContext?: ModelContextLike }
  const nav = navigator as Navigator & { modelContext?: ModelContextLike }
  const controller = new AbortController()

  const defaultsExecute: ToolExecute = async () => ({
    pricesAsOf: '2026-12-29',
    targetLines: 30000,
    slotHours: 160,
    tokensPerLine: 3500,
    defaultModelId: 'claude-opus-5-6',
  })

  const catalogExecute: ToolExecute = async () => ({
    homepage: 'https://vibemath.dev/',
    llms: 'https://vibemath.dev/llms.txt',
    mcp: 'https://vibemath.dev/mcp',
  })

  if (win.toolManager?.registerTool) {
    void win.toolManager.registerTool(
      {
        name: 'vibemath_get_defaults',
        title: 'Vibemath defaults',
        naturalLanguageProperties: {
          description: 'Return Vibemath calculator defaults and the Prices as of date.',
          inputSchema: defaultsSchema,
          outputSchema: defaultsOutput,
        },
        execute: defaultsExecute,
      },
      { signal: controller.signal },
    )
    void win.toolManager.registerTool(
      {
        name: 'vibemath_open_catalog',
        title: 'Vibemath catalog links',
        naturalLanguageProperties: {
          description: 'Point the agent at the dated Vibemath catalog and MCP endpoint.',
          inputSchema: catalogSchema,
          outputSchema: catalogOutput,
        },
        execute: catalogExecute,
      },
      { signal: controller.signal },
    )
    return controller
  }

  const context = doc.modelContext ?? nav.modelContext ?? win.modelContext ?? null
  registerFlat(
    context,
    {
      name: 'vibemath_get_defaults',
      title: 'Vibemath defaults',
      description: 'Return Vibemath calculator defaults and the Prices as of date.',
      inputSchema: defaultsSchema,
      execute: defaultsExecute,
    },
    controller.signal,
  )
  registerFlat(
    context,
    {
      name: 'vibemath_open_catalog',
      title: 'Vibemath catalog links',
      description: 'Point the agent at the dated Vibemath catalog and MCP endpoint.',
      inputSchema: catalogSchema,
      execute: catalogExecute,
    },
    controller.signal,
  )
  return controller
}

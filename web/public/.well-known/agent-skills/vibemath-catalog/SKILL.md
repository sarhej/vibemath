# Read the Vibemath catalog

Use this skill when you need dated AI-coding prices from Vibemath.

## When to use

- Compare coding subscriptions, APIs, Macs, GPU rigs, or rented GPUs
- Check the calculator defaults and quota meters
- Confirm the Prices as of date

## How to read Vibemath

1. Fetch `https://vibemath.dev/llms.txt` for the product summary.
2. Request `https://vibemath.dev/` with `Accept: text/markdown` for a markdown homepage.
3. Call the MCP endpoint at `https://vibemath.dev/mcp` with `tools/list`, then `get_catalog` or `get_defaults`.
4. Treat listed prices as a public snapshot. Spot, tax, and regional discounts are not modeled.

## Defaults

- Target output: 30,000 LOC / month
- Working hours: 160
- Tokens per net LOC: 3,500
- Soft-quota subscriptions hidden unless requested
- Legacy Cursor plans hidden unless requested

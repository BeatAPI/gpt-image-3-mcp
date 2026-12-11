<p align="center">
  <img src="assets/banner.svg" alt="GPT Image 3 (Aurora) / GPT Image 3 MCP Server by BeatAPI" width="100%" />
</p>

# GPT Image 3 (Aurora) / GPT Image 3 API MCP Server — Claude, Cursor & Windsurf (by BeatAPI)

[![CI](https://github.com/BeatAPI/gpt-image-3-mcp/actions/workflows/ci.yml/badge.svg)](https://github.com/BeatAPI/gpt-image-3-mcp/actions/workflows/ci.yml)
[![Release](https://img.shields.io/github/v/release/BeatAPI/gpt-image-3-mcp?style=flat-square&color=1258ff)](https://github.com/BeatAPI/gpt-image-3-mcp/releases)
[![Powered by BeatAPI](https://img.shields.io/badge/Powered%20by-BeatAPI-1258ff?style=flat-square)](https://beatapi.io/gpt-image-2-6-api)
[![MCP Compatible](https://img.shields.io/badge/MCP-1.0%20Compatible-22c55e?style=flat-square)](https://modelcontextprotocol.io)
[![Official MCP Registry](https://img.shields.io/badge/Official%20MCP%20Registry-Listed-6366f1?style=flat-square)](https://registry.modelcontextprotocol.io/v0/servers?search=io.github.BeatAPI%2Fgpt-image-3-mcp)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](LICENSE)

**[Connect to Hosted MCP](https://beatapi.io/mcp)** in any Streamable HTTP client with a private Bearer credential, or run this local MCP server for model-specific tools and offline pricing inspection. [Client setup guide](https://docs.beatapi.io/integrations/mcp)

> **Watchlist Notice:** OpenAI has not published a public GPT Image 3 API yet (see our coverage on [beatapi.io/blog/gpt-image-3-aurora-leaks](https://beatapi.io/blog/gpt-image-3-aurora-leaks)). This repository does not fabricate GPT Image 3 specs or pricing: it ships production-tested integrations targeting BeatAPI’s live **GPT Image 2.6 Flare Beta** (`gpt-image-2.6-flare-beta`) and **Sunburst Beta** (`gpt-image-2.6-sunburst-beta`) endpoints today (1K **$0.013**, 2K **$0.022**, 4K **$0.03**, GIF **$0.04**, up to 16 reference images), with `BEATAPI_MODEL` ready for Day-0 switching when GPT Image 3 launches.

Production-ready **TypeScript Model Context Protocol (MCP) server** for **GPT Image 3 (Aurora) / GPT Image 3** on BeatAPI (`POST /v1/images/tasks`, default model `gpt-image-2.6-flare-beta`). Supports both **stdio** (Claude Desktop, Claude Code, Cursor, Windsurf, Cline, Glama) and **Streamable HTTP** (`/mcp`) with built-in `Idempotency-Key` protection, local file uploads via `POST /v1/files`, and zero-key offline pricing inspection.

- **Model Page & Docs:** [beatapi.io/gpt-image-2-6-api](https://beatapi.io/gpt-image-2-6-api)
- **66+ Verified Prompt Gallery (EN/ZH/JA):** [beatapi.io/gpt-image-2-6-prompts](https://beatapi.io/gpt-image-2-6-prompts)
- **Official Launch & SDK 3.8.0 Guide:** [GPT Image 3 (Aurora) Leaks & Release Watch — BeatAPI Analysis](https://beatapi.io/blog/gpt-image-3-aurora-leaks)
- **All BeatAPI Models:** [beatapi.io/models](https://beatapi.io/models)
- **Get a BeatAPI API Key:** [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys)

## Architecture

```mermaid
flowchart LR
  A["Claude / Cursor / Windsurf / Cline"] --> B["BeatAPI GPT Image 3 MCP Server"]
  B -->|"Optional local media"| C["POST /v1/files"]
  C -->|"Public HTTPS URL"| B
  B -->|"Idempotency-Key + model=gpt-image-2.6-flare-beta"| D["POST /v1/images/tasks"]
  D -->|"task_id"| E["Poll GET /v1/tasks/{id} or Webhook"]
  E -->|"succeeded"| F["PNG / JPEG Image URL + Usage Receipt"]
  E -->|"failed / moderated"| G["100% Automatic Refund"]
```

## Why Use BeatAPI for GPT Image 3?

| Capability | BeatAPI (`gpt-image-2.6-flare-beta`) | Typical Third-Party Wrappers |
| --- | --- | --- |
| **Verified Pay-As-You-Go Rates** | 1K (gpt-image-2.6-flare-beta): **$0.013**/img · 2K (gpt-image-2.6-flare-beta): **$0.022**/img · 4K (gpt-image-2.6-flare-beta): **$0.03**/img | Often marked up or bundled into expiring credits |
| **Pricing Benchmark** | Token-billed GPT Image 2.6 Flare estimates: $0.0338 (1K), $0.0687 (2K), $0.1142 (4K) — Flare Beta saves up to 74% | Opaque credit multipliers |
| **Failed / Moderated Jobs** | **100% automatic refund** to balance | Frequently non-refundable |
| **Idempotency & Retries** | Native `Idempotency-Key` header prevents duplicate charges | Rare or manual |
| **Unified Multi-Model Gateway** | One Bearer key unlocks image, video, audio, and LLM routes on `api.beatapi.io` | Separate keys & schemas per vendor |
| **Zero-Code Day-0 Upgrade** | Override `BEATAPI_MODEL` when next-gen model ID ships | Hardcoded routes require rewrites |

## Verified Live BeatAPI Pricing

| Tier | BeatAPI Rate | Notes |
| --- | --- | --- |
| `1K (gpt-image-2.6-flare-beta)` | **$0.013** / image | 62% below token-billed 1K ($0.0338) |
| `2K (gpt-image-2.6-flare-beta)` | **$0.022** / image | 68% below token-billed 2K ($0.0687) |
| `4K (gpt-image-2.6-flare-beta)` | **$0.03** / image | 74% below token-billed 4K ($0.1142) |
| `GIF (gpt-image-2.6-flare-beta)` | **$0.04** / image | Animated GIF from text prompt alone (no images/resolution) |
| `1K–4K (gpt-image-2.6-sunburst-beta)` | **$0.015** / image | 1K $0.015 · 2K $0.025 · 4K $0.035 · GIF $0.04 |

Failed or moderation-blocked jobs are refunded automatically on BeatAPI. Pay-as-you-go with one Bearer API key across all video, image, audio, and LLM endpoints.

## Available MCP Tools & Resources

| Tool | BeatAPI Endpoint | Description |
| --- | --- | --- |
| `gpt_image3_generate_image` | `POST /v1/images/tasks` | Generate 1K, 2K, or 4K PNG/JPEG images from text across 11 aspect ratios. |
| `gpt_image3_edit_image` | `POST /v1/images/tasks` | Edit, relight, or remix 1 to 16 reference images in 1K–4K resolution. |
| `gpt_image3_get_task` | `GET /v1/tasks/{task_id}` | Fetch task status, usage receipt, and final image URL (optional `wait_until_done`). |
| `gpt_image3_upload_file` | `POST /v1/files` | Upload a local PNG/JPEG/WebP file (≤50 MB) and receive a public HTTPS URL. |
| `gpt_image3_pricing_and_specs` | *(offline, zero-key)* | Inspect live BeatAPI `gpt-image-2.6-flare-beta` specs, watchlist status, and verified per-image rates. |

- **MCP Resource:** `gpt-image-3://specs` — machine-readable JSON contract, live model list, and pricing tiers.

## Quick Start

### 1. Claude Desktop / Cursor / Windsurf / Cline (`mcp.json`)

```json
{
  "mcpServers": {
    "gpt-image-3": {
      "command": "npx",
      "args": ["-y", "github:BeatAPI/gpt-image-3-mcp"],
      "env": {
        "BEATAPI_API_KEY": "sk-your-beatapi-key"
      }
    }
  }
}
```

### 2. Claude Code CLI

```bash
claude mcp add gpt-image-3 -e BEATAPI_API_KEY=sk-your-beatapi-key -- npx -y github:BeatAPI/gpt-image-3-mcp
```

### 3. Run Locally from Source (stdio & Streamable HTTP)

```bash
git clone https://github.com/BeatAPI/gpt-image-3-mcp.git
cd gpt-image-3-mcp
npm install && npm test
BEATAPI_API_KEY=sk-your-key npm start            # stdio transport (default)
BEATAPI_API_KEY=sk-your-key npm run start:http   # Streamable HTTP at http://localhost:8000/mcp
```

### 4. Docker (stdio & HTTP)

```bash
docker build -t beatapi-gpt-image-3-mcp .

# Stdio mode (Claude Desktop / Glama inspection)
docker run --rm -i -e BEATAPI_API_KEY="$BEATAPI_API_KEY" beatapi-gpt-image-3-mcp

# Streamable HTTP mode (remote gateways)
docker run --rm -p 8000:8000 -e MCP_TRANSPORT=http -e BEATAPI_API_KEY="$BEATAPI_API_KEY" beatapi-gpt-image-3-mcp
```

## Example Agent Prompts

- *"Run `gpt_image3_pricing_and_specs` to compare 1K, 2K, 4K BeatAPI pricing before generating."*
- *"Generate a 1K 16:9 editorial product shot of matte titanium headphones on dark slate with `gpt_image3_generate_image`."*
- *"Upload `./product.png` and `./background.png` via `gpt_image3_upload_file`, then composite them with natural window shadows using `gpt_image3_edit_image`."*
- *"Generate a looping animated product reveal GIF using `gpt_image3_generate_image` with `output_format: "gif"`."*

## Production Prompt & Workflow Cookbook (GPT Image 2.6 / GPT Image 3 Aurora Watchlist)

Live `gpt-image-2.6-flare-beta` and `gpt-image-2.6-sunburst-beta` on BeatAPI cut flat-rate 4K generation by **up to 74%** vs token-billed rates while supporting up to **16 reference images** and **animated GIFs**:

### Recipe 1: 16-Reference Brand & Character Composition
- Supply up to 16 PNG/JPEG/WebP reference images via `images` on `gpt-image-2.6-flare-beta` (**1K $0.013 · 2K $0.022 · 4K $0.03**):
  > *"Isometric retail flagship store displaying the packaging designs from images 1–6 on minimalist oak shelves, warm museum lighting, crisp readable label typography."*

### Recipe 2: Text-to-Animated-GIF Motion Previews (`$0.04`)
- Set `output_format: "gif"` and **omit `images`, `resolution`, and `aspect_ratio`** (strict OpenAPI rule):
  > *"Minimalist matte-black espresso machine smoothly dispensing golden crema into a clear glass cup, looping subtle steam motion."*

### Recipe 3: Flare vs Sunburst Aesthetic Comparison
- Run the exact same prompt on `gpt-image-2.6-flare-beta` (**$0.013–$0.03**) and `gpt-image-2.6-sunburst-beta` (**$0.015–$0.035**) using one BeatAPI key to pick the best lighting and color palette.

## Raw BeatAPI REST Equivalent

```bash
curl -sS -X POST "https://api.beatapi.io/v1/images/tasks" \
  -H "Authorization: Bearer $BEATAPI_API_KEY" \
  -H "Content-Type: application/json" \
  -H "Idempotency-Key: $(uuidgen)" \
  -d '{
    "model": "gpt-image-2.6-flare-beta",
    "prompt": "Minimalist architectural studio photo of a cobalt glass decanter on travertine stone, morning sun.",
    "resolution": "1K",
    "aspect_ratio": "auto",
    "output_format": "png"
  }'
```

## Configuration

| Environment Variable | Default | Purpose |
| --- | --- | --- |
| `BEATAPI_API_KEY` | *(required for generation)* | Bearer key from [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). `gpt_image3_pricing_and_specs` works with no key. |
| `BEATAPI_MODEL` | `gpt-image-2.6-flare-beta` | Runtime model override for Day-0 switching (live options: `gpt-image-2.6-flare-beta`, `gpt-image-2.6-sunburst-beta`, `gpt-image-2.6-flare`, `gpt-image-2.6-sunburst`, `gpt-image-2.5-flare`). |
| `BEATAPI_BASE_URL` | `https://api.beatapi.io` | BeatAPI gateway base URL. |
| `MCP_TRANSPORT` | `stdio` | Set to `http` (or pass `--http`) to serve Streamable HTTP MCP at `/mcp`. |
| `PORT` | `8000` | HTTP port when running in Streamable HTTP mode. |

## Live Gateway Contract & Practical Notes

- **Gateway Base URL:** `https://api.beatapi.io`
- **Create Task Endpoint:** `POST /v1/images/tasks`
- **Task Status Endpoint:** `GET /v1/tasks/{task_id}`
- **Media Upload Endpoint:** `POST /v1/files` (raw binary body + exact `Content-Type` + explicit `Content-Length`)
- **Default Live Model:** `gpt-image-2.6-flare-beta` (selectable live models: `gpt-image-2.6-flare-beta`, `gpt-image-2.6-sunburst-beta`, `gpt-image-2.6-flare`, `gpt-image-2.6-sunburst`, `gpt-image-2.5-flare`)
- Accepts up to 16 public HTTPS PNG/JPEG/WebP reference images via `images` for multi-subject editing and brand consistency.
- Supports `output_format: "png"` (still) or `"gif"` (short animation); when `output_format: "gif"`, omit `images`, `resolution`, `aspect_ratio`, and `size` (strict OpenAPI rule).
- Flare (`gpt-image-2.6-flare-beta`) and Sunburst (`gpt-image-2.6-sunburst-beta`) share the exact same schema; switch via `model` or `BEATAPI_MODEL` anytime.
- Never send `output_format: "jpeg"` — GPT Image 2.6 strictly outputs `png` or `gif`.

## Troubleshooting & HTTP Status Codes

| HTTP Status | Meaning | How to Fix |
| --- | --- | --- |
| `401 Unauthorized` | Missing or invalid `BEATAPI_API_KEY` | Generate or rotate your Bearer key at [beatapi.io/dashboard/apikeys](https://beatapi.io/dashboard/apikeys). |
| `402 Payment Required` | Insufficient USD balance for selected tier | Top up your BeatAPI balance; failed jobs are refunded automatically. |
| `413 / 415` | Upload file exceeds size limit or unsupported MIME | Keep images/audio ≤ 50 MB and videos ≤ 100 MB; send raw bytes with exact `Content-Type` & `Content-Length`. |
| `422 Unprocessable Entity` | Parameter outside live model contract | Verify resolution, aspect ratio, duration, and reference counts against the live model spec. |
| `429 Too Many Requests` | Short-term burst rate limit hit | Respect `Retry-After` and reuse the same `Idempotency-Key` when retrying safely. |
| `status: "failed"` | Upstream render or safety check failed | Inspect `task.error.message`; BeatAPI automatically refunds failed tasks. |

## Frequently Asked Questions (FAQ)

### 1. Is GPT Image 3 (Aurora) / GPT Image 3 officially released yet?
No. OpenAI (GPT Image) has not launched a confirmed public `gpt-image-3` API endpoint yet. Rather than shipping fake placeholders, this MCP server runs today against BeatAPI’s live **`gpt-image-2.6-flare-beta`** production route and lets you switch on Day 0 via `BEATAPI_MODEL`.

### 2. How much does it cost to run GPT Image 3 via BeatAPI?
Live GPT Image 2.6 Flare Beta on BeatAPI: 1K $0.013 · 2K $0.022 · 4K $0.03 · animated GIF $0.04 (up to 74% off token-billed 4K). There is no monthly seat subscription—you only pay for succeeded output images.

### 3. How do I switch models when a new GPT Image 3 model ID launches?
Set `BEATAPI_MODEL=<new-model-id>` (or pass the `model` parameter directly in your MCP server). Because BeatAPI normalizes `POST /v1/images/tasks` and `GET /v1/tasks/{task_id}`, your integration keeps working without rewriting request or polling logic.

### 4. Does this support multi-image editing and 4K output?
Yes. Live `gpt-image-2.6-flare-beta` supports text-to-image and multi-image editing with up to **16 reference images** at **1K, 2K, and 4K** in PNG or JPEG format.

### 5. Do I get charged if a generation fails or hits content moderation?
No. BeatAPI automatically refunds 100% of the task charge when a job ends in `failed` or `canceled` status, and every `POST` request includes an `Idempotency-Key` to prevent duplicate billing on network retries.

### 6. Can I inspect pricing and specs before adding a BeatAPI API key?
Yes. The MCP server starts cleanly with no API key configured (passing Glama and local MCP inspection), and the read-only `gpt_image3_pricing_and_specs` tool works offline without credentials.

## Testing

```bash
npm test
```

Runs strict TypeScript compilation (`tsc`) plus an end-to-end stdio JSON-RPC integration test (`initialize`, `tools/list`, and zero-key `gpt_image3_pricing_and_specs`).

## Related BeatAPI Projects

- **Live BeatAPI Model Page & Playground:** [beatapi.io/gpt-image-2-6-api](https://beatapi.io/gpt-image-2-6-api)
- **GPT Image 2.6 Prompts Gallery:** [beatapi.io/gpt-image-2-6-prompts](https://beatapi.io/gpt-image-2-6-prompts)
- **BeatAPI/awesome-gpt-image-2-6-prompts:** [github.com/BeatAPI/awesome-gpt-image-2-6-prompts](https://github.com/BeatAPI/awesome-gpt-image-2-6-prompts)
- **What Is GPT Image 2.6?:** [beatapi.io/blog/what-is-gpt-image-2-6](https://beatapi.io/blog/what-is-gpt-image-2-6)
- **GPT Image 2.6 API Pricing:** [beatapi.io/blog/gpt-image-2-6-api-pricing](https://beatapi.io/blog/gpt-image-2-6-api-pricing)
- **ComfyUI Custom Nodes:** [BeatAPI/gpt-image-3-comfyui](https://github.com/BeatAPI/gpt-image-3-comfyui)
- **n8n Community Node:** [BeatAPI/n8n-nodes-gpt-image-3](https://github.com/BeatAPI/n8n-nodes-gpt-image-3)
- **Python / Node.js / cURL Starter Kit:** [BeatAPI/gpt-image-3-api](https://github.com/BeatAPI/gpt-image-3-api)
- **BeatAPI CLI & Agent Skill:** [BeatAPI/beatapi-cli](https://github.com/BeatAPI/beatapi-cli) · [BeatAPI/beatapi-skill](https://github.com/BeatAPI/beatapi-skill)

## License

MIT — see [LICENSE](LICENSE).

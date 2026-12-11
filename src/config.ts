export const SERVER_NAME = "beatapi-gpt-image-3-mcp";
export const SERVER_VERSION = "1.1.0";
export const DEFAULT_BASE_URL = 'https://api.beatapi.io';
export const DEFAULT_MODEL = "gpt-image-2.6-flare-beta";
export const MODEL_ENDPOINT = "/v1/images/tasks";
export const LIVE_PAGE_URL = "https://beatapi.io/gpt-image-2-6-api";

export const MODEL_SPECS = {
  "displayName": "GPT Image 3",
  "status": "watchlist",
  "watchlistNote": "OpenAI has not published a public GPT Image 3 API yet (see our coverage on [beatapi.io/blog/gpt-image-3-aurora-leaks](https://beatapi.io/blog/gpt-image-3-aurora-leaks)). This repository does not fabricate GPT Image 3 specs or pricing: it ships production-tested integrations targeting BeatAPI’s live **GPT Image 2.6 Flare Beta** (`gpt-image-2.6-flare-beta`) and **Sunburst Beta** (`gpt-image-2.6-sunburst-beta`) endpoints today (1K **$0.013**, 2K **$0.022**, 4K **$0.03**, GIF **$0.04**, up to 16 reference images), with `BEATAPI_MODEL` ready for Day-0 switching when GPT Image 3 launches.",
  "maker": "OpenAI (GPT Image)",
  "defaultModel": "gpt-image-2.6-flare-beta",
  "supportedLiveModels": [
    "gpt-image-2.6-flare-beta",
    "gpt-image-2.6-sunburst-beta",
    "gpt-image-2.6-flare",
    "gpt-image-2.6-sunburst",
    "gpt-image-2.5-flare"
  ],
  "endpoint": "POST /v1/images/tasks",
  "pollEndpoint": "GET /v1/tasks/{task_id}",
  "uploadEndpoint": "POST /v1/files",
  "resolutions": [
    "1K",
    "2K",
    "4K"
  ],
  "aspectRatios": [
    "auto",
    "1:1",
    "3:2",
    "2:3",
    "4:3",
    "3:4",
    "5:4",
    "4:5",
    "16:9",
    "9:16",
    "2:1",
    "1:2",
    "3:1",
    "1:3",
    "21:9",
    "9:21"
  ],
  "maxReferenceImages": 16,
  "pricingSummary": "Live GPT Image 2.6 Flare Beta on BeatAPI: 1K $0.013 · 2K $0.022 · 4K $0.03 · animated GIF $0.04 (up to 74% off token-billed 4K)",
  "pricingTable": [
    {
      "tier": "1K (gpt-image-2.6-flare-beta)",
      "rate": 0.013,
      "note": "62% below token-billed 1K ($0.0338)"
    },
    {
      "tier": "2K (gpt-image-2.6-flare-beta)",
      "rate": 0.022,
      "note": "68% below token-billed 2K ($0.0687)"
    },
    {
      "tier": "4K (gpt-image-2.6-flare-beta)",
      "rate": 0.03,
      "note": "74% below token-billed 4K ($0.1142)"
    },
    {
      "tier": "GIF (gpt-image-2.6-flare-beta)",
      "rate": 0.04,
      "note": "Animated GIF from text prompt alone (no images/resolution)"
    },
    {
      "tier": "1K–4K (gpt-image-2.6-sunburst-beta)",
      "rate": 0.015,
      "note": "1K $0.015 · 2K $0.025 · 4K $0.035 · GIF $0.04"
    }
  ],
  "livePageUrl": "https://beatapi.io/gpt-image-2-6-api",
  "modelsDirectoryUrl": "https://beatapi.io/models",
  "apiKeysUrl": "https://beatapi.io/dashboard/apikeys"
} as const;

export function resolveBaseUrl(override?: string): string {
  return (override ?? process.env.BEATAPI_BASE_URL ?? DEFAULT_BASE_URL).trim().replace(/\/+$/, '');
}

export function resolveApiKey(override?: string): string | undefined {
  const val = (override ?? process.env.BEATAPI_API_KEY ?? '').trim();
  return val.length > 0 ? val : undefined;
}

export function resolveModel(explicit?: string): string {
  const val = (explicit ?? process.env.BEATAPI_MODEL ?? DEFAULT_MODEL).trim();
  return val.length > 0 ? val : DEFAULT_MODEL;
}

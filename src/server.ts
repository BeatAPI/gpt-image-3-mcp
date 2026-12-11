import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { z } from 'zod';
import { BeatApiClient, BeatApiError, type BeatApiTask, extractOutputUrl } from './client.js';
import { LIVE_PAGE_URL, MODEL_SPECS, SERVER_NAME, SERVER_VERSION, resolveModel } from './config.js';

const httpsUrl = z.string().url().startsWith('https://');
const resolutionEnum = z.enum(["1K","2K","4K"] as [string, ...string[]]).default("1K");
const ratioEnum = z.enum(["auto","1:1","3:2","2:3","4:3","3:4","5:4","4:5","16:9","9:16","2:1","1:2","3:1","1:3","21:9","9:21"] as [string, ...string[]]).default("auto");
const formatEnum = z.enum(["png","gif"] as [string, ...string[]]).default("png");



function okJson(data: unknown) {
  return { content: [{ type: 'text' as const, text: JSON.stringify(data, null, 2) }] };
}

function errJson(err: unknown) {
  if (err instanceof BeatApiError) {
    return { isError: true, content: [{ type: 'text' as const, text: JSON.stringify({ error: err.message, status_code: err.statusCode, error_code: err.errorCode, docs: LIVE_PAGE_URL }, null, 2) }] };
  }
  return { isError: true, content: [{ type: 'text' as const, text: JSON.stringify({ error: err instanceof Error ? err.message : String(err) }, null, 2) }] };
}

function summarize(task: BeatApiTask) {
  return {
    task_id: task.id,
    status: task.status,
    stage: task.stage,
    model: task.model,
    image_url: extractOutputUrl(task),
    poll_after_seconds: task.poll_after_seconds ?? 4,
    usage: task.usage,
    error: task.error ?? (task.error_message ? { code: task.error_code, message: task.error_message } : null),
  };
}

async function submit(client: BeatApiClient, payload: Record<string, unknown>, wait: boolean, timeout: number) {
  const created = await client.createTask(payload);
  if (!wait) {
    return okJson({ ...summarize(created), next_step: `Call gpt_image3_get_task with task_id="${created.id}".` });
  }
  return okJson(summarize(await client.pollUntilDone(created.id, timeout)));
}

export function createMcpServer(options?: { apiKey?: string; baseUrl?: string; localUploads?: boolean }): McpServer {
  const client = new BeatApiClient(options);
  const server = new McpServer({ name: SERVER_NAME, version: SERVER_VERSION });

  server.resource('gpt-image-3-specs', 'gpt-image-3://specs', async (uri) => ({
    contents: [{ uri: uri.href, mimeType: 'application/json', text: JSON.stringify(MODEL_SPECS, null, 2) }],
  }));

  server.tool(
    'gpt_image3_generate_image',
    'Generate a 1K–4K image from text via BeatAPI (GPT Image 3 · default model gpt-image-2.6-flare-beta).',
    {
      prompt: z.string().min(1).max(5000),
      model: z.string().optional().describe('Optional BeatAPI model ID override (defaults to gpt-image-2.6-flare-beta; also supports gpt-image-2.6-sunburst-beta, gpt-image-2.6-flare, gpt-image-2.6-sunburst, gpt-image-2.5-flare).'),
      resolution: resolutionEnum,
      aspect_ratio: ratioEnum.optional(),
      output_format: formatEnum,
      
      
      callback_url: httpsUrl.optional(),
      wait_until_done: z.boolean().default(true),
      timeout_seconds: z.number().int().min(15).max(600).default(180),
    },
    async (args) => {
      try {
        const isGif = args.output_format === 'gif';
        const payload: Record<string, unknown> = {
          model: resolveModel(args.model),
          prompt: args.prompt,
          output_format: args.output_format,
          
          ...(isGif ? {} : {
            resolution: args.resolution,
            aspect_ratio: args.aspect_ratio ?? "auto",
          }),
          ...(args.callback_url ? { callback_url: args.callback_url } : {}),
        };
        return await submit(client, payload, args.wait_until_done, args.timeout_seconds);
      } catch (e) { return errJson(e); }
    },
  );

  server.tool(
    'gpt_image3_edit_image',
    'Edit, mask, upscale, or remix 1 to 16 reference images via BeatAPI (gpt-image-2.6-flare-beta).',
    {
      prompt: z.string().min(1).max(5000),
      images: z.array(httpsUrl).min(1).max(16).describe('1 to 16 public HTTPS PNG/JPEG/WebP reference image URLs.'),
      
      
      model: z.string().optional(),
      resolution: resolutionEnum,
      aspect_ratio: ratioEnum,
      output_format: z.enum(['png']).default('png'),
      
      callback_url: httpsUrl.optional(),
      wait_until_done: z.boolean().default(true),
      timeout_seconds: z.number().int().min(15).max(600).default(180),
    },
    async (args) => {
      try {
        const isLayers = false;
        return await submit(client, {
          model: resolveModel(args.model),
          prompt: args.prompt,
          images: args.images,
          
          aspect_ratio: args.aspect_ratio,
          resolution: args.resolution,
          output_format: args.output_format,
          
          ...(args.callback_url ? { callback_url: args.callback_url } : {}),
        }, args.wait_until_done, args.timeout_seconds);
      } catch (e) { return errJson(e); }
    },
  );

  server.tool(
    'gpt_image3_get_task',
    'Check BeatAPI image task status and retrieve the output URL by task_id.',
    {
      task_id: z.string().min(1),
      wait_until_done: z.boolean().default(false),
      timeout_seconds: z.number().int().min(15).max(600).default(180),
    },
    async (args) => {
      try {
        const task = args.wait_until_done ? await client.pollUntilDone(args.task_id, args.timeout_seconds) : await client.getTask(args.task_id);
        return okJson(summarize(task));
      } catch (e) { return errJson(e); }
    },
  );

  if (options?.localUploads !== false) {
    server.tool(
      'gpt_image3_upload_file',
      'Upload a local PNG/JPEG/WebP image (≤50 MB) to BeatAPI POST /v1/files and return a public HTTPS URL.',
      { file_path: z.string().min(1) },
      async (args) => {
        try { return okJson(await client.uploadFile(args.file_path)); } catch (e) { return errJson(e); }
      },
    );
  }

  server.tool(
    'gpt_image3_pricing_and_specs',
    'Inspect GPT Image 3 watchlist specs, live BeatAPI models (gpt-image-2.6-flare-beta, gpt-image-2.6-sunburst-beta, gpt-image-2.6-flare, gpt-image-2.6-sunburst, gpt-image-2.5-flare), and pricing. Works without an API key.',
    {},
    async () => okJson(MODEL_SPECS),
  );

  return server;
}

import { aiResponseHeaders, createAiRunIdFetch, incomingAiRunId } from "./ai-run-id.server";

// Server-only AI helpers. Neither provider key may ever enter the client bundle.
const GATEWAY_URL = "https://ai.gateway.lovable.dev/v1";
const DEFAULT_MODEL = "openai/gpt-6-astra";
const GEMINI_MODEL = "gemini-2.5-flash";
const geminiStreamUrl = (model: string) =>
  `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:streamGenerateContent?alt=sse`;

export type GatewayMessage = {
  role: "system" | "user" | "assistant";
  content: string;
};

type UpstreamErrorBody = {
  message?: string;
  error?: string | { message?: string };
};

function upstreamErrorMessage(body: UpstreamErrorBody | null): string | undefined {
  return body?.message ?? (typeof body?.error === "string" ? body.error : body?.error?.message);
}

function geminiPayload(messages: GatewayMessage[]) {
  const system = messages.filter(message => message.role === "system").map(message => message.content);
  const contents = messages.filter(message => message.role !== "system").map(message => ({
    role: message.role === "assistant" ? "model" : "user",
    parts: [{ text: message.content }],
  }));
  return {
    ...(system.length > 0 ? { systemInstruction: { parts: system.map(text => ({ text })) } } : {}),
    contents,
  };
}

function responseFailedEvent(message: string): string {
  return `data: ${JSON.stringify({ type: "response.failed", response: { error: { message } } })}\n\n`;
}

type GeminiStreamChunk = {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string; thought?: boolean }> };
    finishReason?: string;
  }>;
  promptFeedback?: { blockReason?: string };
  error?: { message?: string };
};

/** Convert Gemini's SSE chunks to the Responses events already used by the site. */
export function geminiStreamToResponses(body: ReadableStream<Uint8Array>, signal?: AbortSignal): ReadableStream<Uint8Array> {
  const reader = body.getReader();
  const decoder = new TextDecoder();
  const encoder = new TextEncoder();
  let buffer = "";
  let emittedText = false;
  let emittedError = false;

  const consumeFrame = (frame: string, enqueue: (event: object) => void, fail: (message: string) => void) => {
    const data = frame.split(/\r?\n/)
      .filter(line => line.startsWith("data:"))
      .map(line => line.slice(5).trimStart())
      .join("\n")
      .trim();
    if (!data || data === "[DONE]") return;
    let chunk: GeminiStreamChunk;
    try {
      chunk = JSON.parse(data) as GeminiStreamChunk;
    } catch {
      fail("Gemini returned an invalid streaming response.");
      return;
    }
    if (chunk.error?.message) {
      fail(chunk.error.message);
      return;
    }
    if (chunk.promptFeedback?.blockReason) {
      fail(`Gemini blocked this request (${chunk.promptFeedback.blockReason}).`);
      return;
    }
    for (const part of chunk.candidates?.[0]?.content?.parts ?? []) {
      if (part.thought === true || typeof part.text !== "string" || !part.text) continue;
      emittedText = true;
      enqueue({ type: "response.output_text.delta", delta: part.text });
    }
    const finishReason = chunk.candidates?.[0]?.finishReason;
    if (finishReason && !["STOP", "MAX_TOKENS"].includes(finishReason) && ["SAFETY", "RECITATION", "BLOCKLIST", "PROHIBITED_CONTENT", "SPII"].includes(finishReason)) {
      fail(`Gemini stopped this response (${finishReason}).`);
    }
  };

  return new ReadableStream<Uint8Array>({
    async start(controller) {
      const enqueue = (event: object) => controller.enqueue(encoder.encode(`data: ${JSON.stringify(event)}\n\n`));
      const fail = (message: string) => {
        if (emittedError) return;
        emittedError = true;
        controller.enqueue(encoder.encode(responseFailedEvent(message)));
      };
      try {
        while (true) {
          const { done, value } = await reader.read();
          buffer += decoder.decode(value, { stream: !done });
          let boundary = /\r?\n\r?\n/.exec(buffer);
          while (boundary) {
            const frame = buffer.slice(0, boundary.index);
            buffer = buffer.slice(boundary.index + boundary[0].length);
            consumeFrame(frame, enqueue, fail);
            boundary = /\r?\n\r?\n/.exec(buffer);
          }
          if (done) break;
        }
        if (buffer.trim()) consumeFrame(buffer, enqueue, fail);
        if (!emittedText && !emittedError) fail("Gemini returned an empty response. Please try again.");
        if (!emittedError) enqueue({ type: "response.completed", response: {} });
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      } catch (error) {
        if (signal?.aborted || (error instanceof Error && error.name === "AbortError")) {
          controller.close();
          return;
        }
        fail("Gemini streaming stopped unexpectedly. Please try again.");
        controller.enqueue(encoder.encode("data: [DONE]\n\n"));
        controller.close();
      } finally {
        reader.releaseLock();
      }
    },
    async cancel(reason) {
      await reader.cancel(reason);
    },
  });
}

async function streamGeminiChat(messages: GatewayMessage[], request: Request | undefined, key: string, model = GEMINI_MODEL): Promise<Response> {
  const payload = geminiPayload(messages);
  if (payload.contents.length === 0) return Response.json({ error: "AI request needs a user message." }, { status: 400 });

  let upstream: Response;
  try {
    upstream = await fetch(geminiStreamUrl(model), {
      method: "POST",
      signal: request?.signal,
      redirect: "manual",
      headers: { "x-goog-api-key": key, "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
  } catch (error) {
    if (request?.signal.aborted && error instanceof Error && error.name === "AbortError") return new Response(null, { status: 499 });
    return Response.json({ error: "Gemini AI service could not be reached. Please try again." }, { status: 502 });
  }

  if (!upstream.ok || !upstream.body) {
    const body = await upstream.json().catch(() => null) as UpstreamErrorBody | null;
    const message = upstreamErrorMessage(body);
    return Response.json(
      { error: message || `Gemini AI request failed (${upstream.status}).` },
      { status: upstream.status || 502, headers: { "Cache-Control": "no-store" } },
    );
  }

  return new Response(geminiStreamToResponses(upstream.body, request?.signal), {
    status: 200,
    headers: aiResponseHeaders(upstream.headers, "text/event-stream; charset=utf-8"),
  });
}

/**
 * Sathi Agent path: Gemini (Google AI Studio) ONLY.
 * Deliberately never falls back to the Lovable gateway, so this helper
 * cannot spend Lovable credits. The owner adds GEMINI_API_KEY as a
 * server-side secret himself; without it the site shows a friendly
 * "coming soon" message instead of breaking.
 */
export async function streamGeminiOnlyChat(
  messages: GatewayMessage[],
  request?: Request,
): Promise<Response> {
  const key = process.env["GEMINI_API_KEY"]?.trim();
  if (!key) {
    return Response.json(
      {
        code: "agent_not_configured",
        error: "The Sathi Agent is coming soon. Please try again later, or use the free tools on this website.",
      },
      { status: 503, headers: { "Cache-Control": "no-store" } },
    );
  }
  const model =
    process.env["SATHI_AGENT_MODEL"]?.trim() ||
    process.env["GEMINI_FLASH_LITE_MODEL"]?.trim() ||
    "gemini-3.5-flash-lite";
  const response = await streamGeminiChat(messages, request, key, model);
  if (response.status === 429) {
    return Response.json(
      {
        code: "agent_limit",
        error: "Today's free limit has been used up. Please try again tomorrow, or view the Starter plan.",
      },
      { status: 429, headers: { "Cache-Control": "no-store" } },
    );
  }
  return response;
}

export async function streamGatewayChat(
  messages: GatewayMessage[],
  model = DEFAULT_MODEL,
  request?: Request,
): Promise<Response> {
  const key = process.env["LOVABLE_API_KEY"];
  const geminiKey = process.env["GEMINI_API_KEY"];
  if (geminiKey) return streamGeminiChat(messages, request, geminiKey);
  if (!key) return Response.json({ error: "AI service is not configured." }, { status: 500 });

  const gateway = createAiRunIdFetch(request ? incomingAiRunId(request) : undefined);
  let upstream: Response;
  try {
    upstream = await gateway.fetch(`${GATEWAY_URL}/responses`, {
      method: "POST",
      signal: request?.signal,
      headers: { "Lovable-API-Key": key, "Content-Type": "application/json", "X-Lovable-AIG-SDK": "fetch" },
      body: JSON.stringify({ model, input: messages, stream: true, store: false, reasoning: { effort: "medium", summary: "auto" }, include: ["reasoning.encrypted_content"] }),
    });
  } catch (error) {
    if (request?.signal.aborted && error instanceof Error && error.name === "AbortError") return new Response(null, { status: 499 });
    return Response.json({ error: "AI service could not be reached. Please try again." }, { status: 502 });
  }

  if (!upstream.ok || !upstream.body) {
    const body = await upstream.json().catch(() => null) as UpstreamErrorBody | null;
    const error = upstreamErrorMessage(body);
    return Response.json({ error: error || `AI request failed (${upstream.status}).` }, { status: upstream.status, headers: aiResponseHeaders(upstream.headers, "application/json") });
  }

  return new Response(upstream.body, { status: 200, headers: aiResponseHeaders(upstream.headers) });
}

export async function completeGatewayChat(
  messages: GatewayMessage[],
  model = DEFAULT_MODEL,
): Promise<{ ok: true; text: string } | { ok: false; status: number; error: string }> {
  const response = await streamGatewayChat(messages, model);
  if (!response.ok || !response.body) {
    const data = await response.json().catch(() => null) as { error?: string } | null;
    return { ok: false, status: response.status, error: data?.error || `AI request failed (${response.status}).` };
  }
  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let text = "";
  while (true) {
    const { done, value } = await reader.read();
    buffer += decoder.decode(value, { stream: !done });
    const frames = buffer.split(/\r?\n\r?\n/);
    buffer = frames.pop() ?? "";
    for (const frame of frames) for (const line of frame.split(/\r?\n/)) {
      if (!line.startsWith("data:")) continue;
      const raw = line.slice(5).trim();
      if (!raw || raw === "[DONE]") continue;
      const event = JSON.parse(raw) as { type?: string; delta?: string; error?: { message?: string }; response?: { error?: { message?: string } } };
      if (event.type === "response.output_text.delta" && event.delta) text += event.delta;
      if (event.type === "error" || event.type === "response.failed") {
        return { ok: false, status: 502, error: event.error?.message || event.response?.error?.message || "AI generation stopped unexpectedly." };
      }
    }
    if (done) break;
  }
  if (!text.trim()) return { ok: false, status: 502, error: "AI returned an empty response. Please try again." };
  return { ok: true, text: text.trim() };
}

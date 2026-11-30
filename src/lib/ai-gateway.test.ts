import { afterEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { completeGatewayChat, streamGatewayChat, type GatewayMessage } from "./ai-gateway.server";

const originalFetch = globalThis.fetch;
const originalLovableKey = process.env["LOVABLE_API_KEY"];
const originalGeminiKey = process.env["GEMINI_API_KEY"];

const messages: GatewayMessage[] = [
  { role: "system", content: "Reply briefly." },
  { role: "user", content: "Namaste" },
];

function geminiSse(...texts: string[]): Response {
  const frames = texts.map(text => `data: ${JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] })}\r\n\r\n`).join("");
  return new Response(frames, { status: 200, headers: { "Content-Type": "text/event-stream" } });
}

function outputDeltas(streamText: string): string[] {
  return streamText.split(/\r?\n\r?\n/).flatMap(frame => {
    const line = frame.split(/\r?\n/).find(item => item.startsWith("data:"));
    if (!line) return [];
    const raw = line.slice(5).trim();
    if (!raw || raw === "[DONE]") return [];
    const event = JSON.parse(raw) as { type?: string; delta?: string };
    return event.type === "response.output_text.delta" && event.delta ? [event.delta] : [];
  });
}

afterEach(() => {
  globalThis.fetch = originalFetch;
  if (originalLovableKey === undefined) delete process.env["LOVABLE_API_KEY"];
  else process.env["LOVABLE_API_KEY"] = originalLovableKey;
  if (originalGeminiKey === undefined) delete process.env["GEMINI_API_KEY"];
  else process.env["GEMINI_API_KEY"] = originalGeminiKey;
});

describe("Gemini primary AI provider", () => {
  it("uses the saved Gemini key before Lovable and preserves streaming events", async () => {
    process.env["LOVABLE_API_KEY"] = "test-lovable-key";
    process.env["GEMINI_API_KEY"] = "test-gemini-key";
    const calls: Array<{ url: string; init?: RequestInit }> = [];
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      const url = input instanceof Request ? input.url : String(input);
      calls.push({ url, init });
      return geminiSse("Sat ", "Sri Akal");
    }) as typeof fetch;

    const response = await streamGatewayChat(messages);
    assert.equal(response.status, 200);
    assert.equal(calls.length, 1);
    assert.match(calls[0]?.url ?? "", /gemini-2\.5-flash:streamGenerateContent\?alt=sse$/);
    assert.equal(new Headers(calls[0]?.init?.headers).get("x-goog-api-key"), "test-gemini-key");
    const payload = JSON.parse(String(calls[0]?.init?.body)) as {
      systemInstruction: { parts: Array<{ text: string }> };
      contents: Array<{ role: string; parts: Array<{ text: string }> }>;
    };
    assert.equal(payload.systemInstruction.parts[0]?.text, "Reply briefly.");
    assert.deepEqual(payload.contents, [{ role: "user", parts: [{ text: "Namaste" }] }]);
    assert.deepEqual(outputDeltas(await response.text()), ["Sat ", "Sri Akal"]);
  });

  it("keeps Lovable available when Gemini is not configured", async () => {
    process.env["LOVABLE_API_KEY"] = "test-lovable-key";
    delete process.env["GEMINI_API_KEY"];
    const calls: string[] = [];
    globalThis.fetch = (async (input: RequestInfo | URL) => {
      calls.push(input instanceof Request ? input.url : String(input));
      return new Response('data: {"type":"response.output_text.delta","delta":"Lovable"}\n\n', {
        status: 200,
        headers: { "Content-Type": "text/event-stream" },
      });
    }) as typeof fetch;

    const response = await streamGatewayChat(messages);
    assert.equal(response.status, 200);
    assert.equal(calls.length, 1);
    assert.match(calls[0] ?? "", /ai\.gateway\.lovable\.dev\/v1\/responses$/);
    assert.deepEqual(outputDeltas(await response.text()), ["Lovable"]);
  });

  it("reports a missing configuration only when neither provider key exists", async () => {
    delete process.env["LOVABLE_API_KEY"];
    delete process.env["GEMINI_API_KEY"];
    let callCount = 0;
    globalThis.fetch = (async () => {
      callCount += 1;
      return geminiSse("Unexpected");
    }) as typeof fetch;

    const response = await streamGatewayChat(messages);
    assert.equal(response.status, 500);
    assert.equal(callCount, 0);
  });

  it("lets non-streaming AI server functions collect Gemini output", async () => {
    process.env["LOVABLE_API_KEY"] = "test-lovable-key";
    process.env["GEMINI_API_KEY"] = "test-gemini-key";
    let callCount = 0;
    globalThis.fetch = (async () => {
      callCount += 1;
      return geminiSse('{"script":', '"Shorts script"}');
    }) as typeof fetch;

    const result = await completeGatewayChat(messages);
    assert.deepEqual(result, { ok: true, text: '{"script":"Shorts script"}' });
    assert.equal(callCount, 1);
  });
});

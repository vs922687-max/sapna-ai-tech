import { createFileRoute } from "@tanstack/react-router";
import { streamGeminiOnlyChat } from "@/lib/ai-gateway.server";
import { containsSensitiveData, validateSathiMessages } from "@/lib/sathi-agent";
import { buildSathiMessages } from "@/lib/sathi-agent.server";

// Best-effort abuse guard. This in-memory counter resets when the server
// instance restarts; the 10-question free limit itself is client-side
// (localStorage) and is NOT server-enforced. A durable per-user limit
// needs login + database counting, which is a later step.
const hits = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60 * 60 * 1000;
const MAX_PER_WINDOW = 60;

function rateLimited(request: Request): boolean {
  const ip =
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt <= now) {
    hits.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > MAX_PER_WINDOW;
}

export const Route = createFileRoute("/api/sathi-agent")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const origin = request.headers.get("origin");
        if (origin) {
          try {
            if (new URL(origin).host !== new URL(request.url).host) {
              return Response.json({ error: "Invalid origin." }, { status: 403 });
            }
          } catch {
            return Response.json({ error: "Invalid origin." }, { status: 403 });
          }
        }
        if (rateLimited(request)) {
          return Response.json(
            { code: "agent_limit", error: "Too many questions. Please try again later." },
            { status: 429, headers: { "Cache-Control": "no-store" } },
          );
        }
        const messages = validateSathiMessages(await request.json().catch(() => null));
        if (!messages) return Response.json({ error: "Invalid chat request." }, { status: 400 });
        const last = messages[messages.length - 1];
        if (last && containsSensitiveData(last.content)) {
          return Response.json(
            {
              code: "sensitive_data",
              error:
                "Please stop — never share your Aadhaar, bank account details, OTP or password with anyone, including this agent. Rewrite your question without that information.",
            },
            { status: 400, headers: { "Cache-Control": "no-store" } },
          );
        }
        return streamGeminiOnlyChat(buildSathiMessages(messages), request);
      },
    },
  },
});

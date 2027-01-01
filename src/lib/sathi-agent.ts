export const SATHI_FREE_QUESTIONS = 10;
export const SATHI_STORAGE_KEY = "bharat-ai-sathi:sathi-agent:free-questions-used:v1";

export type SathiMessage = { role: "user" | "assistant"; content: string };

export function parseUsedCount(raw: string | null): number {
  const n = Number.parseInt(raw ?? "0", 10);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, SATHI_FREE_QUESTIONS);
}

export function remainingQuestions(used: number): number {
  return Math.max(0, SATHI_FREE_QUESTIONS - parseUsedCount(String(used)));
}

/** Client-side guard only: never send obvious secrets to the AI. */
export function containsSensitiveData(text: string): boolean {
  const digits = text.replace(/[\s-]/g, "");
  return (
    /(?<!\d)\d{12}(?!\d)/.test(digits) || // Aadhaar-like
    /(?<!\d)\d{9,18}(?!\d)/.test(digits) && /(bank|account|khata|ifsc)/i.test(text) ||
    /\b(otp|one time password|password|pin|cvv)\b[^\d]{0,20}\d{4,8}\b/i.test(text)
  );
}

export function validateSathiMessages(input: unknown): SathiMessage[] | null {
  if (!input || typeof input !== "object") return null;
  const messages = (input as { messages?: unknown }).messages;
  if (!Array.isArray(messages) || messages.length === 0 || messages.length > 12) return null;
  const out: SathiMessage[] = [];
  for (const item of messages) {
    if (!item || typeof item !== "object") return null;
    const { role, content } = item as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const trimmed = content.trim();
    if (!trimmed) return null;
    // A visitor's own question stays capped at 1000 characters. The agent's
    // earlier replies can be far longer than that, and they come back in the
    // history with every follow-up — rejecting them here broke every
    // follow-up after a detailed answer ("Invalid chat request"). Trim old
    // assistant replies to a useful size instead of refusing the request.
    if (role === "user" && trimmed.length > 1000) return null;
    out.push({ role, content: role === "assistant" ? trimmed.slice(0, 2000) : trimmed });
  }
  if (out[out.length - 1]?.role !== "user") return null;
  // Keep the newest turns within the total budget; drop the oldest first
  // rather than rejecting a long conversation outright.
  let total = out.reduce((sum, m) => sum + m.content.length, 0);
  while (total > 6000 && out.length > 1) {
    total -= out[0].content.length;
    out.shift();
  }
  return out;
}

export const SATHI_SUGGESTIONS = [
  "मुझे कौन-सी सरकारी योजना मिल सकती है?",
  "फ़ॉर्म भरने के लिए कौन-से दस्तावेज़ चाहिए?",
  "फ़ोटो और हस्ताक्षर का आकार कैसे सही करूँ?",
  "दस्तावेज़ की PDF कैसे बनाऊँ?",
] as const;

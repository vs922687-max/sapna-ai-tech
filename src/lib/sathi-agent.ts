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
  let total = 0;
  for (const item of messages) {
    if (!item || typeof item !== "object") return null;
    const { role, content } = item as { role?: unknown; content?: unknown };
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const trimmed = content.trim();
    if (!trimmed || trimmed.length > 1000) return null;
    total += trimmed.length;
    if (total > 6000) return null;
    out.push({ role, content: trimmed });
  }
  if (out[out.length - 1]?.role !== "user") return null;
  return out;
}

export const SATHI_SUGGESTIONS = [
  "Mujhe kaun si sarkari yojana mil sakti hai?",
  "Form bharne ke liye kaun se documents chahiye?",
  "Photo aur signature ka size kaise sahi karun?",
  "Document ki PDF kaise banaun?",
] as const;

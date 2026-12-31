export const VOICE_NOTES_PAGE_URL = "https://www.bharataisathi.com/voice-to-text-notes";
export interface VoiceNote { id: string; title: string; text: string; createdAt: string; updatedAt: string }
export const VOICE_LANGS = [
  { code: "en-IN", label: "English (India)" },
  { code: "en-US", label: "English (US)" },
  { code: "hi-IN", label: "Hindi" },
  { code: "pa-IN", label: "Punjabi" },
] as const;
export function wordCount(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/).length : 0;
}
export function appendTranscript(existing: string, chunk: string): string {
  const c = chunk.trim();
  if (!c) return existing;
  if (!existing.trim()) return c;
  return existing.endsWith("\n") ? existing + c : existing.replace(/\s+$/, "") + " " + c;
}
export function addPunctuation(text: string, mark: "." | "," | "?" | "\n"): string {
  const t = text.replace(/\s+$/, "");
  if (!t) return text;
  if (mark === "\n") return t + "\n";
  if (/[.,?]$/.test(t)) return t.slice(0, -1) + mark + " ";
  return t + mark + " ";
}
export function noteTitle(text: string, fallback = "Untitled note"): string {
  const first = text.trim().split("\n")[0]?.trim() ?? "";
  if (!first) return fallback;
  return first.length > 48 ? first.slice(0, 48).trimEnd() + "…" : first;
}
export function parseNotes(raw: string | null): VoiceNote[] {
  if (!raw) return [];
  try {
    const arr = JSON.parse(raw) as unknown;
    if (!Array.isArray(arr)) return [];
    return arr.filter((n): n is VoiceNote =>
      typeof n === "object" && n !== null &&
      typeof (n as VoiceNote).id === "string" && typeof (n as VoiceNote).text === "string");
  } catch { return []; }
}
export function upsertNote(notes: VoiceNote[], note: VoiceNote): VoiceNote[] {
  const rest = notes.filter((n) => n.id !== note.id);
  return [note, ...rest].sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
}
export function noteFilename(title: string): string {
  const base = title.toLowerCase().replace(/[^\w]+/g, "-").replace(/^-+|-+$/g, "") || "voice-note";
  return `${base}.txt`;
}
export function voiceShareText(noteText: string): string {
  return noteText.trim() ? noteText.trim() : `Voice to Text Notes — free, no login: ${VOICE_NOTES_PAGE_URL}`;
}

import { Link, useRouterState } from "@tanstack/react-router";
import { Bot, Send, Sparkles, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  SATHI_FREE_QUESTIONS,
  SATHI_STORAGE_KEY,
  SATHI_SUGGESTIONS,
  containsSensitiveData,
  parseUsedCount,
  remainingQuestions,
  type SathiMessage,
} from "@/lib/sathi-agent";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const WELCOME: SathiMessage = {
  role: "assistant",
  content:
    "Hello! I am the Sathi Agent. If you need help with any task, you can use me — answers to 10 questions are free. Ask about forms, schemes or documents. You may ask in English, Hindi, Punjabi or Hinglish.",
};


function renderRich(text: string) {
  // Render the small markdown subset the agent emits: **bold**, *italic*
  // and [label](url) links, so raw markdown never leaks into the chat.
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\)|\*[^*\n]+\*)/g);
  return parts.map((part, k) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return <strong key={k}>{part.slice(2, -2)}</strong>;
    }
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const [, label, href] = link;
      const internal = href.startsWith("/");
      if (internal || href.startsWith("https://")) {
        return (
          <a
            key={k}
            href={href}
            className="font-medium text-primary underline underline-offset-2"
            {...(internal ? {} : { target: "_blank", rel: "noopener noreferrer" })}
          >
            {label}
          </a>
        );
      }
      return label;
    }
    if (part.startsWith("*") && part.endsWith("*") && part.length > 2) {
      return <em key={k}>{part.slice(1, -1)}</em>;
    }
    return part.replace(/^#{1,3}\s+/gm, "");
  });
}

export function SathiAgentChat({ className }: { className?: string }) {
  const [messages, setMessages] = useState<SathiMessage[]>([WELCOME]);
  const [input, setInput] = useState("");
  const [used, setUsed] = useState(0);
  const [busy, setBusy] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try { setUsed(parseUsedCount(window.localStorage.getItem(SATHI_STORAGE_KEY))); } catch { /* private mode */ }
  }, []);
  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, busy]);

  const remaining = remainingQuestions(used);
  const exhausted = remaining <= 0;

  async function send(raw: string) {
    const text = raw.trim();
    if (!text || busy || exhausted) return;
    if (containsSensitiveData(text)) {
      setMessages((m) => [...m, { role: "user", content: text }, {
        role: "assistant",
        content: "Please stop — never share your Aadhaar, bank account details, OTP or password with anyone, not even with me. Please write your question again without that information.",
      }]);
      setInput("");
      return;
    }
    const next = [...messages.filter((m) => m !== WELCOME), { role: "user" as const, content: text }]
      .slice(-12)
      // Long earlier answers are trimmed before sending so a follow-up
      // question is never rejected for carrying a detailed reply.
      .map((m) => (m.role === "assistant" ? { ...m, content: m.content.slice(0, 2000) } : m));
    setMessages((m) => [...m, { role: "user", content: text }, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    try {
      const res = await fetch("/api/sathi-agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: next }),
      });
      if (!res.ok || !res.body) {
        const data = (await res.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || "The agent is not responding right now. Please try again after a short while.");
      }
      // Count only a question the agent actually started answering.
      const newUsed = Math.min(SATHI_FREE_QUESTIONS, used + 1);
      setUsed(newUsed);
      try { window.localStorage.setItem(SATHI_STORAGE_KEY, String(newUsed)); } catch { /* ignore */ }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let answer = "";
      while (true) {
        const { done, value } = await reader.read();
        buffer += decoder.decode(value, { stream: !done });
        const frames = buffer.split(/\r?\n\r?\n/);
        buffer = frames.pop() ?? "";
        for (const frame of frames) {
          for (const line of frame.split(/\r?\n/)) {
            if (!line.startsWith("data:")) continue;
            const rawData = line.slice(5).trim();
            if (!rawData || rawData === "[DONE]") continue;
            try {
              const event = JSON.parse(rawData) as { type?: string; delta?: string; response?: { error?: { message?: string } } };
              if (event.type === "response.output_text.delta" && event.delta) answer += event.delta;
              if (event.type === "response.failed") throw new Error(event.response?.error?.message || "The agent stopped. Please try again.");
            } catch (e) {
              if (e instanceof Error && e.message.includes("agent stopped")) throw e;
            }
          }
        }
        if (answer) {
          const snapshot = answer;
          setMessages((m) => [...m.slice(0, -1), { role: "assistant", content: snapshot }]);
        }
        if (done) break;
      }
      if (!answer.trim()) throw new Error("The agent did not give an answer. Please try again.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Something went wrong. Please try again.";
      setMessages((m) => [...m.slice(0, -1), { role: "assistant", content: message }]);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className={cn("flex min-h-0 flex-col overflow-hidden rounded-3xl border border-primary/30 bg-card shadow-glow", className)}>
      <div className="bg-gradient-primary px-5 py-4 text-primary-foreground">
        <div className="flex items-center gap-2 font-display text-lg font-bold">
          <Bot className="h-5 w-5" /> Sathi Agent
          <span className="rounded-full bg-white/25 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide">New</span>
        </div>
        <p className="mt-1 text-sm opacity-95">
          If you need the agent's help with any task, you can use it — answers to 10 questions are free. You may ask in English, Hindi, Punjabi or Hinglish.
        </p>
        <p className="mt-1 text-xs font-semibold opacity-95" aria-live="polite">
          {exhausted ? "Your 10 free questions are used up." : `Free questions left: ${remaining} / ${SATHI_FREE_QUESTIONS}`}
        </p>
      </div>

      <div ref={scrollRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={cn("max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed",
            m.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-muted text-foreground")}>
            {m.content ? renderRich(m.content) : busy ? "Thinking…" : ""}
          </div>
        ))}
        {messages.length <= 1 && (
          <div className="flex flex-wrap gap-2 pt-1">
            {SATHI_SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => void send(s)}
                className="rounded-full border border-primary/40 px-3 py-1.5 text-xs font-medium text-primary hover:bg-primary/10">
                {s}
              </button>
            ))}
          </div>
        )}
      </div>

      {exhausted ? (
        <div className="border-t border-border px-5 py-4 text-sm">
          <p className="font-semibold">Your 10 free questions are used up.</p>
          <p className="mt-1 text-muted-foreground">
            For more questions, form filling or any other task with the agent, a fee applies — the Starter plan is just ₹99/month.
            With the plan, you can get more work done by the agent, within the daily free limit.
          </p>
          <Button asChild className="mt-3 w-full bg-gradient-primary text-primary-foreground hover:opacity-90">
            <Link to="/pricing">View Starter ₹99/month</Link>
          </Button>
        </div>
      ) : (
        <form className="flex gap-2 border-t border-border p-3" onSubmit={(e) => { e.preventDefault(); void send(input); }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={1000}
            placeholder="Write your question…"
            aria-label="Write a question for the Sathi Agent"
            className="min-w-0 flex-1 rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/50"
          />
          <Button type="submit" disabled={busy || !input.trim()} aria-label="Send question"
            className="bg-gradient-primary text-primary-foreground hover:opacity-90">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      )}
      <p className="px-4 pb-3 text-[11px] leading-snug text-muted-foreground">
        This is an AI helper, not a government office. Never send Aadhaar, bank details or an OTP. Check final information on the official government portal.
      </p>
    </div>
  );
}

export default function SathiAgentWidget() {
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  if (pathname === "/sathi-agent") return null;
  return (
    <div className="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
      {open && <SathiAgentChat className="h-[min(620px,calc(100dvh-7rem))] w-[min(400px,calc(100vw-2rem))]" />}
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        aria-label={open ? "Close Sathi Agent" : "Open Sathi Agent — 10 free questions"}
        className="flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-3.5 font-display text-sm font-bold text-primary-foreground shadow-glow transition hover:opacity-90"
      >
        {open ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
        {open ? "Close" : "Sathi Agent · 10 questions FREE"}
        {!open && <span className="rounded-full bg-white/25 px-2 py-0.5 text-[10px] uppercase">New</span>}
      </button>
    </div>
  );
}

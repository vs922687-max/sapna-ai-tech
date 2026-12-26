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
    "Sat Sri Akal ji! Main Sathi Agent haan. Kise kamm vich meri help chahidi hai taan mainu use kar sakde ho — sirf 10 sawalan de jawab free vich milange. Form, yojana ja documents baare puchho.",
};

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
        content: "Ruko ji — Aadhaar, bank account, OTP ya password kise naal share na karo, mere naal vi nahi. Bina eh jaankari de sawal phir likho.",
      }]);
      setInput("");
      return;
    }
    const next = [...messages.filter((m) => m !== WELCOME), { role: "user" as const, content: text }].slice(-12);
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
        throw new Error(data?.error || "Agent hun jawab nahi de reha. Thodi der baad phir try karo.");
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
              if (event.type === "response.failed") throw new Error(event.response?.error?.message || "Agent ruk gaya, phir try karo.");
            } catch (e) {
              if (e instanceof Error && e.message.includes("ruk gaya")) throw e;
            }
          }
        }
        if (answer) {
          const snapshot = answer;
          setMessages((m) => [...m.slice(0, -1), { role: "assistant", content: snapshot }]);
        }
        if (done) break;
      }
      if (!answer.trim()) throw new Error("Agent ne jawab nahi ditta. Phir try karo.");
    } catch (error) {
      const message = error instanceof Error ? error.message : "Kuch galat ho gaya. Phir try karo.";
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
          Kise kamm vich agent di help chahidi hai taan agent use kar sakde ho — sirf 10 sawalan de jawab free vich.
        </p>
        <p className="mt-1 text-xs font-semibold opacity-95" aria-live="polite">
          {exhausted ? "Free 10 sawal pure ho gaye ne." : `Free sawal bache: ${remaining} / ${SATHI_FREE_QUESTIONS}`}
        </p>
      </div>

      <div ref={scrollRef} className="min-h-0 flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
        {messages.map((m, i) => (
          <div key={i} className={cn("max-w-[88%] whitespace-pre-wrap rounded-2xl px-4 py-3 text-sm leading-relaxed",
            m.role === "user" ? "ml-auto bg-primary text-primary-foreground" : "bg-muted text-foreground")}>
            {m.content || (busy ? "Soch reha haan…" : "")}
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
          <p className="font-semibold">10 free sawal pure ho gaye ne.</p>
          <p className="mt-1 text-muted-foreground">
            Is ton upar sawal, form fill ja kise kamm layi agent chahida hai taan shulk dena pavega — Starter plan sirf ₹99/month.
            Plan naal agent ton hor zyada kamm karwa sakde ho, roz di free limit de andar.
          </p>
          <Button asChild className="mt-3 w-full bg-gradient-primary text-primary-foreground hover:opacity-90">
            <Link to="/pricing">Starter ₹99/month vekho</Link>
          </Button>
        </div>
      ) : (
        <form className="flex gap-2 border-t border-border p-3" onSubmit={(e) => { e.preventDefault(); void send(input); }}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            maxLength={1000}
            placeholder="Apna sawal likho…"
            aria-label="Sathi Agent nu sawal likho"
            className="min-w-0 flex-1 rounded-xl border border-input bg-background px-3 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/50"
          />
          <Button type="submit" disabled={busy || !input.trim()} aria-label="Sawal bhejo"
            className="bg-gradient-primary text-primary-foreground hover:opacity-90">
            <Send className="h-4 w-4" />
          </Button>
        </form>
      )}
      <p className="px-4 pb-3 text-[11px] leading-snug text-muted-foreground">
        Eh AI helper hai, sarkari daftar nahi. Aadhaar/bank/OTP kade na bhejo. Final jaankari official sarkari portal te check karo.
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
        aria-label={open ? "Sathi Agent band karo" : "Sathi Agent kholo — 10 sawal free"}
        className="flex items-center gap-2 rounded-full bg-gradient-primary px-5 py-3.5 font-display text-sm font-bold text-primary-foreground shadow-glow transition hover:opacity-90"
      >
        {open ? <X className="h-5 w-5" /> : <Sparkles className="h-5 w-5" />}
        {open ? "Band karo" : "Sathi Agent · 10 sawal FREE"}
        {!open && <span className="rounded-full bg-white/25 px-2 py-0.5 text-[10px] uppercase">New</span>}
      </button>
    </div>
  );
}

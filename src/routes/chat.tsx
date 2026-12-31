import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Send, Sparkles, Loader2, ArrowLeft, User as UserIcon } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { cn } from "@/lib/utils";
import { openAdvertisingPreferences, openCookiePreferences } from "@/components/cookie-consent";

export const Route = createFileRoute("/chat")({
  head: () => ({
    meta: [
      { title: "AI Chat — Bharat AI Sathi" },
      { name: "description", content: "Multilingual AI chat in Hindi, English and Indian languages. Powered by Gemini." },
      { property: "og:title", content: "AI Chat — Bharat AI Sathi" },
      { property: "og:description", content: "Multilingual AI chat in Hindi, English and Indian languages. Powered by Gemini." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://www.bharataisathi.com/chat" },
    ],
    links: [{ rel: "canonical", href: "https://www.bharataisathi.com/chat" }],
  }),
  component: ChatPage,
});

type Msg = { role: "user" | "assistant"; content: string };

function ChatPage() {
  const nav = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [streaming, setStreaming] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) =>
      setUser(session?.user ?? null),
    );
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  useEffect(() => {
    inputRef.current?.focus();
  }, [streaming]);

  const send = async () => {
    const text = input.trim();
    if (!text || streaming) return;
    setInput("");
    const next: Msg[] = [...messages, { role: "user", content: text }, { role: "assistant", content: "" }];
    setMessages(next);
    setStreaming(true);

    try {
      const { data: sess } = await supabase.auth.getSession();
      const token = sess.session?.access_token;
      if (!token) {
        toast.error("Please sign in to use chat.");
        setMessages((m) => m.slice(0, -1));
        return;
      }
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({
          preset: "chat",
          messages: next.slice(0, -1).map((m) => ({ role: m.role, content: m.content })),
        }),
      });

      if (!res.ok || !res.body) {
        const data = await res.json().catch(() => null) as { error?: string } | null;
        toast.error(data?.error || `Chat failed (${res.status}).`);
        setMessages((m) => m.slice(0, -1));
        return;
      }

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let assistant = "";

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() ?? "";
        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed || !trimmed.startsWith("data:")) continue;
          const data = trimmed.slice(5).trim();
          if (data === "[DONE]") continue;
          try {
            const json = JSON.parse(data);
            const delta = json.type === "response.output_text.delta" ? json.delta ?? "" : "";
            if (delta) {
              assistant += delta;
              setMessages((prev) => {
                const copy = [...prev];
                copy[copy.length - 1] = { role: "assistant", content: assistant };
                return copy;
              });
            }
          } catch {
            /* ignore parse errors on partial frames */
          }
        }
      }
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Network error");
      setMessages((m) => m.slice(0, -1));
    } finally {
      setStreaming(false);
    }
  };

  const suggestions = [
    "Give me a startup idea",
    "Write a LinkedIn post about AI in India",
    "Explain UPI to a 10-year-old",
    "Diwali marketing plan for a D2C brand",
  ];

  return (
    <div>
      <div className="flex h-[100dvh] flex-col">
      {/* Top bar */}
      <header className="glass-strong flex h-14 items-center justify-between border-b border-border/50 px-4 sm:px-6">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="icon" onClick={() => nav({ to: "/" })}>
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[oklch(0.76_0.17_55)] via-white to-[oklch(0.66_0.16_155)]">
              <Sparkles className="h-4 w-4 text-[oklch(0.18_0.03_60)]" />
            </div>
            <div className="leading-none">
              <div className="font-display text-sm font-bold">AI Chat</div>
              <div className="text-[10px] text-muted-foreground">Gemini 2.5 Flash</div>
            </div>
          </div>
        </div>
        <div>
          {user ? (
            <div className="glass flex items-center gap-2 rounded-full px-3 py-1.5 text-xs">
              <UserIcon className="h-3 w-3" /> {user.email}
            </div>
          ) : (
            <Button asChild size="sm" variant="outline">
              <Link to="/auth">Sign in to chat</Link>
            </Button>
          )}
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto">
        <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6">
          {messages.length === 0 ? (
            <div className="mt-10 text-center">
              <h1 className="font-display text-3xl font-bold sm:text-4xl">
                Hello! I’m your <span className="text-gradient-tricolor">AI Sathi</span>
              </h1>
              <p className="mt-3 text-muted-foreground">
                Ask me anything in Hindi, English, or any Indian language.
              </p>
              <div className="mt-8 grid gap-2 sm:grid-cols-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => setInput(s)}
                    className="glass rounded-xl border border-border/60 p-3 text-left text-sm hover:border-primary/40"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="space-y-6">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={cn(
                    "flex gap-3",
                    m.role === "user" ? "justify-end" : "justify-start",
                  )}
                >
                  {m.role === "assistant" && (
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-[oklch(0.76_0.17_55)] via-white to-[oklch(0.66_0.16_155)]">
                      <Sparkles className="h-4 w-4 text-[oklch(0.18_0.03_60)]" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed",
                      m.role === "user"
                        ? "bg-gradient-to-br from-primary to-[oklch(0.68_0.2_30)] text-primary-foreground"
                        : "glass border border-border/40",
                    )}
                  >
                    {m.content || (
                      <span className="inline-flex items-center gap-2 text-muted-foreground">
                        <Loader2 className="h-3 w-3 animate-spin" /> Thinking...
                      </span>
                    )}
                  </div>
                </div>
              ))}
              <div ref={bottomRef} />
            </div>
          )}
        </div>
      </div>

      {/* Composer */}
      <div className="border-t border-border/50 bg-background/60 backdrop-blur-xl">
        <div className="mx-auto max-w-3xl px-4 py-4 sm:px-6">
          <div className="glass flex items-end gap-2 rounded-2xl border border-border/60 p-2">
            <Textarea
              ref={inputRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && !e.shiftKey) {
                  e.preventDefault();
                  send();
                }
              }}
              placeholder="Ask anything... (Shift+Enter for new line)"
              rows={1}
              className="min-h-10 flex-1 resize-none border-0 bg-transparent focus-visible:ring-0"
            />
            <Button
              onClick={send}
              disabled={streaming || !input.trim()}
              size="icon"
              className="shrink-0 bg-gradient-to-br from-primary to-[oklch(0.68_0.2_30)] text-primary-foreground shadow-glow hover:opacity-90"
            >
              {streaming ? <Loader2 className="h-4 w-4 animate-spin" /> : <Send className="h-4 w-4" />}
            </Button>
          </div>
          <p className="mt-2 text-center text-[10px] text-muted-foreground">
            Bharat AI Sathi can make mistakes. Verify important information.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-4 text-xs text-muted-foreground">
            <button type="button" onClick={openCookiePreferences} className="hover:text-primary">Cookie settings</button>
            <button type="button" onClick={openAdvertisingPreferences} className="hover:text-primary">Advertising preferences</button>
            <Link to="/privacy" className="hover:text-primary">Privacy Policy</Link>
          </div>
        </div>
      </div>
      </div>

      <section className="mx-auto max-w-3xl px-4 py-14 sm:px-6" aria-label="AI Chat guide">
        <h2 className="font-display text-2xl font-bold sm:text-3xl">What this tool does</h2>
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <p>
            AI Chat is your multilingual assistant on Bharat AI Sathi. You can ask questions in
            Hindi, English or another Indian language and receive a clear, conversational
            answer, then ask follow-up questions in the same chat so the assistant remembers
            the context of your conversation. Use it to understand a difficult topic in simple
            words, draft a letter, message or social media post, plan a small business idea,
            prepare study notes, or think through everyday decisions. This guide is free for
            everyone to read without logging in. To send messages in the chat itself, sign in
            first, because each conversation is linked to your account. Treat the assistant
            like a helpful companion, not an authority: it can make mistakes, so verify
            important information before you act on it.
          </p>
        </div>

        <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">How to use it</h2>
        <ol className="mt-5 list-decimal space-y-3 pl-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <li>Tap <strong className="text-foreground">Sign in to chat</strong> at the top and complete sign-in. Reading this guide never needs an account, but sending a message does.</li>
          <li>Type your question in the box at the bottom, or tap one of the suggestion cards to start. Press Enter to send, and Shift+Enter when you want a new line.</li>
          <li>Be specific. Mention your city, budget, class, business type or deadline, and say which language you want the answer in, for example simple Hindi or easy English.</li>
          <li>Ask follow-up questions instead of starting again. You can say “explain that more simply”, “give an example”, or “make it shorter” and the chat keeps the earlier context.</li>
          <li>Read the full answer critically. Check dates, prices, eligibility rules and official procedures from the original government, bank, school or company source before relying on them.</li>
          <li>Never paste a password, OTP, full bank details, Aadhaar number or other private document information into any chat, including this one.</li>
        </ol>

        <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Practical examples</h2>
        <div className="mt-5 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <p>
            A student in Patna can ask for a Class 10 science chapter explained in simple Hindi
            with one everyday example, then request five practice questions. A kirana shop
            owner in Ludhiana can ask for a Diwali offer message for WhatsApp, a simple plan to
            reduce dead stock, or help writing a polite payment reminder to customers. A job
            seeker in Indore can draft a leave application, practise interview answers in easy
            English, and ask how to explain a gap in work history honestly. A parent in Jaipur
            can ask what UPI is in words a ten-year-old would understand. In each case, the
            better your question, the more useful the answer, and personal, medical, legal or
            financial decisions should still be confirmed with a qualified professional.
          </p>
        </div>

        <h2 className="mt-12 font-display text-2xl font-bold sm:text-3xl">Frequently asked questions</h2>
        <div className="mt-5 space-y-3">
          <details className="glass rounded-2xl border border-border/60 p-5">
            <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">Can I read about this tool without logging in?</summary>
            <p className="mt-2 text-sm text-muted-foreground">Yes. This complete guide below the chat is publicly readable without any account. You only need to sign in when you want to send messages and receive answers in the chat above.</p>
          </details>
          <details className="glass rounded-2xl border border-border/60 p-5">
            <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">Which languages can I use in the chat?</summary>
            <p className="mt-2 text-sm text-muted-foreground">You can write in Hindi, English or another Indian language, and you can also ask for the reply in a particular language or in very simple words. If an answer is too difficult, ask the assistant to simplify it.</p>
          </details>
          <details className="glass rounded-2xl border border-border/60 p-5">
            <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">Can the AI make mistakes?</summary>
            <p className="mt-2 text-sm text-muted-foreground">Yes. Like every AI assistant, it can be wrong or out of date, especially about prices, deadlines, scheme rules and current events. Always verify important information from the official source before you spend money or submit a form.</p>
          </details>
          <details className="glass rounded-2xl border border-border/60 p-5">
            <summary className="cursor-pointer list-none text-sm font-semibold sm:text-base">What should I never share in the chat?</summary>
            <p className="mt-2 text-sm text-muted-foreground">Never share passwords, OTPs, PINs, full bank or card details, Aadhaar numbers, or private documents. Describe your problem in general words instead, and contact your bank or the concerned office directly for account matters.</p>
          </details>
        </div>
      </section>
    </div>
  );
}

import { useMemo, useState } from "react";
import { Check, Copy, Lightbulb, Zap } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { buildShortsPack, HOOK_LANGUAGES, POSTING_TIPS, viralHooks, type HookLanguage } from "@/lib/shorts-helpers";

function CopyBlock({ title, text }: { title: string; text: string }) {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
      toast.success(`${title} copied`);
    } catch {
      toast.error("Copy failed — select the text and copy it.");
    }
  };
  return (
    <div className="rounded-xl border border-border bg-card/60 p-3">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h4 className="text-sm font-semibold">{title}</h4>
        <Button type="button" size="sm" variant="outline" onClick={copy} className="h-8 shrink-0">
          {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} Copy
        </Button>
      </div>
      <pre className="whitespace-pre-wrap break-words font-sans text-sm text-muted-foreground">{text}</pre>
    </div>
  );
}

/** Free client-side viral pack: hooks + 30s script + caption/hashtags/pinned comment. No AI/login needed. */
export function ShortsQuickPack({ topic }: { topic: string }) {
  const [language, setLanguage] = useState<HookLanguage>("hinglish");
  const [hookIndex, setHookIndex] = useState(0);
  const hooks = useMemo(() => viralHooks(topic, language), [topic, language]);
  const hook = hooks[Math.min(hookIndex, hooks.length - 1)];
  const pack = useMemo(() => buildShortsPack(topic, hook, language), [topic, hook, language]);

  return (
    <section className="mt-6 rounded-2xl border border-primary/25 bg-gradient-to-b from-primary/5 to-transparent p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <Zap className="h-5 w-5 text-primary" />
        <h3 className="font-display text-base font-bold sm:text-lg">Viral Quick Pack — Free, no AI needed</h3>
        <span className="rounded-full bg-primary/15 px-2 py-0.5 text-[11px] font-semibold text-primary">No login or AI credits needed</span>
      </div>
      <p className="mt-1.5 text-sm text-muted-foreground">
        Enter a topic above and choose a hook — a 30-second script, caption, hashtags and pinned comment are ready instantly.
      </p>

      <div className="mt-4 flex flex-wrap gap-2" role="group" aria-label="Hook language">
        {HOOK_LANGUAGES.map((l) => (
          <Button key={l.id} type="button" size="sm" variant={language === l.id ? "default" : "outline"}
            aria-pressed={language === l.id} onClick={() => { setLanguage(l.id); setHookIndex(0); }}>
            {l.label}
          </Button>
        ))}
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {hooks.map((h, i) => (
          <button key={h} type="button" aria-pressed={i === hookIndex} onClick={() => setHookIndex(i)}
            className={cn("rounded-xl border p-3 text-left text-sm transition-colors",
              i === hookIndex ? "border-primary bg-primary/10 ring-1 ring-primary/40" : "border-border bg-card/60 hover:border-primary/50")}>
            <span className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-muted-foreground">Hook {i + 1} · 0-2s</span>
            {h}
          </button>
        ))}
      </div>

      <div className="mt-4 grid gap-3 lg:grid-cols-2">
        <CopyBlock title="30-Second Script (Hook → Problem → Demo → CTA)" text={pack.script} />
        <div className="space-y-3">
          <CopyBlock title="Caption" text={pack.caption} />
          <CopyBlock title="Hashtags" text={pack.hashtags} />
          <CopyBlock title="Pinned Comment" text={pack.pinnedComment} />
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-border bg-card/60 p-3">
        <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
          <Lightbulb className="h-4 w-4 text-primary" /> Posting Time Tips
        </h4>
        <ul className="list-disc space-y-1 pl-5 text-sm text-muted-foreground">
          {POSTING_TIPS.map((tip) => <li key={tip}>{tip}</li>)}
        </ul>
      </div>
    </section>
  );
}

import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  BellRing,
  CalendarPlus,
  CheckCircle2,
  Copy,
  Pencil,
  ShieldCheck,
  Share2,
  Trash2,
} from "lucide-react";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";
import { Button } from "@/components/ui/button";
import {
  DEADLINE_PAGE_URL,
  DEADLINE_STORAGE_KEY,
  buildIcs,
  daysLeftLabel,
  deadlineStatus,
  formatDateLabel,
  isValidDateString,
  parseDocuments,
  parseStoredReminders,
  reminderShareText,
  sortReminders,
  todayString,
  type DeadlineReminder,
  type DeadlineStatus,
} from "@/lib/deadline-reminder";

const TITLE = "Sarkari Deadline Reminder — Form Ki Last Date Yaad Rakho | Bharat AI Sathi";
const DESCRIPTION =
  "Sarkari form ya yojana ki last date yahan save karo, kitne din bache hain dekho, documents checklist banao aur WhatsApp par share karo. Free, bina login — data sirf aapke phone mein rehta hai.";
const PAGE_URL = DEADLINE_PAGE_URL;

export const Route = createFileRoute("/deadline-reminder")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: PAGE_URL },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
    ],
    links: [{ rel: "canonical", href: PAGE_URL }],
  }),
  component: DeadlineReminderPage,
});

const inputClass =
  "w-full rounded-xl border border-border/60 bg-card px-3 py-3 text-base outline-none focus:border-primary/60";

const STATUS_STYLES: Record<DeadlineStatus, string> = {
  overdue: "border-red-500/50 bg-red-500/10 text-red-600 dark:text-red-400",
  today: "border-red-500/50 bg-red-500/10 text-red-600 dark:text-red-400",
  soon: "border-amber-500/50 bg-amber-500/10 text-amber-700 dark:text-amber-400",
  upcoming: "border-[oklch(0.66_0.16_155)]/40 bg-[oklch(0.66_0.16_155)]/10 text-[oklch(0.55_0.16_155)] dark:text-[oklch(0.72_0.16_155)]",
  done: "border-border/60 bg-muted/40 text-muted-foreground",
};

function newId(): string {
  return typeof crypto !== "undefined" && "randomUUID" in crypto
    ? crypto.randomUUID()
    : `r-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function DeadlineReminderPage() {
  const [reminders, setReminders] = useState<DeadlineReminder[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [note, setNote] = useState("");
  const [documentsText, setDocumentsText] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const today = todayString();

  // localStorage is read only after mount: this page is prerendered.
  useEffect(() => {
    try {
      setReminders(parseStoredReminders(window.localStorage.getItem(DEADLINE_STORAGE_KEY)));
    } catch {
      setReminders([]);
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(DEADLINE_STORAGE_KEY, JSON.stringify(reminders));
    } catch {
      // Storage full/blocked: reminders still work for this visit.
    }
  }, [reminders, loaded]);

  const sorted = useMemo(() => sortReminders(reminders), [reminders]);
  const pendingCount = reminders.filter((r) => !r.done).length;

  const resetForm = () => {
    setName("");
    setDate("");
    setNote("");
    setDocumentsText("");
    setEditingId(null);
    setError("");
  };

  const save = (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim()) {
      setError("Pehle form ya yojana ka naam likho.");
      return;
    }
    if (!isValidDateString(date)) {
      setError("Last date chuno — calendar se sahi tareekh select karo.");
      return;
    }
    const documents = parseDocuments(documentsText);
    if (editingId) {
      setReminders((prev) =>
        prev.map((r) =>
          r.id === editingId ? { ...r, name: name.trim(), date, note: note.trim(), documents } : r,
        ),
      );
    } else {
      setReminders((prev) => [
        ...prev,
        {
          id: newId(),
          name: name.trim(),
          date,
          note: note.trim(),
          documents,
          done: false,
          createdAt: Date.now(),
        },
      ]);
    }
    resetForm();
  };

  const startEdit = (reminder: DeadlineReminder) => {
    setEditingId(reminder.id);
    setName(reminder.name);
    setDate(reminder.date);
    setNote(reminder.note);
    setDocumentsText(reminder.documents.join("\n"));
    setError("");
    formRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const addExamples = () => {
    // Clearly-labelled examples with relative dates — never real deadlines.
    const inDays = (days: number) => {
      const d = new Date();
      d.setDate(d.getDate() + days);
      return todayString(d);
    };
    setReminders((prev) => [
      ...prev,
      {
        id: newId(),
        name: "Example: Scholarship form (sirf example hai)",
        date: inDays(7),
        note: "Yeh sirf example hai — apni asli last date khud check karke daalo.",
        documents: ["Marksheet", "Bank passbook", "Photo"],
        done: false,
        createdAt: Date.now(),
      },
      {
        id: newId(),
        name: "Example: Sarkari naukri form (sirf example hai)",
        date: inDays(21),
        note: "Yeh sirf example hai — apni asli last date khud check karke daalo.",
        documents: ["Photo", "Signature", "Certificate"],
        done: false,
        createdAt: Date.now() + 1,
      },
    ]);
  };

  const downloadIcs = (reminder: DeadlineReminder) => {
    const blob = new Blob([buildIcs(reminder)], { type: "text/calendar;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `${reminder.name.replace(/[^\p{L}\p{N}]+/gu, "-").replace(/^-|-$/g, "") || "reminder"}.ics`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-dvh bg-background text-foreground">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 pb-16 pt-12 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary">
          Deadline Reminder · ਆਖਰੀ ਤਾਰੀਖ਼ ਯਾਦ ਰੱਖੋ
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
          Form ki last date <span className="text-gradient-tricolor">bhoolna band!</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Sarkari form ya yojana ka naam aur last date yahan save karo. Kitne din bache hain,
          documents ki checklist aur WhatsApp share — sab asaan Hindi/Hinglish mein. Free hai,
          login ki zaroorat nahi.
        </p>
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[oklch(0.66_0.16_155)]/40 bg-[oklch(0.66_0.16_155)]/10 p-4">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[oklch(0.72_0.16_155)]" />
          <p className="text-base font-semibold">
            Hum Aadhaar number, bank detail ya OTP nahi maangte.{" "}
            <span className="font-normal text-muted-foreground">
              Aapke reminder sirf aapke phone/browser mein save hote hain, kahin bheje nahi jaate.
              Last date hamesha official website par confirm karein — Bharat AI Sathi government
              website nahi hai.
            </span>
          </p>
        </div>

        <form
          ref={formRef}
          className="glass mt-8 grid gap-5 rounded-3xl border border-border/60 p-6 sm:grid-cols-2 sm:p-8"
          onSubmit={save}
        >
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">1. Form / yojana ka naam</span>
            <input
              className={inputClass}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Jaise: Scholarship form, PM Kisan, naukri form…"
              maxLength={120}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">2. Last date (aakhri tareekh)</span>
            <input
              type="date"
              className={inputClass}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-2 block text-sm font-semibold">
              3. Documents checklist (har document nayi line mein — optional)
            </span>
            <textarea
              className={inputClass}
              value={documentsText}
              onChange={(e) => setDocumentsText(e.target.value)}
              placeholder={"Aadhaar card\nBank passbook\nPhoto"}
              rows={3}
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-2 block text-sm font-semibold">4. Note (optional)</span>
            <input
              className={inputClass}
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Jaise: CSC centre jaana hai, fees ₹100 hai…"
              maxLength={200}
            />
          </label>
          {error && (
            <p className="rounded-xl border border-red-500/40 bg-red-500/10 p-3 text-sm font-semibold text-red-600 dark:text-red-400 sm:col-span-2">
              {error}
            </p>
          )}
          <div className="flex flex-wrap gap-3 sm:col-span-2">
            <Button type="submit" size="lg" className="text-base">
              <BellRing className="h-4 w-4" />{" "}
              {editingId ? "Reminder update karo" : "Reminder save karo — Free"}
            </Button>
            {editingId && (
              <Button type="button" size="lg" variant="outline" onClick={resetForm}>
                Cancel
              </Button>
            )}
          </div>
        </form>

        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold sm:text-3xl">
            Mere reminder{loaded && reminders.length > 0 ? ` (${pendingCount} baaki)` : ""}
          </h2>
          {loaded && reminders.length === 0 && (
            <div className="mt-4 rounded-2xl border border-border/60 bg-card/60 p-6 text-center">
              <p className="text-base text-muted-foreground">
                Abhi koi reminder nahi hai. Upar apne form ki last date save karo, ya pehle example
                dekh lo.
              </p>
              <Button type="button" size="lg" variant="outline" className="mt-4" onClick={addExamples}>
                Example reminder dekho
              </Button>
              <p className="mt-3 text-xs text-muted-foreground">
                Example sirf samjhane ke liye hain — woh kisi asli sarkari deadline ki tareekh nahi
                hain.
              </p>
            </div>
          )}
          <div className="mt-6 space-y-4">
            {sorted.map((reminder) => {
              const status = deadlineStatus(reminder, today);
              const shareText = reminderShareText(reminder, today);
              return (
                <article
                  key={reminder.id}
                  className={`glass rounded-2xl border border-border/60 p-5 sm:p-6 ${reminder.done ? "opacity-70" : ""}`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div className="min-w-0">
                      <h3
                        className={`font-display text-lg font-bold ${reminder.done ? "line-through" : ""}`}
                      >
                        {reminder.name}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground">
                        Last date: <strong className="text-foreground">{formatDateLabel(reminder.date)}</strong>
                      </p>
                    </div>
                    <span
                      className={`shrink-0 rounded-full border px-3 py-1 text-sm font-bold ${STATUS_STYLES[status]}`}
                    >
                      {daysLeftLabel(reminder, today)}
                    </span>
                  </div>
                  {reminder.documents.length > 0 && (
                    <ul className="mt-4 space-y-1.5 text-sm">
                      {reminder.documents.map((doc) => (
                        <li key={doc} className="flex items-start gap-2">
                          <input type="checkbox" className="mt-1 h-4 w-4 shrink-0" aria-label={doc} />
                          <span>{doc}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  {reminder.note && (
                    <p className="mt-3 text-sm text-muted-foreground">Note: {reminder.note}</p>
                  )}
                  <div className="mt-5 flex flex-wrap gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={reminder.done ? "outline" : "default"}
                      onClick={() =>
                        setReminders((prev) =>
                          prev.map((r) => (r.id === reminder.id ? { ...r, done: !r.done } : r)),
                        )
                      }
                    >
                      <CheckCircle2 className="h-4 w-4" /> {reminder.done ? "Baaki hai" : "Ho gaya"}
                    </Button>
                    <Button asChild size="sm" className="bg-[oklch(0.62_0.17_155)] text-white hover:opacity-90">
                      <a
                        href={`https://wa.me/?text=${encodeURIComponent(shareText)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Share2 className="h-4 w-4" /> WhatsApp
                      </a>
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={async () => {
                        await navigator.clipboard.writeText(shareText);
                        setCopiedId(reminder.id);
                      }}
                    >
                      <Copy className="h-4 w-4" /> {copiedId === reminder.id ? "Copy ho gaya!" : "Copy"}
                    </Button>
                    <Button type="button" size="sm" variant="outline" onClick={() => downloadIcs(reminder)}>
                      <CalendarPlus className="h-4 w-4" /> Calendar (.ics)
                    </Button>
                    <Button type="button" size="sm" variant="outline" onClick={() => startEdit(reminder)}>
                      <Pencil className="h-4 w-4" /> Badlo
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label={`${reminder.name} delete karo`}
                      onClick={() => {
                        setReminders((prev) => prev.filter((r) => r.id !== reminder.id));
                        if (editingId === reminder.id) resetForm();
                      }}
                    >
                      <Trash2 className="h-4 w-4" /> Delete
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="mt-14 space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
          <h2 className="font-display text-xl font-bold text-foreground sm:text-2xl">
            Yeh reminder kaise kaam karta hai?
          </h2>
          <p>
            Form ka naam, last date aur documents likho — reminder aapke phone mein save ho jayega
            aur har baar page kholne par dikhega ki kitne din bache hain. Calendar (.ics) file
            download karke phone ke calendar mein bhi laga sakte ho, taaki ek din pehle alarm aa
            jaye. WhatsApp button se reminder parivaar ko bhi bhej sakte ho.
          </p>
          <p>
            Kaun si yojana aapko mil sakti hai, pehle{" "}
            <Link to="/mera-haq-checker" className="text-primary hover:underline">
              Mera Haq Checker
            </Link>{" "}
            se check karo, phir uski last date yahan save kar lo. Form ke liye photo/signature ka
            sahi size{" "}
            <Link to="/photo-signature-size" className="text-primary hover:underline">
              yahan ready karo
            </Link>
            .
          </p>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

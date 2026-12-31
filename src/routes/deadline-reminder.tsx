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

const TITLE = "Deadline Reminder — Never Miss a Form Last Date | Bharat AI Sathi";
const DESCRIPTION =
  "Save the last date of a government form or scheme here, see how many days are left, make a documents checklist and share it on WhatsApp. Free, with no login — your data stays only on your phone.";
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
  upcoming:
    "border-[oklch(0.66_0.16_155)]/40 bg-[oklch(0.66_0.16_155)]/10 text-[oklch(0.55_0.16_155)] dark:text-[oklch(0.72_0.16_155)]",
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
      setError("Please enter the name of the form or scheme first.");
      return;
    }
    if (!isValidDateString(date)) {
      setError("Please choose the last date — select the correct date from the calendar.");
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
        name: "Example: Scholarship form (example only)",
        date: inDays(7),
        note: "This is only an example — please check and enter your real last date yourself.",
        documents: ["Marksheet", "Bank passbook", "Photo"],
        done: false,
        createdAt: Date.now(),
      },
      {
        id: newId(),
        name: "Example: Government job form (example only)",
        date: inDays(21),
        note: "This is only an example — please check and enter your real last date yourself.",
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
          Deadline Reminder
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold sm:text-5xl">
          Stop forgetting <span className="text-gradient-tricolor">form last dates!</span>
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted-foreground">
          Save the name and last date of a government form or scheme here. See how many days are
          left, keep a documents checklist and share on WhatsApp — all in simple English. It is
          free, and no login is needed. You can write the form name, documents and notes in Hindi or
          Punjabi if you prefer.
        </p>
        <div className="mt-5 flex items-start gap-3 rounded-2xl border border-[oklch(0.66_0.16_155)]/40 bg-[oklch(0.66_0.16_155)]/10 p-4">
          <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[oklch(0.72_0.16_155)]" />
          <p className="text-base font-semibold">
            We never ask for your Aadhaar number, bank details or OTP.{" "}
            <span className="font-normal text-muted-foreground">
              Your reminders are saved only in your own phone or browser and are not sent anywhere.
              Always confirm the last date on the official website — Bharat AI Sathi is not a
              government website.
            </span>
          </p>
        </div>

        <form
          ref={formRef}
          className="glass mt-8 grid gap-5 rounded-3xl border border-border/60 p-6 sm:grid-cols-2 sm:p-8"
          onSubmit={save}
        >
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">1. Name of the form / scheme</span>
            <input
              className={inputClass}
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="For example: Scholarship form, PM Kisan, job form…"
              maxLength={120}
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold">2. Last date</span>
            <input
              type="date"
              className={inputClass}
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />
          </label>
          <label className="block sm:col-span-2">
            <span className="mb-2 block text-sm font-semibold">
              3. Documents checklist (one document per line — optional)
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
              placeholder="For example: Visit the CSC centre, fee is ₹100…"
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
              {editingId ? "Update reminder" : "Save reminder — Free"}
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
            My reminders{loaded && reminders.length > 0 ? ` (${pendingCount} pending)` : ""}
          </h2>
          {loaded && reminders.length === 0 && (
            <div className="mt-4 rounded-2xl border border-border/60 bg-card/60 p-6 text-center">
              <p className="text-base text-muted-foreground">
                There are no reminders yet. Save your form&rsquo;s last date above, or first look at
                an example.
              </p>
              <Button
                type="button"
                size="lg"
                variant="outline"
                className="mt-4"
                onClick={addExamples}
              >
                See example reminders
              </Button>
              <p className="mt-3 text-xs text-muted-foreground">
                The examples are only to explain how it works — they are not the dates of any real
                government deadline.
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
                        Last date:{" "}
                        <strong className="text-foreground">
                          {formatDateLabel(reminder.date)}
                        </strong>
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
                          <input
                            type="checkbox"
                            className="mt-1 h-4 w-4 shrink-0"
                            aria-label={doc}
                          />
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
                      <CheckCircle2 className="h-4 w-4" />{" "}
                      {reminder.done ? "Mark as pending" : "Mark as done"}
                    </Button>
                    <Button
                      asChild
                      size="sm"
                      className="bg-[oklch(0.62_0.17_155)] text-white hover:opacity-90"
                    >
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
                      <Copy className="h-4 w-4" /> {copiedId === reminder.id ? "Copied!" : "Copy"}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => downloadIcs(reminder)}
                    >
                      <CalendarPlus className="h-4 w-4" /> Calendar (.ics)
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => startEdit(reminder)}
                    >
                      <Pencil className="h-4 w-4" /> Edit
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      aria-label={`Delete ${reminder.name}`}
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
            How this deadline reminder works
          </h2>
          <p>
            Every year, students and job seekers across India miss important opportunities for one
            simple reason: the last date passes before the form is filled. A scholarship form in
            Uttar Pradesh, a police recruitment form in Haryana, a PM Kisan update, or a college
            admission form in Maharashtra — each one has a fixed closing date, and once it is gone,
            there is usually no second chance until the next year. This free reminder helps you keep
            every last date in one place. Write the form name, the last date and the documents you
            need, and the reminder is saved on your own phone. Every time you open this page, you
            can see how many days are left for each form, tick off documents as you collect them,
            and mark a form as done once you have submitted it. You can also download a calendar
            (.ics) file and add it to your phone calendar so that an alarm rings before the
            deadline, or share the reminder with your family on WhatsApp.
          </p>
          <h3 className="font-display text-lg font-bold text-foreground">
            How to use it, step by step
          </h3>
          <ol className="list-decimal space-y-2 pl-6">
            <li>
              Write the name of the form or scheme, for example &ldquo;Scholarship form&rdquo; or
              &ldquo;PM Kisan&rdquo;. You may write in English, Hindi or Punjabi, whichever is
              easier for you.
            </li>
            <li>
              Select the last date from the calendar. Always confirm this date on the official
              website or notification first.
            </li>
            <li>
              Add your documents checklist, one document per line — for example Aadhaar card, bank
              passbook and photo.
            </li>
            <li>
              Add a short note if needed, such as the fee amount or a reminder to visit the CSC
              centre.
            </li>
            <li>
              Tap &ldquo;Save reminder — Free&rdquo;. Your reminder now appears in the list below
              with the number of days left.
            </li>
            <li>
              Use the WhatsApp or Copy button to share it, the Calendar (.ics) button to add it to
              your phone calendar, Edit to change it, and &ldquo;Mark as done&rdquo; once the form
              is submitted.
            </li>
          </ol>
          <p>
            For example, a student in Patna can save her scholarship last date along with a
            checklist of marksheet, bank passbook and photo, and watch the days-left count come down
            as the date approaches. A young man in Ludhiana preparing for a government job form can
            save the closing date and add the calendar file to his phone so an alarm reminds him a
            day in advance. Parents can share a reminder on the family WhatsApp group so that
            everyone knows the date. Please remember that the example reminders on this page are
            only to explain how the tool works; they are not real government deadlines, so always
            enter your own confirmed date.
          </p>
          <p>
            First check which schemes you may get with the{" "}
            <Link to="/mera-haq-checker" className="text-primary hover:underline">
              Scheme Eligibility Checker
            </Link>
            , then save that scheme&rsquo;s last date here. You can also prepare the correct photo
            and signature size for your form{" "}
            <Link to="/photo-signature-size" className="text-primary hover:underline">
              here
            </Link>
            .
          </p>
          <h3 className="font-display text-lg font-bold text-foreground">
            Frequently asked questions
          </h3>
          <div className="space-y-3">
            {[
              {
                q: "Is this reminder free? Do I need to log in?",
                a: "Yes, it is completely free and no login is needed. Your reminders are saved only in your own phone or browser and are not sent anywhere.",
              },
              {
                q: "Will I get an automatic alarm before the last date?",
                a: "This page shows how many days are left whenever you open it. For an alarm, download the Calendar (.ics) file for your reminder and add it to your phone calendar, so your phone can remind you before the date.",
              },
              {
                q: "Can I write the form name and documents in Hindi or Punjabi?",
                a: "Yes. The form name, documents checklist and note are your own text, so you can write them in English, Hindi or Punjabi, whichever you find easiest.",
              },
              {
                q: "What if the last date changes or is extended?",
                a: "Tap Edit on your reminder and update the date. Always confirm the new date on the official website, because Bharat AI Sathi is not a government website.",
              },
            ].map((f) => (
              <details key={f.q} className="glass rounded-2xl border border-border/60 p-5">
                <summary className="cursor-pointer list-none text-sm font-semibold text-foreground sm:text-base">
                  {f.q}
                </summary>
                <p className="mt-2 text-sm">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}

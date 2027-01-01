// Unique guide for AI Chat. Kept separate so it can ship without touching
// ai-tool-guide.tsx; AiToolShell renders this for the "chat" slug instead of
// the shared fallback guide.
export const AI_CHAT_GUIDE = {
  title: "How to get useful answers from AI Chat",
  intro:
    "AI Chat answers questions, explains topics, drafts text and helps you plan in a conversational way. It works best when you give context: who you are, what you are trying to do, and what format you want. A vague question gets a vague answer, while a specific question with your situation, limits and desired length usually gets a practical one. Treat answers as a starting point, especially for money, health, legal or government matters, and verify important facts from official sources.",
  steps: [
    "Sign in, then start with your goal in one line, for example: 'I run a small kirana shop; help me write a polite payment reminder in Hindi.'",
    "Add constraints that matter: language, length, budget, class or exam, and what to avoid. Paste only the text needed; never enter passwords, OTPs, Aadhaar or bank details.",
    "Ask follow-ups to refine: 'Make it shorter', 'Give three options', or 'Explain like I am a beginner.' Each reply builds on the conversation.",
    "Check names, dates, amounts and official rules in the answer against your own documents or the official website before acting on it.",
    "Copy the final version into your own document and edit it in your words before sending or publishing.",
  ],
  example:
    "Illustrative example: a student asks, 'Explain photosynthesis for Class 10 in simple Hindi with one diagram description and five likely exam points.' The specific class, language and format produce a focused answer she can revise from, instead of a long general essay.",
  checks: [
    "Verify facts, dates, fees and eligibility from official sources; AI can be outdated or wrong.",
    "Remove any personal or sensitive detail before pasting text into the chat.",
    "Read the full answer, not only the first lines, before copying it.",
    "For medical, legal or financial decisions, consult a qualified professional.",
  ],
  limits:
    "AI Chat can produce confident but incorrect answers and cannot guarantee admission, jobs, approvals or income. Messages are sent for AI processing, so avoid private information. Usage and plan limits may apply, and availability depends on the AI service.",
};

export function AiChatGuide() {
  const guide = AI_CHAT_GUIDE;
  return (
    <section aria-labelledby="tool-guide-title" className="mt-12 space-y-5 border-t border-border/60 pt-8 text-sm leading-relaxed text-muted-foreground">
      <h2 id="tool-guide-title" className="font-display text-2xl font-bold text-foreground">{guide.title}</h2>
      <p>{guide.intro}</p>
      <h3 className="font-display text-lg font-semibold text-foreground">Step-by-step use</h3>
      <ol className="list-decimal space-y-3 pl-5">{guide.steps.map((step) => <li key={step}>{step}</li>)}</ol>
      <div className="rounded-xl border border-border/60 bg-card/40 p-4"><h3 className="mb-2 font-semibold text-foreground">Illustrative example</h3><p>{guide.example}</p></div>
      <h3 className="font-display text-lg font-semibold text-foreground">Before you use the result</h3>
      <ul className="list-disc space-y-2 pl-5">{guide.checks.map((check) => <li key={check}>{check}</li>)}</ul>
      <h3 className="font-display text-lg font-semibold text-foreground">Limitations and privacy</h3><p>{guide.limits}</p>
    </section>
  );
}

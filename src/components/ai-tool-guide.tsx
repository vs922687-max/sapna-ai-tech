const GUIDES: Record<string, { title: string; intro: string; steps: string[]; example: string; checks: string[]; limits: string }> = {
  resume: {
    title: "How to prepare a useful resume draft",
    intro: "Use this builder to turn your own experience into a structured draft, not to invent qualifications. Before filling in the form, choose one target job and list its real requirements. Keep a separate master copy of your experience so you can tailor each application without losing facts.",
    steps: [
      "Sign in before generating. Enter your name and only the contact details you want to put on a resume. A full postal address, Aadhaar number and bank details are not needed.",
      "List relevant skills you can demonstrate. In Work experience, include the role, employer, dates and what you actually did. For a fresher, describe coursework, projects or volunteering rather than inventing employment.",
      "Add your degree, institution and year in Education. Record languages at your actual proficiency. Generate the draft, then check every sentence against your own notes.",
      "Copy the reviewed output into your document editor. Use clear headings and a simple layout. Check the employer's requested file format before applying; this page copies text rather than promising a ready-made PDF.",
    ],
    example: "Illustrative input: Skills — Excel, stock tracking; Experience — maintained a weekly stock sheet and flagged missing items. A truthful draft bullet could be: ‘Maintained a weekly Excel stock sheet and reported discrepancies.’ Do not add a percentage saving unless you have measured it.",
    checks: ["Verify contact details, dates, job titles and qualification names.", "Remove skills or achievements you cannot explain in an interview.", "Compare the draft with the vacancy; keep relevant experience, not keyword stuffing.", "Read the exported document on a phone and check that headings, bullets and contact details are visible."],
    limits: "AI can overstate experience or add numbers you did not supply. ATS compatibility depends on the employer's system and the final document, not just the text. This tool cannot guarantee shortlisting or employment. Your entered details are sent for AI processing when you generate; avoid sensitive information.",
  },
  pdf: {
    title: "How to ask questions about a PDF",
    intro: "PDF Chat extracts readable text from a document in your browser and sends an excerpt with your question for AI processing. Start with a document you have permission to use. The tool is useful for locating information and making a reading checklist, but it is not a substitute for checking the original document.",
    steps: [
      "Sign in before asking AI questions. Choose a PDF with selectable text, such as course notes or a public report. Do not upload confidential contracts, identity documents or private customer information without the required permission.",
      "Wait for the extracted character count. If you see ‘No extractable text’, the file may be an image-only scan; use an appropriate OCR tool first rather than expecting this page to read the image.",
      "Ask a specific question: name the topic or clause and request an answer based only on the document. Prefer one question at a time to make the answer easier to check.",
      "Find the relevant passage in your own PDF viewer and compare it with the reply. Check names, amounts, dates and exceptions separately. Keep your original PDF for reference.",
    ],
    example: "Illustrative practice: if a sample policy says ‘Applications close on 15 January; incomplete applications will not be considered’, ask ‘What is the application deadline and what happens to incomplete applications?’ Check that both parts are covered. This is a made-up example, not a real application deadline.",
    checks: ["Confirm the document title and date before relying on a reply.", "Check whether tables, columns or unusual fonts extracted in the right order.", "Ask for the supporting wording, then verify it in the original file.", "Treat ‘not in the document’ as a useful limit; do not ask the AI to guess a missing rule."],
    limits: "Each question uses up to the first 60,000 extracted characters, not necessarily the entire PDF. Text extraction can lose layout, table relationships and page references. This page does not perform OCR on scans or verify legal meaning. AI answers can be wrong even when the text is readable.",
  },
  translator: {
    title: "How to review an Indian-language translation",
    intro: "Use the translator for a first draft of messages, notes or everyday instructions. Choose the language of the original text and the language your reader uses. A fluent translation is not automatically accurate, especially for names, numbers, technical terms and regional expressions.",
    steps: [
      "Sign in before translating. Choose the source and target languages from the selectors; this page offers English and ten Indian languages, including Hindi and Punjabi.",
      "Paste a short, complete passage. Keep its dates, amounts and context together. Remove private identifiers and passwords before sending text for AI processing.",
      "Press Translate and compare the output sentence by sentence with the original. Check that negatives such as ‘do not’, conditions and deadlines have not changed.",
      "Copy the reviewed result. The swap control exchanges the languages and text; use it for a rough back-translation check, not proof of correctness. Ask a fluent speaker to review anything important.",
    ],
    example: "Illustrative input: ‘Please bring the receipt tomorrow. Do not send your OTP.’ The Hindi draft should keep both the request and the OTP warning. Check that the warning remains a warning. This sample is editorial guidance; it is not a live AI result or a certified translation.",
    checks: ["Check proper names, phone numbers, dates, units and amounts character by character.", "Keep the tone appropriate for the recipient — polite business wording differs from a message to a friend.", "Verify that the script and language are what you selected.", "Read instructions aloud or ask the intended reader whether the wording is clear."],
    limits: "This is an AI translation, not a certified or notarised document translation. Dialects, idioms and specialist vocabulary can be mistranslated. Do not use the output alone for medical, legal, financial or government submissions. Usage and plan limits may apply, and availability depends on the AI service.",
  },
};


const FALLBACK_TITLES: Record<string, string> = {
  agreement: "Agreement Generator", blog: "Blog Writer", coder: "Coding Assistant",
  "content-creator": "Content Creator", "data-analyzer": "Data Analyzer", email: "Email Writer",
  grammar: "Grammar Checker", "hr-assistant": "HR Assistant", letter: "Letter Writer",
  "meeting-notes": "Meeting Notes Generator", presentation: "Presentation Generator",
  social: "Social Post Generator", summary: "Summarizer", voice: "Voice Assistant",
  chat: "AI Chat",
};

function fallbackGuide(slug: string) {
  const name = FALLBACK_TITLES[slug];
  if (!name) return null;
  return {
    title: `How to use the ${name}`,
    intro: `The ${name} on Bharat AI Sathi helps you prepare a first draft quickly on your phone or computer. It is designed for everyday Indian users — students, job seekers, small business owners, teachers and creators — who need a clear starting point without technical skills. You can read this guide and the tool description without an account; AI generation itself requires a free sign-in so that usage stays fair for everyone. Treat every result as a draft: read it fully, correct names, dates and amounts, and adapt the tone before you send, publish or submit it anywhere.`,
    steps: [
      "Sign in with your free account, then open the tool and choose the language or options that match your task, where the tool offers them.",
      "Describe your task in simple words. Include the purpose, the audience and the key facts — for example, who it is for, what it must cover and how long it should be. Do not enter passwords, OTPs, Aadhaar numbers or bank details.",
      "Generate the result and read it from start to finish. Check spelling of names, phone numbers, dates, prices and any official terms against your own notes.",
      "Edit the draft in your own words, then copy, download or share it using the options on the page. Keep your original notes so you can regenerate or correct the draft later.",
    ],
    example: `Illustrative example: a shop owner in Ludhiana preparing a festival offer message, a student in Patna drafting a leave application, or a job seeker in Indore writing a short introduction can each describe the task in two or three lines and receive a structured draft in seconds. The draft saves typing time, but the final wording should always sound like you and match your real facts.`,
    checks: [
      "Verify every name, date, amount and deadline before using the result.",
      "Remove any claim, qualification or promise that is not true for you.",
      "Read the draft aloud once; fix sentences that sound unnatural or unclear.",
      "For legal, medical, financial or government matters, confirm the final text with official sources or a qualified professional.",
    ],
    limits: `AI output can be incomplete, outdated or wrong, and this tool cannot guarantee any result such as a job, admission, approval or sale. Text you submit is sent for AI processing when you generate, so avoid private or sensitive information. Usage and plan limits may apply, and availability depends on the AI service. If a result looks wrong, change your description and generate again rather than using it as it is.`,
  };
}

export function AiToolGuide({ slug }: { slug: string }) {
  const guide = GUIDES[slug] ?? fallbackGuide(slug);
  if (!guide) return null;
  return <section aria-labelledby="tool-guide-title" className="mt-12 space-y-5 border-t border-border/60 pt-8 text-sm leading-relaxed text-muted-foreground">
    <h2 id="tool-guide-title" className="font-display text-2xl font-bold text-foreground">{guide.title}</h2>
    <p>{guide.intro}</p>
    <h3 className="font-display text-lg font-semibold text-foreground">Step-by-step use</h3>
    <ol className="list-decimal space-y-3 pl-5">{guide.steps.map((step) => <li key={step}>{step}</li>)}</ol>
    <div className="rounded-xl border border-border/60 bg-card/40 p-4"><h3 className="mb-2 font-semibold text-foreground">Illustrative example</h3><p>{guide.example}</p></div>
    <h3 className="font-display text-lg font-semibold text-foreground">Before you use the result</h3>
    <ul className="list-disc space-y-2 pl-5">{guide.checks.map((check) => <li key={check}>{check}</li>)}</ul>
    <h3 className="font-display text-lg font-semibold text-foreground">Limitations and privacy</h3><p>{guide.limits}</p>
  </section>;
}
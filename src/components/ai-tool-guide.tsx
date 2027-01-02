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



const UNIQUE_GUIDES: Record<string, { title: string; intro: string; steps: string[]; example: string; checks: string[]; limits: string }> = {
  agreement: {
    title: "How to prepare an agreement draft safely",
    intro: "The Agreement Generator helps you organise the points of a simple agreement — who the parties are, what each side will do, payment, dates and what happens if something goes wrong. It produces a starting draft for discussion, not a legally verified contract. For property, employment, loans or any agreement involving significant money, have the final text checked by a qualified lawyer before signing, and check stamp-duty and registration requirements that may apply in your state.",
    steps: [
      "Write down both parties' full legal names, addresses and roles. Do not enter Aadhaar numbers, bank account numbers or OTPs into the tool.",
      "Describe the subject in plain words: what is being rented, sold, built or delivered, with exact quantities, dates and payment schedule.",
      "Add the practical clauses people forget: notice period, who pays for repairs or delays, how disputes will be discussed, and how the agreement can end.",
      "Generate the draft, then read every clause aloud with the other party. Replace vague words like 'soon' or 'as discussed' with exact dates and amounts.",
      "Save the reviewed version, get it checked professionally where the value or risk is high, and only then print, stamp and sign as required.",
    ],
    example: "Illustrative example: a shop owner renting a small godown lists the monthly rent, security deposit, electricity responsibility, repair limits and one-month notice period. The draft organises these points into clauses, but both sides still verify the property details and local registration rules before signing.",
    checks: ["Names, amounts, dates and addresses match your documents exactly.", "Payment schedule, deposit refund and notice period are unambiguous.", "No clause promises something you cannot actually do.", "Stamp duty, registration and witness requirements checked for your state and agreement type."],
    limits: "AI can invent clauses, miss legal requirements or use wording that does not suit Indian law or your state. This tool is not a lawyer and the output is not legal advice. Never sign a draft you have not fully read and understood.",
  },
  blog: {
    title: "How to draft a blog post readers can trust",
    intro: "The Blog Writer helps you turn your own notes into a structured article with a clear opening, headings and conclusion. It works best when you supply real facts, your own experience and the questions your readers actually ask. Search engines and readers both reward original, accurate content, so treat the output as a skeleton you must fill with verified information, not as a finished article to publish unchanged.",
    steps: [
      "Choose one reader and one question. Write the working title as the question your reader would type into search.",
      "Paste your own notes: facts, steps, prices, dates and examples you personally verified. Mark anything you are unsure about so the draft does not present it as fact.",
      "Generate the draft, then rewrite the opening in your own voice and add at least one real example, photo description or local detail only you can provide.",
      "Check every number, date and claim against its source. Remove sentences that sound impressive but say nothing specific.",
      "Add internal links to your related pages, a clear conclusion and one honest next step for the reader before publishing.",
    ],
    example: "Illustrative example: a teacher writing about free study apps lists the three apps her students actually use, what each one costs, and where each falls short. The draft arranges this into headings, but her classroom experience is what makes the article worth reading.",
    checks: ["Every fact, price and date verified against a source you can name.", "No copied paragraphs, invented statistics or fake testimonials.", "Headings answer real reader questions in a logical order.", "The article says something your competitors' pages do not."],
    limits: "AI text can be generic, outdated or wrong, and publishing unedited AI articles can harm reader trust and search visibility. You are responsible for accuracy, originality and copyright in anything you publish.",
  },
  coder: {
    title: "How to use the Coding Assistant without breaking your project",
    intro: "The Coding Assistant can explain errors, suggest small functions and help you plan the next step in a program. It is most useful when you share the exact error message, the relevant code and what you expected to happen. It does not run your project, so every suggestion must be tested in your own environment before you rely on it, especially code that touches payments, logins or user data.",
    steps: [
      "Copy the exact error message and the smallest piece of code that reproduces the problem. Remove passwords, API keys and private data first.",
      "State your language, framework and versions, what you tried already, and what result you expected.",
      "Ask for an explanation first, then the smallest change that fixes it. Avoid accepting a full rewrite you do not understand.",
      "Apply the change in a copy or a separate branch, run your tests, and check the surrounding features still work.",
      "Keep a note of what the bug was and why the fix works, so you can recognise the same pattern later.",
    ],
    example: "Illustrative example: a student pastes a Python error showing a missing module, mentions Python 3.12, and learns the package must be installed in the same environment that runs the script. The fix is one command, verified by running the script again.",
    checks: ["No secrets, tokens or personal data pasted into the prompt.", "Suggested code read line by line before running.", "Tests or manual checks pass after the change, including nearby features.", "Library versions and commands match your actual setup."],
    limits: "AI code can contain security flaws, outdated APIs or subtle logic errors that look correct. Never deploy unreviewed code to a live site handling money or personal data, and keep backups so any change can be undone.",
  },
  email: {
    title: "How to write a clear, polite email",
    intro: "The Email Writer turns your rough points into a structured email with a subject line, greeting, clear request and closing. It is useful for job applications, customer replies, leave requests and follow-ups. A good email is short, specific and easy to answer, so give the tool your real facts and the one action you want the reader to take, then adjust the tone so it sounds like you.",
    steps: [
      "Decide the single purpose: apply, ask, remind, apologise or confirm. Emails with one purpose get faster replies.",
      "Provide the reader's name or role, the key facts, dates and amounts, and what you need from them and by when.",
      "Choose the tone — formal for officials and employers, friendly for known customers — and generate the draft.",
      "Shorten it. Remove repeated points, check names and dates, and make the subject line specific enough to find later.",
      "Read it once as the reader. If the next step is not obvious in ten seconds, rewrite the opening line before sending.",
    ],
    example: "Illustrative example: a freelancer following up on an unpaid invoice states the invoice number, amount, due date and a polite request for payment status, offering to resend the invoice if needed. The draft keeps the tone firm but professional.",
    checks: ["Recipient name, dates, amounts and attachments are correct.", "Subject line states the topic, not just 'Hello' or 'Request'.", "No promise, discount or deadline you did not intend to offer.", "Tone matches your relationship with the reader."],
    limits: "AI can sound overly formal, invent details or miss cultural context. For legal notices, complaints with consequences or sensitive negotiations, review carefully or seek professional advice before sending.",
  },
  grammar: {
    title: "How to check grammar without losing your voice",
    intro: "The Grammar Checker reviews your English text for spelling, punctuation, tense and sentence structure, and suggests cleaner wording. It is helpful for applications, emails, essays and social posts, especially when English is not your first language. Accept suggestions one by one rather than all at once, because correct grammar should still preserve your meaning, names and natural style.",
    steps: [
      "Paste a complete paragraph or message, not isolated fragments, so the checker can judge tense and flow in context.",
      "Review each suggestion and ask whether it changes your meaning. Pay special attention to names, numbers, dates and technical terms it may try to 'correct'.",
      "Check verb tense consistency, subject-verb agreement and articles — the three errors that most affect clarity for Indian English writers.",
      "Read the corrected text aloud. If a sentence is grammatically correct but sounds unnatural, rewrite it in simpler words.",
      "Keep your original beside the corrected version until you are confident, then copy the final text where you need it.",
    ],
    example: "Illustrative example: 'I has submitted the form yesterday and waiting for reply' becomes 'I submitted the form yesterday and am waiting for a reply.' The meaning stays the same while tense and agreement are fixed.",
    checks: ["Names, places, numbers and quoted text unchanged unless truly wrong.", "Tense is consistent with when events happened.", "Corrections did not make the tone too formal or change your intent.", "Final text read aloud once for natural flow."],
    limits: "Grammar tools miss context, humour and regional usage, and can suggest changes that flatten your voice. For exams, legal documents or published work, a human proofread remains valuable.",
  },
  "content-creator": {
    title: "How to plan original content with the Content Creator",
    intro: "The Content Creator helps you turn one clear idea into a hook, outline, script points and caption options for a reel, short video or post. It is a planning aid, not a shortcut to copying another creator. Start with your own experience, a real customer question or a useful demonstration, then use the draft to organise the sequence so viewers understand the value in the first few seconds.",
    steps: ["Choose one audience and one promise, such as teaching a phone setting or showing a shop offer.", "Give the tool your real facts, price, place and call to action; do not ask it to invent reviews or results.", "Generate options, then select the hook you can actually demonstrate on camera.", "Rewrite the script in your natural speaking style and remove claims you cannot prove.", "Record, add clear captions, check music rights, and keep the final caption honest and specific."],
    example: "Illustrative example: a tailor shows how a blouse measurement is taken, opens with the common fitting mistake, demonstrates the correction, and ends by inviting viewers to save the checklist. The value comes from the demonstration, not from a copied trending script.",
    checks: ["The opening states a real benefit without exaggeration.", "No copied dialogue, music, image or testimonial is used.", "Price, location, date and contact details are correct.", "Captions are readable and do not cover the important action."],
    limits: "AI cannot guarantee reach, sales or virality and may suggest overused phrases. You remain responsible for copyright, advertising disclosure and the truth of every claim you publish.",
  },
  "data-analyzer": {
    title: "How to analyse data without drawing the wrong conclusion",
    intro: "The Data Analyzer can summarise tables, compare periods and suggest patterns in numbers you provide. It is useful for shop sales, attendance, expenses or survey responses, but a fluent explanation is not proof that the calculation or conclusion is correct. Clean the data first, define each column, and verify important totals in a spreadsheet before making a business or academic decision.",
    steps: ["Remove names, phone numbers and other private identifiers; keep only the columns needed for the question.", "Check dates, units and duplicate rows. Decide whether amounts include tax, refunds or discounts.", "Ask one specific question at a time, such as which product grew between two named months.", "Request the calculation method and compare the result with a spreadsheet total or pivot table.", "Record limitations, missing data and the decision you made, so another person can audit it later."],
    example: "Illustrative example: a kirana owner compares weekly rice, atta and oil sales, notices oil rose during a festival week, and checks whether a discount or bulk order caused the change before ordering more stock.",
    checks: ["Totals and percentages recalculated independently.", "Date ranges and units are identical in every comparison.", "Outliers and missing rows are explained, not silently ignored.", "Correlation is not presented as proof of cause."],
    limits: "AI can misread columns, invent relationships or miss context. Do not upload confidential customer, employee, medical or financial records, and seek qualified advice for consequential analysis.",
  },
  "hr-assistant": {
    title: "How to use the HR Assistant fairly and carefully",
    intro: "The HR Assistant can draft job descriptions, interview questions, onboarding checklists and routine employee communications. It should support a fair human process, not decide who deserves a job. Define the real duties and measurable requirements first, remove discriminatory preferences, and keep candidate information private and limited to people involved in the hiring decision.",
    steps: ["Write the role's actual tasks, location, schedule, required skills and salary range where you can disclose it.", "Generate a draft, then remove vague traits and any preference based on gender, religion, caste, age or family status.", "Create interview questions linked to the work, with the same core questions for comparable candidates.", "Use a simple scoring sheet based on evidence from answers or a work sample, not accent or personal background.", "Review offer, rejection and policy messages personally before sending and keep records securely."],
    example: "Illustrative example: a small warehouse hiring a stock assistant lists barcode scanning, basic Excel and shift timing, then tests candidates with a sample stock sheet instead of asking irrelevant personal questions.",
    checks: ["Requirements match the real job and are not inflated.", "No discriminatory or intrusive question is included.", "Candidate data is shared only with decision-makers.", "Final selection and communication are reviewed by a person."],
    limits: "AI may reproduce biased language or outdated employment practices. It is not a substitute for labour-law advice, reference checks, contracts or a fair interview process.",
  },
  letter: {
    title: "How to draft a formal letter that gets understood",
    intro: "The Letter Writer helps organise applications, requests, complaints and official correspondence into a respectful structure. A strong letter states who you are, what happened, what you are requesting and which documents support it. Give the tool accurate facts and dates, then adapt the salutation and closing to the institution rather than copying an overly dramatic draft.",
    steps: ["Identify the recipient, department and exact purpose in one sentence.", "List events in date order with reference numbers, amounts and previous communication.", "State one clear request and a reasonable date by which you need a response.", "Generate the draft, shorten repeated paragraphs and remove emotional or threatening language.", "Attach only relevant documents, keep copies, and note how and when the letter was submitted."],
    example: "Illustrative example: a resident writing about a damaged streetlight gives the pole location, dates of darkness, previous complaint number and a request for repair or an update, without blaming an unnamed official.",
    checks: ["Names, addresses, dates and reference numbers are exact.", "The request is visible in the opening or closing paragraph.", "Attachments named in the letter are actually included.", "Tone is firm, factual and respectful."],
    limits: "AI can invent rules, deadlines or legal consequences. For legal notices, disciplinary replies or high-value disputes, obtain professional advice before sending.",
  },
  "meeting-notes": {
    title: "How to turn meeting notes into clear actions",
    intro: "The Meeting Notes Generator organises rough points into decisions, action items, owners and deadlines. It works best when your notes distinguish discussion from actual agreement. Before sharing, confirm every commitment with the people named, because an AI summary can turn a suggestion into a decision or assign work to the wrong person.",
    steps: ["Record the meeting purpose, date and participants, but omit passwords and unrelated private discussion.", "Mark decisions, open questions and disagreements separately in your rough notes.", "Generate the summary and compare each action with the original notes or recording you are permitted to use.", "Add one owner and one realistic deadline to every action; remove actions nobody accepted.", "Share the corrected notes promptly and invite participants to flag errors before work begins."],
    example: "Illustrative example: a school committee discusses a science exhibition, agrees the date, assigns stall layout to one teacher and parent communication to another, and leaves the chief-guest choice as an open question.",
    checks: ["Decisions are not confused with proposals.", "Every action has an owner and date.", "Names, amounts and deadlines match the discussion.", "Sensitive information is shared only with authorised participants."],
    limits: "AI can omit nuance, misattribute statements or invent follow-ups. It does not replace consent for recording, official minutes or approval where formal governance rules apply.",
  },
  presentation: {
    title: "How to build a presentation people can follow",
    intro: "The Presentation Generator helps convert a topic into a slide outline, speaker notes and a logical story. A useful presentation is not a document pasted onto slides; each slide should make one point that the audience can grasp quickly. Start with the decision or understanding you want at the end, then arrange evidence, examples and visuals in that order.",
    steps: ["Write the audience, time limit and one sentence they should remember.", "Generate an outline and remove sections that do not support that sentence.", "Give each slide a message-style heading, short bullets and one relevant visual or example.", "Verify every chart, quotation, date and image source; label illustrative numbers clearly.", "Practise aloud, check readability from a distance, and prepare a backup copy offline."],
    example: "Illustrative example: a student presenting rainwater harvesting opens with local water use, explains one rooftop model with a diagram, compares cost and maintenance, and ends with a practical first step for the school.",
    checks: ["One main message per slide.", "Text is large enough and not copied from a report.", "Charts have units, dates and sources.", "Speaker notes add explanation instead of repeating slides."],
    limits: "AI may create generic structure, false statistics or unsuitable images. You must verify facts, respect copyright and adapt the presentation to your audience and time.",
  },
  social: {
    title: "How to write social posts without misleading followers",
    intro: "The Social Post Generator drafts captions, announcements and short promotional copy from your own update. It can help with structure and language, but trust comes from accurate information and a recognisable voice. Tell the tool what actually happened, who it is for and what action readers should take, then remove hype, fake urgency and claims you cannot support.",
    steps: ["Choose one purpose: inform, teach, invite, sell or thank your audience.", "Provide the real date, place, price, eligibility and link; mention any sponsorship or gifted product.", "Generate options and rewrite the opening so it sounds like you, not a template.", "Check hashtags and tags for relevance; do not tag people who are not involved.", "Read the post with its image or video, confirm permissions, then publish or schedule it."],
    example: "Illustrative example: a bakery announces a weekend pre-order with the actual menu, closing time and pickup location, instead of claiming everything is almost sold out when it is not.",
    checks: ["Offer terms, dates and prices are complete and correct.", "Sponsored or affiliate content is disclosed clearly.", "Images and music are yours or properly licensed.", "No fake review, scarcity or guaranteed result is claimed."],
    limits: "AI cannot guarantee engagement and may suggest repetitive or exaggerated copy. Platform rules, advertising law and your own reputation still apply to every post.",
  },
  summary: {
    title: "How to summarise long text and verify what matters",
    intro: "The Summarizer condenses articles, notes and documents into key points, action items or a short explanation. It is helpful for deciding what to read closely, but it can omit conditions, exceptions and disagreement. Use the summary as a map, then return to the original for names, numbers, deadlines and any decision that affects money, health, law or education.",
    steps: ["Paste text you have permission to process and remove private identifiers.", "Specify the audience, desired length and whether you need facts, arguments or actions.", "Ask for uncertainties and missing information to be listed separately.", "Compare the summary with headings and key paragraphs in the original.", "Save the source link or document name beside the summary so it can be checked later."],
    example: "Illustrative example: a student summarises a chapter into definitions, causes and likely exam questions, then checks the textbook for a diagram and exception the summary omitted.",
    checks: ["Main conclusion and important exceptions are retained.", "Numbers, dates and names match the original.", "Opinion is not presented as established fact.", "The summary does not add information absent from the source."],
    limits: "Long or technical documents may be truncated or misunderstood. A summary is not a substitute for reading contracts, medical instructions, examination rules or official notifications in full.",
  },
  voice: {
    title: "How to use the Voice Assistant with clear spoken prompts",
    intro: "The Voice Assistant lets you ask questions or dictate tasks by speaking, which can help when typing is slow or your hands are busy. Speech recognition works best in a quiet place with short, complete sentences. Review the transcript before acting, especially names, numbers and Hindi-English mixed words, because a small recognition error can change the meaning of the request.",
    steps: ["Move away from loud traffic, fans or other speakers and hold the phone at a comfortable distance.", "State the task, context and desired format in one or two sentences.", "Pause naturally between names, dates and numbers; spell unusual names if needed.", "Read the recognised text and the answer before copying, sending or following instructions.", "Repeat the request differently if the transcript is wrong instead of accepting a guessed answer."],
    example: "Illustrative example: a shopkeeper dictates, 'Make a polite Hindi reminder for a customer whose repair is ready today,' then checks the customer's name and pickup time before sending the drafted message.",
    checks: ["Transcript matches what you intended to say.", "Numbers, names and dates are verified visually.", "No password, OTP or private detail was spoken unnecessarily.", "The answer is checked before it is sent or acted upon."],
    limits: "Accents, background noise and mixed languages can cause recognition errors. Voice output can also be wrong, so verify important information and avoid using it while driving or in unsafe situations.",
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
  const guide = GUIDES[slug] ?? UNIQUE_GUIDES[slug] ?? fallbackGuide(slug);
  if (!guide) return null;
  const name = FALLBACK_TITLES[slug] ?? guide.title.replace(/^How to (use|prepare|ask|review) /, "").replace(/^the /, "");
  const faqs = [
    {
      q: `Do I need an account to read about the ${name}?`,
      a: "No. This guide is public and can be read without signing in. AI generation may ask for a free sign-in so usage stays fair and your work can be saved where the tool supports it.",
    },
    {
      q: "Is the result ready to send or submit as it is?",
      a: "No. Treat every result as a first draft. Check names, dates, amounts and facts, remove anything untrue, and adapt the wording to your own situation before sending, publishing or submitting it.",
    },
    {
      q: "What should I never enter into the tool?",
      a: "Never enter passwords, OTPs, Aadhaar numbers, bank details or other private information. For government, legal, medical or financial matters, always verify the final output on the official portal or with a qualified professional.",
    },
  ];
  return <section aria-labelledby="tool-guide-title" className="mt-12 space-y-5 border-t border-border/60 pt-8 text-sm leading-relaxed text-muted-foreground">
    <h2 id="tool-guide-title" className="font-display text-2xl font-bold text-foreground">{guide.title}</h2>
    <p>{guide.intro}</p>
    <h3 className="font-display text-lg font-semibold text-foreground">How to use</h3>
    <ol className="list-decimal space-y-3 pl-5">{guide.steps.slice(0, 4).map((step) => <li key={step}>{step}</li>)}</ol>
    <h3 className="font-display text-lg font-semibold text-foreground">Frequently asked questions</h3>
    <div className="space-y-4">{faqs.map((f) => <div key={f.q}><h4 className="font-semibold text-foreground">{f.q}</h4><p>{f.a}</p></div>)}</div>
    <p className="rounded-xl border border-border/60 bg-card/40 p-4">Reminder: AI output can be incomplete or wrong. Always verify government information, deadlines, fees and eligibility on the official government portal before you apply or pay.</p>
  </section>;
}

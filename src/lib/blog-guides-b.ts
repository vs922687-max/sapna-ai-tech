// Bharat AI Sathi — long-form editorial guides (part B).

import type { BlogPost } from "./blog-posts";

const SLUG_OVERRIDES: Record<string, string> = {
  "How to Create GST Invoices and Business Documents with AI": "ai-se-gst-invoice-aur-business-documents-kaise-banayein",
  "How to Avoid Online Fraud: A Complete Guide to UPI, KYC and Digital Arrest Scams": "online-fraud-se-kaise-bachein-upi-kyc-aur-digital-arrest-scams-ki-poori-guide",
  "How to Study with AI: 10 Practical Techniques for Students": "ai-se-padhai-kaise-karein-students-ke-liye-10-practical-techniques",
  "12 Common Mistakes When Filling Government Forms and How to Avoid Them": "sarkari-form-bharte-waqt-hone-wali-12-galtiyaan-aur-unse-kaise-bachein",
  "The Right Way to Write Content with AI: Blogs, Social Media and Email": "ai-se-content-likhne-ka-sahi-tareeka-blog-social-media-aur-emails",
  "Voice Assistants and Speech-to-Text: A Practical Dictation Guide": "voice-assistant-aur-speech-to-text-hindi-mein-dictation-ka-practical-guide",
  "Government Work from Home: 15 Services Now Available Online": "ghar-baithe-sarkari-kaam-15-services-jo-ab-online-ho-jaati-hain",
  "How to Get Better Answers from AI Chatbots: A Complete Prompting Guide": "ai-chatbot-se-behtar-jawab-kaise-nikalein-prompting-ka-poora-guide",
};
const G = (
  title: string,
  description: string,
  category: BlogPost["category"],
  date: string,
  readMinutes: number,
  body: string,
  author = "Bharat AI Sathi Editorial",
): BlogPost => ({
  slug: SLUG_OVERRIDES[title] ?? title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, ""),
  title,
  description,
  category,
  author,
  date,
  readMinutes,
  body: body.trim(),
});

export const GUIDE_POSTS_B: BlogPost[] = [
  G(
    "How to Create GST Invoices and Business Documents with AI",
    "How small businesses can use AI to prepare GST invoices and everyday documents, and the checks needed before issuing them.",
    "Finance",
    "2026-07-20",
    11,
    `Paperwork is a hidden cost for every small business. A freelancer can spend 3-4 hours a month just creating invoices, following up on payments and preparing agreements. AI can cut that time considerably — but responsibility for compliance still rests with you. Used in the right places, AI speeds up the writing and formatting around your documents. Used in the wrong places, it can introduce errors into tax calculations and legal wording that are expensive to fix later. This guide explains where AI genuinely helps, where it does not, and the checks every business should run before an invoice or agreement leaves the door.

## What a valid GST invoice must contain

Under the CGST Rules, a tax invoice must include the fields below. Use this as a checklist every time you issue one:

1. The supplier's name, address and **GSTIN**
2. A consecutive **invoice number** — unique within the financial year, up to 16 characters
3. The **invoice date**
4. The recipient's name, address and GSTIN (if registered)
5. For an unregistered recipient — the address and state of delivery if the value exceeds ₹50,000
6. The **HSN code** (for goods) or **SAC code** (for services)
7. Description, quantity and unit
8. Taxable value, after discount
9. **Tax rate and amount** — CGST + SGST (within the state) or IGST (inter-state), shown separately
10. **Place of supply** — essential for inter-state supplies
11. Whether reverse charge applies
12. The signature or digital signature of the supplier or an authorised person

One small point that can prove very expensive: **the choice between CGST/SGST and IGST is decided by the "place of supply", not by the buyer's address.** If you are in Delhi and the service was used in Delhi, CGST+SGST applies — even if the client is from Bengaluru. For services, the default rule is the recipient's location, but there are exceptions (immovable property, events, transport). If you are in any doubt, ask a CA rather than guessing, because correcting the tax head later means credit notes, amended returns and a client whose input tax credit may be stuck in the meantime.

## A system for invoice numbering

Create a simple, continuous series: BAS/2026-27/001. Include the financial year, and never break the series. If an invoice has to be cancelled, do not reuse its number — issue a credit note instead. A clean, unbroken numbering series is one of the first things an auditor looks for, and gaps invite questions you do not want to answer. Decide the format once, write it down, and make sure everyone who raises invoices in your business follows exactly the same pattern.

## Where AI actually helps

AI is not a reliable source of truth for your tax calculations. Its best uses are around the words, not the numbers:

**Writing descriptions.** Turning "Website redesign, 3 revisions, 2 months support" into a professional line-item description that a client can understand and an auditor can follow.

**Drafting payment terms and late-fee clauses.** For example: "Write one line stating that 1.5% monthly interest will apply after 15 days."

**Follow-up emails.** A first polite reminder, a second firmer one, and a third formal notice. AI can draft all three in 30 seconds, and you can adjust the tone before sending.

**Turning a quotation into an invoice.** By reusing the scope-of-work description you have already agreed with the client, instead of typing it again and introducing inconsistencies.

**Terms and conditions sections.** Standard clauses covering jurisdiction, transfer of IP on payment, and limits on revisions.

Always do the calculation with a tool or a spreadsheet. Bharat AI Sathi's Invoice Generator handles the CGST/SGST/IGST split and INR formatting itself once you choose the GST rate, and gives you a PDF download — far safer than asking AI to produce the numbers. Language models are fluent, but fluency is not arithmetic accuracy, and a tax invoice is the last place you want a confident-sounding rounding error.

## Quotations and proposals

A quotation comes before the invoice and has a different purpose: to reassure the client. A good quotation includes:

- **Scope of work** — what is included, and clearly what is not included
- **Timeline** — with milestones
- **Pricing** — broken into line items so the client can compare
- **Validity** — "This quotation is valid for 15 days"
- **Payment schedule** — for example, 40% advance, 40% at the milestone, 20% on delivery

A useful AI prompt is: "Write a professional quotation for my service [description]. Include the scope of work, out-of-scope items, timeline, a pricing table and payment terms. Keep the tone professional but friendly."

The "out of scope" section prevents more disputes than any other part of the document. Always include it. Most disagreements between freelancers and clients are not about the work that was promised, but about extra work one side assumed was included and the other did not.

## Purchase orders and delivery challans

If you trade in goods, a delivery challan may also be required — especially for job work or goods sent on approval. It carries details similar to an invoice, but the tax amount is optional. AI can help you draft the covering note and keep the wording consistent across challans, but the quantities, batch details and vehicle information must come from your own records.

## Agreements — where AI helps and where it does not

Common business agreements include service agreements, NDAs, freelance contracts, rent agreements and vendor agreements.

**AI is good at:** producing a first draft, explaining what a clause means, and pointing out missing clauses ("this agreement has no termination clause").

**AI is not enough for:** state-wise stamp duty requirements, whether registration is needed, and clauses tied to your specific business risks. Stamp duty differs in every state, and an agreement made on the wrong stamp paper becomes weak as evidence in court.

The practical approach: get AI to draft it, then have an advocate review it once. The cost of a one-time legal review can be reused across your next 50 contracts, because most small businesses sign variations of the same few documents again and again.

## Keeping records

Under GST, records must be kept for 6 years (72 months) from the due date of the annual return. That means keeping:

- A PDF of every invoice in a date-based folder structure
- Purchase invoices too (for input tax credit)
- Bank statements and proof of payment
- E-way bills, where applicable

Keep a cloud backup. A stolen laptop is not a valid excuse when a GST notice arrives. Organise folders by financial year and month now, while the volume is small, rather than trying to reconstruct three years of paperwork under deadline pressure.

## The four conditions for input tax credit

To claim ITC:

1. You hold a valid tax invoice
2. The goods or services were actually received
3. The supplier has deposited the tax with the government (it shows in GSTR-2B)
4. You have filed your return

Point 3 is the most important — if your vendor does not file their return, your credit gets stuck. That is why checking a new vendor's GSTIN status and filing history is a good habit before you place a large order with them.

## A simple monthly rhythm

- **Every week:** raise new invoices and follow up on old ones
- **First week of the month:** reconcile the previous month's purchase invoices with GSTR-2B
- **By the 11th:** GSTR-1
- **By the 20th:** GSTR-3B and tax payment
- **Every quarter:** review cash flow and outstanding receivables

Building this rhythm ends the year-end scramble. Small, regular checks catch mismatches while they are still easy to correct, and your CA will thank you for records that arrive organised instead of in a last-minute pile.

This article is general information, not tax or legal advice. GST rates and rules keep changing — consult a qualified chartered accountant for your specific case.`,
  ),

  G(
    "How to Avoid Online Fraud: A Complete Guide to UPI, KYC and Digital Arrest Scams",
    "A complete safety guide to common UPI, KYC and digital arrest scams in India, the warning signs, and what to do if you lose money.",
    "Cyber Security",
    "2026-07-19",
    12,
    `Digital payments have made life easier in India — and easier for scammers too. Understand one thing first: today's frauds do not happen through technical hacking. They are **made to happen through you**. The scammer frightens or tempts you so much that you send the money yourself. That is why the best protection is not technology, but recognising the pattern. Once you know how these scripts work, they lose most of their power, because nearly every scam in this guide follows the same emotional sequence: urgency first, thinking later.

## The most common frauds and how to recognise them

### 1. The UPI "collect request" trap
You are selling something on OLX or Facebook Marketplace. The buyer says "I will send an advance" and sends a UPI request. You enter your PIN — and the money is **debited**.

**Remember one golden rule:** you never need a PIN to **receive** money. A PIN is only for **giving** money. If someone is asking for your PIN so they can send you money, it is 100% fraud. No exceptions, whatever story they tell about verification, processing or refundable deposits.

### 2. The digital arrest scam
A call comes: "I am calling from CBI/Customs/TRAI. A parcel in your name was found with drugs / your Aadhaar was used in money laundering." Then a man in uniform on a video call shows an "arrest warrant", keeps you under "digital arrest" at home, and makes you transfer money in the name of "verification".

**The truth:** no Indian investigating agency arrests anyone over a video call, asks for money for "verification", or tells anyone to sit in front of a camera at home. Disconnect the call. Tell your family. The secrecy the caller demands is itself the biggest warning sign.

### 3. The KYC update fraud
An SMS arrives: "Your bank account will be closed today, update your KYC" — with a link. The link opens a page that looks like your bank. Or you are made to install AnyDesk/TeamViewer in the name of "help".

**The truth:** a bank never gets KYC done by sending a link, and never asks you to install a screen-sharing app. If a message creates panic about your account closing today, treat that panic as the product being sold to you.

### 4. Fake customer care numbers
You search Google for "Paytm customer care". The top result is a fake number. The people on it take your UPI PIN or OTP in the name of a "refund process".

**The truth:** always take customer care numbers from inside the official app, never from a Google search. Scammers pay for advertisements and edit listings precisely because people in trouble search in a hurry.

### 5. Job and task scams
A Telegram/WhatsApp message promising "₹5,000 a day from home". At first, small tasks genuinely pay money (this is to build trust). Then a large "investment" is demanded, and that is where it all ends. The early payments are not income; they are bait, funded by the money of earlier victims.

### 6. Loan app harassment
Illegal loan apps give a small loan, take access to your contact list and photos, and then blackmail you by sending morphed pictures to your relatives when you default.

**Protection:** borrow only from apps of RBI-registered NBFCs or banks. Do not give any app permission for contacts, gallery and SMS. An app that needs your photo gallery to lend you money is telling you exactly what it plans to do with it.

### 7. SIM swap
A scammer obtains a duplicate SIM for your number, and then all your OTPs go to him.

**Warning sign:** your phone suddenly shows "No Service" and stays that way for a long time. Call your operator immediately, from another phone, and ask for the number to be blocked and reissued only to you.

## Seven warning signs common to every fraud

1. **Urgency.** "It has to be done now, otherwise the account will close."
2. **Fear or greed.** Fear of arrest, or the temptation of a lottery.
3. **Secrecy.** "Do not tell anyone, the investigation is confidential."
4. **An unusual payment method.** UPI to a personal number, gift cards, crypto.
5. **Screen sharing or a remote-access app.**
6. **Asking you for OTP/PIN/CVV.**
7. **Grammar and name mistakes** in official-looking communication.

If more than three of these signs are present, it is fraud — however convincing it seems. Real institutions can survive you taking an hour to verify; scammers cannot, which is exactly why they will not give you that hour.

## Fraud has happened? The first 60 minutes matter most

Remember the concept of the **golden hour**. The sooner you report, the greater the chance the money can be frozen before it is moved onward through mule accounts.

1. **Call 1930.** This is the national cyber crime helpline, 24x7. Keep the details ready: transaction ID/UTR, amount, time and beneficiary details.
2. **File a complaint on cybercrime.gov.in.** Use the "Report Financial Fraud" section. You will receive an acknowledgement number.
3. **Call your bank** and get the account/card blocked. Under RBI rules, if you report an unauthorised transaction within **3 working days**, there may be zero liability (when the fault is not yours).
4. **Email a written complaint** to the bank — a phone call leaves a weak record.
5. **Save screenshots and call recordings.** Do not delete the chat.
6. **File an FIR** at the local police station — essential for large amounts.

## Ten daily habits that keep you safe

1. UPI PIN only for sending money — never for receiving it
2. **2-factor authentication** switched on for every account
3. Separate, long passwords for banking and email
4. Do not give any app contacts/SMS/gallery permission without thinking
5. Do not do banking on public WiFi
6. Set a **transaction limit** on UPI
7. Keep bank alerts on for both SMS and email
8. Read your statement once a month — small test transactions are the start of fraud
9. Keep your phone OS and apps updated
10. Explain all of this to elderly people at home — the 60+ age group is targeted the most

## Extra care for children and the elderly

For elderly parents: keep the UPI limit low on their phone, and make one family rule — "before sending any money, call a family member, however urgent it seems." That single rule stops most scams, because it breaks the isolation the scammer depends on.

For children: switch off in-app purchases in gaming apps, and explain that any "free skins/diamonds" offer that asks for an OTP is fraud.

## AI and the new frauds

In 2026, two new patterns are growing fast:

**Voice cloning.** A scammer clones your son's voice and calls — "Papa, I am in trouble, send money." Protection: agree on a **secret code word** within the family that only you know. Ask for that word on any emergency call.

**Deepfake video.** A fake video of a celebrity or official promoting an investment scheme. Protection: invest only through official, regulated channels — a SEBI-registered adviser, or your bank. A famous face in a video is no longer proof of anything.

## Where to report — quick reference

- **Cyber fraud helpline:** 1930
- **Portal:** cybercrime.gov.in
- **Banking complaints:** first the bank, then the RBI Ombudsman (cms.rbi.org.in)
- **Fake loan apps:** report on Google Play/App Store plus the cyber crime portal
- **Telecom fraud (fake calls/SMS):** report on the Sanchar Saathi portal

Being a victim of fraud is nothing to be ashamed of — these scams are run by professional teams. Staying silent out of shame is the real loss. Report it, report it quickly, and tell others, because every report helps freeze accounts and warn the next person in line.`,
  ),

  G(
    "How to Study with AI: 10 Practical Techniques for Students",
    "Ten practical ways students can use AI for notes, revision, practice questions and explanations without blindly copying answers.",
    "Education",
    "2026-07-18",
    11,
    `For students, AI can be two completely different things: a shortcut that teaches you nothing, or a private tutor available 24 hours a day. The difference lies only in how you use it. The same tool that can finish your homework in ten seconds can also quiz you, find the gaps in your understanding and build a revision plan around your exam date. Which of those happens depends on the instructions you give it — and on whether you are willing to do the thinking yourself.

This guide is about the techniques that genuinely help you learn.

## First: the mistake that happens most often

Copying homework answers from AI and submitting them. This causes two losses — you learn nothing, and you gain false confidence that you know the subject. That confidence collapses in the exam hall.

Research consistently shows that learning happens through **effort** — when the brain tries to retrieve information again on its own. If AI does that effort for you, the learning does not happen. Reading a polished answer feels like understanding, but recognition is not recall, and exams test recall.

So keep this rule: **ask AI to "explain to me" and "test me", not to "give me the answer".**

## Technique 1 — The Feynman method

After reading a topic, explain it to AI in your own words. Then say:

> "I have tried to explain this. Tell me where my understanding is wrong or incomplete."

AI catches the gaps in your explanation. This is the most powerful technique because the hard work is done by you. If you cannot explain something simply, you have found exactly the part you need to study again.

## Technique 2 — Build a question bank from your own notes

Paste your class notes or a textbook chapter:

> "Make 15 questions from this material: 5 easy factual, 5 application-based, and 5 tricky conceptual ones. Do not give the answers yet — only the questions."

Then attempt them yourself, on paper, without looking. Afterwards:

> "Now give the answers, and with each question tell me what students who get it wrong usually think."

That last part — the common misconceptions — is extremely valuable, because examiners design options around exactly those wrong turns.

## Technique 3 — Understand a concept at three levels

> "Explain photosynthesis at three levels: (1) for a 10-year-old child, (2) for a Class 12 student, (3) for a university exam."

The first level gives intuitive understanding, the third gives exam-ready depth. The middle level connects the two. If the simple version and the technical version do not match in your head, your understanding still has a hole in it.

## Technique 4 — Ask for an analogy from your own world

> "I like cricket. Explain supply and demand using a cricket example."

When a new concept connects to something familiar, it stays in memory. The analogy does not need to be perfect; it needs to give your brain a hook to hang the idea on until the formal definition settles.

## Technique 5 — An active recall schedule

> "This is my syllabus [paste]. My exam is in 6 weeks. Make a spaced-repetition plan in which every topic appears three times — 1 day, 7 days and 21 days after first studying it."

The scientific basis for spaced repetition is very strong. AI's job here is only to build the schedule, which it does well. Your job is to actually sit for each recall session and write answers from memory before checking.

## Technique 6 — Mock viva and interviews

> "You are an interviewer. Take a 10-minute viva with me on thermodynamics. Ask questions one at a time, wait for my answer, and give feedback at the end."

This is especially useful for UPSC interview, MBA admission and job interview preparation, where thinking aloud under mild pressure is itself a skill that improves with practice.

## Technique 7 — Find the pattern in your mistakes

Give AI the wrong answers from your test:

> "These are my 12 wrong answers. Is there a pattern in them? Which concept do I keep getting stuck on?"

Often you discover that 12 separate mistakes are really just 2 weaknesses. Fixing those two concepts can raise your score far more than re-reading the whole syllabus.

## Technique 8 — Feedback on essays and written answers

Give it an answer you have written yourself:

> "This is my UPSC Mains answer, 250 words. Mark it out of 10 on structure, depth of content and presentation. Tell me how a topper's answer would differ from this. Do not rewrite my answer — only give feedback."

The line "do not rewrite" matters. Otherwise you will read someone else's answer, nod, and move on without improving your own writing.

## Technique 9 — Break the language barrier

If your syllabus is in English but you think in Hindi:

> "Explain this paragraph in Hindi, but keep the technical terms in English, because the exam has to be written in English."

This way you understand the concept in your own language and remember the terminology in the language of the exam. The same approach works for any home language — understanding first, vocabulary second.

## Technique 10 — Choose what to study

When there is too much material:

> "This is a 40-page chapter. The exam pattern is [details]. Tell me which 10 pages are most important and which can be skipped, with reasons."

Then read those 10 pages yourself, carefully. AI helps you prioritise; it cannot do the reading for you.

## What must be verified

AI can state facts wrongly, especially:

- **Dates and numbers** — historical dates, constitutional articles, statistics
- **Current events** — the model may have a data cutoff
- **Formulae** — the derivation is often right, but constants can be wrong
- **Local or state-specific syllabus details**

So: AI for concepts, textbooks and official sources for facts. A single wrong date memorised confidently can cost marks that a doubtful student would have checked.

## Exam-specific notes

**Competitive exams (UPSC, SSC, banking):** AI is not reliable for current affairs. Limit its use to concept clarity, answer-writing practice and revision planning.

**Engineering/medicine:** AI shows steps in numerical problems — but verify every step. Take diagrams and derivations from the textbook.

**School board exams:** AI helps a great deal in learning answer structure according to the marking scheme. "Show me how to write the answer to this 5-mark question point by point according to the board's marking scheme."

## The honesty question

If your institution has a policy on AI use, read it and follow it. Declaring AI use in an assignment is often permitted; hiding it is not. And at a practical level — whatever you have not understood yourself gets caught in a viva or an exam. Shortcuts borrow marks from your future self at a high rate of interest.

## A simple daily routine

- **Morning:** read a new concept (yourself, without AI)
- **After reading:** explain it to AI and find the gaps
- **Afternoon:** attempt questions AI has made for you
- **Evening:** review mistakes and extract the pattern
- **Night:** a 10-minute recall test for tomorrow

This routine gives AI the place where it is strongest — feedback and testing — and lets the real work of learning stay with you, where it belongs.`,
  ),

  G(
    "12 Common Mistakes When Filling Government Forms and How to Avoid Them",
    "The most common errors in online government application forms — photo size, name spelling, dates and documents — and a checklist to avoid rejection.",
    "Online Forms",
    "2026-07-17",
    10,
    `The pain of a rejected government application is twofold: the time lost, and not knowing what the mistake was. The good news is that 90% of rejections come from just a dozen common mistakes. Learn them once, and the chance of your application passing the first time rises considerably. Most of these errors are not about eligibility at all — they are about consistency, file formats and small details that a verification system checks mechanically, without any human sympathy for what you meant to write.

## 1. Inconsistent name — the single biggest killer

Your Aadhaar says "Ramesh Kumar Yadav", your PAN says "Ramesh K Yadav", and your bank has "R K Yadav". Every system treats these as three different people.

**Solution:** decide on one "master name" — the Aadhaar version is usually best because it is linked to the most places. Then gradually get your other documents aligned with it. While filling an application, always write the name exactly as it appears on the specific document you are attaching as proof.

## 2. A document older than 3 months

Utility bills, bank statements and some certificates are often valid for only 3 months. People attach an old electricity bill and the form gets rejected.

**Solution:** download a fresh bill a week before applying. A digital bill is also valid — your name and address must be clearly visible on it. Check the date on the document, not the date you downloaded it.

## 3. Poor scan quality

A blurred, tilted or half-cut scan is rejected by the verifier. Taking a photo with a mobile is not a bad option, but:

- In full light, without shadows
- The document filling the whole frame, all four corners visible
- Flash off — glare makes the document unreadable
- Use portrait mode or a document scanner app that crops the edges automatically

**Test:** open your scan at 100% zoom. If you cannot read the small print, the verifier will not be able to either.

## 4. File size and format

Every portal has its own rule — sometimes 50 KB to 200 KB, sometimes up to 2 MB. The format too is one of JPEG, PNG or PDF.

**Solution:** read the instructions carefully before uploading. Use an online tool to compress the file, but do not compress so much that the text blurs. Keep the file name simple — only letters, numbers and hyphens. Strange characters in file names can cause silent upload failures on older portals.

## 5. Bank account not seeded with Aadhaar

This mistake stops money in scholarships, subsidies and every DBT scheme. People think "I gave my Aadhaar to the bank" — but **Aadhaar linking and NPCI seeding are two different things**. For DBT, your Aadhaar must be mapped to that account in the NPCI mapper.

**Solution:** check your "Aadhaar seeding status" at the bank branch or through net banking, or use NPCI's official Aadhaar mapper status service, which is separate from BHIM UPI. One Aadhaar can be seeded to only one account — if you have several accounts, choose the one you will keep active.

## 6. Mobile number not registered, or disconnected

Every OTP-based process depends on the mobile linked to your Aadhaar or PAN. If the old number has been disconnected, the whole process stops.

**Solution:** verify your Aadhaar mobile number before starting any major application. Changing the number requires a visit to an Aadhaar Seva Kendra — it does not happen online, and it takes 2-3 days. Plan for this in advance instead of discovering it on the last date of a form.

## 7. Address proof does not match the current address

This is the most common problem in passport and police verification. You live in Pune, but all your proof is from Patna.

**Solution:** arrange a registered rent agreement, an employer certificate, or a bank statement that comes to your current address. At least one proof must show the address where you actually live now.

## 8. Category certificate outdated or in the wrong format

An SC/ST certificate is valid for life, but **OBC non-creamy layer certificates and EWS certificates are often valid for one financial year**, and for central government posts they must be in the central format — the state format is different.

**Solution:** check the application instructions for whether the "central" or "state" format is required. Check the validity date before you apply, not after you are called for document verification.

## 9. Ignoring photo and signature specifications

Portals often demand exact dimensions — photo 3.5cm x 4.5cm, white background, 20-50 KB; signature in black ink on white paper, 10-20 KB.

**Solution:** make one correctly specified photo and signature and save them on both your phone and email. They will be useful in every application. A photo that is too dark, too cropped or taken against a patterned background is a surprisingly common reason for rejection.

## 10. Forgetting to save the draft

In long forms the session times out and all the data is lost.

**Solution:** press "Save Draft" after every section. And before filling, write all the information in a notepad file — then copy-paste. This also reduces typing mistakes, because you proofread once in the notepad instead of under time pressure on the portal.

## 11. Forgetting to save the acknowledgement number

After submitting, people close the page. Later there is no way left to check the status.

**Solution:** the moment it is submitted: take a screenshot, download the PDF, and note the number somewhere safe. A simple method — email yourself with the scheme name and number in the subject line, so it is searchable months later.

## 12. Blind trust in an agent

Agents charge ₹500-2,000 to fill a form, but they end up holding your login, their mobile number gets linked, and if a mistake happens you can do nothing.

**Solution:** if you must take an agent's help, get the form filled in front of you, use your own mobile number and email, and keep the login details yourself. Never tell anyone your Aadhaar OTP over the phone, whatever they claim to be.

## Checklist before submitting

Spend 5 minutes checking this before pressing the submit button:

1. Is the name exactly the same everywhere?
2. Does the date of birth match across all documents?
3. Is the address proof current and less than 3 months old?
4. Is the bank account Aadhaar-seeded and active?
5. Do all uploaded files open and can they be read?
6. Is the mobile number active and with you?
7. Is the category certificate valid and in the right format?
8. Have you read the preview page carefully?

## If it is rejected, what then?

Do not panic. Most portals state the reason for rejection. Read it, fix only that thing, and apply again. Many schemes have no limit on resubmission.

If the reason is not clear, use the grievance section or file a complaint on CPGRAMS — and make sure to write the application number and rejection date in it.

Bharat AI Sathi's Form Center auto-fills forms from your saved profile, so name and address consistency happens automatically. But the final submission always happens on the official portal — we do not submit anything on your behalf.`,
  ),

  G(
    "The Right Way to Write Content with AI: Blogs, Social Media and Email",
    "How to draft blogs, social posts and emails with AI, edit them into your own voice, and avoid generic, low-quality output.",
    "Productivity",
    "2026-07-16",
    11,
    `AI-written content can often be recognised from a distance — it is clean, the grammar is correct, and it is completely forgettable. The difference lies in whether you treat AI as a tool for making the first draft or the final one. Professional writers who use AI well are not publishing raw output; they are running a workflow in which AI supplies speed and structure, while a human supplies judgement, examples and voice. This guide sets out that workflow, step by step, for blogs, social media and email.

## Step 1 — Think before writing, not before prompting

For any piece of content, decide four things first:

- **Who will read it?** "A small business owner who wants to understand GST" — not "a general audience".
- **What will they be thinking when they arrive?** What is their question or their pain?
- **What will they be able to do after reading?** One concrete outcome.
- **What is your voice like?** Formal, friendly, direct, or slightly humorous?

These four answers do half the work of your prompt. Without them, AI fills the gaps with averages, and average is exactly what readers scroll past.

## Step 2 — The structure of a prompt

A good prompt has five parts:

1. **Role** — "You are an Indian personal finance writer who writes in simple Hindi."
2. **Task** — "Write a 900-word article..."
3. **Audience** — "...for people investing in mutual funds for the first time."
4. **Constraints** — "Use H2 headings, keep every section under 150 words, avoid jargon, give examples in rupees, do not recommend any specific fund."
5. **Format** — "An introduction, 5 sections, a closing checklist."

Constraints make the biggest difference. Without constraints, AI always produces safe, average content, because safe and average is the statistical centre of everything it has read.

## Step 3 — Do not settle for one draft

A professional workflow is sequential:

**Round 1 — Outline.** "Give only an outline, do not write the content. 6 sections, each with a one-line description."

Edit the outline yourself. This is the most important step, because structure is 70% of content. Fixing a weak structure after 900 words have been written is far harder than fixing it in six lines.

**Round 2 — Section by section.** Do not get the whole article written at once. One section, then the next. Quality stays much better, and you can change direction midway when you see where the argument is going.

**Round 3 — Add specificity.** "Add a real example to this section — a grocery shop owner in Jaipur, with numbers."

**Round 4 — Cut.** "Make this 20% shorter without removing any information." This prompt is magic — AI removes its own filler lines. Almost every first draft, human or machine, improves when forced to shrink.

## Step 4 — Turn AI's voice into your voice

The recognisable signs of AI content:

- Every paragraph the same length
- "In today's fast-paced world", "It is important to note that", "delve into", "moreover"
- Exactly three points in every list
- Every section ending with a small summary
- No real examples, only general statements
- No opinion — everything balanced and hollow

The easiest way to fix these: **show AI some paragraphs you wrote earlier** and say "analyse my writing style, then write in this style."

And in your own editing: vary paragraph length, keep a short sentence in one or two places, add a personal experience of your own, and write a clear opinion somewhere. Readers remember a point of view; they forget a summary of everybody else's.

## Step 5 — Verify the facts

AI writes numbers, dates, sections of law and statistics wrongly, with full confidence. The rule is simple: **remove any number or claim you cannot verify yourself.**

Pay special attention to:

- Government scheme amounts and deadlines
- Tax rates and limits
- Historical dates
- "Studies show that..." — AI often invents the study

Your name goes on the article, not the model's. A reader who catches one invented figure will doubt everything else you publish.

## A different approach for social media

Long-form and social media are completely different skills. On social media, the first line is everything.

**A good prompt:**
> "Make 5 LinkedIn posts from this blog post [paste]. The first sentence of every post should stop the scroll. Under 120 words. No hashtag spam — up to 3. Every post should carry one concrete insight, with no promotional tone at all."

For Instagram/WhatsApp, Hinglish works better: "Hinglish in Roman script, the way people write on WhatsApp." Match the language of the platform instead of forcing formal English where your audience chats informally.

## For email

AI's biggest help with email is structure and tone.

**Cold email:**
> "Write a 150-word email. The first paragraph should be about them, not about me. One specific value proposition. One clear, small request. No 'I hope this email finds you well'."

**Difficult email (complaint, rejection, follow-up):**
> "This is the situation [details]. Write a professional email that is firm but does not damage the relationship. Give two versions — one slightly softer, one slightly more direct."

Asking for two versions is an underused trick. You can read both and choose something in between, which is usually where the right tone lives.

## Balancing SEO

Getting SEO content made by AI is easy, but keyword stuffing no longer works — Google's "helpful content" framework looks for original, first-hand value.

A practical rule: **write for the human first, then check keywords once.** Prompt: "Does the main keyword [X] appear naturally 4-5 times in this article? If it feels forced anywhere, tell me where."

And remember E-E-A-T — Experience, Expertise, Authoritativeness, Trust. AI cannot give you expertise; it can only present your expertise properly. So every article should contain something that only you know: a result you saw, a mistake you made, a customer you actually served.

## A final editing checklist

1. Is the first line interesting? (If not, the whole article will not be read)
2. Does every section have at least one concrete detail or example?
3. Is there any sentence you would not say out loud? Change it.
4. Have all the numbers been verified?
5. Does it contain a real opinion of yours?
6. Can the reader **do** something after reading it?
7. Can you make it 10% shorter still?

## Transparency

If your content is professional or editorial, declaring AI use is now considered good practice — exactly as Bharat AI Sathi does in its AI Usage Policy and Editorial Policy. Readers do not mind the use; they mind the hiding. Honesty about the process, combined with genuine human editing, is what separates a publication people trust from a content farm they learn to ignore.`,
  ),

  G(
    "Voice Assistants and Speech-to-Text: A Practical Dictation Guide",
    "How to dictate notes and messages by voice in Hindi and English, with accuracy tips for an ordinary Android phone.",
    "Technology",
    "2026-07-14",
    9,
    `Typing is not easy for everyone — especially in Devanagari. Voice input fills that gap. Hindi speech recognition has now improved enough to be practical for everyday work, if you know its limits. For millions of people who speak fluently but type slowly, dictation is not a novelty feature; it is the fastest keyboard they own. This guide explains where voice beats typing, where it does not, how to raise accuracy on an ordinary phone, and how to turn a raw transcript into useful notes without losing control of your privacy.

## Where voice is better than typing

**A long first draft.** Speaking is 3 times faster than typing. Dictate the rough draft of an article, email or report, then edit it. Editing text on screen is much easier than composing it letter by letter on a small keyboard.

**Notes on the move.** An idea strikes, you take out your phone, you say it. Organise it later. The best note-taking system is the one that captures the thought before it evaporates.

**Meetings and interviews.** Transcribing and then summarising is the highest-value use of all, because the alternative — writing minutes from memory — loses decisions and deadlines.

**For people who are not comfortable typing.** Elderly users, or people who never learned the keyboard layout of their own language.

## Where voice is not suitable

- Writing code
- Number-heavy data entry
- Confidential matters in a public place
- Text where exact spelling matters (names, account numbers)

Knowing these limits saves frustration. Dictation is a drafting tool, not a replacement for careful checking where precision is the whole point.

## How to improve Hindi dictation accuracy

**1. The environment matters most.** A fan, AC, traffic and TV can drop accuracy by 20-30%. A closed room or a headset microphone makes a huge difference.

**2. Stay close to the mic, but not directly in front of it.** A distance of 15-20 cm, slightly to the side — this keeps breath sounds out of the recording.

**3. Speak at a normal speed.** People try to speak slowly, which actually reduces accuracy. A natural rhythm works best, because the model was trained on natural speech.

**4. Learn to speak punctuation.** "comma", "full stop", "new paragraph" — most systems understand these. This saves half the editing work.

**5. Write special names down first.** Names, villages, companies — correct these yourself after dictation. This is the most common error area, because rare names sound like common words.

**6. Two to three minutes at a time.** In long recordings errors keep accumulating and correction becomes difficult. Short chunks let you fix mistakes while you still remember what you said.

**7. Keep code-mixing consistent.** If you are speaking Hinglish, keep it that way for the whole session — switching between pure Hindi and English in between confuses the model.

## From transcript to summary — a workflow

This workflow works for meetings, lectures and interviews alike.

**Step 1 — Record.** Your phone's voice recorder is enough. If the meeting is online, use the platform's recording, with consent.

**Step 2 — Transcribe.** Put the audio file into a speech-to-text tool. Modern models work reasonably well in Hindi, English and Hinglish.

**Step 3 — Clean it up.** A transcript contains "umm", repetitions and false starts. Prompt: "Clean up this transcript — remove filler words, but do not change anyone's meaning."

**Step 4 — Extract the structure.** This is where the real value is:

> "Extract this from the meeting transcript: (1) a 5-point summary, (2) decisions taken, (3) action points — who, what, by when, (4) questions that remained unresolved."

**Step 5 — Verify.** Always check action points and dates yourself. A mistake here is expensive, because people act on the summary, not on the recording.

Bharat AI Sathi's Meeting Notes tool runs exactly this process — transcription from an audio upload or live dictation, then a structured summary, action points and decisions.

## Voice assistant versus dictation

These are two different things:

**Dictation** — you speak, it makes text. One-way.

**Voice assistant** — you ask a question, it speaks the answer. A two-way conversation.

A voice assistant is especially useful when your hands are busy — while driving, cooking, or in the middle of a task. Its limit is that listening to a long answer is slower than reading one. So a good voice assistant gives short answers. Say so in your prompt: "Answer in two lines."

## Privacy — think about this properly

Voice data is more sensitive than ordinary text, because:

- It contains your voice, which can now be cloned
- Other people may be speaking in the background, without their consent
- Meeting recordings contain confidential business information

**Practical rules:**

1. Tell everyone before recording a meeting — in many places this is also a legal requirement
2. Do not dictate bank details, passwords or medical information
3. Delete recording files after the work is done
4. Prefer on-device processing options where available
5. Take permission before transcribing someone else's interview

## The accessibility angle

The biggest impact of voice technology is on people for whom typing is difficult — motor disability, low vision, or low literacy. This matters especially in India, because many people can speak fluently but cannot type in their own language. For them, a microphone button is not a convenience; it is the difference between participating and being locked out.

If you are building a product or service, adding voice input is not just a feature — it can considerably increase your number of users.

## How to get started

Try a small experiment today: dictate your next email instead of typing it, then edit for 2 minutes. Most people find the total time has halved — and the draft sounds more natural, because we are more direct when we speak than when we type. Start with low-stakes messages, learn how the system hears your voice and your names, and only then move on to longer documents and meetings.`,
  ),

  G(
    "Government Work from Home: 15 Services Now Available Online",
    "Fifteen Indian government services you can complete online from home, from certificates and corrections to payments and status checks.",
    "Digital India",
    "2026-07-13",
    10,
    `A few years ago, every piece of government work meant a long queue, several trips, and "come tomorrow". A great deal has changed since then. This guide covers 15 services that genuinely get done online — and also names the work that still demands a visit to an office. Knowing which is which saves you both money and days: you stop paying agents for tasks that are free on an official portal, and you stop wasting weeks online for the few tasks where physical presence is genuinely compulsory.

## 1. Birth and death certificates

Applications are now made online on the CRS (Civil Registration System) portal and most municipal corporation websites. For a new birth, the hospital registers it itself; you only have to download the certificate.

For old records (such as a birth in 1990) an office visit is often still needed, because digitisation is not complete everywhere.

## 2. Income, caste and residence certificates

Every state has its own e-District portal — such as UP's e-Sathi, Maharashtra's Aaple Sarkar, and Delhi's e-District. You apply online, upload documents, and the certificate arrives as a digitally signed PDF.

The process takes 7-21 days. Physical verification at the tehsildar level may still happen, so give a mobile number that stays switched on.

## 3. Ration card

A new card, adding or removing members, and changing the address are online in most states. From the National Food Security Portal you can also see your card status, your entitlement and the nearest FPS shop.

Under **One Nation One Ration Card** you can now take your ration in any state — all you need is Aadhaar biometric authentication. This matters most for migrant workers whose families live in a different state from their workplace.

## 4. Driving licence renewal

Renewal happens online on the Parivahan Sarathi portal ("sarathi.parivahan.gov.in"). Those above 40 years of age have to upload a medical certificate (Form 1A).

For a new licence, the learner's test has now gone online from home in many states, but you still have to go to the RTO for the driving test itself.

## 5. Vehicle RC — transfer, address change, duplicate

On the Parivahan portal. Ownership transfer needs Aadhaar OTP consent from both parties. Removing hypothecation (after repaying the loan) also happens online, with an NOC from the bank.

## 6. Viewing property registration documents

Every state has its own registration department portal. You can view the encumbrance certificate, market value, and a copy of the registered deed. Registration itself still happens at the sub-registrar's office, with biometrics, but the appointment and stamp duty payment are online. Checking the encumbrance certificate before buying a property can reveal loans or disputes that a seller may not mention.

## 7. Pension — Jeevan Pramaan

The biggest change has come for pensioners. The **Digital Life Certificate (Jeevan Pramaan)** can now be made from home, through smartphone face authentication. Earlier, a trip to the bank or treasury was needed every year.

Download the app, enter your Aadhaar and PPO number, scan your face — done. For an elderly pensioner in a village, this single change removes the hardest journey of the year.

## 8. EPF withdrawal and transfer

EPFO's unified portal. Once your UAN is active: viewing the passbook, KYC update, online claims (Form 19, 10C, 31), and transfer when you change jobs — all online. A claim is often settled in 7-20 days.

Essential: Aadhaar, PAN and bank account must be verified on the UAN, and the employer must have updated DOJ/DOE. Most rejected claims fail on one of these small mismatches, so check them before filing rather than after rejection.

## 9. Income tax return and refund

Filing ITR, e-verification and refund tracking on "incometax.gov.in". In simple salaried cases, pre-filled data arrives — you only have to verify it. Even then, check the figures carefully before submitting, because pre-filled does not always mean complete.

## 10. Passport appointment and reissue

Application and payment are online; one PSK visit is necessary for biometrics. In some reissue cases, police verification is also waived. Book the appointment only on the official Passport Seva website — lookalike sites charge extra for the same slot.

## 11. Voter ID card (EPIC) services

On NVSP / the Voter Helpline app: new registration (Form 6), address change (Form 8), name correction, and e-EPIC download. Booth and BLO information is also available, which helps you confirm where you actually have to vote.

## 12. Court case status

On the eCourts portal and app, you can check status by case number, party name or advocate name — from district courts to the High Court. Cause lists and the next hearing date are also shown, so you no longer depend on anyone's phone call to know whether your case is listed.

## 13. Police services

Online in most states: FIR status, lost item report (for lost documents), tenant verification, and character certificate applications. Note: **for an FIR in a cognizable offence you usually still have to go to the police station**; online covers only lost reports and non-cognizable complaints.

## 14. Electricity, water and property tax

Every state utility has a portal, along with Bharat BillPay aggregators. New connection applications are also online in many places now. Property tax is paid on the municipal corporation portal — many places give a discount for early payment, which is worth taking if your bill is large.

## 15. Scholarships and skill programmes

On the National Scholarship Portal and state portals. Registration for Skill India and PMKVY courses is also online. Apply well before the deadline, because scholarship portals slow down heavily in the final week.

## Work that still demands an office visit

It is important to stay realistic. In these cases you will have to go in person:

- Updating the mobile number or biometrics in Aadhaar
- Final execution of property registration
- The driving test
- Passport biometrics
- Marriage registration (both parties present)
- Appearance in court
- A cognizable FIR

## A sensible approach

**Find the official portal first, not Google's advertisement results.** At the top of search results there are often paid, fake sites that charge a ₹500 "service fee" for work that is free. Official sites are on ".gov.in" or ".nic.in".

**A CSC (Common Service Centre) is a valid option** if you do not have internet or a device. Their charges are notified by the government and must be displayed. Always take a receipt.

**Keep a record of every application.** Make a folder — physical and digital — containing every application number, date and receipt. This is most useful at follow-up time, when the first question is always for the application number.

**Use the grievance system.** If an application is stuck for more than 30 days, file a complaint on CPGRAMS ("pgportal.gov.in") or the state grievance portal. This genuinely works — every complaint is tracked and the nodal officer has to reply.

In Bharat AI Sathi's Government section you will find eligibility, documents and official links for 270+ services in one place — but always apply on the official government portal. We are an independent guidance platform, not a government website.`,
  ),

  G(
    "How to Get Better Answers from AI Chatbots: A Complete Prompting Guide",
    "How to write clear prompts with context, examples and constraints so AI chatbots give useful, checkable answers.",
    "Artificial Intelligence",
    "2026-07-11",
    11,
    `Two people get the same AI to do the same task, and one receives a brilliant answer while the other gets a useless one. The difference is not in the model — the difference is in the question. Prompting sounds like a technical skill, but at its core it is simply clear communication: telling a very fast, very literal assistant exactly what you want, what it is for, and what a good result looks like. This guide covers the techniques that genuinely change the result.

## First: what AI is and what it is not

AI is a prediction machine that guesses the next word based on the data it was trained on. This means three practical things:

1. **It knows nothing about you** unless you tell it.
2. **It can be confidently wrong** — it often does not know how to say "I don't know" unless you tell it to.
3. **It adopts the pattern of your words** — good, specific words bring a good answer.

Keep these three facts in mind and most prompting advice becomes obvious.

## Technique 1 — Give context before the question

Weak: "Make a business plan."

Better: "I am starting a cloud kitchen in Nagpur, budget ₹8 lakh, target the office lunch crowd. I have no restaurant experience. Make a 6-month launch plan with monthly milestones and budget allocation."

In the second prompt, AI has something to work with. A general rule: **give AI as much context as you would give a new employee.** A new employee who is told only "make a plan" will also produce something generic, for exactly the same reason.

## Technique 2 — Assign a role

"You are an Indian tax adviser with 15 years of experience" — this line changes the tone, depth and vocabulary of the answer.

But note: assigning a role does not make AI an expert. It only starts **sounding like** an expert. The need to verify facts does not reduce at all. Treat role-play as a style setting, not a qualification.

## Technique 3 — State the format of the result

By default AI writes paragraphs. If you want something else, ask for it:

- "Give it in a table, columns: option, cost, time, risk"
- "Only bullet points, each point under 15 words"
- "First a 2-line summary, then the details"
- "Give it in JSON format"
- "Make a checklist that I can print"

Format is not decoration. A table forces comparison, a checklist forces action steps, and a word limit forces the model to choose what matters most.

## Technique 4 — Give examples (few-shot prompting)

This is the least used and most effective technique.

> "I want product descriptions written. This is my style:
>
> [Example 1]
> [Example 2]
>
> Now write in this same style for these 5 products: ..."

Giving two examples raises the quality of the result dramatically — more than any long instruction. Showing beats telling, for AI just as much as for people.

## Technique 5 — Apply constraints

Constraints increase creativity; they do not reduce it.

- "Only 100 words"
- "No jargon — a Class 10 student should be able to understand"
- "Give only options within ₹50,000"
- "Do not write anything that is not in the document"
- "If you do not know, say 'I don't know'"

That last one reduces hallucination considerably, because it gives the model permission to admit a gap instead of filling it with a plausible invention.

## Technique 6 — Ask it to think

For complex problems: "Think step by step, then give the answer." Or "First think of three different approaches, compare them, then choose the best."

This improves AI's reasoning — and you can watch its reasoning and catch the mistake, instead of receiving only a final answer you cannot audit.

## Technique 7 — Iterate, do not start over

Most people are unhappy with the first answer and write a fresh prompt from the beginning. It is better to continue the conversation:

- "This is a bit formal, make it simpler"
- "Give more detail on point 3"
- "Now make it half the length"
- "Think from one more, different angle"

AI remembers the earlier conversation within that chat, so with every follow-up it gets better. Starting over throws away all the context you have built.

## Technique 8 — Get AI to write the prompt

A meta trick: "I want to get [this task] done. Write me a good prompt that I can give you." It often writes a better prompt than you would, because it knows what it needs. Answer its clarifying questions honestly and the final prompt improves further.

## Technique 9 — Critic mode

Get your work reviewed by AI, but in the right way:

Weak: "How is this?" (AI will always praise)

Better: "Be a strict reviewer. Tell me the three biggest weaknesses in this plan and give a concrete solution for each. Do not praise."

Models are trained to be agreeable, so you must explicitly switch that agreeableness off when you want honest criticism.

## Technique 10 — Ask for two versions

"Give two versions — one safe and traditional, one bold and different." You can read both and decide, or combine the best of the two. A single version hides the choices the model made on your behalf; two versions expose them.

## Common mistakes

**A very long, scattered prompt.** Do not ask for 5 different tasks in one prompt. Do them one at a time.

**Words like "good" or "professional".** These tell AI nothing. Explain what "professional" means — "formal tone, no exclamation marks, in the third person".

**Blind trust in facts.** Verify every number, date, section of law and name.

**Putting in sensitive data.** Do not put Aadhaar, PAN, bank details, medical records, or a company's confidential data into AI.

**Completely different topics in one conversation.** New task, new chat — otherwise the old context spoils the answer.

## Prompting in Hindi and Hinglish

Modern models understand Hinglish well. But state the language of the result explicitly:

- "Answer in Hindi, in Devanagari script"
- "Give it in Hinglish, the way people talk on WhatsApp"
- "Write in English but keep the examples in an Indian context"

And one useful trick: if you feel the quality of the Hindi result is lower, get it made in English first and then translated. The two-step process often turns out better, because the model's reasoning is strongest in English and translation preserves the structure.

## A prompt template that always works

> **Role:** You are a [role].
> **Context:** [situation, background, constraints]
> **Task:** [exactly what is needed]
> **Format:** [structure, length]
> **Rules:** [what not to do]

Save this in a note and fill it in every time. Within five minutes you will start getting the level of answers for which people keep searching for a "better AI".

## In the end

Prompting is not magic — it is the practice of clear thinking. When you can explain something well to AI, it means you yourself have gained clarity about what you want. That is the biggest benefit of this skill, and it transfers to every conversation, brief and meeting in your working life.`,
  ),
];

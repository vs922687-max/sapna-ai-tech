// Bharat AI Sathi editorial blog — fixed editorial catalog; retain published slugs.
// Each post's `body` is rendered as paragraphs (double-newline separated) with
// simple `## heading` support inside the post route.

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category:
    | "Artificial Intelligence"
    | "Government Services"
    | "Technology"
    | "Education"
    | "Online Forms"
    | "Digital India"
    | "Productivity"
    | "Cyber Security"
    | "Finance"
    | "Jobs";
  author: string;
  date: string; // ISO
  readMinutes: number;
  updated?: string;
  sources?: { title: string; url: string }[];
  body: string;
}

const T = (title: string, description: string, category: BlogPost["category"], date: string, body: string, author = "Bharat AI Sathi Editorial", readMinutes = 6): BlogPost => ({
  slug: title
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

const CORE_POSTS: BlogPost[] = [
  T(
    "How Indian small businesses can use AI to save 10 hours a week",
    "A practical, non-hyped guide to putting AI to work in a small Indian business — from replying to WhatsApp enquiries to writing GST-ready invoices.",
    "Artificial Intelligence",
    "2026-07-15",
    `## Start with one repeatable task

AI can draft customer replies, product descriptions and quotations, but a ten-hour saving is a goal to measure, not a result we have demonstrated. Choose one task you repeat daily and record its current time, including checking and sending. Do not automate payments, tax decisions or refunds from an unreviewed response.

## Worked example: a repair-shop enquiry

Illustrative scenario: a customer asks whether a phone battery can be replaced today. Supply your actual opening hours, model compatibility and inspection policy. Ask: “Draft a polite Hindi reply under 60 words. Say the price and completion time are confirmed only after inspection. Ask for the model, not passwords or identity documents.” Read the draft for invented prices before sending it yourself.

## Build a small operating checklist

Save approved wording for opening hours, delivery areas and return conditions. Keep customer identifiers out of the reusable prompt. For a quotation, provide each line item and calculate the total separately; fluent text is not a reliable calculator. Compare a drafted invoice against your records and obtain tax advice where needed.

## Decide whether it really helps

Run the same task for a week. Record drafting time, correction time and errors. If a reply takes two minutes manually and three minutes to repair after AI, stop using AI for that task. Expand only when your own records show a benefit. These are suggested experiments, not customer testimonials or measured business outcomes.`,
  ),
  T(
    "Aadhaar update online: the complete 2026 walkthrough",
    "Understand the myAadhaar address-update flow, how centre-based updates differ, current sourced fees, document preparation and common rejection reasons.",
    "Government Services",
    "2026-07-12",
    `Aadhaar remains the single most-used identity document in India. This guide walks through the online update flow end-to-end.

## Before you start
Keep a soft copy of a valid proof of identity and proof of address in PDF or JPEG (under 2 MB). The mobile number linked to your Aadhaar must be active — the OTP goes there.

## Online update flow
1. Visit the official myAadhaar portal at uidai.gov.in.
2. Log in with your Aadhaar number and OTP.
3. Choose the address update service. Do not assume name, date of birth, mobile number or biometrics can be changed through this web flow; check UIDAI's current options or visit an authorised centre.
4. Upload the supporting document. File name should be simple — no special characters.
5. A separate demographic update costs ₹75 under UIDAI's current fee sheet. Note the acknowledgement/reference number provided by the portal. Do not confuse an address change with the document-update service, which is free online until 14 June 2027.

## Common rejection reasons
Illegible scans, mismatched name spellings across ID and address proof, and expired documents. Fix these before re-submitting to avoid another fee.

## Offline fallback
If the online flow rejects your document twice, book a slot at your nearest Aadhaar Seva Kendra. Take original documents.

## Choose the correct service before paying
An address change edits your enrolled address. Document update submits proofs supporting the information already in your Aadhaar. These are different requests with different fees. If your address has changed, do not assume that simply uploading identity and address documents in the document-update service will change the address field.

For a name, date-of-birth, mobile or biometric change, consult UIDAI's current service options and the authorised centre process. Do not follow an unofficial website that promises every update through one online form. For a standard biometric update, the current fee is ₹125; demographic changes made together with it do not carry a separate demographic charge under the fee sheet.

## Prepare a readable document
Use the current UIDAI acceptable-document list for your request, not a generic list from a third-party site. Check whether the document must prove identity, address, date of birth or relationship. Read the current portal's file-size and format instructions before uploading. Keep all relevant text, seals and document edges visible; a cropped screenshot can omit information needed for verification.

Compare your name and requested address with the document before you submit. For a Head of Family address request, follow the separate relationship and consent instructions shown by UIDAI. Do not alter a proof to make it match your requested details.

## Keep the acknowledgement and check status
Save the receipt and the reference number the portal or operator gives you. Use UIDAI's official status service and enter the reference type it requests. Processing time is not guaranteed by Bharat AI Sathi. If a request is rejected, read the stated reason before paying for a new request; uploading the same unreadable document again will not resolve the issue.

## Protect your OTP and payment
Type the official portal address yourself or use the source links below. Do not send an Aadhaar OTP, downloaded identity file or payment screenshot to someone who promises instant approval. At a centre, ask for the official receipt and compare the charge with UIDAI's fee sheet. For a fee or service complaint, use UIDAI's published contact options, including helpline 1947.

Bharat AI Sathi is not affiliated with UIDAI. Always cross-check the latest fee and document list on uidai.gov.in. Correction checked on 20 December 2026 against UIDAI's Aadhaar Enrolment and Update fee sheet. Standard biometric updates cost ₹125; age-based mandatory update exemptions apply.`,
  ),
  T(
    "Hindi prompts vs English prompts: which gets better AI answers?",
    "A practical way to choose Hindi, English or Hinglish prompts, with illustrative examples and a comparison checklist — not a claimed research study.",
    "Artificial Intelligence",
    "2026-07-08",
    `The right prompt language depends on the task, the model and the person who will read the answer. There is no universal winner. This guide contains illustrative prompts you can try; it does not report a controlled benchmark or a 500-question study.

## Start with the language your reader uses
If you are drafting a message for a Hindi-speaking customer, ask for Hindi output explicitly. If your colleague works in English, request English. You can describe the problem in Hinglish and still ask for a formal Hindi answer. Input language and output language do not have to match.

For example: "Kal ki appointment cancel karni hai. Customer ko simple Hindi mein 40 words ka polite message likho. Nayi date ka placeholder rakho. Koi refund promise mat karo." This is an invented practice scenario, not a real customer case. It gives the task, audience, length and an important boundary.

## Keep the information equal when comparing
To compare languages fairly, keep the facts and instructions the same. Ask both versions to write the same number of sentences, use the same tone and avoid the same unsupported promises. Comparing a detailed English request with a vague Hindi sentence tests the amount of context, not just the language.

An English version of the example is: "Write a polite 40-word message in Hindi cancelling tomorrow's appointment. Leave a placeholder for the new date. Do not promise a refund." Run one version at a time and compare the results yourself.

## Technical tasks need exact identifiers
For code, paste the exact error message and relevant function. Do not translate a variable name, package name or command that the program expects literally. You can ask for the explanation in Hindi while leaving those identifiers in English. Remove passwords, API keys and private customer information before pasting an example.

## Use a small review checklist
1. Are all dates, amounts and names copied correctly?
2. Does the response answer the question instead of adding unrelated advice?
3. Would the intended reader naturally use these words?
4. Has the model added a promise, qualification or fact you never supplied?
5. Does the output meet the requested length and format?

For translation, read numbers and deadlines separately from the rest of the sentence. A fluent answer can still contain a factual error. For government, medical, legal or financial decisions, check the relevant primary source rather than treating either language's AI answer as authority.

## Improve one thing at a time
If a Hindi reply feels too formal, ask for everyday words without changing the facts. If a Hinglish answer has too much English, specify which terms should remain untranslated. If an English answer is lengthy, ask for three bullets. Keep a prompt only after you have reviewed its output on your actual task.

Correction on 20 December 2026: the unsupported claim of an in-house 500-prompt study and comparative model results has been removed. These examples are guidance, not measured research.`,
  ),
  T(
    "PAN card apply online in 2026: NSDL vs UTIITSL, fees, and timelines",
    "A neutral comparison of the two authorised PAN service providers, with realistic timelines and the documents you need in each case.",
    "Government Services",
    "2026-07-05",
    `## Choose a new application or a correction

First establish whether you already have PAN. Do not request another number to fix your name or replace a lost card. The Income Tax Department's Instant e-PAN FAQ describes a free service for eligible individuals without an existing PAN; minors and representative assessees are excluded. Its current prerequisites include Aadhaar-linked mobile access and DigiLocker access.

## Compare the correct routes

Use the Income Tax portal for Instant e-PAN or the authorised provider's current new-application, correction or reprint route. Protean and UTIITSL are not interchangeable shopping carts: delivery, authentication and document choices can differ. Check the fee displayed for your selected service and delivery address. This guide does not promise a universal ₹107 charge or a ten-minute issue time.

## Illustrative decision

An adult applying for a first PAN with the required Aadhaar and DigiLocker access can first check Instant e-PAN eligibility. Someone who already has PAN but moved home should instead inspect the correction/update route. Someone needing only a replacement card should inspect reprint instructions. The exact documents are determined by that route.

## After submitting

Compare name, date of birth and address with supporting records before paying. Save the acknowledgement and check status on the same official service. A submitted request is not an issued PAN. If authentication fails, follow the provider's alternative process rather than paying a social-media agent for “instant approval”. Never disclose an OTP to that agent.`,
  ),
  T(
    "10 ChatGPT alternatives built or priced for India (2026 edition)",
    "A no-BS comparison of AI chat tools that either originate in India, price in rupees, or handle Indian languages meaningfully well.",
    "Artificial Intelligence",
    "2026-06-28",
    `## Replace rankings with a task-based comparison

There is no ten-product ranking here and no in-house benchmark. Choose an assistant by the work you need: Hindi customer messages, study explanations, document summaries or code. A product's advertised language support does not establish accuracy on your documents, and its free limits can change.

## Run a small, fair trial

Use the same non-private input in each candidate. For a Hindi reply, supply a short factual brief, a word limit and an instruction not to invent prices. For a summary, provide a public paragraph and ask for three facts plus one unanswered question. For code, provide a tiny reproducible example and run the proposed result.

## Illustrative scorecard

A student can rate each answer for factual correctness, readable Hindi, missing information and editing effort. Give an answer that invents a deadline a failing accuracy score even if it reads naturally. Record the date and product version where visible. This is a practice method, not a claim that any named model wins.

## Check costs and control

Read the provider's own plan page before paying. Confirm export options, usage limits and cancellation conditions. Do not upload identity documents, confidential coursework or customer records merely to test an assistant. If the response concerns law, medicine, tax or a government scheme, use the relevant primary source to verify it. Save a reviewed prompt and sample output so future comparisons use the same task.`,
  ),
  T(
    "How to file ITR-1 online without a CA (salaried employees)",
    "A step-by-step, jargon-free walkthrough of filing ITR-1 on the official Income Tax portal, with the exact numbers to pull from your Form 16.",
    "Finance",
    "2026-06-24",
    `## Confirm the assessment year before choosing ITR-1

ITR-1 is not suitable for every salaried person. Read the Income Tax Department's FAQ for your assessment year. The current AY 2026–27 FAQ includes specific changes, including income from up to two house properties, and lists exclusions such as business income, certain capital gains, foreign assets and total income above ₹50 lakh. Older manuals may describe different years.

## Reconcile, do not just accept prefill

Collect Form 16, bank interest statements, AIS and Form 26AS. Compare salary, tax deducted and interest with your own records. If AIS differs, investigate and use the portal's feedback process where appropriate. A prefilled amount is not proof that every source of income is included.

## Illustrative check

A salaried employee finds savings interest of ₹4,000 in a bank statement but no matching entry in the draft return. They should check the applicable income schedule and regime-specific deduction rules rather than deleting the interest or assuming an automatic deduction. This is a record-checking example, not personalised tax advice.

## Submit and verify

Select the correct year and applicable regime, review the tax calculation and prevalidate the refund bank account where required. Save the acknowledgement. The department's ITR-V FAQ states a 30-day verification/submission timeline; late verification can change the filing date and have consequences. Check the final status after verification. Seek a qualified tax professional when the facts do not fit the selected return.`,
  ),
  T(
    "Digital India at 10: what actually changed for the ordinary citizen",
    "A decade of Digital India promises, measured against real outcomes — from Aadhaar-linked payments to DigiLocker and the ONDC rollout.",
    "Digital India",
    "2026-06-20",
    `## Look at the service, not a national success claim

Digital India covers digital infrastructure, services and citizen participation. For an individual, the useful question is whether a specific service can be completed accurately and safely. This article does not claim measured reductions in leakage or universal access to broadband.

## A practical document workflow

DigiLocker provides access to documents from participating issuers. Search for the actual issuing board or department, enter the identifiers it requests and compare the returned document with your records. A document you upload yourself is not the same as one fetched from an issuer. Confirm which version the receiving institution accepts.

## Illustrative student example

A student preparing an admission application fetches a mark sheet from their board in DigiLocker, checks name and roll number, and asks the college whether that issued document is accepted. If the board is absent or the record cannot be found, the student contacts the board instead of editing a scan to make it look issued.

## Plan for incomplete online services

An online application may still require verification, an appointment or an original document. Save receipts, reference numbers and official contact details. Use assisted access when needed, but ask for the service charge in advance and do not surrender control of an OTP. Evaluate the actual outcome: was the correct document received, did the institution accept it, and was the payment recorded? An attractive portal alone does not answer those questions.`,
  ),
  T(
    "Your first React app in 2026: a plain-English guide for absolute beginners",
    "You don't need a bootcamp. Here's what to install, what to ignore, and how to build a working React app in an afternoon.",
    "Education",
    "2026-06-16",
    `## Learn the interface before choosing extra tools

React's own learning guide begins with components, props and state. Start with a small page you understand, rather than a template full of unfamiliar services. Use the current installation instructions for your chosen development tool; package commands and supported Node versions change.

## Build a counter in small steps

First display a heading and a button. Add state for the count, then change that state in the button's click handler. The rendered number should reflect state, not a manually edited browser element. Next, move the counter into a small component and pass its title as a prop.

## Illustrative next exercise

Make a shopping list with three fixed products. Render the list using stable product identifiers as keys. Add a text field that filters the visible products. Following React's “Thinking in React” approach, separate the product table from the search control and identify which values are state and which can be calculated from it.

## Check your understanding

Reload the page: an in-memory list will reset unless you deliberately add persistence. Test an empty search, no matching products and repeated clicks. Read the browser console when something breaks and fix one error at a time. Do not paste private keys into client code. A useful first-week result is a small interface you can explain and debug, not a production-ready business app. Deployment, security and accessibility require additional checks.`,
  ),
  T(
    "How to secure your UPI: 8 habits every user should have",
    "UPI scams have gone up sharply. These eight habits — none of them technical — will prevent almost every attack in the wild today.",
    "Cyber Security",
    "2026-06-12",
    `## Eight habits for everyday UPI use

1. Enter a UPI PIN only for a payment you intend to authorise, not to receive money.
2. Read the recipient and amount on the confirmation screen.
3. Reject unexpected payment or collect requests.
4. Check your own bank or payment-app history; a stranger's screenshot is not proof of receipt.
5. Do not scan a stranger's QR code to obtain a refund.
6. Use bank contact details from its official website or app.
7. Do not install remote-control apps at a caller's request.
8. Report suspected fraud promptly to your bank and the national reporting service.

## Illustrative refund scam

A buyer says they will refund ₹500 after you scan a code and enter your PIN. NPCI's fraud guidance explains that scanning a QR and entering a PIN is for making payments, not receiving them. Stop and check whether your own app is asking you to send money. Do not approve it because the caller uses a bank logo.

## If money has already left

Contact the bank immediately, call 1930 for financial cyberfraud, and use cybercrime.gov.in. Keep the transaction reference, date, amount, recipient details and messages for the official complaint. Follow the acknowledgement's instructions. Reporting does not guarantee a refund; do not wait for an unofficial recovery agent.

## Make the habit easy

Teach family members to pause at the confirmation screen and verify the payment independently. Review app permissions and keep the phone updated. UPI Lite is not a substitute for checking whom you are paying.`,
  ),
  T(
    "Government job alerts without the spam: how to actually find real openings",
    "State PSC, SSC, UPSC, banking and railways — how to build a reliable, spam-free feed of real government job openings.",
    "Jobs",
    "2026-06-08",
    `## Begin with the recruiting body's notice

Use the current official commission or recruiting organisation website, not a forwarded image. Read the complete notification, corrigenda and application instructions together. Search results and job aggregators can help discover a notice but cannot establish eligibility or a deadline.

## Build an application record

Note the recruitment number, post, qualification cut-off, age calculation date, fee, opening and closing times, and official application address. Check category-specific conditions and required certificate dates. A headline saying “graduates eligible” may hide subject, experience or citizenship requirements.

## Illustrative verification

A message advertises an assistant role with a closing date next week. Before paying, a candidate finds the notice on the recruiting body's site and discovers a corrigendum extending the deadline but changing a document requirement. They save both files and apply only through the address linked by that body.

## Avoid common traps

Do not pay to unlock a public notification or accept a promise of selection without an exam or stated process. Never disclose an OTP to a Telegram administrator. Read whether an application is merely saved or finally submitted. Keep the payment receipt and final acknowledgement.

## A sustainable routine

Check a small set of official sources twice a week and maintain your own deadline calendar. Recheck the notice before each major step: fee payment, exam booking and document verification. Do not assume a third-party alert will cover cancellations or changes. This is a method for finding notices, not a list of current vacancies.`,
  ),
  T(
    "PDF summariser workflows: how researchers save hours every week",
    "How to combine an AI summariser, OCR and a citation manager to move faster through a stack of research papers without losing rigour.",
    "Productivity",
    "2026-06-04",
    `## Summarise to navigate, not replace the paper

A PDF summary can help locate sections, but this article does not claim a measured 60–70% time saving or unchanged accuracy. Start with a public, readable document and keep the original open. Scanned pages, tables and footnotes can be extracted incorrectly.

## A four-stage workflow

Ask for a short overview with page or section references. Next, request the study question, method, sample and limitations separately. Verify every item you plan to quote against the original. Finally, write your own takeaway and record what the summary left uncertain.

## Illustrative research prompt

“Using only this supplied public paper, list the research question, sample size and three limitations. Include the page reference for each. If an item is missing, say not found. Do not invent a DOI.” If the response gives a sample of 120 but the methods section says 102, correct the note and inspect other numerical claims.

## Citation and privacy checks

Copy author names, title, year and DOI from the source or publisher record. An AI-generated reference can look genuine while pointing nowhere. Do not upload confidential legal, medical or customer documents without checking permission and the tool's data terms.

## When to stop using the summary

Read the full relevant passage when the decision depends on a caveat, equation or table. If the extracted text is incomplete, improve the scan or use another accessible copy. A shorter answer is useful only when it preserves the distinctions needed for your work.`,
  ),
  T(
    "PM Kisan status check and rejection reasons explained",
    "How to check your PM-KISAN instalment status, understand why an instalment was withheld, and what to do next.",
    "Government Services",
    "2026-05-30",
    `## Start with Know Your Status

Use the official PM-KISAN portal's “Know Your Status” service and its registration-number help. Follow the identifiers and verification steps currently displayed; older guides may describe searches by bank account or Aadhaar that no longer match the screen. Keep your registration number private except when dealing with the authorised service.

## Separate the possible causes

An absent instalment does not by itself explain the problem. Inspect the actual status labels for e-KYC, beneficiary verification, land records and payment. Compare bank details with your records. Do not infer eligibility simply because a neighbour receives money or because a registration exists.

## Illustrative troubleshooting

A farmer sees completed e-KYC but a pending land-record check. Repeating OTP verification is unlikely to fix a land-record issue. The useful next step is to contact the relevant local agriculture/revenue office with the registration number and the specific status, while keeping the acknowledgement.

## Resolve the right record

Correct a name or bank mismatch through the department's authorised process. If a transaction is marked paid but not visible in the bank, ask the bank and department to inspect the reference rather than creating a duplicate application. Save complaint numbers and the date of each contact.

## Understand the limits

PM-KISAN provides ₹6,000 annually to eligible farmer families under the scheme's conditions. Registration does not guarantee eligibility or the next payment date. Use current official notices for instalment announcements, exclusions and grievance contacts. Bharat AI Sathi does not release payments or change beneficiary records.`,
  ),
  T(
    "Prompt engineering: the 6 patterns that actually work in production",
    "Cut through the noise. These six prompt patterns cover 90% of real production use cases across chat, code and content.",
    "Artificial Intelligence",
    "2026-05-26",
    `## Six patterns to try, not a production benchmark

This guide offers practical prompt designs, not results from thousands of measured deployments. Different models and tasks respond differently. Judge the answer against the source and your requirements.

## State the task and constraints

Specify the audience, format and prohibited inventions. For example: “Rewrite this public notice in plain Hindi, under 100 words. Keep every amount and date unchanged.” A role such as editor can set tone but does not confer legal expertise.

## Show the format and ground the facts

Provide a small example of the output structure. Paste the relevant non-private source and say to use only that source. Ask the model to distinguish facts from assumptions and to say when the supplied text does not contain an answer.

## Ask for missing inputs and checkable output

If a quotation lacks a quantity, ask the assistant to request it rather than guess. For structured output, define the fields and validate them before another program uses them. Request a short explanation or calculation you can check, not hidden reasoning or a guarantee of correctness.

## Illustrative combined prompt

“Using the supplied delivery policy, return three fields: delivery area, stated timeline and missing information. Do not add a refund promise. If the timeline is absent, write not stated.” Test with a policy that deliberately omits the timeline; an answer that invents two days fails the test.

## Iterate safely

Change one instruction at a time and retain the examples that expose mistakes. Remove private data before testing. A well-written prompt reduces ambiguity but cannot replace independent verification.`,
  ),
  T(
    "Voter ID online: name correction, address change and duplicate EPIC",
    "How to correct your name, change your address, or apply for a duplicate voter ID online through the National Voters' Service Portal.",
    "Government Services",
    "2026-05-22",
    `## Choose the correct voter form

The current Election Commission Form 8 covers shifting of residence, correction of entries, replacement EPIC without correction and marking as a person with disability. Form 6 is for new registration. Do not rely on an old guide that sends replacement-card applicants to Form 001.

## Prepare the requested proof

Open voters.eci.gov.in and select the service. Compare the proposed spelling, address and date information with your supporting document. The actual form specifies acceptable proof and the fields required for your selected reason. Do not submit another new-voter request merely to change an existing entry.

## Illustrative address change

An enrolled voter moves to a different address. They select shifting under Form 8, provide their existing EPIC details and the new ordinary-residence information, then attach the proof requested by the form. They save the acknowledgement instead of assuming the electoral roll changed immediately.

## Track the application and the roll

Use the portal's tracking service with the reference number. Cooperate with any verification and respond to requests through official channels. A downloaded card and an approved change are not substitutes for checking the current electoral roll before an election.

## Timing and assistance

This guide does not promise a 15–30-day correction or card-delivery window. Use the Election Commission's current contact and complaint options; the portal lists helpline 1950. If another site asks for payment or an OTP, confirm its role before proceeding. Bharat AI Sathi is not the Election Commission and cannot approve entries.`,
  ),
  T(
    "The 2026 laptop buying guide for Indian students under ₹60,000",
    "What actually matters (RAM, SSD, keyboard, warranty) and what doesn't (RGB, thin bezels), for students studying engineering, design or commerce.",
    "Technology",
    "2026-05-18",
    `## Buy for your course, not a headline specification

A ₹60,000 budget is a spending ceiling, not a guaranteed market price. Confirm your college's required software first. A spreadsheet-focused course, video-editing course and engineering course can have very different processor, graphics and memory needs.

## Compare the exact model

Record processor model, installed and maximum memory, storage upgrade options, display resolution, ports, battery warranty and service availability. Similar product names may hide different screens or soldered memory. Read the manufacturer's specification and warranty for the precise model number.

## Illustrative comparison

Laptop A has 16 GB memory but no upgrade path. Laptop B starts with 8 GB and has a confirmed expansion slot. A student expecting heavier software should calculate B's upgrade cost and warranty implications before deciding. Neither option wins solely from the sticker's RAM number.

## Test what you will use

Try the keyboard and trackpad, inspect screen readability, and check whether the charger and required adapters are included. For design work, compare the display's documented colour coverage; for travel, compare weight including the charger. Battery claims are not measurements of your actual workload.

## Before payment

Check the seller, return policy, invoice, serial-number warranty and local repair process. Do not assume every authorised model includes next-business-day service. Keep screenshots of the offer and an itemised invoice. This article contains a buying method, not live product prices, tested rankings or affiliate recommendations.`,
  ),
  T(
    "Deepfakes and elections: what Indian voters should watch for",
    "A calm, technical explanation of what deepfakes can and cannot do in an Indian political context, and how to spot the obvious tells.",
    "Cyber Security",
    "2026-05-14",
    `## Treat appearance as a clue, not proof

A political video can be genuine, edited, dubbed, taken out of context or AI-generated. Unusual hands or lip movement may justify checking, but their absence does not prove authenticity. Compression and ordinary editing can also create artefacts.

## Trace the claim

Find the earliest available upload and look for the full recording. Search a distinctive quotation and check the speaker's official account or the event organiser's release. Compare the claimed date and location with the original. A news logo overlaid on a clip does not establish its source.

## Illustrative election clip

A 12-second message claims a candidate announced a new voting rule. Before forwarding, a voter finds the event's longer recording and checks the Election Commission's actual notice. If the claim is absent or contradicts the notice, they share the official correction rather than the viral clip.

## Use tools cautiously

Reverse-image search can locate earlier frames, but it is not an authenticity certificate. Automated deepfake detectors may give inconsistent results. Keep the source URL, date and a description of the claim when reporting; do not expose private contact details in a public accusation.

## Report to the right place

Use the platform's reporting tools and the relevant election authority for election-process misinformation. Do not assume every political claim is within PIB Fact Check's remit. If verification remains unresolved, say so and do not forward it as fact. This guide does not endorse a party or claim to detect deepfakes automatically.`,
  ),
  T(
    "How to write a resume that survives Indian ATS filters",
    "Indian hiring is increasingly automated. Here's how to structure your resume so it passes ATS filters without looking robotic to a human recruiter.",
    "Jobs",
    "2026-05-10",
    `## Build for a reader and a parser

ATS software varies; no template can guarantee an interview or a universal pass. Start with clear headings, selectable text and a straightforward reading order. Follow the employer's requested file format rather than assuming PDF is always preferred.

## Match real experience to the role

Read the vacancy and identify skills you can demonstrate. Use its terminology where truthful, but do not paste a block of keywords or invent certificates. Put dates, employer names and job titles in consistent places.

## Illustrative rewrite

Weak: “Responsible for customer service.” Better, if true: “Handled customer enquiries by phone and maintained a daily issue log.” Add a volume or improvement only when you have records to support it. A fresher can describe a real college project, its tools and their own contribution instead of inventing employment.

## Test the export

Copy text from the exported document into a plain-text editor and inspect the order. Check that contact information is not trapped inside an image and that section headings remain readable. If a portal extracts fields, review and correct those fields before submitting.

## Use AI as a draft assistant

Provide non-sensitive career facts and a target role, then verify every generated line. Bharat AI Sathi's Resume Builder requires sign-in for AI generation; review any usage limits shown in the tool. Do not include Aadhaar, bank details or unnecessary personal data. Keep one master resume and tailor a truthful copy for each application.`,
  ),
  T(
    "Ayushman Bharat PMJAY: how to check eligibility and find empanelled hospitals",
    "A clear guide to the Ayushman Bharat health cover — who qualifies, how to check, how to get an Ayushman card, and how to find nearby empanelled hospitals.",
    "Government Services",
    "2026-05-06",
    `## Confirm eligibility through the official service

PM-JAY covers specified secondary and tertiary hospital care under scheme rules, not every health expense. The National Health Authority describes family cover and a separate expansion for people aged 70 or above regardless of economic status. The senior-citizen FAQ requires Aadhaar-based e-KYC for that enrolment route.

## Use the appropriate route

Check the official beneficiary service or authorised assistance point for your category and state. A website listing your name or accepting an application does not establish that a particular procedure is covered. Save the issued card and enrolment details after verification.

## Illustrative hospital check

A family finds a nearby hospital advertising Ayushman treatment. Before a planned admission, they verify current empanelment and ask the hospital's Ayushman helpdesk whether the relevant specialty and package are available and require authorisation. A hospital's logo or an old social-media post is insufficient.

## Understand the senior-citizen distinction

NHA's FAQ explains the 70-plus route and rules for adding eligible family members. People already covered by another public health scheme may need to make a scheme choice; read the current FAQ rather than assuming all benefits combine. This article does not promise individual eligibility or approval.

## If there is a problem

Keep admission, authorisation and payment records. Use official grievance channels; NHA lists 14555. Do not delay emergency care while checking a website. Ask medical professionals about treatment and the scheme helpdesk about coverage. Bharat AI Sathi cannot issue a card or authorise a hospital package.`,
  ),
  T(
    "Why your Core Web Vitals suck and how to fix them (for real)",
    "A pragmatic engineering playbook for improving LCP, CLS and INP on a real Indian website — not on a synthetic benchmark.",
    "Technology",
    "2026-05-02",
    `## Separate field experience from a lab diagnosis

Core Web Vitals measure loading, responsiveness and visual stability. Google's published good thresholds at the 75th percentile are LCP at most 2.5 seconds, INP at most 200 milliseconds and CLS at most 0.1. A Lighthouse run is a useful diagnostic, not evidence that all visitors meet those targets.

## Investigate the actual LCP element

Identify the largest visible element rather than preloading every image. If it is a main image, use an appropriate size and modern format and make the request discoverable early. Do not lazily load that first important image. If it is text, inspect font delivery and render delays instead.

## Illustrative stability problem

An ad arrives above an article after the visitor starts reading and pushes the paragraph down. Reserving the appropriate space can reduce movement, but the slot must still work on smaller screens and follow consent. Hiding the measurement or moving content off-screen does not improve the experience.

## Investigate slow interaction

Use a performance trace while performing the slow action. Look for long tasks, excessive rendering and expensive input work. Split heavy work or reduce unnecessary JavaScript; do not assume every interaction needs debouncing.

## Verify after release

Test the affected interaction on a phone-sized screen, then collect enough new field readings. Search Console groups similar URLs and can omit groups with insufficient data. Keep before-and-after dates and compare similar conditions. Performance improvements do not guarantee search rankings, revenue or AdSense approval.`,
  ),
  T(
    "Sukanya Samriddhi Yojana in 2026: rules, interest and withdrawal",
    "A parent-friendly guide to the Sukanya Samriddhi Yojana small savings scheme for the girl child, including the latest interest rate and withdrawal rules.",
    "Finance",
    "2026-04-28",
    `## Read the scheme rules, not a return projection

The National Savings Institute describes Sukanya Samriddhi as an account for a girl child opened before age ten. Its published summary lists a ₹250 minimum and ₹1.5 lakh maximum deposit in a financial year, one account per girl, and opening through post offices or authorised banks.

## Plan deposits and maturity separately

The scheme rules distinguish the deposit period from maturity: deposits are permitted for fifteen years from opening and ordinary maturity is twenty-one years from opening. A child's eighteenth birthday does not automatically mean the entire balance is available.

## Illustrative timeline

If an eligible child's account opens in 2026, the family should calculate the deposit-period and maturity dates from the actual opening date shown in the passbook, not from her birth date. This is a planning example, not an investment projection or a promise about future interest.

## Education and marriage withdrawals

Read the scheme's conditions for higher-education withdrawals and premature closure connected with marriage after eighteen. The allowed amount and supporting evidence matter. Do not assume any expense qualifies simply because it relates to the child.

## Before opening

Check the current notified interest rate, required birth/guardian documents and branch instructions. Keep the passbook and deposit receipts and update contact information. Tax deductions depend on the applicable tax rules and regime; do not assume everyone can claim an 80C benefit. Ask the authorised institution about default/revival rules instead of relying on an old penalty example. This is general scheme information, not personalised investment advice.`,
  ),
  T(
    "How to protect kids online: a parent's toolkit for Indian households",
    "Practical, non-preachy controls and conversations to keep children safer online — screen time, YouTube, WhatsApp, gaming and study apps.",
    "Cyber Security",
    "2026-04-24",
    `## Start with a family agreement

Agree on what information stays private, who can contact the child and when an adult should help. Device controls support that agreement but do not replace conversation. Do not promise that one app setting makes a child safe everywhere.

## Check each service's current controls

Review the actual privacy, messaging and parental-control options in the installed app. Features and age requirements vary; there is no universal “contacts only” setting that controls every message across every service. Use age-appropriate accounts and the service's current rules.

## Illustrative gaming scenario

A player asks a child for their school name and invites them to a private chat to claim a prize. The family response is to stop the conversation, save only the evidence needed, block/report the account and tell a trusted adult. Being friendly for several weeks does not establish a stranger's identity.

## Make reporting non-punitive

Tell children they can ask for help without automatically losing access to the device. For harassment, use the platform's reporting process and relevant authorities when appropriate. For financial cyberfraud, contact the bank and 1930 promptly. Do not post a child's private messages or personal details publicly to prove the incident.

## Review periodically

Check permissions, public profile information, purchases and recovery contacts together. Revisit controls when the child starts a new app or device. If the issue involves threats, exploitation or immediate danger, seek appropriate professional and emergency help rather than depending on an AI chatbot. Examples here are invented teaching scenarios, not reports of real children.`,
  ),
  T(
    "Passport apply and reissue: the actual timeline in 2026",
    "Realistic tatkal vs normal timelines, appointment tips, police verification, and what to do if your appointment slot dries up.",
    "Government Services",
    "2026-04-20",
    `## Choose fresh issue or reissue accurately

Open the official Passport Seva service and use its application and document advisors. A change of address, expiry, lost passport or changed personal particulars can require different supporting evidence. Do not submit a fresh application merely because you cannot find the reissue option.

## Use the official fee calculator

Fees depend on age, booklet choice, service and application category. Compare the calculator with the amount displayed before payment. This guide does not promise a single Normal or Tatkaal end-to-end delivery time; appointment availability, document checks and police verification can affect it.

## Illustrative preparation

An adult reissuing a passport after moving should compare the old record, requested new address and the advisor's evidence list. They save the acknowledgement and appointment details, take the required originals and copies, and avoid booking non-refundable travel on the assumption that submission guarantees dispatch.

## Understand police verification

Passport Seva distinguishes pre, post and no-verification modes subject to the applicant's category and conditions. Do not assume every reissue skips verification or every fresh passport uses post-verification. The authority determines the mode.

## Track and resolve

Check status with the official file details. If a document objection appears, read it and provide the requested correction through official channels. For a minor, use the advisor's specific parental-consent requirements, not a blanket claim that every family needs the same annexure. Keep payment and appointment records. Bharat AI Sathi cannot reserve a slot, approve a passport or guarantee a dispatch date.`,
  ),
  T(
    "AI in Indian classrooms: what actually helps students learn",
    "A teacher-focused review of AI use in Indian schools and colleges — where it genuinely helps and where it becomes a shortcut that harms learning.",
    "Education",
    "2026-04-16",
    `## Use AI to support practice

A useful classroom activity makes the student's thinking visible. Ask for extra practice questions, alternate explanations or feedback on a student's own draft. Do not assume generated questions, translations or marking are correct merely because they sound confident.

## Keep the teacher in control

Choose the learning objective and review the material before giving it to students. Use the school's rules for accounts, consent and data. Do not upload identifiable student records or personal problems to a public assistant just to obtain an explanation.

## Illustrative maths exercise

A teacher asks for three fraction-addition problems of increasing difficulty, solves them independently and corrects one faulty answer before distributing them. Students explain their method and compare their work with a reviewed solution. The model supplies practice material; it does not determine a grade without human review.

## Help without completing the assignment

For writing, request questions about structure or a checklist for evidence rather than a finished essay to submit as the student's own. Explain when AI assistance must be disclosed under school policy. A student should be able to defend every factual claim and citation in their work.

## Evaluate the lesson

Check whether students can solve a fresh problem without the assistant, not just whether they enjoyed the tool. Retain only the records required by school policy; logging every private conversation is not a universal safety requirement. Do not use a classroom chatbot as a mental-health professional. These are suggested lesson designs, not measured learning outcomes.`,
  ),
  T(
    "GST for freelancers in India: when do you actually need to register?",
    "Turnover thresholds, inter-state supply rules, RCM basics, and what a solo freelancer should really know about GST.",
    "Finance",
    "2026-04-12",
    `## Start with aggregate turnover and your facts

GST registration is not determined by the word “freelancer” alone. The GST Council's registration guide distinguishes service thresholds, specified lower-threshold states and compulsory-registration categories. Aggregate turnover is computed on an all-India basis; do not look at just one client or platform.

## Correct the interstate shortcut

An interstate service client does not automatically remove every threshold exemption. Notification 10/2017–Integrated Tax expressly provides a threshold-based exemption for qualifying interstate taxable service suppliers. Read the applicable current provisions and exceptions with a tax professional rather than registering solely because a client is in another state.

## Illustrative decision

A designer with domestic clients in two states lists all annual supplies and asks a qualified adviser whether the applicable service threshold or a compulsory-registration rule is triggered. They separately identify overseas work and any platform arrangements. This is a checklist, not a ruling that the designer is exempt.

## Exports and invoicing

Foreign payment alone does not establish an export of services. Place-of-supply, recipient and other legal conditions matter. If registered, ask about applicable invoice, LUT and return obligations; do not assume zero-rated means no paperwork or every freelancer must collect GST.

## Keep reliable records

Maintain contracts, invoices, receipts and bank records. Recheck registration when business facts change. Never collect GST as if registered without the required registration. Current notices and your facts control the answer; this article does not substitute for tax advice or provide a universal filing deadline.`,
  ),
  T(
    "Government CSC centre: how to find, use and become one",
    "How Common Service Centres work, what services they offer to citizens, and what it takes to become a Village Level Entrepreneur.",
    "Digital India",
    "2026-04-08",
    `## Use a CSC for assisted access, not guaranteed approval

A Common Service Centre may help citizens use participating services, but not every centre offers every service. Ask whether the centre is currently authorised for the exact request, especially banking or identity work, and distinguish a government fee from an assistance charge.

## Before the operator submits

Bring the requested documents, review the entered spelling and address yourself, and check the destination department. Ask for a receipt that shows the service and payment. Keep the acknowledgement/reference number. Do not assume the operator can approve a certificate or accelerate a government decision.

## Illustrative certificate request

A resident wants an income certificate. The operator identifies the correct state service, explains the charge and shows the completed form before submission. The resident retains the acknowledgement and checks status through the department, rather than leaving original identity documents with the shop indefinitely.

## If you want to operate a centre

Read the current CSC registration instructions for the applicant category. Training, identity checks and infrastructure conditions can change. Avoid agents selling guaranteed registrations, fixed commissions or a promised monthly income. Estimate rent, internet, equipment and realistic local demand before investing.

## Handle delays carefully

Use the contact details and grievance process linked by the service and CSC's official information. A universal service-level deadline does not apply to every transaction. Keep receipts and dates rather than relying on verbal promises. This article does not claim a verified centre count, guaranteed business income or authority to register a centre.`,
  ),
  T(
    "How to actually use Google Search Console (past the basics)",
    "Beyond 'submit sitemap' — the six Search Console reports that will change how you write and structure content.",
    "Technology",
    "2026-04-04",
    `## Begin with the current reports

Search Console's current overview lists Performance, Page indexing, Core Web Vitals, URL Inspection and other reports available to a property. Do not expect an old “Mobile Usability” or “Coverage” menu to appear unchanged. Some reports require sufficient data.

## Investigate one page at a time

In Performance, choose a date range and inspect the page, query, device and country dimensions. A low click-through rate can reflect position, intent or search appearance, not just a weak title. Do not use a universal three-percent target as proof that a page needs rewriting.

## Illustrative diagnosis

A useful article has many impressions but few clicks. Compare its queries with the article's actual subject and average position. If users seek a current application deadline but the page is a general guide, clarify the title and content instead of promising a date you cannot verify.

## Read indexing reasons literally

URL Inspection and Page indexing help distinguish discovery, crawling, canonical selection and indexing. A sitemap submission is not an indexing guarantee. Investigate the reported reason before changing redirects or canonical tags. Intentionally excluded account or thin-directory pages need not be forced into Search.

## Establish a weekly record

Note material changes and compare similar periods. For Core Web Vitals, Google uses field data and groups URLs; insufficient data can leave a group unreported. Keep manual actions and security issues separate from an AdSense policy review. Fixing Search Console warnings does not itself establish AdSense approval or ranking gains.`,
  ),
  T(
    "Freelance in India: 5 platforms that actually pay in 2026",
    "An honest look at five freelance platforms that pay Indian freelancers on time, plus the platform-agnostic habits that separate top-earners from the rest.",
    "Jobs",
    "2026-03-30",
    `## Compare terms, not promises of income

Upwork, Fiverr, Toptal, Contra and LinkedIn serve different kinds of client discovery and contracting. This is not a tested ranking or a guarantee that any platform pays every freelancer on time. Read the platform's current eligibility, fees, payment protection and withdrawal terms for India.

## Define a deliverable first

Offer a specific result with a scope, revision limit, acceptance criteria and deadline. A small portfolio should show real work or clearly labelled practice examples. Do not invent a client logo or testimonial to appear established.

## Illustrative proposal

A freelancer offers five product descriptions based on the client's supplied specifications, one revision round and a stated delivery date. The agreement identifies who approves the draft and how payment is handled. It does not promise sales or search rankings the freelancer cannot control.

## Protect the payment process

Use the agreed platform or a documented direct-client contract. Check whether milestones must be funded before work starts and what conduct invalidates protection. For international receipts, confirm the provider's India availability, currency charges and bank documentation rather than assuming Wise or Payoneer supports every case.

## Keep business records

Retain invoices, scope approvals, payment references and relevant bank documents. Foreign receipts and GST/export treatment need fact-specific advice; a single annual FIRC rule is not universally applicable. Track unpaid work and acquisition time so the headline project fee does not hide losses. These are working habits, not evidence of particular platform earnings.`,
  ),
  T(
    "Ration card online status and correction: state by state basics",
    "Every state has its own PDS portal. Here's how to find yours, check status, correct member details and download an e-copy.",
    "Government Services",
    "2026-03-26",
    `## Find the state-specific authority

Ration-card administration and corrections depend on the state or union territory. Start with the NFSA portal and the linked state food/civil-supplies service, rather than choosing the first search result. Confirm which authority handles your district and the exact correction.

## Prepare for the requested change

Adding a child, removing a deceased member, changing address and transferring a card are different requests. Use the current state form and evidence list; there is no national Form 3 or Form 4 that applies universally. An uploaded application is not the same as an updated beneficiary record.

## Illustrative member addition

A family checks its state service for adding a newborn, compares the birth record with the existing family details and submits the required documents. They save the reference and later inspect the updated record. They do not assume an e-copy is available in every state or that the entitlement changes immediately.

## Portability is a separate question

One Nation One Ration Card concerns eligible NFSA benefits through the applicable portability system. It is not a universal guarantee for every card or shop transaction. Confirm the current state arrangements and authentication options with the food department or fair-price shop.

## Resolve errors through official channels

Keep receipts, transaction details and complaint references if a benefit is denied or a correction remains pending. Do not pay an unofficial person to guarantee inclusion. The state department controls eligibility and processing; Bharat AI Sathi does not issue cards, decide quotas or confirm a universal completion time.`,
  ),
  T(
    "The 12 shortcuts every knowledge worker in India should know",
    "A short, memorable list of keyboard shortcuts and small workflow tweaks that add up to hours saved every month.",
    "Productivity",
    "2026-03-22",
    `## Learn shortcuts in the app you actually use

Shortcuts differ by operating system, browser, keyboard layout and app. Use the application's current help or shortcut menu instead of assuming every Command key maps directly to Ctrl. Try one change at a time with a non-important document.

## Twelve useful actions to look up

1. Focus the browser address bar.
2. Reopen a closed tab.
3. Find text on the current page.
4. Switch to the next tab.
5. Move between open windows.
6. Open the app's shortcut help.
7. Undo an edit.
8. Redo an edit.
9. Paste without inherited formatting where supported.
10. Insert a link on selected text.
11. Capture a selected screen region.
12. Search within the app or document.

## Illustrative browser workflow

You close a reference tab while drafting an article. In many desktop browsers Ctrl+Shift+T, or Command+Shift+T on macOS, reopens a recently closed tab. Confirm it in your browser and verify the reopened address before using it as a source. A private browsing window does not make a site anonymous to every party.

## Avoid costly mistakes

Do not test a delete, send or publish shortcut on important material. Keep focus in the intended field; the same keys can mean different actions elsewhere. Text expansion can save repetitive typing, but do not store passwords, OTPs or customer identity details in shared snippets.

## Keep a small reference

Write down five shortcuts that work on your device and practise them during ordinary tasks. Keep the list accessible to colleagues who use another keyboard. This is a convenience guide, not a measured claim of hours saved each month.`,
  ),
  T(
    "How to spot AI-generated misinformation before you share it",
    "A short field guide for anyone in a family WhatsApp group. Practical, non-technical tests to run before you forward that shocking clip.",
    "Cyber Security",
    "2026-03-18",
    `## Verify the claim, not just whether AI made it

A real photograph can carry a false caption; an AI image can illustrate a clearly labelled fictional story. First identify the actual claim, its source, date and location. Do not infer truth from image quality or assume every unfamiliar image is synthetic.

## A practical checking sequence

Find the earliest available source, inspect the full context and look for an authoritative statement relevant to the claim. Reverse-image search can reveal an older use of a frame. If the message concerns a government deadline, check the issuing department directly. Lack of news coverage within 24 hours is not proof of falsehood.

## Illustrative family-group example

A forwarded image says a government application closes tonight. A reader checks the department's notice and finds a different closing date. They share the notice's link and explain the mismatch without reposting private phone numbers or insulting the person who forwarded it.

## Distinguish uncertain from disproved

If the original cannot be found, say the claim is unverified. If an older source proves the caption's date is wrong, explain that specific error. Do not claim a reverse search or detector proves the entire story fabricated when it only establishes reuse.

## Report responsibly

Use the platform's current reporting option and the relevant authority. PIB Fact Check has a specific government-related remit; it is not a universal fact-checker for every private or political claim. Avoid circulating an unverified contact number as a reporting service. Pause before sharing and retain source links so a correction can be checked.`,
  ),
];

import { GUIDE_POSTS_A } from "./blog-guides-a";
import { GUIDE_POSTS_B } from "./blog-guides-b";
import { GUIDE_POSTS_C } from "./blog-guides-c";
import { GUIDE_POSTS_D } from "./blog-guides-d";
import { GUIDE_POSTS_E } from "./blog-guides-e";
import { GUIDE_POSTS_F } from "./blog-guides-f";

const SOURCE_LINKS = {
  ai: { title: "OpenAI: prompt design guidance", url: "https://developers.openai.com/api/docs/guides/prompt-engineering" },
  pan: { title: "Income Tax Department: Instant e-PAN FAQ", url: "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/Instant%20e-PAN-faq" },
  itr: { title: "Income Tax Department: ITR-1 eligibility and year-specific changes", url: "https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/ITR1-FAQ" },
  verify: { title: "Income Tax Department: 30-day verification FAQ", url: "https://www.incometax.gov.in/iec/foportal/itr-v-faqs" },
  gst: { title: "CBIC: interstate service registration exemption", url: "https://cbic-gst.gov.in/hindi/pdf/integrated-tax/10_2017_IT.pdf" },
  gstGuide: { title: "GST Council: registration guide", url: "https://gstcouncil.gov.in/sites/default/files/e-version-gst-flyers/Registration%5Funder%5FGST%5FLaw%5Fnew.pdf" },
  voter: { title: "Election Commission: current Form 8", url: "https://voters.eci.gov.in/formspdf/Form_8_English.pdf" },
  kisan: { title: "PM-KISAN: Know Your Status", url: "https://pmkisan.gov.in/beneficiarystatus_new.aspx" },
  health: { title: "National Health Authority: PM-JAY", url: "https://nha.gov.in/PM-JAY" },
  senior: { title: "NHA: senior-citizen coverage FAQ", url: "https://nha.gov.in/img/resources/English_FAQs_related_to_the_benefits_for_senior_citizens.pdf" },
  passport: { title: "Passport Seva: document advisor", url: "https://portal1.passportindia.gov.in/AppOnlineProject/docAdvisorSecure/attachmentAdvFresh" },
  passportFee: { title: "Passport Seva: fee calculator", url: "https://portal2.passportindia.gov.in/AppOnlineProject/fee/feeInput" },
  savings: { title: "National Savings Institute: Sukanya Samriddhi", url: "https://www.nsiindia.gov.in/InternalPage.aspx?Id_Pk=89" },
  upi: { title: "NPCI: fraud awareness", url: "https://www.npci.org.in/fraud-awareness" },
  cyber: { title: "National Cybercrime Reporting Portal", url: "https://www.cybercrime.gov.in/" },
  digi: { title: "DigiLocker: issuer-provided digital documents", url: "https://www.digilocker.gov.in/" },
  react: { title: "React: Thinking in React", url: "https://react.dev/learn/thinking-in-react" },
  search: { title: "Google: current Search Console reports", url: "https://support.google.com/webmasters/answer/9133276?hl=en" },
  vitals: { title: "Google: Core Web Vitals thresholds", url: "https://web.dev/articles/defining-core-web-vitals-thresholds" },
  services: { title: "National Government Services Portal", url: "https://services.india.gov.in/" },
  nfsa: { title: "National Food Security Portal", url: "https://nfsa.gov.in/" },
};

function reviewCorePost(post: BlogPost): BlogPost {
  let sources = [SOURCE_LINKS.ai];
  const slug = post.slug;
  if (slug.startsWith("pan-card")) sources = [SOURCE_LINKS.pan];
  else if (slug.includes("itr-1")) sources = [SOURCE_LINKS.itr, SOURCE_LINKS.verify];
  else if (slug.includes("gst-for")) sources = [SOURCE_LINKS.gst, SOURCE_LINKS.gstGuide];
  else if (slug.startsWith("voter-id") || slug.includes("elections")) sources = [SOURCE_LINKS.voter];
  else if (slug.startsWith("pm-kisan")) sources = [SOURCE_LINKS.kisan];
  else if (slug.startsWith("ayushman")) sources = [SOURCE_LINKS.health, SOURCE_LINKS.senior];
  else if (slug.startsWith("passport")) sources = [SOURCE_LINKS.passport, SOURCE_LINKS.passportFee];
  else if (slug.startsWith("sukanya")) sources = [SOURCE_LINKS.savings];
  else if (slug.includes("upi")) sources = [SOURCE_LINKS.upi, SOURCE_LINKS.cyber];
  else if (slug.includes("kids-online") || slug.includes("misinformation")) sources = [SOURCE_LINKS.cyber];
  else if (slug.startsWith("digital-india")) sources = [SOURCE_LINKS.digi];
  else if (slug.includes("react-app")) sources = [SOURCE_LINKS.react];
  else if (slug.includes("web-vitals")) sources = [SOURCE_LINKS.vitals];
  else if (slug.includes("search-console")) sources = [SOURCE_LINKS.search];
  else if (slug.startsWith("ration-card")) sources = [SOURCE_LINKS.nfsa];
  else if (slug.includes("government-job") || slug.includes("csc-centre")) sources = [SOURCE_LINKS.services];
  else if (slug.includes("laptop-buying") || slug.includes("12-shortcuts") || slug.startsWith("freelance")) sources = [];
  else if (slug.startsWith("aadhaar")) sources = [{ title: "UIDAI: update fees", url: "https://www.uidai.gov.in/images/Aadhaar_Enrolment__and__Update__-__English.pdf" }];
  const title = slug.startsWith("10-chatgpt-alternatives") ? "How to compare AI assistants for Hindi, study and coding tasks"
    : slug.startsWith("freelance-in") ? "Freelance platforms in India: compare scope, fees and payment terms"
    : slug.startsWith("how-indian-small") ? "How Indian small businesses can test AI on everyday tasks"
    : post.title;
  return { ...post, title, description: post.body.split(/\n\n+/).find((block) => !block.startsWith("## "))?.slice(0, 155) ?? post.description, updated: "2026-12-20", sources, readMinutes: Math.max(2, Math.ceil(post.body.split(/\s+/).length / 200)) };
}

export const BLOG_POSTS: BlogPost[] = [
  ...GUIDE_POSTS_F,
  ...GUIDE_POSTS_E,
  ...GUIDE_POSTS_C,
  ...GUIDE_POSTS_D,
  ...GUIDE_POSTS_A,
  ...GUIDE_POSTS_B,
  ...CORE_POSTS.map(reviewCorePost),
];

export const BLOG_CATEGORIES = Array.from(new Set(BLOG_POSTS.map((p) => p.category)));

export function getPostBySlug(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}

// Thin posts stay readable for visitors but are kept out of search indexes
// and the sitemap until their body is expanded, so short pages do not drag
// down the site's content quality in AdSense/Search reviews. The post route
// (robots meta) and the sitemap share this threshold so they cannot drift.
export const BLOG_INDEX_MIN_WORDS = 400;

export function blogBodyWordCount(body: string): number {
  const trimmed = body.trim();
  return trimmed ? trimmed.split(/\s+/).length : 0;
}

export function isIndexableBlogPost(post: Pick<BlogPost, "body">): boolean {
  return blogBodyWordCount(post.body) >= BLOG_INDEX_MIN_WORDS;
}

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

// `slug` override: published slugs must not change when a title is
// translated or edited, so every post passes its published slug explicitly.
const T = (title: string, description: string, category: BlogPost["category"], date: string, body: string, slug?: string): BlogPost => ({
  slug: slug ?? title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, ""),
  title,
  description,
  category,
  author: "Bharat AI Sathi Editorial",
  date,
  readMinutes: 6,
  body: body.trim(),
});

const CORE_POSTS: BlogPost[] = [
  T(
    "Aadhaar update online: the complete 2026 walkthrough",
    "Understand the myAadhaar address-update flow, how centre-based updates differ, current sourced fees, document preparation and common rejection reasons.",
    "Government Services",
    "2026-07-12",
    `Aadhaar remains the single most-used identity document in India. This guide walks through the online update flow end to end.

## Before you start

Keep a soft copy of a valid proof of identity and proof of address in PDF or JPEG (under 2 MB). The mobile number linked to your Aadhaar must be active, because the OTP is sent there.

## Online update flow

1. Visit the official myAadhaar portal at uidai.gov.in.
2. Log in with your Aadhaar number and OTP.
3. Choose the address update service. Do not assume name, date of birth, mobile number or biometrics can be changed through this web flow; check UIDAI's current options or visit an authorised centre.
4. Upload the supporting document. The file name should be simple, with no special characters.
5. A separate demographic update costs ₹75 under UIDAI's current fee sheet. Note the acknowledgement or reference number provided by the portal. Do not confuse an address change with the document-update service, which is free online until 14 June 2027.

## Common rejection reasons

Illegible scans, mismatched name spellings across the identity and address proofs, and expired documents are the usual causes. Fix these before re-submitting so that you do not pay another fee for the same problem.

## Offline fallback

If the online flow rejects your document twice, book a slot at your nearest Aadhaar Seva Kendra and take the original documents with you.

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

Bharat AI Sathi is not affiliated with UIDAI. Always cross-check the latest fee and document list on uidai.gov.in. Correction checked on 20 December 2026 against UIDAI's Aadhaar Enrolment and Update fee sheet. Standard biometric updates cost ₹125; age-based mandatory update exemptions apply.

## Final check before you apply

Before starting an Aadhaar update, decide what you actually want to change. Changing an address, updating documents and changing a mobile number are three different tasks, and their processes can differ. Choosing the wrong service can cost you the fee and still leave the work undone. Read the service name carefully on the portal, and check whether that service is available online or requires a visit to a centre.

When you upload a document, the whole page should be visible. The name, address, date and seal should not be cut off. If you photograph it with a phone, use enough light, avoid shadows, and keep the file size within the portal's limit. If the spelling of your name in the document differs from your Aadhaar, first understand which document the correction will be based on. Editing a document to make it match is wrong and can get the application rejected.

## Keep the receipt and track the status

Keep the acknowledgement and reference number you receive after applying in a safe place. When checking the status, use the same number shown on the receipt. If the application is rejected, do not send the same document again without reading the reason. The cause is often an unclear scan, the wrong document, or information that does not match. Fix the cause first, then apply again.

Do not accept an offer from anyone who asks for your OTP, a copy of your Aadhaar or a payment screenshot in exchange for getting the work done instantly. Open the official portal by typing its address yourself. Fees and document lists can change over time, so always check UIDAI's official information before making a final decision. Bharat AI Sathi is not affiliated with UIDAI.`,
    "aadhaar-update-online-the-complete-2026-walkthrough",
  ),
  T(
    "Hindi prompts vs English prompts: which gets better AI answers?",
    "A practical way to choose the language of your AI prompts, with illustrative examples and a comparison checklist — not a claimed research study.",
    "Artificial Intelligence",
    "2026-07-08",
    `The right prompt language depends on the task, the model and the person who will read the answer. There is no universal winner. This guide contains illustrative prompts you can try; it does not report a controlled benchmark or a 500-question study.

## Start with the language your reader uses

If you are drafting a message for a Hindi-speaking customer, ask for Hindi output explicitly. If your colleague works in English, request English. You can describe the problem in a mix of Hindi and English and still ask for a formal Hindi answer. The input language and the output language do not have to match.

For example, you could describe the situation in Roman Hindi and ask the AI to write a polite 40-word message in simple Hindi cancelling tomorrow's appointment, leaving a placeholder for the new date and making no refund promise. This is an invented practice scenario, not a real customer case. It gives the task, the audience, the length and an important boundary.

## Keep the information equal when comparing

To compare languages fairly, keep the facts and instructions the same. Ask both versions to write the same number of sentences, use the same tone and avoid the same unsupported promises. Comparing a detailed English request with a vague Hindi sentence tests the amount of context, not just the language.

An English version of the example is: "Write a polite 40-word message in Hindi cancelling tomorrow's appointment. Leave a placeholder for the new date. Do not promise a refund." Run one version at a time and compare the results yourself.

## Technical tasks need exact identifiers

For code, paste the exact error message and the relevant function. Do not translate a variable name, package name or command that the program expects literally. You can ask for the explanation in Hindi while leaving those identifiers in English. Remove passwords, API keys and private customer information before pasting an example.

## Use a small review checklist

1. Are all dates, amounts and names copied correctly?
2. Does the response answer the question instead of adding unrelated advice?
3. Would the intended reader naturally use these words?
4. Has the model added a promise, qualification or fact you never supplied?
5. Does the output meet the requested length and format?

For translation, read numbers and deadlines separately from the rest of the sentence. A fluent answer can still contain a factual error. For government, medical, legal or financial decisions, check the relevant primary source rather than treating an AI answer in either language as authority.

## Improve one thing at a time

If a Hindi reply feels too formal, ask for everyday words without changing the facts. If a mixed-language answer contains too much English, specify which terms should remain untranslated. If an English answer is lengthy, ask for three bullet points. Keep a prompt only after you have reviewed its output on your actual task.

Correction on 20 December 2026: the unsupported claim of an in-house 500-prompt study and comparative model results has been removed. These examples are guidance, not measured research.

## A practical framework for writing prompts

A good prompt is not created merely by changing the language; the task, the reader, the limits and the way you will check the answer should all be clear. First say in one sentence who the answer is for — for example, a student, a shopkeeper, a teacher or a job seeker. Then say how long the answer should be, what tone it should use, and which information must be included. If you do not have a particular fact, state clearly that the AI should not invent it and should leave a blank space instead. That one small condition prevents many mistakes right at the start.

For example, do not simply write "write an application letter". A better prompt asks for a polite application in Hindi to the school principal for two days of leave, with blank spaces for the date and reason, no invented reason, and space at the end for the name and class. Such a prompt works just as well in English, because its strength lies more in clear instructions than in the language.

## When English is more useful

For code, mathematical symbols, software menus and technical terms, English is often easier, because the original words are the ones shown on screen. For such work you can ask the question in Hindi and still say that technical terms should stay in English while the explanation is given in simple Hindi. That way you understand the answer, and mistakes caused by changed terminology are reduced.

In contrast, for customer messages, family letters, local announcements and summaries of Hindi text, a Hindi prompt helps produce a natural tone. A mixed language is also fine, provided the language, script and tone of the final answer are decided in advance.

## How to run your own comparison

Have the same task done with both a Hindi and an English prompt, but keep the facts, length and conditions exactly the same. Then check five things: whether the facts are correct, whether the instructions were fully followed, whether the language is simple for the reader, whether any unnecessary promise crept in, and how much time corrections took. The version that needs fewer corrections is the better one for that task of yours.

Finally, remember that changing the language does not make wrong information right. Always check answers about government rules, medicine, law and money against an official source. Treat a prompt as an assistant, not as proof.`,
    "hindi-prompts-vs-english-prompts-which-gets-better-ai-answers",
  ),
  T(
    "How to compare AI assistants for Hindi, study and coding tasks",
    "Choose an AI tool by testing it on your real work, not by rankings — a practical method for fair comparison across Hindi replies, study help, summaries and coding.",
    "Artificial Intelligence",
    "2026-06-28",
    `A new AI tool arrives every month, and every list names a different winner. The problem is that the person making the ranking may have very different work from yours. One person needs to write customer replies in Hindi, another needs exam notes, and a third needs to fix a bug in code. So the right question is not which AI is the best overall; it is which tool gives the most reliable answers for your work. This guide contains no invented ranking. It gives you a method to compare two or three tools fairly yourself.

## First decide your real task

Before you start comparing, write in one line what you want the tool to do. For example: write customer messages in Hindi, summarise a long document, explain a topic in simple language, or find the error in a small piece of code. Without a defined task, comparison is pointless, because a tool that is good at writing stories may be weak at arithmetic or facts. Also decide which language the answer should be in and who will read it.

## Give every tool the same task

The first rule of a fair comparison is to give every tool exactly the same task and exactly the same information. To test Hindi replies, give each tool the same short brief, state a word limit, and say clearly that it must not invent a price or a date. To test summarising, give the same public paragraph and ask for three key facts and one unanswered question listed separately. To test coding, give a small example and run the suggested solution yourself. If you give one tool detailed information and the other half a question, you are testing the amount of information, not the language or the tool.

## Check the answer on four points

The first point is factual accuracy: are the dates, amounts and names written correctly? The second is how natural the language feels: does the Hindi read naturally, or does it sound like a translation? The third is missing information: did everything you asked for actually appear? The fourth is correction time: how much effort did it take to make the answer usable? If an answer invents a deadline or a promise, mark it as a failure on accuracy no matter how beautiful the language is. Write these four points in a simple table so the decision comes from notes, not from feelings.

## A small example

Suppose a student needs to write a message saying tomorrow's class is cancelled. The student asks every tool for a polite 40-word message in simple Hindi, with a blank space for the new date and no promise of a fee refund. This is an invented exercise, not a real customer case. Now comparison is easy: which tool respected the word limit, which added a promise that was never asked for, and whose Hindi is the most natural? In the same way, a shopkeeper can test a product description, and a job seeker can test a covering letter. Keep the task small, but keep it real.

## Check free limits and pricing

A tool's free limit, plan price and terms can change over time, so read the current information on that service's official page before paying. Also check whether you can take your own work out of the tool, how easy it is to cancel the plan, and how much daily use the free version allows. Do not decide on price alone; a cheap tool that needs corrections in every answer eats your time, and time is also a price.

## Keep your data safe

Do not put identity documents, confidential study material or customer records into a tool just to test it. Use only public or invented information for practice. Passwords, OTPs and bank details should never be written in any AI chat. If an answer relates to law, medicine, tax or a government scheme, do not treat it as final truth; check it against the relevant official source. An AI answer can be a draft, not proof.

## Keep the method that worked

Save the prompt and sample answer that worked for you, along with the date. After some time, give the same task again and see whether the quality is the same or has changed. Tools keep changing, so today's decision is not forever. In the end, choose the tool that needs the fewest corrections in your work, does not invent facts, and writes naturally in your language. That comparison is more trustworthy than any ready-made ranking, because it is based on your own work.

## How to run a real seven-day test

Do not decide from one impressive response on a single day. Use the two or three assistants you have shortlisted in turn for your normal work over a full week, and each time note the task, the time taken, the amount of correction needed and the type of mistake. Keep the results for different categories — Hindi messages, study notes, document summaries and code — separate, because success in one area does not prove reliability in another. Never put private documents, passwords, OTPs, bank details or a customer's identity into the test; public or invented examples are enough.

When comparing cost, do not look only at the monthly fee. Also note the free limit, the quality of Hindi, file-reading facilities, answer speed, export options and the availability of support. If a tool claims a source, open the link and check whether it really supports that statement. On AI risk and reliability, NIST's AI Risk Management Framework (https://www.nist.gov/itl/ai-risk-management-framework) and the Government of India's MeitY page (https://www.meity.gov.in/) provide useful background. In the end, choose the assistant whose mistakes you can catch easily and which takes the least time to correct; the longest or most confident answer is not always the most correct one.`,
    "10-chatgpt-alternatives-built-or-priced-for-india-2026-edition",
  ),
  T(
    "How salaried employees can file ITR-1 online: from Form 16 to verification",
    "Step-by-step guidance on filing ITR-1 on the Income Tax portal — eligibility checks, reconciling Form 16, AIS and 26AS, verification after submission and common mistakes.",
    "Finance",
    "2026-06-24",
    `Many salaried people can file their own income tax return, but ITR-1 is not right for every salaried employee. Choosing the correct form, reconciling your records and completing verification after submission are the three things that matter most. This guide explains the general process based on information available on the Income Tax Department's official portal, incometax.gov.in; it is not personal tax advice. If your income situation is different, take advice from a qualified tax professional.

## First check the assessment year and eligibility

Before choosing a form, check which assessment year's return you are filing, because the rules change from year to year. According to the Income Tax Department's ITR-1 FAQ for AY 2026–27, certain changes apply, including income from up to two house properties, and some situations are excluded — such as income from business, certain types of capital gains, foreign assets, and total income above ₹50 lakh. An old booklet or an old video may describe another year's rules, so always read the official FAQ for the same year whose return you are filing. If your situation falls in the exceptions, do not force yourself into the wrong form.

## Gather the documents you need

Before you start, keep Form 16, your bank interest statement, AIS and Form 26AS in one place. Form 16 contains the salary and deduction information provided by your employer. AIS shows various transactions and income linked to your name, and Form 26AS contains the record of tax deducted. Keeping all of these together lets you explain the source of every amount and reduces the chance of income being left out.

## Do not blindly trust pre-filled information

Much of the information on the portal may come pre-filled, but a pre-filled amount is not proof that all your income has been included. Reconcile salary, tax deducted and interest against your own records. If an amount in AIS looks different from your records, do not ignore it; understand the reason and, if needed, use the portal's feedback process. The right time to fix a mistake is before submission, not after.

## A small reconciliation example

Suppose an employee's bank statement shows savings account interest of ₹4,000, but that amount is missing from the draft return. The correct step is to check the relevant income schedule and the rules of the tax regime chosen, and enter that interest in the right place. Hiding the interest, or assuming a deduction will apply automatically, are both wrong. This is only an example of record reconciliation; which deduction applies in your situation depends on your facts and that year's rules.

## Final check before submitting

Check once more that the correct assessment year and the applicable tax regime are selected. Read the tax computation carefully — total income, deductions, and the tax payable or refundable. For a refund, the bank account may need to be pre-validated, so keep the account details correct. Match details such as name, PAN and address against your documents. Reading the amounts before moving ahead on every page may feel slow, but that habit protects you from later notices and correction trouble.

## Submission is not the last step: verify

After submitting the return, completing verification is essential. According to the Income Tax Department's ITR-V FAQ, the verification time limit is 30 days; late verification can change the filing date and can have consequences. So keep the acknowledgement safe, verify within the time limit, and finally check the status on the portal to make sure the return shows as verified. Do not consider the work done just because you saw the submission screen.

## Common mistakes and precautions

The most common mistakes are choosing the wrong assessment year, leaving out small income such as interest, not reconciling with AIS, entering wrong bank details, and forgetting verification. Do not get your return filed by giving your password or OTP to an unknown person, and do not trust promises of a faster refund. If your income includes business, capital gains or foreign assets, or if any amount does not make sense, taking help from a qualified tax professional is the sensible thing to do. With the right form, correct reconciliation and timely verification, most salaried employees can file their return calmly and correctly.

## Final reconciliation before submitting

Before submitting the return, reconcile the salary, interest, deductions and TDS recorded in Form 16, the Annual Information Statement, the Taxpayer Information Summary and Form 26AS against each other. If any amount differs, do not simply pick the more favourable figure and move on; first understand the correction position with your employer or bank, and keep supporting documents with you. When comparing the old and new tax regimes, do not look only at the tax payable; also check whether you have proof for the deductions you are claiming.

Check before the refund stage whether the bank account is pre-validated, whether the IFSC is correct, and whether the name matches the PAN. After submitting, keep the acknowledgement safe and complete verification within the prescribed time limit, otherwise the return process can remain incomplete. Always check the year-specific rules in the Income Tax Department's ITR-1 help (https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/ITR1-FAQ) and verification guidance (https://www.incometax.gov.in/iec/foportal/itr-v-faqs). If there are capital gains, foreign income, business income or complex deductions, do not force ITR-1; use the correct form and, where needed, the help of a qualified tax adviser.`,
    "how-to-file-itr-1-online-without-a-ca-salaried-employees",
  ),
  T(
    "Your first React app for beginners: components, props and state in plain language",
    "Start React without an expensive course — understand components, props and state through small exercises, and build and test your first small app yourself.",
    "Education",
    "2026-06-16",
    `The biggest mistake when starting to learn React is picking up a ready-made template with so many things already wired in that nothing makes sense. The right start is small: one page, one button, one changing number. React's own learning guide also begins with components, props and state. This article follows the same order in plain language, so that you do not just build your first app but can also explain it.

## Understand the interface before the tools

Before you start, decide what will appear on screen and what the user will do. Read the current installation instructions for your chosen development tool on its official page, because commands and supported versions change over time. If a command from an old video does not work today, do not panic; read the error message and compare it with the current instructions. Extra libraries come later; first, the fundamentals.

## Build a counter: your first meeting with state

The first exercise is a counter. First show only a heading and a button. Then add state for the count, and change that state when the button is pressed. The number shown on screen should come from state, not from an element you changed by hand. That is the core idea of React: the data changes, and the screen updates itself to match. Once that is clear, put the counter in its own small component and send its heading in as a prop. A prop is information given from outside, which the component only reads.

## Second exercise: a small shopping list

Now make a list of three fixed products. Show each product with a stable identity so React can tell every row apart. Then add a search box that filters the list as you type. Following React's Thinking in React method, keep the part that shows the list and the search part separate, and decide which information is state and which can be calculated from it. The filtered list does not need to be stored separately; it can be built each time from the search term and the original list. Understanding that difference saves you from many mistakes later.

## Check your understanding

Reload the page and see: if the information lives only in memory, the list returns to its starting state by itself, unless you deliberately store it somewhere. Test three situations — an empty search, no results found, and pressing the button repeatedly. If something breaks, read the error message in the browser console and fix one error at a time. The habit of reading the message in full is what separates a beginner from an experienced developer.

## Mind security and limits

Never write private keys or passwords in client-side code, because anyone can view code that goes to the browser. Also remember that a first small app is a learning exercise, not a finished commercial product. Before making it public, separate checks for security, accessibility and data handling are needed. Knowing your limits is not a weakness; it protects you from making wrong promises.

## What to learn next

Once the counter and the list make sense, the next step is handling forms, then fetching information from a server, then moving between pages. Build one small exercise at each step and try to explain it in your own words. If you can say where the state is, where the prop came from and why the screen changed, you are heading in the right direction. A good result in the first week is not a big app; it is a small interface that you understand, can test, and whose bugs you can find yourself. That foundation makes every bigger task later easier.

## How to choose a small practice project

Do not make the first project too big. For example, build an expense list where you can add a name and an amount, see the total, and delete a wrong entry. In that one project you will learn four basics: making components, showing a list, handling button clicks and changing state. React's official guide at https://react.dev/learn/thinking-in-react explains the same method: first divide the screen into small parts, then decide which information will live in state.

Give each part its own name, such as the form that adds an expense, the list of expenses, and the part that shows the total. If any part grows too long, split it into smaller components again. While writing code, make one change at a time and look at the result in the browser, so that if something breaks you immediately know which change caused it.

## Common beginner mistakes

The most common mistake is changing state directly. When adding a new expense to a list, create a new list and put that in state instead of modifying the old one. The second mistake is not giving every item in a list a stable identity, which can make the wrong row change when you delete or edit. The third mistake is keeping every piece of information in state; a value that can be derived from other information, such as a total, does not need to be stored separately.

Read error messages carefully; they often give the file name and line number. If you do not understand, search for the same topic in the official documentation at https://react.dev/learn. A little practice every day, finishing small projects, and re-reading your own code — that is the most reliable way to move beyond the beginner stage.`,
    "your-first-react-app-in-2026-a-plain-english-guide-for-absolute-beginners",
  ),
  T(
    "How to find genuine government job notices: avoiding spam and fake alerts",
    "Identify real vacancies from the official notice of the commission or recruiting body — a method for checking eligibility, last dates and corrigenda, with protection from fake alerts.",
    "Jobs",
    "2026-06-08",
    `Dozens of messages reach the phone of someone preparing for a government job every day — one says the last date is today, another promises a job without an examination. Applying on the strength of such messages can waste both time and money. The genuine notice is always on the official website of the recruiting body or commission. This guide explains the right way to find and check a notice and to keep a record of your application. It is not a list of current vacancies; it is a method for testing every notice.

## Start with the recruiting body's notice

Start not from a forwarded picture or message, but from the official website of the relevant commission or recruitment organisation. Read the full notice, its corrigenda and the application instructions together. Search results and job-aggregator websites can help you reach a notice, but they do not decide eligibility or the last date. If the date in a message differs from the date in the official notice, the official notice is the one to trust.

## Make your own application record

Keep a clean record for every recruitment: the recruitment number, the post name, the date by which qualifications must be held, the date on which age is calculated, the fee, the application opening and closing times, and the official application address. Also note category-wise conditions and certificate dates. A headline saying graduates can apply can hide conditions about subject, experience or citizenship. Keeping a record lets you see the status of every recruitment without confusion.

## An example of checking

Suppose a message says applications for an assistant post close next week. Before paying the fee, the candidate searches for the notice on the recruiting body's website and finds that a corrigendum has extended the date, but a document condition has changed. The candidate saves both files and applies only through the address given by the organisation. This is an invented example, but the same habit protects you in a real situation from the wrong document or the wrong website.

## Avoid the common traps

Do not pay money to view a public notice, and do not trust promises of selection without an examination or without the stated process. Never give your OTP to a group administrator; the OTP is only for you. While filling in an application, check whether it has merely been saved or has actually been finally submitted — the two are different. Keep the fee receipt and the final acknowledgement safe, because they are needed at every later stage of checking.

## Keep documents ready in advance

Time is wasted hunting for documents on the last day. Keep your photograph, signature and certificates ready beforehand in the correct size, and match each document's details against the notice's conditions. Information such as the spelling of your name, date of birth and category should be identical across documents; if there is a difference, understand how to resolve it before applying. A candidate with documents ready makes fewer mistakes under last-date pressure.

## Build a routine that lasts

Check a few chosen official sources twice a week and maintain your own list of last dates. Re-read the notice before every major step: before paying the fee, before the examination, and before document verification. Do not assume some third-party alert will definitely inform you of a cancellation or a change. Finding job notices is also part of preparation; a candidate who builds the habit of checking official sources avoids fake messages and does not miss real opportunities either. Patience, records and the official notice — these three things are the foundation of this work.

## Final checklist before applying

Before filling in the form, write down in one place the advertisement number, the department's full name, the number of posts, the educational qualification, the date for calculating the age limit, and the last date to apply. An old recruitment's picture often circulates on social media with a new date, so treat only the advertisement open on the department's official website as final truth. The National Government Services Portal at https://services.india.gov.in/ makes it easier to reach the correct department website.

While paying the fee, look carefully at the website address. A government portal address usually ends in gov.in or nic.in. After payment, keep the receipt, registration number and a copy of the filled form safe with you. If the payment is deducted but the status does not show success, do not pay again immediately; first log in and check the payment status and reconcile it with your bank statement.

## Caution at examination and result time

Take the admit card, examination date and result information only from the official website as well. If someone asks for money on the phone in exchange for confirming a job, providing the question paper or getting a name added to a list, that is a clear sign of fraud. Keep a screenshot of such a message and file a complaint on the National Cybercrime Reporting Portal at https://www.cybercrime.gov.in/.

Keep a clean copy of your documents ready in advance: identity card, educational certificates, caste or residence certificate if asked for, and a recent photograph. The document list can differ in every recruitment, so do not depend on an old list. Applying well before time protects you from last-day problems such as a slow website or a stuck payment.`,
    "government-job-alerts-without-the-spam-how-to-actually-find-real-openings",
  ),
  T(
    "How to check PM-KISAN status and understand why an instalment is held up",
    "How to check status on the official PM-KISAN portal, tell apart blockers such as e-KYC, land records and bank details, and get corrections made at the right place.",
    "Government Services",
    "2026-05-30",
    `When an instalment does not reach the account, the first thing to know is where the blockage is. Entering an OTP again and again or filing a fresh application without knowing the reason does not solve the problem; it can add to the confusion. PM-KISAN status can be checked through the Know Your Status service on the official portal, pmkisan.gov.in. This guide explains how to read the status, how to separate the different causes, and how to reach the right place for a correction. Bharat AI Sathi does not release payments and cannot change beneficiary records; this is an information guide only.

## Start with Know Your Status

Use the Know Your Status service on the official PM-KISAN portal and the help for finding your registration number. Follow whichever identity and verification steps the screen currently shows; methods described in old guides for searching by bank account or Aadhaar may not match today's screen. Keep your registration number private and use it only in front of an authorised service. Do not ask an unknown person to check your status by giving them an OTP or bank details.

## Look at the causes separately

A missing instalment does not by itself tell you the reason. Read the signals shown in the status relating to e-KYC, beneficiary verification, land records and payment carefully. Match the bank details against your own records. Do not guess your eligibility merely from having registered, or from a neighbour receiving money; every farmer's record is checked separately. Identifying the correct reason is half the solution, because each blockage is corrected at a different place.

## A problem-solving example

Suppose a farmer's status shows e-KYC complete, but land record verification is pending. In that situation, repeating OTP verification is unlikely to solve a land record problem. The right step is to contact the relevant local agriculture or revenue office with the registration number and a clear description of the status, and to keep the acknowledgement safe. This is an invented example, but the principle is real: the correction happens in the same record where the blockage is.

## Get the correction made in the right record

If there is a difference in the name or bank details, get it corrected only through the department's authorised process. If a transaction shows as paid but the amount is not visible in the bank, take the reference number and get it checked by both the bank and the department; creating a duplicate new application is not the solution. Note down the complaint number and date of every contact, so that you do not have to explain everything again when you follow up and your case moves forward easily.

## Understand the scheme's limits

Under PM-KISAN, eligible farmer families receive annual assistance of ₹6,000 according to the scheme's conditions. Registration is not a guarantee of eligibility, nor a promise of the next instalment's date. For instalment announcements, exceptions and complaint contacts, look only at current official notices. Do not give anyone money on the strength of dates circulating on social media; checking status and getting corrections done happen only through official channels.

## A checking sequence

When checking status, follow this order: first view the status on the official portal, then note the exact reason for the blockage, then match the name and bank details against your documents, and finally contact the office or process where that record is corrected. Keep proof of every step. A farmer who identifies the reason calmly avoids both unnecessary running around and fake agents, and the case moves in the right direction.

One more precaution: do not enter your registration number, Aadhaar details or bank information on an unfamiliar website to check status. Open the official portal by typing its address yourself, and do not blindly follow a link that arrives in a message. If someone asks for a fee in exchange for getting the instalment released quickly, that is a warning sign, because correction and payment work happen only through the department's process. Before sending copies of your documents to anyone, always ask who that person is and why they need the documents.

## What to note while checking status

While viewing the status on the portal, do not only look at whether the instalment arrived; also note which checks are complete and where a blockage is showing. The status relating to land records, bank account, Aadhaar-linked information and e-KYC can each be different. Write down the message shown on screen word for word, so that when you ask for help you can describe the correct problem.

If information looks wrong, first decide at what level the correction will happen. Some corrections begin from the portal, while others may require going to the local agriculture department or the relevant office. Applying again and again without understanding the reason increases confusion. Keep copies of your documents and old receipts safe, but do not send them to an unknown person.

Learn instalment dates and eligibility rules only from official announcements. Do not treat a date circulating on social media as final truth. Open the PM-KISAN portal by typing its address yourself, and beware of promises to get an instalment released in exchange for a fee.`,
    "pm-kisan-status-check-and-rejection-reasons-explained",
  ),
  T(
    "How students can choose a laptop up to ₹60,000: the complete pre-purchase check",
    "A method for choosing the right laptop within budget — course requirements, exact model specifications, upgrade possibilities, warranty and checks before buying.",
    "Technology",
    "2026-05-18",
    `A budget of ₹60,000 is a spending limit, not a guaranteed market price for any model. Prices keep changing, so this guide contains no ready-made ranking and no live prices. It gives a method by which a student can choose the right laptop for the needs of the course and not regret it after buying. The right laptop is the one that runs your daily work without stalling, not the one with the biggest number in its advertisement.

## First decide what your course needs

Confirm first which software is used in your college or course. A course based on spreadsheets and documents, a video-editing course and an engineering course can have very different processor, graphics and memory needs. Write down the minimum requirement stated by the teacher or institution. If the work is only study, online classes and documents, a good screen, a comfortable keyboard and a reliable warranty will serve you better than spending money on heavy specifications.

## Compare the exact model

Do not look only at the series name; read the specifications of the exact model number. Note the processor model, installed and maximum memory, whether storage can be expanded, screen resolution, ports, battery warranty and service availability. Similar names can hide a different screen or memory that cannot be expanded. Read the manufacturer's official specifications and warranty terms for that same model number; do not rely only on what the shopkeeper says.

## A comparison example

Suppose laptop A has 16 GB of memory but no way to expand it, and laptop B has 8 GB of memory but can be expanded through an empty slot. A student who plans to run heavy software later should decide after counting B's upgrade cost and its effect on the warranty. The memory number on the sticker alone does not make a winner. This is an invented example; the real decision puts your work, total cost and service facilities side by side.

## Test what you will actually use

Try the keyboard and trackpad, check the screen's readability, and make sure whether the charger and necessary adapters are included. For design work, compare the screen's documented colour coverage. If you will carry it every day, look at the total weight including the charger, not just the laptop's weight. Battery claims are not a measure of your real use; assume the battery drains faster under heavy work.

## Checks before payment

Check the seller's identity, return policy, bill, warranty against the serial number, and the local repair process. Do not assume every authorised model comes with next-business-day service. Keep a picture of the offer and the itemised bill. If you are buying online, keeping proof of opening the box and matching the serial number is wise. A cheap offer that is weak on warranty or returns can turn out expensive in the end.

## Divide the budget sensibly

Instead of spending the whole amount only on the laptop, keep room for necessary accessories, such as a bag or mouse, if you truly need them. But do not compromise on the core needs — enough memory, storage and warranty — for the sake of accessories. In the end, choose the model that runs your course work today and remains usable two or three years later. Checking these four things — need, exact model, upgrade path and warranty — is the best use of a ₹60,000 budget.

In the first week after buying, run the laptop on your real work: open an online class, documents, several browser tabs and the course software together. Check the screen, keyboard, charging and sound, and if any shortcoming appears, contact the seller immediately within the return or service terms. Keep copies of the bill, warranty card and serial number in a separate place. That small check protects you from bigger trouble later and also ensures that what you bought is what you received.

## The first-week check after buying

After bringing the laptop home, test it on your real work in the first week. Run an online class, documents, several browser tabs and the necessary software together and see how speed, heat and battery behave. Check in the early days itself whether any warning appears when the charger is connected or removed, whether Wi-Fi keeps dropping, and whether the camera and microphone are sufficient for class.

Keep the warranty terms with the bill, and understand that the warranty on battery, charger and screen can differ. If the shopkeeper promised an additional service, ask for its written details. Relying only on a verbal promise creates disputes later.

Finally, the most expensive model is not always the right one. For a student, reliable service, enough memory, fast storage and a comfortable keyboard are often more valuable than showy features. A decision matched against your list of requirements protects both the budget and your studies.`,
    "the-2026-laptop-buying-guide-for-indian-students-under-60-000",
  ),
  T(
    "Deepfakes and elections: how voters can check a viral video",
    "A calm way to check viral videos, audio and images during an election — finding the original source, matching against official information and reporting at the right place.",
    "Cyber Security",
    "2026-05-14",
    `Not every political video that arrives on your phone during an election is true. One video may be genuine, one may be cut, one may have altered audio, one may be taken out of context, and one may be AI-generated. Forwarding in haste spreads wrong information and can sometimes land you in trouble as well. This guide does not support any party and does not claim to catch deepfakes automatically. It gives the calm method by which a voter can check a viral claim personally.

## Treat appearance as a signal, not proof

Strange hands, inconsistent lip movement or a break in the voice can be a reason to check, but their absence is not proof that a video is genuine. Ordinary editing and compression can also distort an image. So do not decide by looking alone. The real check is where the video came from, when it is from, and whether the claim made in it matches official information.

## Find the origin of the claim

First try to find the oldest available upload and watch the full recording. Search for a specific sentence spoken in the video and match it against the speaker's official account or information released by the event organiser. Compare the stated day and place with the original recording. A news channel logo on a clip is not proof of its source; a logo can be added easily. A short cut-out portion often changes the meaning of the whole statement.

## An example of an election clip

Suppose a twelve-second message claims that a candidate has announced a new voting rule. Before forwarding it, the voter searches for the longer recording of the event and checks the Election Commission's actual notice, because voting rules are decided by official notification, not by a viral clip. If the claim is not in the original or conflicts with the notice, the voter shares the official correction, not the viral clip. This is an invented example, but the same sequence applies to every election claim.

## Use tools with caution

Reverse image search can help find older frames, but it is not a certificate of authenticity. Tools that claim to catch deepfakes automatically can give differing results, so do not take a final decision from their single answer. When reporting, keep the source address, date and a description of the claim. Do not put private contact details in a public allegation, and do not declare a person guilty before the check is complete.

## Report at the right place

Use the platform's report option, and for wrong information connected with the election process, look at the relevant election authority's official channels, such as the information given on the Election Commission's website, voters.eci.gov.in. Do not assume every political claim falls within PIB Fact Check's scope; its scope is mainly connected with government information. If the matter is still not clear after checking, call it uncertain and do not forward it. Not forwarding is also a responsible decision.

## How to talk in family and groups

Instead of insulting the person who sent a wrong video, send the link to the official notice and explain the difference calmly. Many people forward things unknowingly. You can also explain how you checked, so that next time that person can check personally. A voter's greatest strength in an election is judgement: pause, find the origin, match against official information, and only then share. That habit protects against both deepfakes and incomplete clips.

Finally, remember one simple rule: check first the very message that forces you to forward it immediately in anger, fear or excitement. Stirring emotion is the easiest way to spread wrong information. Pausing for two minutes to find the original source is not difficult, and those two minutes can stop a false claim from reaching hundreds of people. Whether it is polling day or campaign time, correct information is a voter's strongest right.

## A simple checking sequence

Instead of forming an opinion immediately on seeing a viral video, first ask where it was first published. Find the original account, the date and the full context. If the video is a cut-out portion of an old speech, the surrounding words can change the meaning. Search for the same statement on the official account of the Election Commission or the relevant candidate. If no confirmation is found there, treat the video as unverified and do not forward it.

Facial movement, voice matching and background inconsistency can be signals, but do not take a final decision from these alone. A good-quality fake video can be hard to catch by eye, and a poor-quality genuine video can also look suspicious. That is why checking the source matters more than technical signals.

While correcting something in a family group, do not insult the sender. Say in calm language that this information was not found on an official source, or that the original video is old, and share the link to the correct information. That stops the misinformation and keeps the relationship intact as well.`,
    "deepfakes-and-elections-what-indian-voters-should-watch-for",
  ),
  T(
    "How to write a resume that does not get stuck in ATS filters: a practical guide for Indian job seekers",
    "With clear headings, the right order and truthful experience, build a resume that software can read and a recruiter can also understand easily.",
    "Jobs",
    "2026-05-10",
    `While applying for a job, many people worry that their resume will get stuck in software before it reaches a person. An ATS, or Applicant Tracking System, is the software many companies use to collect, sort and search applications. The first thing to understand is that every company's ATS is not the same. There is no single template that guarantees passing everywhere or getting an interview. So the goal should be a resume that is right for two readers: first, the software that extracts the text and places it in separate fields; second, the person who finally reads your resume and decides.

## Keep a clear structure

Use clear headings in the resume, such as work experience, education, skills and projects. The text should be selectable and copyable; text kept only as an image can be hard for software to read. Keep the reading order straight, so that reading from top to bottom gives the information in the same order you wrote it. Too many decorative tables, strange columns or a different design in every line can disturb the text-extraction process. That does not mean the resume must be ugly; a simple, clean design can also look professional.

Do not guess about the file format either. Some employers ask for a PDF, some have you fill in details directly on a portal, and some prefer another format. Send the format asked for in the instructions for the job you are applying to. If the portal extracts information from your file and fills its own fields, check every field yourself before submitting. If the name, phone number, dates or job titles have landed in the wrong field, correct them before moving ahead.

## Match the truth to the job description

Read the job description carefully before preparing the resume. From the skills asked for in it, choose those you genuinely have and can prove in an interview. If the company uses the same words that correctly describe your work, write those words naturally alongside your experience. But do not paste a big heap of words just to appear higher in search, and never write certificates or experience you do not have. False information may pass the ATS, but it will become a problem in the interview or document check.

Write dates, employer names and job titles the same way everywhere. If the job period is one thing in one place and something else in another, the reader will doubt it. Keep contact information where it is easy to find and not locked inside an image.

## How to make a weak line strong

Understand this through an invented example. A weak line is: "Responsible for customer service." It does not reveal what you actually did. If it is true, a better line would be: "Answered customers' questions by phone and kept a record of daily problems." If you have a measured result from your work, such as the number of cases handled or a process improved, and you have its record, only then add that number. Writing a big number without a record is risky, because you can be questioned on it in the interview.

Someone looking for a first job may have little work experience. In that case, write clearly about a real college project, the tools used in it, and your own contribution to the project. That is far better than inventing false employment. Write about training, an internship or self-practice only when it was genuinely done and you can talk about it.

## Test it yourself before sending

After the resume is ready, do one simple test. Copy the text from the finished file and paste it into an ordinary text editor, and see whether the order of information stays correct. If headings disappear, dates move to a different place, or contact information cannot be found, simplify the structure. This test does not copy every ATS, but it shows you clear faults in advance.

After that, read the resume with a person's eyes. In the first few moments, is it clear what work you are applying for and what relevant experience you have? Does every line talk about a concrete task, or is it filled only with general adjectives? Also check spelling and grammar, especially company names, job titles and technical words.

## Keep AI as an assistant, not the author

You can take AI's help to improve the draft, but you must supply and verify the facts of your career yourself. Give the AI non-sensitive information and the target role and ask it to improve lines, then match every line against your record. If the AI adds a skill, number or achievement that is not yours, remove it. Sign-in is required for AI generation in Bharat AI Sathi's Resume Builder; check the limits shown there while using it. Do not put an Aadhaar number, bank details or other unnecessary private information in the resume.

Finally, keep one master resume with you in which your complete truth is recorded, and adapt a copy of it for each application according to that job. Adapting does not mean changing facts; it means bringing relevant experience forward and shortening irrelevant detail. That method works for both software and humans, and it also keeps your application honest.`,
    "how-to-write-a-resume-that-survives-indian-ats-filters",
  ),
  T(
    "Why Core Web Vitals come out poor and how to genuinely improve them",
    "A practical method to improve a website's speed and stability based on real user experience, by understanding LCP, CLS and INP separately.",
    "Technology",
    "2026-05-02",
    `When a website feels slow, the first question is often why the score in the report came out low. Core Web Vitals is a set of three measures that tries to describe what experience a page gives the user: how long the largest main element took to appear, how much the page content shifted, and how long the page took to respond to an action. These three are called LCP, CLS and INP respectively. According to Google's published good thresholds, at the 75th percentile LCP should be at most 2.5 seconds, INP at most 200 milliseconds and CLS at most 0.1. These numbers are for understanding the target; the result of a single test does not prove that all visitors are getting the same experience.

## Lab tests and real experience are different

A test like Lighthouse runs in a controlled environment. It is useful for finding problems, because it tells you which resource is heavy or which task is taking time. But real visitors' phones, networks and locations all differ. So field data, meaning measurement from real use, and lab data, meaning measurement from a controlled test, should be understood separately. If the lab test is good but the field measurement is poor, the problem may lie in real devices or network conditions. If the field measurement is good but one lab test came out poor, first look at how harsh the test conditions were.

Panicking over a single score and changing the whole website is also not right. First identify which of the three measures is poor, on which types of pages it is poor, and whether the problem is on all pages or only some.

## LCP: identify the largest element

Improving LCP begins with knowing which is the page's largest visual element. It could be a main image, a large heading, or some other block. Do not try to load every image first; that puts unnecessary load on the browser and the real main element can arrive even later.

If the main element is an image, keep its size in line with the display size, use a suitable format, and make sure the browser receives that image early. Lazy loading the page's first important image usually backfires, because the browser asks for it late. If the main element is text, check delays in the font arriving and interruptions in rendering. Often the problem is not the image but a heavy script running before it that stops the page from moving forward.

## CLS: stop the content from shifting

CLS measures how much the page content changes position without the user's action. Take an invented example: a visitor starts reading an article, and just then an advertisement or notice bar appears above and pushes the whole paragraph down. The reader loses their place. In such a situation, reserving suitable space for that spot in advance can help, but that space must also work correctly on small screens and follow consent-related rules.

Stating the width-height ratio for images and videos in advance also prevents content from shifting, because the browser leaves space for them. Hiding the measurement or pushing content off screen is not an improvement; the aim is to make the user's experience better, not merely to make the score look good.

## INP: investigate slow response

INP is connected with the delay in the page's response after the user's click or tap. If nothing happens for a few moments after pressing a button, the user feels the website is stuck. To investigate this, look at a performance trace while performing the same action. Long tasks, excessive rendering and heavy computation are often the causes.

The solution depends on the problem: breaking a heavy task into smaller parts, reducing unnecessary JavaScript, or deferring an expensive calculation until it is needed. Adding a debounce to every action is not the answer; in some actions an immediate response is exactly what is expected. First measure, then change, then measure again.

## Verify after the change

After applying any improvement, test the affected action yourself on a phone-sized screen. Then let enough new field measurements accumulate, because drawing conclusions from data from only a few visitors can be misleading. Search Console groups similar URLs together and may not show some groups at all if there is not enough data. Note the dates before and after the change and compare similar conditions.

Finally, one limit must be kept clear. Improving performance is good for the user, but it does not guarantee search ranking, income or AdSense approval. Treat Core Web Vitals as one signal of a website's health, not the whole decision. The right order is this: identify the measure, find the cause, make a small change, and verify it against real users' experience.`,
    "why-your-core-web-vitals-suck-and-how-to-fix-them-for-real",
  ),
  T(
    "Sukanya Samriddhi Yojana: account, deposit, maturity and withdrawal rules in simple language",
    "Before opening an account for a daughter, understand the age limit, deposit limits, deposit period, maturity, and the withdrawal conditions linked to education or marriage.",
    "Finance",
    "2026-04-28",
    `Sukanya Samriddhi Yojana is a small savings scheme for saving for a daughter's future. Many families hear about this scheme and go straight to open an account, but understand the deposit period, maturity and withdrawal rules later. That order should be reversed. First understand the rules, then decide how well this account matches your family's plan. This article is a summary of the scheme's published rules, not investment advice for any individual, and it contains no estimate of future returns.

## Who the account is for and where it opens

According to the National Savings Institute's published summary, this account is opened before the daughter completes ten years of age. There is one account for one daughter. The account can be opened through a post office or an authorised bank. Before going to open the account, confirm the current document list with the relevant institution, because birth-related documents and guardian-related documents are asked for, and there can be small differences in branch process.

Also note that opening an account and depositing into it regularly are two different things. The family should first think about how much they can deposit every financial year without difficulty, because the scheme's deposit limits are fixed.

## Minimum and maximum deposit limits

According to the published summary, a minimum of ₹250 and a maximum of ₹1.5 lakh can be deposited in one financial year. The low minimum means the account can be kept running with a small amount, but depositing only the minimum will not build a large fund; the family must understand that arithmetic itself. Do not try to deposit above the maximum limit, because the scheme's rules will not apply to the extra amount and the process of taking it back can be separate.

If the minimum deposit cannot be made in some year, ask the authorised institution what the account's status is and what the rules are for reactivating it. Do not rely on penalties or charges stated in old examples, because rules can change. Keep the passbook and deposit receipts safe, and update the institution when contact information changes.

## Deposit period and maturity are different

This is where the most confusion occurs in this scheme. According to the rules, deposits can be made for fifteen years from the account opening, while normal maturity is at twenty-one years from the account opening. That means the account keeps running for some years even after the deposit period ends. The daughter completing eighteen years does not mean the full amount becomes automatically available.

Understand this through an invented timeline. If an eligible daughter's account opens in 2026, the family should count the deposit period and maturity dates from the actual account-opening date recorded in the passbook, not from the daughter's date of birth. This is only a planning example; it creates no promise about a future interest rate or final amount. The interest rate is notified from time to time, so take information about the current notified rate from the authorised institution or official notification, both when opening the account and later, not from an old article.

## Withdrawals linked to education and marriage

The scheme provides conditions for withdrawal for higher education and for premature closure linked to marriage after eighteen years. In these, both the permitted amount and the required proof matter. Do not assume every expense connected with the daughter will automatically qualify. For an education withdrawal, documents relating to the institution and fees may be asked for, and in marriage-linked closure, conditions of age and proof of marriage apply.

So whenever the time for withdrawal comes, first take the conditions and document list applicable at that time from the authorised institution. If the purpose does not fall within the rules, do not assume there is some alternative route to break the account. The scheme's design itself is for long-term saving, so do not treat it as a substitute for an emergency fund. The family still needs separate liquid savings.

## Understand the tax point carefully

General claims about tax benefits are commonly heard, but a deduction depends on the applicable tax rules and the tax regime chosen. Do not assume every person will get the same benefit every year. If the tax benefit is the main reason for your decision, ask your tax adviser according to your situation.

## Checklist before opening the account

First confirm the daughter's age limit. Then find out the current notified interest rate, the required documents and the branch process. Match the minimum and maximum deposit limits against your budget. Write down the deposit period and maturity dates from the account-opening date and keep them. Read the withdrawal conditions in advance so there is no surprise later. Finally, keep the passbook, receipts and account details safe.

Sukanya Samriddhi Yojana can be useful for families who want to save in a disciplined way for a daughter over a long period and accept the limits of the rules. Decide not by emotion but by reading the rules, and treat official notification as final for information about any change.`,
    "sukanya-samriddhi-yojana-in-2026-rules-interest-and-withdrawal",
  ),
  T(
    "How to keep children safe online: a practical guide for parents in Indian families",
    "A family agreement, the current control features of apps, recognising risk in games and messages, and creating an atmosphere where a child can ask for help without fear of punishment.",
    "Cyber Security",
    "2026-04-24",
    `Children use phones and computers for study, play and talking with friends. A natural question stays in parents' minds: how can a child be kept safe online? The answer does not lie in any single setting. No single app or control feature can promise that a child will remain completely safe everywhere. Safety is built from three things: a clear agreement at home, correct knowledge of the current features of the apps being used, and an atmosphere in which the child can speak up without fear when a problem arises.

## First make a family agreement

Sit with the child and decide in simple language which information will stay private, who may contact the child, and in which situation an adult's help should be taken. Make it clear that information such as the home address, school name, daily travel times, photographs and passwords is not to be shared. Also decide that if a stranger tempts the child with a gift, prize or free item, the child will not continue the conversation and will tell you immediately.

The agreement should not be a one-sided order. Listen to the child according to their age and explain the reasons. When a child understands the reason for a rule, following it does not happen only out of fear. Controls placed on the device are a support to this agreement, not a substitute for it.

## Look at every app's current features yourself

Every service's privacy, messaging and parental-control features are different and also change over time. There is no single universal setting that controls every message in every app. So open the apps installed on the child's phone and see for yourself who can view the profile, who can send messages, how purchases happen, and where the report or block option is.

Use an age-appropriate account and follow the service's current rules. If an app is not suitable for the child's age, do not permit it merely because other children are using it. When a new app or new device arrives, check the controls again, because old settings do not apply to a new app.

## How to recognise risk in games and messages

Take an invented teaching example. In an online game, a player asks the child the name of their school and invites them into a private chat to claim a prize. The correct response is: stop the conversation, keep the necessary evidence safe, block and report the account, and tell a trusted adult. A person behaving in a friendly way for several weeks does not prove their identity.

Also teach the child that real companies or schools do not ask for passwords, and any person who tells the child to hide a conversation from parents is a warning sign. Things such as asking for photographs, offering gifts in exchange for private information, or proposing to meet are worth reporting immediately.

## There should be no fear of punishment for telling

This is the most important part. Tell the child clearly that the device will not automatically be snatched away for asking for help. If the child believes the phone will be switched off the moment they tell, they will hide the problem and the risk will grow. In a situation of harassment or inappropriate messages, use the platform's report process and, where needed, contact the relevant authorities.

If financial fraud has happened, contact the bank immediately and report it on 1930. To prove an incident, do not publicly post the child's private messages or personal details. Keep only as much evidence as is necessary for the report, and keep it in a safe place.

## Review from time to time

Together with the child, look from time to time at permissions, public profile information, purchase settings and account-recovery contacts. This review should not feel like spying; it should feel like a check done sitting together. As the child's age increases, gradually increase both freedom and responsibility.

If the matter involves threats, exploitation or immediate danger, do not depend on an AI chatbot. Take proper professional and emergency help. The examples in this article are invented teaching situations, not reports about any real child. The aim is not to create fear; the aim is that the child uses the online world with confidence and sees telling at home as the easiest step when a problem comes.

## Build a family digital routine

Safety does not come only from changing a setting once; regular, calm conversation in the family is equally necessary. Once a week, ask the child what new thing they saw online, which game or video made them uncomfortable, and whether any stranger made contact. Scolding immediately when a mistake is reported can make the child hide things next time, so first listen, then look at the block, report and privacy options together. Keep the same rules for all adults in the home so the child cannot take advantage of differing answers.

Small habits such as charging devices in a shared place before sleeping, keeping notifications off during study time, and a screen-free rule at meal times reduce conflict. Before publicly sharing a child's photographs, check the location, school uniform and identity-related information. If there is suspicion of online harassment, blackmail or sexual exploitation, keep the evidence safe instead of deleting messages and file a complaint on the National Cybercrime Reporting Portal at https://www.cybercrime.gov.in/; in an emergency, contact the local police. MeitY's digital safety information at https://www.meity.gov.in/ is also useful for the family.`,
    "how-to-protect-kids-online-a-parent-s-toolkit-for-indian-households",
  ),
  T(
    "AI in Indian classrooms: what genuinely helps students learn",
    "Uses such as practice questions, alternative explanations and feedback on drafts, in which the teacher stays in control and the student's thinking remains visible.",
    "Education",
    "2026-04-16",
    `Discussion of AI use in the classroom often goes to two extremes: either it is treated as the solution to every problem, or there is talk of banning it completely. The reality is in between. AI helps when it makes the student's thinking visible and the teacher keeps control over the learning objective. AI harms when it does the student's work itself and the student submits an answer without understanding. This article gives suggested lesson designs; it does not claim any measured learning outcome.

## Use it for practice, not for copying answers

A useful classroom activity is one in which the student has to think personally. Getting AI to make additional practice questions, asking for an alternative explanation of a difficult concept, or taking feedback on the student's own draft are such uses. But do not assume that generated questions, translations or evaluations are correct merely because of confident language. AI can give a wrong answer in equally smooth language.

The teacher should therefore check the material personally before it reaches students. If there is an error in the question itself, the student will reach a wrong answer even while thinking correctly, and confusion will grow. Checking may take a few minutes, but those minutes are what make this use trustworthy.

## The teacher stays in control

First decide the learning objective, then choose the tool. If the objective is to teach adding fractions, ask AI for questions at that level. If the objective is writing an argument, ask AI for questions and a checklist, not a ready-made essay. Follow the school's rules relating to accounts, consent and data. Do not put identifiable student records or personal problems into a public assistant just to get an explanation.

Also tell students clearly when AI help is to be taken, when it is not, and where its use is to be mentioned according to school policy. If the rules are clear in advance, discipline problems are fewer later.

## An invented mathematics example

A teacher asks AI for three fraction-addition questions of increasing difficulty. The teacher solves all three personally and corrects one wrong answer before giving them to students. In class, students explain their method and compare their work with the checked solution. Here AI gave practice material, but the correctness of the question and the evaluation stayed with the teacher. The same balance applies in every subject: producing material can be fast, but the decision should remain human.

Similarly, in a language class AI can be used to make sentence-correction exercises, in science it can be asked to explain a concept through an everyday example, and in social science questions about an event can be generated. In every situation, check facts against the textbook or a reliable source.

## Help with thinking instead of completing the task

In writing work, asking AI for a ready-made essay and submitting it hollows out learning. Instead, the student can ask AI for questions on the structure, a checklist for evidence, or the weak link in their argument. The student should be able to defend every factual claim and reference in their own work. If the student cannot say why a line is in their essay, that line is not part of their learning.

The same principle applies to the teacher. Taking a lesson-plan draft from AI is fine, but adapting it according to the class level, available time and students' prior knowledge is the teacher's work.

## How to evaluate the lesson

At the end of the lesson, do not look at how interesting students found the tool; look at whether they can solve a new question without the assistant. If a student gives the correct answer with AI but cannot do the same type of question alone, the learning is still incomplete. In that case the practice level or method will have to change.

Keep only as much record as school policy requires; recording every private conversation is not a universal safety requirement. Do not treat a classroom chatbot as a mental-health professional; for a student's personal difficulty, the school's proper process and qualified help are the right route.

Finally, keep AI as a classroom assistant, not a replacement for the teacher. When the objective is clear, the material is checked and the student's thinking is at the centre, this tool can increase practice. When it takes the place of thinking, marks may still come, but learning is left behind.

## A simple evaluation method for teachers

Before treating any AI activity as successful, decide what the student will be able to do unaided at the end. For example, merely getting AI to write an essay is not proof of learning; the student should also be able to explain the main argument in their own words, check a source, and create a new example. Before class, the teacher should run the same prompt personally and identify mistakes, difficult words and inappropriate examples. Where internet or devices are limited, the same learning objective can be met through group work and printed examples.

Do not put students' names, marks, health or family information into a public AI tool. Match facts, quotations and calculations given by AI against the textbook or a reliable source. NCERT resources at https://ncert.nic.in/ and the Ministry of Education at https://www.education.gov.in/ provide an official basis for curriculum-related information. Give marks for the process in evaluation as well: asking a good question, criticising the answer, improving it, and presenting the final work in one's own words. In this way AI becomes not an answer-giving machine, but a controlled tool for increasing practice, feedback and curiosity.`,
    "ai-in-indian-classrooms-what-actually-helps-students-learn",
  ),
  T(
    "GST for freelancers in India: when is registration genuinely necessary",
    "A basic understanding of aggregate turnover, the exemption for inter-state services, export conditions and record keeping, without any universal claim.",
    "Finance",
    "2026-04-12",
    `As soon as freelance work begins, the question of GST registration comes up. Some people say that if the client is in another state, registration is compulsory; some say registration must be done as soon as a foreign payment arrives. Both simple claims are incomplete. The registration decision is not made by the word "freelancer" alone; it depends on your aggregate turnover, the type of service, the client's situation and the applicable rules. This article is general information, not tax advice. Before deciding on your facts, ask a qualified tax adviser.

## Start with aggregate turnover

The GST Council's registration guide distinguishes between the threshold for services, the specified lower threshold for some states, and the categories of compulsory registration. Aggregate turnover is calculated on an all-India basis; do not decide by looking only at income from one client or one platform. If you make supplies through several clients, platforms or another business linked to your name, tell the adviser the complete picture.

Make a list of your annual supplies: write domestic clients, clients in other states, foreign clients and work done through platforms separately. That list is the most useful first document for an adviser. When you approach the threshold, do not wait; asking in advance is easier than correcting later.

## Correct the simple claim about inter-state services

Having a service client in another state does not automatically end every threshold exemption. Notification 10/2017–Integrated Tax makes a clear provision for a threshold-based exemption for eligible inter-state taxable service suppliers. So do not decide on registration based only on the client's state. Have the currently applicable provision and exceptions read against your facts, because the supply of goods, a platform arrangement or a special-category situation can be different.

Take an invented example. A designer's clients are in two states. The designer makes a list of all annual supplies and asks an adviser whether the services threshold applies or whether a compulsory registration rule does. The designer mentions foreign work and the platform arrangement separately. This is a checklist, not a decision that the designer is within the exemption.

## Foreign payment and export are not the same thing

A payment arriving from abroad does not by itself prove an export of services. The place of supply, the recipient and other legal conditions matter. If you are registered, ask about the obligations connected with invoices, LUT and returns. Do not assume that a zero rate means no paperwork, and do not assume that every freelancer must charge GST to every client.

Writing the service description, amount, tax treatment and payment terms clearly in the contract with the client reduces later disputes. If a client asks for a registration number or tax invoice and you are not registered, never give a false number; explain the position clearly and ask an adviser for the way forward.

## Keep records reliable

Keep contracts, invoices, receipts and bank records safe. Write each payment linked to the related work, so that later it is easy to prove which service the amount came for. When business facts change, check the registration position again: a new client type, selling through a platform, or a large increase in turnover can change the decision.

Never charge GST as if registered without the required registration. That is not merely a paperwork error; it can create problems for both the client and you. Similarly, if registration has become necessary, putting it off merely because the process seems difficult is also not right.

## The correct order for deciding

First write down your facts: aggregate turnover, where the clients are, what the service is, and how payment arrives. Then ask an adviser in the context of the GST Council guide and the applicable notification. If registration is to be done, understand the invoice and return process from the start. If it is not to be done, write down that reason and threshold and check again as turnover grows.

Current notification and your facts decide the answer. This article does not give a universal deadline or the same answer for every freelancer. The right question is not "does a freelancer need GST"; the right question is "which rule applies to my supply, my turnover and my clients".

## Map your transactions before registering

Before deciding, put the last twelve months' receipts, the client's state or country, the type of service and invoice dates in a table. Do not estimate turnover merely by looking at the amount that arrived in the bank, because advances, refunds, foreign currency conversion and pending invoices can change the position. If a client asks for a GSTIN, understand whether they are asking for tax credit, a vendor process or merely a formality; a client's demand does not by itself prove a legal requirement.

After registration, responsibilities around invoice format, return dates, the applicability of e-invoice or e-way bill, and record keeping increase, so prepare a calendar and accounting arrangement first. See the exemption notification connected with inter-state services in CBIC's official document at https://cbic-gst.gov.in/hindi/pdf/integrated-tax/10_2017_IT.pdf and registration guidance from the GST Council at https://gstcouncil.gov.in/. If there is a foreign client, marketplace, reverse charge or supply from several states, do not decide on the basis of a general article; showing your transactions and taking a written opinion from a qualified GST adviser is safer.`,
    "gst-for-freelancers-in-india-when-do-you-actually-need-to-register",
  ),
  T(
    "How to find and use a CSC centre, and what to understand before becoming an operator",
    "Understand the limits of fees, receipts and approval when taking help at a Common Service Centre, and realistically assess cost and demand before deciding to run a centre.",
    "Digital India",
    "2026-04-08",
    `A Common Service Centre, called a CSC, is a place where citizens can reach many partner services with assistance. For people who do not have internet, a printer or experience of filling online forms at home, such a centre can be useful. But one limit should be clear from the start: a CSC can help in submitting an application; it cannot guarantee government approval. Nor does every centre provide every service. So before going for any work, ask whether that centre is currently authorised for that exact service, especially for banking or identity-related work.

## Ask about fees first

Before getting work started at the centre, understand two types of fees separately: one is the government fee, which goes to the relevant department, and the second is the assistance fee, which the centre charges for its service. Ask both amounts in advance and make sure the service and payment are clearly written on the receipt. If an operator guarantees approval, promises to speed up the work, or claims to change a department's decision, be cautious. Issuing a certificate or taking a government decision is not within the operator's authority.

Do not leave your original documents at the shop for an indefinite period. Take only the documents that are necessary, keep copies with you, and remember to take the originals back when the work is done. Do not share an OTP with anyone; if an OTP is necessary in some service, it should be used in front of you, on your device or in your presence.

## Check the form yourself before submission

Look at the filled form yourself before the operator submits it. Whether the spelling of the name, address, date of birth and destination department are correct is your responsibility too, because the process of getting a mistake corrected later will be yours to do. If reading is difficult, ask the operator to read the details aloud.

After submission, definitely take the acknowledgement or reference number and keep it safe. With that number you can see the status in the department's service. Do not depend only on a verbal assurance that the work will be done. The receipt, date and reference number become the basis of any later complaint or enquiry.

## An invented example

Suppose a resident needs an income certificate. The operator identifies the correct state service, explains the fee and shows the filled form before submitting. The resident keeps the acknowledgement and checks the status through the department, instead of leaving the original identity document at the shop. This example shows the correct sequence: confirmation of the service, clarity about fees, checking the form, the acknowledgement, and monitoring the status yourself.

## What to do if there is a delay

If the work is delayed, use the contact and complaint process connected with the service and CSC's official information. The same universal time limit does not apply to every transaction, because the decision is the relevant department's. While complaining, keep the receipt, reference number and dates with you. Avoid repeatedly getting fresh applications made or promises of speeding up work in exchange for extra money.

## If you want to run a centre, do the maths first

Some people are interested in becoming a CSC operator, also called a Village Level Entrepreneur. For this, read the current CSC registration instructions, because training, identity checks and infrastructure conditions can change according to applicant category. Avoid agents who sell guaranteed registration, fixed commission or promised monthly income.

Before investing, estimate rent, internet, equipment, electricity and real local demand. Go and understand on the ground how many centres already exist nearby and for which services people come. Income will depend on demand for services and your working hours; no article or agent can guarantee your income. This article does not claim a verified number of centres, guaranteed business income, or any authority to get registration done.

The correct use of a CSC is this: take assistance, but keep control over your documents, OTP and acknowledgement. Take the decision to become an operator also not from promises, but from current rules and the real maths of your area.

## Preparation before going to the centre and checking the receipt

Before going for any service, look at the required documents, fee and eligibility on the official portal, and keep clear copies along with the original documents. While filling in the application at the centre, check the name, date of birth, mobile number and address in front of you, because a small spelling mistake can become a long correction process later. Enter the OTP only yourself on your own phone and do not tell it to any operator or other person. Before payment, ask the service fee and government fee separately, and definitely check the application number, date, service name and amount received on the receipt.

If the application is rejected or the status does not change for a long time, first check the status on the relevant department's portal with the acknowledgement number. Verify the correct route for the service and department from CSC's official information at https://csc.gov.in/ and the National Government Services Portal at https://services.india.gov.in/. If you wish to become an operator, do not invest only on income claims; make a realistic budget for location demand, equipment, internet, electricity, training, working capital and the responsibility of resolving complaints. A trustworthy centre is one that states the fee first, gives a receipt, and keeps your private information safe.`,
    "government-csc-centre-how-to-find-use-and-become-one",
  ),
  T(
    "How to use Google Search Console properly: reading reports beyond the basic setup",
    "Understand the Performance, Page indexing, Core Web Vitals and URL Inspection reports at the level of individual pages, and take content decisions from them.",
    "Technology",
    "2026-04-04",
    `Many website operators submit a sitemap in Google Search Console and leave it at that. Submitting a sitemap is the beginning, not the whole method. Search Console's real usefulness lies in its reports, which tell you which pages are appearing in search, which words people are arriving through, which pages have not been indexed and why, and how the user-experience measures look. This article gives a method for reading the current reports. Do not expect old menu names; for example, if older reports such as "Mobile Usability" or "Coverage" are not found in the same form, that is not unusual. Some reports also require sufficient data.

## Start the Performance report with one page

In the Performance report, choose a date range and look at the dimensions of page, search term, device and country. Deciding by looking at the whole website's average is often misleading, because one popular page can hide everything else. Choose one page and see which search terms it appears for, how often it appears, how many clicks it gets, and what its average position is.

A low click-through rate is not caused only by a weak title. Position, search intent and how the page appears in search results also have an effect. Do not set some universal percentage target and thereby prove that the page must be rewritten. First understand what the searcher wants and whether your page provides exactly that.

## An invented diagnosis

Suppose a useful article appears many times but gets few clicks. Compare its search terms with the article's actual subject and average position. If people are searching for a current application last date and the page is a general guide, make the title and content clear so the reader knows in advance what is in the page. Do not promise a date you cannot verify. Sometimes the problem is not the title but a mismatch of intent; bringing in a visitor with the wrong intent is useful to nobody.

Similarly, if a page is appearing for a search term whose topic is not in it at all, adding that section or clarifying the page's scope may be appropriate. Chasing every search term scatters the content.

## Read indexing reasons word for word

The URL Inspection and Page indexing reports help separate whether a page was discovered, whether it was crawled, which canonical Google chose, and whether it was indexed or not. Submitting a sitemap is not a guarantee of being indexed. First read the reason given in the report, then decide about changing a redirect or canonical tag. Changing things without understanding the reason can entangle the problem further.

Also remember that not every page needs to be indexed. There is no need to push account-related pages or deliberately excluded thin directory-like content into search. The decision should be about which page is valuable for the reader and should appear in search.

## Keep Core Web Vitals and other reports separate

For Core Web Vitals, Google uses field data and groups similar URLs together. If there is not enough data, a group may not appear in the report at all. That does not mean the page is bad; it only means the data for measurement is insufficient.

Keep manual actions and security issues separate from AdSense policy review. Fixing Search Console warnings does not by itself prove AdSense approval or a ranking increase. Every system decides by its own criteria.

## Keep a weekly record

Take a little time every week and note the main changes: which page's title changed, what content was added, which technical error was fixed. Then compare equal periods. Without a record, it is hard to remember which change brought an improvement or what caused a decline.

Make Search Console a tool for asking questions rather than a tool for looking at scores: what are people searching for, does my page answer that question or not, and which page is out for a technical reason? The answers to these questions improve both content and technical decisions.

## Make a small monthly action plan

The purpose of looking at reports is not merely to see graphs, but to decide the next improvement. At the start of the month, make a list of pages whose impressions are high but clicks are low, then check the relevance of the title, description and the first part of the page. After that, look at the queries for which your page is on the second page and decide which real question remains unanswered in the content. Merely repeating words will not bring improvement; the user needs a more complete, updated and trustworthy answer.

In the indexing report, do not treat every excluded page as a problem. Situations such as duplicate, redirect, noindex and alternate page are often the result of a deliberately built structure. First understand whether the page should be indexed at all, then check the canonical and internal links. Google's Search Console help at https://support.google.com/webmasters/answer/9133276?hl=en and Core Web Vitals guidance at https://web.dev/articles/defining-core-web-vitals-thresholds provide an official basis. Note the date of every change and compare with an equal period after sufficient time, so that seasonal ups and downs are not mistaken for the result of your improvement.`,
    "how-to-actually-use-google-search-console-past-the-basics",
  ),
  T(
    "Freelance platforms in India: compare scope, fees and payment terms",
    "Compare channels such as Upwork, Fiverr, Toptal, Contra and LinkedIn not by income promises, but by scope of work, fees, payment security and record-keeping habits.",
    "Jobs",
    "2026-03-30",
    `The first question before someone starting freelance work is where work will be found and whether payment will actually arrive. Channels such as Upwork, Fiverr, Toptal, Contra and LinkedIn offer different ways of finding clients and making contracts. This article is not a tested ranking, and it does not guarantee that any platform will pay every freelancer on time. The right method is to read each channel's current eligibility, fees, payment security and withdrawal conditions for India yourself and then compare. Terms keep changing, so do not decide on the basis of an old article or video.

## First make your service clear

Before choosing a platform, decide what you are selling. A vague service, such as "I do everything", confuses the client and you as well. Define one specific outcome: the scope of work, the limit on revisions, acceptance criteria and a time limit. A small portfolio should show real work, or if there are practice examples, label them clearly as practice. Do not try to look established by putting up a client's false logo or an invented testimonial; that breaks trust and can put the account at risk too.

When setting your price, do not count only the hours of work. Time spent writing proposals, answering messages, revisions and administration is also a cost. If the price is so low that every project makes a loss, getting more work does not improve the situation; it worsens it.

## An invented proposal example

Suppose a freelancer proposes writing five product descriptions based on details given by the client, including one round of revision and a fixed delivery date. The agreement states who will approve the draft and how payment will happen. The proposal contains no promise of sales or search ranking, because that is not in the freelancer's control. That clarity is the mark of a good proposal: what will be delivered, when it will be delivered, how many revisions there will be, and on what condition payment will happen.

Also ask the client for a list of necessary materials before starting work. Writing in advance how the time limit will change if materials arrive late reduces disputes.

## Safety of the payment process

Use the agreed platform or a written direct contract. Check whether milestone funds must be deposited before work starts, and what behaviour invalidates payment protection. Beware of proposals that tempt you outside the platform with payment elsewhere, taking you out of protection, especially when the client is new.

For international receipts, confirm the provider's availability in India, currency charges and bank documents. Do not assume that Wise or Payoneer will be available in every situation or that every bank will ask for the same document. Testing the withdrawal route before payment arrives is better than searching for it after a large amount is stuck.

## Keeping records is part of the business

Keep invoices, scope approvals, payment references and related bank documents safe. The treatment of foreign receipts and GST or export depends on the facts; the same annual FIRC rule does not apply universally in every situation. If there is a tax-related question, ask a qualified adviser with your facts.

Also keep account of unpaid work and time spent finding clients. That reveals whether a platform is genuinely working for you or merely eating time. These are work habits, not proof of any platform's income.

Finally, do not treat a platform as magic. A clear service, an honest portfolio, a written scope, a safe payment route and clean records are the foundation on which work stands in any channel. The channel can change; these habits are useful everywhere.

## A practical check of payment security

Before starting work, decide in writing what the work will be, how many times revisions will be given, what the final date is, and at which stage payment will happen. Divide large work into small stages, so that payment arrives when the first stage is complete and both sides build trust. If there is pressure to pay outside the platform, be cautious, because if a dispute arises the platform will not be able to help you.

Do not send your bank account, identity card or one-time code to any client. If someone first asks for a registration fee, training fee or security deposit, do not accept the work. A genuine client pays for work; they do not ask for money in exchange for giving work. If fraud is suspected, file a complaint on the National Cybercrime Reporting Portal at https://www.cybercrime.gov.in/.

## Tax and record-keeping habits

Keep writing each payment's date, the client's name, a description of the work and the amount received in a simple table. That record is useful when filing income tax details and also shows which work is genuinely giving a profit. If payment is received from a foreign client, keep the proof of receipt from the bank safe. Tax rules depend on your total income and the nature of the work, so as income grows, look at the Income Tax Department's official information at https://www.incometax.gov.in/ or take advice from a qualified tax adviser.

When setting a price, do not count only time; also add revisions, meetings, software expenses and the time taken to receive payment. Taking work at a very low price makes raising the price later difficult. Good work, on-time delivery and clear communication are the strongest basis for getting work again.`,
    "freelance-in-india-5-platforms-that-actually-pay-in-2026",
  ),
  T(
    "12 useful shortcuts for everyday computer work: how to find the right keys in your app and practise them",
    "Learn shortcuts for tasks such as the address bar, closed tabs, search, undo and paste without formatting, verified according to your operating system and app.",
    "Productivity",
    "2026-03-22",
    `Doing the same action again and again with the mouse on a computer takes time. That is why keyboard shortcuts are useful, but one caution is necessary: shortcuts change according to operating system, browser, keyboard layout and app. Do not assume that every Command key will directly swap with Ctrl. The right method is to look at the current help or shortcut list of the app you actually use, then practise one by one. This guide is for convenience; it does not make a measured claim about hours saved every month.

## Twelve useful actions to find shortcuts for

Twelve actions are given below. For each, find the correct key in your app and note it down. First, taking focus to the browser's address bar, so you do not have to pick up the mouse to type a new address. Second, reopening a closed tab. Third, finding text in the current page. Fourth, moving to the next tab. Fifth, switching between open windows. Sixth, opening the app's shortcut help, from which the remaining keys are found right there.

The seventh action is undo, meaning taking back the previous edit. The eighth is redo, meaning applying the taken-back edit again. Ninth, where supported, pasting without the old formatting, so text coming from elsewhere does not spoil the look of your document. Tenth, applying a link to selected text. Eleventh, taking a picture of a selected part of the screen. Twelfth, searching within the app or document.

Not all of these twelve will be equally useful for you. Learn first the shortcut for the action you do every day. Memorising twelve together leaves none of them remembered.

## An invented browser example

Suppose that while writing an article you accidentally close the reference tab. In many desktop browsers, Ctrl+Shift+T, or Command+Shift+T on macOS, reopens the recently closed tab. Confirm this in your browser, and then verify the opened address before using it as a source. Also remember that a private browsing window does not make you anonymous from every side for a site; its scope is limited.

Similarly, the address bar and page-find shortcuts are repeatedly useful while working with long documents or many tabs. Choose an unimportant document or page for practice, so that nothing is spoiled by mistake.

## Avoid expensive mistakes

Do not learn shortcuts such as delete, send or publish by testing them on important material. Also keep in mind which box has focus; the same keys can perform a different action in a different place. For example, a key that works in a text box can give another result on another control.

Text expansion, meaning writing a long phrase from a small signal, can save time in repeated text. But never keep passwords, OTPs or a client's identity information in shared snippets. In the name of convenience, keeping sensitive information in a place where other people can reach it is a risk.

## Make your own small reference list

Write down five shortcuts that work on your device and practise them during normal work. When they start happening without thinking, add the next five. If colleagues use a different keyboard, keep the list accessible for them too and write the differences clearly.

The purpose of a shortcut is not show; it is reducing friction. The key that makes your daily work easier is the valuable one, wherever it sits in the list. Verify from your app's help, practise in small steps, and keep sensitive information separate from convenience. Look at your list once a week, and remove the shortcut you still do not remember, keeping only the one that is genuinely used. That small and honest list serves for a long time.

## An easy way to practise

Do not try to remember twelve shortcuts together. Choose only two shortcuts every week and use them in your real work. For example, in the first week copy and paste without the mouse; in the second week learn search and undo. When your fingers start moving without thinking, add the next two shortcuts. In this way, in one month eight shortcuts will become your habit.

Every app also has its own shortcuts. In a browser, opening a new tab, bringing back a closed tab and going to the address bar are useful every day. While writing a document, bold letters, saving and searching remain useful. Look at the shortcut list for your app on Microsoft's official support page at https://support.microsoft.com/ and choose only those connected with your work.

## When a shortcut does not work

Sometimes the same key combination does a different job in another app, or the letters change because the keyboard language has changed. In such a situation, first see whether the correct window is active, then check the keyboard language. On a laptop some keys work with the Fn key, so look up that combination in the manufacturer's manual.

The purpose of shortcuts is reducing tiredness along with speed. If a combination strains your fingers, leave it and use the mouse or menu. Correct posture, breaks in between and distance from the screen — these things matter more than any shortcut. A habit built slowly is what serves in the long run.`,
    "the-12-shortcuts-every-knowledge-worker-in-india-should-know",
  ),
  T(
    "How to spot AI-made misleading information before forwarding it: a practical check for the family group",
    "Do not decide by looking at the image alone; check the claim's source, date and context, keep the difference between uncertain and refuted, and report responsibly.",
    "Cyber Security",
    "2026-03-18",
    `A shocking image or video arrives in the family WhatsApp group and you feel like forwarding it immediately. That is exactly the moment where pausing is most necessary. The first rule of checking misleading information is not to look only at whether the material is AI-made or not; first look at what the claim is and whether it is true. A false caption can be put on a genuine image, and an AI-made image can also be an illustration of a clearly invented story. Do not guess the truth by looking at image quality, and do not treat every unfamiliar image as fabricated either.

## First write the claim in clear words

Begin the check by writing the claim in one sentence: what is being said, about whom, about which place and which date. Often exactly this basic information is missing in a forwarded message and only emotion remains. If there is no source, date or place at all, there is no basis for treating the message as true and passing it on.

Emotional language is also a signal. A message that creates anger, fear or pressure for immediate action is often made to get itself shared before checking. The greater the pressure, the more necessary it is to pause and check.

## A practical checking sequence

First find the oldest available source. Then look at the full context, not only the cut-out portion. Search for the official statement related to the claim. Reverse-image search can show an image's older use, revealing that the image is from another event. If the message is about a government last date, look directly at the issuing department's notice; do not depend on a forwarded image.

Also understand that not finding coverage of a news item within twenty-four hours is not proof that it is false. Similarly, the same message circulating in many groups is not proof of truth; it is only proof of spread.

## An invented family-group example

Suppose a forwarded image says the last date for a government application is tonight. A reader looks at the department's notice and finds the last date is different. The reader shares the notice link and explains the difference, without putting a private phone number in again and without insulting the sender. That method does two things: correct information reaches people and the relationship is not spoiled either. While correcting in a group, keep attention on the claim, not on the person.

## Keep the difference between uncertain and refuted

If the original source is not found, say the claim is unverified. If an old source proves the caption's date is wrong, explain that specific error. Do not claim that a reverse search or some detector proves the whole story is fabricated when it only shows reuse of an image. Precise language maintains trust; an exaggerated refutation can be as harmful as a false claim.

Do not treat AI detector results as a final decision either. They can give signals, not proof. The decision should come from the match of source, context and official information.

## Report responsibly

Use the platform's current report options and the relevant authority. PIB Fact Check's scope is specific to government-related subjects; it is not a universal fact-checker for every private or political claim. Do not circulate an unverified contact number calling it a report service.

Finally, remember the simple rule: pause before sharing, write the claim, find the source, match against official information, and keep the link for correction. If the check cannot be completed, not forwarding is the right decision. Sending one message less causes no harm, but forwarding a wrong message can break many people's time, money or trust.

## How to correct calmly in the family group

Do not shame the person who sent wrong information in the group. First tell them in a private message that you checked an official source and the information turned out to be old or wrong. Then send only the correct information and its source in the group, so the remaining members also learn the checking method. The method for complaining about fraudulent messages is given on the National Cybercrime Reporting Portal at https://www.cybercrime.gov.in/.

Some messages deliberately create fear or anger so that you forward without thinking. If there are all three signals — capital letters in the headline, excessive exclamation marks and pressure to send immediately — definitely pause and check. In a genuine government notice, the department's name, date and official website address are clear.

## Checking images and videos

Sending an old image claiming it is a new event is the most common trick. Estimate place and time from the boards, weather, clothes and vehicle number plates visible in the image. In a video, look at the match between voice and lip movement, the edges of the face and strange changes in the background. Even then, if doubt remains, do not forward it; not sending is always better than sending wrongly.

Make one simple rule for the elders at home: show any message connected with money, medicine, jobs or a government scheme first to a family member. That one habit stops most fraud.`,
    "how-to-spot-ai-generated-misinformation-before-you-share-it",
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
  else if (slug.includes("kids-online")) sources = [SOURCE_LINKS.cyber, { title: "MeitY: digital safety guidance", url: "https://www.meity.gov.in/" }];
  else if (slug.includes("misinformation")) sources = [SOURCE_LINKS.cyber];
  else if (slug.includes("ai-in-indian-classrooms")) sources = [{ title: "NCERT: official resources", url: "https://ncert.nic.in/" }, { title: "Ministry of Education, Government of India", url: "https://www.education.gov.in/" }];
  else if (slug.startsWith("10-chatgpt-alternatives")) sources = [{ title: "NIST: AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" }, { title: "MeitY, Government of India", url: "https://www.meity.gov.in/" }];
  else if (slug.startsWith("digital-india")) sources = [SOURCE_LINKS.digi];
  else if (slug.includes("react-app")) sources = [SOURCE_LINKS.react];
  else if (slug.includes("web-vitals")) sources = [SOURCE_LINKS.vitals];
  else if (slug.includes("search-console")) sources = [SOURCE_LINKS.search];
  else if (slug.startsWith("ration-card")) sources = [SOURCE_LINKS.nfsa];
  else if (slug.includes("csc-centre")) sources = [{ title: "Common Services Centres: official portal", url: "https://csc.gov.in/" }, SOURCE_LINKS.services];
  else if (slug.includes("government-job")) sources = [SOURCE_LINKS.services];
  else if (slug.includes("laptop-buying")) sources = [{ title: "Department of Consumer Affairs: consumer rights", url: "https://consumeraffairs.gov.in/" }];
  else if (slug.includes("12-shortcuts")) sources = [{ title: "Microsoft Support: keyboard shortcuts", url: "https://support.microsoft.com/" }];
  else if (slug.startsWith("freelance")) sources = [SOURCE_LINKS.cyber, { title: "Income Tax Department", url: "https://www.incometax.gov.in/" }];
  else if (slug.startsWith("aadhaar")) sources = [{ title: "UIDAI: update fees", url: "https://www.uidai.gov.in/images/Aadhaar_Enrolment__and__Update__-__English.pdf" }];
  return { ...post, updated: "2027-01-01", sources, readMinutes: Math.max(2, Math.ceil(post.body.split(/\s+/).length / 200)) };
}

// Official/professional sources for long guides that shipped without a
// sources field, chosen by topic so readers can verify fees, dates and
// rules at the issuing authority instead of trusting social-media claims.
function guideSources(post: BlogPost): BlogPost {
  if (post.sources?.length) return post;
  const slug = post.slug;
  const src = (title: string, url: string) => ({ title, url });
  let sources: { title: string; url: string }[];
  if (slug.includes("youtube-thumbnail") || slug.includes("youtube-shorts"))
    sources = [src("YouTube Help: upload and thumbnail guidance", "https://support.google.com/youtube/")];
  else if (slug.includes("e-shram"))
    sources = [src("e-Shram: official portal and FAQs", "https://eshram.gov.in/")];
  else if (slug.includes("ayushman")) sources = [SOURCE_LINKS.health, SOURCE_LINKS.senior];
  else if (slug.includes("driving-licence"))
    sources = [src("Parivahan Sewa: driving licence services", "https://parivahan.gov.in/")];
  else if (slug.includes("voter-id")) sources = [SOURCE_LINKS.voter];
  else if (slug.includes("janam-praman") || slug.includes("birth-certificate"))
    sources = [src("Civil Registration System: birth registration", "https://dc.crsorgi.gov.in/")];
  else if (slug.includes("ration-card")) sources = [SOURCE_LINKS.nfsa];
  else if (slug.includes("upi") || slug.includes("online-fraud") || slug.includes("hack-hone"))
    sources = [SOURCE_LINKS.upi, SOURCE_LINKS.cyber];
  else if (slug.includes("google-sheets"))
    sources = [src("Google Docs Editors Help: Sheets functions", "https://support.google.com/docs/"), src("Microsoft Support: Excel formulas", "https://support.microsoft.com/")];
  else if (slug.includes("scholarship"))
    sources = [src("National Scholarship Portal", "https://scholarships.gov.in/")];
  else if (slug.includes("pm-awas"))
    sources = [src("PMAY-Urban: official portal", "https://pmaymis.gov.in/")];
  else if (slug.includes("aadhaar"))
    sources = [src("UIDAI: Aadhaar services", "https://uidai.gov.in/")];
  else if (slug.includes("pan-card")) sources = [SOURCE_LINKS.pan];
  else if (slug.includes("passport")) sources = [SOURCE_LINKS.passport, SOURCE_LINKS.passportFee];
  else if (slug.includes("gst")) sources = [SOURCE_LINKS.gst, SOURCE_LINKS.gstGuide];
  else if (slug.includes("digital-india")) sources = [SOURCE_LINKS.digi, SOURCE_LINKS.services];
  else if (slug.includes("whatsapp") && slug.includes("marketing"))
    sources = [src("WhatsApp Business Help Centre", "https://faq.whatsapp.com/")];
  else if (slug.includes("career") || slug.includes("interview") || slug.includes("resume"))
    sources = [src("National Career Service", "https://www.ncs.gov.in/")];
  else if (slug.includes("small-business"))
    sources = [src("Ministry of MSME", "https://msme.gov.in/")];
  else if (slug.includes("pdf"))
    sources = [src("Adobe Acrobat Help: working with PDFs", "https://helpx.adobe.com/acrobat.html")];
  else if (slug.includes("sarkari") || slug.includes("documents-taiyar") || slug.includes("photo-signature") || slug.includes("ghar-baithe"))
    sources = [SOURCE_LINKS.services];
  else if (slug.includes("data-kaise-surakshit") || slug.includes("privacy"))
    sources = [SOURCE_LINKS.cyber, src("MeitY: digital safety guidance", "https://www.meity.gov.in/")];
  else sources = [SOURCE_LINKS.ai];
  return { ...post, sources };
}

export const BLOG_POSTS: BlogPost[] = [
  ...GUIDE_POSTS_F.map(guideSources),
  ...GUIDE_POSTS_E.map(guideSources),
  ...GUIDE_POSTS_C.map(guideSources),
  ...GUIDE_POSTS_D.map(guideSources),
  ...GUIDE_POSTS_A.map(guideSources),
  ...GUIDE_POSTS_B.map(guideSources),
  ...CORE_POSTS.map(reviewCorePost),
];

export const BLOG_CATEGORIES = Array.from(new Set(BLOG_POSTS.map((p) => p.category)));

// Removed thin duplicate posts (2027-01-01 AdSense low-value cleanup): each
// topic is covered by the long guide it now 301-redirects to, so old links
// keep working and no duplicate thin page remains crawlable.
export const BLOG_REDIRECTS: Record<string, string> = {
  "how-indian-small-businesses-can-use-ai-to-save-10-hours-a-week": "small-business-ke-liye-ai-kirana-boutique-aur-local-services-ka-practical-playbook",
  "pan-card-apply-online-in-2026-nsdl-vs-utiitsl-fees-and-timelines": "pan-card-guide-apply-correction-aadhaar-linking-aur-e-pan-download",
  "digital-india-at-10-what-actually-changed-for-the-ordinary-citizen": "digital-india-12-sarkari-apps-aur-portals-jo-aapka-samay-bachaate-hain",
  "how-to-secure-your-upi-8-habits-every-user-should-have": "online-fraud-se-kaise-bachein-upi-kyc-aur-digital-arrest-scams-ki-poori-guide",
  "pdf-summariser-workflows-how-researchers-save-hours-every-week": "pdf-ko-ai-se-kaise-samjhein-contracts-reports-aur-sarkari-documents",
  "prompt-engineering-the-6-patterns-that-actually-work-in-production": "ai-chatbot-se-behtar-jawab-kaise-nikalein-prompting-ka-poora-guide",
  "voter-id-online-name-correction-address-change-and-duplicate-epic": "voter-id-card-kaise-banayein-form-6-se-naya-naam-form-8-se-correction-aur-e-epic-download",
  "ayushman-bharat-pmjay-how-to-check-eligibility-and-find-empanelled-hospitals": "ayushman-card-kaise-banayein-pm-jay-eligibility-check-e-kyc-aur-card-download-ka-poora-tareeka",
  "passport-apply-and-reissue-the-actual-timeline-in-2026": "passport-apply-kaise-karein-fresh-tatkaal-renewal-aur-police-verification",
  "ration-card-online-status-and-correction-state-by-state-basics": "ration-card-mein-naam-jodna-naam-katwana-aur-correction-kaise-karein-documents-aur-poora-tareeka",
};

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

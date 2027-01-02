// Bharat AI Sathi — long-form editorial guides (part C).

import type { BlogPost } from "./blog-posts";

const SLUG_OVERRIDES: Record<string, string> = {
  "How to Use AI in Hindi: A Step-by-Step Guide for Beginners": "ai-ko-hindi-mein-kaise-use-karein-beginners-ke-liye-step-by-step-guide",
  "The Best AI Tools for Students in India: Study, Notes and Exam Preparation (2026)": "students-ke-liye-best-ai-tools-india-mein-padhai-notes-aur-exam-prep-2026",
  "How to Write a Resume with AI: Examples for Freshers and Job Switchers": "ai-se-resume-kaise-likhein-freshers-aur-job-switchers-ke-liye-examples-ke-saath",
  "AI for Small Businesses: A Practical Guide for Kirana Stores, Boutiques and Local Services": "small-business-ke-liye-ai-kirana-boutique-aur-local-services-ka-practical-playbook",
  "Government Schemes Explained: PM Kisan, Ayushman Bharat, PMAY, Mudra and Sukanya Samriddhi": "sarkari-yojanayein-explained-pm-kisan-ayushman-bharat-pmay-mudra-aur-sukanya-samriddhi-ek-jagah",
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

export const GUIDE_POSTS_C: BlogPost[] = [
  G(
    "How to Use AI in Hindi: A Step-by-Step Guide for Beginners",
    "A beginner's guide to asking AI questions, writing messages and learning in Hindi, with examples you can copy and adapt.",
    "Artificial Intelligence",
    "2026-11-12",
    6,
    `Using AI in Hindi does not require perfect English, coding skills or an expensive course. You can write your question in Roman Hindi, in Devanagari, or in a mix of Hindi and English. The most useful place to start is a real, small task: improving an office message, understanding a difficult paragraph, or drafting a polite reply for your shop. Think of AI as an assistant, not as the final authority.

In this guide we will look at a practical method that runs from your first conversation to checking the answer you receive. Bharat AI Sathi's AI Chat (/chat) can be one starting point; whichever tool you use, look at its available options and terms of use first. **Asking questions in Hindi is completely fine**, but giving the right context and protecting private information matter just as much as choosing a language.

## What you can ask AI to do in Hindi

AI is useful for drafting text, summarising, explaining and generating ideas. Suppose you need to submit a leave application at school. You can give the reason, the dates and the recipient, and ask for a simple draft. But do not assume that AI has actually sent the application to the school on your behalf. Drafting something and actually taking an action are two different things.

### Choosing between Roman Hindi and Devanagari

Write in whichever script feels comfortable. In Roman Hindi the same word can be spelled in several ways, so restate anything that might be ambiguous. If the model understood "kal" as yesterday when you meant tomorrow, write the exact date instead. Clarity matters more than the language you choose.

### Do not force a translation of common English words

Keeping everyday words such as bank statement, spreadsheet and interview in English is natural. You can say: explain this in Hindi, but keep the technical terms in English and give their simple meanings. You can also look at the Translator (/translator) for language help; have important legal or medical terminology checked by a qualified person.

## Your first question: always include four things

A good prompt contains the task, the context, the reader and the format of the output. Simply saying "write a good message" may produce a generic reply. Instead, explain what the message is for, who will receive it, which information is confirmed and how short it should be. You do not need a long prompt at the start; two clear sentences can be enough.

- Task: draft a reply to a customer's delivery question.
- Context: the parcel has been dispatched, but the delivery date is not confirmed yet.
- Reader: a Hindi-speaking customer, and the tone should stay respectful.
- Format: three short sentences, with no firm delivery promise.

### A starter prompt you can copy

I need to write a leave message to my manager. The reason is personal work, and I will fill in the dates later. Give me two polite versions in Roman Hindi, and keep each version short. Do not invent a medical reason or an emergency. Where information is missing, use a placeholder in square brackets.

The advantage of this prompt is that it does not give AI permission to invent a false reason. When the output arrives, fill in your dates and check the tone. If you do not normally say "sir", there is no need to keep language that feels forced and formal. The message should sound like you, not like a machine.

## Improve the answer through conversation

The first answer is not the final version. In a follow-up you can say: make this half as long, remove the difficult words, add one example, or state your assumptions first. Rather than giving ten different tasks at once, asking first for an explanation, then an example, and then the final draft is easier for beginners.

If the answer goes in the wrong direction, do not simply repeat the same question. Explain what was wrong: I do not need to understand a personal loan, I need to understand a school scholarship. Starting a new conversation is useful when the old context keeps getting in the way. Repeating the essential facts in every important request also helps.

- Rewrite this explanation at the level of a class eight student.
- First ask me three clarification questions.
- Draft this using only the information I have given you.
- Clearly mark anything you are not sure about as uncertain.

## A straightforward way to check what AI tells you

AI can give a wrong answer in a confident tone. Receiving a fluent reply in Hindi is no guarantee that it is correct. For government eligibility, exam dates, medicines, tax and bank charges, look at official information. If a tool names a source, open that source yourself and check the relevant page and date; do not trust it just because a name was mentioned.

If there is a calculation, cross-check the total with a calculator or spreadsheet. If there is a translation, compare names, numbers, dates and negative words such as "not" against the original. One small missing word can reverse the meaning. Getting a basic explanation of medical symptoms or a legal dispute from AI is different from receiving professional advice.

One useful checking habit is to write down three factual claims from the answer separately. Next to each claim, note where you confirmed it. Do not publish, forward or use anything unconfirmed in an application. Keep the same discipline before sending something to a family WhatsApp group.

## Privacy and safety: what not to share

Do not put an Aadhaar number, OTP, password, bank login, a complete medical report or someone else's private documents into a public AI chat. Use fictional names and masked details when creating samples. Before uploading an office document, check your employer's policy. Deleting a chat does not mean immediate permanent deletion in every service.

If a message written by AI contains a payment link or phone number, do not use it blindly. Compare it with the verified contact details you supplied. If a chatbot asks for an OTP in exchange for a job, a subsidy or a prize, stop the conversation. Understanding a tool's privacy settings, retention policy and permissions is also part of basic digital literacy.

## A simple seven-day practice plan

The aim of practice is not to open a new app every day, but to build a repeatable habit. In a small notebook, write down the task, the prompt, the mistake and the final correction. This will show you which instructions work again and again. Use public material or samples you wrote yourself instead of sensitive content, so that learning does not come at the cost of privacy.

- Day one: have a paragraph you wrote rewritten in simple Hindi.
- Day two: create two versions of a polite reminder.
- Day three: ask for the meaning of a difficult word, with an example.
- Day four: independently check one calculation.
- Day five: improve a vague prompt by adding context.
- Day six: look for unsupported claims in an answer.
- Day seven: save your own reusable prompt template.

After each exercise, ask yourself: would it have been safe to send this output without understanding it? If the answer is no, you have found the right learning point. The speed of AI is useful only when you keep responsibility for editing and checking. Starting slowly can be better than experimenting unnecessarily.

## Conclusion

Using AI in Hindi is not a test of special vocabulary. Start with a clear question, enough context, short follow-ups and independent checking. Protect your privacy and approve the final answer using your own judgement. A good AI workflow is one that makes you more capable, not dependent without thinking.`,
  ),
  G(
    "The Best AI Tools for Students in India: Study, Notes and Exam Preparation (2026)",
    "Useful AI tools for Indian students for study notes, summaries, practice and exam preparation, with the honest limits of each approach.",
    "Education",
    "2026-11-11",
    6,
    `The best AI tool for a student is the one that solves their learning problem, not simply the one that writes the most impressive answer. One student needs to understand a chapter, another needs to organise scattered notes, and another needs practice for an exam. This 2026 guide therefore does not promise a ranking or guaranteed marks; it explains how to choose and use a tool for different tasks.

Free access, file limits, language support and paid plans can change, so confirm the current details on the provider's official page. Bharat AI Sathi's AI Chat (/chat), Translator (/translator) and PDF tool (/pdf) can be related starting points; check the available functions yourself. **Make AI your tutor and practice partner, not a substitute for your own effort.**

## First, define your study problem

Before searching for the best tool, write one sentence: what exactly am I struggling with? If a concept is not clear, a beautifully summarised set of notes will not solve the problem. If you understand the concept but run out of time in exams, you need timed practice. Matching the tool to your learning goal is more useful than following an app's popularity.

### Conversational AI for understanding concepts

You can ask ChatGPT, Gemini or a similar assistant to explain a concept at different levels. Check their current free features and availability on the official product pages. In your prompt, mention your class, board or course and what you already know. Instead of simply saying "explain it simply", ask for an everyday example first, then the definition, and finally one checking question.

### Document tools for source-based notes

Source-oriented tools such as NotebookLM may be relevant, but check the supported files, account requirements and limits first. Generating an answer from a source is still no guarantee of zero errors. Look at the document options available in the PDF tool (/pdf); do not assume a particular upload, OCR or summarisation feature without checking. Missing text in scanned pages can be a particular problem.

### Translation help for language barriers

When reading an English textbook, you can use the Translator (/translator) or another translation service to understand a difficult passage. Keep the original spelling of technical terms alongside, because that is what may appear in the exam paper. Do not simplify a definition so much that its scientific meaning changes. Compare your final notes against the relevant paragraph in the textbook once more.

## A workflow for turning a chapter into useful notes

First, work out the boundaries of the topic from the syllabus and the prescribed textbook. Then provide a short relevant passage; do not upload an entire copyrighted book unnecessarily. Ask AI to pull out headings, key terms and points where confusion is likely. After that, close the book and write a short explanation yourself. If you only read ready-made notes, the difference between understanding and mere recognition can easily slip past you.

A prompt you can copy: Make revision notes from this passage. Use only the information in the source I have given you. Under each main concept, give a short explanation and one self-test question. Do not add anything that is not in the source. Where the text is unclear or incomplete, tell me that I should check the original page instead of guessing.

- Compare every section of the notes with the source chapter.
- Independently check the wording of definitions and formulas.
- Verify diagram labels against your textbook.
- Keep extra claims separate; do not treat them as part of the syllabus.

## Give active recall priority in exam preparation

Getting an answer from AI and remembering that answer in an exam are different skills. Ask the tool to put one question at a time, and do not look at the solution before making your own attempt. When you make a mistake, ask for a hint instead of taking the full answer straight away. A little difficulty in this process is normal; it is what tells you how clear the concept really is.

A prompt you can copy: I am revising this topic. Ask me one question at a time. After my answer, tell me which point is missing, but first give me a chance to correct it. Take the questions from easy to medium. Do not call these real exam predictions; they are only practice questions.

An AI-generated question bank can contain wrong options, unclear answers or topics outside the syllabus. Keep previous papers and official sample papers as your main practice source. Confirm the latest syllabus, exam pattern, application deadlines and admit card notices only on the official portal of the board, university or exam authority. Treating coaching-style confidence as an official announcement is risky.

## How to check maths and coding answers

In maths, an intermediate step can be wrong even when the final answer looks right. Ask AI for the reason behind every transformation, then do the calculation yourself. Pay special attention to units, signs and assumptions. Testing a rule with a numerical example is useful, but one example does not establish a general proof. Clear doubts using the textbook solution or a teacher.

In coding, pasting a ready-made snippet into an assignment without understanding it is weak learning. First explain the problem in your own words, then write pseudocode. Ask the assistant for a code review or an explanation of a bug. Beyond sample inputs, test edge cases such as empty input, duplicate values and invalid data. Never paste passwords, API keys or college system credentials.

## Assignment ethics and private data

Every institution may have a different AI policy. Some courses allow brainstorming, while others restrict its use in assessed writing. Ask your teacher what use is permitted and disclose assistance where required. Treating an AI detector score as a reliable certificate of originality is not wise; keeping your drafts, references and working notes is a more useful habit.

Fake citations are one of the most common risks. Include a made-up book title, author or paper in a bibliography only if you have verified the source yourself. Do not upload classmates' marks, identity cards, phone numbers or private feedback. Students who are minors should follow the relevant rules on account age requirements and parental guidance. Remember to log out on a shared device as well.

## A practical decision on budget and weekly routine

Before taking a paid subscription, try one real chapter with free access. See whether the explanations are useful or whether you have to rewrite every answer. Read the usage caps, renewal terms, cancellation conditions and data policies. A free label does not mean unlimited access, and a paid label does not mean perfect accuracy. There is no need to take a subscription simply because of exam anxiety.

- On Monday, choose the week's topics according to the syllabus.
- In every study session, read and attempt the work yourself first.
- Take AI help only for stuck points or targeted practice.
- At the weekend, give yourself a short self-test without AI.
- Use your list of mistakes to plan the next week's revision.

Measure your progress by questions solved independently, not by pages produced. If you cannot explain a topic without the tool, make the notes shorter and go back to the textbook. There is no need to replace teachers, libraries and peer study groups because of AI; often a combination of them is more practical.

## Conclusion

The best AI setup for a student can be simple: verified study material, one explanation tool and regular self-testing. Check your sources, follow the academic rules and complete important work with your own understanding. AI is useful when your independent understanding grows, not merely when an assignment is submitted faster.`,
  ),
  G(
    "How to Write a Resume with AI: Examples for Freshers and Job Switchers",
    "Resume examples and a step-by-step method for freshers and job switchers, including how to describe projects and experience honestly.",
    "Jobs",
    "2026-11-10",
    6,
    `The hardest part of a resume is often not the layout, but writing about your work in clear and truthful bullets. Freshers have projects but do not know how to describe them; job switchers list their daily responsibilities without making their own contribution clear. AI can help with this editing problem if you give it verified raw material.

This guide is not an introduction to the usual resume sections or design. We will focus on before-and-after rewrites, prompts you can copy, tailoring for a job post and the final check. The examples below are **illustrative samples only**, not the achievements of any real candidate. You can look at Bharat AI Sathi's Resume Builder (/resume) and Career Hub (/career) as related resources.

## Build your evidence bank before rewriting

In a rough document, write what you actually did, which tool you used, in what context you did it, and which result you can verify. For a fresher, a class project, an internship, volunteering and real work in a family business can all be relevant. For a job switcher, work samples and approved performance notes can be useful, but do not copy company secrets.

### Keep facts in three groups

Keep confirmed facts, approximate memories and unknown outcomes separate. If you do not remember how many tickets you handled, do not have AI invent a number. You can describe the result in qualitative language: created a shared log to track pending requests. Not every bullet needs a percentage or a figure in rupees.

A prompt you can copy: I am giving you my real work below. Before rewriting it into resume bullets, ask me five questions about the missing context. Do not invent any achievement, number, tool or responsibility. If no outcome is available, focus on the action and its scope. Keep my contribution and the team's contribution clearly separate.

## Freshers: make weak project lines specific

### Example: a college web project

Before: Made a website in a college project and worked with the team. This line does not make the purpose of the project, the candidate's role or the actual implementation clear. A recruiter cannot tell whether you did the coding, created the design or only gave the presentation. Identifying your own contribution before rewriting is essential.

After: Built a book search interface for a college library project, implemented title filtering with JavaScript and improved empty search handling based on the team's test cases. Use this example only if you really did this work. If a teammate built the database, do not claim the entire application as your own development work.

### Example: volunteer coordination

Before: Organised a college event and improved communication skills. After: Organised volunteer shifts for a college event in a shared spreadsheet and drafted shared update messages for schedule changes. The new line shows real behaviour instead of an abstract quality. If you have a verified number for attendance or participants you can add it; otherwise the line is specific even without a number.

Another prompt you can copy: Make three concise bullets from these project notes. Keep one main action in each bullet. Write team leadership only if the notes contain evidence of it. Do not turn a beginner-level contribution into senior-level architecture language. At the end, tell me which implementation details I should be able to explain in an interview.

## Job switchers: turn responsibilities into contributions

### Example: customer support work

Before: Handled customer queries and made reports. After: Logged customer enquiries by issue type, escalated unresolved cases to a supervisor and maintained a pending list for shift handover. This rewrite shows process and ownership without adding a fake satisfaction score or response-time improvement.

### Example: operations and accounts support

Before: Managed invoices and vendors. After: Matched vendor invoices against purchase records, flagged mismatched entries for review and updated the payment follow-up sheet. If you did not have approval authority, writing "approved payments" would be misleading. Verbs such as assisted, reviewed and approved show different levels of responsibility.

AI sometimes gives routine work exaggerated language such as transformed, revolutionised or spearheaded. Simple verbs can be more credible: checked, drafted, tracked, tested, reconciled. In a career switch, show your transferable skills, but do not turn your old role into a new designation. Sales support experience is valuable; there is no need to turn it into imaginary product manager experience.

## Create a targeted version for every job post

Turn the job description into a list of requirements: essential skills, daily work, preferred experience and application instructions. Then choose the matching facts from your evidence bank. Treat a skill with no evidence as a gap. Instead of giving AI the job of keyword stuffing, ask it to improve the order and wording of relevant experience.

A prompt you can copy: Here is a job description and my verified experience notes. Against each main requirement, write the matching evidence or "no evidence". Suggest bullets only for supported requirements. Do not copy the wording of the job post. Do not add a skill I do not have to the skills section, and list the missing requirements separately as learning gaps.

Suppose one operations role emphasises spreadsheet tracking and another emphasises customer communication. In the first version, put the reconciliation and tracking bullets at the top; in the second, put query handling and escalation first. The facts stay the same while the emphasis changes. Inventing your entire career history again for every application is not tailoring. Give priority to the file format and submission instructions the employer has asked for.

## Put the final wording through an interview test

Read every rewritten bullet aloud and ask three questions: what exactly did I do, how did I do it, and what is the evidence? If you cannot explain it, simplify the bullet. Do not keep a technical term just because it sounds impressive. An interviewer may ask for a practical example related to that term.

You can give anonymised bullets in AI Chat (/chat) and ask for mock follow-up questions. Remove the company name, client details and confidential values. Use this prompt: Looking at these bullets, write the clarification questions an interviewer is likely to ask. Do not invent answers for me. Identify claims that are unclear or overconfident and suggest safer alternatives.

## Final checklist before submitting

Look at the options available in the Resume Builder (/resume), but open and check the final exported file yourself. A tool's score is no guarantee of an interview or ATS selection. Keeping one master resume and a clearly named version for each application is useful. That way, when a recruiter calls, you will know which version you sent to which company.

- Every number has a reliable source or a private record behind it.
- A team result has not been written as a personal achievement.
- Dates, designation and education match your documents.
- Required keywords have been used only for real skills.
- Contact details and whether the file opens have been checked manually.
- Text has been copied out of the PDF to check the reading order.
- You can give a concrete example for every bullet in an interview.

In the final pass, check consistency along with spelling: present tense for your current role and past tense for completed work, where appropriate. Ask a friend or mentor for a plain-language review. If they cannot understand your contribution, make the sentence shorter and more specific instead of adding more adjectives. Honest clarity is the most useful editing priority in a resume.

## Conclusion

The way to write a strong resume with AI is not to invent fake achievements, but to give verified work clear language. Build an evidence bank, rewrite the examples to fit your real situation, change the emphasis for the job post and check the final version against the checklist. Every line should be one you can explain with confidence in an interview.`,
  ),
  G(
    "AI for Small Businesses: A Practical Guide for Kirana Stores, Boutiques and Local Services",
    "Practical AI uses for small Indian businesses: customer replies, offers, posters, invoices and daily records, with cost and privacy checks.",
    "Artificial Intelligence",
    "2026-11-09",
    6,
    `In a kirana store, a boutique or a local repair service, the useful role of AI is not a glamorous one. The real work is usually drafting replies to repeated questions, writing clear copy for a festival offer, organising invoice details and making stock notes readable. Instead of replacing the owner, AI can help with small everyday writing and organising tasks.

In this guide we will start with low-risk workflows. Look at Bharat AI Sathi's AI Chat (/chat), Poster Maker (/poster-maker) and Invoice generator (/invoice) as related tools, but check the current options and terms yourself. **The owner must approve every draft before it reaches a customer**; a mistake made by AI can still become the business's responsibility.

## First, make one verified business information sheet

Keep the business name, opening hours, delivery area, return policy, available services and verified prices in one simple sheet. Writing an update date next to every entry is useful. Give AI only this approved information. If the delivery time for blouse stitching depends on each order, do not write a fixed deadline in the sheet. State anything that needs confirmation clearly, as a condition.

### A WhatsApp reply workflow for a kirana store

A customer asks whether an item is available or whether delivery is possible. Have AI produce only a draft, and give the final answer on stock after looking at the actual shelf or register. Prompt: Write a polite reply to this enquiry in Roman Hindi. Availability still has to be checked. Do not repeat the customer's name or address. Do not add a delivery time, a discount or a request for payment without confirmation.

Starting with a manual copy-and-send workflow is safer. Drafting in AI Chat is not a claim of automatic integration with WhatsApp. If you ever use external automation, understand the platform policies, customer consent and the process for correcting a wrong message. Instead of uploading a customer's entire chat history, anonymise only the minimum relevant question and use that.

### Order clarification for a boutique

In a boutique, measurements, fabric and trial dates can be sensitive or subject to change. You can have AI make a checklist: design reference received, whether the customer or the shop will provide the fabric, and whether the fitting appointment is confirmed. Do not paste a customer's body measurements into a public chat. State clearly in the reply whether the appointment is proposed or confirmed, otherwise unnecessary disagreement can follow.

### Quotation replies for local services

A repair technician or home service provider can draft a general pre-inspection reply with AI. Write in the prompt that the final quote will depend on the site inspection and the availability of parts. Do not let AI add an imaginary warranty, a fixed repair success or a guaranteed arrival time. Explaining the difference between an estimate and the final approved bill to the customer is important for trust.

## Festival posters: the offer first, then the design

Before making a poster, take the real business decision on the offer: which item it applies to, for how many days, what the exclusions are and what the stock condition is. Asking AI for an attractive headline is easy, but a vague offer can bring customer complaints. Check the options available in the Poster Maker (/poster-maker) and manually verify the phone number, address, dates and spelling in the final creative.

A prompt you can copy: Give me three short headline options for our boutique's festival announcement. Do not invent a discount percentage. Keep placeholders for the offer details. The tone should be warm, with no false urgency or claims such as a guaranteed best price. At the end, give me a short checklist of the business information I need to confirm.

- The price and offer have been approved by the owner.
- Validity and exclusions are clearly readable.
- You have permission or the right to use the photo.
- Contact details and shop hours are current.
- The language is natural for your customer base.

## Invoices: do not treat AI as an accountant

Look at the invoice workflow available in the Invoice generator (/invoice). Fill in the business details, item descriptions, quantities and approved rates from reliable records. AI can turn rough service notes into clear descriptions, but whether tax applies, the GST treatment and mandatory fields should not be guessed. Confirm the relevant compliance with an accountant or a qualified adviser.

If a customer has paid an advance, match the amount against the payment record. Calculate the subtotal, discount, applicable tax and balance independently. Do not treat a total written by AI as final proof. Keep a consistent process for invoice numbering and corrections so that staff do not send a duplicate bill. There is no need to give a customer's bank details or unnecessary identity information in a prompt.

One practical daily routine is this: staff write a rough order note, the owner verifies the details, and then the invoice draft is prepared. Before sending, check item names and units. A mismatch between kilogram and packet, or per piece and per pair, may look small but can create a payment dispute. Keep the final invoice copy in your authorised business records.

## Keep Google Business Profile posts factual

You can take caption ideas from AI for posting on Google Business Profile. Access to manage the profile and the actual step of posting are separate; a drafted caption does not publish itself. Check the current content policies and available post options on Google's official help pages. Information about seasonal hours or a temporary closure should match the real schedule.

Prompt: Our repair shop will remain closed on Sunday. Regular hours will resume from Monday. Give me a short draft of this update in Hindi and English. Do not invent any extra service, discount or location detail. Acknowledge the inconvenience to customers politely, but do not promise emergency support because it is not available.

Avoid fake customer reviews, invented testimonials and claims against competitors. When replying publicly to real customer feedback, do not reveal private order details. For a negative review, acknowledge the problem and offer a private channel for resolution instead of replying defensively. Promise a refund or replacement only when the business has approved it.

## Inventory notes: clean up the text, verify the stock

AI can help organise the wording of handwritten or rough stock notes, but check the available input features first. Actual quantities should be confirmed from the register, the billing system or a physical count. Having it fill in a missing unit, a duplicate item or an unclear product variant by guessing is dangerous. Do not treat a ready-made summary as a substitute for source records when making inventory decisions.

- Note the exact item name and size separately.
- Keep damaged stock and saleable stock separate.
- Write "recheck" against any unclear quantity.
- Send a supplier order only after the owner's approval.

## A sensible approach to cost and rollout

Free tools may have usage caps, watermarks, export restrictions or other conditions; confirm the current details on official pages. Before taking a paid plan, test one workflow manually for a few days. Beyond the subscription, staff training, editing time and privacy controls are also costs. Do not treat the sheer number of messages produced as productivity.

In a notebook, note the task, the time taken to draft, the time taken to correct and the final problem. If AI drafts repeatedly add wrong prices, fix the prompt and the source sheet. Keep human review in place before increasing automation for sensitive billing or customer disputes. Teaching one staff member the approved templates first can be easier than giving new tools to the whole shop.

## Conclusion

The best use of AI in a small business is clear drafts and organised information, not unchecked promises. Start work from a verified sheet, share as little customer data as possible and approve every external message. Add the next workflow only once one useful workflow has become reliable. The trust in your business is worth more than any ready-made shortcut.`,
  ),
  G(
    "Government Schemes Explained: PM Kisan, Ayushman Bharat, PMAY, Mudra and Sukanya Samriddhi",
    "A plain-language introduction to major Indian government schemes, who they help, and where to check eligibility on official portals.",
    "Government Services",
    "2026-11-08",
    6,
    `PM Kisan, Ayushman Bharat, PMAY, Mudra and Sukanya Samriddhi are meant for different needs. One is linked to income support for farming families, another to hospital treatment for eligible families, and others to housing, business loans or savings for a girl child. Treating them all as the same kind of free-money scheme is the first mistake. Check eligibility and the application route only after understanding which scheme is the right one.

**Bharat AI Sathi is not a government website.** You can look at Government Services (/gov) and the Eligibility Checker (/gov/eligibility) for starting information, but their output is not official eligibility approval. Scheme rules, benefits, income limits, dates, documents and local implementation can change. Before applying, it is essential to verify the current conditions on the relevant official portal and with an authorised office.

## PM Kisan: for eligible landholding farmer families

The broad purpose of PM-KISAN is to give financial income support to eligible landholding farmer families. Not every farmer is automatically eligible; the definition of the family, land records and exclusion categories matter. Farming rented land, or farming on someone else's land, does not by itself establish beneficiary status. Check your particular situation against the current official guidelines.

### Documents and the official application route

Aadhaar, bank account details, a mobile number and landholding records are generally relevant. See the exact document list and verification process on the PM-KISAN portal, pmkisan.gov.in. Follow the current instructions on the official portal for New Farmer Registration, beneficiary status and e-KYC. If needed, take help from an authorised CSC or the local agriculture office, and keep the receipt safe.

Common mistakes can include a name mismatch between Aadhaar and the bank account, an old land entry and incomplete mandatory verification. If a payment does not arrive, making a new duplicate registration straight away is not the solution. First look at the status and the reason for rejection or pending verification. Do not trust an agent's claim of a guaranteed instalment, and enter any OTP yourself.

## Ayushman Bharat: understanding PM-JAY and health coverage

Ayushman Bharat has different components; the focus here is on the Pradhan Mantri Jan Arogya Yojana, or PM-JAY. It provides health assurance support to eligible beneficiaries for covered treatment in empanelled hospitals. That does not make every bill at every hospital automatically free. Eligibility routes, covered packages and state arrangements should be understood from official information.

### The route for eligibility and hospital verification

Reach authorised beneficiary services through the National Health Authority's official site, nha.gov.in, and the PM-JAY portal, pmjay.gov.in. Identity proof, family details and the applicable eligibility documents may be asked for. Also check the current provisions and onboarding route that apply to senior citizens on the official portal; do not apply an old general eligibility list to every case.

Before going to a hospital, verify its empanelment and the relevant treatment package. Ask the Ayushman desk or an authorised help channel about the required documents and the approval process. A common mistake is to treat the card as an unrestricted reimbursement card, or to assume coverage at a non-empanelled facility. Do not delay treatment in an emergency; clarify the available options with the medical team and official help.

## PMAY: the urban and rural housing routes are different

The Pradhan Mantri Awas Yojana is a scheme linked to the housing needs of eligible families. PMAY-Urban 2.0 and PMAY-Gramin have different eligibility conditions, implementation and support routes. It is not right to think of the benefit as a fixed cash amount paid into every applicant's bank account. The process can change depending on location, family circumstances and the applicable component.

### Documents and where to start

Urban applicants should see the current instructions on the official PMAY-U portal, pmay-urban.gov.in, and its linked authorised application channels. Rural applicants should understand the selection and verification process through the PMAY-G portal, pmayg.nic.in, and the gram panchayat or block office. Aadhaar, family details, bank information, income-related documents and applicable property or land records may be relevant; confirm the exact list through the official route.

Common mistakes include mixing up the urban and rural processes, hiding information about ownership of an existing house and giving incorrect family details. Submitting an application is no guarantee of allotment or sanction. Understand the role of local verification and official lists in rural identification. Be careful of anyone who promises a guaranteed house in return for a payment to a middleman.

## Mudra: it is a business loan, not a free grant

The Pradhan Mantri Mudra Yojana is linked to institutional loans for eligible small business activities. Its broad purpose is to give income-generating micro enterprises access to finance. A loan has to be repaid. Check the current details of category limits, permitted activities and eligibility in the official guidelines; do not treat an old social media chart as the final rule.

See the scheme information on the official MUDRA website, mudra.org.in, then confirm the application process with a participating bank or authorised lending institution. Identity and address proof, business details, bank statements, the proposed use of funds and applicable registration documents may be asked for. The lender carries out a credit assessment; it is essential to understand the interest, tenure and charges in the sanction documents.

Common mistakes are giving weak business estimates, ignoring repayment capacity and treating the loan as a subsidy. Do not put fake sales or profit figures in a business plan. Do not make a payment to an unknown private UPI account in the name of processing. Read the written terms and ask what the total repayment will be and what conditions apply if you are late.

## Sukanya Samriddhi: a savings account for a girl child

The Sukanya Samriddhi Account is a small savings option linked to the future savings goals of an eligible girl child. It is not an immediate scholarship or a wallet that can be withdrawn from freely. Rules on the guardian, the age for opening the account, deposits, withdrawals and maturity apply. Confirm the current interest rate and deposit conditions from India Post or the relevant government small savings notifications.

See the Sukanya Samriddhi information on India Post's official website, indiapost.gov.in, or ask an authorised post office or participating bank about the account opening process. The girl's birth certificate, the guardian's identity and address proof, photographs and the account form are generally relevant. Go only after confirming the exact KYC requirements and current forms with the institution.

Common mistakes include taking documents along without checking age eligibility, forgetting the deposit rules and assuming the money is available for short-term expenses. Understand the withdrawal and closure conditions first. Tax treatment can depend on personal circumstances and current law; do not make an investment decision just by looking at a marketing message. Keep your own liquidity needs in mind as well.

## A shared safety checklist before applying

First, write down your need: support, treatment, a house, a loan or long-term savings. Then look at the date of the official information and ask the relevant office about any unclear point. Type the portal address into the browser yourself, or navigate from a ministry's verified website. Treating a search ad, a forwarded message or a similar-looking domain as official is not safe.

- Check spelling consistency across Aadhaar, bank records and the application.
- Share only the documents that are needed, not unnecessary copies.
- Do not leave original documents or blank signed forms with an agent.
- Keep the application number, acknowledgement and authorised payment receipt.
- Do not tell any helper your OTP, PIN or passwords.
- First understand the official reason for a rejection or pending status.

If you do not understand a portal's process, take authorised help and look at the submitted details yourself. An eligibility result from an information website is not a sanction letter. When filling in a form on behalf of a family member, take their consent and check the bank details again. A duplicate application or a false declaration can make future verification harder.

## Conclusion

Think of these five schemes not as one list, but as tools for different financial and social needs. Bharat AI Sathi is not a government website and does not guarantee approval. Verify the current rules on official portals, match your documents and use the authorised application route. Correct information and careful checking are more useful than a form submitted in a hurry.`,
  ),
];

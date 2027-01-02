// Bharat AI Sathi — long-form editorial guides (part E).
// Each article is 1,000+ words, written for Indian readers, with
// H2 (##) and H3 (###) structure in clean, natural English.

import type { BlogPost } from "./blog-posts";

const SLUG_OVERRIDES: Record<string, string> = {
  "UPI Payment Failed but Money Was Deducted? Refunds, Complaints and Wrong Transfers Explained": "upi-payment-fail-ho-gaya-par-paise-kat-gaye-refund-complaint-aur-galat-upi-transfer-ka-poora-tareeka",
  "Government Job Online Form Checklist: Photo, Signature, Fees and Final Checks": "sarkari-naukri-ka-online-form-bharne-ki-poori-checklist-photo-signature-fees-aur-final-submit-se-pehle-jaanch",
  "12 Google Sheets and Excel Formulas for Shop, Office and Household Accounts": "google-sheets-aur-excel-ke-12-formulas-jo-dukaan-office-aur-ghar-ka-hisaab-aasaan-karein",
  "How to Choose a Career After Class 10 and 12: Streams, Courses and Entrance Exams": "10th-aur-12th-ke-baad-career-kaise-chunein-stream-course-aur-entrance-exams-ki-seedhi-guide",
  "How to Secure Your Gmail, WhatsApp and Bank Accounts: Passwords and Two-Step Verification": "gmail-whatsapp-aur-bank-account-ko-hack-hone-se-kaise-bachayein-strong-password-aur-two-step-verification-guide",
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

export const GUIDE_POSTS_E: BlogPost[] = [
  G(
    "UPI Payment Failed but Money Was Deducted? Refunds, Complaints and Wrong Transfers Explained",
    "What to do if money is deducted even though a UPI payment failed, how refunds and complaints work, and what to do after a wrong UPI transfer.",
    "Finance",
    "2026-11-22",
    7,
    `UPI has made everyday payments very easy, but sometimes an awkward situation arises: the screen shows "Failed" or "Pending", yet a bank SMS tells you that money has been deducted from your account. The first time this happens, it can be worrying. The good news is that in most failed transactions, the money comes back on its own. In this guide, we will look at how long it makes sense to wait in each situation, where and how to complain, and what to do if money goes to the wrong UPI ID.

One important point right at the start: if any call, SMS or social media account asks you to enter your UPI PIN or OTP, or to "approve a collect request", in the name of a refund, understand that it is fraud. You never need to enter a PIN to get your money back.

## First, understand which category your transaction falls into

Every problem has a different solution, so first identify your case.

### 1. Failed, but money was deducted from your account

This is the most common case. The payment stops midway because of a network or bank server problem. In such cases, the system usually returns the money automatically. Under the RBI's turnaround-time rules for failed transactions, if your account was debited in a UPI payment but the other side was not credited, the auto-reversal should normally happen by the next working day (T+1). There is also a provision for compensation from the bank if there is a delay. Rules can change over time, so check the current information on the RBI or your bank's website.

### 2. Pending or "processing"

Pending means the final status has not been decided yet. Do not repeat the same payment again and again during this period, or both payments could succeed. Wait a few hours, or until the next working day, for the status to update. If you are with a shopkeeper, ask them to check their app or bank statement as well.

### 3. Success, but the merchant says the money has not arrived

If your app shows Success and a UTR/UPI reference number has been generated, give that number to the merchant. Very often the money has already reached the merchant's account; only their notification is delayed.

### 4. Money sent to the wrong UPI ID or number

This is not a failed transaction. The money has correctly reached another person, so there is no auto-reversal. This needs the other person's consent and the bank's help. The steps for this are given separately below.

## What to do immediately: the first 10 minutes checklist

- Go to the transaction history in your app, check the status and take a screenshot.
- Note down the UPI transaction ID or UTR number. This is a 12-digit reference.
- Keep the bank's debit SMS or statement entry safe.
- Write down the date, time, amount, and the name or UPI ID of the person you sent it to.
- Before repeating the same payment, make sure the first one has actually failed.

This information will be useful in every complaint that follows. Without a UTR, it is difficult to track a complaint.

## Where to complain: the right order

Before going straight to the RBI, it is important to follow a set order. Always take a complaint number at every level.

### Step 1: Inside the UPI app

In almost every UPI app, tapping a transaction shows an option such as "Help", "Raise dispute" or "Report issue". Complaining from there is the fastest route, because all the transaction details are attached automatically. Keep the complaint reference number safe.

### Step 2: At your bank

File a written complaint with the customer care, net banking complaint section or branch of the bank account from which the money was deducted. Clearly write the UTR number, date and amount. Use only the numbers given on the bank's official website or passbook. Do not trust a "customer care number" shown in a Google search, because fraudsters plant fake numbers there.

### Step 3: NPCI's UPI complaint section

NPCI's official website (npci.org.in) has dispute-resolution information and a complaint form for UPI. If the app and the bank do not resolve it, you can register a complaint here with the transaction details.

### Step 4: RBI Ombudsman

If the bank has not replied to your complaint within 30 days, or you are not satisfied with the reply, you can complain under the RBI's Integrated Ombudsman Scheme at cms.rbi.org.in. A copy of the complaint you first gave the bank and its reference number will help here. This service is free; you do not need to pay any agent for it.

## Money went to the wrong UPI ID: what to do

Acting quickly is the most important thing.

1. If you know the person, contact them directly and politely ask for the money back. Many times people return it themselves.
2. Register a complaint on that transaction in your UPI app and choose "sent to wrong account".
3. Inform your bank immediately in writing. The bank can contact the other bank, but returning the money usually depends on the other person's consent.
4. If the other person refuses, or the matter looks like fraud, take advice from the bank and, if needed, the police.

The plain truth is that there is no guarantee of getting money back in a wrong transfer. Prevention is therefore the best cure.

## If this is fraud, not a failed transaction

If someone tricked you into making a payment, money left your account without your knowledge, or you were made to enter a PIN in the name of a "refund", this is cyber fraud. In that case, immediately call the national cyber crime helpline on 1930 and register a complaint at cybercrime.gov.in. Also ask your bank to block your card/UPI. The sooner you report it, the better the chance of stopping the money.

## 8 habits to stay safe in future

- Always read the registered name shown on the screen before sending money.
- Before sending a large amount to a new person, send ₹1 first to confirm.
- A QR code is scanned only to send money; scanning or entering a PIN is never needed to receive money.
- Never accept an unknown "collect request".
- Keep one bank account with a limited balance for UPI.
- Keep your apps and phone software updated.
- Keep your screen lock and app lock switched on.
- Take customer care numbers only from the official app or website.

## How Bharat AI Sathi can help

If you find it difficult to write a written complaint or follow-up email to your bank, Bharat AI Sathi's Letter Writer (/letter) or AI Chat (/chat) can prepare a clean draft from your details. Put only the necessary information in the draft: the date, amount, UTR and your name. Never write your UPI PIN, card number, CVV or OTP in any AI tool, chat or form. Read the final draft yourself and send it only through the bank's official channel.

## Conclusion

In most failed UPI payments, the money comes back on its own; you just need a little patience and the right records. If the money still does not arrive after the time limit, follow the order of app, bank, NPCI and then RBI Ombudsman, and keep the reference number safe at every step. Wrong transfers and fraud are different matters, so act immediately in those cases. The biggest protection is remembering this: a PIN is never needed to get your money back.`,
  ),
  G(
    "Government Job Online Form Checklist: Photo, Signature, Fees and Final Checks",
    "A complete checklist for online government job forms: photo and signature size, fee payment, document uploads and checks before final submission.",
    "Jobs",
    "2026-11-21",
    7,
    `Months go into preparing for a government job, but sometimes one small mistake — the wrong category, a blurred photo or an incomplete fee payment — can undo all that hard work. An online application form looks simple, but every recruitment has its own rules. This guide is a practical checklist that applies to most recruitment forms, such as SSC, Railways, banking, police, teaching or state PSC exams. Always confirm the specific rules for each exam from its official notification; the points here are only a general method.

## Step 1: Read the full notification, not just the headline

Before filling in the form, download the official notification PDF and read it carefully. A social media post or a coaching summary is not enough, because important conditions can be left out of it.

### Look for these things in the notification

- The last date, and the separate last date for paying the fee (the two are often different).
- The age limit, and the date as of which age is calculated.
- The educational qualification, and the date by which the result must be declared.
- Age relaxation and fee relaxation by category.
- The size, format and dimensions of the photo, signature and other documents.
- The rules for choosing an exam centre, and how many choices you get.
- Whether a correction window will be provided or not.

Write a short summary of your eligibility on paper. If any condition is unclear, look at the helpdesk number or FAQ section given in the notification.

## Step 2: Apply only from the official website

Every year, fake websites and fake links spread that look exactly like government portals. Match the website address against the notification PDF. A government portal's domain is usually gov.in or nic.in, but some recruitment bodies also use their own separate official domains, so the link given in the notification is the most trustworthy. Do not click a "direct apply" link that arrives on WhatsApp.

## Step 3: Keep your documents ready in advance

Searching for documents while filling in the form can cause the session to time out. Make a folder and keep everything ready beforehand.

### Documents usually required

- Class 10 marksheet or certificate (for your name and date of birth).
- Marksheet/degree of your highest qualification.
- Category certificate (SC/ST/OBC/EWS) — validity and format as per the notification.
- Domicile certificate, PwBD or ex-serviceman certificate, if applicable.
- Aadhaar or another photo ID.
- An active mobile number and email ID that you operate yourself.

One important point: OBC (non-creamy layer) and EWS certificates often have a condition tied to a specific financial year or date. An old certificate may not work. Always check the format given in the notification.

## Step 4: Prepare your photo and signature correctly

Photo and signature mistakes are the biggest cause of rejection. Every recruitment has a different size, so do not go by any memorised number; follow only the size (in KB) and dimensions given in the notification.

### Keep these in mind for the photo

- A recent colour photo with a clean white or light-coloured background.
- Face straight, eyes open, and no reflection if you wear glasses.
- Do not use a selfie or a filtered photo.
- Some forms require your name and the date to be written on the photo — check the notification.

### Keep these in mind for the signature

- Sign on white paper with a black or blue pen.
- Writing your name in capital letters is usually not accepted as a signature.
- You will have to sign the same way later in the exam hall and at joining, so use your real signature.

To increase or reduce an image's size, you can look at the image utility tools in Bharat AI Sathi's tools section (/tools). After resizing, zoom in on the photo and check that the face has not become blurred.

## Step 5: Registration and filling in the form

### Name and date of birth

Write your name exactly as it appears on your Class 10 certificate. Even a small spelling difference can cause trouble during document verification. Fill in your date of birth carefully in DD/MM/YYYY format.

### Category and relaxation

Choose only the category for which you hold a valid certificate. Choosing the wrong category can get your form rejected later, even if you pass the exam.

### Exam centre and post preference

Fill in your centre and post preferences thoughtfully. In many exams, these cannot be changed after submission.

### Keep your registration number safe

Write down or screenshot the number and password you receive after registration. You will need them for the admit card and the result.

## Step 6: Paying the fee

- Pay only through the official payment gateway given inside the form.
- Pay when your network is good; do not refresh the page midway.
- Do not close the page until the status shows "Success" after payment and you receive a transaction ID.
- If money was deducted but the status is pending, do not pay again immediately. Look for a "verify payment" or "payment status" option on the portal, or contact the helpdesk.

Do not wait for the fee deadline. On the last day the server is crowded and the chance of a failed payment increases.

## Step 7: The 10-point check before final submission

1. Your name, parents' names and date of birth match your certificate.
2. Category, gender and PwBD status are correct.
3. Qualification and marks have been entered correctly.
4. Photo and signature are in their correct places, not swapped.
5. Mobile number and email are correct.
6. Exam centre choice is correct.
7. Post preferences are in the correct order.
8. Fee status shows Success.
9. You have saved a PDF of the preview page.
10. You have downloaded the confirmation page after final submission.

Do not scroll through the preview in a hurry. Read every field aloud once — that makes mistakes easier to catch.

## Step 8: What to do after submitting

- Take two printouts of the confirmation page and fee receipt and keep them safe.
- Keep watching for updates arriving by email and SMS.
- If a correction window opens, make changes only if needed, and carefully.
- Keep checking the official website for the admit card date.

To keep a list of all your applications in one place, you can look at Bharat AI Sathi's Government Hub (/gov). Before sharing your Aadhaar number, bank details or password with any online service, understand where and why it is being stored.

## Beware of fraud

Anyone who promises a "guaranteed job" or a "setting" in exchange for money is running a scam. Government recruitment fees are paid only on the official portal. If you receive such a call or message, report it at cybercrime.gov.in or on the 1930 helpline.

## Conclusion

Filling in a government job form is not difficult; it just needs attention and preparation. Read the full notification, keep your documents ready in advance, prepare your photo and signature as per the notification, and check every field before final submission. Do not wait for the last day. A form filled in correctly once is what carries your hard work into the exam hall.`,
  ),
  G(
    "12 Google Sheets and Excel Formulas for Shop, Office and Household Accounts",
    "Twelve useful spreadsheet formulas for everyday accounts, stock, totals and reports, explained with simple Indian examples.",
    "Productivity",
    "2026-11-20",
    8,
    `Many people think of a spreadsheet as just a big table in which numbers are written. But once you learn a few basic formulas, that same sheet can do your accounts by itself: a day's sales, a month's expenses, staff attendance or a class's marks. In this guide we will look at 12 formulas that work almost identically in Google Sheets and Microsoft Excel, with a real-life example for each one. You do not need to know coding — you just need a little practice.

## 3 basics before you start

### Understand cell addresses

Every cell has an address, such as A1 (column A, row 1). A range means a group of cells, such as A2:A31, meaning from A2 to A31.

### Every formula starts with =

If you type =SUM(B2:B10) in a cell, the sheet will treat it as a formula. Without the =, it is just text.

### Keep your data clean

Keep only one kind of data in one column: only dates in the date column, only numbers in the amount column. Instead of typing "₹500" as text, type 500 and add the ₹ through formatting. Without clean data, no formula will work correctly.

## Formulas for everyday accounts

### 1. SUM — the total

Example: column B holds a full month of daily sales. =SUM(B2:B31) will give you the total for the whole month. When you add a new day, the total updates by itself.

### 2. AVERAGE — the average

=AVERAGE(B2:B31) tells you how much was sold on an average day. The same formula is useful for working out a student's average marks.

### 3. MAX and MIN — the highest and the lowest

=MAX(B2:B31) tells you the best day's sales, and =MIN(B2:B31) the weakest day's. This helps you understand on which days you should run offers.

### 4. ROUND — fixing decimals

After GST or a discount, an amount can come out as something like 1,234.5678. =ROUND(C2, 2) will round it to two decimal places. If you want a whole number in rupees, use =ROUND(C2, 0).

## Formulas with conditions

### 5. IF — a yes-or-no decision

Example: column C holds a student's marks, and 33 is needed to pass. =IF(C2>=33, "Pass", "Fail"). In a shop, =IF(D2<10, "Order stock", "OK") will tell you which item's stock is running low.

### 6. COUNTIF — counting with a condition

A staff attendance sheet has P and A written in it. =COUNTIF(B2:AF2, "P") tells you how many days that person attended in the month. To count how many children in a class passed: =COUNTIF(D2:D50, "Pass").

### 7. SUMIF — adding with a condition

In a household budget, column A holds the category (groceries, electricity, petrol, medicine) and column B holds the amount. =SUMIF(A2:A100, "Petrol", B2:B100) will add up the whole month's petrol expense. In a shop, the same formula helps you pull out "Cash" and "UPI" sales separately.

### 8. COUNTIFS and SUMIFS — more than one condition

If you want "sales made by UPI in November", you need more than one condition. A formula such as =SUMIFS(C2:C500, B2:B500, "UPI", A2:A500, ">="&DATE(2026,11,1)) applies two conditions together. Practise first on small data, then apply it to large data.

## Lookup formulas

### 9. VLOOKUP — finding a value in a table

Suppose Sheet2 lists item names and rates. While making a bill, =VLOOKUP("Sugar", Sheet2!A2:B100, 2, FALSE) will give you the rate for sugar. The final FALSE means an exact match — forgetting it can bring up the wrong rate.

### 10. XLOOKUP — the newer, easier form of VLOOKUP

Newer Excel and Google Sheets also offer XLOOKUP: =XLOOKUP("Sugar", Sheet2!A2:A100, Sheet2!B2:B100, "Not found"). With this you do not need to count column numbers, and if the item is not found, your own message is shown. If XLOOKUP does not work in your version, use VLOOKUP.

## Formulas that clean and shorten data

### 11. UNIQUE — removing duplicates

If the same name has appeared many times in a customer list, =UNIQUE(A2:A500) will show each name once. This tells you how many distinct customers you actually have.

### 12. FILTER — a list based on a condition

=FILTER(A2:C500, C2:C500>5000) will show only the rows where the amount is more than 5,000. This is very useful for viewing large orders or large expenses separately. UNIQUE and FILTER work in Google Sheets and newer Excel versions.

## Bonus: small useful tricks

- =TODAY() gives today's date. To count the days until a due date, use =D2-TODAY().
- =TRIM(A2) removes extra spaces before and after a name, so lookups work correctly.
- =PROPER(A2) turns "ramesh kumar" into "Ramesh Kumar".
- Use Data Validation to allow only listed options (such as Cash/UPI/Card) in a column, so spelling mistakes do not creep in.
- "Freeze" the header row so column names stay visible even when you scroll down.

## Common mistakes that make a formula give the wrong answer

### Numbers stored as text

Sometimes after copy-pasting, numbers stick to the left and SUM does not add them. Set the column format to "Number" or remove extra spaces.

### The range shifting when copied

When you drag a formula down, the range shifts too. If a rate table must stay fixed, add $ signs: Sheet2!$A$2:$B$100.

### Merged cells

Merged cells look good but spoil formulas and sorting. Avoid them in a data sheet.

## How to get a formula made with AI

If you do not know a formula's name, write in simple language in Bharat AI Sathi's AI Chat (/chat): "Column A has the category and column B has the amount. I want the total for petrol only. Tell me the Google Sheets formula." The AI will explain the formula and what it means. Test it first on small data of 5–10 rows and match it against a manual calculation. You can also look at the Data Analyzer (/data-analyzer) to understand your data. Do not paste a full sheet containing customers' phone numbers, bank details or anyone's personal information into any AI tool; column names and example values are enough.

## Conclusion

Just five formulas — SUM, IF, COUNTIF, SUMIF and VLOOKUP — handle 80% of everyday accounts. Learn the rest when you need them. Keep your data clean, test on small examples and add one new trick every month. Within a few weeks, your spreadsheet will become your most trustworthy accountant.`,
  ),
  G(
    "How to Choose a Career After Class 10 and 12: Streams, Courses and Entrance Exams",
    "A clear guide to choosing a stream and course after Class 10 and 12, with entrance exams and the questions to ask before deciding.",
    "Education",
    "2026-11-19",
    8,
    `After the Class 10 and Class 12 results, one question echoes through the house: "What next?" The neighbour's son became an engineer, a relative's daughter is preparing to be a doctor, and a friend is joining some other course. Amid all these voices, making your own decision feels difficult. The purpose of this guide is not to tell you one "best career", because no such career is best for everyone. We will give you a straightforward method so you can decide thoughtfully, looking at your interest, ability, expenses and opportunities.

## First understand yourself, then the course

### Ask yourself three questions

1. In which work do I lose track of time? (For example, making things, talking to people, doing calculations, writing, drawing, machines.)
2. Which subject do I enjoy even when I have to work hard at it?
3. How many years of study and coaching expenses can my family's financial situation bear?

Write the answers on paper. Do not decide on marks alone; low marks in one subject do not mean you cannot do well in that field, and high marks do not mean that is where your interest lies.

### The difference between interest and a "trend"

Every year, some courses become "hot". Watching trends is not wrong, but choosing 4–5 years of study only for a trend is risky. The job market keeps changing; in a field you like, you keep learning for a long time, and that is the real strength that takes you forward.

## Pathways after Class 10

### Science (PCM or PCB)

PCM (Physics, Chemistry, Maths) opens the way to engineering, architecture, defence (such as NDA), and courses related to data and technology. PCB (with Biology) leads towards medicine, nursing, pharmacy, agriculture and life sciences. Many schools also offer PCMB. Science needs continuous study and practice, so do not take this stream only under pressure.

### Commerce

The stream with Accounts, Business Studies and Economics is good for CA, CS, CMA, B.Com, BBA, banking, finance and understanding how to run your own business. Taking Commerce with Maths opens up more options later in economics, data and finance.

### Arts / Humanities

Subjects such as History, Political Science, Psychology, Sociology, languages and Geography lead towards law, civil services preparation, journalism, teaching, design, social work and research. This is not a "stream for those with low marks" — it is a different and strong pathway.

### ITI and Polytechnic Diploma

If you like working with your hands, machines, wiring or technical skills, an ITI (trades such as electrician, fitter and mechanic) or a polytechnic diploma (different branches of engineering) is a good option. These can lead to work opportunities sooner, and after a diploma, many states also offer a route into the second year of an engineering degree through lateral entry — check your state's rules.

## Pathways after Class 12

### Degree courses

- After Science: B.Tech/B.E., B.Sc, MBBS/BDS, nursing, pharmacy, agriculture, B.Sc (IT/computer science).
- After Commerce: B.Com, BBA, CA/CS/CMA foundation, economics, banking.
- After Arts: BA (various subjects), BA LLB, journalism, design, hotel management, social work.

Many courses, such as BBA, BCA, design or law, can be done after any stream. Check eligibility against each college's rules.

### Main entrance exams (general information)

- Engineering: JEE Main and then JEE Advanced (for the IITs), along with state-level engineering exams.
- Medicine: NEET-UG (for MBBS, BDS, AYUSH and some other courses).
- UG courses at central and many other universities: CUET-UG.
- Law: CLAT and some universities' own exams.
- Defence: NDA (conducted by UPSC).
- There are separate exams for design and architecture.

Exam patterns, eligibility and dates can change every year, so rely only on official websites and notifications. Beware of "guaranteed selection" promises made in coaching advertisements.

### Skills and short courses

Not everyone needs a degree immediately. Through short courses such as digital marketing, graphic design, accounting software, the basics of coding, data entry, beauty and wellness, or mobile repair, you can also start earning while continuing your studies. Before choosing a course, always look at its syllabus, practical training and the experience of earlier students.

## Expenses and scholarships: plan first

The cost of study is not just the fee — add up hostel, books, coaching and travel as well. Fees are often lower at government colleges and central/state universities. For scholarships, check the National Scholarship Portal (NSP) and your state's scholarship portal regularly. Before taking an education loan, understand the interest rate, moratorium period and repayment terms. You can also read our scholarship guide on the blog.

## How to talk to your family

Many students' biggest fear is telling their family about their choice. Talk with information rather than emotion:

- The name of the course, how many years it lasts and what the total cost is.
- Which colleges offer it and how admission happens.
- What work and further study pathways exist after the course.
- If plan A does not work, what plan B is.

When parents see that you have done your research, they listen more.

## How to research careers with AI (the right way)

Bharat AI Sathi's Career Hub (/career) and AI Chat (/chat) can help you compare courses, build a roadmap and prepare questions. For example, you could ask: "I am a Class 12 Commerce student and I enjoy maths. Tell me 5 career options for me and what the first year of each would look like." Treat the AI's answer as a starting idea. Always confirm fees, cut-offs, admission dates and eligibility from the college's official website or notification, because AI can give wrong or outdated information.

## Mistakes to avoid

- Taking the same course just to stay with a friend.
- Putting all your trust in one entrance exam, with no backup plan.
- Taking admission in fake or unrecognised colleges. Check recognition from UGC, AICTE or the relevant council.
- Ignoring your mental health in the constant round of coaching.
- Trying to get "guaranteed admission" by paying an agent.

## Conclusion

Choosing a career is not a one-time decision but a journey. The path taken after Class 10 or Class 12 can be changed later too — many people do exactly that. Understand your interest, calculate expenses honestly, take information from official sources and keep a backup plan. Listen to relatives' advice, but make the decision with your own understanding.`,
  ),
  G(
    "How to Secure Your Gmail, WhatsApp and Bank Accounts: Passwords and Two-Step Verification",
    "How to secure your Gmail, WhatsApp and bank accounts with strong passwords, two-step verification and simple habits that stop most hacking.",
    "Cyber Security",
    "2026-11-18",
    7,
    `Today our Gmail is not just email — our photos, contacts, YouTube and the login for many apps are linked to it. WhatsApp holds family and work conversations, and the phone holds the bank app. If even one of these accounts falls into someone else's hands, the loss can be financial as well as personal. The good news is that most accounts are not hacked through some difficult "hacking", but through weak passwords, sharing OTPs, or using the same password everywhere. By changing a few habits, you can protect yourself from 90% of threats.

## What a strong password really means

### Recognising a weak password

Your name, date of birth, mobile number, "123456", "password", or a pet's name — these are all tried first. A password like "Rahul@1995" looks complex but is easy to guess.

### A long password is better than a short one

A password's length is the biggest part of its strength. Join four or five words that are not related to each other, such as "Blue-Tea-Cycle-Mountain-47". It is easy to remember and hard to break. Aim for at least 12–14 characters.

### A different password for every account

The biggest mistake is using the same password everywhere. If a small website's data leaks, hackers try that same email and password on your Gmail and other accounts. At the very least, keep the passwords for email, banking and social media different and unique.

### Use a password manager

Remembering so many passwords is difficult. Google Password Manager (in Chrome/Android), the iPhone's Passwords app or another trusted password manager can create and remember passwords for you. You only need to remember one strong master password or your phone lock. Bharat AI Sathi's Password Generator (/tools/password-generator) and Password Strength Checker (/tools/password-strength) tools can also help you create and check passwords — they run in your browser itself. Even so, never type your real bank password into any website to "check" it.

## Two-step verification: add a second lock

Two-step verification (2SV) or two-factor authentication (2FA) means that besides the password, one more proof is needed — such as a code that arrives on your phone, or tapping "Yes, it's me" in an app. Even if someone finds out your password, they will not be able to log in without the second step.

### In your Gmail / Google account

In your Google Account settings, go to the "Security" section and switch on 2-Step Verification. You will find options such as Google Prompt (a notification on your phone), an authenticator app or a passkey. Download the backup codes and keep them in a safe place, so you can open your account even if your phone is lost. Also keep your recovery email and recovery phone number correct and up to date.

### In WhatsApp

In WhatsApp, go to Settings → Account → Two-step verification, set a 6-digit PIN and add an email address. After this, anyone trying to register your number on a new phone will also need this PIN. Never tell anyone this PIN or WhatsApp's 6-digit registration code — even if the message comes from a friend's ID.

### In banking and UPI apps

Keep a strong login PIN, fingerprint or face lock switched on in your bank app. The UPI PIN is only for sending money; it is never needed to receive money. A bank never calls to ask for an OTP, PIN, CVV or password.

### Instagram, Facebook and other apps

Almost every major app has a two-factor authentication option in its security settings. An authenticator app is considered safer than SMS, because in SIM-swap fraud an SMS code can be stolen.

## OTP: the most common scam

Most hacking happens not by breaking passwords but by asking for OTPs. Some common excuses:

- "My code accidentally came to your number, please tell me."
- "Your KYC has expired; tell us the OTP for verification."
- "You have won a prize; send the code to claim it."
- "I am calling from the bank/courier/electricity department."

Remember one simple rule: an OTP is only for you. If anyone asks for it, for any excuse, refuse. Read the message carefully — it often states what the code is for.

## Phone security matters too

- Set a strong screen lock (a long PIN is better than a pattern, or use a fingerprint).
- Keep your phone and apps updated; updates include security fixes.
- Install apps only from the Play Store or App Store. Do not install an APK file that arrived through a link.
- Do not install a "screen sharing" or "remote support" app at an unknown person's request.
- Avoid doing banking work on public Wi-Fi.

### If your phone is lost or stolen

1. Immediately contact your mobile operator to get the SIM blocked.
2. Inform your bank and get UPI and net banking blocked.
3. Use Google's "Find My Device" or the iPhone's "Find My" to lock or erase the phone.
4. You can register a request to block a lost/stolen phone on the government's Sanchar Saathi portal (sancharsaathi.gov.in).
5. File a report with the police.

## Account hacked? Do this in the first hour

1. If you can still log in, change the password immediately and choose "sign out of all devices".
2. Switch on two-step verification or check its settings.
3. Check your recovery email and phone number — if the hacker changed them, correct them back.
4. If you cannot log in, recover the account through the official recovery page (such as Google Account Recovery).
5. Tell friends and family to ignore messages in your name asking for money or an OTP.
6. If you have lost money, immediately call 1930, register a complaint at cybercrime.gov.in, and inform your bank.

## A 5-minute check every 3 months

- Run the Google Account "Security Checkup".
- Look at "Linked devices" in WhatsApp; if there is an unknown device, log it out.
- Check "Where you're logged in" in social media apps.
- Remove old, useless apps from your Google account's access.
- Read your bank statement carefully.

## Conclusion

You do not need to be a technical expert for online security. A long and different password, two-step verification on every important account, never sharing an OTP, and keeping your phone updated — these four habits stop most hacking. Take out 15 minutes today itself and check the settings of your Gmail, WhatsApp and bank app. A little effort today is far better than trouble tomorrow.`,
  ),
];

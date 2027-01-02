// Bharat AI Sathi — long-form editorial guides (part A).
// Each article is 800-1000+ words, written for Indian readers, with
// H2 (##) and H3 (###) structure.

import type { BlogPost } from "./blog-posts";

const SLUG_OVERRIDES: Record<string, string> = {
  "PM Awas Yojana 2026: Eligibility, Documents and How to Apply": "pm-awas-yojana-2026-eligibility-documents-aur-apply-karne-ka-poora-tarika",
  "Aadhaar Update 2026: How to Change Your Name, Address, Mobile Number and Photo": "aadhaar-update-2026-naam-address-mobile-aur-photo-badalne-ki-complete-guide",
  "PAN Card Guide: Apply, Correct Details, Link Aadhaar and Download e-PAN": "pan-card-guide-apply-correction-aadhaar-linking-aur-e-pan-download",
  "How to Apply for a Passport: Fresh, Tatkaal, Renewal and Police Verification": "passport-apply-kaise-karein-fresh-tatkaal-renewal-aur-police-verification",
  "How to Build a Professional Resume with AI: A Practical Guide for 2026": "ai-se-professional-resume-kaise-banayein-2026-ka-practical-guide",
  "How to Understand PDFs with AI: Contracts, Reports and Government Documents": "pdf-ko-ai-se-kaise-samjhein-contracts-reports-aur-sarkari-documents",
  "AI in Hindi and Indian Languages: What Works and What Does Not": "hindi-aur-indian-languages-mein-ai-kya-kaam-karta-hai-kya-nahi",
  "Digital India: 12 Government Apps and Portals That Save You Time": "digital-india-12-sarkari-apps-aur-portals-jo-aapka-samay-bachaate-hain",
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

export const GUIDE_POSTS_A: BlogPost[] = [
  G(
    "PM Awas Yojana 2026: Eligibility, Documents and How to Apply",
    "A complete guide to PMAY-Urban 2.0 and PMAY-Gramin: who is eligible, how much subsidy is available, which documents you need, the steps to apply online, and how to avoid rejection.",
    "Government Services",
    "2026-07-28",
    15,
    `Pradhan Mantri Awas Yojana (PMAY) is India's largest housing mission. In 2026 the scheme runs in two streams: PMAY-Urban 2.0 and PMAY-Gramin. Every year, lakhs of families apply, but a large number are rejected simply because they chose the wrong vertical or their documents did not match. This guide walks through the whole process step by step, so that your application is correct the first time.

## What PMAY is, and what has changed in 2026

The aim of PMAY is simple: every eligible family should have a pucca (permanent) home with water, electricity, a toilet and a kitchen. In urban areas the scheme is run by the Ministry of Housing and Urban Affairs (MoHUA), and in rural areas by the Ministry of Rural Development (PMAY-G).

The biggest change in PMAY 2.0 is that the focus has moved beyond interest subsidy to include rental housing and affordable housing partnerships. That is why it is important to understand your vertical before you apply — both the subsidy amount and the documents depend on it.

### The four verticals, in simple language

**1. Beneficiary-Led Construction (BLC).** If you own your own land and want to build a house on it, or convert an old kutcha house into a pucca one, this vertical is for you. The assistance comes as a direct bank transfer, in instalments linked to the progress of construction.

**2. Affordable Housing in Partnership (AHP).** Here a state agency or a private developer builds flats, and eligible beneficiaries get them at a subsidised rate. You do not need to own land — you only need to be eligible.

**3. Affordable Rental Housing (ARH).** For migrant workers, students and industrial workers in cities — instead of buying, you get an affordable, government-supervised home on rent.

**4. Interest Subsidy Scheme (ISS).** Interest subsidy on a home loan. This is for people who want to buy a home with a bank loan. The subsidy is credited to the loan account, which reduces the EMI.

## Eligibility: who can apply

There are three income categories, and income is the most important filter:

- **EWS (Economically Weaker Section)** — annual family income up to ₹3 lakh
- **LIG (Low Income Group)** — ₹3 lakh to ₹6 lakh
- **MIG (Middle Income Group)** — ₹6 lakh to ₹9 lakh (in the ISS vertical of PMAY 2.0)

Apart from this, three conditions apply to every vertical:

1. Your family must not own a pucca house anywhere in India. "Family" means husband, wife and unmarried children.
2. You must not have taken the benefit of any central housing scheme before.
3. Aadhaar is mandatory — for every adult family member.

### The most common misunderstanding

Many people think that if the house is in their father's name, they are not eligible. That is not true. If you are married and have your own separate household in whose name there is no pucca house, you are treated as a separate beneficiary family. But take care — this separation should appear consistently in your ration card, Aadhaar address and income certificate.

## Document checklist

Before applying, keep scanned copies of all of these ready (PDF/JPEG, mostly 200 KB to 2 MB):

- Aadhaar card — of the applicant and all family members
- Income proof — salary slip, Form 16, or an income certificate from the tehsildar
- First page of the bank passbook (an Aadhaar-linked account)
- Property/land documents — essential for the BLC vertical (patta, khasra, registry)
- Caste/category certificate — if you are claiming SC/ST/OBC reservation
- Passport-size photograph
- Self-declaration that you do not own a pucca house

One small tip: do not keep spaces or special characters in file names. "income-proof.pdf" will work; "income proof (final)#2.pdf" often throws an error on upload.

## How to apply online

1. Open the official PMAY-U portal. Use only "pmay-urban.gov.in" or the official site of your state housing board — sites that appear on Google offering "PMAY apply ₹99" are frauds.
2. Click "Apply for PMAY-U 2.0" and fill in the eligibility questionnaire. It will direct you to the right vertical.
3. Enter your Aadhaar number and verify with the OTP. The name must be exactly as it appears on Aadhaar.
4. Fill in your personal, income and bank details.
5. Upload the documents.
6. Submit and note down your **application number**. Keep a screenshot as well.

For rural areas the process is different: under PMAY-G you do not apply on the portal yourself. The gram panchayat prepares the list based on SECC/Awaas+ data, which the gram sabha approves. Your job is to get your name recorded in the Awaas+ survey — contact the panchayat secretary or the Block Development Office for this.

## How to check your application status

The portal has a "Track Your Assessment Status" section. You can check in three ways: by assessment ID, by name + mobile + city, or by Aadhaar number. Status updates can take 30-90 days, and after approval the money comes in instalments — at the foundation, lintel and roof stages.

## The top 5 reasons for rejection

1. **Aadhaar name mismatch** — "Ram Kumar Singh" in the application, "Ramkumar Singh" on Aadhaar. Update Aadhaar first, then apply.
2. **Income proof and declared income differ** — this happens most with self-employed people. Get an income certificate from the tehsildar.
3. **Duplicate application** — two people from the same family apply. Only one should.
4. **Bank account not linked to Aadhaar** — DBT will happen only if the account is seeded. Get the NPCI mapping confirmed by your bank.
5. **Unclear land documents** — in BLC, proof of land ownership must be completely clear.

## Avoid fraud

There is **no application fee** for PMAY (a nominal service charge may apply at a CSC centre, and it is displayed there). Anyone who asks for money saying "I will get your name added to the list" is cheating you. Official communication never asks for an OTP or bank PIN.

## What next

If you want to confirm whether you are eligible, our AI Eligibility Checker can give you an indicative answer from your income, state and family details. But the final decision always rests with the official portal and your ULB (Urban Local Body). Bharat AI Sathi is an independent platform — we are not a government website, and we do not submit any application on your behalf. We only help you understand the process.`,
  ),

  G(
    "Aadhaar Update 2026: How to Change Your Name, Address, Mobile Number and Photo",
    "A complete guide to updating Aadhaar details online and at an authorised centre, with documents, fees and common mistakes to avoid.",
    "Government Services",
    "2026-07-27",
    13,
    `Aadhaar is used for work such as opening a bank account, school admission and pensions. That is why it is important to get incorrect details corrected. Not every update can be done from home: treat the web portal's address and document-update services separately from the centre's demographic and biometric services.

## First understand this: which update can be done online

UIDAI separates updates into two kinds — **demographic** (name, date of birth, address, gender, mobile, email) and **biometric** (fingerprint, iris, photo).

On the myAadhaar web portal, look for these services:

- Address update — with a supporting document
- Document update — submitting identity/address documents again in support of existing details; this is a different service from an address change

You must visit an enrolment / Aadhaar Seva Kendra in these cases:

- Changing your name, date of birth, gender or mobile number: check the authorised centre process and UIDAI's current app options; do not treat the web address-update form as covering all of these
- Photo update
- Fingerprint or iris update
- Children's mandatory biometric update (MBU) at the ages of 5 and 15 years

This distinction is very important. Do not give a mobile-update fee or an OTP to any unauthorised website. UIDAI app and centre services can change; confirm the latest available options only from the official UIDAI site.

## Online address update: step by step

1. Go to "myaadhaar.uidai.gov.in". Enter your Aadhaar number, fill in the captcha, and log in with the OTP sent to your registered mobile.
2. On the dashboard, choose "Update Aadhaar Online".
3. Select "Address" and click Proceed.
4. Fill in the new address in both English and your local language. The portal suggests a transliteration — do confirm it, because automatic transliteration often writes names and village names incorrectly.
5. Upload the proof of address (PoA) — a scan of the original in colour, under 2 MB, in JPEG/PNG/PDF.
6. Confirm the ₹75 fee for a separate demographic/address update on the portal and pay it.
7. Note down the **URN (Update Request Number)**. This is your tracking number.

Processing normally takes 7 to 30 days. You receive an SMS when it is updated, and you can download the new e-Aadhaar.

### List of valid proofs of address

Passport, bank passbook or statement, ration card, voter ID card, driving licence, electricity/water/gas/telephone bill (not older than 3 months), registered rent agreement, property tax receipt, insurance policy, a signed address certificate from a gazetted officer, and an employer's certificate (for some categories).

If you do not have any document in your own name — as with students or newly married women — there is the **Head of Family (HoF) based update** option. In this, the head of the family gives their Aadhaar and proof of relationship (ration card, marriage certificate, passport), and OTP consent comes on their Aadhaar.

## The delicate matter of a name update

There are two kinds of name update: spelling correction (Rahul Kumr to Rahul Kumar) and legal name change (surname after marriage). The documents for the two are different.

For a spelling correction, a PAN, passport, voter ID card, or service photo ID card will do. For a legal name change you need stronger proof such as a marriage certificate, gazette notification, or court order. UIDAI permits a name update only **twice** in a lifetime — so give the spelling exactly right the first time, just as you want it to appear everywhere.

## Mobile number update — at a centre

The mobile number is the most important field in Aadhaar, because every OTP goes there. If your old number has been discontinued:

1. Go to the nearest Aadhaar Seva Kendra or an authorised bank/post office centre.
2. Fill in the Aadhaar update form or tell the operator the details.
3. Authenticate biometrically with your fingerprint — no document is required.
4. Confirm and pay the ₹75 fee for a separate demographic update and take the acknowledgement slip.

Keep the reference given on the acknowledgement safe. There is no guarantee about completion time; check the progress on UIDAI's status service.

## Children's Aadhaar and MBU

The Aadhaar of a child below 5 years is "Baal Aadhaar" — it has no biometrics. A mandatory biometric update must be done at the age of 5 years and again at 15 years, otherwise the Aadhaar can become inactive. This update is free if done on time.

## Updating Aadhaar after 10 years

UIDAI has advised that if your Aadhaar has not been updated for 10 years, you should upload identity and address proof again. This is not mandatory, but it keeps your record verified and avoids difficulty later during bank or passport verification.

## Fees at a glance

- Separate demographic update: ₹75
- Standard biometric update: ₹125; no separate fee for a demographic update done along with a biometric update
- First MBU at age 5–7 and first/second MBU at age 15–17: free as per UIDAI's conditions; the temporary exemption for age 7–15 ended on 30 September 2026
- Document update: free on myAadhaar until 14 June 2027; ₹75 at a centre
- e-Aadhaar download: free
- PVC Aadhaar card order: ₹75

The fees and web-service corrections were checked on 20 December 2026 against UIDAI's current fee list and the My Aadhaar page. Confirm the official amount and any exemption again before paying.

If an operator asks for more than this, ask for a receipt and complain on the UIDAI helpline 1947.

## Checking status and rejection

On "myaadhaar.uidai.gov.in", enter the URN under "Check Enrolment & Update Status" to see the status. If the request is rejected, the reason is given — the most common reasons are: a blurred document, the name on the document not matching the Aadhaar name, and an address document older than 3 months.

The fee is not refunded on rejection, so enlarge and read the scan before uploading — if you cannot read it, the verifier will not be able to either.

## Safety: do these things

- **Lock your Aadhaar** until you need it, and always keep the biometric lock on.
- Do not tell anyone your Aadhaar OTP. UIDAI never calls and asks for an OTP.
- Do not download e-Aadhaar on a public computer; if you must, empty the download folder afterwards.
- Check your "Aadhaar Authentication History" once a year — it tells you where your Aadhaar has been used.

Bharat AI Sathi is an independent platform, not connected to UIDAI. We only explain the process; do any update only on the official UIDAI portal or at an authorised centre.`,
  ),

  G(
    "PAN Card Guide: Apply, Correct Details, Link Aadhaar and Download e-PAN",
    "How to apply for a PAN card through official channels, correct your details, link Aadhaar and download e-PAN, with information on documents and fees.",
    "Government Services",
    "2026-07-26",
    12,
    `PAN (Permanent Account Number) is India's financial identity number. A bank account, income tax return, transactions above ₹50,000, property purchase, mutual funds — PAN is needed everywhere. This guide covers every common PAN-related need.

## What PAN is and how it is structured

PAN is a 10-character alphanumeric code, such as ABCDE1234F. It has five letters first, then four digits, then one letter. The fourth character tells you the type of card holder — 'P' for an individual person, 'C' for a company, 'H' for HUF, 'F' for a firm. The fifth character is the first letter of your surname. So if your PAN does not match 'P' followed by the letter of your surname, there has been a data-entry error somewhere.

## How to apply for a new PAN

There are two official channels: **NSDL/Protean** and **UTIITSL**. Both are valid, and the result of both is the same PAN.

### Steps

1. On the portal, choose "New PAN — Indian Citizen (Form 49A)". For NRIs there is Form 49AA.
2. Choose the application type and category (Individual/HUF/Company).
3. Fill in your name, date of birth, father's name (or mother's name — there is now an option), address, and contact details.
4. AO code (Assessing Officer code) — the portal suggests it automatically from your PIN code. Keep that one.
5. Documents: proof of identity, proof of address, proof of date of birth. Aadhaar alone does the work of all three.
6. Pay the fee — about ₹107 for an Indian address (physical card) and less for e-PAN.
7. If you choose Aadhaar-based e-KYC, you do not have to send any physical document; everything happens through OTP.

The physical card arrives in 15-20 working days; e-PAN often comes by email in 3-7 days.

## Instant e-PAN — in 10 minutes, completely free

The Income Tax portal ("incometax.gov.in") has an "Instant e-PAN" service. The only conditions are that you have Aadhaar, a mobile is linked to it, and you do not already have a PAN.

1. On the portal, go to "Instant e-PAN" and then "Get New e-PAN"
2. Enter your Aadhaar number and tick the consent box
3. Verify the OTP
4. Details will be filled automatically from Aadhaar — confirm them
5. The e-PAN is created immediately and the PDF downloads

This e-PAN is fully valid — digitally signed, and accepted everywhere. The fee is zero.

## PAN correction or update

If you want to change your name, date of birth, photo, signature or address, use the "Changes or Correction in existing PAN" form. An important point: in the correction form you must **tick only the field that needs to change**. If you touch the other fields, proof will be asked for those too.

For a surname change after marriage you need a marriage certificate or gazette notification. For a spelling correction, Aadhaar is enough.

The correction fee is also about ₹107, and the new card arrives in 15-20 days. Your PAN number does not change — only the details on the card are updated.

## Linking Aadhaar and PAN

Under section 139AA of the Income Tax Act, linking PAN with Aadhaar is mandatory. If it is not linked, the PAN becomes "inoperative" — meaning you cannot file an ITR, cannot receive a refund, and TDS will be deducted at a higher rate.

### How to link

1. Go to "incometax.gov.in"
2. Click "Link Aadhaar"
3. Enter your PAN and Aadhaar numbers
4. If the deadline has passed, you will have to pay a ₹1,000 late fee through a challan (Minor Head 500)
5. Validate with OTP

To check the status, the same page has "Link Aadhaar Status". If linking is failing because the names do not match, first get either Aadhaar or PAN corrected so that the name is exactly the same on both.

## Duplicate or lost PAN

If the card is lost but you remember the number, a duplicate can be ordered through the "Reprint of PAN card" service for ₹50. Do not remember the number either? On the Income Tax portal, the "Know Your PAN" / "Verify Your PAN" service tells you from your name and date of birth.

**Never apply for a second new PAN.** Holding two PANs can lead to a penalty of up to ₹10,000 under section 272B of the Income Tax Act. If two PANs have been created by mistake, surrender one — by writing the old number in the "additional PAN" field of the correction form.

## Common mistakes

1. **Swapping the surname and first name.** "Last Name" comes first in the form. People fill it in reverse and the name is printed reversed on the card.
2. **Initials in the father's name.** Write the full name, as it appears on Aadhaar or the certificate.
3. **Signature outside the box.** In a physical form the signature must be inside the box, otherwise it is rejected.
4. **Old or blurred photo.** Attach a recent passport photo with a plain background.
5. **Giving documents to a third-party agent.** Agents charge ₹500-1,500 and your documents stay with them. Do it yourself on the official portal — it takes 15 minutes.

## PAN and privacy

PAN is linked to your entire financial identity. So:

- Do not forward a photo of your PAN card on WhatsApp
- Do not enter your PAN number on any random website for "verification"
- In a job application, give PAN only after you have received the offer letter
- Check Form 26AS and AIS once a year — they show all transactions done on your PAN, and any unknown entry comes to light immediately

## What next

If you have to file an ITR or need advice on a specific PAN-related situation, talk to a qualified Chartered Accountant. Bharat AI Sathi is an independent guidance platform — we are not affiliated with the government or the Income Tax Department, and we do not file any application on your behalf.`,
  ),

  G(
    "How to Apply for a Passport: Fresh, Tatkaal, Renewal and Police Verification",
    "Step-by-step guidance for a fresh passport, Tatkaal application, renewal and police verification through the official Passport Seva portal.",
    "Government Services",
    "2026-07-25",
    14,
    `Getting a passport made used to be a long, tiring process. Today, with the Passport Seva portal and the PSK/POPSK network, it has become quite predictable — if you take the right documents. This guide covers the whole process.

## Which passport do you need

- **Fresh passport** — for the first time
- **Re-issue** — expiry, pages exhausted, or a change in details
- **Tatkaal** — urgent, with an additional fee
- **Diplomatic/Official** — for government officers

Most people fall into the fresh or re-issue category.

## Step 1: Registration

Do "New User Registration" on "passportindia.gov.in". Here you have to choose the Passport Seva Kendra (PSK) or Post Office Passport Seva Kendra (POPSK) that falls in the district of your present address. Create a login ID and password — an email verification link arrives.

## Step 2: Filling in the application form

Log in and choose "Apply for Fresh Passport/Re-issue of Passport". There are two ways — fill in the form online, or download the XML form, fill it offline and upload it. The online form is easier because it validates in real time.

The form has these sections:

**Applicant details.** Write your name exactly as you want it on the passport and as it appears on your documents. If you use a single name (no surname), put the full name in the "Surname" field and leave "Given Name" blank — this is officially permitted.

**Family details.** Parents' names. In the case of a single parent, one name will also do, with a declaration.

**Present and permanent address.** The present address should be where police verification can take place. If you are in another city for work, give the address there — but keep a rent agreement or employer letter ready.

**Emergency contact and references.** Two references are needed who live in your area and know you. Their phone numbers must be correct — the police may call them.

## Step 3: Appointment and fee

After submitting the form, go to "Pay and Schedule Appointment". The fee is paid online (net banking, card, UPI). Appointment slots are released every day — often in the morning. If you do not get a slot, try again the next day.

### Fees (approximate, 2026)

- Fresh/re-issue, 36 pages, 10-year validity — ₹1,500
- 60 pages — ₹2,000
- Tatkaal additional fee — ₹2,000
- Minor (below 18), 5 years — ₹1,000
- Lost/damaged passport replacement — ₹3,000

## Step 4: Documents

Take the **original documents and one set of self-attested photocopies** to the PSK. The originals are returned.

**Proof of date of birth (any one):** birth certificate, school leaving certificate, PAN, Aadhaar, driving licence, voter ID card, LIC policy bond.

**Proof of present address (any one):** Aadhaar, electricity/water/telephone bill, bank passbook (with photo), rent agreement (registered), gas connection proof, employer certificate.

**Non-ECR proof (if applicable):** Class 10 pass certificate or above. Non-ECR status removes the need for emigration clearance in many countries.

**Annexures.** Some cases need specific annexures — parents' declaration for a minor (Annexure D), NOC or Identity Certificate for a government employee, Annexure C for a single parent. All of these can be found in the portal's "Documents Advisor" section — do check it before your appointment.

## Step 5: The PSK visit

There are three counters at the PSK:

- **Counter A** — document scanning, photo and biometrics
- **Counter B** — verifying officer
- **Counter C** — granting officer, final approval

Arrive 15 minutes before your appointment time. Mobile phones are allowed but photography is not. The whole process takes 60-90 minutes. When you leave, you get an acknowledgement letter with your file number.

## Step 6: Police verification

There are three kinds of verification:

- **Pre-police verification** — before the passport is printed (common in fresh applications)
- **Post-police verification** — the passport comes first, verification later (in some re-issue cases)
- **No verification** — government employees who bring an Identity Certificate

You get a call from the police station. Show them the original documents. One important point here: there is **no official fee** for police verification. If anyone asks for money, that is a bribe, and you can complain on the Passport Seva grievance portal or to the state police grievance cell.

## The Tatkaal scheme

Tatkaal is for people who need a passport quickly. In this:

- An additional fee of ₹2,000 applies
- Verification happens after the passport is issued (in most cases)
- The passport often arrives in 3-5 working days
- A Verification Certificate (Annexure F) or three of certain specified documents are needed

Tatkaal is not granted in every case — the granting officer has discretion. If your case is complex (name change, a previously lost passport, a pending criminal case), Tatkaal may be refused and the fee is not refunded.

## A minor's passport

For those below 18 years of age:

- Both parents' passport or Aadhaar is needed
- Annexure D (consent of both parents) is mandatory
- If one parent is not giving consent, the application is made with Annexure G and the process is longer
- Validity is 5 years or until the age of 18, whichever is earlier

## Checking status and delivery

Check the status by entering your file number on the portal or on the mPassport Seva app. Once the status becomes "Passport printed and dispatched", you get a Speed Post tracking number. The passport comes by registered post to your present address — someone should be at home to receive it, with an identity card.

## Common mistakes

1. **Address proof not matching the present address** — the biggest reason for rejection.
2. **Inconsistent name spelling** — one thing on Aadhaar, something else on the Class 10 certificate.
3. **Wrong phone numbers for references** — verification gets stuck.
4. **Not taking the old passport** — the original old passport is essential for re-issue.
5. **Applying through an agent** — agents often fill in a wrong address or wrong category, and later you are the one who gets stuck.

Bharat AI Sathi is an independent guidance platform — we are not affiliated with the Ministry of External Affairs. Always apply only through the official Passport Seva portal.`,
  ),

  G(
    "How to Build a Professional Resume with AI: A Practical Guide for 2026",
    "A practical guide to preparing a truthful, well-structured resume with AI help, including what to include, what to avoid, and how to check the final draft.",
    "Jobs",
    "2026-07-24",
    12,
    `A good resume does not get you a job — it gets you an interview. And in India's 2026 job market, to reach that interview your resume has to please two audiences: a piece of software (the ATS) and a human being who has about 7 seconds for your resume.

AI can help with both — but only if you use it the right way.

## First understand: what is an ATS

An ATS (Applicant Tracking System) is the software companies use to screen resumes. When you apply on Naukri, LinkedIn or a company portal, your resume first goes into the ATS. It extracts the text, matches keywords, and gives the recruiter a ranked list.

This means that:

- **Fancy design often hurts.** Multi-column layouts, text boxes, tables and graphics cannot be read by an ATS. Your beautifully designed resume may look blank to the machine.
- **PDF is safest**, as long as it is text-based (not a scanned image).
- Use **standard section headings**: "Work Experience", "Education", "Skills". Creative headings like "My Journey" confuse the ATS.

## The right structure for a resume

### 1. Header
Name, phone, email, city, LinkedIn URL. That is all. A photo is optional in India and not needed for most technical and corporate roles. Do not write your full address — just "Pune, Maharashtra" is enough.

### 2. Professional summary (3-4 lines)
This is the most-read part. It should contain your current role, years of experience, two or three key skills, and one concrete achievement.

Weak: "Hardworking professional seeking a challenging role in a reputed organisation."
Strong: "Backend developer with 4 years building payment systems in Node.js and PostgreSQL. Reduced transaction failure rate from 3.2% to 0.8% at a fintech handling 2 lakh daily orders."

### 3. Work experience
In reverse chronological order. For each role, 3-5 bullet points. Every bullet should start with an **action verb** and end with a **number** where possible.

The formula: "What you did + how you did it + what result came out"

- "Migrated 40+ microservices from EC2 to Kubernetes, cutting infra cost by ₹18 lakh annually"
- "Led a 6-person team to deliver the Hindi UI localisation, growing tier-2 city signups by 34%"

### 4. Skills
Divide them into two groups: technical skills and tools. Include the keywords that are in the job description — but only the ones you genuinely know.

### 5. Education and certifications
Degree, institution, year. If you have 5+ years of experience, writing your marks is optional. For fresh graduates, CGPA is relevant.

### 6. Projects (essential for fresh graduates)
With every project: what you built, which technology, and a live link or GitHub repository.

## How to instruct AI the right way

The biggest mistake is this: "Make my resume." AI has no information about you, so it will write generic, hollow text that sounds like every other resume.

### A good workflow

**Step 1 — Give raw material.** Give AI your old resume, or a rough description of your work in bullet points. The more detail, the better. Numbers, tools, team size, timelines — everything.

**Step 2 — Paste the target job description.** This is the most powerful step. The instruction should be like this:

> "This is my current resume [paste]. This is the job description I am applying for [paste]. Rewrite my work experience bullet points for this role. Keep only the things that are relevant to this role. Every bullet should start with an action verb and include a measurable result. Do not add any skill that is not in my original resume."

The last line is important — otherwise AI will write skills you do not have, and you will get stuck in the interview.

**Step 3 — Get the summary written separately.** "Based on the details above, write a 3-line professional summary containing my experience, top 3 skills and biggest achievement."

**Step 4 — Keyword gap check.** "Make a list of the important keywords in this job description that are missing from my resume." Then you decide yourself which ones genuinely apply.

**Step 5 — Improve tone and length.** "Fit this into one page, remove passive voice, and reduce repetition."

## What you should not get AI to do

**Do not get lies written.** AI confidently writes achievements that never happened. Read every line and ask: "Can I speak about this for 2 minutes in an interview?" If not, remove it.

**Avoid buzzwords.** "Synergistic, results-driven, dynamic self-starter" — these words tell recruiters nothing.

**Do not copy blindly.** AI's output is your first draft, not the last. Read every resume in your own voice.

## Specific tips for the Indian job market

- Write your **notice period** if you are currently employed — it is an important filter for recruiters.
- Do not put **current and expected CTC** in the resume. That conversation happens later.
- **Date of birth, marital status, father's name** — these are no longer needed. Save the space.
- **One page** if you have less than 5 years of experience; two pages with more experience. Never three pages.
- Keep the **file name** professional: "Rahul-Sharma-Backend-Engineer.pdf", not "resume_final_2_updated.pdf".

## The role of a cover letter

In most Indian applications a cover letter is optional, but if you are changing careers or need to explain a gap, a short, specific cover letter helps a lot. Ask AI: "Write a 150-word cover letter explaining why I am moving from marketing to product management, and what transferable skills I have."

## Final checklist

1. One page (or two, if senior)
2. PDF, with selectable text
3. A number in every bullet point
4. Job description keywords included naturally
5. No spelling or grammar mistakes
6. Contact details correct
7. Another human being has read it once

Bharat AI Sathi's Resume Builder is built on this very workflow — you enter your details, AI improves the structure and language, and you edit and download the final result. But the content should always be yours. AI is a good editor; it does not know your story.`,
  ),

  G(
    "How to Understand PDFs with AI: Contracts, Reports and Government Documents",
    "How to use AI to read long PDFs, ask better questions, and verify the answers against the original document before relying on them.",
    "Productivity",
    "2026-07-23",
    11,
    `We all have PDFs we do not feel like reading — a 40-page rent agreement, the fine print of an insurance policy, a 120-page annual report, or a government scheme guideline document. AI can make these documents understandable in minutes. But there are some real risks in this that you need to know.

## How PDF chat works

When you upload a PDF, three things happen:

1. **Text extraction.** The tool extracts the raw text from the PDF. If the PDF is a scanned image (like a photocopy), OCR runs first, which recognises text from the image.
2. **Chunking.** The whole document does not go into the AI at once. It is broken into smaller pieces.
3. **Retrieval.** When you ask a question, the system finds the chunks most relevant to your question, and sends only those to the AI.

Why is it important to understand this? Because it tells you when AI can be wrong. If your answer is scattered across 5 different places in the document, retrieval may pick up only 2 pieces and AI will give an incomplete answer.

## How to ask the right questions

### Weak question
"Tell me about this document."

This asks AI to summarise the whole document, and you get a generic paragraph.

### Strong questions
- "In this rent agreement, how much is the security deposit, when will it be returned, and under what conditions will it be deducted?"
- "Quote the notice period clause in its exact words and then explain it in simple language."
- "What is not covered in this policy? List all the exclusions."
- "Tell me, with page numbers, where the penalty clauses are."

Notice the pattern: **specific + structured + ask for the source**.

## The most useful prompts

**Summary with structure**
> "Make a 10-point summary of this document. Each point should be one line. The most important points first."

**Risk check (for contracts)**
> "From the perspective of a tenant/employee/customer, which clauses in this agreement are risky or one-sided? For each one, give the clause number and the reason."

**Extracting obligations**
> "What obligations do I have under this contract and what are their deadlines? Give it in table format."

**Comparison**
> "List this scheme's eligibility criteria and documents, and tell me what alternative is permitted if the applicant does not have an income certificate."

**Translation into simple language**
> "Explain section 7.3 as if you were explaining it to someone who does not know legal terms."

**Glossary**
> "Make a glossary of all the technical/legal terms in this document, with a one-line definition for each."

## How to verify accuracy

This is the most important section. AI sometimes "hallucinates" — meaning it confidently writes something that is not in the document at all.

**Always ask for quotes.** Write in your prompt: "Quote the exact line from the document with every answer. If the answer is not in the document, say 'This is not written in the document'."

**Check with Ctrl+F.** Search in the PDF for the number or clause AI mentioned. It takes 30 seconds and saves you from a mistake.

**Ask twice in different ways.** If both answers match, confidence increases. If they differ, read the document yourself.

**Extra attention to numbers.** The most common AI mistakes are in dates, amounts and percentages. Always verify financial or legal figures yourself.

## Scanned documents and OCR

Old government documents, court orders, or photocopied certificates are often scanned images. OCR (Optical Character Recognition) runs for these. OCR accuracy depends on:

- **Scan quality** — 300 DPI or above is best
- **Language** — Devanagari OCR is slightly less accurate than English
- **Handwriting** — accuracy for handwritten text is very low; do not rely on it
- **Table structure** — tables often get scrambled

If the OCR result has mixed up "l" and "1", or "O" and "0", definitely check the numbers yourself.

## Safety: which PDFs you should not put into AI

Take this list seriously:

- **Bank statements and cheque images** — account number and balance
- **Scanned copies of Aadhaar, PAN and passport** — a direct identity-theft risk
- **Medical records** containing sensitive information about you or someone else
- **Confidential company data** — under an NDA you may be legally bound
- **Other people's personal data** — such as an employee salary list or a customer list

If you absolutely must understand such a document, first **redact it**: black out numbers and names, or copy only the relevant paragraph. Bharat AI Sathi's PDF tool extracts text in the browser and sends only the necessary part to AI, but even so the principle should stay the same — the less sensitive data goes out, the better.

## Practical workflows

**Before signing a rent agreement:** deposit terms, lock-in period, notice period, maintenance responsibility, and the rent increase clause — ask separately for each of these five.

**Before buying an insurance policy:** the exclusion list, waiting period, claim process, and sub-limits.

**When reading government scheme guidelines:** eligibility, documents, deadline, and the competent authority (who will approve).

**Job offer letter:** notice period, bond/repayment clause, non-compete, and the conditions of variable pay.

**Company annual report:** revenue trend, debt level, auditor qualifications (if any), and the tone of the management discussion.

## One last thing

AI is your first reader, not your last. It shows you the path into the document — 4 paragraphs instead of 40 pages. But if the decision is big — money, a job, property, or the law — the final review should be done by a human being: you yourself, or a professional. An AI summary can never take the place of legal or financial advice.`,
  ),

  G(
    "AI in Hindi and Indian Languages: What Works and What Does Not",
    "An honest look at where AI works well in Hindi and other Indian languages, where it still makes mistakes, and how to check its output.",
    "Artificial Intelligence",
    "2026-07-22",
    11,
    `India has 22 scheduled languages and more than 120 major languages. Even so, most AI tools are built for English, and support for Indian languages is of the "translate it and stick it on" kind. In 2026 the picture is much better — but not completely equal.

This article explains what you can realistically expect from AI in Indian languages today.

## The three levels of language support

**Level 1 — Strong.** Hindi, Bengali and (to a large extent) Tamil, Telugu and Marathi. There is a lot of text on the internet in these languages, so models have learned them properly. Chat, summaries, email, translation — all at reasonable quality.

**Level 2 — Workable.** Gujarati, Kannada, Malayalam, Punjabi and Odia. Simple tasks turn out well, but mistakes increase in long creative writing or subtle legal text.

**Level 3 — Limited.** Maithili, Santali, Konkani, Bodo and most tribal and regional languages. Here AI often guesses. Human verification is essential for important work.

This ranking comes from data availability, not from the complexity of the language.

## Translation: where it is good, and where it is not

**Good performance:** everyday conversation, product descriptions, email, news-style content, and simple instructions. In both directions, English to Hindi and Hindi to English.

**Weak performance:**

- **Idioms and proverbs.** A literal translation of a Hindi proverb — the equivalent of "a bad workman blames his tools" — is useless. Good AI gives a meaning-based translation, but not always.
- **Legal and administrative Hindi.** Official Hindi has its own register of formal terms. AI often simplifies it too much, which looks wrong in a formal document.
- **Poetry and wordplay.** Rhythm and wordplay are lost in translation.
- **Technical terms.** Should "database" be written in a translated form or left as "database"? AI is inconsistent. State it in your prompt: "Keep technical terms in English."

### A prompt for better translation

> "Translate this paragraph into Hindi. Keep the tone formal but use easy words. Keep technical terms (API, server, database) in English. Do not translate literally — the meaning should come through correctly."

## Hinglish and language mixing

In India, people mix two languages in a single sentence — starting in Hindi and finishing in English, for example when confirming a meeting for tomorrow. This is language mixing, and it is not incorrect Hindi — it is a real, widely spoken register.

The good news: modern AI models understand Hinglish quite well, especially Hindi written in the Roman script. If you type a request in Roman Hindi asking for a leave email to your boss, the reply will come out correctly.

The bad news: AI's **output** is often excessively formal. It answers Hinglish input in pure, formal Hindi, which does not sound natural. The solution is simple — state it clearly in your prompt, asking for the reply in Hinglish, in Roman script, the way people talk on WhatsApp.

## Script and transliteration

There are two different things that people confuse:

- **Translation** — changing the language (English to Hindi)
- **Transliteration** — changing the script (the same word, written in Roman letters or in Devanagari)

If you type Hindi in Roman and want the output in Devanagari, you need transliteration, not translation. The prompt is: write this in the Devanagari script, keeping the words the same.

The most common transliteration mistakes are in proper names — village names, surnames, scheme names. A small spelling difference in a place name such as Bhagalpur becomes a big issue in a government form. So when filling in an Aadhaar or passport form, do not blindly trust AI transliteration; match it against the original document.

## Voice and speech

Speech-to-text in Hindi is now quite good — over 90% accuracy is possible with clean audio. But:

- **Background noise** drops accuracy sharply
- **Strong regional accents** — Bhojpuri-influenced Hindi or Malayalam-accented English — raise the error rate
- **Language mixing** is extra difficult in speech, because the model has to catch the language switch in the middle
- **Technical vocabulary** and names are often written incorrectly

Practical tip: always read the text after dictating. Pay special attention to numbers, names and dates.

## 7 tips for better results in your language

1. **State the language clearly.** Writing "reply in Hindi" in one line improves the output considerably.
2. **State the audience.** "In language a village farmer can understand" versus "for a corporate email" — the two give completely different results.
3. **Control the length.** "In 150 words" — otherwise AI writes at length, and long text in Hindi often becomes repetitive.
4. **Give an example.** Provide a short sample of what you want. This is the most effective technique.
5. **Work in two steps.** First get the content made in English (where the model is strongest), then get it translated. This often turns out better than generating directly in Hindi.
6. **Check numbers and names yourself.** Every time.
7. **Iterate.** Tell AI the output is a little too formal and ask it to make it simpler — talk to AI; do not stop at a single prompt.

## What is coming next

Indian-language AI is growing fast in three directions: India-specific models (such as BharatGPT-type efforts and AI4Bharat's open datasets), better speech models that handle accents, and government translation infrastructure projects such as Bhashini.

This means that in the next few years, Level 2 and Level 3 languages will move up considerably. But for now the rule is simple: **let AI make the draft, and keep the final approval with a human** — especially when the document is going for government, legal or business work.`,
  ),

  G(
    "Digital India: 12 Government Apps and Portals That Save You Time",
    "Twelve official Indian government apps and portals for documents, payments, certificates and services, and what each one is useful for.",
    "Digital India",
    "2026-07-21",
    12,
    `In the last ten years, the Indian government has launched dozens of digital services. The problem is that most people know about only two or three of them. This guide focuses on the services that are genuinely useful every day — and gives the shortest route to setting them up.

## 1. DigiLocker — your documents in the cloud

DigiLocker is a digital wallet for government documents. A document kept in it is **legally equal to the original** (under Rule 9A of the IT Act), meaning traffic police, airports, or school admissions have to accept it.

**Setup:** You need Aadhaar and a linked mobile. Download the app, verify with Aadhaar OTP, and set a 6-digit PIN.

**What you get:** driving licence, RC (vehicle registration), PAN, Class 10/12 marksheets (CBSE and many state boards), insurance policies, Ayushman card, and many state-level certificates.

**Real-world use:** Show your DL from your phone at a traffic stop. Share a masked version of Aadhaar at hotel check-in. Produce your marksheet instantly in a job application.

## 2. UMANG — 2,000+ services in one app

UMANG (Unified Mobile Application for New-age Governance) is an umbrella app containing both central and state services.

**Most useful:** EPFO passbook and claim status, PAN services, gas cylinder booking, electricity bills, Bharat Bill Pay, crop insurance status, and pension services.

**Tip:** Login happens through Aadhaar OTP or MPIN. Log in once and "pin" your favourite services, otherwise finding anything among 2,000 services is difficult.

## 3. e-Shram — registration for unorganised workers

If you work in the unorganised sector — construction, domestic work, street vending, gig work, agricultural labour — get an e-Shram card made.

**Why:** It gives a Universal Account Number (UAN), accident insurance cover of ₹2 lakh comes with it (linked to PMSBY), and the delivery of many welfare schemes now happens through the e-Shram database.

**How:** Self-registration on "eshram.gov.in" with your Aadhaar-linked mobile, or at a CSC centre. It is free.

## 4. ABHA (Ayushman Bharat Health Account) — health records

ABHA is a 14-digit health ID that digitally links your medical records.

**Why it is useful:** When you change doctors, you do not have to get old reports made again. Hospital, laboratory and pharmacy records are in one place.

**Setup:** On "abha.abdm.gov.in" with Aadhaar or a driving licence. It takes 2 minutes.

**Privacy note:** Records are shared only when you give consent, every time. The consent history is also visible in the app — keep reviewing it.

## 5. FASTag — essential for tolls

FASTag is now practically mandatory for every four-wheeler; without it, the toll charged is double.

**Tips people do not know:** There should be only one active FASTag on one car. When selling an old car, it is essential to get the FASTag closed, otherwise the new owner's tolls will be deducted from your account. And new options such as the "Annual Pass" save highway travellers a lot of money.

## 6. mParivahan — digital DL and RC

The Transport Ministry's app. Virtual DL and RC, vehicle details by number, challan status and payment, and pollution certificate validity.

**Real-world use:** Before buying a used car, enter its number and check — registration date, insurance validity, and pending challans all show up. This 30-second check can save thousands of rupees.

## 7. Income Tax e-filing portal

"incometax.gov.in" is not only for filing an ITR. Here you can see:

- **Form 26AS** — all the TDS deducted on your PAN
- **AIS (Annual Information Statement)** — all your reported financial transactions
- **e-Verify** — verify your return with Aadhaar OTP (without this, the ITR is invalid)
- **Grievance** — if a refund is stuck, complain from here

Looking at your AIS once a year is a good habit — sometimes it shows a transaction you never made.

## 8. GST portal (for business)

If you run a business: filing returns, e-way bills, and the most useful of all — **counterparty GSTIN verification**. Before starting work with a new vendor, check whether their GSTIN is active.

## 9. NPS and EPFO portals

**EPFO:** Activate your UAN for your passbook, KYC, and online claims. Transfer on changing jobs now happens online — the physical form of earlier times is no longer needed.

**NPS:** Viewing your retirement fund, and tax-efficient investment through a Tier-II account.

## 10. National Scholarship Portal

Central and state scholarships for students in one place. Deadlines are often in October-November. The biggest mistake here is a bank account mismatch — the account must be linked to Aadhaar.

## 11. CPGRAMS — the official route for grievances

"pgportal.gov.in" is the central government's grievance system. You can file a complaint against any ministry or department, and track it. Every complaint gets a registration number and a nodal officer is appointed.

**Practical tip:** In a complaint, keep emotion low and facts high — date, reference number, what happened, what was expected, what you want. Attach supporting documents. There is also an escalation option if the reply is not satisfactory.

## 12. Bhashini — to break the language barrier

The government's translation and speech platform, which is being integrated into many government apps. Its biggest impact is that in the coming years, government services will be available in more languages.

## A sensible order for setup

If you are starting from scratch, do it in this order:

1. **Mobile number updated in Aadhaar** — everything runs on top of this
2. **DigiLocker** — documents in one place
3. **UMANG** — one app, many services
4. **e-Shram or EPFO** — according to your work
5. **ABHA** — health records
6. **Income Tax portal** — at least once a year

## Four safety rules

1. **Download only from official app stores.** APK links are forwarded on WhatsApp — they are often malware.
2. **Check the URL.** Official government sites are on ".gov.in" or ".nic.in".
3. **Never share an OTP.** No government officer asks for an OTP.
4. **Beware of screen-sharing apps.** "I will help you, download AnyDesk" — this is the most common fraud pattern.

Bharat AI Sathi is not an official partner of these services. We only explain the process and point you to official links — always apply through the official portal.`,
  ),
];

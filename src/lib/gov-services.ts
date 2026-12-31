import {
  IdCard, CreditCard, Vote, BookMarked, Car, Baby, IndianRupee, Users, MapPin,
  HardHat, Sprout, HeartPulse, Home, Hammer, Landmark, PiggyBank, Wallet, ShieldCheck, Sunrise,
  type LucideIcon,
} from "lucide-react";

export type GovCategory =
  | "Identity" | "Certificates" | "Welfare" | "Finance" | "Pension"
  | "Education" | "Scholarship" | "Jobs" | "Railways" | "Banking" | "Tax"
  | "Business" | "Vehicle" | "Transport" | "Municipal" | "Property" | "Legal"
  | "Utilities" | "Women" | "Minority" | "Disability" | "SeniorCitizen"
  | "Housing" | "Labour" | "Health" | "Insurance" | "Digital" | "Agriculture"
  | "Police" | "Consumer";

export type GovService = {
  contentKind?: "directory" | "guide";
  slug: string;
  name: string;
  hindi: string;
  category: GovCategory;
  tagline: string;
  icon: LucideIcon;
  accent: string; // tailwind gradient classes
  official: string;
  ministry: string;
  eligibility: string[];
  documents: string[];
  steps: { title: string; detail: string }[];
  notes: string[];
  faqs: { q: string; a: string }[];
};

const A = {
  saffron: "from-[oklch(0.76_0.17_55)]/25 to-[oklch(0.76_0.17_55)]/5 ring-[oklch(0.76_0.17_55)]/30 text-[oklch(0.76_0.17_55)]",
  green: "from-[oklch(0.66_0.16_155)]/25 to-[oklch(0.66_0.16_155)]/5 ring-[oklch(0.66_0.16_155)]/30 text-[oklch(0.66_0.16_155)]",
  royal: "from-[oklch(0.55_0.2_265)]/25 to-[oklch(0.55_0.2_265)]/5 ring-[oklch(0.55_0.2_265)]/30 text-[oklch(0.7_0.18_265)]",
  rose: "from-[oklch(0.68_0.2_20)]/25 to-[oklch(0.68_0.2_20)]/5 ring-[oklch(0.68_0.2_20)]/30 text-[oklch(0.68_0.2_20)]",
  gold: "from-[oklch(0.78_0.15_85)]/25 to-[oklch(0.78_0.15_85)]/5 ring-[oklch(0.78_0.15_85)]/30 text-[oklch(0.78_0.15_85)]",
};

const _BASE_GOV_SERVICES: GovService[] = [
  {
    slug: "aadhaar", name: "Aadhaar", hindi: "आधार", category: "Identity",
    tagline: "12-digit unique identity issued by UIDAI.",
    icon: IdCard, accent: A.saffron, official: "https://uidai.gov.in",
    ministry: "UIDAI, Ministry of Electronics & IT",
    eligibility: ["Every resident of India (including infants)", "NRIs with valid Indian passport"],
    documents: ["Proof of Identity (PAN, Voter ID, Passport)", "Proof of Address (Utility bill, Bank statement)", "Proof of Date of Birth", "Proof of Relationship (for children)"],
    steps: [
      { title: "Find enrolment centre", detail: "Locate the nearest Aadhaar Seva Kendra on uidai.gov.in." },
      { title: "Book appointment", detail: "Book online or walk in with original documents." },
      { title: "Biometrics & photo", detail: "Fingerprints, iris scan and photo are captured." },
      { title: "Collect acknowledgement", detail: "Note the 14-digit enrolment ID (EID) to track status." },
      { title: "Download e-Aadhaar", detail: "Track the enrolment on UIDAI and download e-Aadhaar after issue. Processing time is not guaranteed here." },
    ],
    notes: ["Checked against UIDAI guidance on 20 December 2026: enrolment is free; a separate demographic update costs ₹75; a standard biometric update costs ₹125. Age-based mandatory biometric exemptions apply. Document update on myAadhaar is free until 14 June 2027; at a centre it costs ₹75. Check the official fee sheet before paying.", "Never share your Aadhaar OTP with anyone."],
    faqs: [
      { q: "Is Aadhaar mandatory?", a: "It is required for many government subsidies, PAN linking and welfare schemes, but not for private services by law." },
      { q: "How to update address online?", a: "Log in to myaadhaar.uidai.gov.in with your registered mobile OTP and upload a valid address proof." },
    ],
  },
  {
    slug: "pan-card", name: "PAN Card", hindi: "पैन कार्ड", category: "Identity",
    tagline: "Permanent Account Number for taxation and finance.",
    icon: CreditCard, accent: A.royal, official: "https://www.incometax.gov.in/iec/foportal/",
    ministry: "Income Tax Department",
    eligibility: ["Indian citizens, minors, HUFs, companies, NRIs earning in India"],
    documents: ["Aadhaar (for instant e-PAN)", "Proof of Identity & Address", "Proof of Date of Birth", "Passport-size photograph"],
    steps: [
      { title: "Choose portal", detail: "Apply on NSDL (protean-tinpan.com) or UTIITSL, or get instant e-PAN via Income Tax portal using Aadhaar." },
      { title: "Fill Form 49A / 49AA", detail: "49A for citizens, 49AA for foreign nationals." },
      { title: "Pay fee", detail: "Check the current fee for your selected provider, authentication route and delivery address before paying." },
      { title: "e-KYC / send documents", detail: "Complete Aadhaar e-KYC or courier signed acknowledgement." },
      { title: "Receive PAN", detail: "Track the acknowledgement on the selected official service; issue and delivery depend on the application." },
    ],
    notes: ["Link PAN with Aadhaar to keep it active.", "One person can hold only one PAN — duplicates attract ₹10,000 penalty."],
    faqs: [
      { q: "How to get instant e-PAN?", a: "Check the Income Tax Department Instant e-PAN FAQ. The free service excludes existing PAN holders, minors and representative assessees and currently requires Aadhaar-linked mobile and DigiLocker access." },
      { q: "PAN-Aadhaar linking fee?", a: "Check the Income Tax portal for the applicable linking requirement, exemptions and fee for your case." },
    ],
  },
  {
    slug: "voter-id", name: "Voter ID", hindi: "वोटर आईडी", category: "Identity",
    tagline: "EPIC card issued by Election Commission of India.",
    icon: Vote, accent: A.green, official: "https://voters.eci.gov.in",
    ministry: "Election Commission of India",
    eligibility: ["Indian citizen aged 18+ as on qualifying date", "Ordinary resident of the constituency"],
    documents: ["Age proof (Aadhaar, PAN, Birth certificate)", "Address proof", "Passport-size photo"],
    steps: [
      { title: "Register on NVSP", detail: "Sign up at voters.eci.gov.in or the Voter Helpline app." },
      { title: "Fill Form 6", detail: "Form 6 for new voter, Form 8 for correction/shift." },
      { title: "Upload documents", detail: "Attach scanned proofs and photo." },
      { title: "BLO verification", detail: "Booth Level Officer verifies at your address." },
      { title: "Download e-EPIC", detail: "Digital voter ID available for download after approval." },
    ],
    notes: ["Registration is completely free.", "Check name in electoral roll before every election."],
    faqs: [
      { q: "Can I vote without a Voter ID?", a: "Your name must be on the electoral roll. Check ECI's current election instructions for the accepted identity documents; a card alone does not establish enrolment." },
      { q: "How to shift voter ID to a new city?", a: "File Form 8 online selecting 'Shifting of residence' with new address proof." },
    ],
  },
  {
    slug: "passport", name: "Passport", hindi: "पासपोर्ट", category: "Identity",
    tagline: "International travel document by Ministry of External Affairs.",
    icon: BookMarked, accent: A.royal, official: "https://www.passportindia.gov.in",
    ministry: "Ministry of External Affairs",
    eligibility: ["Indian citizens of any age"],
    documents: ["Aadhaar", "PAN / Voter ID", "Birth certificate or 10th marksheet", "Address proof"],
    steps: [
      { title: "Register on portal", detail: "Create an account on passportindia.gov.in." },
      { title: "Fill application", detail: "Choose Fresh / Reissue, Normal or Tatkaal." },
      { title: "Pay fee & book appointment", detail: "Use the official fee calculator for age, booklet size, fresh/reissue and Normal/Tatkaal category." },
      { title: "Visit PSK/POPSK", detail: "Carry originals for verification, biometrics and photo." },
      { title: "Police verification", detail: "Follow the verification mode determined by Passport Seva. Dispatch depends on completion of the required checks." },
    ],
    notes: ["Normal and Tatkaal processing depend on the applicable verification mode and document checks; do not treat a dispatch target as an end-to-end guarantee.", "For minors, use the Passport Seva document advisor for the applicable parental-consent and annexure requirements."],
    faqs: [
      { q: "Passport validity?", a: "10 years for adults, 5 years or till age 18 for minors." },
      { q: "Can I track my application?", a: "Yes, use the file number on passportindia.gov.in or the mPassport Seva app." },
    ],
  },
  {
    slug: "driving-licence", name: "Driving Licence", hindi: "ड्राइविंग लाइसेंस", category: "Identity",
    tagline: "Legal permit to drive issued by RTO.",
    icon: Car, accent: A.saffron, official: "https://sarathi.parivahan.gov.in/sarathiservice/stateSelection.do",
    ministry: "Ministry of Road Transport & Highways",
    eligibility: ["16+ for gearless two-wheeler (≤50cc)", "18+ for cars/geared vehicles", "20+ for commercial vehicles"],
    documents: ["Aadhaar / age proof", "Address proof", "Learner's Licence", "Form 1 (self-declaration of health)"],
    steps: [
      { title: "Apply for LL", detail: "Fill Form 2 on parivahan.gov.in and take online learner's test." },
      { title: "Practice 30 days", detail: "LL is valid 6 months; you must wait at least 30 days before DL test." },
      { title: "Book DL slot", detail: "Choose date, RTO and vehicle class." },
      { title: "Take driving test", detail: "Slot test at RTO track with your vehicle." },
      { title: "Receive DL", detail: "Track issue and delivery through the state transport service after approval." },
    ],
    notes: ["Licence validity depends on age, vehicle class and applicable rules. Check the expiry recorded on your licence and the current transport instructions.", "Renew within 1 year of expiry to avoid re-test."],
    faqs: [
      { q: "Can I get an international DL?", a: "Yes — apply for IDP at your home RTO with valid DL, passport and visa." },
      { q: "Lost DL — what to do?", a: "File FIR, then apply for duplicate DL on parivahan.gov.in with LLD form and fee." },
    ],
  },
  {
    slug: "birth-certificate", name: "Birth Certificate", hindi: "जन्म प्रमाण पत्र", category: "Certificates",
    tagline: "Legal proof of birth issued by municipal authority.",
    icon: Baby, accent: A.rose, official: "https://crsorgi.gov.in",
    ministry: "Registrar General of India",
    eligibility: ["Any person born in India (registration free within 21 days)"],
    documents: ["Hospital discharge summary", "Parents' Aadhaar & marriage certificate", "Address proof"],
    steps: [
      { title: "Register on CRS", detail: "Create account on crsorgi.gov.in." },
      { title: "Fill birth details", detail: "Enter child's name, parents, hospital and address." },
      { title: "Upload documents", detail: "Attach hospital proof and parents' IDs." },
      { title: "Municipal verification", detail: "Local body verifies with hospital records." },
      { title: "Download certificate", detail: "Follow the local registrar's status and issue process after registration is accepted." },
    ],
    notes: ["Delayed registration requirements depend on the length of delay and applicable law. Ask the local registrar for the correct evidence, approval and fee.", "Mandatory for school admission, passport and Aadhaar for children."],
    faqs: [
      { q: "Can I get it for a birth 20 years ago?", a: "Yes, apply for delayed registration with affidavit at your municipal office." },
      { q: "Is it free?", a: "Check the local registrar's published fee and delayed-registration rules for your case." },
    ],
  },
  {
    slug: "income-certificate", name: "Income Certificate", hindi: "आय प्रमाण पत्र", category: "Certificates",
    tagline: "Proof of annual family income for scholarships & subsidies.",
    icon: IndianRupee, accent: A.gold, official: "https://services.india.gov.in",
    ministry: "State Revenue Department",
    eligibility: ["Any Indian resident whose family income is below prescribed limit"],
    documents: ["Aadhaar", "Ration card", "Salary slips / Form 16 / self-declaration", "Address proof"],
    steps: [
      { title: "Visit state portal", detail: "Go to your state's e-district / Seva Sindhu / Meeseva portal." },
      { title: "Fill application", detail: "Enter family details, occupation and income sources." },
      { title: "Upload proofs", detail: "Attach Aadhaar, salary slips and self-declaration affidavit." },
      { title: "Tehsildar verification", detail: "Revenue officer verifies income; may inspect address." },
      { title: "Download certificate", detail: "Use the issuing department's stated processing and validity rules, and confirm acceptance with the institution requesting it." },
    ],
    notes: ["Required for OBC/EWS quota, scholarships, government jobs.", "Validity and the income period depend on the state and the purpose for which the certificate is requested."],
    faqs: [
      { q: "What income sources are counted?", a: "Salary, business, agriculture, pensions and rental income of all family members." },
      { q: "How much fee?", a: "Check the state department's current fee and distinguish it from an assisted-service charge." },
    ],
  },
  {
    slug: "caste-certificate", name: "Caste Certificate", hindi: "जाति प्रमाण पत्र", category: "Certificates",
    tagline: "Proof of SC/ST/OBC status for reservation benefits.",
    icon: Users, accent: A.saffron, official: "https://services.india.gov.in",
    ministry: "State Social Welfare Department",
    eligibility: ["Members of Scheduled Castes, Scheduled Tribes or Other Backward Classes as notified"],
    documents: ["Aadhaar", "Father's caste certificate (if any)", "School leaving / birth certificate", "Ration card"],
    steps: [
      { title: "Apply on state portal", detail: "Use e-district / MeeSeva / Seva Sindhu of your state." },
      { title: "Fill caste details", detail: "Choose category and sub-caste from official list." },
      { title: "Upload proofs", detail: "Provide the family/community evidence requested by the issuing state; do not assume one document proves every case." },
      { title: "Field verification", detail: "Tehsildar / revenue inspector verifies community." },
      { title: "Certificate issued", detail: "Track verification and issue on the state service. Acceptance and certificate-date conditions depend on its purpose." },
    ],
    notes: ["For OBC-NCL, check the applicable central/state list, prescribed format and status rules; an income figure alone does not establish eligibility.", "SC/ST certificates are usually permanent."],
    faqs: [
      { q: "Is it valid across states?", a: "Acceptance depends on the applicable community list, issuing authority and recruitment/admission rules. A state certificate is not automatically sufficient for every central purpose." },
      { q: "How to renew OBC-NCL?", a: "Follow the requesting body's required certificate date, income period and format." },
    ],
  },
  {
    slug: "domicile-certificate", name: "Domicile Certificate", hindi: "निवास प्रमाण पत्र", category: "Certificates",
    tagline: "Proof that you are a permanent resident of a state.",
    icon: MapPin, accent: A.green, official: "https://services.india.gov.in",
    ministry: "State Revenue Department",
    eligibility: ["Check the issuing state's domicile/residence rules for your applicant category and purpose."],
    documents: ["Aadhaar", "Ration card", "School certificates showing state residency", "Electricity/water bill"],
    steps: [
      { title: "Open state e-district", detail: "Access the domicile module on your state portal." },
      { title: "Fill residency details", detail: "Provide years of residence and permanent address." },
      { title: "Upload proofs", detail: "Include long-standing residence evidence like school records." },
      { title: "Verification", detail: "Tehsildar office verifies claim." },
      { title: "Download", detail: "Track the application through the state department; no universal issue time is confirmed here." },
    ],
    notes: ["Needed for state quota admissions and jobs.", "Rules vary — J&K, HP and NE states have special conditions."],
    faqs: [
      { q: "Difference from address proof?", a: "Address proof shows current address; domicile shows long-term/permanent state residency." },
      { q: "Can a person hold two domiciles?", a: "Generally no — only one state can be your permanent domicile at a time." },
    ],
  },
  {
    slug: "e-shram", name: "e-Shram Card", hindi: "ई-श्रम कार्ड", category: "Welfare",
    tagline: "Registration and identity record for unorganised workers; linked schemes have separate conditions.",
    icon: HardHat, accent: A.gold, official: "https://eshram.gov.in",
    ministry: "Ministry of Labour & Employment",
    eligibility: ["Unorganised worker meeting the current portal conditions; check the registration form and official FAQ for the age category.", "Not a member of EPFO/ESIC/NPS", "Not an income tax payer"],
    documents: ["Aadhaar linked with mobile", "Bank account (Aadhaar linked)"],
    steps: [
      { title: "Visit eshram.gov.in", detail: "Click 'Self Registration'." },
      { title: "Enter Aadhaar", detail: "Verify with mobile OTP." },
      { title: "Fill profile", detail: "Personal, address, occupation, education, bank & nominee details." },
      { title: "Preview & submit", detail: "UAN (12-digit) generated instantly." },
      { title: "Download card", detail: "e-Shram card downloadable as PDF immediately." },
    ],
    notes: ["Registration is 100% free.", "e-Shram registration is not automatic insurance enrolment or a guarantee of a cash payment. Check each linked scheme separately."],
    faqs: [
      { q: "Do I get monthly income from e-Shram?", a: "No, e-Shram itself does not pay a monthly stipend. Some states run linked schemes." },
      { q: "Can farmers register?", a: "Check whether your work and social-security membership meet the current unorganised-worker conditions; do not infer eligibility from occupation or PAN alone." },
    ],
  },
  {
    slug: "pm-kisan", name: "PM Kisan Samman Nidhi", hindi: "पीएम किसान", category: "Welfare",
    tagline: "₹6,000/year direct benefit to eligible farmer families.",
    icon: Sprout, accent: A.green, official: "https://pmkisan.gov.in",
    ministry: "Ministry of Agriculture & Farmers Welfare",
    eligibility: ["Landholding farmer families", "Aadhaar-seeded bank account", "e-KYC completed"],
    documents: ["Aadhaar", "Land record (Khasra/Khatauni)", "Bank passbook"],
    steps: [
      { title: "Farmer registration", detail: "Visit pmkisan.gov.in → New Farmer Registration." },
      { title: "Verify Aadhaar", detail: "Enter Aadhaar, state and captcha; OTP verification." },
      { title: "Fill land details", detail: "Enter Khasra number, area and bank details." },
      { title: "e-KYC", detail: "Complete OTP or biometric e-KYC — mandatory for every instalment." },
      { title: "Get ₹2,000 x 3", detail: "Eligible families receive ₹6,000 annually in three instalments under scheme rules; registration does not guarantee a particular credit date." },
    ],
    notes: ["Income tax payers, pensioners > ₹10,000 and constitutional post holders are NOT eligible.", "Use Know Your Status and Know Your Registration Number on the official PM-KISAN portal."],
    faqs: [
      { q: "Why did I not receive an instalment?", a: "Most common reasons: e-KYC pending, Aadhaar not linked to bank, or land not verified by state." },
      { q: "Can tenant farmers apply?", a: "No, only landholding farmer families are eligible per current guidelines." },
    ],
  },
  {
    slug: "ayushman-bharat", name: "Ayushman Bharat (PMJAY)", hindi: "आयुष्मान भारत", category: "Welfare",
    tagline: "₹5 lakh/year cashless health cover per family.",
    icon: HeartPulse, accent: A.rose, official: "https://pmjay.gov.in",
    ministry: "National Health Authority",
    eligibility: ["Families listed in SECC 2011 deprivation criteria", "Certain occupational categories (urban)", "70+ senior citizens (universal, 2024 expansion)"],
    documents: ["Aadhaar", "Ration card", "Mobile number for OTP"],
    steps: [
      { title: "Check eligibility", detail: "Visit beneficiary.nha.gov.in or pmjay.gov.in and search by mobile/Aadhaar/ration." },
      { title: "Locate CSC/hospital", detail: "Visit nearest Common Service Centre or empanelled hospital." },
      { title: "e-KYC verification", detail: "Aadhaar biometric or OTP verification done by operator." },
      { title: "Get Ayushman Card", detail: "Use the authorised enrolment/card service. Do not assume a universal printed-card charge." },
      { title: "Avail treatment", detail: "Show card at any empanelled hospital for cashless treatment up to ₹5 lakh." },
    ],
    notes: ["Cover is per family, not per person.", "Confirm the current package, hospital specialty and required authorisation with the Ayushman helpdesk before planned treatment."],
    faqs: [
      { q: "Is registration mandatory?", a: "Eligibility depends on the applicable beneficiary category and state arrangements. NHA also provides a separate 70-plus route; check the current FAQ." },
      { q: "Can I use it outside my state?", a: "Yes, portability is allowed at any empanelled hospital across India." },
    ],
  },
  {
    slug: "pm-awas-yojana", name: "PM Awas Yojana", hindi: "पीएम आवास योजना", category: "Welfare",
    tagline: "Housing subsidy for urban and rural poor.",
    icon: Home, accent: A.saffron, official: "https://pmaymis.gov.in",
    ministry: "Ministry of Housing & Urban Affairs / Rural Development",
    eligibility: ["Family without a pucca house anywhere in India", "Annual income within EWS (≤₹3L) / LIG (≤₹6L) / MIG limits", "Woman ownership preferred"],
    documents: ["Aadhaar of all members", "Income certificate", "Bank details", "Land documents (for rural)"],
    steps: [
      { title: "Choose scheme", detail: "PMAY-U (urban) via pmaymis.gov.in or PMAY-G (rural) via pmayg.nic.in." },
      { title: "Fill application", detail: "Enter Aadhaar, family details, income and land info." },
      { title: "Submit at ULB/Panchayat", detail: "Urban Local Body or Gram Panchayat verifies application." },
      { title: "Approval & installments", detail: "Central assistance released in tranches to bank account." },
      { title: "Construction", detail: "Complete construction with geo-tagged progress photos." },
    ],
    notes: ["Do not treat historic CLSS figures as a current entitlement. Distinguish PMAY-U 2.0 from PMAY-G and confirm the applicable component with the authority.", "Owning a pucca house anywhere in India disqualifies the family."],
    faqs: [
      { q: "How much financial help?", a: "Assistance depends on the current rural/urban component, location and sanctioned case. Check the official scheme rather than using a universal subsidy estimate." },
      { q: "Can I apply if I own land?", a: "Yes for PMAY-G if you have land but no pucca house." },
    ],
  },
  {
    slug: "pm-vishwakarma", name: "PM Vishwakarma", hindi: "पीएम विश्वकर्मा", category: "Welfare",
    tagline: "Recognition, skill training and loans for 18 traditional trades.",
    icon: Hammer, accent: A.gold, official: "https://pmvishwakarma.gov.in",
    ministry: "Ministry of MSME",
    eligibility: ["Artisans in 18 notified trades (carpenter, blacksmith, tailor, potter, etc.)", "Aged 18+", "Self-employed in traditional craft"],
    documents: ["Aadhaar", "Mobile linked to Aadhaar", "Bank account", "Ration card"],
    steps: [
      { title: "Visit CSC", detail: "Registration done via Common Service Centre with biometric authentication." },
      { title: "Gram/ULB verification", detail: "Panchayat or Urban Local Body verifies trade." },
      { title: "Vishwakarma certificate & ID", detail: "Digital ID and certificate issued." },
      { title: "Skill training", detail: "5-7 day basic training with ₹500/day stipend + ₹15,000 toolkit voucher." },
      { title: "Credit support", detail: "Collateral-free loan ₹1 lakh (tranche 1) + ₹2 lakh (tranche 2) at 5% interest." },
    ],
    notes: ["Only one member per family can register.", "Beneficiaries of PMEGP/PM SVANidhi/Mudra in last 5 years may be ineligible for loan."],
    faqs: [
      { q: "Which trades are covered?", a: "Carpenter, boat maker, blacksmith, hammer/tool maker, locksmith, goldsmith, potter, sculptor, cobbler, mason, basket weaver, doll maker, barber, garland maker, washerman, tailor, fishing net maker, toy maker." },
      { q: "Is training paid?", a: "Yes, ₹500 per day stipend during basic and advanced training." },
    ],
  },
  {
    slug: "mudra-loan", name: "PM Mudra Loan", hindi: "मुद्रा लोन", category: "Finance",
    tagline: "Collateral-free business loans up to ₹20 lakh.",
    icon: Landmark, accent: A.royal, official: "https://www.mudra.org.in",
    ministry: "Ministry of Finance",
    eligibility: ["Non-corporate, non-farm small business", "Manufacturing, trading, services & allied agriculture"],
    documents: ["Aadhaar & PAN", "Business proof / GST", "Bank statements", "Project report / quotations"],
    steps: [
      { title: "Pick category", detail: "Shishu (up to ₹50K), Kishore (₹50K-₹5L), Tarun (₹5L-₹10L), Tarun Plus (₹10L-₹20L)." },
      { title: "Choose lender", detail: "Apply at any public/private bank, RRB, MFI, NBFC or via Jan Samarth portal." },
      { title: "Submit application", detail: "Fill Mudra loan form with business plan and quotations." },
      { title: "Bank appraisal", detail: "Lender assesses viability — no collateral, no processing fee (Shishu)." },
      { title: "Loan disbursement", detail: "Amount credited to business account; MUDRA card issued for working capital." },
    ],
    notes: ["The lender's current sanctioned terms determine interest, charges and repayment. Compare the written offer before accepting.", "Repayment tenure depends on the lender's sanctioned product and terms; compare the written repayment schedule."],
    faqs: [
      { q: "Do I need CIBIL score?", a: "The lender assesses credit history and business viability. This guide does not confirm a universal qualifying score or guarantee approval." },
      { q: "Is subsidy given?", a: "Do not assume a subsidy or interest concession. Ask the lender to identify the applicable current scheme and written conditions." },
    ],
  },
  {
    slug: "sukanya-samriddhi", name: "Sukanya Samriddhi Yojana", hindi: "सुकन्या समृद्धि योजना", category: "Finance",
    tagline: "Tax-free savings scheme for the girl child.",
    icon: PiggyBank, accent: A.rose, official: "https://www.nsiindia.gov.in",
    ministry: "Ministry of Finance (Post Offices & Banks)",
    eligibility: ["Girl child below age 10", "Only 2 accounts per family (3 if twins/triplets)"],
    documents: ["Girl's birth certificate", "Guardian's Aadhaar & PAN", "Address proof"],
    steps: [
      { title: "Visit post office/bank", detail: "Any post office or authorised bank (SBI, PNB, HDFC, ICICI etc.)." },
      { title: "Fill Form-1", detail: "Guardian fills SSY account opening form." },
      { title: "Initial deposit", detail: "Minimum ₹250, maximum ₹1.5 lakh per financial year." },
      { title: "Deposit for 15 years", detail: "Account matures in 21 years or on marriage after age 18." },
      { title: "Partial withdrawal", detail: "50% allowed for higher education after girl turns 18." },
    ],
    notes: ["Check the current notified small-savings rate. Do not use a historic rate as a promise of future returns; tax deductions depend on applicable rules.", "Missed deposits: ₹50 penalty + minimum ₹250 to revive."],
    faqs: [
      { q: "Can NRI open SSY?", a: "No, only resident Indian girls are eligible; account closes if she becomes NRI." },
      { q: "80C benefit?", a: "Yes, deposits qualify under Section 80C up to ₹1.5 lakh." },
    ],
  },
  {
    slug: "jan-dhan-yojana", name: "PM Jan Dhan Yojana", hindi: "जन धन योजना", category: "Finance",
    tagline: "Zero-balance bank account with RuPay card & insurance.",
    icon: Wallet, accent: A.green, official: "https://pmjdy.gov.in",
    ministry: "Ministry of Finance",
    eligibility: ["Any Indian citizen aged 10+", "Minors (age 10-18) with guardian"],
    documents: ["Aadhaar (preferred)", "Or any Officially Valid Document (Voter ID, DL, Passport)"],
    steps: [
      { title: "Visit any bank/BC", detail: "Public/private bank branch or Bank Mitra (business correspondent)." },
      { title: "Fill PMJDY form", detail: "Available in regional languages." },
      { title: "Submit KYC", detail: "Aadhaar-based e-KYC is fastest." },
      { title: "Account activation", detail: "Zero-balance savings account opened instantly." },
      { title: "Get RuPay card", detail: "Ask the bank for the applicable RuPay card, insurance and overdraft conditions. These benefits are not automatic on opening the account." },
    ],
    notes: ["No minimum balance required.", "Direct Benefit Transfers (LPG, PM-Kisan, MGNREGA) flow into this account."],
    faqs: [
      { q: "Is ₹10,000 overdraft automatic?", a: "No. The bank must confirm the current eligibility and sanction conditions; opening an account does not approve an overdraft." },
      { q: "How to check balance?", a: "Missed call to bank's toll-free number, USSD *99#, or Jan Dhan Darshak app." },
    ],
  },
  {
    slug: "nps", name: "National Pension System", hindi: "एनपीएस", category: "Pension",
    tagline: "Market-linked retirement scheme regulated by PFRDA.",
    icon: ShieldCheck, accent: A.royal, official: "https://enps.nsdl.com",
    ministry: "PFRDA, Ministry of Finance",
    eligibility: ["Check the current PFRDA entry-age and citizenship rules for the relevant NPS category; minor accounts have a separate route.", "NRIs allowed"],
    documents: ["Aadhaar & PAN", "Bank account", "Cancelled cheque", "Passport-size photo"],
    steps: [
      { title: "Open eNPS account", detail: "Visit enps.nsdl.com or Karvy — Aadhaar/PAN based registration." },
      { title: "Get PRAN", detail: "Permanent Retirement Account Number generated instantly." },
      { title: "Choose scheme & fund manager", detail: "Auto or Active choice; select from 10 pension fund managers." },
      { title: "Contribute", detail: "Minimum ₹500 per contribution and ₹1,000/year (Tier I)." },
      { title: "Withdraw at 60", detail: "Use the current PFRDA exit rules for your subscriber category, age and corpus; this is not a universal withdrawal ratio." },
    ],
    notes: ["NPS tax deductions depend on the applicable provision, contribution type and tax regime. Check current tax rules before claiming a benefit.", "Partial withdrawal allowed for specific purposes after 3 years."],
    faqs: [
      { q: "Tier I vs Tier II?", a: "Tier I is the retirement account (withdrawal restricted); Tier II is a flexible savings account with no tax benefit." },
      { q: "Is NPS safe?", a: "NPS is regulated by PFRDA and market-linked. Returns and retirement income are not guaranteed; compare the relevant fund disclosures." },
    ],
  },
  {
    slug: "apy", name: "Atal Pension Yojana", hindi: "अटल पेंशन योजना", category: "Pension",
    tagline: "Guaranteed ₹1,000-₹5,000 monthly pension after 60.",
    icon: Sunrise, accent: A.gold, official: "https://www.npscra.nsdl.co.in/scheme-details.php",
    ministry: "PFRDA, Ministry of Finance",
    eligibility: ["Indian citizen aged 18-40", "Savings bank / post office account", "Not an income tax payer (from Oct 2022)"],
    documents: ["Aadhaar", "Mobile number", "Bank account"],
    steps: [
      { title: "Visit your bank", detail: "Any bank / post office where you hold a savings account." },
      { title: "Fill APY form", detail: "Choose pension slab ₹1,000 / 2,000 / 3,000 / 4,000 / 5,000." },
      { title: "Auto-debit mandate", detail: "Contribution auto-debited monthly/quarterly/half-yearly." },
      { title: "Contribute till 60", detail: "Contribution amount depends on entry age and pension chosen." },
      { title: "Pension for life", detail: "Guaranteed pension for subscriber; then spouse; corpus to nominee." },
    ],
    notes: ["Government co-contributed 50% (max ₹1,000/yr) only to accounts opened before 31 Mar 2016.", "Ask the servicing bank about current overdue-contribution charges and continuation/exit rules; do not assume every missed debit immediately closes the account."],
    faqs: [
      { q: "Can I change pension amount later?", a: "Ask the servicing bank/CRA for the current contribution and pension-slab change process." },
      { q: "What if I die before 60?", a: "Spouse can continue account or receive accumulated corpus." },
    ],
  },
];

import { EXTRA_GOV_SERVICES } from "./gov-services-extra";

// Merge base + extended services, dropping any accidental slug duplicates.
const _seen = new Set<string>();
export const GOV_SERVICES: GovService[] = [..._BASE_GOV_SERVICES, ...EXTRA_GOV_SERVICES].filter((x) => {
  if (_seen.has(x.slug)) return false;
  _seen.add(x.slug);
  return true;
});

export const GOV_CATEGORIES: GovCategory[] = [
  "Identity", "Certificates", "Welfare", "Education", "Scholarship",
  "Jobs", "Railways", "Banking", "Finance", "Tax", "Business", "Vehicle",
  "Municipal", "Property", "Housing", "Utilities", "Labour", "Health",
  "Insurance", "Agriculture", "Women", "Disability", "SeniorCitizen",
  "Pension", "Legal", "Police", "Consumer", "Digital",
];

export function getGovService(slug: string) {
  return GOV_SERVICES.find((s) => s.slug === slug);
}


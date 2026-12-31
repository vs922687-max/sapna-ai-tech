// Mera Haq Checker — simple, estimate-only scheme matching.
// No personal identifiers are collected: answers stay in the browser and
// nothing is sent to a server. Eligibility is always decided by the
// official portal / government office, never by this tool.

export type HaqAnswers = {
  state: string;
  ageGroup: "under18" | "18-39" | "40-59" | "60plus";
  gender: "mahila" | "purush" | "anya";
  occupation: "kisan" | "student" | "naukri" | "dukaan" | "ghar" | "mazdoor" | "berozgaar";
  income: "under1" | "1-3" | "3-8" | "above8"; // lakh per year, family
  category: "general" | "obc" | "sc" | "st";
  land: "haan" | "nahi";
  house: "pakka" | "kachcha" | "kiraya";
  special: "koi-nahi" | "vidhwa" | "divyang" | "beti" | "garbhavati";
};

export type Scheme = {
  id: string;
  name: string;
  benefit: string;
  documents: string[];
  officialUrl: string;
  officialLabel: string;
  match: (a: HaqAnswers) => number; // 0 = not likely, higher = stronger
};

const lowIncome = (a: HaqAnswers) => a.income === "under1" || a.income === "1-3";

export const SCHEMES: Scheme[] = [
  {
    id: "pm-kisan",
    name: "PM Kisan Samman Nidhi",
    benefit:
      "₹6,000 a year for farmer families, paid in three instalments directly into the bank account.",
    documents: ["Aadhaar card", "Land records (khatauni)", "Bank passbook", "Mobile number"],
    officialUrl: "https://pmkisan.gov.in/",
    officialLabel: "pmkisan.gov.in",
    match: (a) => (a.occupation === "kisan" && a.land === "haan" ? 10 : a.land === "haan" ? 6 : 0),
  },
  {
    id: "ayushman",
    name: "Ayushman Bharat (PM-JAY)",
    benefit:
      "Free treatment of up to ₹5 lakh a year for the family, at government and empanelled hospitals.",
    documents: ["Aadhaar card", "Ration card / family ID", "Mobile number"],
    officialUrl: "https://beneficiary.nha.gov.in/",
    officialLabel: "beneficiary.nha.gov.in",
    match: (a) => (lowIncome(a) ? 9 : a.income === "3-8" ? 4 : 0),
  },
  {
    id: "pm-awas",
    name: "PM Awas Yojana (Housing)",
    benefit: "Government assistance to build a pucca house in place of a kutcha house.",
    documents: ["Aadhaar card", "Bank passbook", "Land / house documents", "Income certificate"],
    officialUrl: "https://pmaymis.gov.in/",
    officialLabel: "pmaymis.gov.in",
    match: (a) => (a.house === "kachcha" && lowIncome(a) ? 10 : a.house === "kachcha" ? 6 : 0),
  },
  {
    id: "e-shram",
    name: "e-Shram Card",
    benefit:
      "Identity card for unorganised workers, with accident insurance and access to scheme benefits.",
    documents: ["Aadhaar card", "Bank account number", "Mobile number (linked to Aadhaar)"],
    officialUrl: "https://eshram.gov.in/",
    officialLabel: "eshram.gov.in",
    match: (a) =>
      a.ageGroup !== "under18" &&
      a.ageGroup !== "60plus" &&
      (a.occupation === "mazdoor" || a.occupation === "ghar" || a.occupation === "dukaan")
        ? 8
        : 0,
  },
  {
    id: "sukanya",
    name: "Sukanya Samriddhi Yojana",
    benefit:
      "A savings account in your daughter's name — good interest, with money for her education and marriage.",
    documents: ["Daughter's birth certificate", "Parents' Aadhaar/PAN", "Photo"],
    officialUrl: "https://www.indiapost.gov.in/",
    officialLabel: "indiapost.gov.in (post office / bank)",
    match: (a) => (a.special === "beti" ? 10 : 0),
  },
  {
    id: "mudra",
    name: "PM Mudra Loan",
    benefit: "Collateral-free loan from a bank to start or expand a small business.",
    documents: ["Aadhaar + PAN card", "Business address / proof", "Bank statement", "Photo"],
    officialUrl: "https://www.mudra.org.in/",
    officialLabel: "mudra.org.in",
    match: (a) => (a.occupation === "dukaan" || a.occupation === "berozgaar" ? 8 : 0),
  },
  {
    id: "scholarship",
    name: "Scholarship",
    benefit: "Government scholarship for students' education — based on category and income.",
    documents: [
      "Aadhaar card",
      "Previous class marksheet",
      "Income certificate",
      "Bank passbook",
      "School/college ID",
    ],
    officialUrl: "https://scholarships.gov.in/",
    officialLabel: "scholarships.gov.in (NSP)",
    match: (a) =>
      a.occupation === "student" || a.ageGroup === "under18"
        ? a.category !== "general" || lowIncome(a)
          ? 9
          : 6
        : 0,
  },
  {
    id: "budhapa-pension",
    name: "Old Age Pension (IGNOAPS / State Pension)",
    benefit: "Monthly pension for senior citizens aged over 60.",
    documents: ["Aadhaar card", "Age proof", "Bank passbook", "Photo"],
    officialUrl: "https://nsap.nic.in/",
    officialLabel: "nsap.nic.in / your state portal",
    match: (a) => (a.ageGroup === "60plus" ? (lowIncome(a) ? 10 : 6) : 0),
  },
  {
    id: "ujjwala",
    name: "PM Ujjwala Yojana",
    benefit: "Free LPG gas connection for women.",
    documents: ["Aadhaar card", "Ration card", "Bank passbook", "Photo"],
    officialUrl: "https://www.pmuy.gov.in/",
    officialLabel: "pmuy.gov.in",
    match: (a) => (a.gender === "mahila" && lowIncome(a) ? 9 : 0),
  },
  {
    id: "jan-dhan",
    name: "PM Jan Dhan Account",
    benefit: "Zero-balance bank account with a RuPay card and insurance facility.",
    documents: ["Aadhaar card", "Photo", "Mobile number"],
    officialUrl: "https://pmjdy.gov.in/",
    officialLabel: "pmjdy.gov.in (at any bank)",
    match: (a) => (lowIncome(a) ? 5 : 3),
  },
  {
    id: "vishwakarma",
    name: "PM Vishwakarma Yojana",
    benefit: "Training, toolkit and loan assistance for artisans and craftspeople.",
    documents: ["Aadhaar card", "Bank passbook", "Mobile number", "Proof of work (if available)"],
    officialUrl: "https://pmvishwakarma.gov.in/",
    officialLabel: "pmvishwakarma.gov.in",
    match: (a) => (a.occupation === "mazdoor" || a.occupation === "dukaan" ? 6 : 0),
  },
  {
    id: "ladli-behna",
    name: "Mahila Samman / Ladli Behna (State Scheme)",
    benefit: "Direct monthly assistance for women in many states — check your state's scheme.",
    documents: ["Aadhaar card", "Bank passbook (DBT enabled)", "Residence proof", "Photo"],
    officialUrl: "https://www.myscheme.gov.in/",
    officialLabel: "Select your state on myscheme.gov.in",
    match: (a) => (a.gender === "mahila" && a.ageGroup !== "under18" && lowIncome(a) ? 8 : 0),
  },
  {
    id: "kcc",
    name: "Kisan Credit Card (KCC)",
    benefit: "Low-interest loan for farming, with crop insurance.",
    documents: ["Aadhaar + PAN card", "Land documents", "Photo", "Bank account"],
    officialUrl: "https://www.myscheme.gov.in/",
    officialLabel: "Your bank / myscheme.gov.in",
    match: (a) => (a.occupation === "kisan" ? 9 : a.land === "haan" ? 5 : 0),
  },
  {
    id: "fasal-bima",
    name: "PM Fasal Bima Yojana",
    benefit: "Insurance compensation if your crop is damaged — at a low premium.",
    documents: ["Aadhaar card", "Land / sowing proof", "Bank passbook"],
    officialUrl: "https://pmfby.gov.in/",
    officialLabel: "pmfby.gov.in",
    match: (a) => (a.occupation === "kisan" && a.land === "haan" ? 9 : 0),
  },
  {
    id: "matru-vandana",
    name: "PM Matru Vandana Yojana",
    benefit: "Financial assistance in instalments for pregnant women, for nutrition.",
    documents: ["Aadhaar card", "Bank passbook", "MCP card (from the Anganwadi)"],
    officialUrl: "https://pmmvy.wcd.gov.in/",
    officialLabel: "pmmvy.wcd.gov.in / Anganwadi",
    match: (a) => (a.special === "garbhavati" ? 10 : 0),
  },
  {
    id: "vidhwa-pension",
    name: "Widow Pension",
    benefit: "Monthly pension for widowed women (the amount varies by state).",
    documents: ["Aadhaar card", "Husband's death certificate", "Bank passbook", "Photo"],
    officialUrl: "https://nsap.nic.in/",
    officialLabel: "nsap.nic.in / your state portal",
    match: (a) => (a.special === "vidhwa" ? 10 : 0),
  },
  {
    id: "divyang-pension",
    name: "Disability Pension / UDID Card",
    benefit: "Pension for persons with disabilities, and a UDID card for government facilities.",
    documents: ["Aadhaar card", "Disability certificate", "Bank passbook", "Photo"],
    officialUrl: "https://www.swavlambancard.gov.in/",
    officialLabel: "swavlambancard.gov.in",
    match: (a) => (a.special === "divyang" ? 10 : 0),
  },
  {
    id: "svanidhi",
    name: "PM SVANidhi",
    benefit: "Small collateral-free loan for street vendors.",
    documents: ["Aadhaar card", "Vendor ID / municipal certificate", "Bank account"],
    officialUrl: "https://pmsvanidhi.mohua.gov.in/",
    officialLabel: "pmsvanidhi.mohua.gov.in",
    match: (a) => (a.occupation === "dukaan" ? 7 : 0),
  },
  {
    id: "ration",
    name: "Ration Card / Free Food Grains (NFSA)",
    benefit: "Subsidised / free food grains every month from the ration shop.",
    documents: ["Aadhaar card (all family members)", "Residence proof", "Photo"],
    officialUrl: "https://nfsa.gov.in/",
    officialLabel: "nfsa.gov.in / your state food portal",
    match: (a) => (a.income === "under1" ? 9 : a.income === "1-3" ? 6 : 0),
  },
  {
    id: "mnrega-pmkvy",
    name: "MNREGA Work / PMKVY Skill Training",
    benefit:
      "Guaranteed 100 days of employment in the village (MNREGA), or free skill training (PMKVY).",
    documents: ["Aadhaar card", "Job card (for MNREGA)", "Bank passbook"],
    officialUrl: "https://nrega.nic.in/",
    officialLabel: "nrega.nic.in / pmkvyofficial.org",
    match: (a) =>
      a.occupation === "mazdoor" || a.occupation === "berozgaar"
        ? 8
        : a.occupation === "student"
          ? 4
          : 0,
  },
];

export function checkSchemes(answers: HaqAnswers, limit = 7): Scheme[] {
  return SCHEMES.map((scheme) => ({ scheme, score: scheme.match(answers) }))
    .filter((entry) => entry.score > 0)
    .sort((x, y) => y.score - x.score)
    .slice(0, limit)
    .map((entry) => entry.scheme);
}

export const INDIAN_STATES = [
  "Punjab",
  "Haryana",
  "Himachal Pradesh",
  "Jammu & Kashmir",
  "Uttarakhand",
  "Uttar Pradesh",
  "Rajasthan",
  "Madhya Pradesh",
  "Bihar",
  "Jharkhand",
  "Chhattisgarh",
  "Odisha",
  "West Bengal",
  "Assam",
  "Gujarat",
  "Maharashtra",
  "Goa",
  "Karnataka",
  "Kerala",
  "Tamil Nadu",
  "Andhra Pradesh",
  "Telangana",
  "Delhi",
  "Chandigarh",
  "Arunachal Pradesh",
  "Manipur",
  "Meghalaya",
  "Mizoram",
  "Nagaland",
  "Sikkim",
  "Tripura",
  "Puducherry",
  "Ladakh",
  "Andaman & Nicobar",
  "Dadra & Nagar Haveli and Daman & Diu",
  "Lakshadweep",
];

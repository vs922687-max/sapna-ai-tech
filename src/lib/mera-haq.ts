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
    benefit: "Kisan parivaar ko saal ke ₹6,000, teen kishton mein seedha bank khaate mein.",
    documents: ["Aadhaar card", "Zameen ke kagaz (khatauni)", "Bank passbook", "Mobile number"],
    officialUrl: "https://pmkisan.gov.in/",
    officialLabel: "pmkisan.gov.in",
    match: (a) => (a.occupation === "kisan" && a.land === "haan" ? 10 : a.land === "haan" ? 6 : 0),
  },
  {
    id: "ayushman",
    name: "Ayushman Bharat (PM-JAY)",
    benefit: "Parivaar ko saal ka ₹5 lakh tak muft ilaaj, sarkari aur empanelled hospitalon mein.",
    documents: ["Aadhaar card", "Ration card / parivaar ID", "Mobile number"],
    officialUrl: "https://beneficiary.nha.gov.in/",
    officialLabel: "beneficiary.nha.gov.in",
    match: (a) => (lowIncome(a) ? 9 : a.income === "3-8" ? 4 : 0),
  },
  {
    id: "pm-awas",
    name: "PM Awas Yojana (Ghar)",
    benefit: "Kachche ghar ki jagah pakka ghar banane ke liye sarkari madad.",
    documents: ["Aadhaar card", "Bank passbook", "Zameen / ghar ke kagaz", "Aay pramaan patra"],
    officialUrl: "https://pmaymis.gov.in/",
    officialLabel: "pmaymis.gov.in",
    match: (a) => (a.house === "kachcha" && lowIncome(a) ? 10 : a.house === "kachcha" ? 6 : 0),
  },
  {
    id: "e-shram",
    name: "e-Shram Card",
    benefit: "Asangathit mazdooron ke liye pehchan card, durghatna beema aur yojanaon ka laabh.",
    documents: ["Aadhaar card", "Bank khaata number", "Mobile number (Aadhaar se juda)"],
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
    benefit: "Beti ke naam bachat khaata — achha byaaj, padhai aur shaadi ke liye paisa.",
    documents: ["Beti ka janm pramaan patra", "Mata-pita ka Aadhaar/PAN", "Photo"],
    officialUrl: "https://www.indiapost.gov.in/",
    officialLabel: "indiapost.gov.in (post office / bank)",
    match: (a) => (a.special === "beti" ? 10 : 0),
  },
  {
    id: "mudra",
    name: "PM Mudra Loan",
    benefit: "Chhota business shuru ya badhane ke liye bina guarantee loan (bank se).",
    documents: ["Aadhaar + PAN card", "Business ka pata / pramaan", "Bank statement", "Photo"],
    officialUrl: "https://www.mudra.org.in/",
    officialLabel: "mudra.org.in",
    match: (a) => (a.occupation === "dukaan" || a.occupation === "berozgaar" ? 8 : 0),
  },
  {
    id: "scholarship",
    name: "Scholarship (Chhatravritti)",
    benefit: "Students ko padhai ke liye sarkari scholarship — category aur aay ke hisaab se.",
    documents: [
      "Aadhaar card",
      "Pichli class ki marksheet",
      "Aay pramaan patra",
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
    name: "Budhapa Pension (IGNOAPS / State Pension)",
    benefit: "60 saal se upar ke buzurgon ko har mahine pension.",
    documents: ["Aadhaar card", "Umar ka pramaan", "Bank passbook", "Photo"],
    officialUrl: "https://nsap.nic.in/",
    officialLabel: "nsap.nic.in / apna state portal",
    match: (a) => (a.ageGroup === "60plus" ? (lowIncome(a) ? 10 : 6) : 0),
  },
  {
    id: "ujjwala",
    name: "PM Ujjwala Yojana",
    benefit: "Mahilaon ko muft LPG gas connection.",
    documents: ["Aadhaar card", "Ration card", "Bank passbook", "Photo"],
    officialUrl: "https://www.pmuy.gov.in/",
    officialLabel: "pmuy.gov.in",
    match: (a) => (a.gender === "mahila" && lowIncome(a) ? 9 : 0),
  },
  {
    id: "jan-dhan",
    name: "PM Jan Dhan Khaata",
    benefit: "Zero balance bank khaata, RuPay card aur beema suvidha ke saath.",
    documents: ["Aadhaar card", "Photo", "Mobile number"],
    officialUrl: "https://pmjdy.gov.in/",
    officialLabel: "pmjdy.gov.in (kisi bhi bank mein)",
    match: (a) => (lowIncome(a) ? 5 : 3),
  },
  {
    id: "vishwakarma",
    name: "PM Vishwakarma Yojana",
    benefit: "Karigar aur hastshilp kaam karne walon ko training, toolkit aur loan madad.",
    documents: ["Aadhaar card", "Bank passbook", "Mobile number", "Kaam ka pramaan (agar ho)"],
    officialUrl: "https://pmvishwakarma.gov.in/",
    officialLabel: "pmvishwakarma.gov.in",
    match: (a) => (a.occupation === "mazdoor" || a.occupation === "dukaan" ? 6 : 0),
  },
  {
    id: "ladli-behna",
    name: "Mahila Samman / Ladli Behna (State Scheme)",
    benefit:
      "Kai states mein mahilaon ko har mahine seedhi madad — apne state ki yojana check karein.",
    documents: ["Aadhaar card", "Bank passbook (DBT on)", "Nivas pramaan", "Photo"],
    officialUrl: "https://www.myscheme.gov.in/",
    officialLabel: "myscheme.gov.in par state chunein",
    match: (a) => (a.gender === "mahila" && a.ageGroup !== "under18" && lowIncome(a) ? 8 : 0),
  },
  {
    id: "kcc",
    name: "Kisan Credit Card (KCC)",
    benefit: "Kheti ke liye kam byaaj par loan, fasal beema ke saath.",
    documents: ["Aadhaar + PAN card", "Zameen ke kagaz", "Photo", "Bank khaata"],
    officialUrl: "https://www.myscheme.gov.in/",
    officialLabel: "Apne bank / myscheme.gov.in",
    match: (a) => (a.occupation === "kisan" ? 9 : a.land === "haan" ? 5 : 0),
  },
  {
    id: "fasal-bima",
    name: "PM Fasal Bima Yojana",
    benefit: "Fasal kharab hone par beema muavza — kam premium mein.",
    documents: ["Aadhaar card", "Zameen / buaai ka pramaan", "Bank passbook"],
    officialUrl: "https://pmfby.gov.in/",
    officialLabel: "pmfby.gov.in",
    match: (a) => (a.occupation === "kisan" && a.land === "haan" ? 9 : 0),
  },
  {
    id: "matru-vandana",
    name: "PM Matru Vandana Yojana",
    benefit: "Garbhavati mahilaon ko poshan ke liye kishton mein aarthik madad.",
    documents: ["Aadhaar card", "Bank passbook", "MCP card (Anganwadi se)"],
    officialUrl: "https://pmmvy.wcd.gov.in/",
    officialLabel: "pmmvy.wcd.gov.in / Anganwadi",
    match: (a) => (a.special === "garbhavati" ? 10 : 0),
  },
  {
    id: "vidhwa-pension",
    name: "Vidhwa Pension",
    benefit: "Vidhwa mahilaon ko har mahine pension (state ke hisaab se rakam alag).",
    documents: ["Aadhaar card", "Pati ka mrityu pramaan patra", "Bank passbook", "Photo"],
    officialUrl: "https://nsap.nic.in/",
    officialLabel: "nsap.nic.in / apna state portal",
    match: (a) => (a.special === "vidhwa" ? 10 : 0),
  },
  {
    id: "divyang-pension",
    name: "Divyang Pension / UDID Card",
    benefit: "Divyangjanon ko pension aur sarkari suvidhaon ke liye UDID card.",
    documents: ["Aadhaar card", "Divyangta pramaan patra", "Bank passbook", "Photo"],
    officialUrl: "https://www.swavlambancard.gov.in/",
    officialLabel: "swavlambancard.gov.in",
    match: (a) => (a.special === "divyang" ? 10 : 0),
  },
  {
    id: "svanidhi",
    name: "PM SVANidhi",
    benefit: "Rehdi-patri / street vendors ko bina guarantee chhota loan.",
    documents: ["Aadhaar card", "Vendor ID / nagar palika pramaan", "Bank khaata"],
    officialUrl: "https://pmsvanidhi.mohua.gov.in/",
    officialLabel: "pmsvanidhi.mohua.gov.in",
    match: (a) => (a.occupation === "dukaan" ? 7 : 0),
  },
  {
    id: "ration",
    name: "Ration Card / Muft Anaaj (NFSA)",
    benefit: "Har mahine sasta / muft anaaj ration dukaan se.",
    documents: ["Aadhaar card (parivaar ke sab sadasya)", "Nivas pramaan", "Photo"],
    officialUrl: "https://nfsa.gov.in/",
    officialLabel: "nfsa.gov.in / apna state food portal",
    match: (a) => (a.income === "under1" ? 9 : a.income === "1-3" ? 6 : 0),
  },
  {
    id: "mnrega-pmkvy",
    name: "MNREGA Kaam / PMKVY Skill Training",
    benefit: "Gaon mein 100 din rozgaar ki guarantee (MNREGA) ya muft skill training (PMKVY).",
    documents: ["Aadhaar card", "Job card (MNREGA ke liye)", "Bank passbook"],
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

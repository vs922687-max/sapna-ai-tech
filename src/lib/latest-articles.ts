// Homepage-only snapshot of the 3 newest blog posts (title/description only).
// Keeps the full blog catalog (68 KB of article bodies in blog-posts.ts) out
// of the homepage bundle. latest-articles.test.ts fails if this drifts from
// BLOG_POSTS, so update it whenever a newer post is published.
export const LATEST_ARTICLES = [
  {
    slug: "upi-payment-fail-ho-gaya-par-paise-kat-gaye-refund-complaint-aur-galat-upi-transfer-ka-poora-tareeka",
    title: "UPI payment fail ho gaya par paise kat gaye? Refund, complaint aur galat UPI transfer ka poora tareeka",
    description:
      "Account se paise kat gaye par saamne wale ko nahi mile, ya galti se galat UPI ID par bhej diye? Kitna intezaar karein, app aur bank mein complaint kaise karein aur RBI tak kab jaayein.",
    category: "Finance",
  },
  {
    slug: "sarkari-naukri-ka-online-form-bharne-ki-poori-checklist-photo-signature-fees-aur-final-submit-se-pehle-jaanch",
    title: "Sarkari naukri ka online form bharne ki poori checklist: photo-signature, fees aur final submit se pehle jaanch",
    description:
      "SSC, railway, bank, police ya state recruitment form bharte waqt hone wali galtiyon se bachein — notification padhne, documents taiyar karne, photo size, fees payment aur printout tak step-by-step.",
    category: "Jobs",
  },
  {
    slug: "google-sheets-aur-excel-ke-12-formulas-jo-dukaan-office-aur-ghar-ka-hisaab-aasaan-karein",
    title: "Google Sheets aur Excel ke 12 formulas jo dukaan, office aur ghar ka hisaab aasaan karein",
    description:
      "SUM, SUMIF, COUNTIF, IF, VLOOKUP, XLOOKUP, UNIQUE aur FILTER jaise zaroori formulas — asli Indian examples ke saath: dukaan ki bikri, staff attendance, ghar ka budget aur student marks.",
    category: "Productivity",
  },
] as const;

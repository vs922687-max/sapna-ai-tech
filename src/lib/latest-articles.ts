// Homepage-only snapshot of the 3 newest blog posts (title/description only).
// Keeps the full blog catalog (article bodies in blog-posts.ts) out
// of the homepage bundle. latest-articles.test.ts fails if this drifts from
// BLOG_POSTS, so update it whenever a newer post is published.
export const LATEST_ARTICLES = [
  {
    slug: "mobile-se-sarkari-form-ke-liye-photo-signature-aur-document-pdf-sahi-size-mein-kaise-banayein",
    title: "Mobile se sarkari form ke liye photo, signature aur document PDF sahi size mein kaise banayein",
    description:
      "Phone se hi form wali photo aur signature ka size kam-zyada karna, documents ko saaf scan karke ek PDF banana, file size aur format jaanchna aur upload rejection ki aam wajahen taalna — bina computer ke, step-by-step.",
    category: "Online Forms",
  },
  {
    slug: "sarkari-yojana-ke-liye-documents-taiyar-karne-ki-poori-checklist-aadhaar-bank-aay-praman-aur-aam-galtiyaan",
    title: "Sarkari yojana ke liye documents taiyar karne ki poori checklist: Aadhaar, bank, aay praman aur aam galtiyaan",
    description:
      "Kisi bhi sarkari yojana ka form bharne se pehle Aadhaar, bank account, aay praman, niwas aur category certificate kaise jaanchein, naam ki spelling mismatch kaise pakdein aur rejection ki aam wajahen kaise taalain.",
    category: "Government Services",
  },
  {
    slug: "upi-payment-fail-ho-gaya-par-paise-kat-gaye-refund-complaint-aur-galat-upi-transfer-ka-poora-tareeka",
    title: "UPI payment fail ho gaya par paise kat gaye? Refund, complaint aur galat UPI transfer ka poora tareeka",
    description:
      "Account se paise kat gaye par saamne wale ko nahi mile, ya galti se galat UPI ID par bhej diye? Kitna intezaar karein, app aur bank mein complaint kaise karein aur RBI tak kab jaayein.",
    category: "Finance",
  },
] as const;

// Homepage-only snapshot of the 3 newest blog posts (title/description only).
// Keeps the full blog catalog (article bodies in blog-posts.ts) out
// of the homepage bundle. latest-articles.test.ts fails if this drifts from
// BLOG_POSTS, so update it whenever a newer post is published.
export const LATEST_ARTICLES = [
  {
    slug: "janam-praman-patra-birth-certificate-kaise-banayein-21-din-ka-niyam-late-registration-aur-correction",
    title: "Janam praman patra (birth certificate) kaise banayein: 21 din ka niyam, late registration aur correction",
    description:
      "Bachche ka janam praman patra samay par kaise banwayein, 21 din ke andar muft registration, der ho jaane par late registration ke niyam, naam baad mein jodna aur galti sudharna — poori jaankari simple Hinglish mein.",
    category: "Government Services",
  },
  {
    slug: "ration-card-mein-naam-jodna-naam-katwana-aur-correction-kaise-karein-documents-aur-poora-tareeka",
    title: "Ration card mein naam jodna, naam katwana aur correction kaise karein: documents aur poora tareeka",
    description:
      "Bachche ya nayi bahu ka naam ration card mein jodna ho, kisi sadasya ka naam katwana ho ya naam ki spelling theek karni ho — kaunse documents lagenge, online aur offline apply kaise karein aur application reject kyun hoti hai, poori jaankari simple Hinglish mein.",
    category: "Government Services",
  },
  {
    slug: "mobile-se-sarkari-form-ke-liye-photo-signature-aur-document-pdf-sahi-size-mein-kaise-banayein",
    title: "Mobile se sarkari form ke liye photo, signature aur document PDF sahi size mein kaise banayein",
    description:
      "Phone se hi form wali photo aur signature ka size kam-zyada karna, documents ko saaf scan karke ek PDF banana, file size aur format jaanchna aur upload rejection ki aam wajahen taalna — bina computer ke, step-by-step.",
    category: "Online Forms",
  },
] as const;

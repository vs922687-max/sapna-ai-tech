// Homepage-only snapshot of the 3 newest blog posts (title/description only).
// Keeps the full blog catalog (article bodies in blog-posts.ts) out
// of the homepage bundle. latest-articles.test.ts fails if this drifts from
// BLOG_POSTS, so update it whenever a newer post is published.
export const LATEST_ARTICLES = [
  {
    slug: "voter-id-card-kaise-banayein-form-6-se-naya-naam-form-8-se-correction-aur-e-epic-download",
    title: "Voter ID card kaise banayein: Form 6 se naya naam, Form 8 se correction aur e-EPIC download",
    description:
      "18 saal ke baad voter list mein naam kaise jodein, Form 6 aur Form 8 mein kya farak hai, kaunse documents lagenge, application status kaise dekhein aur e-EPIC card phone par kaise download karein — poori jaankari simple Hinglish mein.",
    category: "Government Services",
  },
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
] as const;

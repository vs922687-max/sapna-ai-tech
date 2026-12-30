// Homepage-only snapshot of the 3 newest blog posts (title/description only).
// Keeps the full blog catalog (article bodies in blog-posts.ts) out
// of the homepage bundle. latest-articles.test.ts fails if this drifts from
// BLOG_POSTS, so update it whenever a newer post is published.
export const LATEST_ARTICLES = [
  {
    slug: "driving-licence-kaise-banayein-learning-licence-se-permanent-licence-tak-poora-tareeka",
    title: "Driving licence kaise banayein: learning licence se permanent licence tak poora tareeka",
    description:
      "Pehle learning licence, phir 30 din baad permanent driving licence — umar ki shart, kaunse documents lagenge, Sarathi portal par online apply, learner test aur driving test ki taiyari, aam galtiyaan aur FAQ simple Hinglish mein.",
    category: "Government Services",
  },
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
] as const;

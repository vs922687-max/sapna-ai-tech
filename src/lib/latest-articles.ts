// Homepage-only snapshot of the 3 newest blog posts (title/description only).
// Keeps the full blog catalog (article bodies in blog-posts.ts) out
// of the homepage bundle. latest-articles.test.ts fails if this drifts from
// BLOG_POSTS, so update it whenever a newer post is published.
export const LATEST_ARTICLES = [
  {
    slug: "ayushman-card-kaise-banayein-pm-jay-eligibility-check-e-kyc-aur-card-download-ka-poora-tareeka",
    title: "How to Make an Ayushman Card: PM-JAY Eligibility Check, e-KYC and Card Download",
    description:
      "How to check PM-JAY eligibility, complete Aadhaar e-KYC and download the Ayushman card for cashless treatment, including the Vay Vandana card for citizens above 70, documents, common mistakes and FAQs.",
    category: "Government Services",
  },
  {
    slug: "driving-licence-kaise-banayein-learning-licence-se-permanent-licence-tak-poora-tareeka",
    title: "How to Get a Driving Licence: From Learning Licence to Permanent Licence",
    description:
      "Age rules, documents, online application on the Sarathi portal, learner test and driving test preparation, common mistakes and FAQs.",
    category: "Government Services",
  },
  {
    slug: "voter-id-card-kaise-banayein-form-6-se-naya-naam-form-8-se-correction-aur-e-epic-download",
    title: "How to Make a Voter ID Card: Form 6, Form 8 Corrections and e-EPIC Download",
    description:
      "How to add your name to the voter list after turning 18, the difference between Form 6 and Form 8, documents needed, status checks and e-EPIC download on your phone.",
    category: "Government Services",
  },
] as const;

// Homepage-only snapshot of the 3 newest blog posts (title/description only).
// Keeps the full blog catalog (article bodies in blog-posts.ts) out
// of the homepage bundle. latest-articles.test.ts fails if this drifts from
// BLOG_POSTS, so update it whenever a newer post is published.
export const LATEST_ARTICLES = [
  {
    "slug": "e-shram-card-kaise-banayein-free-registration-uan-download-aur-correction",
    "title": "How to Make an e-Shram Card: Free Registration, UAN Download and Corrections",
    "description": "How unorganised workers can register free on e-Shram — eligibility (age 16–59), preparing your Aadhaar and mobile, the step-by-step online process, UAN card download, correcting your details, common mistakes and frequently asked questions.",
    "category": "Government Services"
  },
  {
    "slug": "youtube-thumbnail-phone-se-free-kaise-banayein-thumbnail-maker-guide",
    "title": "How to Make a YouTube Thumbnail Free on Your Phone: Complete Thumbnail Maker Guide",
    "description": "How to make a free YouTube thumbnail, Reel/Shorts cover and Facebook post from your phone — 26 ready-made templates, your own photo, large Hindi, Punjabi and English text, stickers and PNG/JPG download, without logging in, step by step.",
    "category": "Productivity"
  },
  {
    "slug": "ayushman-card-kaise-banayein-pm-jay-eligibility-check-e-kyc-aur-card-download-ka-poora-tareeka",
    "title": "How to Make an Ayushman Card: PM-JAY Eligibility Check, e-KYC and Card Download",
    "description": "How to check PM-JAY eligibility for cashless treatment, complete Aadhaar e-KYC and download your Ayushman card — including the Ayushman Vay Vandana card for citizens above 70 years of age, documents, common mistakes and frequently asked questions.",
    "category": "Government Services"
  }
] as const;

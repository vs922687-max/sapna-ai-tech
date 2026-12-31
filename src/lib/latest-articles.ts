// Homepage-only snapshot of the 3 newest blog posts (title/description only).
// Keeps the full blog catalog (article bodies in blog-posts.ts) out
// of the homepage bundle. latest-articles.test.ts fails if this drifts from
// BLOG_POSTS, so update it whenever a newer post is published.
export const LATEST_ARTICLES = [
  {
    slug: "ayushman-card-kaise-banayein-pm-jay-eligibility-check-e-kyc-aur-card-download-ka-poora-tareeka",
    title: "आयुष्मान कार्ड कैसे बनाएं: PM-JAY पात्रता जांच, e-KYC और कार्ड डाउनलोड",
    description:
      "कैशलेस उपचार के लिए PM-JAY पात्रता कैसे जांचें, Aadhaar e-KYC कैसे पूरी करें और आयुष्मान कार्ड कैसे डाउनलोड करें — 70 वर्ष से अधिक आयु के नागरिकों के लिए वय वंदना कार्ड, दस्तावेज़, आम गलतियों और अक्सर पूछे जाने वाले प्रश्नों सहित।",
    category: "Government Services",
  },
  {
    slug: "driving-licence-kaise-banayein-learning-licence-se-permanent-licence-tak-poora-tareeka",
    title: "ड्राइविंग लाइसेंस कैसे बनवाएं: लर्निंग लाइसेंस से स्थायी लाइसेंस तक",
    description:
      "आयु के नियम, दस्तावेज़, Sarathi पोर्टल पर ऑनलाइन आवेदन, लर्नर टेस्ट और ड्राइविंग टेस्ट की तैयारी, आम गलतियां और अक्सर पूछे जाने वाले प्रश्न।",
    category: "Government Services",
  },
  {
    slug: "voter-id-card-kaise-banayein-form-6-se-naya-naam-form-8-se-correction-aur-e-epic-download",
    title: "वोटर ID कार्ड कैसे बनाएं: Form 6, Form 8 में सुधार और e-EPIC डाउनलोड",
    description:
      "18 वर्ष पूरे करने के बाद मतदाता सूची में नाम कैसे जोड़ें, Form 6 और Form 8 का अंतर, आवश्यक दस्तावेज़, स्थिति की जांच और फोन पर e-EPIC डाउनलोड।",
    category: "Government Services",
  },
] as const;

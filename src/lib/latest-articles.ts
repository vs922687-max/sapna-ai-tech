// Homepage-only snapshot of the 3 newest blog posts (title/description only).
// Keeps the full blog catalog (article bodies in blog-posts.ts) out
// of the homepage bundle. latest-articles.test.ts fails if this drifts from
// BLOG_POSTS, so update it whenever a newer post is published.
export const LATEST_ARTICLES = [
  {
    slug: "youtube-thumbnail-phone-se-free-kaise-banayein-thumbnail-maker-guide",
    title: "YouTube थंबनेल फोन से मुफ्त कैसे बनाएं: Thumbnail Maker की पूरी गाइड",
    description:
      "फोन से मुफ्त YouTube थंबनेल, Reel/Shorts कवर और Facebook पोस्ट कैसे बनाएं — 26 तैयार टेम्पलेट, अपनी फोटो, हिंदी-पंजाबी-English बड़ा टेक्स्ट, स्टिकर और PNG/JPG डाउनलोड, बिना लॉगिन के, चरण-दर-चरण।",
    category: "Productivity",
  },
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
] as const;

// Client-side Shorts helpers: viral hooks + 30s script + caption pack, no AI/login needed.
export type HookLanguage = "hinglish" | "punjabi" | "hindi" | "english";
export const HOOK_LANGUAGES: { id: HookLanguage; label: string }[] = [
  { id: "hinglish", label: "Hinglish" },
  { id: "punjabi", label: "Punjabi (Roman)" },
  { id: "hindi", label: "Hindi" },
  { id: "english", label: "English" },
];

const HOOKS: Record<HookLanguage, string[]> = {
  hinglish: [
    "{topic} mein 90% log ye galti karte hain!",
    "Ruko! {topic} se pehle ye zaroor dekho",
    "Sirf 30 second mein {topic} samajh jao",
    "Koi nahi batata, par {topic} ka sach ye hai",
    "{topic} ka sabse asaan tareeka — bina kharcha",
    "Agar {topic} kar rahe ho to ye video tumhare liye hai",
  ],
  punjabi: [
    "{topic} vich 90% lok eh galti karde ne!",
    "Ruko! {topic} ton pehla eh zaroor vekho",
    "Sirf 30 second vich {topic} samajh jao",
    "Koi nahi dasda, par {topic} da sach eh hai",
    "{topic} da sab ton asaan tareeka — bina kharcha",
    "Je {topic} kar rahe ho taan eh video tuhade layi hai",
  ],
  hindi: [
    "{topic} में 90% लोग ये गलती करते हैं!",
    "रुको! {topic} से पहले ये ज़रूर देखो",
    "सिर्फ 30 सेकंड में {topic} समझ जाओ",
    "कोई नहीं बताता, पर {topic} का सच ये है",
    "{topic} का सबसे आसान तरीका — बिना खर्चा",
    "अगर {topic} कर रहे हो तो ये वीडियो तुम्हारे लिए है",
  ],
  english: [
    "90% of people get {topic} wrong!",
    "Stop! Watch this before you try {topic}",
    "Understand {topic} in just 30 seconds",
    "Nobody tells you this about {topic}",
    "The easiest way to do {topic} — for free",
    "If you're doing {topic}, this video is for you",
  ],
};

export function viralHooks(topic: string, language: HookLanguage): string[] {
  const clean = topic.trim() || "ye kaam";
  return HOOKS[language].map((h) => h.replaceAll("{topic}", clean));
}

export type ShortsPack = { script: string; caption: string; hashtags: string; pinnedComment: string };

export function buildShortsPack(topic: string, hook: string, language: HookLanguage): ShortsPack {
  const clean = topic.trim() || "ye kaam";
  const cta: Record<HookLanguage, string> = {
    hinglish: "Video kaam ki lagi to follow karo aur dost ko share karo!",
    punjabi: "Video kaam di lagi taan follow karo te dost nu share karo!",
    hindi: "वीडियो काम की लगी तो फॉलो करो और दोस्त को शेयर करो!",
    english: "Follow for more and share this with a friend who needs it!",
  };
  const script = [
    `0-2s HOOK: "${hook}"`,
    `2-8s PROBLEM: "${clean} mein sabse badi dikkat kya hoti hai, wo dikhao — chehra camera par, tez bolna."`,
    `8-22s DEMO / SOLUTION: "Step-by-step dikhao. Har 2-3 second mein cut. Screen par bade shabdon mein main point likho."`,
    `22-27s RESULT: "Final result dikhao — pehle vs baad mein."`,
    `27-30s CTA + LOOP: "${cta[language]}" — aakhri line aisi rakho jo pehli line se jud jaaye, taaki video loop ho.`,
  ].join("\n");
  const caption = `${hook}\n\n${clean} ka asaan tareeka, sirf 30 second mein. Poora video dekho aur apni raay comment mein batao 👇`;
  const tagBase = clean.toLowerCase().replace(/[^a-z0-9\s]/g, "").split(/\s+/).filter(Boolean).slice(0, 3).join("");
  const hashtags = [tagBase ? `#${tagBase}` : "", "#shorts", "#reels", "#viral", "#india", "#hinditips", "#punjabi", "#bharataisathi"]
    .filter(Boolean).join(" ");
  const pinnedComment = `📌 ${clean} ke baare mein koi sawaal hai? Comment mein poochho, main jawab dunga. Agla video kis topic par chahiye?`;
  return { script, caption, hashtags, pinnedComment };
}

export const POSTING_TIPS: string[] = [
  "Best time (India): 7-9 PM — try YouTube Shorts at 7 PM and Facebook/Instagram Reels at 8 PM.",
  "Ek din mein ek hi video; dono platform par ek saath mat daalo, 1 ghante ka gap rakho.",
  "Pehle 30-60 minute har comment ka jawab do — algorithm ko signal milta hai.",
  "Pinned comment mein link ya sawaal rakho, taaki log comment karein.",
  "AI se bani video hai to platform par AI label zaroor lagao.",
  "Say the hook in the first 2 seconds — do not waste time on an intro or logo.",
];

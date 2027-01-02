type PublicGuide = {
  title: string;
  intro: string;
  steps: string[];
  faqs: { q: string; a: string }[];
};

export const PUBLIC_GUIDES: Record<string, PublicGuide> = {
  career: {
    title: "Career Hub: plan your next job step",
    intro:
      "The Career Hub brings together practical help for students, freshers and working professionals who are preparing for their next move. You can explore career paths, practise interview questions for a specific role, and organise the documents and skills a job application usually needs. It is made for anyone who feels stuck between studying, applying and interviewing, and wants one clear place to prepare instead of scattered notes. Reading this guide needs no account; AI generation may ask for a free sign-in.",
    steps: [
      "Choose your goal first: a first job, a career change, or interview practice for a role you have already applied for.",
      "List your real qualifications, skills and experience. Never invent degrees, employers or achievements, because interviewers check them.",
      "Practise questions for your target role and write your own answers in simple words, using real examples from study or work.",
      "Before applying, re-check the vacancy notice for eligibility, documents, fees and the last date, then submit only through the official channel.",
    ],
    faqs: [
      {
        q: "Can the Career Hub guarantee me a job?",
        a: "No. It helps you prepare better, but selection depends on the employer, your qualifications and the competition. Beware of anyone who promises a job in exchange for money.",
      },
      {
        q: "Do I need to sign in to read the guidance?",
        a: "No, this guide and the career information are public. Signing in is only needed when you generate personalised AI practice questions or save your work.",
      },
      {
        q: "What documents should I keep ready?",
        a: "Keep your photo, signature, education certificates, identity proof and an updated resume ready in the sizes the application asks for. Always confirm the exact list in the official notification.",
      },
    ],
  },
  poster: {
    title: "Poster Maker: create a poster on your phone",
    intro:
      "The Poster Maker helps shop owners, creators, teachers and community organisers design a clean poster without professional software. Choose a ready template, add your headline, photo and contact details, and download a picture sized for WhatsApp, Facebook, Instagram or print. It suits sale offers, festival greetings, class announcements and event notices where clear, readable text matters more than complex design. You can read this guide without an account and start from a template in minutes.",
    steps: [
      "Pick a template and size that match where the poster will be shared, such as a WhatsApp status or a square social post.",
      "Replace the headline with short, clear words. Add only the date, place, price and phone number people truly need.",
      "Add your own photo or logo if the template allows it, then check that text does not cover faces or important details.",
      "Preview the poster on your phone, fix spelling and numbers, and download the final image before sharing it.",
    ],
    faqs: [
      {
        q: "Is the Poster Maker free to use?",
        a: "Yes, you can create and download posters free with the standard options shown on the page. Any optional paid upgrade, if offered, is clearly labelled before payment.",
      },
      {
        q: "Why does my poster text look crowded?",
        a: "Too many words in a small size are hard to read. Shorten the headline, remove extra lines, and keep one main message with one clear contact detail.",
      },
      {
        q: "Can I use photos of other people?",
        a: "Only use photos you own or have permission to publish. For government logos, scheme names or official notices, verify the details on the official portal first.",
      },
    ],
  },
  "gov-form": {
    title: "Government form help: prepare before you apply",
    intro:
      "This page explains a government form in simple English: who it is for, which documents are usually needed, and the order in which to prepare them. It is made for citizens who find official forms confusing and want to avoid rejection because of a wrong photo size, a missing certificate or a spelling mismatch. Bharat AI Sathi is independent and is not a government website, so this guide prepares you; the actual application is always submitted on the official government portal.",
    steps: [
      "Read the eligibility and document list carefully, and note the last date, fee and age or income limits that apply to you.",
      "Prepare clear scans or photos of your documents in the exact size and format the form requests, keeping names spelled identically everywhere.",
      "Fill the form slowly on the official portal, checking every field against your documents before you move to the next page.",
      "Preview the complete application, pay only through the official payment page if a fee applies, and save the acknowledgement number.",
    ],
    faqs: [
      {
        q: "Can I submit the application on Bharat AI Sathi?",
        a: "No. We only explain and help you prepare. Submit the form, upload documents and pay fees only on the official government portal linked from the guide.",
      },
      {
        q: "What if my name is spelled differently in two documents?",
        a: "Correct the mismatch through the issuing authority before applying where possible, because many forms reject applications when names, dates of birth or parent names do not match.",
      },
      {
        q: "Should I share my OTP or Aadhaar number here?",
        a: "Never. No genuine government service asks for your OTP through a third-party page. Keep OTPs, passwords and bank details private, and verify every instruction on the official portal.",
      },
    ],
  },
};

export function PublicToolGuide({ slug }: { slug: keyof typeof PUBLIC_GUIDES }) {
  const guide = PUBLIC_GUIDES[slug];
  if (!guide) return null;
  return (
    <section
      aria-labelledby={`public-guide-${slug}`}
      className="mx-auto mt-12 max-w-4xl space-y-5 border-t border-border/60 px-4 pt-8 text-sm leading-relaxed text-muted-foreground sm:px-6"
    >
      <h2 id={`public-guide-${slug}`} className="font-display text-2xl font-bold text-foreground">
        {guide.title}
      </h2>
      <p>{guide.intro}</p>
      <h3 className="font-display text-lg font-semibold text-foreground">How to use</h3>
      <ol className="list-decimal space-y-3 pl-5">
        {guide.steps.map((step) => (
          <li key={step}>{step}</li>
        ))}
      </ol>
      <h3 className="font-display text-lg font-semibold text-foreground">Frequently asked questions</h3>
      <div className="space-y-4">
        {guide.faqs.map((f) => (
          <div key={f.q}>
            <h4 className="font-semibold text-foreground">{f.q}</h4>
            <p>{f.a}</p>
          </div>
        ))}
      </div>
      <p className="rounded-xl border border-border/60 bg-card/40 p-4">
        Reminder: AI and guide content can be incomplete or outdated. Always verify eligibility,
        deadlines, fees and documents on the official government portal before you apply or pay.
      </p>
    </section>
  );
}

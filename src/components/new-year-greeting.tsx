import { Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PartyPopper, Share2, Sparkles, X } from "lucide-react";

const DISMISS_KEY = "bharat-ai-sathi:ny2027-dismissed";
// Greeting shows from late Dec 2026 through 10 Jan 2027 (visitor's local date),
// then hides itself. Rendered in prerendered HTML; the effect below only hides
// it after mount, so browser storage is never read during render.
const SHOW_FROM = new Date(2026, 11, 26);
const SHOW_UNTIL = new Date(2027, 0, 11); // exclusive: last day shown is 10 Jan 2027

const SHARE_TEXT =
  "🎉 Happy New Year 2027! 🎆 Bharat AI Sathi walon tuhanu te tuhade parivaar nu nave saal diyan lakh-lakh shubhkamnavaan 🙏✨ Nave saal vich Sathi Agent ton 10 sawal FREE puchho te saare free AI tools use karo 👉 https://www.bharataisathi.com/";

const CONFETTI_COLORS = ["#ffb020", "#ff5d8f", "#22d3ee", "#34d399", "#a78bfa", "#facc15"];
// Deterministic pieces (no Math.random) so prerender and hydration match.
const CONFETTI = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  delay: ((i * 13) % 40) / 10,
  duration: 3.2 + ((i * 7) % 20) / 10,
  size: 5 + ((i * 3) % 5),
  color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
  round: i % 3 === 0,
}));

export function NewYearGreeting() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const now = new Date();
    let dismissed = false;
    try {
      dismissed = window.localStorage.getItem(DISMISS_KEY) === "1";
    } catch {
      dismissed = false;
    }
    if (dismissed || now < SHOW_FROM || now >= SHOW_UNTIL) setVisible(false);
  }, []);

  if (!visible) return null;

  const dismiss = () => {
    setVisible(false);
    try {
      window.localStorage.setItem(DISMISS_KEY, "1");
    } catch {
      // Private mode etc. — hiding for this visit is enough.
    }
  };

  return (
    <section aria-label="Happy New Year 2027 greeting" className="mx-auto max-w-7xl px-4 pt-4 sm:px-6">
      <div className="ny2027-banner">
        <div className="ny2027-confetti" aria-hidden="true">
          {CONFETTI.map((piece, i) => (
            <span
              key={i}
              style={{
                left: `${piece.left}%`,
                width: piece.size,
                height: piece.round ? piece.size : piece.size * 0.45,
                background: piece.color,
                borderRadius: piece.round ? "50%" : "2px",
                animationDelay: `${piece.delay}s`,
                animationDuration: `${piece.duration}s`,
              }}
            />
          ))}
        </div>
        <button type="button" onClick={dismiss} aria-label="Greeting band karo" className="ny2027-close">
          <X className="h-4 w-4" />
        </button>
        <div className="relative z-10 text-center">
          <p className="ny2027-kicker">
            <PartyPopper className="h-4 w-4" /> Nava Saal, Navi Shuruaat <PartyPopper className="h-4 w-4" />
          </p>
          <h2 className="ny2027-title">
            Happy New Year <span>2027</span>! 🎆
          </h2>
          <p className="mx-auto mt-2 max-w-2xl text-sm leading-relaxed text-white/90 sm:text-base">
            Bharat AI Sathi walon tuhanu te tuhade parivaar nu nave saal diyan lakh-lakh
            shubhkamnavaan! 🙏✨ Rabb kare eh saal tuhade layi khushiyan, sehat te kamyabi le ke aave.
          </p>
          <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
            <a
              href={`https://wa.me/?text=${encodeURIComponent(SHARE_TEXT)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="ny2027-btn ny2027-btn-whatsapp"
            >
              <Share2 className="h-4 w-4" /> WhatsApp te share karo
            </a>
            <Link to="/sathi-agent" className="ny2027-btn ny2027-btn-agent">
              <Sparkles className="h-4 w-4" /> Sathi Agent — 10 sawal FREE
            </Link>
            <Link to="/tools" className="ny2027-btn ny2027-btn-tools">
              Free Tools vekho
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

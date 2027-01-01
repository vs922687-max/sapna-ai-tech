import { Link } from "@tanstack/react-router";
import { Sparkles, Youtube, Facebook } from "lucide-react";
import { openAdvertisingPreferences, openCookiePreferences } from "@/components/cookie-consent";
import { LiveVisitors } from "@/components/live-visitors";
import { AdsterraFooterAds } from "@/components/adsterra-ads";

export function SiteFooter() {
  return (
    <footer className="mt-24 border-t border-border/50 bg-background/40">
      <AdsterraFooterAds />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-5">
        <div className="md:col-span-2">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[oklch(0.76_0.17_55)] via-white to-[oklch(0.66_0.16_155)]">
              <Sparkles className="h-4 w-4 text-[oklch(0.18_0.03_60)]" />
            </div>
            <span className="font-display text-lg font-bold">Bharat AI Sathi</span>
          </div>
          <p className="mt-3 max-w-md text-sm text-muted-foreground">
            A premium, made-for-India AI suite. Chat, create, translate, code and build —
            in Hindi, English and every major Indian language.
          </p>
          <p className="mt-3 text-sm text-muted-foreground">
            <a href="mailto:support@bharataisathi.com" className="hover:text-primary">support@bharataisathi.com</a>
          </p>
          <p className="mt-4 flex flex-wrap items-center gap-4 text-sm">
            <a href="https://youtube.com/@bharataisathi" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary" aria-label="Bharat AI Sathi on YouTube"><Youtube className="h-5 w-5" /> YouTube</a>
            <a href="https://www.facebook.com/share/1DuY1EByqk/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-primary" aria-label="Bharat AI Sathi on Facebook"><Facebook className="h-5 w-5" /> Facebook</a>
          </p>
          <p className="mt-2 text-xs text-muted-foreground">Follow us on YouTube and Facebook for daily updates.</p>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Product
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/tools" className="hover:text-primary">All AI tools</Link></li>
            <li><Link to="/gov" className="hover:text-primary">Government</Link></li>
            <li><Link to="/sathi-agent" className="font-semibold text-primary hover:opacity-80">Sathi Agent — 10 free questions</Link></li>
            <li><Link to="/mera-haq-checker" className="hover:text-primary">Scheme Eligibility Checker</Link></li>
            <li><Link to="/photo-signature-size" className="hover:text-primary">Photo/Signature Size</Link></li>
            <li><Link to="/deadline-reminder" className="hover:text-primary">Deadline Reminder</Link></li>
            <li><Link to="/document-pdf-maker" className="hover:text-primary">Document PDF Maker</Link></li>
            <li><Link to="/background-remover" className="hover:text-primary">Background Remover</Link></li>
            <li><Link to="/english-speaking-practice" className="hover:text-primary">English Speaking Practice</Link></li>
            <li><Link to="/voice-to-text-notes" className="hover:text-primary">Voice to Text Notes</Link></li>
            <li><Link to="/chat" className="hover:text-primary">AI Chat</Link></li>
            <li><Link to="/work" className="hover:text-primary">Work & Earn</Link></li>
            <li><Link to="/services" className="hover:text-primary">Creator Services</Link></li>
            <li><Link to="/pricing" className="hover:text-primary">Pricing</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Company
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/about" className="hover:text-primary">About us</Link></li>
            <li><Link to="/blog" className="hover:text-primary">Blog</Link></li>
            <li><Link to="/faq" className="hover:text-primary">FAQ</Link></li>
            <li><Link to="/contact" className="hover:text-primary">Contact</Link></li>
            <li>
              <a
                href="https://wa.me/918146896118?text=Hello%21%20I%20would%20like%20information%20about%20Bharat%20AI%20Sathi."
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-primary"
                aria-label="Chat with Bharat AI Sathi on WhatsApp"
              >
                WhatsApp
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-3 text-xs font-semibold uppercase tracking-widest text-muted-foreground">
            Legal
          </h4>
          <ul className="space-y-2 text-sm">
            <li><Link to="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-primary">Terms &amp; Conditions</Link></li>
            <li><Link to="/disclaimer" className="hover:text-primary">Disclaimer</Link></li>
            <li><Link to="/refund-policy" className="hover:text-primary">Refund Policy</Link></li>
            <li><Link to="/cookies" className="hover:text-primary">Cookie Policy</Link></li>
            <li><Link to="/ai-policy" className="hover:text-primary">AI Usage Policy</Link></li>
            <li><Link to="/editorial-policy" className="hover:text-primary">Editorial Policy</Link></li>
            <li>
              <button
                type="button"
                onClick={openCookiePreferences}
                className="text-left hover:text-primary"
              >
                Cookie settings
              </button>
            </li>
            <li>
              <button type="button" onClick={openAdvertisingPreferences} className="text-left hover:text-primary">
                Advertising preferences
              </button>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border/50">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-6 text-xs text-muted-foreground sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} Bharat AI Sathi. Made with ❤️ in India.</p>
          <LiveVisitors />
          <p className="flex items-center gap-1" aria-hidden="true">
            <span className="inline-block h-2 w-6 rounded-sm bg-[oklch(0.76_0.17_55)]" />
            <span className="inline-block h-2 w-6 rounded-sm bg-white" />
            <span className="inline-block h-2 w-6 rounded-sm bg-[oklch(0.66_0.16_155)]" />
          </p>
        </div>
      </div>
    </footer>
  );
}

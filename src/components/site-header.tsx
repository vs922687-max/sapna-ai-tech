import { Link, useRouterState } from "@tanstack/react-router";
import { Landmark, Menu, Sparkles, X, ChevronDown } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { User } from "@supabase/supabase-js";
import { Button } from "@/components/ui/button";
import { WorkNotifications } from "@/components/work-notifications";
import { cn } from "@/lib/utils";
import { AppInstallBanner } from "@/components/app-install-banner";

type NavItem = {
  to: string;
  label: string;
  icon?: typeof Landmark;
  hash?: string;
  badge?: string;
  children?: { to: string; label: string }[];
};


const nav: NavItem[] = [
  { to: "/", label: "Home" },
  {
    to: "/tools",
    label: "AI Tools",
    children: [
      { to: "/tools", label: "All AI Tools" },
      { to: "/sathi-agent", label: "Sathi Agent (10 free questions)" },
      { to: "/creator", label: "Creator Studio" },
      { to: "/poster-maker", label: "Poster Maker" },
      { to: "/thumbnail-maker", label: "Thumbnail Maker" },
      { to: "/banner-maker", label: "Banner Maker" },
      { to: "/background-remover", label: "Background Remover" },
      { to: "/services", label: "Creator Services" },
      { to: "/work", label: "Work & Earn" },
      { to: "/career", label: "Career Hub" },
    ],
  },
  {
    to: "/gov",
    label: "Govt Guides",
    icon: Landmark,
    children: [
      { to: "/gov", label: "Government Services" },
      { to: "/mera-haq-checker", label: "Scheme Eligibility Checker" },
      { to: "/gov/forms", label: "AI Form Center" },
      { to: "/photo-signature-size", label: "Photo & Signature Size" },
      { to: "/document-pdf-maker", label: "Document PDF Maker" },
      { to: "/deadline-reminder", label: "Deadline Reminder" },
      { to: "/pmay", label: "PMAY Guide" },
    ],
  },
  { to: "/blog", label: "Blog" },
  { to: "/pricing", label: "Pricing" },
  {
    to: "/about",
    label: "About",
    children: [
      { to: "/about", label: "About Us" },
      { to: "/contact", label: "Contact" },
      { to: "/faq", label: "FAQ" },
      { to: "/privacy", label: "Privacy Policy" },
      { to: "/terms", label: "Terms & Conditions" },
      { to: "/disclaimer", label: "Disclaimer" },
      { to: "/refund-policy", label: "Refund Policy" },
      { to: "/cookies", label: "Cookie Policy" },
      { to: "/editorial-policy", label: "Editorial Policy" },
      { to: "/ai-policy", label: "AI Usage Policy" },
    ],
  },
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  // Dropdowns are positioned against the header so the scrollable nav row can't clip them.
  const [menuPos, setMenuPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 });
  const openAt = (key: string, el: HTMLElement) => {
    const r = el.getBoundingClientRect();
    const h = el.closest("header")?.getBoundingClientRect();
    setMenuPos({ top: r.bottom - (h?.top ?? 0), left: r.left - (h?.left ?? 0) });
    setOpenMenu(key);
  };
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      setUser(session?.user ?? null);
    });
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => { setOpen(false); setOpenMenu(null); }, [pathname]);

  const scheduleClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenMenu(null), 120);
  };
  const cancelClose = () => {
    if (closeTimer.current) { clearTimeout(closeTimer.current); closeTimer.current = null; }
  };

  return (
    <header className="sticky top-0 z-40 w-full">
      <AppInstallBanner />
      <div className="glass-strong neon-header border-b border-border/50">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" className="flex shrink-0 items-center gap-2">
            <div className="relative grid h-9 w-9 place-items-center rounded-xl bg-gradient-tricolor shadow-glow">
              <Sparkles className="h-4 w-4 text-primary-foreground" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-display text-base font-bold tracking-tight">
                Bharat AI Sathi
              </span>
              <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                India's AI Companion
              </span>
            </div>
          </Link>

          <nav className="hidden min-w-0 flex-1 items-center justify-center gap-1 lg:flex">
            {nav.map((item) => {
              const active =
                item.to === "/" ? pathname === "/" : pathname.startsWith(item.to);
              const Icon = item.icon;
              if (item.children) {
                const isOpen = openMenu === item.to;
                return (
                  <div
                    key={item.to}
                    className="relative"
                    onMouseEnter={(e) => { cancelClose(); openAt(item.to, e.currentTarget); }}
                    onMouseLeave={scheduleClose}
                  >
                    <Link
                      to={item.to}
                      aria-haspopup="menu"
                      aria-expanded={isOpen}
                      onFocus={(e) => { cancelClose(); openAt(item.to, e.currentTarget); }}
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                        active
                          ? "bg-primary/15 text-primary"
                          : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                      )}
                    >
                      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
                      {item.label}
                      {item.badge && <span className="rounded bg-poster px-1.5 py-0.5 text-[9px] font-bold text-poster-foreground">{item.badge}</span>}
                      <ChevronDown className="h-3 w-3 opacity-70" aria-hidden="true" />
                    </Link>
                    {isOpen && (
                      <div
                        role="menu"
                        aria-label={item.label}
                        className="fixed z-50 min-w-[220px] pt-2"
                        style={{ top: menuPos.top, left: menuPos.left }}
                        onMouseEnter={cancelClose}
                        onMouseLeave={scheduleClose}
                      >
                        <div className="overflow-hidden rounded-xl border border-border/60 bg-popover p-1 text-popover-foreground shadow-glow">
                          {item.to === "/gov" && (
                            <>
                              <div className="px-3 py-2 text-[11px] leading-snug text-muted-foreground">
                                Guides for 275+ Indian government schemes, forms and documents. Bharat AI Sathi is independent and not affiliated with any government body.
                              </div>
                              <div className="mx-1 my-1 h-px bg-border/60" />
                            </>
                          )}
                          {item.children.map((c) => (
                            <Link
                              key={c.to}
                              to={c.to}
                              role="menuitem"
                              className="block rounded-lg px-3 py-2 text-sm text-muted-foreground transition-colors hover:bg-muted/50 hover:text-foreground focus:bg-muted/50 focus:text-foreground focus:outline-none"
                            >
                              {c.label}
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  hash={item.hash}
                  className={cn(
                    "shrink-0 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-primary/15 text-primary"
                      : "text-muted-foreground hover:bg-muted/50 hover:text-foreground",
                  )}
                >
                  {item.label}
                  {item.badge && <span className="ml-1 rounded bg-poster px-1.5 py-0.5 text-[9px] font-bold text-poster-foreground">{item.badge}</span>}
                </Link>
              );

            })}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            {user ? (
              <>
                <WorkNotifications user={user} />
                <Button asChild size="sm" className="bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90">
                  <Link to="/dashboard">Dashboard</Link>
                </Button>
              </>
            ) : (
              <>
                <Button asChild size="sm" variant="ghost">
                  <Link to="/auth">Login</Link>
                </Button>
                <Button asChild size="sm" className="bg-gradient-primary text-primary-foreground shadow-glow hover:opacity-90">
                  <Link to="/auth" search={{ mode: "signup" }}>Get started</Link>
                </Button>
              </>
            )}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {open && (
          <div className="max-h-[80dvh] overflow-y-auto border-t border-border/50 lg:hidden">
            <div className="space-y-1 px-4 py-3">
              {nav.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label}>
                    <Link
                      to={item.to}
                      hash={item.hash}
                      className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                    >
                      {Icon && <Icon className="h-4 w-4" aria-hidden="true" />}
                      {item.label}
                      {item.badge && <span className="ml-auto rounded bg-poster px-1.5 py-0.5 text-[9px] font-bold text-poster-foreground">{item.badge}</span>}
                    </Link>

                    {item.children && (
                      <>
                        {item.to === "/gov" && (
                          <p className="px-3 pb-1 pt-0.5 text-[11px] leading-snug text-muted-foreground">
                            Guides for 275+ Indian government schemes, forms and documents. Bharat AI Sathi is independent and not affiliated with any government body.
                          </p>
                        )}
                        <div className="ml-6 space-y-1">
                          {item.children.map((c) => (
                            <Link
                              key={c.to}
                              to={c.to}
                              className="block rounded-lg px-3 py-1.5 text-xs text-muted-foreground hover:bg-muted/50 hover:text-foreground"
                            >
                              {c.label}
                            </Link>
                          ))}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
              <div className="mt-2 flex gap-2 pt-2">
                {user ? (
                  <>
                    <WorkNotifications user={user} />
                    <Button asChild className="flex-1">
                      <Link to="/dashboard">Dashboard</Link>
                    </Button>
                  </>
                ) : (
                  <>
                    <Button asChild variant="outline" className="flex-1">
                      <Link to="/auth">Login</Link>
                    </Button>
                    <Button asChild className="flex-1">
                      <Link to="/auth">Sign up</Link>
                    </Button>
                  </>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

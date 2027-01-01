import { useEffect, useRef, useState } from "react";
import {
  ADSTERRA_NATIVE,
  ADSTERRA_SMARTLINK_URL,
  ADSTERRA_SOCIAL_BAR_SRC,
} from "@/lib/adsterra";
import { canTrack, onConsentChange } from "@/lib/consent";

function useAdvertisingConsent() {
  const [allowed, setAllowed] = useState(false);
  useEffect(() => {
    let active = true;
    let revision = 0;
    const sync = async () => {
      const current = ++revision;
      const permitted = await canTrack("advertising");
      if (active && current === revision) setAllowed(permitted);
    };
    const unsubscribe = onConsentChange(() => void sync());
    void sync();
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);
  return allowed;
}

function loadScriptOnce(src: string, parent: HTMLElement) {
  if (document.querySelector(`script[src="${src}"]`)) return;
  const script = document.createElement("script");
  script.src = src;
  script.async = true;
  script.dataset.cfasync = "false";
  parent.appendChild(script);
}

/**
 * Native Banner in a clearly labelled slot above the footer, away from all
 * tool and download buttons. Loads lazily when near the viewport and only
 * with advertising consent. The SmartLink below it is plainly labelled
 * "Sponsored" so it can never be mistaken for site navigation.
 */
export function AdsterraFooterAds() {
  const allowed = useAdvertisingConsent();
  const slotRef = useRef<HTMLDivElement>(null);
  const loaded = useRef(false);

  useEffect(() => {
    if (!allowed || loaded.current || !slotRef.current) return;
    const slot = slotRef.current;
    const load = () => {
      if (loaded.current) return;
      loaded.current = true;
      loadScriptOnce(ADSTERRA_NATIVE.scriptSrc, slot);
    };
    if (typeof IntersectionObserver !== "function") {
      load();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          observer.disconnect();
          load();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(slot);
    return () => observer.disconnect();
  }, [allowed]);

  return (
    <aside
      aria-label="Advertisement"
      className="mx-auto w-full max-w-7xl px-4 pt-10 sm:px-6"
    >
      <p className="mb-1 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
        Advertisement
      </p>
      <div ref={slotRef} className="min-h-[90px]">
        <div id={ADSTERRA_NATIVE.containerId} />
      </div>
      <p className="mt-3 text-center text-xs text-muted-foreground">
        <span className="mr-2 rounded border border-border px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest">
          Sponsored
        </span>
        <a
          href={ADSTERRA_SMARTLINK_URL}
          target="_blank"
          rel="sponsored noopener noreferrer"
          className="underline underline-offset-2 hover:text-primary"
        >
          Sponsored link (advertisement)
        </a>
      </p>
    </aside>
  );
}

/** Social Bar, loaded once at idle time and only with advertising consent. */
export function AdsterraSocialBar() {
  const allowed = useAdvertisingConsent();

  useEffect(() => {
    if (!allowed) return;
    let idleId: number | undefined;
    let timerId: ReturnType<typeof setTimeout> | undefined;
    const load = () => loadScriptOnce(ADSTERRA_SOCIAL_BAR_SRC, document.body);
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(load, { timeout: 4000 });
    } else {
      timerId = setTimeout(load, 2000);
    }
    return () => {
      if (idleId !== undefined) window.cancelIdleCallback?.(idleId);
      if (timerId !== undefined) clearTimeout(timerId);
    };
  }, [allowed]);

  return null;
}

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  ADSTERRA_NATIVE,
  ADSTERRA_NATIVE_COLLAPSE_MS,
  ADSTERRA_SMARTLINK_URL,
  ADSTERRA_SOCIAL_BAR_DELAY_MS,
  ADSTERRA_SOCIAL_BAR_SRC,
  isAdContainerFilled,
} from "@/lib/adsterra";
import { canTrack, onConsentChange } from "@/lib/consent";

type ConsentState = "unknown" | "allowed" | "denied";

function useAdvertisingConsent(): ConsentState {
  const [state, setState] = useState<ConsentState>("unknown");
  useEffect(() => {
    let active = true;
    let revision = 0;
    const sync = async () => {
      const current = ++revision;
      const permitted = await canTrack("advertising");
      if (active && current === revision) setState(permitted ? "allowed" : "denied");
    };
    const unsubscribe = onConsentChange(() => void sync());
    void sync();
    return () => {
      active = false;
      unsubscribe();
    };
  }, []);
  return state;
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
 * The Native Banner invoke script fills exactly one container id, so a page
 * must never render that id twice. Higher placements (homepage mid-page,
 * blog article) register as "primary"; the footer placement then renders
 * only the labelled SmartLink instead of a second, duplicate-id slot that
 * would stay blank. Pages without a primary placement keep the footer slot.
 */
let primaryNativeCount = 0;
const primaryNativeListeners = new Set<() => void>();

function notifyPrimaryNative() {
  primaryNativeListeners.forEach((listener) => listener());
}

function subscribePrimaryNative(listener: () => void) {
  primaryNativeListeners.add(listener);
  return () => {
    primaryNativeListeners.delete(listener);
  };
}

function usePrimaryNativePresent() {
  return useSyncExternalStore(
    subscribePrimaryNative,
    () => primaryNativeCount > 0,
    () => false,
  );
}

function useRegisterPrimaryNative(enabled: boolean) {
  useEffect(() => {
    if (!enabled) return;
    primaryNativeCount += 1;
    notifyPrimaryNative();
    return () => {
      primaryNativeCount = Math.max(0, primaryNativeCount - 1);
      notifyPrimaryNative();
    };
  }, [enabled]);
}

/**
 * One labelled Native Banner slot, loaded only with advertising consent.
 * Primary placements (homepage/blog) load immediately on consent so the
 * invoke script gets the full page-view to fill; the footer slot stays
 * lazy near the viewport. If no creative fills the container within
 * ADSTERRA_NATIVE_COLLAPSE_MS of the load attempt (no fill, ad blocker,
 * consent denied), the reserved space collapses via visibility/height
 * (never display:none, which stops many networks rendering/counting) so
 * visitors never stare at a blank black box; a late fill re-opens it via
 * MutationObserver.
 */
function NativeBannerSlot({ className, primary = false }: { className?: string; primary?: boolean }) {
  const consent = useAdvertisingConsent();
  const slotRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const loadAttempted = useRef(false);
  const [collapsed, setCollapsed] = useState(false);

  useEffect(() => {
    if (consent === "denied") setCollapsed(true);
  }, [consent]);

  useEffect(() => {
    if (consent !== "allowed" || loadAttempted.current || !slotRef.current) return;
    const slot = slotRef.current;
    let collapseTimer: ReturnType<typeof setTimeout> | undefined;
    let observer: IntersectionObserver | undefined;
    let mutationObserver: MutationObserver | undefined;

    const checkFilled = () => {
      const container = containerRef.current;
      if (container && isAdContainerFilled(container)) {
        setCollapsed(false);
        if (collapseTimer !== undefined) clearTimeout(collapseTimer);
        return true;
      }
      return false;
    };

    const load = () => {
      if (loadAttempted.current) return;
      loadAttempted.current = true;
      // Re-append on each fresh mount (SPA navigation) so the invoke script
      // runs against this page's container instead of a removed one.
      document
        .querySelectorAll(`script[src="${ADSTERRA_NATIVE.scriptSrc}"]`)
        .forEach((old) => old.remove());
      const script = document.createElement("script");
      script.src = ADSTERRA_NATIVE.scriptSrc;
      script.async = true;
      script.dataset.cfasync = "false";
      slot.appendChild(script);

      if (containerRef.current && typeof MutationObserver === "function") {
        mutationObserver = new MutationObserver(() => checkFilled());
        mutationObserver.observe(containerRef.current, {
          childList: true,
          subtree: true,
          characterData: true,
        });
      }
      collapseTimer = setTimeout(() => {
        if (!checkFilled()) setCollapsed(true);
      }, ADSTERRA_NATIVE_COLLAPSE_MS);
    };

    if (primary || typeof IntersectionObserver !== "function") {
      load();
    } else {
      observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            observer?.disconnect();
            load();
          }
        },
        { rootMargin: "300px" },
      );
      observer.observe(slot);
    }
    return () => {
      observer?.disconnect();
      mutationObserver?.disconnect();
      if (collapseTimer !== undefined) clearTimeout(collapseTimer);
    };
  }, [consent, primary]);

  return (
    <aside
      aria-label="Advertisement"
      className={className ?? "mx-auto w-full max-w-7xl px-4 pt-10 sm:px-6"}
      aria-hidden={collapsed || undefined}
      style={
        collapsed
          ? { visibility: "hidden", height: 0, minHeight: 0, overflow: "hidden", paddingTop: 0, marginTop: 0 }
          : undefined
      }
    >
      <p className="mb-1 text-center text-[10px] uppercase tracking-widest text-muted-foreground">
        Advertisement
      </p>
      <div ref={slotRef} className="min-h-[90px]">
        <div ref={containerRef} id={ADSTERRA_NATIVE.containerId} />
      </div>
    </aside>
  );
}

/**
 * Higher Native Banner placement (homepage after the tools section, blog
 * articles). Clearly labelled and kept away from tool/download buttons.
 * Registering as primary suppresses the duplicate footer slot on this page.
 */
export function AdsterraNativeAd({ className }: { className?: string }) {
  useRegisterPrimaryNative(true);
  return <NativeBannerSlot className={className} primary />;
}

function SponsoredSmartLink() {
  return (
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
  );
}

/**
 * Footer placement: Native Banner (only when the page has no higher primary
 * placement, so the container id is never duplicated) plus the SmartLink,
 * plainly labelled "Sponsored" so it can never be mistaken for navigation.
 */
export function AdsterraFooterAds() {
  const primaryPresent = usePrimaryNativePresent();
  return (
    <div className="mx-auto w-full max-w-7xl px-4 pt-10 sm:px-6">
      {!primaryPresent && <NativeBannerSlot className="" />}
      <SponsoredSmartLink />
    </div>
  );
}

/**
 * Social Bar, consent-gated and lazy: loads about a second after consent is
 * known, or on the visitor's first scroll, whichever comes first.
 */
export function AdsterraSocialBar() {
  const consent = useAdvertisingConsent();

  useEffect(() => {
    if (consent !== "allowed") return;
    let loaded = false;
    const load = () => {
      if (loaded) return;
      loaded = true;
      loadScriptOnce(ADSTERRA_SOCIAL_BAR_SRC, document.body);
    };
    const timerId = setTimeout(load, ADSTERRA_SOCIAL_BAR_DELAY_MS);
    window.addEventListener("scroll", load, { once: true, passive: true });
    return () => {
      clearTimeout(timerId);
      window.removeEventListener("scroll", load);
    };
  }, [consent]);

  return null;
}

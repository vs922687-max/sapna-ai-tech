import { useEffect, useRef, useState } from "react";
import { canTrack, onConsentChange } from "@/lib/consent";

const SCRIPT_SRC = "https://bauval.org/21/3094ea9f370649626b8844b2e4bbed40";
const CONTAINER_ID = "container-3094ea9f370649626b8844b2e4bbed40";

/** The provider owns only this empty host, never React's page controls. */
export function NativeBanner() {
  const hostRef = useRef<HTMLDivElement>(null);
  const [allowed, setAllowed] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let disposed = false;
    let revision = 0;
    const sync = async () => {
      const current = ++revision;
      const permitted = await canTrack("advertising");
      if (!disposed && current === revision) {
        setAllowed(permitted);
        setFailed(false);
      }
    };
    void sync();
    const unsubscribe = onConsentChange(() => void sync());
    return () => {
      disposed = true;
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    const host = hostRef.current;
    if (!allowed || failed || !host) return;
    const container = document.createElement("div");
    container.id = CONTAINER_ID;
    container.style.width = "100%";
    const script = document.createElement("script");
    script.src = SCRIPT_SRC;
    script.async = true;
    script.fetchPriority = "high";
    script.setAttribute("data-cfasync", "false");
    script.onerror = () => setFailed(true);
    // The target exists before an async script can run, including cached loads.
    host.replaceChildren(container, script);
    return () => {
      script.onerror = null;
      host.replaceChildren();
    };
  }, [allowed, failed]);

  if (!allowed || failed) return null;

  return (
    <aside aria-label="Advertisement" data-testid="native-banner" className="mx-auto mt-16 w-full max-w-7xl px-4 sm:px-6">
      <p className="mb-3 text-center text-[10px] uppercase tracking-widest text-muted-foreground">Advertisement</p>
      <div
        ref={hostRef}
        className="relative isolate mx-auto min-h-[180px] w-full min-w-0 overflow-hidden rounded-xl border border-border/50 bg-card/20"
        style={{ contain: "layout paint", overflowWrap: "anywhere" }}
      />
    </aside>
  );
}
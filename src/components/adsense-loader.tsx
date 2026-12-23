import { useEffect } from "react";
import { canTrack, onConsentChange } from "@/lib/consent";

let reloadRequested = false;

/** Reload once after consent withdrawal: removing the tag cannot stop already-running Google ad code. */
function requestAdvertisingReload() {
  if (reloadRequested) return;
  reloadRequested = true;
  window.location.reload();
}

const SCRIPT_SRC = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-4119150710486933";

export function AdSenseLoader() {
  useEffect(() => {
    let disposed = false;
    let revision = 0;
    let script: HTMLScriptElement | undefined;
    let revoked = false;
    const sync = async () => {
      const current = ++revision;
      const allowed = await canTrack("advertising");
      if (disposed || revoked || current !== revision) return;
      if (allowed) {
        if (script) return;
        script = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`) ?? document.createElement("script");
        script.src = SCRIPT_SRC;
        script.async = true;
        script.crossOrigin = "anonymous";
        if (!script.isConnected) document.head.appendChild(script);
      } else if (script) {
        script.remove();
        script = undefined;
        revoked = true;
        // Removing the tag cannot stop already-running provider code or auto ads.
        requestAdvertisingReload();
      }
    };
    const unsubscribe = onConsentChange(() => void sync());
    void sync();
    return () => {
      disposed = true;
      revision++;
      unsubscribe();
      script?.remove();
    };
  }, []);
  return null;
}

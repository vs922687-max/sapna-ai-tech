import { useEffect } from "react";
import { onConsentChange, readChoice } from "@/lib/consent";
import { mountSocialBar, requestAdvertisingReload } from "@/lib/social-bar";

const SCRIPT_SRC = "https://bauval.org/14/36201817804d90b2aaa6fe67efb50391";

/** Mounted once in the document shell; no provider script is emitted during SSR. */
export function SocialBar() {
  useEffect(() => mountSocialBar({
    // Unlike regional defaults, this placement requires an explicit advertising grant.
    isGranted: () => readChoice("advertising") === "granted",
    subscribe: onConsentChange,
    insert: () => {
      const script = document.createElement("script");
      script.src = SCRIPT_SRC;
      script.async = true;
      script.setAttribute("data-cfasync", "false");
      document.body.appendChild(script);
      return () => script.remove();
    },
    reload: requestAdvertisingReload,
  }), []);
  return null;
}
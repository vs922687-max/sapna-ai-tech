/** Adsterra units approved by the site owner: exactly these three formats. */
export const ADSTERRA_NATIVE = {
  scriptSrc:
    "https://pl28344903.effectivecpmnetwork.com/9f4baecfcbfc8a83b4bf5ee6b5d2e5b4/invoke.js",
  containerId: "container-9f4baecfcbfc8a83b4bf5ee6b5d2e5b4",
} as const;

export const ADSTERRA_SOCIAL_BAR_SRC =
  "https://pl28344905.effectivecpmnetwork.com/0f/71/6c/0f716c3e1df5a8e51a0c3c8b2a7b4ee8.js";

export const ADSTERRA_SMARTLINK_URL = "https://araplhn.org/4/5f4102919ec915e79916dd59aa982e51";

/** Collapse the reserved Native Banner slot if no creative fills it in time.
 * Generous on purpose: slow mobile connections can take well over 5s. */
export const ADSTERRA_NATIVE_COLLAPSE_MS = 15000;

/** Social Bar loads this long after advertising consent (or on first scroll). */
export const ADSTERRA_SOCIAL_BAR_DELAY_MS = 1000;

/**
 * A Native Banner container counts as filled once the ad script has put any
 * element or visible text inside it. The invoke script targets one container
 * id, so a page must render that id only once (see adsterra-ads.tsx).
 */
export function isAdContainerFilled(container: {
  childElementCount: number;
  textContent: string | null;
}): boolean {
  return container.childElementCount > 0 || (container.textContent ?? "").trim().length > 0;
}

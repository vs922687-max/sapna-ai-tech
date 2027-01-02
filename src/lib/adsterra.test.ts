import { describe, expect, test } from "bun:test";
import {
  ADSTERRA_NATIVE,
  ADSTERRA_NATIVE_COLLAPSE_MS,
  ADSTERRA_SMARTLINK_URL,
  ADSTERRA_SOCIAL_BAR_DELAY_MS,
  ADSTERRA_SOCIAL_BAR_SRC,
  isAdContainerFilled,
} from "./adsterra";

describe("Adsterra approved units", () => {
  test("contains exactly the native, social bar and smartlink units", () => {
    expect(ADSTERRA_NATIVE.scriptSrc).toContain("9f4baecfcbfc8a83b4bf5ee6b5d2e5b4");
    expect(ADSTERRA_NATIVE.containerId).toBe("container-9f4baecfcbfc8a83b4bf5ee6b5d2e5b4");
    expect(ADSTERRA_SOCIAL_BAR_SRC).toContain("0f716c3e1df5a8e51a0c3c8b2a7b4ee8");
    expect(ADSTERRA_SMARTLINK_URL).toStartWith("https://");
  });

  test("collapses an unfilled native slot after about fifteen seconds", () => {
    expect(ADSTERRA_NATIVE_COLLAPSE_MS).toBe(15000);
    expect(isAdContainerFilled({ childElementCount: 0, textContent: "" })).toBe(false);
    expect(isAdContainerFilled({ childElementCount: 0, textContent: "  " })).toBe(false);
    expect(isAdContainerFilled({ childElementCount: 0, textContent: null })).toBe(false);
    expect(isAdContainerFilled({ childElementCount: 1, textContent: "" })).toBe(true);
    expect(isAdContainerFilled({ childElementCount: 0, textContent: "Ad" })).toBe(true);
  });

  test("loads the social bar about a second after consent", () => {
    expect(ADSTERRA_SOCIAL_BAR_DELAY_MS).toBe(1000);
  });
});

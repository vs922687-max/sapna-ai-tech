import { describe, expect, test } from "bun:test";
import {
  ADSTERRA_NATIVE,
  ADSTERRA_SMARTLINK_URL,
  ADSTERRA_SOCIAL_BAR_SRC,
} from "./adsterra";

describe("Adsterra approved units", () => {
  test("contains exactly the native, social bar and smartlink units", () => {
    expect(ADSTERRA_NATIVE.scriptSrc).toContain("9f4baecfcbfc8a83b4bf5ee6b5d2e5b4");
    expect(ADSTERRA_NATIVE.containerId).toBe(
      "container-9f4baecfcbfc8a83b4bf5ee6b5d2e5b4",
    );
    expect(ADSTERRA_SOCIAL_BAR_SRC).toContain("0f716c3e1df5a8e51a0c3c8b2a7b4ee8");
    expect(ADSTERRA_SMARTLINK_URL).toStartWith("https://");
  });
});

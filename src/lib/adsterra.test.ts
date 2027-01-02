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
    expect(ADSTERRA_NATIVE.scriptSrc).toBe(
      "https://bauval.org/21/3094ea9f370649626b8844b2e4bbed40",
    );
    expect(ADSTERRA_NATIVE.containerId).toBe("container-3094ea9f370649626b8844b2e4bbed40");
    expect(ADSTERRA_SOCIAL_BAR_SRC).toBe(
      "https://bauval.org/14/36201817804d90b2aaa6fe67efb50391",
    );
    expect(ADSTERRA_SMARTLINK_URL).toBe(
      "https://araplhn.org/4/5f4102919ec915e79916dd59aa982e51",
    );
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

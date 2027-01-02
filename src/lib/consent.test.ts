import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { isConsentRequiredCountry, parseTraceCountry, readChoice, saveChoices } from "./consent";

describe("advertising-only preferences", () => {
  function withBrowser(run: (signals: unknown[][]) => void) {
    const keys = ["window", "localStorage", "navigator"] as const;
    const previous = keys.map((key) => Object.getOwnPropertyDescriptor(globalThis, key));
    const storage = new Map<string, string>();
    const signals: unknown[][] = [];
    const window = Object.assign(new EventTarget(), { gtag: (...args: unknown[]) => signals.push(args) });
    Object.defineProperty(globalThis, "window", { configurable: true, value: window });
    Object.defineProperty(globalThis, "localStorage", { configurable: true, value: {
      getItem: (key: string) => storage.get(key) ?? null,
      setItem: (key: string, value: string) => { storage.set(key, value); },
    } });
    Object.defineProperty(globalThis, "navigator", { configurable: true, value: {} });
    try { run(signals); } finally {
      keys.forEach((key, index) => {
        const descriptor = previous[index];
        if (descriptor) Object.defineProperty(globalThis, key, descriptor);
        else Reflect.deleteProperty(globalThis, key);
      });
    }
  }

  it("withdrawing advertising preserves analytics and denies all three ad signals", () => {
    withBrowser((signals) => {
      saveChoices({ analytics: "granted", advertising: "granted" });
      signals.length = 0;
      saveChoices({ advertising: "denied" });
      assert.equal(readChoice("analytics"), "granted");
      assert.equal(readChoice("advertising"), "denied");
      assert.deepEqual(signals.at(-1), ["consent", "update", {
        ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied",
      }]);
    });
  });

  it("granting advertising does not grant analytics", () => {
    withBrowser(() => {
      saveChoices({ analytics: "denied" });
      saveChoices({ advertising: "granted" });
      assert.equal(readChoice("analytics"), "denied");
      assert.equal(readChoice("advertising"), "granted");
    });
  });
});
describe("consent region detection", () => {
  it("India and US do not require a consent banner", () => {
    assert.equal(isConsentRequiredCountry("IN"), false);
    assert.equal(isConsentRequiredCountry("US"), false);
  });

  it("EU, UK and Canada stay fail-closed behind consent", () => {
    for (const country of ["DE", "FR", "GB", "CA"]) {
      assert.equal(isConsentRequiredCountry(country), true, country);
    }
    assert.equal(isConsentRequiredCountry(null), true);
  });

  it("parses only a trace answering for this host", () => {
    const trace = "fl=1\nh=www.bharataisathi.com\nloc=IN\n";
    assert.equal(parseTraceCountry(trace, "www.bharataisathi.com"), "IN");
    assert.equal(parseTraceCountry(trace, "other.example"), null);
    assert.equal(parseTraceCountry("h=www.bharataisathi.com\nloc=XX\n", "www.bharataisathi.com"), null);
    assert.equal(parseTraceCountry("h=www.bharataisathi.com\n", "www.bharataisathi.com"), null);
  });
});

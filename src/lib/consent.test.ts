import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { readChoice, saveChoices } from "./consent";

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
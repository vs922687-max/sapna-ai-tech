import { describe, it as test } from "node:test";
import assert from "node:assert/strict";
import { mountSocialBar, requestAdvertisingReload } from "./social-bar";

function setup(initial: boolean) {
  let granted = initial;
  let listener = () => {};
  let inserted = 0;
  let removed = 0;
  let reloaded = 0;
  let unsubscribed = false;
  const cleanup = mountSocialBar({
    isGranted: () => granted,
    subscribe: (sync) => {
      listener = sync;
      return () => { unsubscribed = true; };
    },
    insert: () => {
      inserted++;
      return () => { removed++; };
    },
    reload: () => { reloaded++; },
  });
  return {
    change(value: boolean) { granted = value; listener(); },
    cleanup,
    counts: () => ({ inserted, removed, reloaded, unsubscribed }),
  };
}

describe("Social Bar advertising consent", () => {
  test("simultaneous ad-provider withdrawals request only one page refresh", () => {
    let reloads = 0;
    const reload = () => { reloads++; };
    requestAdvertisingReload(reload);
    requestAdvertisingReload(reload);
    assert.equal(reloads, 1);
  });
  test("does not insert without advertising permission", () => {
    const bar = setup(false);
    bar.change(false);
    assert.equal(bar.counts().inserted, 0);
    bar.cleanup();
  });
  test("inserts once on an existing grant or a new grant", () => {
    for (const initial of [false, true]) {
      const bar = setup(initial);
      bar.change(true);
      bar.change(true);
      assert.equal(bar.counts().inserted, 1);
      bar.cleanup();
    }
  });
  test("withdrawal removes the script and reloads once to stop provider code", () => {
    const bar = setup(true);
    bar.change(false);
    bar.change(false);
    assert.deepEqual(bar.counts(), { inserted: 1, removed: 1, reloaded: 1, unsubscribed: false });
    bar.cleanup();
  });
  test("unmount removes the script and consent listener without reloading", () => {
    const bar = setup(true);
    bar.cleanup();
    assert.deepEqual(bar.counts(), { inserted: 1, removed: 1, reloaded: 0, unsubscribed: true });
  });
});
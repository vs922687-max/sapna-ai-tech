import { it } from "node:test";
import assert from "node:assert/strict";
import { fetchCurrencyRate } from "./currency-rates";

it("same currency converts at 1 without a network request", async () => {
  assert.deepEqual(await fetchCurrencyRate("INR", "INR", undefined, async () => { throw new Error("Must not fetch"); }), { rate: 1, date: "" });
});

it("AED conversion uses the matching v2 reference rate and its date", async () => {
  const rate = await fetchCurrencyRate("USD", "AED", undefined, async (url) => {
    assert.equal(String(url), "https://api.frankfurter.dev/v2/rates?base=USD&quotes=AED");
    return Response.json([{ base: "USD", quote: "AED", rate: 3.6725, date: "2026-12-20" }]);
  });
  assert.equal(100 * rate.rate, 367.25);
  assert.equal(rate.date, "2026-12-20");
});

it("failed or missing rates are not treated as successful conversions", async () => {
  await assert.rejects(fetchCurrencyRate("USD", "AED", undefined, async () => new Response("", { status: 404 })));
  await assert.rejects(fetchCurrencyRate("USD", "AED", undefined, async () => Response.json([{ base: "USD", quote: "INR", rate: 92, date: "2026-12-20" }])));
});
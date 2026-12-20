export const CURRENCIES = ["INR", "USD", "EUR", "GBP", "JPY", "AUD", "CAD", "CHF", "CNY", "SGD", "AED", "SAR", "HKD", "NZD", "ZAR"] as const;

export async function fetchCurrencyRate(from: string, to: string, signal?: AbortSignal, request: typeof fetch = fetch): Promise<{ rate: number; date: string }> {
  if (from === to) return { rate: 1, date: "" };
  const response = await request(`https://api.frankfurter.dev/v2/rates?base=${encodeURIComponent(from)}&quotes=${encodeURIComponent(to)}`, { ...(signal ? { signal } : {}) });
  if (!response.ok) throw new Error("Reference rate unavailable. Please try again later.");
  const data: unknown = await response.json();
  if (!Array.isArray(data)) throw new Error("Reference rate unavailable. Please try again later.");
  const row = data.find((value: unknown) => typeof value === "object" && value !== null && "base" in value && value.base === from && "quote" in value && value.quote === to);
  if (!row || typeof row.rate !== "number" || !Number.isFinite(row.rate) || row.rate <= 0 || typeof row.date !== "string") {
    throw new Error("Reference rate unavailable. Please try again later.");
  }
  return { rate: row.rate, date: row.date };
}
/**
 * Small pricing helpers to format and convert prices between USD and other currencies.
 * - Product prices are stored as USD-based numbers in `data/products.ts`.
 * - Display currency is controlled by NEXT_PUBLIC_CURRENCY (client) and EXCHANGE_RATE_USD_TO_ILS.
 */

export function getExchangeRate(): number {
  // default USD -> ILS approx; overridable via env
  const raw = process.env.NEXT_PUBLIC_EXCHANGE_RATE_USD_TO_ILS || process.env.EXCHANGE_RATE_USD_TO_ILS || "3.26";
  const v = parseFloat(raw);
  return Number.isFinite(v) && v > 0 ? v : 3.26;
}

export function getDisplayCurrency(): string {
  return (process.env.NEXT_PUBLIC_CURRENCY || "ILS").toUpperCase();
}

export function formatPrice(amountUsd: number): string {
  const currency = getDisplayCurrency();
  if (currency === "ILS") {
    const rate = getExchangeRate();
    const ils = amountUsd * rate;
    return new Intl.NumberFormat("en-IL", { style: "currency", currency: "ILS" }).format(ils);
  }
  return new Intl.NumberFormat(undefined, { style: "currency", currency: currency }).format(amountUsd);
}

// server helper to convert amount for Stripe unit_amount (minor currency unit cents/agorot)
export function amountForStripe(amountUsd: number, stripeCurrency: string, exchangeRate?: number) {
  const currency = (stripeCurrency || "usd").toLowerCase();
  let value = amountUsd;
  if (currency === "ils") {
    const rate = exchangeRate || parseFloat(process.env.EXCHANGE_RATE_USD_TO_ILS || "3.26");
    value = amountUsd * rate;
  }
  // multiply by 100 and round to support cents/agos
  return Math.round(value * 100);
}

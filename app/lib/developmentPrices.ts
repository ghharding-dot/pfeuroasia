export const developmentOptions = [
  ...Array.from({ length: 10 }, (_, index) => `${index + 1}-bedroom`),
  "Penthouse",
];

export function readDevelopmentPrices(body: Record<string, unknown>) {
  const prices: Record<string, number> = {};
  for (const option of developmentOptions) {
    const raw = body[`from-${option}`];
    if (raw === "" || raw == null) continue;
    const amount = Number(raw);
    if (!Number.isSafeInteger(amount) || amount <= 0) return null;
    prices[option] = amount;
  }
  return prices;
}

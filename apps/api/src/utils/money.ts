/**
 * Formats a non-negative finite number with at most two decimal places
 * into a canonical fixed-2 decimal string for PostgreSQL numeric columns.
 */
export function toMoneyString(value: number): string {
  return value.toFixed(2);
}

/**
 * Parses a PostgreSQL numeric string (e.g. "49.99") into a JS number
 * for JSON API responses.
 */
export function fromMoneyString(value: string): number {
  return Number(value);
}

/**
 * Multiplies a decimal price string (e.g. "49.99") by a positive integer
 * ticket count using exact BigInt cent arithmetic, preventing IEEE-754 drift.
 */
export function multiplyMoneyByInteger(
  unitPrice: string,
  quantity: number
): string {
  const normalized = Number(unitPrice).toFixed(2);
  const [wholePart = '0', fracPart = '00'] = normalized.split('.');
  const cents = BigInt(wholePart) * 100n + BigInt(fracPart.padEnd(2, '0'));
  const totalCents = cents * BigInt(quantity);
  const totalWhole = totalCents / 100n;
  const totalFrac = (totalCents % 100n).toString().padStart(2, '0');
  return `${totalWhole.toString()}.${totalFrac}`;
}

/**
 * Applies a percentage discount (0.00 to 100.00, up to 2 decimal places)
 * to a decimal price string using exact BigInt basis-point arithmetic
 * with half-up rounding to the nearest cent.
 */
export function applyPercentageDiscount(
  unitPrice: string,
  discountPercentage: string | number
): string {
  const normalizedPrice = Number(unitPrice).toFixed(2);
  const normalizedDiscount = Number(discountPercentage).toFixed(2);

  const [priceWhole = '0', priceFrac = '00'] = normalizedPrice.split('.');
  const priceCents = BigInt(priceWhole) * 100n + BigInt(priceFrac.padEnd(2, '0'));

  const [discWhole = '0', discFrac = '00'] = normalizedDiscount.split('.');
  const discountBps = BigInt(discWhole) * 100n + BigInt(discFrac.padEnd(2, '0'));

  if (discountBps <= 0n) {
    return normalizedPrice;
  }
  if (discountBps >= 10000n) {
    return '0.00';
  }

  const discountedCents =
    (priceCents * (10000n - discountBps) + 5000n) / 10000n;
  const whole = discountedCents / 100n;
  const frac = (discountedCents % 100n).toString().padStart(2, '0');
  return `${whole.toString()}.${frac}`;
}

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

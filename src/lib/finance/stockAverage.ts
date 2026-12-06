// Average buy price of a stock across several purchases (weighted by quantity), and the price needed
// to reach a target average with one more purchase. Plain TypeScript; tests: growth/test/stock-average.test.mjs.

export interface Lot { quantity: number; price: number }

export function averagePrice(lots: Lot[]) {
  const valid = lots.filter((l) => l.quantity > 0 && l.price >= 0);
  const quantity = valid.reduce((s, l) => s + l.quantity, 0);
  const invested = valid.reduce((s, l) => s + l.quantity * l.price, 0);
  return { quantity, invested, average: quantity > 0 ? invested / quantity : 0 };
}

/** Shares to buy at `buyPrice` so the average falls (or rises) to `target`. Null if the target cannot be reached. */
export function sharesForTarget(lots: Lot[], buyPrice: number, target: number): number | null {
  const { quantity, average } = averagePrice(lots);
  if (quantity === 0 || buyPrice === target) return null;
  const q = (quantity * (average - target)) / (target - buyPrice);
  return Number.isFinite(q) && q > 0 ? Math.ceil(q) : null;
}

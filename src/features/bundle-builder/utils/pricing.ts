import { financingExample } from '../api/catalog';
import type { Line, Prices } from '../types';

export function monthlyPayment(price: number) {
  return Math.round(price * financingExample.monthlyPayment / financingExample.bundlePrice);
}

export function discountPercent({ price, original }: Prices) {
  return original > price ? Math.floor(100 * (1 - price / original)) : 0;
}

export function linePrices({ product, quantity }: Line): Prices {
  const pairs = product.pair ? Math.floor(quantity / 2) : 0;
  const singles = quantity - pairs * 2;
  return {
    price: singles * product.price + pairs * (product.pair?.price ?? 0),
    original: singles * product.original + pairs * (product.pair?.original ?? 0),
  };
}

export function totals(lines: Line[]): Prices {
  return lines.reduce(
    (sum, line) => {
      const item = linePrices(line);
      return { price: sum.price + item.price, original: sum.original + item.original };
    },
    { price: 0, original: 0 },
  );
}

import { lineKey, options, products, steps } from './catalog';
import type { Prices, Product, Variant } from './catalog';

export interface Bundle {
  open: string | null;
  active: Record<string, string>;
  quantities: Record<string, number>;
}

export interface Line {
  product: Product;
  variant: Variant;
  key: string;
  quantity: number;
}

function record(value: unknown): Record<string, unknown> {
  return value !== null && typeof value === 'object' ? { ...value } : {};
}

export function configuration(input?: unknown): Bundle {
  const saved = record(input);
  const savedActive = record(saved.active);
  const savedQuantities = record(saved.quantities);
  const open = steps.find((step) => step.id === saved.open)?.id ?? steps[0].id;
  const bundle: Bundle = { open: saved.open === null ? null : open, active: {}, quantities: {} };

  for (const product of products) {
    const variants = options(product);
    bundle.active[product.id] = (
      variants.find((v) => v.id === savedActive[product.id]) ?? variants[0]
    ).id;
    for (const variant of variants) {
      const key = lineKey(product, variant);
      const value = savedQuantities[key];
      bundle.quantities[key] =
        typeof value === 'number' && Number.isSafeInteger(value) && value >= 0
          ? value
          : variant.initial;
    }
  }
  return bundle;
}

export function selection(quantities: Bundle['quantities']): Line[] {
  return products
    .flatMap((product) =>
      options(product).map((variant) => {
        const key = lineKey(product, variant);
        return { product, variant, key, quantity: quantities[key] };
      }),
    )
    .filter((line) => line.quantity > 0);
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

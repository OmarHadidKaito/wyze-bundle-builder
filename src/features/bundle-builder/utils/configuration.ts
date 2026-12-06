import { lineKey, options, products, steps } from '../api/catalog';
import type { Bundle, Line, Product } from '../types';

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


export function productSelection(bundle: Bundle, product: Product) {
  const variants = options(product);
  const active = variants.find(variant => variant.id === bundle.active[product.id]) ?? variants[0];
  return {
    active,
    quantity: bundle.quantities[lineKey(product, active)],
    selected: variants.some(variant => bundle.quantities[lineKey(product, variant)] > 0),
  };
}

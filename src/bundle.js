import catalog from './catalog.json' with { type: 'json' };

export const { products, steps, reviewOrder } = catalog;
export const storageKey = 'wyze.bundle.v1';
export const money = cents => (cents / 100).toLocaleString('en-US', { style: 'currency', currency: 'USD' });

export function options(product) {
  return product.variants ?? [{ id: 'standard', image: product.image, initial: product.initial }];
}

export const lineKey = (product, variant) => product.id + '/' + variant.id;

export function configuration(saved) {
  const quantities = {};
  const active = {};
  for (const product of products) {
    const variants = options(product);
    active[product.id] = variants.find(v => v.id === saved?.active?.[product.id])?.id ?? variants[0].id;
    for (const variant of variants) {
      const key = lineKey(product, variant);
      const value = saved?.quantities?.[key];
      quantities[key] = Number.isSafeInteger(value) && value >= 0 ? value : variant.initial;
    }
  }
  const open = saved?.open;
  return { quantities, active, open: open === null || steps.some(step => step.id === open) ? open : steps[0].id };
}

export function loadBundle() {
  try {
    return configuration(JSON.parse(localStorage.getItem(storageKey)));
  } catch {
    return configuration();
  }
}

export function selection(quantities) {
  return products.flatMap(product => options(product).map(variant => {
    const key = lineKey(product, variant);
    return { product, variant, key, quantity: quantities[key] };
  })).filter(line => line.quantity > 0);
}

export function totals(lines) {
  return lines.reduce((sum, { product, quantity }) => ({
    price: sum.price + product.price * quantity,
    original: sum.original + product.original * quantity
  }), { price: 0, original: 0 });
}


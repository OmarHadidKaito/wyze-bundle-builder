import type { Product, Variant } from '../types';
import data from './catalog.json';

export const products: Product[] = data.products;
export const { steps, reviewOrder, financingExample } = data;

export function options(product: Product): Variant[] {
  return (
    product.variants ?? [{ id: 'standard', image: product.image, initial: product.initial ?? 0 }]
  );
}

export const lineKey = (product: Product, variant: Variant) => product.id + '/' + variant.id;

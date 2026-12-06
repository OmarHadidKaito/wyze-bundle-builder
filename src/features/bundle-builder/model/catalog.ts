import data from './catalog.json';

export interface Prices {
  price: number;
  original: number;
}

export interface Variant {
  id: string;
  label?: string;
  image: string | null;
  initial: number;
}

export interface Product extends Prices {
  id: string;
  category: string;
  name: string;
  description: string;
  details: string;
  image: string | null;
  pair?: Prices;
  variants?: Variant[];
  initial?: number;
}

export const products: Product[] = data.products;
export const { steps, reviewOrder, financingExample } = data;

export function options(product: Product): Variant[] {
  return (
    product.variants ?? [{ id: 'standard', image: product.image, initial: product.initial ?? 0 }]
  );
}

export const lineKey = (product: Product, variant: Variant) => product.id + '/' + variant.id;
const currency = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
export const money = (cents: number) => currency.format(cents / 100);

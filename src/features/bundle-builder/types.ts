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

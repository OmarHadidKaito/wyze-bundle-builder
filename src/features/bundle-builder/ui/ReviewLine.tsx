import { QuantityStepper } from '../../../shared/ui/QuantityStepper';
import { linePrices } from '../model/bundle';
import type { Line } from '../model/bundle';
import { money } from '../model/catalog';
import { ProductImage } from './ProductImage';

export function ReviewLine({
  line,
  adjust,
}: {
  line: Line;
  adjust: (key: string, delta: number) => void;
}) {
  const { product, variant, key, quantity } = line;
  const { price, original } = linePrices(line);
  const monthly = product.category === 'plan' ? '/mo' : '';

  return (
    <li className="flex min-h-[42px] items-center gap-2 text-sm leading-4 sm:gap-3">
      <div className="grid size-[42px] shrink-0 place-items-center rounded bg-white p-1">
        <ProductImage image={variant.image} />
      </div>
      <div className="min-w-0 flex-1">
        {product.name}
        {variant.label && (
          <span className="block text-[10px] leading-3 text-gray-600">{variant.label}</span>
        )}
      </div>
      <QuantityStepper
        compact
        name={[product.name, variant.label].filter(Boolean).join(' ')}
        value={quantity}
        onChange={(delta) => adjust(key, delta)}
      />
      <div className="min-w-11 text-right">
        {original > price && (
          <del className="block font-light text-gray-600">
            {money(original)}
            {monthly}
          </del>
        )}
        <strong className="font-medium text-accent">
          {price === 0 ? 'FREE' : money(price) + monthly}
        </strong>
      </div>
    </li>
  );
}

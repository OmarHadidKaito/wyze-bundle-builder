import { QuantityStepper } from '../../../shared/ui/QuantityStepper';
import { lineKey, money, options } from '../model/catalog';
import type { Product } from '../model/catalog';
import type { BundleController } from '../model/useBundle';
import { ProductImage } from './ProductImage';

interface Props extends Pick<BundleController, 'bundle' | 'adjust' | 'choose'> {
  product: Product;
  onDetails: (product: Product) => void;
}

export function ProductCard({ product, bundle, choose, adjust, onDetails }: Props) {
  const variants = options(product);
  const active = variants.find((v) => v.id === bundle.active[product.id]) ?? variants[0];
  const selected = variants.some((v) => bundle.quantities[lineKey(product, v)] > 0);
  const key = lineKey(product, active);
  const discounted = product.original > product.price;

  return (
    <article
      className={
        'grid min-h-40 w-full grid-cols-[30%_1fr] items-center gap-3 rounded-[10px] border-2 bg-white p-2 min-[660px]:w-[calc(50%-7.5px)] ' +
        (selected ? 'border-accent/65' : 'border-transparent')
      }
    >
      <div className="relative grid h-full min-h-24 place-items-center">
        {discounted && (
          <span className="absolute top-0 left-0 z-10 rounded-full bg-accent px-1.5 py-0.5 text-xs leading-4 text-white">
            Save {Math.floor(100 * (1 - product.price / product.original))}%
          </span>
        )}
        <div className="aspect-square w-full">
          <ProductImage image={active.image} />
        </div>
      </div>
      <div className="min-w-0">
        <h3 className="text-base leading-5 font-medium">{product.name}</h3>
        <p className="mt-1.5 text-[13px] leading-4 font-light tracking-wide">
          {product.description}{' '}
          <button className="font-normal text-accent underline" onClick={() => onDetails(product)}>
            Learn More
          </button>
        </p>
        {product.variants && (
          <div
            role="group"
            aria-label={product.name + ' color'}
            className="mt-2.5 flex flex-wrap gap-1"
          >
            {variants.map((v) => (
              <button
                key={v.id}
                aria-pressed={v.id === active.id}
                onClick={() => choose(product.id, v.id)}
                className="flex items-center gap-1 border border-gray-200 px-1.5 py-1 text-[11px] leading-4 aria-pressed:border-teal-500/60 aria-pressed:bg-teal-50/50"
              >
                <img src={v.image ?? undefined} alt="" className="size-4 object-contain" />
                {v.label}
              </button>
            ))}
          </div>
        )}
        <div className="mt-2 flex flex-wrap items-center justify-between gap-1">
          <QuantityStepper
            name={[product.name, active.label].filter(Boolean).join(' ')}
            value={bundle.quantities[key]}
            onChange={(delta) => adjust(key, delta)}
          />
          <div className="flex flex-col items-end leading-5 font-light">
            {discounted && <del className="text-red-700">{money(product.original)}</del>}
            <span>{money(product.price)}</span>
          </div>
        </div>
      </div>
    </article>
  );
}

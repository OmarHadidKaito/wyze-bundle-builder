import { Webcam, ChevronDown, ChevronUp, Layers, Radio, Shield } from 'lucide-react';
import { productSelection } from '../utils/configuration';
import { lineKey, products, steps } from '../api/catalog';
import type { Product } from '../types';
import type { BundleController } from '../hooks/useBundle';
import { ProductCard } from './ProductCard';

const icons = new Map([
  ['cameras', Webcam],
  ['plan', Shield],
  ['sensors', Radio],
  ['accessories', Layers],
]);

interface Props extends Pick<
  BundleController,
  'bundle' | 'lines' | 'toggle' | 'choose' | 'adjust'
> {
  onDetails: (product: Product) => void;
  review: () => void;
}

export function Builder({ bundle, lines, toggle, choose, adjust, onDetails, review }: Props) {
  return (
    <section aria-label="System builder">
      {steps.map((step, index) => {
        const open = bundle.open === step.id;
        const Icon = icons.get(step.id) ?? Layers;
        const count = new Set(
          lines.filter((line) => line.product.category === step.id).map((line) => line.product.id),
        ).size;
        const next = steps[index + 1];

        function advance() {
          if (!next) return review();
          toggle(next.id);
          document.getElementById('heading-' + next.id)?.focus();
        }

        return (
          <section
            key={step.id}
            className={open ? 'rounded-[10px] bg-panel' : 'border-b border-divider'}
          >
            <h2>
              <button
                className="w-full text-left"
                id={'heading-' + step.id}
                aria-expanded={open}
                aria-controls={'body-' + step.id}
                onClick={() => toggle(open ? null : step.id)}
              >
                <span className="eyebrow block border-b border-neutral-400 px-[15px] pt-3 pb-1">
                  Step {index + 1} of {steps.length}
                </span>
                <span className="flex min-h-[60px] items-center gap-2 px-[15px]">
                  <Icon size={25} strokeWidth={1.25} className="shrink-0 text-gray-600" />
                  <span className="text-[20px] leading-6 font-medium sm:text-[22px]">
                    {step.title}
                  </span>
                  <span className="ml-auto flex shrink-0 items-center gap-1 text-xs text-accent sm:text-sm">
                    {open && <span>{count} selected</span>}
                    {open ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                  </span>
                </span>
              </button>
            </h2>
            <div id={'body-' + step.id} hidden={!open} className="px-[15px] pb-5">
              <div className="flex flex-wrap justify-center gap-[15px]">
                {products
                  .filter((p) => p.category === step.id)
                  .map((product) => {
                    const selection = productSelection(bundle, product);
                    return (
                      <ProductCard
                        key={product.id}
                        product={product}
                        {...selection}
                        onChoose={(id) => choose(product.id, id)}
                        onAdjust={(delta) => adjust(lineKey(product, selection.active), delta)}
                        onDetails={() => onDetails(product)}
                      />
                    );
                  })}
              </div>
              <button className="outline-button mx-auto mt-[15px] block" onClick={advance}>
                {next ? 'Next: ' + next.title : 'Review your system'}
              </button>
            </div>
          </section>
        );
      })}
    </section>
  );
}

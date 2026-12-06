import { Truck } from 'lucide-react';
import { totals } from '../model/bundle';
import { financingExample, money, reviewOrder, steps } from '../model/catalog';
import type { BundleController } from '../model/useBundle';
import { ReviewLine } from './ReviewLine';

interface Props extends Pick<BundleController, 'lines' | 'adjust' | 'save' | 'notice'> {
  onCheckout: () => void;
}

export function Review({ lines, adjust, save, notice, onCheckout }: Props) {
  const { price, original } = totals(lines);
  const savings = original - price;

  return (
    <aside
      id="review"
      tabIndex={-1}
      aria-labelledby="review-title"
      className="rounded-[10px] bg-panel px-5 pt-3 pb-6"
    >
      <header className="border-b border-divider pb-3">
        <small className="eyebrow">Review</small>
        <h2 id="review-title" className="mt-5 text-[22px] leading-7 font-medium">
          Your security system
        </h2>
        <p className="mt-1 text-[15px] leading-[19px] font-light tracking-wide">
          Review your personalized protection system designed to keep what matters most safe.
        </p>
      </header>
      {lines.length === 0 && (
        <p className="py-4">Your system is empty. Add a product to get started.</p>
      )}
      {reviewOrder.map((id) => {
        const group = lines.filter((line) => line.product.category === id);
        if (!group.length) return null;
        return (
          <section key={id} className="border-b border-divider pt-3 pb-2.5">
            <h3 className="mb-2 text-xs font-extralight text-gray-500 uppercase">
              {steps.find((step) => step.id === id)?.label}
            </h3>
            <ul className="space-y-2.5">
              {group.map((line) => (
                <ReviewLine key={line.key} line={line} adjust={adjust} />
              ))}
            </ul>
          </section>
        );
      })}
      <div className="flex items-center gap-3 py-3.5 text-sm">
        <span className="grid size-[42px] place-items-center rounded bg-white text-teal-600">
          <Truck />
        </span>
        Fast Shipping{' '}
        <span className="ml-auto text-right">
          <del className="block text-gray-600">$5.99</del>
          <b className="font-medium text-accent">FREE</b>
        </span>
      </div>
      <div className="flex items-center justify-between gap-2">
        <div className="seal" aria-label="100% Wyze satisfaction guarantee">
          <strong>100%</strong>wyze
          <br />
          satisfaction
          <br />
          guarantee
        </div>
        <div className="text-right">
          {price > 0 && (
            <p className="inline-block rounded bg-accent px-2 py-0.5 text-xs text-white">
              as low as{' '}
              {money(
                Math.round(
                  (price * financingExample.monthlyPayment) / financingExample.bundlePrice,
                ),
              )}
              /mo
            </p>
          )}
          <div aria-label="Total" className="mt-1 flex items-baseline justify-end gap-2">
            {savings > 0 && (
              <del className="text-lg font-light text-gray-600">{money(original)}</del>
            )}
            <strong className="text-2xl font-semibold text-accent">{money(price)}</strong>
          </div>
        </div>
      </div>
      {savings > 0 && (
        <p className="mt-3 text-center text-xs text-teal-700">
          Congrats! You’re saving {money(savings)} on your security bundle!
        </p>
      )}
      <button
        className="mt-1 w-full rounded bg-accent py-3 text-lg leading-6 font-medium text-white hover:brightness-90"
        disabled={!lines.length}
        onClick={onCheckout}
      >
        Checkout
      </button>
      <button className="mx-auto mt-1.5 block text-sm font-light italic underline" onClick={save}>
        Save my system for later
      </button>
      <p role="status" className="text-center text-sm text-teal-700">
        {notice}
      </p>
    </aside>
  );
}

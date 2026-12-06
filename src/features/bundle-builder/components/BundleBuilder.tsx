import { money } from '../../../utils/money';
import { useState } from 'react';
import { InfoDialog } from '../../../components/InfoDialog';
import type { DialogContent } from '../../../components/InfoDialog';
import { totals } from '../utils/pricing';
import { useBundle } from '../hooks/useBundle';
import { Builder } from './Builder';
import { Review } from './Review';

export function BundleBuilder() {
  const { bundle, lines, toggle, choose, adjust, notice, save } = useBundle();
  const [dialog, setDialog] = useState<DialogContent | null>(null);

  function checkout() {
    setDialog({
      title: 'Review complete',
      text:
        'Your configured system totals ' +
        money(totals(lines).price) +
        '. This prototype checkout does not place an order.',
    });
  }

  return (
    <main className="mx-auto my-6 w-[calc(100%-32px)] max-w-[1196px] lg:my-[50px]">
      <h1 className="mb-5 text-center text-2xl font-semibold sm:sr-only">Let’s get started!</h1>
      <div className="grid items-start gap-[30px] lg:grid-cols-[minmax(0,768fr)_minmax(328px,398fr)]">
        <Builder
          {...{ bundle, lines, toggle, choose, adjust }}
          review={() => document.getElementById('review')?.focus()}
          onDetails={(product) => setDialog({ title: product.name, text: product.details })}
        />
        <Review {...{ lines, adjust, notice, save }} onCheckout={checkout} />
      </div>
      {dialog && <InfoDialog content={dialog} close={() => setDialog(null)} />}
    </main>
  );
}

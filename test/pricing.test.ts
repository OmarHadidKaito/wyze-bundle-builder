import test from 'node:test';
import assert from 'node:assert/strict';
import { configuration, selection } from '../src/features/bundle-builder/utils/configuration';
import { linePrices, totals } from '../src/features/bundle-builder/utils/pricing';

test('seeded order matches both totals displayed in the desktop frame', () => {
  const lines = selection(configuration().quantities);
  assert.deepEqual(totals(lines), { price: 18789, original: 23881 });
});

test('one pair and a single use their respective prices within a color', () => {
  const bundle = configuration();
  bundle.quantities['indoor/white'] = 3;
  bundle.quantities['indoor/black'] = 1;
  const lines = selection(bundle.quantities).filter((line) => line.product.id === 'indoor');
  assert.deepEqual(lines.map(linePrices), [
    { price: 4798 + 3498, original: 5798 + 3998 },
    { price: 3498, original: 3998 },
  ]);
});

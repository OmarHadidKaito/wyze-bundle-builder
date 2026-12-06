import test from 'node:test';
import assert from 'node:assert/strict';
import { configuration, selection } from '../src/features/bundle-builder/utils/configuration';
import { totals } from '../src/features/bundle-builder/utils/pricing';

test('switching a color keeps each variant in its own review line', () => {
  const bundle = configuration();
  bundle.quantities['cam/white'] = 2;
  bundle.quantities['cam/black'] = 1;
  bundle.active.cam = 'grey';
  const cameras = selection(bundle.quantities).filter((line) => line.product.id === 'cam');
  assert.deepEqual(
    cameras.map((line) => [line.variant.id, line.quantity]),
    [
      ['white', 2],
      ['black', 1],
    ],
  );
  assert.equal(bundle.quantities['cam/grey'], 0);
  assert.deepEqual(totals(cameras), { price: 3 * 2798, original: 3 * 3598 });
});

test('restoring an explicitly saved empty configuration preserves zero quantities', () => {
  const empty = configuration();
  empty.open = null;
  for (const key of Object.keys(empty.quantities)) empty.quantities[key] = 0;
  const restored = configuration(JSON.parse(JSON.stringify(empty)));
  assert.deepEqual(restored, empty);
  assert.deepEqual(totals(selection(restored.quantities)), { price: 0, original: 0 });
});

test('unknown selections and invalid saved quantities fall back to catalog defaults', () => {
  const saved = { open: 'removed', active: { cam: 'removed' }, quantities: { 'cam/white': -2 } };
  assert.deepEqual(configuration(saved), configuration());
});

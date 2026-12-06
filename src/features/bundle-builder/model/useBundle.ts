import { useState } from 'react';
import { configuration, selection } from './bundle';
import type { Bundle } from './bundle';

const storageKey = 'wyze.bundle.v1';

function restore(): Bundle {
  try {
    return configuration(JSON.parse(localStorage.getItem(storageKey) ?? 'null'));
  } catch {
    return configuration();
  }
}

export function useBundle() {
  const [bundle, setBundle] = useState(restore);
  const [notice, setNotice] = useState('');

  function update(transform: (prev: Bundle) => Bundle) {
    setBundle(transform);
    setNotice('');
  }

  function adjust(key: string, delta: number) {
    update((prev) => ({
      ...prev,
      quantities: { ...prev.quantities, [key]: Math.max(0, prev.quantities[key] + delta) },
    }));
  }

  function choose(id: string, variant: string) {
    update((prev) => ({ ...prev, active: { ...prev.active, [id]: variant } }));
  }

  function toggle(open: Bundle['open']) {
    update((prev) => ({ ...prev, open }));
  }

  function save() {
    try {
      localStorage.setItem(storageKey, JSON.stringify(bundle));
      setNotice('System saved on this device.');
    } catch {
      setNotice('Saving failed. Allow browser storage and try again.');
    }
  }

  return { bundle, lines: selection(bundle.quantities), adjust, choose, toggle, save, notice };
}

export type BundleController = ReturnType<typeof useBundle>;

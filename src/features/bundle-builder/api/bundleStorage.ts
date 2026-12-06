import { configuration } from '../utils/configuration';
import type { Bundle } from '../types';

const storageKey = 'wyze.bundle.v1';

export function restoreBundle(): Bundle {
  try {
    return configuration(JSON.parse(localStorage.getItem(storageKey) ?? 'null'));
  } catch {
    return configuration();
  }
}

export function saveBundle(bundle: Bundle) {
  localStorage.setItem(storageKey, JSON.stringify(bundle));
}

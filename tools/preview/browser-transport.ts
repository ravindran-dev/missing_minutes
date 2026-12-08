import {
  memoryStore,
  type MemorySnapshot,
} from '../../src/server/store/memory';
import { createPreviewApp } from './server';

const storageKey = 'missing-minute-demo-v1';

const restoreStore = () => {
  try {
    const saved = sessionStorage.getItem(storageKey);
    if (saved) {
      const snapshot: MemorySnapshot = JSON.parse(saved);
      return memoryStore(Date.now, snapshot);
    }
  } catch {
    // The demo remains playable if storage is unavailable.
  }
  return memoryStore();
};

const store = restoreStore();
const app = createPreviewApp(store);

export const fetchApi = async (path: string, init: RequestInit) => {
  const response = await app.fetch(
    new Request(new URL(path, location.origin), init)
  );
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(store.snapshot()));
  } catch {
    // Keep the current tab playable when storage is full or disabled.
  }
  return response;
};

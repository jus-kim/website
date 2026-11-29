type StorageKind = 'local' | 'session';

export function readStorage(kind: StorageKind, key: string): string | null {
  try { return window[`${kind}Storage`].getItem(key); } catch { return null; }
}

export function writeStorage(kind: StorageKind, key: string, value: string | null): void {
  try {
    const storage = window[`${kind}Storage`];
    if (value === null) storage.removeItem(key);
    else storage.setItem(key, value);
  } catch { /* Navigation and sound still work when storage is unavailable. */ }
}

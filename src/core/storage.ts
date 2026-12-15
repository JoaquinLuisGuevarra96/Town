// Storage adapter interface. The core never touches browser APIs directly.
// Implementations (browser storage, memory) live outside the core.

export interface StorageAdapter {
  save(key: string, value: string): boolean;
  load(key: string): string | null;
}

// Type alias matching the inline structural type used by saveWorld/loadWorld.
export type StorageLike = StorageAdapter;

// In-memory implementation for tests and headless use.
export class MemoryStorage implements StorageAdapter {
  private data = new Map<string, string>();

  save(key: string, value: string): boolean {
    this.data.set(key, value);
    return true;
  }

  load(key: string): string | null {
    return this.data.get(key) ?? null;
  }
}

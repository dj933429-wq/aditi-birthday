"use client";

import type { MediaKind } from "@/data/profiles/types";

export type StoredMedia = {
  key: string;
  blob: Blob;
  kind: MediaKind;
  name: string;
  updatedAt: number;
};

const databaseName = "storyflix-dev-media";
const storeName = "media";
const version = 1;

function openDatabase() {
  return new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open(databaseName, version);

    request.onupgradeneeded = () => {
      const database = request.result;

      if (!database.objectStoreNames.contains(storeName)) {
        database.createObjectStore(storeName, { keyPath: "key" });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function withStore<T>(mode: IDBTransactionMode, action: (store: IDBObjectStore) => IDBRequest<T>) {
  const database = await openDatabase();

  return new Promise<T>((resolve, reject) => {
    const transaction = database.transaction(storeName, mode);
    const request = action(transaction.objectStore(storeName));

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.oncomplete = () => database.close();
    transaction.onerror = () => {
      database.close();
      reject(transaction.error);
    };
  });
}

export async function loadStoredMedia(key: string) {
  return withStore<StoredMedia | undefined>("readonly", (store) => store.get(key));
}

export async function saveStoredMedia(key: string, file: File, kind: MediaKind) {
  const record: StoredMedia = {
    key,
    blob: file,
    kind,
    name: file.name,
    updatedAt: Date.now()
  };

  await withStore<IDBValidKey>("readwrite", (store) => store.put(record));
  window.dispatchEvent(new CustomEvent("storyflix:media-saved", { detail: { key } }));

  return record;
}

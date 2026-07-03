// Minimal IndexedDB wrapper for per-title media overrides (posters + videos).
// No external dependency. Values are stored as Blobs, keyed by
//   `${slug}:${kind}`  e.g. "joker:poster-small", "joker:video".
// Works identically across Chrome/Firefox/Safari/Edge on Mac & Windows.

const DB_NAME = 'netflix-clone-media';
const STORE = 'overrides';
const VERSION = 1;

let dbPromise = null;

function openDB() {
    if (dbPromise) return dbPromise;

    dbPromise = new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, VERSION);

        request.onupgradeneeded = () => {
            const db = request.result;
            if (!db.objectStoreNames.contains(STORE)) {
                db.createObjectStore(STORE);
            }
        };

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject(request.error);
    });

    return dbPromise;
}

async function tx(mode, fn) {
    const db = await openDB();
    return new Promise((resolve, reject) => {
        const transaction = db.transaction(STORE, mode);
        const store = transaction.objectStore(STORE);
        const request = fn(store);
        transaction.oncomplete = () => resolve(request ? request.result : undefined);
        transaction.onerror = () => reject(transaction.error);
        transaction.onabort = () => reject(transaction.error);
    });
}

export function mediaKey(slug, kind) {
    return `${slug}:${kind}`;
}

// Returns a Blob or undefined.
export async function getOverride(key) {
    try {
        return await tx('readonly', (store) => store.get(key));
    } catch (err) {
        console.error('media-db get failed', err);
        return undefined;
    }
}

export async function setOverride(key, blob) {
    return tx('readwrite', (store) => store.put(blob, key));
}

export async function deleteOverride(key) {
    return tx('readwrite', (store) => store.delete(key));
}

// Wipes every override (posters, videos, titles, descriptions).
export async function clearAllOverrides() {
    return tx('readwrite', (store) => store.clear());
}

// Notify live consumers that media changed so they refresh without a reload.
// Pass a key to refresh one slot; omit it (null detail) to refresh everything.
export function notifyMediaChanged(key) {
    window.dispatchEvent(new CustomEvent('nf-media-changed', { detail: key ? { key } : null }));
}

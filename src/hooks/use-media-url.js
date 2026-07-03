import { useEffect, useState } from 'react';
import { getOverride } from '../lib/media-db';

// Resolves a media key to a URL:
//   - if an override Blob exists in IndexedDB, returns an object URL for it
//   - otherwise returns `fallbackPath` (a static file under /public/images)
// Re-resolves whenever a matching 'nf-media-changed' event fires.
export default function useMediaUrl(key, fallbackPath) {
    const [url, setUrl] = useState(fallbackPath);

    useEffect(() => {
        let objectUrl = null;
        let cancelled = false;

        async function resolve() {
            const blob = key ? await getOverride(key) : undefined;
            if (cancelled) return;

            if (blob) {
                objectUrl = URL.createObjectURL(blob);
                setUrl(objectUrl);
            } else {
                setUrl(fallbackPath);
            }
        }

        resolve();

        function onChanged(event) {
            if (!event.detail || event.detail.key === key) {
                if (objectUrl) {
                    URL.revokeObjectURL(objectUrl);
                    objectUrl = null;
                }
                resolve();
            }
        }

        window.addEventListener('nf-media-changed', onChanged);

        return () => {
            cancelled = true;
            window.removeEventListener('nf-media-changed', onChanged);
            if (objectUrl) URL.revokeObjectURL(objectUrl);
        };
    }, [key, fallbackPath]);

    return url;
}

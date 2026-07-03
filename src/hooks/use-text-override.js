import { useEffect, useState } from 'react';
import { getOverride } from '../lib/media-db';

// Resolves a text key (e.g. "joker:title") to its stored override string,
// falling back to the catalog default. Re-resolves on 'nf-media-changed'.
export default function useTextOverride(key, fallback) {
    const [value, setValue] = useState(fallback);

    useEffect(() => {
        let cancelled = false;

        async function resolve() {
            const stored = key ? await getOverride(key) : undefined;
            if (!cancelled) setValue(typeof stored === 'string' ? stored : fallback);
        }

        resolve();

        function onChanged(event) {
            if (!event.detail || event.detail.key === key) resolve();
        }

        window.addEventListener('nf-media-changed', onChanged);
        return () => {
            cancelled = true;
            window.removeEventListener('nf-media-changed', onChanged);
        };
    }, [key, fallback]);

    return value;
}

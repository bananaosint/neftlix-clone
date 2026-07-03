import React from 'react';
import { useEditMode } from '../../context/edit-mode-context';
import useMediaUrl from '../../hooks/use-media-url';
import { mediaKey, setOverride, notifyMediaChanged } from '../../lib/media-db';
import { Wrapper, Img, Overlay } from './styles/editable-image';

// Poster image that renders as a plain <img> in view mode and, in edit mode,
// shows a hover overlay to replace it. A replacement is stored for BOTH the
// small and large poster of a title so it updates everywhere (row + hero + modal).
export default function EditableImage({ slug, displayKind = 'poster-small', fallback, alt, ...restProps }) {
    const { editMode } = useEditMode();
    const src = useMediaUrl(mediaKey(slug, displayKind), fallback);

    async function handleFile(event) {
        const file = event.target.files && event.target.files[0];
        event.target.value = '';
        if (!file) return;

        for (const kind of ['poster-small', 'poster-large']) {
            const key = mediaKey(slug, kind);
            await setOverride(key, file);
            notifyMediaChanged(key);
        }
    }

    return (
        <Wrapper>
            <Img src={src} alt={alt} title={alt} {...restProps} />
            {editMode && (
                <Overlay onClick={(e) => e.stopPropagation()} title="Replace photo">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                        <path d="M12 15.2a3.2 3.2 0 100-6.4 3.2 3.2 0 000 6.4z" />
                        <path d="M9 2L7.17 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2h-3.17L15 2H9zm3 15a5 5 0 110-10 5 5 0 010 10z" />
                    </svg>
                    <input type="file" accept="image/*" onChange={handleFile} />
                </Overlay>
            )}
        </Wrapper>
    );
}

import React, { useState, useRef } from 'react';
import { useProfiles } from '../../context/profile-context';
import {
    ModalOverlay,
    ModalCard,
    ModalTitle,
    EditorAvatarWrapper,
    CameraOverlay,
    EditorAvatar,
    NameInput,
    ButtonRow,
    SaveButton,
    CancelButton,
    DeleteButton,
} from './styles/profiles';

// Resize an uploaded image to a reasonable size and return a base64 data-URL.
function resizeImage(file, maxDim = 256) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                const canvas = document.createElement('canvas');
                let w = img.width;
                let h = img.height;
                if (w > h) {
                    if (w > maxDim) { h = Math.round(h * maxDim / w); w = maxDim; }
                } else {
                    if (h > maxDim) { w = Math.round(w * maxDim / h); h = maxDim; }
                }
                canvas.width = w;
                canvas.height = h;
                canvas.getContext('2d').drawImage(img, 0, 0, w, h);
                resolve(canvas.toDataURL('image/jpeg', 0.85));
            };
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}

const CameraIcon = () => (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 15.2a3.2 3.2 0 1 0 0-6.4 3.2 3.2 0 0 0 0 6.4Z" />
        <path d="M9 2 7.17 4H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3.17L15 2H9Zm3 15a5 5 0 1 1 0-10 5 5 0 0 1 0 10Z" />
    </svg>
);

export default function ProfileEditor({ profile, onClose }) {
    const { updateProfile, deleteProfile, profiles } = useProfiles();
    const [name, setName] = useState(profile.name);
    const [avatar, setAvatar] = useState(profile.avatar);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const fileRef = useRef(null);

    async function handleFileChange(e) {
        const file = e.target.files?.[0];
        if (!file) return;
        const dataUrl = await resizeImage(file);
        setAvatar(dataUrl);
    }

    function handleSave() {
        const trimmed = name.trim();
        if (!trimmed) return;
        updateProfile(profile.id, { name: trimmed, avatar });
        onClose();
    }

    function handleDelete(e) {
        e.stopPropagation();
        if (profiles.length <= 1) {
            alert('You must keep at least one profile.');
            return;
        }
        if (!confirmDelete) {
            setConfirmDelete(true);
            return;
        }
        deleteProfile(profile.id);
        onClose();
    }

    return (
        <ModalOverlay onClick={onClose}>
            <ModalCard onClick={(e) => e.stopPropagation()}>
                <ModalTitle>Edit Profile</ModalTitle>

                <EditorAvatarWrapper onClick={() => fileRef.current?.click()}>
                    <EditorAvatar src={avatar} alt={name} />
                    <CameraOverlay>
                        <CameraIcon />
                        <span>Change</span>
                    </CameraOverlay>
                </EditorAvatarWrapper>

                <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    style={{ display: 'none' }}
                    onChange={handleFileChange}
                />

                <NameInput
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Profile name"
                    maxLength={24}
                    autoFocus
                    onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                />

                <ButtonRow>
                    <SaveButton onClick={handleSave}>Save</SaveButton>
                    <CancelButton onClick={onClose}>Cancel</CancelButton>
                </ButtonRow>

                <DeleteButton
                    onClick={handleDelete}
                    style={confirmDelete ? { color: '#e50914' } : undefined}
                >
                    {confirmDelete ? 'Click again to confirm delete' : 'Delete Profile'}
                </DeleteButton>
            </ModalCard>
        </ModalOverlay>
    );
}

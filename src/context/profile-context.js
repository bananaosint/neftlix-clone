import React, { createContext, useContext, useState, useCallback } from 'react';

const STORAGE_KEY = 'nf-clone-profiles';
const SELECTED_KEY = 'nf-clone-selected-profile';

const DEFAULT_PROFILES = [
    { id: '1', name: 'User 1', avatar: '/images/users/1.png' },
    { id: '2', name: 'User 2', avatar: '/images/users/2.png' },
    { id: '3', name: 'User 3', avatar: '/images/users/3.png' },
    { id: '4', name: 'User 4', avatar: '/images/users/4.png' },
];

function loadProfiles() {
    try {
        const stored = window.localStorage.getItem(STORAGE_KEY);
        if (stored) return JSON.parse(stored);
    } catch (err) {
        /* ignore */
    }
    return DEFAULT_PROFILES;
}

function saveProfiles(profiles) {
    try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
    } catch (err) {
        /* ignore */
    }
}

export const ProfileContext = createContext({
    profiles: DEFAULT_PROFILES,
    selectedProfile: null,
    manageMode: false,
    selectProfile: () => {},
    clearProfile: () => {},
    updateProfile: () => {},
    addProfile: () => {},
    deleteProfile: () => {},
    toggleManageMode: () => {},
});

export function ProfileProvider({ children }) {
    const [profiles, setProfiles] = useState(loadProfiles);
    const [selectedProfile, setSelectedProfile] = useState(null);
    const [manageMode, setManageMode] = useState(false);

    const selectProfile = useCallback((profile) => {
        setSelectedProfile(profile);
        try {
            window.localStorage.setItem(SELECTED_KEY, profile.id);
        } catch (err) {
            /* ignore */
        }
    }, []);

    const clearProfile = useCallback(() => {
        setSelectedProfile(null);
        try {
            window.localStorage.removeItem(SELECTED_KEY);
        } catch (err) {
            /* ignore */
        }
    }, []);

    const updateProfile = useCallback((id, updates) => {
        setProfiles((prev) => {
            const next = prev.map((p) => (p.id === id ? { ...p, ...updates } : p));
            saveProfiles(next);
            return next;
        });
        // If the updated profile is the selected one, update it too
        setSelectedProfile((prev) => {
            if (prev && prev.id === id) return { ...prev, ...updates };
            return prev;
        });
    }, []);

    const addProfile = useCallback(() => {
        setProfiles((prev) => {
            const newId = String(Date.now());
            const avatarIndex = (prev.length % 4) + 1;
            const next = [
                ...prev,
                { id: newId, name: `User ${prev.length + 1}`, avatar: `/images/users/${avatarIndex}.png` },
            ];
            saveProfiles(next);
            return next;
        });
    }, []);

    const deleteProfile = useCallback((id) => {
        setProfiles((prev) => {
            if (prev.length <= 1) return prev; // don't delete last profile
            const next = prev.filter((p) => p.id !== id);
            saveProfiles(next);
            return next;
        });
        setSelectedProfile((prev) => {
            if (prev && prev.id === id) return null;
            return prev;
        });
    }, []);

    const toggleManageMode = useCallback(() => {
        setManageMode((prev) => !prev);
    }, []);

    return (
        <ProfileContext.Provider
            value={{
                profiles,
                selectedProfile,
                manageMode,
                selectProfile,
                clearProfile,
                updateProfile,
                addProfile,
                deleteProfile,
                toggleManageMode,
            }}
        >
            {children}
        </ProfileContext.Provider>
    );
}

export function useProfiles() {
    return useContext(ProfileContext);
}

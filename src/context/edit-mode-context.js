import React, { createContext, useContext, useState, useCallback } from 'react';

const STORAGE_KEY = 'nf-clone-edit-mode';

export const EditModeContext = createContext({
    editMode: false,
    toggleEditMode: () => {},
});

export function EditModeProvider({ children }) {
    const [editMode, setEditMode] = useState(() => {
        try {
            return window.localStorage.getItem(STORAGE_KEY) === 'true';
        } catch (err) {
            return false;
        }
    });

    const toggleEditMode = useCallback(() => {
        setEditMode((prev) => {
            const next = !prev;
            try {
                window.localStorage.setItem(STORAGE_KEY, String(next));
            } catch (err) {
                /* ignore storage errors */
            }
            return next;
        });
    }, []);

    return (
        <EditModeContext.Provider value={{ editMode, toggleEditMode }}>
            {children}
        </EditModeContext.Provider>
    );
}

export function useEditMode() {
    return useContext(EditModeContext);
}

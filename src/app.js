import React from 'react';
import './App.css';
import Browse from './pages/browse';
import Profiles from './components/profiles';
import { EditModeProvider } from './context/edit-mode-context';
import { ProfileProvider, useProfiles } from './context/profile-context';

function AppContent() {
    const { selectedProfile } = useProfiles();

    if (!selectedProfile) {
        return <Profiles />;
    }

    return <Browse />;
}

// No auth / router: the app opens straight into the Netflix-style profile picker.
// Edit mode (toggled from the settings menu) is provided app-wide here.
export default function App() {
    return (
        <ProfileProvider>
            <EditModeProvider>
                <AppContent />
            </EditModeProvider>
        </ProfileProvider>
    );
}

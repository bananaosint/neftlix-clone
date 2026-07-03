import React, { useState } from 'react';
import { useProfiles } from '../../context/profile-context';
import ProfileEditor from './profile-editor';
import logo from '../../logo.svg';
import {
    Container,
    LogoBar,
    Title,
    List,
    UserItem,
    AvatarWrapper,
    Avatar,
    EditOverlay,
    ProfileName,
    AddTile,
    AddCircle,
    PlusIcon,
    AddLabel,
    ManageButton,
    DoneButton,
} from './styles/profiles';

const PencilIcon = () => (
    <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 17.25V21h3.75L17.81 9.94l-3.75-3.75L3 17.25ZM20.71 7.04a1 1 0 0 0 0-1.41l-2.34-2.34a1 1 0 0 0-1.41 0l-1.83 1.83 3.75 3.75 1.83-1.83Z" />
    </svg>
);

export default function Profiles() {
    const {
        profiles,
        manageMode,
        selectProfile,
        addProfile,
        toggleManageMode,
    } = useProfiles();

    const [editingProfile, setEditingProfile] = useState(null);

    function handleProfileClick(profile) {
        if (manageMode) {
            setEditingProfile(profile);
        } else {
            selectProfile(profile);
        }
    }

    return (
        <Container>
            <LogoBar>
                <img src={logo} alt="Netflix" />
            </LogoBar>

            <Title>Who's watching?</Title>

            <List>
                {profiles.map((profile) => (
                    <UserItem key={profile.id} onClick={() => handleProfileClick(profile)}>
                        <AvatarWrapper>
                            <Avatar src={profile.avatar} alt={profile.name} />
                            {manageMode && (
                                <EditOverlay>
                                    <PencilIcon />
                                </EditOverlay>
                            )}
                        </AvatarWrapper>
                        <ProfileName>{profile.name}</ProfileName>
                    </UserItem>
                ))}

                {profiles.length < 5 && (
                    <AddTile onClick={addProfile}>
                        <AddCircle>
                            <PlusIcon>+</PlusIcon>
                        </AddCircle>
                        <AddLabel>Add Profile</AddLabel>
                    </AddTile>
                )}
            </List>

            {manageMode ? (
                <DoneButton onClick={toggleManageMode}>Done</DoneButton>
            ) : (
                <ManageButton onClick={toggleManageMode}>Manage Profiles</ManageButton>
            )}

            {editingProfile && (
                <ProfileEditor
                    profile={editingProfile}
                    onClose={() => setEditingProfile(null)}
                />
            )}
        </Container>
    );
}

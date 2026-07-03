import React, { useState } from 'react';
import { useEditMode } from '../../context/edit-mode-context';
import { useProfiles } from '../../context/profile-context';
import { clearAllOverrides, notifyMediaChanged } from '../../lib/media-db';
import {
    Background,
    Container,
    Group,
    Logo,
    Link,
    ButtonLink,
    Search,
    SearchIcon,
    SearchInput,
    Settings,
    Picture,
    Caret,
    Dropdown,
    DropdownDivider,
    ToggleRow,
    ToggleLabel,
    ToggleSwitch,
    ResetButton,
    Feature,
    Text,
    FeatureCallOut,
    PlayButton,
    Tag,
    Top10,
    Maturity,
    ButtonRow,
    MoreInfoButton,
} from './styles/header';

export default function Header({ bg = true, children, ...restProps }) {
    return bg ? <Background {...restProps}>{children}</Background> : children;
}

Header.Frame = function HeaderFrame({ children, ...restProps }) {
    return <Container {...restProps}>{children}</Container>;
};

Header.Group = function HeaderGroup({ children, ...restProps }) {
    return <Group {...restProps}>{children}</Group>;
};

Header.Logo = function HeaderLogo({ to = '/', ...restProps }) {
    return (
        <a href={to}>
            <Logo {...restProps} />
        </a>
    );
};

Header.ButtonLink = function HeaderButtonLink({ children, ...restProps }) {
    return <ButtonLink {...restProps}>{children}</ButtonLink>;
};

Header.TextLink = function HeaderTextLink({ children, ...restProps }) {
    return <Link {...restProps}>{children}</Link>;
};

Header.Search = function HeaderSearch({ searchTerm, setSearchTerm, ...restProps }) {
    const [searchActive, setSearchActive] = useState(false);

    return (
        <Search {...restProps}>
            <SearchIcon onClick={() => setSearchActive((active) => !active)}>
                <img src="/images/icons/search.png" alt="Search" />
            </SearchIcon>
            <SearchInput
                value={searchTerm}
                onChange={({ target }) => setSearchTerm(target.value)}
                placeholder="Search films and series"
                active={searchActive}
            />
        </Search>
    );
};

// Looks like Netflix's profile menu; hides the Edit Mode toggle inside it.
Header.Settings = function HeaderSettings() {
    const { editMode, toggleEditMode } = useEditMode();
    const { selectedProfile, clearProfile } = useProfiles();

    async function handleReset() {
        const ok = window.confirm(
            'Reset ALL edits (photos, videos, titles and descriptions) back to their defaults? This cannot be undone.'
        );
        if (!ok) return;
        await clearAllOverrides();
        notifyMediaChanged(); // no key → every consumer re-resolves to defaults
    }

    const avatarSrc = selectedProfile?.avatar || '/images/users/1.png';

    return (
        <Settings>
            <Picture src={avatarSrc} />
            <Caret />
            <Dropdown>
                <p onClick={clearProfile}>Switch Profile</p>
                <p>Account</p>
                <p>Help Center</p>
                <DropdownDivider />
                <ToggleRow>
                    <ToggleLabel>Edit Mode</ToggleLabel>
                    <ToggleSwitch
                        on={editMode ? 1 : 0}
                        onClick={toggleEditMode}
                        aria-label="Toggle edit mode"
                    />
                </ToggleRow>
                <ResetButton onClick={handleReset}>Reset to default</ResetButton>
            </Dropdown>
        </Settings>
    );
};

Header.Feature = function HeaderFeature({ children, ...restProps }) {
    return <Feature {...restProps}>{children}</Feature>;
};

Header.FeatureCallOut = function HeaderFeatureCallOut({ children, ...restProps }) {
    return <FeatureCallOut {...restProps}>{children}</FeatureCallOut>;
};

Header.Text = function HeaderText({ children, ...restProps }) {
    return <Text {...restProps}>{children}</Text>;
};

Header.PlayButton = function HeaderPlayButton({ children, ...restProps }) {
    return <PlayButton {...restProps}>{children}</PlayButton>;
};

Header.Tag = function HeaderTag({ label, ...restProps }) {
    return (
        <Tag {...restProps}>
            <span className="n">N</span>
            <span className="label">{label}</span>
        </Tag>
    );
};

Header.Top10 = function HeaderTop10({ label, ...restProps }) {
    return (
        <Top10 {...restProps}>
            <span className="badge">
                <small>TOP</small>
                <strong>10</strong>
            </span>
            <span className="rank">#1 in {label} Today</span>
        </Top10>
    );
};

Header.Maturity = function HeaderMaturity({ children, ...restProps }) {
    return <Maturity {...restProps}>{children}</Maturity>;
};

Header.ButtonRow = function HeaderButtonRow({ children, ...restProps }) {
    return <ButtonRow {...restProps}>{children}</ButtonRow>;
};

Header.MoreInfoButton = function HeaderMoreInfoButton({ children, ...restProps }) {
    return <MoreInfoButton {...restProps}>{children}</MoreInfoButton>;
};

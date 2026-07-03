import styled, { keyframes } from 'styled-components/macro';

/* ─── Page wrapper ─── */
export const Container = styled.div`
    position: fixed;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background-color: #141414;
    overflow: auto;
    z-index: 50;
`;

export const LogoBar = styled.div`
    position: absolute;
    top: 24px;
    left: 36px;

    img {
        height: 32px;
        width: 108px;
    }

    @media (min-width: 1449px) {
        img {
            height: 45px;
            width: 167px;
        }
    }
`;

export const Title = styled.h1`
    color: #fff;
    font-size: 3.5vw;
    font-weight: 500;
    margin-bottom: 36px;
    user-select: none;

    @media (max-width: 800px) {
        font-size: 28px;
    }
`;

/* ─── Profile grid ─── */
export const List = styled.ul`
    display: flex;
    gap: 24px;
    list-style: none;
    padding: 0;
    margin: 0 0 40px;
    flex-wrap: wrap;
    justify-content: center;
`;

export const UserItem = styled.li`
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    position: relative;
    width: 120px;

    @media (min-width: 1000px) {
        width: 144px;
    }
`;

export const AvatarWrapper = styled.div`
    position: relative;
    width: 120px;
    height: 120px;
    border-radius: 6px;
    overflow: hidden;
    border: 3px solid transparent;
    transition: border-color 0.15s;
    box-sizing: border-box;

    ${UserItem}:hover & {
        border-color: #fff;
    }

    @media (min-width: 1000px) {
        width: 144px;
        height: 144px;
    }
`;

export const Avatar = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
`;

export const EditOverlay = styled.div`
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.55);
    display: flex;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.2s;

    ${UserItem}:hover & {
        opacity: 1;
    }

    svg {
        width: 36px;
        height: 36px;
        fill: #fff;
    }
`;

export const ProfileName = styled.span`
    margin-top: 10px;
    color: #808080;
    font-size: 14px;
    text-align: center;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    max-width: 100%;
    transition: color 0.15s;

    ${UserItem}:hover & {
        color: #e5e5e5;
    }
`;

/* ─── Add Profile button (the big "+" tile) ─── */
export const AddTile = styled.li`
    display: flex;
    flex-direction: column;
    align-items: center;
    cursor: pointer;
    width: 120px;

    @media (min-width: 1000px) {
        width: 144px;
    }
`;

export const AddCircle = styled.div`
    width: 120px;
    height: 120px;
    border-radius: 6px;
    background: #333;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: background 0.2s;

    ${AddTile}:hover & {
        background: #e5e5e5;
    }

    @media (min-width: 1000px) {
        width: 144px;
        height: 144px;
    }
`;

export const PlusIcon = styled.span`
    font-size: 64px;
    color: #808080;
    font-weight: 200;
    line-height: 1;
    transition: color 0.2s;

    ${AddTile}:hover & {
        color: #333;
    }
`;

export const AddLabel = styled.span`
    margin-top: 10px;
    color: #808080;
    font-size: 14px;
    transition: color 0.15s;

    ${AddTile}:hover & {
        color: #e5e5e5;
    }
`;

/* ─── Manage Profiles button ─── */
export const ManageButton = styled.button`
    background: transparent;
    border: 1px solid #808080;
    color: #808080;
    font-size: 13px;
    letter-spacing: 2px;
    text-transform: uppercase;
    padding: 8px 24px;
    cursor: pointer;
    transition: color 0.15s, border-color 0.15s;
    margin-top: 8px;

    &:hover {
        color: #fff;
        border-color: #fff;
    }
`;

export const DoneButton = styled(ManageButton)`
    color: #fff;
    border-color: #fff;
    background: transparent;

    &:hover {
        color: #e50914;
        border-color: #e50914;
    }
`;

/* ─── Editor modal ─── */
const fadeIn = keyframes`
    from { opacity: 0; }
    to   { opacity: 1; }
`;

export const ModalOverlay = styled.div`
    position: fixed;
    inset: 0;
    background: rgba(0, 0, 0, 0.82);
    z-index: 999;
    display: flex;
    align-items: center;
    justify-content: center;
    overflow: auto;
    animation: ${fadeIn} 0.2s ease-out;
`;

export const ModalCard = styled.div`
    background: #2b2b2b;
    border-radius: 8px;
    padding: 40px;
    width: 420px;
    max-width: 92vw;
    display: flex;
    flex-direction: column;
    align-items: center;
    position: relative;
`;

export const ModalTitle = styled.h2`
    color: #fff;
    font-size: 22px;
    font-weight: 600;
    margin: 0 0 28px;
`;

export const EditorAvatarWrapper = styled.div`
    position: relative;
    width: 140px;
    height: 140px;
    border-radius: 8px;
    overflow: hidden;
    cursor: pointer;
    margin-bottom: 24px;

    &:hover > div {
        opacity: 1;
    }
`;

export const CameraOverlay = styled.div`
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.5);
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    opacity: 0;
    transition: opacity 0.2s;

    svg {
        width: 32px;
        height: 32px;
        fill: #fff;
        margin-bottom: 6px;
    }

    span {
        color: #fff;
        font-size: 12px;
        font-weight: 600;
    }
`;

export const EditorAvatar = styled.img`
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
`;

export const NameInput = styled.input`
    width: 100%;
    box-sizing: border-box;
    padding: 12px 16px;
    font-size: 16px;
    color: #fff;
    background: #444;
    border: 1px solid #666;
    border-radius: 4px;
    outline: none;
    margin-bottom: 28px;
    transition: border-color 0.2s;

    &:focus {
        border-color: #e50914;
    }

    &::placeholder {
        color: #999;
    }
`;

export const ButtonRow = styled.div`
    display: flex;
    gap: 14px;
    width: 100%;
`;

export const SaveButton = styled.button`
    flex: 1;
    padding: 12px;
    background: #e50914;
    color: #fff;
    border: none;
    border-radius: 4px;
    font-size: 15px;
    font-weight: 600;
    cursor: pointer;
    transition: background 0.2s;

    &:hover {
        background: #f6121d;
    }
`;

export const CancelButton = styled.button`
    flex: 1;
    padding: 12px;
    background: transparent;
    color: #fff;
    border: 1px solid #666;
    border-radius: 4px;
    font-size: 15px;
    cursor: pointer;
    transition: border-color 0.2s, color 0.2s;

    &:hover {
        border-color: #fff;
    }
`;

export const DeleteButton = styled.button`
    background: transparent;
    border: none;
    color: #808080;
    font-size: 13px;
    cursor: pointer;
    margin-top: 18px;
    padding: 8px 16px;
    transition: color 0.2s;
    position: relative;
    z-index: 10;

    &:hover {
        color: #e50914;
    }
`;

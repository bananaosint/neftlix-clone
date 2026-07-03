import styled from 'styled-components/macro';

export const Wrapper = styled.div`
    position: relative;
    width: 100%;
    line-height: 0;
`;

export const Img = styled.img`
    border: 0;
    width: 100%;
    max-width: 305px;
    cursor: pointer;
    height: auto;
    padding: 0;
    margin: 0;
    display: block;
`;

// Small camera badge in the corner so the rest of the tile stays clickable
// (clicking the poster opens the detail modal; clicking the badge replaces the image).
export const Overlay = styled.label`
    position: absolute;
    top: 6px;
    right: 6px;
    width: 34px;
    height: 34px;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.7);
    border: 1px solid rgba(255, 255, 255, 0.6);
    border-radius: 50%;
    color: #fff;
    cursor: pointer;
    z-index: 2;
    transition: background 0.2s;

    &:hover {
        background: #e50914;
    }

    svg {
        width: 18px;
        height: 18px;
        fill: #fff;
    }

    input {
        display: none;
    }
`;

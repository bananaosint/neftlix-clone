import styled from 'styled-components/macro';

export const Background = styled.div`
    display: flex;
    flex-direction: column;
    position: relative;
    padding-top: 66px;
    background:
        linear-gradient(to top, #111 0%, rgba(17, 17, 17, 0) 35%),
        linear-gradient(to right, rgba(0, 0, 0, 0.8) 0%, rgba(0, 0, 0, 0) 60%),
        url(${({ src }) => src || '/images/misc/home-bg.jpg'}) center center / cover no-repeat;

`;

export const Group = styled.div`
    display: flex;
    align-items: center;
`;

export const Container = styled.div`
    display: flex;
    margin: 0;
    padding: 50px 56px 33px 56px;
    height: 30px;
    justify-content: space-between;
    align-items: center;
    position: fixed;
    top: 0;
    left: 0;
    right: 0;
    z-index: 100;
    background: linear-gradient(to bottom, rgba(0, 0, 0, 0.95) 0%, rgba(0, 0, 0, 0) 100%);
    backdrop-filter: blur(2px);
    transition: background 0.3s ease;
    box-sizing: border-box;

    a {
        display: flex;
    }

    @media (max-width: 1000px) {
        padding: 50px 30px 33px 30px;
    }
`;

export const Link = styled.p`
    color: white;
    text-decoration: none;
    margin-right: 30px;
    font-weight: ${({ active }) => (active === 'true' ? '700' : 'normal')};
    cursor: pointer;

    &:hover {
        font-weight: bold;
    }

    &:last-of-type {
        margin-right: 0;
    }
`;

export const Search = styled.div`
    display: flex;
    align-items: center;

    @media (max-width: 700px) {
        display: none;
    }
`;

export const SearchIcon = styled.button`
    cursor: pointer;
    background-color: transparent;
    border: 0;
    display: flex;
    align-items: center;

    img {
        filter: brightness(0) invert(1);
        width: 16px;
    }
`;

export const SearchInput = styled.input`
    background-color: rgba(0, 0, 0, 0.65);
    color: white;
    border: 1px solid white;
    transition: all 0.35s;
    height: 30px;
    box-sizing: border-box;
    font-size: 14px;
    margin-left: ${({ active }) => (active === true ? '10px' : '0')};
    padding: ${({ active }) => (active === true ? '0 10px' : '0')};
    opacity: ${({ active }) => (active === true ? '1' : '0')};
    width: ${({ active }) => (active === true ? '200px' : '0px')};
`;

/* Settings menu (looks like Netflix's profile menu) */
export const Settings = styled.div`
    display: flex;
    align-items: center;
    margin-left: 20px;
    position: relative;

    button {
        cursor: pointer;
    }

    /* Invisible bridge that fills the gap between the trigger and the dropdown,
       so the hover state doesn't break as the cursor travels between them. */
    &::after {
        content: '';
        position: absolute;
        top: 100%;
        left: 0;
        right: 0;
        height: 20px;
    }

    &:hover > div {
        display: flex;
        flex-direction: column;
    }
`;

export const Picture = styled.button`
    background: url(${({ src }) => src});
    background-size: contain;
    border-radius: 4px;
    border: 0;
    width: 32px;
    height: 32px;
    cursor: pointer;
`;

export const Caret = styled.span`
    display: inline-block;
    margin-left: 8px;
    width: 0;
    height: 0;
    border-left: 5px solid transparent;
    border-right: 5px solid transparent;
    border-top: 5px solid #fff;
`;

export const Dropdown = styled.div`
    display: none;
    background-color: rgba(0, 0, 0, 0.9);
    border: 1px solid rgba(255, 255, 255, 0.15);
    position: absolute;
    padding: 10px 0;
    width: 200px;
    top: 40px;
    right: 0;

    p {
        color: #fff;
        font-size: 13px;
        margin: 0;
        padding: 8px 14px;
        cursor: pointer;

        &:hover {
            text-decoration: underline;
        }
    }
`;

export const DropdownDivider = styled.div`
    height: 1px;
    background-color: rgba(255, 255, 255, 0.15);
    margin: 6px 0;
`;

export const ToggleRow = styled.div`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 10px 14px;
`;

export const ToggleLabel = styled.span`
    color: #fff;
    font-size: 13px;
`;

export const ToggleSwitch = styled.button`
    position: relative;
    width: 42px;
    height: 22px;
    border-radius: 22px;
    border: 0;
    background-color: ${({ on }) => (on ? '#e50914' : '#555')};
    transition: background-color 0.2s;
    cursor: pointer;
    flex-shrink: 0;

    &:after {
        content: '';
        position: absolute;
        top: 2px;
        left: ${({ on }) => (on ? '22px' : '2px')};
        width: 18px;
        height: 18px;
        border-radius: 50%;
        background-color: #fff;
        transition: left 0.2s;
    }
`;

export const ResetButton = styled.button`
    display: block;
    width: calc(100% - 20px);
    margin: 6px 10px 4px;
    padding: 8px 0;
    background: transparent;
    color: #fff;
    border: 1px solid rgba(255, 255, 255, 0.4);
    border-radius: 4px;
    font-size: 13px;
    cursor: pointer;
    transition: background 0.2s, border-color 0.2s;

    &:hover {
        background: #e50914;
        border-color: #e50914;
    }
`;

export const Logo = styled.img`
    height: 32px;
    width: 108px;
    margin-right: 40px;

    @media (min-width: 1449px) {
        height: 45px;
        width: 167px;
    }
`;

export const ButtonLink = styled.a`
    display: block;
    background-color: #e50914;
    width: 84px;
    height: fit-content;
    color: white;
    border: 0;
    font-size: 15px;
    border-radius: 3px;
    padding: 8px 17px;
    cursor: pointer;
    text-decoration: none;
    box-sizing: border-box;

    &:hover {
        background-color: #f40612;
    }
`;

export const Feature = styled(Container)`
    /* Reset fixed-nav properties inherited from Container */
    position: relative;
    top: auto;
    left: auto;
    right: auto;
    background: none;
    backdrop-filter: none;
    transition: none;
    box-sizing: content-box;
    margin: 0 56px;
    padding: 150px 0 450px 0;
    flex-direction: column;
    align-items: normal;
    width: 50%;

    @media (max-width: 1100px) {
        margin: 0 30px;
        width: 85%;
        padding: 130px 0 280px 0;
    }

    @media (max-width: 600px) {
        width: 100%;
        padding: 110px 0 180px 0;
    }
`;

export const Text = styled.p`
    color: white;
    font-size: 22px;
    line-height: normal;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.45);
    margin: 0;
`;

export const FeatureCallOut = styled.h2`
    color: white;
    font-size: 50px;
    line-height: normal;
    font-weight: bold;
    text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.45);
    margin: 0;
    margin-bottom: 20px;

    @media (max-width: 740px) {
        font-size: 34px;
    }
`;

export const Tag = styled.div`
    display: flex;
    align-items: center;
    margin-bottom: 14px;

    span.n {
        color: #e50914;
        font-weight: 800;
        font-size: 26px;
        line-height: 1;
        margin-right: 8px;
        font-family: 'Arial Black', Arial, sans-serif;
    }

    span.label {
        color: #fff;
        letter-spacing: 4px;
        font-size: 15px;
        font-weight: 500;
    }
`;

export const Top10 = styled.div`
    display: flex;
    align-items: center;
    margin-bottom: 14px;

    span.badge {
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        background-color: #e50914;
        color: #fff;
        border-radius: 3px;
        padding: 3px 5px;
        margin-right: 12px;
        line-height: 1;
    }

    span.badge small {
        font-size: 8px;
        font-weight: 700;
        letter-spacing: 1px;
    }

    span.badge strong {
        font-size: 15px;
        font-weight: 800;
    }

    span.rank {
        color: #fff;
        font-size: 20px;
        font-weight: 700;
        text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.45);
    }
`;

export const Maturity = styled.div`
    position: absolute;
    right: 0;
    top: 46%;
    display: flex;
    align-items: center;
    height: 36px;
    padding: 0 26px 0 14px;
    background: rgba(51, 51, 51, 0.6);
    border-left: 3px solid #dcdcdc;
    color: #fff;
    font-size: 20px;
    z-index: 1;
`;

export const ButtonRow = styled.div`
    display: flex;
    align-items: center;
    margin-top: 24px;
`;

export const MoreInfoButton = styled.button`
    display: inline-flex;
    align-items: center;
    box-shadow: 0 0.6vw 1vw -0.4vw rgba(0, 0, 0, 0.35);
    background-color: rgba(109, 109, 110, 0.7);
    color: #fff;
    font-weight: bold;
    border-width: 0;
    padding: 10px 22px;
    border-radius: 5px;
    font-size: 20px;
    margin-left: 14px;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
        background-color: rgba(109, 109, 110, 0.5);
    }
`;

export const PlayButton = styled.button`
    box-shadow: 0 0.6vw 1vw -0.4vw rgba(0, 0, 0, 0.35);
    background-color: #e6e6e6;
    color: #000;
    font-weight: bold;
    border-width: 0;
    padding: 10px 20px;
    border-radius: 5px;
    max-width: 130px;
    font-size: 20px;
    cursor: pointer;
    transition: background-color 0.2s;

    &:hover {
        background-color: #ff1e1e;
        color: white;
    }
`;
